(function () {
    'use strict';

    var DEFAULT_FADE_MS = 650;
    var fades = new WeakMap();

    function clampVolume(value) {
        if (!isFinite(value)) return 0;
        return Math.min(1, Math.max(0, value));
    }

    function cancelFade(audio) {
        var state = fades.get(audio);
        if (!state) return;
        cancelAnimationFrame(state.raf);
        fades.delete(audio);
    }

    function getTargetVolume(audio) {
        var stored = audio.dataset.fadeTargetVolume;
        if (stored != null && stored !== '') {
            return clampVolume(parseFloat(stored));
        }
        return clampVolume(audio.volume);
    }

    function fadeAudio(audio, toVolume, options) {
        options = options || {};
        var duration = options.duration != null ? options.duration : DEFAULT_FADE_MS;
        var onComplete = options.onComplete;

        cancelFade(audio);

        var from = clampVolume(audio.volume);
        toVolume = clampVolume(toVolume);
        var start = performance.now();

        function step(now) {
            var t = Math.min(1, (now - start) / duration);
            var eased = t * (2 - t);
            audio.volume = clampVolume(from + (toVolume - from) * eased);

            if (t < 1) {
                var raf = requestAnimationFrame(step);
                fades.set(audio, { raf: raf });
                return;
            }

            fades.delete(audio);
            audio.volume = clampVolume(toVolume);
            if (onComplete) onComplete();
        }

        fades.set(audio, { raf: requestAnimationFrame(step) });
    }

    function fadeInAndPlay(audio, options) {
        options = options || {};
        if (window.KatTeamSound && !window.KatTeamSound.isEnabled()) {
            return Promise.resolve({ status: 'disabled' });
        }

        var targetVol = clampVolume(options.volume != null ? options.volume : getTargetVolume(audio));
        audio.dataset.fadeTargetVolume = String(targetVol);

        cancelFade(audio);
        audio.volume = 0;

        if (audio.readyState < 2 && options.load !== false) {
            audio.load();
        }

        var playPromise = audio.play();
        if (!playPromise || !playPromise.then) {
            fadeAudio(audio, targetVol, {
                duration: options.duration,
                onComplete: options.onComplete
            });
            return Promise.resolve({ status: 'started' });
        }

        return playPromise
            .then(function () {
                fadeAudio(audio, targetVol, {
                    duration: options.duration,
                    onComplete: options.onComplete
                });
                return { status: 'started' };
            })
            .catch(function (err) {
                try {
                    audio.pause();
                } catch (e) {}
                try {
                    audio.currentTime = 0;
                } catch (e2) {}
                audio.volume = clampVolume(getTargetVolume(audio));
                if (options.onBlocked) options.onBlocked(err);
                return { status: 'blocked', error: err };
            });
    }

    function fadeOutAndPause(audio, options) {
        options = options || {};
        if (audio.paused) {
            cancelFade(audio);
            return;
        }

        cancelFade(audio);

        fadeAudio(audio, 0, {
            duration: options.duration,
            onComplete: function () {
                audio.pause();
                if (options.resetTime !== false) {
                    try { audio.currentTime = 0; } catch (e) {}
                }
                audio.volume = clampVolume(getTargetVolume(audio));
            }
        });
    }

    function fadeAllPlayingAudio(options) {
        document.querySelectorAll('audio').forEach(function (audio) {
            if (!audio.paused) {
                fadeOutAndPause(audio, options);
            }
        });
    }

    document.addEventListener('visibilitychange', function () {
        if (document.visibilityState === 'hidden') {
            fadeAllPlayingAudio({ duration: 450, resetTime: false });
        }
    });

    window.addEventListener('pagehide', function () {
        fadeAllPlayingAudio({ duration: 300, resetTime: false });
    });

    window.KatTeamAudioFade = {
        fadeIn: fadeInAndPlay,
        fadeOut: fadeOutAndPause,
        cancel: cancelFade
    };
})();

