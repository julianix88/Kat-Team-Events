/**
 * Decorative motion scripts are skipped on small screens and reduced-motion.
 */
(function () {
    'use strict';
    var reduce = false;
    try {
        reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
            || window.matchMedia('(max-width: 768px)').matches;
    } catch (e) {
        reduce = true;
    }
    if (reduce) return;

    function inject() {
        var files = [
            'logo-animation.js?v=20260630',
            'nav-hover.js?v=20260630',
            'nav-lights.js?v=20260630',
            'welcome.js?v=20260630',
            'artist-name-anim.js?v=20260630'
        ];
        files.forEach(function (src) {
            var s = document.createElement('script');
            s.src = src;
            s.defer = true;
            document.body.appendChild(s);
        });
    }

    if (typeof window.requestIdleCallback === 'function') {
        window.requestIdleCallback(inject, { timeout: 2500 });
    } else {
        setTimeout(inject, 400);
    }
})();
