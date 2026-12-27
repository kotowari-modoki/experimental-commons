// ABOUTME: Loads Google Analytics on the published site only, with advertising features off.
// ABOUTME: Sends nothing when the measurement ID is empty or the page runs on another host.
(() => {
  const MEASUREMENT_ID = 'G-SS38E98SV3';
  if (!MEASUREMENT_ID || location.hostname !== 'experimental.geeknees.com') return;

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  gtag('js', new Date());
  gtag('config', MEASUREMENT_ID, { allow_google_signals: false, allow_ad_personalization_signals: false });

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + MEASUREMENT_ID;
  document.head.append(script);
})();
