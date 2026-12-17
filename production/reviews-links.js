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
        var googlePrompt = document.getElementById('reviewsGooglePrompt');
        var ctaRow = document.querySelector('.reviews-cta');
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
                googleLink.removeAttribute('href');
                googleLink.setAttribute('hidden', '');
                googleLink.setAttribute('aria-hidden', 'true');
                googleLink.removeAttribute('target');
            }
        }

        if (googlePrompt) {
            if (url) googlePrompt.removeAttribute('hidden');
            else googlePrompt.setAttribute('hidden', '');
        }

        if (ctaRow) {
            ctaRow.classList.toggle('reviews-cta--single', !url);
        }
    }

    window.KAT_applyReviewLinks = applyReviewLinks;

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', applyReviewLinks);
    } else {
        applyReviewLinks();
    }
})();
