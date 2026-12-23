(function () {
    'use strict';

    var WA_NUMBER = '447590299765';
    var WA_MESSAGES = {
        en: [
            'Hello KAT Team!',
            '',
            "I'd like to enquire about availability for an event.",
            '',
            'Event date:',
            'Event type:',
            'Location:',
            'Name:',
            '',
            'Could you please let me know if you are available and provide more details?',
            '',
            'Thank you!'
        ].join('\n'),
        ro: [
            'Bună, echipa KAT!',
            '',
            'Aș dori să verific disponibilitatea pentru un eveniment.',
            '',
            'Data evenimentului:',
            'Tip eveniment:',
            'Locație:',
            'Nume:',
            '',
            'Ne puteți spune dacă sunteți disponibili și să ne oferiți mai multe detalii?',
            '',
            'Mulțumesc!'
        ].join('\n')
    };

    function getLang() {
        var lang = document.documentElement.getAttribute('lang') || 'ro';
        return /^en\b/i.test(String(lang || '')) ? 'en' : 'ro';
    }

    function waEnquiryUrl() {
        return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(WA_MESSAGES[getLang()]);
    }

    function syncWhatsAppEnquiryLinks() {
        var url = waEnquiryUrl();
        document.querySelectorAll('[data-wa-enquiry]').forEach(function (el) {
            el.setAttribute('href', url);
        });
    }

    function setupScheduleBackgroundAudio() {
        var audio = document.getElementById('scheduleBackgroundAudio');
        var section = document.getElementById('schedule');
        if (!audio || !section) return;
        var targetVolume = 0.2;
        audio.volume = targetVolume;
        audio.dataset.fadeTargetVolume = String(targetVolume);

        function fadeIn() {
            if (window.KatTeamAudioFade) {
                window.KatTeamAudioFade.fadeIn(audio, { volume: targetVolume });
                return;
            }
            if (audio.readyState < 2) audio.load();
            audio.play().catch(function () {});
        }

        function fadeOut() {
            if (window.KatTeamAudioFade) {
                window.KatTeamAudioFade.fadeOut(audio);
                return;
            }
            audio.pause();
            try { audio.currentTime = 0; } catch (e) {}
        }

        function tryPlayIfInView() {
            if (window.KatTeamSound && !window.KatTeamSound.isEnabled()) return;
            var rect = section.getBoundingClientRect();
            var inView = rect.top < window.innerHeight * 0.85 && rect.bottom > window.innerHeight * 0.15;
            if (inView) fadeIn();
        }

        if (typeof IntersectionObserver !== 'undefined') {
            var observer = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        if (window.KatTeamSound && !window.KatTeamSound.isEnabled()) return;
                        fadeIn();
                    } else {
                        fadeOut();
                    }
                });
            }, { threshold: 0.25 });
            observer.observe(section);
        }

        document.addEventListener('visibilitychange', function () {
            if (document.visibilityState !== 'visible') return;
            tryPlayIfInView();
        });

        document.addEventListener('soundchange', function (e) {
            if (e.detail && e.detail.enabled) tryPlayIfInView();
        });
    }

    function setupBookingAvailabilityNotice() {
        var notice = document.getElementById('scheduleBookingNotice');
        if (!notice) return;

        fetch('schedule-booking-status.php', {
            method: 'GET',
            headers: { Accept: 'application/json' },
            credentials: 'same-origin'
        })
            .then(function (res) {
                if (!res.ok) return null;
                return res.json();
            })
            .then(function (body) {
                if (!body || body.emailBooking) return;
                notice.hidden = false;
            })
            .catch(function () {});
    }

    function init() {
        syncWhatsAppEnquiryLinks();
        setupBookingAvailabilityNotice();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function () {
            init();
            setupScheduleBackgroundAudio();
        });
    } else {
        init();
        setupScheduleBackgroundAudio();
    }
    document.addEventListener('languagechange', init);
})();
