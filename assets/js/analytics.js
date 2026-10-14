/* Google Analytics 4 - production only */
(function () {
  var GA_MEASUREMENT_ID = 'G-1YN00GCBFH';
  var host = (window.location.hostname || '').toLowerCase();
  if (window.location.protocol === 'file:') return;
  if (host === '' || host === 'localhost' || host === '127.0.0.1' || host === '::1' || host === '[::1]') return;
  if (/\.local$/.test(host)) return;
  if (/^(10\.|192\.168\.|127\.|0\.0\.0\.0$|169\.254\.|172\.(1[6-9]|2\d|3[01])\.)/.test(host)) return;
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', GA_MEASUREMENT_ID);
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_MEASUREMENT_ID;
  document.head.appendChild(s);
})();
