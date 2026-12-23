(function () {
    'use strict';

    var STORAGE_KEY = 'kat-team-lang';

    var PAIRS = {
        '/nunta-romaneasca-londra/': '/romanian-wedding-london/',
        '/dj-roman-londra/': '/romanian-dj-london/',
        '/solista-romana-londra/': '/romanian-singer-london/',
        '/botez-romanesc-uk/': '/romanian-christening-uk/',
        '/mc-roman-londra/': '/romanian-mc-london/'
    };

    var EN_TO_RO = {
        '/romanian-wedding-london/': '/nunta-romaneasca-londra/',
        '/romanian-dj-london/': '/dj-roman-londra/',
        '/romanian-singer-london/': '/solista-romana-londra/',
        '/romanian-christening-uk/': '/botez-romanesc-uk/',
        '/romanian-mc-london/': '/mc-roman-londra/'
    };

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

    function normalizePath(path) {
        if (!path) return '/';
        var p = path.split('?')[0].split('#')[0];
        if (p.charAt(p.length - 1) !== '/') {
            p = p + '/';
        }
        return p;
    }

    function pageLang(path) {
        var p = normalizePath(path);
        if (EN_TO_RO[p]) return 'en';
        if (PAIRS[p]) return 'ro';
        return null;
    }

    function pairedPath(path, targetLang) {
        var p = normalizePath(path);
        if (targetLang === 'en' && PAIRS[p]) return PAIRS[p];
        if (targetLang === 'ro' && EN_TO_RO[p]) return EN_TO_RO[p];
        return null;
    }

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

    function syncLandingLangControls(lang) {
        document.documentElement.lang = lang === 'en' ? 'en-GB' : 'ro';
        document.querySelectorAll('.lang-switcher [data-lang]').forEach(function (btn) {
            var isRo = btn.getAttribute('data-lang') === 'ro';
            btn.setAttribute('aria-pressed', lang === 'ro' && isRo ? 'true' : lang === 'en' && !isRo ? 'true' : 'false');
        });
    }

    function init() {
        var path = normalizePath(window.location.pathname);
        var fixedLang = pageLang(path);
        var displayLang = fixedLang != null ? fixedLang : getStoredLang();

        if (fixedLang === 'ro') {
            try { localStorage.setItem(STORAGE_KEY, 'ro'); } catch (e) {}
        } else if (fixedLang === 'en') {
            try { localStorage.setItem(STORAGE_KEY, 'en'); } catch (e) {}
        }

        applyLandingFooterLang(displayLang);
        syncLandingLangControls(displayLang);
        try {
            document.dispatchEvent(new CustomEvent('languagechange', { detail: { lang: displayLang } }));
        } catch (err) {}

        var roBtn = document.querySelector('.lang-switcher [data-lang="ro"]');
        var enBtn = document.querySelector('.lang-switcher [data-lang="en"]');

        if (roBtn) {
            roBtn.addEventListener('click', function () {
                var dest = pairedPath(path, 'ro');
                if (dest) {
                    try { localStorage.setItem(STORAGE_KEY, 'ro'); } catch (e) {}
                    window.location.href = dest;
                    return;
                }
                try { localStorage.setItem(STORAGE_KEY, 'ro'); } catch (e) {}
                applyLandingFooterLang('ro');
                syncLandingLangControls('ro');
                try {
                    document.dispatchEvent(new CustomEvent('languagechange', { detail: { lang: 'ro' } }));
                } catch (err) {}
            });
        }

        if (enBtn) {
            enBtn.addEventListener('click', function () {
                var dest = pairedPath(path, 'en');
                if (dest) {
                    try { localStorage.setItem(STORAGE_KEY, 'en'); } catch (e) {}
                    window.location.href = dest;
                    return;
                }
                try { localStorage.setItem(STORAGE_KEY, 'en'); } catch (e) {}
                window.location.href = '/';
            });
        }

        document.addEventListener('languagechange', function () {
            if (fixedLang != null) return;
            applyLandingFooterLang(getStoredLang());
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();