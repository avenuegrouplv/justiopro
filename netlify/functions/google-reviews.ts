const headers = {
  "Content-Type": "application/json",
  "Cache-Control": "public, max-age=300",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
};

let cachedReviewsPayload: {
  expiresAt: number;
  payload: Record<string, unknown>;
} | null = null;

export const handler = async (event: { httpMethod?: string }) => {
  if (event.httpMethod === "OPTIONS") {
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ status: "ok" }),
    };
  }

  if (event.httpMethod && event.httpMethod !== "GET") {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ configured: false, reviews: [] }),
    };
  }

  const apiKey =
    process.env.GOOGLE_PLACES_API_KEY?.trim() ||
    process.env.Google_Api_Key?.trim();
  const placeId = process.env.GOOGLE_PLACE_ID?.trim();

  if (!apiKey || !placeId || !/^[A-Za-z0-9_-]{10,200}$/.test(placeId)) {
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ configured: false, reviews: [] }),
    };
  }

  const now = Date.now();
  if (cachedReviewsPayload && cachedReviewsPayload.expiresAt > now) {
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify(cachedReviewsPayload.payload),
    };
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
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({ configured: true, reviews: [] }),
      };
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

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify(payload),
    };
  } catch (err) {
    console.error("Failed to fetch Google Reviews:", err);
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ configured: true, reviews: [] }),
    };
  }
};
