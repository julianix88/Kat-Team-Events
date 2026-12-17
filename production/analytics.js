(function () {
    'use strict';

    var id = window.KAT_TEAM_GA_MEASUREMENT_ID;
    if (!id || typeof id !== 'string' || !/^G-[A-Z0-9]+$/i.test(id.trim())) {
        return;
    }

    id = id.trim();

    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
        window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', id, {
        anonymize_ip: true,
        send_page_view: true
    });

    var script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
    document.head.appendChild(script);

    function track(eventName, params) {
        if (typeof window.gtag !== 'function') return;
        window.gtag('event', eventName, params || {});
    }

    function pageLanguage() {
        var lang = document.documentElement.getAttribute('lang') || 'ro';
        return lang === 'en' ? 'en' : 'ro';
    }

    function pagePath() {
        return window.location.pathname || '/';
    }

    function landingPageType() {
        if (!document.body || !document.body.classList.contains('landing-page')) return null;
        return document.body.getAttribute('data-landing-type') || 'landing';
    }

    function baseParams() {
        return {
            page_path: pagePath(),
            page_language: pageLanguage(),
            event_category: 'engagement'
        };
    }

    function waButtonLocation(link) {
        var loc = link.getAttribute('data-wa-location');
        if (loc) return loc;
        if (link.classList.contains('wa-fab')) return 'floating';
        if (link.closest && link.closest('.landing-cta-row')) return 'landing_cta';
        if (link.closest && link.closest('.hero-content')) return 'hero';
        if (link.closest && link.closest('#schedule')) return 'hero';
        if (link.closest && link.closest('#contact')) return 'contact';
        if (link.closest && link.closest('.site-footer')) return 'footer';
        return 'link';
    }

    function isWhatsAppLink(link) {
        var href = (link.getAttribute('href') || '').toLowerCase();
        return href.indexOf('wa.me') !== -1 || href.indexOf('whatsapp') !== -1;
    }

    function hrefIsTel(anchor) {
        return (anchor.getAttribute('href') || '').indexOf('tel:') === 0;
    }

    function contactMethodFromLink(link) {
        var href = (link.getAttribute('href') || '').toLowerCase();
        if (href.indexOf('wa.me') !== -1 || href.indexOf('whatsapp') !== -1) return 'whatsapp';
        if (href.indexOf('tel:') === 0) return 'phone';
        if (href.indexOf('facebook.com') !== -1) return 'facebook';
        if (href.indexOf('instagram.com') !== -1) return 'instagram';
        if (href.indexOf('google.com/maps') !== -1) return 'google_maps';
        return 'link';
    }

    document.addEventListener(
        'click',
        function (e) {
            var link = e.target && e.target.closest ? e.target.closest('a[href]') : null;
            if (link && isWhatsAppLink(link)) {
                var params = Object.assign({}, baseParams(), {
                    event_category: 'conversion',
                    button_location: waButtonLocation(link)
                });
                var lpt = landingPageType();
                if (lpt) {
                    params.landing_page_type = lpt;
                    track('landing_whatsapp_click', params);
                }
                track('whatsapp_click', params);
                return;
            }

            if (
                link &&
                (hrefIsTel(link) ||
                    link.classList.contains('contact-item') ||
                    link.classList.contains('reviews-cta__btn'))
            ) {
                track('contact_click', {
                    method: contactMethodFromLink(link),
                    page_path: pagePath(),
                    page_language: pageLanguage(),
                    event_category: 'conversion'
                });
                return;
            }

            var langBtn = e.target.closest && e.target.closest('.lang-btn[data-lang]');
            if (langBtn) {
                track(
                    'language_change',
                    Object.assign({}, baseParams(), {
                        language: langBtn.getAttribute('data-lang')
                    })
                );
            }
        },
        true
    );

    window.katTeamTrack = function (eventName, params) {
        track(eventName, Object.assign({}, baseParams(), params || {}));
    };
})();