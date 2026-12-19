/**
 * Load below-the-fold homepage modules when their section nears the viewport.
 */
(function () {
    'use strict';

    var started = Object.create(null);
    var attempts = Object.create(null);
    var pending = [];
    var MAX_ATTEMPTS = 2;

    function loadScript(src) {
        return new Promise(function (resolve, reject) {
            var s = document.createElement('script');
            s.src = src;
            s.async = false;
            s.onload = resolve;
            s.onerror = function () { reject(new Error(src)); };
            document.body.appendChild(s);
        });
    }

    function loadGroup(id, srcs) {
        if (started[id]) return started[id];
        if ((attempts[id] || 0) >= MAX_ATTEMPTS) return Promise.resolve();

        attempts[id] = (attempts[id] || 0) + 1;

        var chain = Promise.resolve();
        srcs.forEach(function (src) {
            chain = chain.then(function () { return loadScript(src); });
        });

        var tracked;
        tracked = chain.then(function () {
            started[id] = tracked;
        }, function () {
            if (started[id] === tracked) {
                delete started[id];
            }
        });
        started[id] = tracked;
        return tracked;
    }

    function whenNear(el, id, srcs) {
        if (!el) return;
        var run = function () { loadGroup(id, srcs); };
        pending.push(run);

        if (typeof IntersectionObserver === 'undefined') {
            run();
            return;
        }

        if (el.id && (location.hash || '') === '#' + el.id) {
            run();
            return;
        }

        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                io.disconnect();
                run();
            });
        }, { rootMargin: '480px 0px', threshold: 0.01 });
        io.observe(el);
    }

    function boot() {
        whenNear(document.getElementById('why-kat'), 'why', [
            'why-kat-data.js?v=20261219rohome',
            'why-kat.js?v=20261219perf2'
        ]);
        whenNear(document.getElementById('artists'), 'artists', [
            'meet-team-data.js?v=20261219perf3',
            'artist-gallery.js?v=20261217video'
        ]);
        whenNear(document.getElementById('gallery'), 'gallery', [
            'gallery-data.js?v=20261219perf3',
            'gallery-editorial.js?v=20261217m2'
        ]);
        whenNear(document.getElementById('reviews'), 'reviews', [
            'reviews-data.js?v=20260713',
            'reviews-display.js?v=20261219perf2'
        ]);
        whenNear(document.getElementById('offer'), 'offer', [
            'services-data.js?v=20261219rohome',
            'services.js?v=20261219perf2'
        ]);

        window.addEventListener('load', function () {
            setTimeout(function () {
                pending.forEach(function (run) { run(); });
            }, 4000);
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();
