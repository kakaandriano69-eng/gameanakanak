// Capacitor bridge shim — diisi otomatis saat di-build native
// Di browser biasa ini hanya register service worker
(function () {
  // Register service worker (PWA offline support)
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  // Prevent default touch behaviors that feel non-native
  document.addEventListener('touchmove', function (e) {
    if (e.scale !== 1) e.preventDefault();
  }, { passive: false });

  // Hide address bar on Android WebView / Chrome
  window.scrollTo(0, 1);
})();
