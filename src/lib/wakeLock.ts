import NoSleep from 'nosleep.js';

let noSleep: NoSleep | null = null;

/** Hält das Display an, bis die zurückgegebene Funktion aufgerufen wird. */
export function setupWakeLock(): () => void {
  // Nur über HTTPS (oder localhost) verfügbar, sonst übernimmt NoSleep mit einem stummen Video.
  const hasNativeWakeLock = 'wakeLock' in navigator;
  let active = true;
  let requesting = false;
  let sentinel: WakeLockSentinel | null = null;

  async function requestNative() {
    if (requesting || (sentinel && !sentinel.released)) return;
    requesting = true;
    try {
      const lock = await navigator.wakeLock.request('screen');
      if (!active) {
        void lock.release();
        return;
      }
      sentinel = lock;
      // Der Browser gibt die Sperre z. B. bei jedem App-Wechsel frei.
      lock.addEventListener('release', () => {
        if (sentinel === lock) sentinel = null;
        enable();
      });
    } catch (err) {
      console.warn('Wake Lock fehlgeschlagen:', err);
    } finally {
      requesting = false;
    }
  }

  function enable() {
    if (!active || document.visibilityState !== 'visible') return;
    if (hasNativeWakeLock) {
      void requestNative();
      return;
    }
    // Erneutes enable() startet ein vom System pausiertes Video wieder.
    noSleep ??= new NoSleep();
    Promise.resolve(noSleep.enable()).catch(() => {
      // Ohne Nutzeraktion blockiert, der nächste Tipp versucht es erneut.
    });
  }

  const interactionEvents = ['touchstart', 'pointerdown', 'click'] as const;

  enable();
  document.addEventListener('visibilitychange', enable);
  for (const event of interactionEvents) document.addEventListener(event, enable, { passive: true });
  const keepAliveTimer = setInterval(enable, 15000);

  return () => {
    active = false;
    document.removeEventListener('visibilitychange', enable);
    for (const event of interactionEvents) document.removeEventListener(event, enable);
    clearInterval(keepAliveTimer);
    sentinel?.release().catch(() => {});
    sentinel = null;
    noSleep?.disable();
  };
}
