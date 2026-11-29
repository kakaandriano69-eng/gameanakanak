// android-bridge.js — Optimasi Android WebView & PWA lifecycle
(function () {
  // Register service worker (hanya di HTTP/HTTPS web, bukan file/capacitor asset)
  if ('serviceWorker' in navigator && !window.Capacitor) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  // Prevent pinch-zoom & multi-touch accidental gestures by toddlers
  document.addEventListener('touchmove', function (e) {
    if (e.touches && e.touches.length > 1) {
      e.preventDefault();
    }
  }, { passive: false });

  // Prevent double-tap zoom
  let lastTouchEnd = 0;
  document.addEventListener('touchend', function (e) {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) {
      e.preventDefault();
    }
    lastTouchEnd = now;
  }, { passive: false });

  // Pause musik & suara saat aplikasi masuk background di Android
  document.addEventListener('visibilitychange', () => {
    if (typeof AudioEngine === 'undefined') return;
    if (document.hidden) {
      AudioEngine.stopMusic();
      if (window.speechSynthesis) speechSynthesis.cancel();
    } else if (AudioEngine.isMusicOn()) {
      AudioEngine.startMusic();
    }
  });
})();
