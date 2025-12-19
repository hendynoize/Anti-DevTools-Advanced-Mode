(function () {

    /* ===============================
       0. CRAWLER WHITELIST (SEO SAFE)
    =============================== */
    const ua = navigator.userAgent.toLowerCase();
    const isBot = /googlebot|bingbot|yandex|duckduckbot|baiduspider|slurp/.test(ua);
    if (isBot) return;

    /* ===============================
       1. DEVTOOLS DETECTION (PASSIVE)
    =============================== */
    let devtools = false;
    const threshold = 160;

    setInterval(() => {
        const w = window.outerWidth - window.innerWidth;
        const h = window.outerHeight - window.innerHeight;
        if (w > threshold || h > threshold) devtools = true;
        else devtools = false;
    }, 500);

    /* ===============================
       2. CONSOLE OPEN DETECTOR (SILENT)
    =============================== */
    const bait = new Image();
    Object.defineProperty(bait, 'id', {
        get: () => devtools = true
    });
    console.log(bait);

    /* ===============================
       3. DEBUG DEGRADER (NO FREEZE)
       → debugging jadi “aneh”
    =============================== */
    setInterval(() => {
        if (!devtools) return;

        // Step debugger jadi tidak presisi
        try {
            Function('debugger')();
        } catch (e) {}

    }, 1200);

    /* ===============================
       4. LOGIC DEGRADATION (TARGETED)
       → hanya logic sensitif
    =============================== */
    const secure = {
        valid: true,
        token() {
            if (devtools) return null;
            return Math.random().toString(36).slice(2);
        }
    };

    /* ===============================
       5. OPTIONAL: CONSOLE POISONING
    =============================== */
    if (devtools) {
        console.clear = console.log = console.warn = console.error = function () {};
    }

    /* ===============================
       6. NO UX DAMAGE
       ❌ no redirect
       ❌ no alert
       ❌ no block click
    =============================== */

})();
```
