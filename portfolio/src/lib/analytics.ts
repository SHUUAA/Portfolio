// Google Analytics 4 (gtag.js).
// Loads only in production builds so local `npm run dev` visits aren't counted.
// SPA route changes are tracked automatically by GA4 Enhanced Measurement
// ("page changes based on browser history events"), as are outbound clicks
// and .pdf link downloads.

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const GA_ID: string = import.meta.env.VITE_GA_ID || 'G-8JQRSJBVRT';

export function initAnalytics() {
  if (!import.meta.env.PROD || !GA_ID || window.gtag) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js expects the raw `arguments` object, not an array.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID);

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
}

export function trackEvent(name: string, params?: Record<string, unknown>) {
  window.gtag?.('event', name, params);
}
