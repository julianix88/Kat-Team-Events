/**
 * Google Analytics 4 — loaded only after cookie consent (see cookie-consent.js).
 * Deferred until window load to avoid competing with LCP.
 */
(function () {
    'use strict';

    var measurementId = '';
    var gtagRequested = false;
    var trackingEnabled = false;
    var clickBound = false;

    function consentAllows() {
        return !!(window.katTeamCookieConsent && window.katTeamCookieConsent.analytics);
    }

    function resolveId() {
        var id = window.KAT_TEAM_GA_MEASUREMENT_ID;
        if (!id || typeof id !== 'string' || !/^G-[A-Z0-9]+$/i.test(id.trim())) {
            return '';
        }
        return id.trim();
    }

    function loadGtagScript() {
        if (gtagRequested || !measurementId) return;
        gtagRequested = true;
        var script = document.createElement('script');
        script.async = true;
        script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(measurementId);
        document.head.appendChild(script);
    }

    function track(eventName, params) {
        if (!trackingEnabled || !consentAllows()) return;
        if (typeof window.gtag !== 'function') return;
        window.gtag('event', eventName, params || {});
    }

    function contactMethodFromLink(link) {
        var href = (link.getAttribute('href') || '').toLowerCase();
        if (href.indexOf('wa.me') !== -1 || href.indexOf('whatsapp') !== -1) return 'whatsapp';
        if (href.indexOf('mailto:') === 0) return 'email';
        if (href.indexOf('tel:') === 0) return 'phone';
        if (href.indexOf('facebook.com') !== -1) return 'facebook';
        if (href.indexOf('instagram.com') !== -1) return 'instagram';
        if (href.indexOf('google.com/maps') !== -1) return 'google_maps';
        return 'link';
    }

    function linkLocationFromElement(link) {
        if (link.closest('.trust-strip')) return 'trust_strip';
        if (link.classList.contains('wa-fab')) return 'wa_fab';
        if (link.closest('#reviews')) return 'reviews_section';
        if (link.closest('#schedule')) return 'schedule_section';
        if (link.closest('#contact')) return 'contact_section';
        if (link.closest('header')) return 'header';
        if (link.closest('footer')) return 'footer';
        if (link.closest('.hero')) return 'hero';
        return 'page';
    }

    function isGoogleReviewHref(href) {
        return href.indexOf('g.page/') !== -1 || href.indexOf('writereview') !== -1;
    }

    function isFacebookReviewHref(href) {
        return href.indexOf('facebook.com') !== -1 && href.indexOf('review') !== -1;
    }

    function reviewLinkTypeFromHref(href) {
        if (isGoogleReviewHref(href)) return 'google';
        if (isFacebookReviewHref(href)) return 'facebook';
        return 'other';
    }

    function onDocumentClick(e) {
        if (!trackingEnabled || !consentAllows()) return;

        var link = e.target && e.target.closest ? e.target.closest('a[href]') : null;
        if (!link) return;

        var href = link.getAttribute('href') || '';
        var hrefLower = href.toLowerCase();
        var linkLocation = linkLocationFromElement(link);

        if (link.closest('.trust-strip')) {
            if (href === '#reviews' || hrefLower === '#reviews') {
                track('trust_strip_click', {
                    link_location: 'trust_strip',
                    link_type: 'reviews_anchor',
                    link_url: href
                });
                return;
            }
            if (isGoogleReviewHref(hrefLower)) {
                track('review_link_click', {
                    link_location: 'trust_strip',
                    link_type: 'google',
                    link_url: href
                });
                return;
            }
            if (isFacebookReviewHref(hrefLower)) {
                track('review_link_click', {
                    link_location: 'trust_strip',
                    link_type: 'facebook',
                    link_url: href
                });
                return;
            }
            track('trust_strip_click', {
                link_location: 'trust_strip',
                link_type: 'other',
                link_url: href
            });
            return;
        }

        if (hrefLower.indexOf('wa.me') !== -1 || hrefLower.indexOf('whatsapp') !== -1) {
            track('whatsapp_click', {
                link_location: linkLocation,
                link_url: href
            });
            return;
        }

        if (
            link.classList.contains('reviews-cta__btn') ||
            isGoogleReviewHref(hrefLower) ||
            isFacebookReviewHref(hrefLower)
        ) {
            track('review_link_click', {
                link_location: linkLocation,
                link_type: reviewLinkTypeFromHref(hrefLower),
                link_url: href
            });
            return;
        }

        if (
            hrefLower.indexOf('mailto:') === 0 ||
            hrefLower.indexOf('tel:') === 0 ||
            link.classList.contains('contact-item')
        ) {
            track('contact_click', {
                method: contactMethodFromLink(link),
                link_location: linkLocation,
                link_url: href,
                link_text: (link.textContent || '').trim().slice(0, 80)
            });
            return;
        }

        var langBtn = e.target.closest('.lang-btn[data-lang]');
        if (langBtn) {
            track('language_change', { language: langBtn.getAttribute('data-lang') });
        }
    }

    function bindClickTracking() {
        if (clickBound) return;
        clickBound = true;
        document.addEventListener('click', onDocumentClick);
    }

    function sendConfig() {
        if (!measurementId || typeof window.gtag !== 'function') return;
        window.gtag('js', new Date());
        window.gtag('config', measurementId, {
            anonymize_ip: true,
            send_page_view: true
        });
    }

    function bootGtagWhenReady() {
        if (!trackingEnabled || !consentAllows()) return;
        if (document.readyState === 'complete') {
            loadGtagScript();
        } else {
            window.addEventListener('load', loadGtagScript, { once: true });
        }
    }

    function enableTracking(reconfigure) {
        if (!consentAllows()) {
            disableTracking();
            return;
        }

        measurementId = resolveId();
        if (!measurementId) return;

        if (window['ga-disable-' + measurementId]) {
            try { delete window['ga-disable-' + measurementId]; } catch (err) {
                window['ga-disable-' + measurementId] = false;
            }
        }

        window.dataLayer = window.dataLayer || [];
        window.gtag = window.gtag || function () {
            window.dataLayer.push(arguments);
        };

        trackingEnabled = true;
        window.katTeamAnalyticsActive = true;

        if (reconfigure || gtagRequested) {
            sendConfig();
        } else {
            sendConfig();
            bootGtagWhenReady();
        }

        bindClickTracking();
        window.katTeamTrack = track;
        window.katTeamAnalyticsBooted = true;
    }

    function disableTracking() {
        trackingEnabled = false;
        window.katTeamAnalyticsActive = false;
        window.katTeamTrack = function () {};
    }

    window.katTeamInitAnalytics = function (reconfigure) {
        if (!consentAllows()) {
            disableTracking();
            return;
        }
        enableTracking(!!reconfigure);
    };

    window.katTeamOnAnalyticsRevoked = function () {
        disableTracking();
        measurementId = resolveId();
        if (measurementId) {
            window['ga-disable-' + measurementId] = true;
        }
    };
})();