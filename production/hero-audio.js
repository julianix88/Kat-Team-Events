(function () {
    'use strict';

    var TARGET_VOLUME = 0.22;
    var audio = null;
    var section = null;
    var activateBtn = null;
    var playbackConfirmed = false;
    var autoplayBlocked = false;
    var unlockBound = false;
    var playInFlight = false;

    function fadeIn(audioEl, opts) {
        opts = opts || {};
        if (window.KatTeamAudioFade) {
            return window.KatTeamAudioFade.fadeIn(audioEl, opts);
        }
        audioEl.volume = TARGET_VOLUME;
        return audioEl.play()
            .then(function () {
                return { status: 'started' };
            })
            .catch(function (err) {
                if (opts.onBlocked) opts.onBlocked(err);
                return { status: 'blocked', error: err };
            });
    }

    function fadeOut(audioEl) {
        if (window.KatTeamAudioFade) {
            window.KatTeamAudioFade.fadeOut(audioEl);
            return;
        }
        audioEl.pause();
        try { audioEl.currentTime = 0; } catch (e) {}
    }

    function soundAllowed() {
        return window.KatTeamSound && window.KatTeamSound.isEnabled();
    }

    function heroInView() {
        if (!section) return false;
        var rect = section.getBoundingClientRect();
        return rect.top < window.innerHeight * 0.85 && rect.bottom > window.innerHeight * 0.15;
    }

    function ensureAudioLoaded() {
        if (!audio || !soundAllowed()) return;
        if (audio.readyState < 2) {
            try { audio.load(); } catch (e) {}
        }
    }

    function hideActivatePrompt() {
        if (!activateBtn) return;
        activateBtn.classList.remove('is-visible');
        activateBtn.setAttribute('hidden', '');
        activateBtn.setAttribute('aria-hidden', 'true');
    }

    function showActivatePrompt() {
        /* No hero overlay — header sound toggle is the only activation UI. */
        if (!soundAllowed()) {
            hideActivatePrompt();
            return;
        }
        if (playbackConfirmed && audio && !audio.paused) {
            hideActivatePrompt();
            return;
        }
        autoplayBlocked = true;
        playbackConfirmed = false;
        hideActivatePrompt();
    }

    function confirmPlayback() {
        if (!audio || audio.paused) return false;
        playbackConfirmed = true;
        autoplayBlocked = false;
        hideActivatePrompt();
        return true;
    }

    function clearPlaybackConfirmed() {
        playbackConfirmed = false;
        hideActivatePrompt();
    }

    function attemptPlayback(fromUserGesture) {
        if (!audio || !soundAllowed()) {
            return Promise.resolve({ status: 'skipped' });
        }
        if (!fromUserGesture && !heroInView()) {
            return Promise.resolve({ status: 'skipped' });
        }
        if (!fromUserGesture && autoplayBlocked && audio.paused) {
            showActivatePrompt();
            bindOneTimeUnlock();
            return Promise.resolve({ status: 'blocked' });
        }
        if (playInFlight && !fromUserGesture) {
            return Promise.resolve({ status: 'pending' });
        }
        ensureAudioLoaded();
        playInFlight = true;

        return fadeIn(audio, {
            volume: TARGET_VOLUME,
            onComplete: function () {
                confirmPlayback();
            },
            onBlocked: function () {
                if (!fromUserGesture) {
                    playbackConfirmed = false;
                    showActivatePrompt();
                    bindOneTimeUnlock();
                }
            }
        }).then(function (result) {
            if (result && result.status === 'started') {
                confirmPlayback();
            } else if (result && result.status === 'blocked' && !fromUserGesture) {
                playbackConfirmed = false;
                showActivatePrompt();
                bindOneTimeUnlock();
            }
            return result;
        }).finally(function () {
            playInFlight = false;
        });
    }

    function playFromUserGesture() {
        if (!soundAllowed()) return Promise.resolve({ status: 'disabled' });
        return attemptPlayback(true);
    }

    function bindActivateControl() {
        activateBtn = document.getElementById('heroSoundActivate');
        if (!activateBtn) return;

        function onActivate(event) {
            if (event.type === 'keydown' && event.key !== 'Enter' && event.key !== ' ') return;
            if (event.type === 'keydown') event.preventDefault();
            playFromUserGesture().then(function (result) {
                if (result && result.status === 'started') {
                    hideActivatePrompt();
                }
            });
        }

        activateBtn.addEventListener('click', onActivate);
        activateBtn.addEventListener('keydown', onActivate);
    }

    function bindOneTimeUnlock() {
        if (unlockBound) return;
        unlockBound = true;

        function onFirstIntent(event) {
            if (!autoplayBlocked || playbackConfirmed || !soundAllowed()) return;
            var target = event.target;
            if (target && activateBtn && (target === activateBtn || activateBtn.contains(target))) return;
            if (target && target.closest && target.closest('a, button, input, select, textarea, label')) {
                return;
            }
            playFromUserGesture();
        }

        section.addEventListener('pointerdown', onFirstIntent, { once: true, passive: true });
    }

    function setupHeroBackgroundAudio() {
        audio = document.getElementById('heroBackgroundAudio');
        section = document.getElementById('home');
        if (!audio || !section) return;

        audio.volume = TARGET_VOLUME;
        audio.dataset.fadeTargetVolume = String(TARGET_VOLUME);

        bindActivateControl();

        audio.addEventListener('playing', function () {
            confirmPlayback();
        });
        audio.addEventListener('pause', function () {
            if (audio.paused) clearPlaybackConfirmed();
        });
        audio.addEventListener('ended', function () {
            clearPlaybackConfirmed();
        });
        audio.addEventListener('error', function () {
            autoplayBlocked = true;
            clearPlaybackConfirmed();
        });

        function tryPlay() {
            if (!soundAllowed()) {
                fadeOut(audio);
                hideActivatePrompt();
                return;
            }
            attemptPlayback(false);
        }

        if (typeof IntersectionObserver !== 'undefined') {
            var observer = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        if (!soundAllowed()) return;
                        attemptPlayback(false).then(function (result) {
                            if (result && result.status === 'blocked') bindOneTimeUnlock();
                        });
                    } else {
                        fadeOut(audio);
                    }
                });
            }, { threshold: 0.2 });
            observer.observe(section);
        }

        document.addEventListener('visibilitychange', function () {
            if (document.visibilityState !== 'visible') return;
            tryPlay();
        });

        document.addEventListener('soundchange', function (e) {
            if (e.detail && e.detail.enabled) {
                if (e.detail.userGesture) {
                    playFromUserGesture();
                } else {
                    attemptPlayback(false);
                }
            } else {
                fadeOut(audio);
                hideActivatePrompt();
                playbackConfirmed = false;
                autoplayBlocked = false;
            }
        });

        ensureAudioLoaded();
        if (heroInView() && soundAllowed()) {
            attemptPlayback(false).then(function (result) {
                if (result && result.status === 'blocked') bindOneTimeUnlock();
            });
        }
    }

    window.KatTeamHeroAudio = {
        attemptPlayback: attemptPlayback,
        playFromUserGesture: playFromUserGesture,
        isPlaybackConfirmed: function () { return playbackConfirmed; },
        isAutoplayBlocked: function () { return autoplayBlocked; }
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', setupHeroBackgroundAudio);
    } else {
        setupHeroBackgroundAudio();
    }
})();