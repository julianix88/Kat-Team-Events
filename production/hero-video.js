/**
 * Homepage hero video: keep the cinematic loop, but do not compete
 * with the LCP poster on mobile. Desktop starts after the first paint.
 */
(function () {
    'use strict';

    var video = document.querySelector('.hero-banner-img');
    if (!video) return;

    var src = video.getAttribute('data-src');
    if (!src) return;

    var reduceMotion = false;
    try {
        reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch (e) {
        reduceMotion = false;
    }
    if (reduceMotion) return;

    var sourceAssigned = false;

    function assignSource() {
        if (sourceAssigned) return;
        sourceAssigned = true;
        var source = document.createElement('source');
        source.src = src;
        source.type = 'video/mp4';
        video.appendChild(source);
        try {
            video.load();
        } catch (e) { /* ignore */ }
    }

    function markPlaying() {
        video.classList.add('is-playing');
    }

    function tryPlay() {
        assignSource();
        var playPromise = video.play();
        if (playPromise && typeof playPromise.catch === 'function') {
            playPromise.then(markPlaying).catch(function () {});
        } else {
            video.addEventListener('playing', markPlaying, { once: true });
        }
    }

    function whenVisible(fn) {
        if (!document.hidden) {
            fn();
            return;
        }
        document.addEventListener('visibilitychange', function onVis() {
            if (document.hidden) return;
            document.removeEventListener('visibilitychange', onVis);
            fn();
        });
    }

    function startDesktop() {
        whenVisible(tryPlay);
    }

    function startMobile() {
        function kick() {
            whenVisible(function () {
                if (typeof window.requestIdleCallback === 'function') {
                    window.requestIdleCallback(function () {
                        tryPlay();
                    }, { timeout: 2500 });
                } else {
                    setTimeout(tryPlay, 400);
                }
            });
        }
        if (document.readyState === 'complete') {
            kick();
        } else {
            window.addEventListener('load', kick);
        }
    }

    var isMobile = false;
    try {
        isMobile = window.matchMedia('(max-width: 767.98px)').matches;
    } catch (e) {
        isMobile = true;
    }

    if (isMobile) {
        startMobile();
        return;
    }

    requestAnimationFrame(function () {
        requestAnimationFrame(startDesktop);
    });
})();
