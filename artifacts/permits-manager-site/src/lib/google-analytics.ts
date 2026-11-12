export const GA4_MEASUREMENT_ID = 'G-TQYCTSDYRR';
const publicHosts = new Set(['permitsmanager.com', 'www.permitsmanager.com']);
const eventNames = new Set([
  'cta_get_started', 'cta_request_demo', 'cta_sign_in',
  'signup_submitted', 'demo_submitted', 'contact_submitted',
]);

interface AnalyticsRuntime {
  hostname: string;
  origin: string;
  referrer: string;
  readPage: () => { pathname: string; title: string };
  enqueue: (...command: unknown[]) => void;
  loadScript: (url: string) => void;
}

/** Only URL paths and allowlisted event names leave this module, never form data. */
export function createGoogleAnalytics(runtime: AnalyticsRuntime) {
  let initialized = false;
  let lastPath: string | undefined;
  const enabled = publicHosts.has(runtime.hostname);
  const safeReferrer = (() => {
    try {
      const url = new URL(runtime.referrer);
      return /^https?:$/.test(url.protocol) ? url.origin + '/' : '';
    } catch {
      return '';
    }
  })();
  const pageContext = () => {
    const page = runtime.readPage();
    const path = page.pathname.split(/[?#]/)[0];
    return { page_location: runtime.origin + path, page_title: page.title, page_referrer: safeReferrer };
  };
  function initialize() {
    if (!enabled || initialized) return;
    runtime.enqueue('js', new Date());
    runtime.enqueue('set', pageContext());
    runtime.enqueue('config', GA4_MEASUREMENT_ID, {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
    runtime.loadScript(`https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`);
    initialized = true;
  }
  return {
    pageView() {
      if (!enabled) return;
      const context = pageContext();
      if (lastPath === context.page_location) return;
      initialize();
      runtime.enqueue('set', context);
      runtime.enqueue('event', 'page_view', { send_to: GA4_MEASUREMENT_ID, ...context });
      lastPath = context.page_location;
    },
    event(name: string) {
      if (!enabled || !eventNames.has(name)) return;
      initialize();
      runtime.enqueue('event', name, { send_to: GA4_MEASUREMENT_ID, ...pageContext() });
    },
  };
}

type GoogleWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };
let browserTracker: ReturnType<typeof createGoogleAnalytics> | undefined;

function getTracker() {
  if (typeof window === 'undefined' || !publicHosts.has(window.location.hostname)) return;
  if (!browserTracker) {
    const browser = window as GoogleWindow;
    browser.dataLayer ??= [];
    browser.gtag ??= function (..._args: unknown[]) { browser.dataLayer!.push(arguments); };
    browserTracker = createGoogleAnalytics({
      hostname: window.location.hostname,
      origin: window.location.origin,
      referrer: document.referrer,
      readPage: () => ({ pathname: window.location.pathname, title: document.title }),
      enqueue: (...command) => browser.gtag!(...command),
      loadScript: (src) => {
        if (document.getElementById('permits-manager-ga4')) return;
        const script = document.createElement('script');
        script.id = 'permits-manager-ga4';
        script.async = true;
        script.src = src;
        document.head.appendChild(script);
      },
    });
  }
  return browserTracker;
}

export function trackPageView() {
  try { getTracker()?.pageView(); } catch { /* Analytics must not block navigation. */ }
}

export function trackMarketingEvent(name: string) {
  try { getTracker()?.event(name); } catch { /* Analytics must not block requests. */ }
}
