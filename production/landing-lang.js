(function () {
    'use strict';

    var STORAGE_KEY = 'kat-team-lang';

    function getLocale() {
        return document.documentElement.getAttribute('data-landing-locale') === 'en' ? 'en' : 'ro';
    }

    function pairPath(attr) {
        var value = document.documentElement.getAttribute(attr);
        if (!value || typeof value !== 'string') return '';
        return value;
    }

    function setLocaleState(loc) {
        var isEn = loc === 'en';
        document.documentElement.lang = isEn ? 'en' : 'ro';
        document.querySelectorAll('.lang-switcher [data-lang]').forEach(function (btn) {
            var active = btn.getAttribute('data-lang') === (isEn ? 'en' : 'ro');
            btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        try {
            document.dispatchEvent(new CustomEvent('languagechange', { detail: { lang: document.documentElement.lang } }));
        } catch (err) {}
    }

    function goHome(lang) {
        try {
            localStorage.setItem(STORAGE_KEY, lang);
        } catch (e) {}
        window.location.href = '/';
    }

    function init() {
        if (!document.documentElement.hasAttribute('data-landing-locale')) return;

        var locale = getLocale();
        setLocaleState(locale);
        if (locale === 'en') {
            try {
                localStorage.setItem(STORAGE_KEY, 'en');
            } catch (e) {}
        }

        var pairRo = pairPath('data-landing-pair-ro');
        var pairEn = pairPath('data-landing-pair-en');

        var roBtn = document.querySelector('.lang-switcher [data-lang="ro"]');
        var enBtn = document.querySelector('.lang-switcher [data-lang="en"]');

        if (roBtn) {
            roBtn.addEventListener('click', function () {
                if (locale === 'ro') {
                    setLocaleState('ro');
                    return;
                }
                if (pairRo) {
                    try {
                        localStorage.setItem(STORAGE_KEY, 'ro');
                    } catch (e) {}
                    window.location.href = pairRo;
                    return;
                }
                goHome('ro');
            });
        }

        if (enBtn) {
            enBtn.addEventListener('click', function () {
                if (locale === 'en') {
                    setLocaleState('en');
                    return;
                }
                if (pairEn) {
                    try {
                        localStorage.setItem(STORAGE_KEY, 'en');
                    } catch (e) {}
                    window.location.href = pairEn;
                    return;
                }
                goHome('en');
            });
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();