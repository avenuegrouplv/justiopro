import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import nodemailer from "nodemailer";
import { createServer as createViteServer } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  // JSON body parser
  app.use(express.json());

  // API Route: Health Check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // In-memory cache for read-only Google Reviews (1 hour TTL)
  let cachedReviewsPayload: {
    expiresAt: number;
    payload: {
      configured: boolean;
      placeName?: string;
      googleMapsUri?: string;
      reviews: Array<{
        id: string;
        authorName: string;
        authorUri?: string;
        text: string;
        relativePublishTimeDescription?: string;
        googleMapsUri?: string;
      }>;
    };
  } | null = null;

  // API Route: Read-only Google Reviews proxy (Places API New, no star ratings returned)
  app.get("/api/google-reviews", async (_req, res) => {
    const apiKey =
      process.env.GOOGLE_PLACES_API_KEY?.trim() ||
      process.env.Google_Api_Key?.trim();
    const placeId = process.env.GOOGLE_PLACE_ID?.trim();

    if (!apiKey || !placeId || !/^[A-Za-z0-9_-]{10,200}$/.test(placeId)) {
      return res.json({ configured: false, reviews: [] });
    }

    const now = Date.now();
    if (cachedReviewsPayload && cachedReviewsPayload.expiresAt > now) {
      return res.json(cachedReviewsPayload.payload);
    }

    try {
      const endpoint = `https://places.googleapis.com/v1/places/${encodeURIComponent(
        placeId
      )}?languageCode=lv`;

      const apiRes = await fetch(endpoint, {
        method: "GET",
        headers: {
          "X-Goog-Api-Key": apiKey,
          "X-Goog-FieldMask": "displayName,googleMapsUri,reviews",
        },
      });

      if (!apiRes.ok) {
        console.error("Google Reviews API error:", apiRes.status);
        return res.json({ configured: true, reviews: [] });
      }

      const data = (await apiRes.json()) as {
        displayName?: { text?: string };
        googleMapsUri?: string;
        reviews?: Array<{
          name?: string;
          text?: { text?: string };
          originalText?: { text?: string };
          relativePublishTimeDescription?: string;
          googleMapsUri?: string;
          authorAttribution?: {
            displayName?: string;
            uri?: string;
          };
        }>;
      };

      const reviews = (data.reviews || [])
        .map((r, idx) => ({
          id: r.name || `google-review-${idx}`,
          authorName: r.authorAttribution?.displayName || "Google klients",
          authorUri: r.authorAttribution?.uri,
          text: (r.text?.text || r.originalText?.text || "").trim(),
          relativePublishTimeDescription: r.relativePublishTimeDescription,
          googleMapsUri: r.googleMapsUri || data.googleMapsUri,
        }))
        .filter((r) => r.text.length > 0);

      const payload = {
        configured: true,
        placeName: data.displayName?.text,
        googleMapsUri: data.googleMapsUri,
        reviews,
      };

      cachedReviewsPayload = {
        expiresAt: now + 60 * 60 * 1000,
        payload,
      };

      return res.json(payload);
    } catch (err) {
      console.error("Failed to fetch Google Reviews:", err);
      return res.json({ configured: true, reviews: [] });
    }
  });

  // API Route: Send Email directly through your SMTP server
  app.post("/api/send-email", async (req, res) => {
    try {
      const { name, email, phone, service, message } = req.body;

      if (!name || !email || !phone || !message) {
        return res.status(400).json({
          success: false,
          error: "Visi obligātie lauki (Vārds, E-pasts, Tālrunis, Ziņojums) ir jāaizpilda.",
        });
      }

      const smtpHost = process.env.SMTP_HOST || "server64.areait.lv";
      const smtpPort = parseInt(process.env.SMTP_PORT || "465", 10);
      const smtpUser = process.env.SMTP_USER || "info@justiopro.lv";
      const smtpPass = process.env.SMTP_PASS;
      const recipientEmail = process.env.SMTP_TO_EMAIL || "info@justiopro.lv";

      if (!smtpPass) {
        return res.status(500).json({
          success: false,
          error: "SMTP_PASS parole nav iestatīta vides mainīgajos (Environment Variables).",
        });
      }

      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
        tls: {
          rejectUnauthorized: false,
        },
      });

      const htmlContent = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0; overflow: hidden;">
          <div style="background-color: #0B1F33; padding: 20px; text-align: center; border-bottom: 3px solid #C9A45C;">
            <h2 style="color: #ffffff; margin: 0; font-size: 20px;">JustioPro — Jauns pieteikums</h2>
            <p style="color: #cbd5e1; margin: 4px 0 0 0; font-size: 12px;">Saņemts no mājaslapas kontaktu formas</p>
          </div>
          <div style="padding: 24px; background-color: #ffffff; color: #334155; font-size: 14px;">
            <p style="margin: 0 0 8px 0;"><strong>Vārds, Uzvārds:</strong> ${name}</p>
            <p style="margin: 0 0 8px 0;"><strong>E-pasts:</strong> <a href="mailto:${email}" style="color: #1d4ed8;">${email}</a></p>
            <p style="margin: 0 0 8px 0;"><strong>Tālrunis:</strong> <a href="tel:${phone}" style="color: #0f172a;">${phone}</a></p>
            <p style="margin: 0 0 16px 0;"><strong>Pakalpojums:</strong> ${service || 'Vispārēja konsultācija'}</p>
            <div style="margin-top: 16px; padding: 14px; background-color: #f1f5f9; border-left: 4px solid #0B1F33; border-radius: 4px;">
              <strong style="color: #0B1F33;">Klienta ziņojums:</strong><br/>
              <div style="margin-top: 6px; white-space: pre-wrap; line-height: 1.6;">${message}</div>
            </div>
          </div>
          <div style="background-color: #f1f5f9; padding: 12px; text-align: center; font-size: 12px; color: #64748b;">
            Lai atbildētu klientam, spiediet "Reply" savā e-pastā.
          </div>
        </div>
      `;

      const textContent = `JustioPro — Jauns pieteikums:\n\nVārds: ${name}\nE-pasts: ${email}\nTālrunis: ${phone}\nPakalpojums: ${service || 'Konsultācija'}\n\nZiņojums:\n${message}`;

      await transporter.sendMail({
        from: `"JustioPro Mājaslapa" <${smtpUser}>`,
        to: recipientEmail,
        replyTo: email,
        subject: `Jauns pieteikums: ${name} (${service || 'Konsultācija'})`,
        text: textContent,
        html: htmlContent,
      });

      return res.json({
        success: true,
        message: "Pieteikums veiksmīgi nosūtīts!",
      });
    } catch (err: any) {
      console.error("Kļūda nosūtot e-pastu:", err);
      return res.status(500).json({
        success: false,
        error: err.message || "Neizdevās nosūtīt e-pastu caur SMTP.",
      });
    }
  });

  // Vite middleware for dev / static for prod
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR === "true" ? false : undefined,
      },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Serveris darbojas uz porta ${PORT}`);
    console.log(`  ➜  Local:   http://localhost:${PORT}/`);
    console.log(`  ➜  Network: http://0.0.0.0:${PORT}/`);
  });
}

startServer();
