(function () {
    'use strict';

    var LANG_KEY = 'kat-team-lang';
    var LABELS = {
        ro: { back: 'Înapoi la site' },
        en: { back: 'Back to site' }
    };

    function getLang() {
        var lang = 'ro';
        try { lang = localStorage.getItem(LANG_KEY) || document.documentElement.lang || 'ro'; } catch (e) {}
        return /^en\b/i.test(String(lang || '')) ? 'en' : 'ro';
    }

    function applyLang(lang) {
        if (lang !== 'en') lang = 'ro';
        document.documentElement.lang = lang === 'en' ? 'en-GB' : 'ro';
        document.querySelectorAll('[data-legal-lang-panel]').forEach(function (panel) {
            var show = panel.getAttribute('data-legal-lang-panel') === lang;
            panel.hidden = !show;
        });
        document.querySelectorAll('[data-legal-lang]').forEach(function (btn) {
            btn.setAttribute('aria-pressed', btn.getAttribute('data-legal-lang') === lang ? 'true' : 'false');
        });
        document.querySelectorAll('[data-legal-i18n]').forEach(function (el) {
            var key = el.getAttribute('data-legal-i18n');
            if (LABELS[lang] && LABELS[lang][key]) el.textContent = LABELS[lang][key];
        });
        try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
        try { document.dispatchEvent(new CustomEvent('languagechange', { detail: { lang: lang } })); } catch (err) {}
    }

    function init() {
        applyLang(getLang());
        document.querySelectorAll('[data-legal-lang]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                applyLang(btn.getAttribute('data-legal-lang'));
            });
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();