(function () {
    'use strict';

    var STORAGE_KEY = 'kat-team-lang';

    function setRomanianLandingState() {
        document.documentElement.lang = 'ro';
        document.querySelectorAll('.lang-switcher [data-lang]').forEach(function (btn) {
            var isRo = btn.getAttribute('data-lang') === 'ro';
            btn.setAttribute('aria-pressed', isRo ? 'true' : 'false');
        });
        try {
            document.dispatchEvent(new CustomEvent('languagechange', { detail: { lang: 'ro' } }));
        } catch (err) {}
    }

    function init() {
        setRomanianLandingState();

        var roBtn = document.querySelector('.lang-switcher [data-lang="ro"]');
        var enBtn = document.querySelector('.lang-switcher [data-lang="en"]');
        if (roBtn) {
            roBtn.addEventListener('click', function () {
                setRomanianLandingState();
            });
        }
        if (enBtn) {
            enBtn.addEventListener('click', function () {
                try {
                    localStorage.setItem(STORAGE_KEY, 'en');
                } catch (e) {}
                window.location.href = '/';
            });
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();