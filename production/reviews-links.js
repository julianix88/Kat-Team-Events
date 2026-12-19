(function () {
    'use strict';

    var FB_URL = 'https://www.facebook.com/kat.team.events/reviews';

    function googleReviewUrl() {
        var raw = window.GOOGLE_REVIEW_URL;
        if (typeof raw !== 'string') return '';
        return raw.trim();
    }

    function applyReviewLinks() {
        var facebookLink = document.getElementById('reviewLinkFacebook');
        var googleLink = document.getElementById('reviewLinkGoogle');
        var reviewsFab = document.getElementById('reviewsFab');
        var url = googleReviewUrl();

        if (facebookLink) {
            facebookLink.href = FB_URL;
        }

        if (googleLink) {
            if (url) {
                googleLink.href = url;
                googleLink.removeAttribute('hidden');
                googleLink.setAttribute('aria-hidden', 'false');
                googleLink.target = '_blank';
                googleLink.rel = 'noopener noreferrer';
            } else {
                googleLink.setAttribute('hidden', '');
                googleLink.setAttribute('aria-hidden', 'true');
            }
        }

        if (reviewsFab) {
            if (url) {
                reviewsFab.href = url;
                reviewsFab.target = '_blank';
                reviewsFab.rel = 'noopener noreferrer';
            } else {
                reviewsFab.href = '#reviews';
                reviewsFab.removeAttribute('target');
                reviewsFab.removeAttribute('rel');
            }
        }
    }

    window.KAT_applyReviewLinks = applyReviewLinks;

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', applyReviewLinks);
    } else {
        applyReviewLinks();
    }
})();