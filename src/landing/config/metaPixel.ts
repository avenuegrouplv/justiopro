/**
 * Centralizēta Meta Pixel (Facebook Pixel) integrācija ar stingru GDPR piekrišanas pārbaudi.
 *
 * SVARĪGI:
 * 1. Pagaidām `pixelId` ir atstāts tukšs (vietturis). Kad būsiet gatavs, ierakstiet savu Pixel ID.
 * 2. Reklāmas izsekošana netiek aktivizēta un Meta skripts netiek ielādēts,
 *    kamēr lietotājs nav devis skaidru piekrišanu mārketinga sīkdatnēm (`justiopro_cookie_marketing === 'true'`).
 */
export const META_PIXEL_CONFIG = {
  // Ievadiet savu Meta Pixel ID šeit (piemēram: '1234567890123456')
  pixelId: '',
};

declare global {
  interface Window {
    fbq?: ((...args: unknown[]) => void) & {
      callMethod?: (...args: unknown[]) => void;
      queue?: unknown[];
      loaded?: boolean;
      version?: string;
      push?: (...args: unknown[]) => void;
    };
    _fbq?: unknown;
  }
}

let isPixelInitialized = false;

/**
 * Pārbauda, vai lietotājs ir devis GDPR piekrišanu mārketinga sīkdatnēm
 * esošajā JustioPro sīkdatņu pārvaldības sistēmā.
 */
export function hasMarketingConsent(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return localStorage.getItem('justiopro_cookie_marketing') === 'true';
  } catch {
    return false;
  }
}

/**
 * Droši inicializē Meta Pixel tikai tad, ja ir norādīts Pixel ID un ir saņemta GDPR piekrišana.
 */
export function ensureMetaPixelInitialized(): boolean {
  if (typeof window === 'undefined') return false;

  const pixelId = META_PIXEL_CONFIG.pixelId.trim();
  if (!pixelId) {
    return false;
  }

  if (!hasMarketingConsent()) {
    return false;
  }

  if (!window.fbq) {
    const fbqFunc: NonNullable<Window['fbq']> = function (...args: unknown[]) {
      if (fbqFunc.callMethod) {
        fbqFunc.callMethod(...args);
      } else {
        fbqFunc.queue?.push(args);
      }
    };
    fbqFunc.push = fbqFunc;
    fbqFunc.loaded = true;
    fbqFunc.version = '2.0';
    fbqFunc.queue = [];

    window.fbq = fbqFunc;
    if (!window._fbq) {
      window._fbq = fbqFunc;
    }

    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    const firstScript = document.getElementsByTagName('script')[0];
    if (firstScript?.parentNode) {
      firstScript.parentNode.insertBefore(script, firstScript);
    } else {
      document.head.appendChild(script);
    }
  }

  if (!isPixelInitialized) {
    window.fbq('init', pixelId);
    isPixelInitialized = true;
  }

  return true;
}

/**
 * Reģistrē PageView notikumu (tikai ar aktīvu Pixel ID un GDPR piekrišanu).
 */
export function trackMetaPageView(pagePath: string): void {
  if (!ensureMetaPixelInitialized() || !window.fbq) return;
  window.fbq('track', 'PageView', { page_path: pagePath });
}

/**
 * Reģistrē WhatsApp pogas klikšķi kā saziņas (Contact / Lead) notikumu
 * (tikai ar aktīvu Pixel ID un GDPR piekrišanu).
 */
export function trackMetaWhatsAppClick(serviceName: string, placement: string): void {
  if (!ensureMetaPixelInitialized() || !window.fbq) return;
  window.fbq('track', 'Contact', {
    content_name: serviceName,
    content_category: 'WhatsApp Consultation',
    placement,
  });
}
