// All Google code is loaded through a single container, after explicit opt-in.
window.someshAnalytics = (() => {
  const measurement = 'G-E5R9J619PJ';
  const container = 'GTM-KXW4KPGF';
  const disabled = 'ga-disable-' + measurement;
  const canonical = document.querySelector('link[rel="canonical"]')?.href;
  const events = new Set(['quote_prepared', 'whatsapp_click', 'phone_click', 'email_click']);
  let active = false;
  let loaded = false;

  function tag() { window.dataLayer.push(arguments); }
  function optedIn() { return readCookie('somesh_analytics') === 'yes'; }

  function start() {
    if (active || !optedIn() || !canonical || new URL(canonical).origin !== location.origin) return;
    active = true;
    window[disabled] = false;
    window.dataLayer = window.dataLayer || [];
    tag('consent', loaded ? 'update' : 'default', {
      analytics_storage: 'granted', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied'
    });
    if (loaded) return;
    loaded = true;
    // Keep query strings, fragments and external referrer paths out of reports.
    tag('set', {
      page_location: canonical,
      page_referrer: document.referrer ? new URL(document.referrer).origin : '',
      allow_google_signals: false, allow_ad_personalization_signals: false,
      cookie_prefix: 'somesh', cookie_expires: 15552000, cookie_update: false
    });
    window.dataLayer.push({'gtm.start': Date.now(), event: 'gtm.js'});
    const script = document.createElement('script');
    script.async = true;
    script.referrerPolicy = 'origin';
    script.src = 'https://www.googletagmanager.com/gtm.js?id=' + container;
    document.head.appendChild(script);
  }

  function stop() {
    window[disabled] = true;
    if (active) tag('consent', 'update', {analytics_storage: 'denied'});
    active = false;
    // Remove only this site's Analytics identifiers, including host-only cookies.
    for (const entry of document.cookie.split('; ')) {
      const name = entry.split('=')[0];
      if (!/^somesh_+ga(?:_|$)/.test(name)) continue;
      writeCookie(name, '', 0);
      document.cookie = name + '=; Max-Age=0; Path=/; Domain=' + location.hostname;
    }
  }

  function track(event) {
    if (active && optedIn() && events.has(event)) {
      tag('event', event, {send_to: measurement, page_location: canonical});
    }
  }
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link) return;
    if (link.protocol === 'tel:') track('phone_click');
    else if (link.protocol === 'mailto:') track('email_click');
    else if (link.hostname === 'wa.me') track('whatsapp_click');
  }, true);
  function syncConsent() {
    if (active && !optedIn()) stop();
  }
  window.addEventListener('pageshow', syncConsent);
  document.addEventListener('visibilitychange', syncConsent);
  window.cookieStore?.addEventListener('change', syncConsent);
  return {start, stop, track};
})();
