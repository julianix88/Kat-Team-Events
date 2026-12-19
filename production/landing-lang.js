(function () {
    'use strict';

    var STORAGE_KEY = 'kat-team-lang';

    var FOOTER_LEGAL = {
        ro: {
            legal_privacy: 'Politica de confidențialitate',
            legal_cookies: 'Politica privind cookie-urile'
        },
        en: {
            legal_privacy: 'Privacy Policy',
            legal_cookies: 'Cookie Policy'
        }
    };

    function getStoredLang() {
        try {
            var lang = localStorage.getItem(STORAGE_KEY);
            return lang === 'en' ? 'en' : 'ro';
        } catch (e) {
            return 'ro';
        }
    }

    function applyLandingFooterLang(lang) {
        var strings = FOOTER_LEGAL[lang === 'en' ? 'en' : 'ro'];
        document.querySelectorAll('[data-landing-i18n]').forEach(function (node) {
            var key = node.getAttribute('data-landing-i18n');
            if (strings[key] != null) {
                node.textContent = strings[key];
            }
        });
    }

    function syncLandingLangControls() {
        document.documentElement.lang = 'ro';
        document.querySelectorAll('.lang-switcher [data-lang]').forEach(function (btn) {
            var isRo = btn.getAttribute('data-lang') === 'ro';
            btn.setAttribute('aria-pressed', isRo ? 'true' : 'false');
        });
    }

    function init() {
        applyLandingFooterLang(getStoredLang());
        syncLandingLangControls();

        var roBtn = document.querySelector('.lang-switcher [data-lang="ro"]');
        var enBtn = document.querySelector('.lang-switcher [data-lang="en"]');
        if (roBtn) {
            roBtn.addEventListener('click', function () {
                try {
                    localStorage.setItem(STORAGE_KEY, 'ro');
                } catch (e) {}
                applyLandingFooterLang('ro');
                syncLandingLangControls();
                try {
                    document.dispatchEvent(new CustomEvent('languagechange', { detail: { lang: 'ro' } }));
                } catch (err) {}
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

        document.addEventListener('languagechange', function () {
            applyLandingFooterLang(getStoredLang());
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();