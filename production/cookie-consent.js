/**
 * GDPR-conscious cookie consent (UK/EU). Analytics (GA4) loads only after opt-in.
 * Closing the banner without a choice is not treated as consent.
 */
(function () {
    'use strict';

    var STORAGE_KEY = 'kat-team-cookie-consent-v1';
    var LANG_KEY = 'kat-team-lang';
    var ANALYTICS_SCRIPT_ATTR = 'data-kat-analytics-bundle';

    var T = {
        ro: {
            banner_title: 'Confidențialitate și cookie-uri',
            banner_text: 'Folosim cookie-uri esențiale pentru funcționarea site-ului. Cu acordul dvs., folosim și Google Analytics 4 pentru a înțelege traficul site-ului. Puteți accepta, refuza analiticele sau seta preferințele.',
            accept_all: 'Acceptă toate',
            reject: 'Refuză neesențiale',
            manage: 'Gestionează preferințele',
            prefs_title: 'Preferințe cookie-uri',
            prefs_intro: 'Alegeți ce tipuri de cookie-uri permitem. Cookie-urile esențiale sunt necesare pentru funcții de bază (de ex. limba aleasă) și nu pot fi dezactivate aici.',
            essential_label: 'Esențiale (obligatorii)',
            essential_desc: 'Salvare limbă, preferințe cookie-uri.',
            analytics_label: 'Analitice',
            analytics_desc: 'Google Analytics 4 (G-N1B37XLMF8) — statistici anonimizate despre vizite și clicuri pe contact.',
            save_prefs: 'Salvează preferințele',
            cookie_policy: 'Politica de cookie-uri',
            privacy_policy: 'Politica de confidențialitate',
            reopen: 'Setări cookie-uri'
        },
        en: {
            banner_title: 'Privacy and cookies',
            banner_text: 'We use essential cookies for the site to work. With your permission, we also use Google Analytics 4 to understand site traffic. You can accept all, reject non-essential cookies, or manage preferences.',
            accept_all: 'Accept all',
            reject: 'Reject non-essential',
            manage: 'Manage preferences',
            prefs_title: 'Cookie preferences',
            prefs_intro: 'Choose which cookies we may use. Essential cookies are required for basic features (e.g. language) and cannot be turned off here.',
            essential_label: 'Essential (required)',
            essential_desc: 'Language and cookie preference storage.',
            analytics_label: 'Analytics',
            analytics_desc: 'Google Analytics 4 (G-N1B37XLMF8) — anonymised statistics on visits and contact clicks.',
            save_prefs: 'Save preferences',
            cookie_policy: 'Cookie policy',
            privacy_policy: 'Privacy policy',
            reopen: 'Cookie settings'
        }
    };

    function ensureGtagConsentStub() {
        window.dataLayer = window.dataLayer || [];
        window.gtag = window.gtag || function () {
            window.dataLayer.push(arguments);
        };
        if (window.katTeamConsentDefaultSet) return;
        window.katTeamConsentDefaultSet = true;
        window.gtag('consent', 'default', {
            analytics_storage: 'denied',
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied',
            wait_for_update: 500
        });
    }

    ensureGtagConsentStub();

    function getLang() {
        var htmlLang = document.documentElement.lang || 'ro';
        var stored = '';
        try { stored = localStorage.getItem(LANG_KEY) || ''; } catch (e) {}
        var isFixedLanding = !!document.querySelector('script[src*="landing-lang"]');
        var lang = isFixedLanding ? (htmlLang || stored || 'ro') : (stored || htmlLang || 'ro');
        return /^en\b/i.test(String(lang || '')) ? 'en' : 'ro';
    }

    function strings() {
        return T[getLang()] || T.ro;
    }

    function getGaId() {
        var id = window.KAT_TEAM_GA_MEASUREMENT_ID;
        if (!id || typeof id !== 'string') return '';
        id = id.trim();
        return /^G-[A-Z0-9]+$/i.test(id) ? id : '';
    }

    function clearAnalyticsCookies() {
        var cookieNames = [];
        document.cookie.split(';').forEach(function (part) {
            var name = part.split('=')[0].trim();
            if (name === '_ga' || name.indexOf('_ga_') === 0) {
                cookieNames.push(name);
            }
        });
        if (cookieNames.indexOf('_ga') === -1) cookieNames.push('_ga');

        var host = window.location.hostname || '';
        var domains = [''];
        if (host) {
            domains.push(host);
            domains.push('.' + host);
            if (host.indexOf('www.') === 0) {
                domains.push('.' + host.slice(4));
            }
        }

        cookieNames.forEach(function (name) {
            domains.forEach(function (domain) {
                var suffix = domain ? '; domain=' + domain : '';
                document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + suffix;
            });
        });
    }

    function updateConsentMode(granted) {
        if (typeof window.gtag !== 'function') return;
        if (granted) {
            window.gtag('consent', 'update', {
                analytics_storage: 'granted',
                ad_storage: 'denied',
                ad_user_data: 'denied',
                ad_personalization: 'denied'
            });
            return;
        }
        window.gtag('consent', 'update', {
            analytics_storage: 'denied',
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied'
        });
    }

    function disableAnalytics() {
        var id = getGaId();
        if (id) {
            window['ga-disable-' + id] = true;
        }
        updateConsentMode(false);
        clearAnalyticsCookies();
        window.katTeamAnalyticsActive = false;
        if (typeof window.katTeamOnAnalyticsRevoked === 'function') {
            window.katTeamOnAnalyticsRevoked();
        }
    }

    function readConsent() {
        try {
            var raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return null;
            var parsed = JSON.parse(raw);
            if (!parsed || typeof parsed !== 'object') return null;
            return {
                essential: true,
                analytics: !!parsed.analytics,
                updated: parsed.updated || null
            };
        } catch (e) {
            return null;
        }
    }

    function writeConsent(analyticsEnabled) {
        var payload = {
            essential: true,
            analytics: !!analyticsEnabled,
            updated: new Date().toISOString()
        };
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(payload)); } catch (e) {}
        window.katTeamCookieConsent = payload;
        try {
            document.dispatchEvent(new CustomEvent('kat-cookie-consent-updated', { detail: payload }));
        } catch (err) {}
        return payload;
    }

    function loadAnalyticsModule() {
        if (!window.katTeamCookieConsent || !window.katTeamCookieConsent.analytics) return;

        var id = getGaId();
        if (id) {
            try { delete window['ga-disable-' + id]; } catch (e) {
                window['ga-disable-' + id] = false;
            }
        }
        updateConsentMode(true);

        if (typeof window.katTeamInitAnalytics === 'function') {
            window.katTeamInitAnalytics(true);
            return;
        }

        var existing = document.querySelector('script[' + ANALYTICS_SCRIPT_ATTR + ']');
        if (existing) return;

        var s = document.createElement('script');
        s.src = resolveAssetPath('analytics.js?v=20261222batch2');
        s.defer = true;
        s.setAttribute(ANALYTICS_SCRIPT_ATTR, '1');
        s.onload = function () {
            if (typeof window.katTeamInitAnalytics === 'function') {
                window.katTeamInitAnalytics(false);
            }
        };
        document.body.appendChild(s);
    }

    function applyConsent(payload) {
        window.katTeamCookieConsent = payload;
        if (payload && payload.analytics) {
            loadAnalyticsModule();
        } else {
            disableAnalytics();
        }
    }

    function resolveAssetPath(file) {
        var path = window.location.pathname || '/';
        if (path.indexOf('/dj-roman-londra') === 0 || path.indexOf('/nunta-romaneasca-londra') === 0 ||
            path.indexOf('/solista-romana-londra') === 0 || path.indexOf('/botez-romanesc-uk') === 0 ||
            path.indexOf('/mc-roman-londra') === 0 || path.indexOf('/romanian-wedding-london') === 0 ||
            path.indexOf('/romanian-dj-london') === 0 || path.indexOf('/romanian-singer-london') === 0 ||
            path.indexOf('/romanian-christening-uk') === 0 || path.indexOf('/romanian-mc-london') === 0 ||
            path.indexOf('/politica-') === 0) {
            return '/' + file;
        }
        return file;
    }

    function el(tag, className, text) {
        var node = document.createElement(tag);
        if (className) node.className = className;
        if (text != null) node.textContent = text;
        return node;
    }

    function bindLegalLinks(root) {
        var privacy = root.querySelector('[data-cookie-privacy]');
        var cookies = root.querySelector('[data-cookie-cookies]');
        if (privacy) privacy.setAttribute('href', '/politica-confidentialitate/');
        if (cookies) cookies.setAttribute('href', '/politica-cookie/');
    }

    function translateUi(root) {
        var s = strings();
        root.querySelectorAll('[data-cookie-i18n]').forEach(function (node) {
            var key = node.getAttribute('data-cookie-i18n');
            if (s[key] != null) node.textContent = s[key];
        });
        bindLegalLinks(root);
    }

    function removeBanner() {
        var b = document.getElementById('cookieConsentBanner');
        if (b) b.remove();
        document.body.classList.remove('cookie-banner-open');
    }

    function showBanner() {
        if (document.getElementById('cookieConsentBanner')) return;

        var s = strings();
        var banner = el('div', 'cookie-banner');
        banner.id = 'cookieConsentBanner';
        banner.setAttribute('role', 'dialog');
        banner.setAttribute('aria-modal', 'false');
        banner.setAttribute('aria-labelledby', 'cookieBannerTitle');
        banner.setAttribute('aria-describedby', 'cookieBannerDesc');

        var inner = el('div', 'cookie-banner__inner');
        var title = el('h2', 'cookie-banner__title', s.banner_title);
        title.id = 'cookieBannerTitle';
        var desc = el('p', 'cookie-banner__text', s.banner_text);
        desc.id = 'cookieBannerDesc';

        var links = el('p', 'cookie-banner__links');
        var privacyA = el('a', '', s.privacy_policy);
        privacyA.setAttribute('data-cookie-privacy', '');
        privacyA.setAttribute('href', '/politica-confidentialitate/');
        var cookieA = el('a', '', s.cookie_policy);
        cookieA.setAttribute('data-cookie-cookies', '');
        cookieA.setAttribute('href', '/politica-cookie/');
        links.appendChild(privacyA);
        links.appendChild(document.createTextNode(' · '));
        links.appendChild(cookieA);

        var actions = el('div', 'cookie-banner__actions');
        var accept = el('button', 'cookie-banner__btn cookie-banner__btn--primary', s.accept_all);
        accept.type = 'button';
        var reject = el('button', 'cookie-banner__btn cookie-banner__btn--secondary', s.reject);
        reject.type = 'button';
        var manage = el('button', 'cookie-banner__btn cookie-banner__btn--ghost', s.manage);
        manage.type = 'button';

        actions.appendChild(accept);
        actions.appendChild(reject);
        actions.appendChild(manage);

        inner.appendChild(title);
        inner.appendChild(desc);
        inner.appendChild(links);
        inner.appendChild(actions);
        banner.appendChild(inner);
        document.body.appendChild(banner);
        document.body.classList.add('cookie-banner-open');

        accept.addEventListener('click', function () {
            applyConsent(writeConsent(true));
            removeBanner();
            closePrefs();
        });
        reject.addEventListener('click', function () {
            applyConsent(writeConsent(false));
            removeBanner();
            closePrefs();
        });
        manage.addEventListener('click', function () {
            openPrefs(readConsent());
        });
    }

    function closePrefs() {
        var m = document.getElementById('cookiePrefsModal');
        if (m) m.hidden = true;
    }

    function openPrefs(current) {
        var modal = document.getElementById('cookiePrefsModal');
        if (!modal) {
            modal = buildPrefsModal();
            document.body.appendChild(modal);
        }
        var analyticsToggle = modal.querySelector('#cookiePrefAnalytics');
        if (analyticsToggle) {
            analyticsToggle.checked = current ? !!current.analytics : false;
        }
        translateUi(modal);
        modal.hidden = false;
        var focusTarget = modal.querySelector('#cookiePrefAnalytics');
        if (focusTarget) focusTarget.focus();
    }

    function buildPrefsModal() {
        var s = strings();
        var modal = el('div', 'cookie-prefs');
        modal.id = 'cookiePrefsModal';
        modal.hidden = true;
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-labelledby', 'cookiePrefsTitle');

        var panel = el('div', 'cookie-prefs__panel');
        var title = el('h2', 'cookie-prefs__title', s.prefs_title);
        title.id = 'cookiePrefsTitle';
        panel.appendChild(title);
        panel.appendChild(el('p', 'cookie-prefs__intro', s.prefs_intro));

        var field = el('div', 'cookie-prefs__field');
        field.appendChild(el('p', 'cookie-prefs__desc', s.essential_desc));
        panel.appendChild(field);

        var field2 = el('div', 'cookie-prefs__field cookie-prefs__field--toggle');
        var label = el('label', 'cookie-prefs__toggle-label');
        var input = document.createElement('input');
        input.type = 'checkbox';
        input.id = 'cookiePrefAnalytics';
        input.name = 'analytics';
        var span = el('span', '', s.analytics_label);
        span.setAttribute('data-cookie-i18n', 'analytics_label');
        label.appendChild(input);
        label.appendChild(span);
        var desc2 = el('p', 'cookie-prefs__desc', s.analytics_desc);
        desc2.setAttribute('data-cookie-i18n', 'analytics_desc');
        field2.appendChild(label);
        field2.appendChild(desc2);
        panel.appendChild(field2);

        var actions = el('div', 'cookie-prefs__actions');
        var save = el('button', 'cookie-banner__btn cookie-banner__btn--primary', s.save_prefs);
        save.type = 'button';
        save.setAttribute('data-cookie-i18n', 'save_prefs');
        save.addEventListener('click', function () {
            var on = !!modal.querySelector('#cookiePrefAnalytics').checked;
            applyConsent(writeConsent(on));
            removeBanner();
            closePrefs();
        });
        actions.appendChild(save);
        panel.appendChild(actions);

        modal.appendChild(panel);
        modal.addEventListener('click', function (e) {
            if (e.target === modal) closePrefs();
        });
        return modal;
    }

    function ensureReopenControl() {
        document.querySelectorAll('[data-cookie-settings]').forEach(function (btn) {
            if (btn.getAttribute('data-cookie-bound')) return;
            btn.setAttribute('data-cookie-bound', '1');
            btn.addEventListener('click', function (e) {
                e.preventDefault();
                openPrefs(readConsent());
            });
        });
        document.querySelectorAll('[data-cookie-i18n="reopen"]').forEach(function (node) {
            node.textContent = strings().reopen;
        });
    }

    function init() {
        var existing = readConsent();
        window.katTeamCookieConsent = existing || { essential: true, analytics: false };
        if (existing && existing.analytics) {
            applyConsent(existing);
        } else {
            disableAnalytics();
            if (!existing) {
                showBanner();
            }
        }
        ensureReopenControl();

        document.addEventListener('languagechange', function () {
            var banner = document.getElementById('cookieConsentBanner');
            if (banner) translateUi(banner);
            var modal = document.getElementById('cookiePrefsModal');
            if (modal) translateUi(modal);
            ensureReopenControl();
        });
    }

    window.katTeamOpenCookieSettings = function () {
        openPrefs(readConsent());
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();