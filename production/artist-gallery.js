(function () {
    'use strict';

    var FLIP_MS = 720;

    var ARTIST_DEFS = [
        { id: 'dj', bioKey: 'dj_text', roleKey: 'artist_role_dj', videoSrc: 'video/optimized/dj-kat-720p.mp4' },
        { id: 'singer', bioKey: 'diana_text', roleKey: 'artist_role_singer', videoSrc: 'video/optimized/diana-onofrei-720p.mp4' },
        { id: 'mc', bioKey: 'iulian_text', roleKey: 'artist_role_mc', videoSrc: 'video/optimized/mc-iulian-arama-720p.mp4' }
    ];

    var galleryEl = null;
    var expandedEl = null;
    var stageEl = null;
    var currentIndex = -1;
    var isAnimating = false;
    /** Sources already assigned to expanded video this session (HTTP cache reuse on reopen). */
    var expandedVideoLoadedSrcs = Object.create(null);

    function getLang() {
        var lang = document.documentElement.getAttribute('lang') || 'ro';
        return /^en\b/i.test(String(lang)) ? 'en' : 'ro';
    }

    function t(key) {
        var dict = window.KatTeamI18n && window.KatTeamI18n[getLang()];
        return (dict && dict[key]) || '';
    }

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function getMembers() {
        var members = window.KAT_TEAM_MEMBERS || [];
        return ARTIST_DEFS.map(function (def, index) {
            var m = members[index] || {};
            return {
                id: def.id,
                name: m.name || '',
                image: m.image || '',
                imageWidth: m.imageWidth || 600,
                imageHeight: m.imageHeight || 900,
                roleKey: def.roleKey,
                bioKey: def.bioKey,
                videoSrc: def.videoSrc,
                blurb: (m.blurb && (m.blurb[getLang()] || m.blurb.en || m.blurb.ro)) || '',
                alt: (m.alt && (m.alt[getLang()] || m.alt.en || m.alt.ro)) || m.name || ''
            };
        });
    }

    function renderGallery() {
        if (!galleryEl) return;
        var members = getMembers();
        var openLabel = t('artist_open_profile') || (getLang() === 'ro' ? 'Vezi profilul' : 'View profile');

        galleryEl.innerHTML = members.map(function (member, index) {
            var delay = (index * 0.1).toFixed(2);
            return (
                '<li class="meet-team__card artist-flip-card" data-artist-index="' + index + '" style="--reveal-delay: ' + delay + 's">' +
                    '<button type="button" class="meet-team__link artist-flip-card__trigger" aria-expanded="false" aria-controls="artistExpandedView">' +
                        '<div class="artist-flip-card__scene">' +
                            '<div class="artist-flip-card__inner">' +
                                '<div class="artist-flip-card__face artist-flip-card__face--front">' +
                                    '<div class="meet-team__media">' +
                                        '<img class="meet-team__photo" src="' + escapeHtml(member.image) + '" alt="' + escapeHtml(member.alt) + '" width="' + member.imageWidth + '" height="' + member.imageHeight + '" loading="lazy" decoding="async">' +
                                        '<span class="meet-team__media-accent" aria-hidden="true"></span>' +
                                    '</div>' +
                                    '<div class="meet-team__meta">' +
                                        '<h3 class="meet-team__name">' + escapeHtml(member.name) + '</h3>' +
                                        '<p class="meet-team__role">' + escapeHtml(t(member.roleKey)) + '</p>' +
                                        (member.blurb ? '<p class="meet-team__blurb">' + escapeHtml(member.blurb) + '</p>' : '') +
                                    '</div>' +
                                '</div>' +
                                '<div class="artist-flip-card__face artist-flip-card__face--back" aria-hidden="true">' +
                                    '<span class="artist-flip-card__back-label">' + escapeHtml(openLabel) + '</span>' +
                                '</div>' +
                            '</div>' +
                        '</div>' +
                    '</button>' +
                '</li>'
            );
        }).join('');

        galleryEl.querySelectorAll('.artist-flip-card__trigger').forEach(function (btn) {
            btn.addEventListener('click', function () {
                var card = btn.closest('.artist-flip-card');
                var index = parseInt(card.getAttribute('data-artist-index'), 10);
                if (!isNaN(index)) openArtist(index, card);
            });
        });
    }

    function populateExpanded(index) {
        var members = getMembers();
        var member = members[index];
        if (!member) return;

        document.getElementById('expandedArtistName').textContent = member.name;
        document.getElementById('expandedArtistRole').textContent = t(member.roleKey);
        document.getElementById('expandedArtistBio').textContent = t(member.bioKey);
        document.getElementById('expandedArtistPhoto').src = member.image;
        document.getElementById('expandedArtistPhoto').alt = member.alt;
        document.getElementById('expandedArtistCounter').textContent = (index + 1) + ' / ' + members.length;

        var prevBtn = document.getElementById('expandedPrevBtn');
        var nextBtn = document.getElementById('expandedNextBtn');
        if (prevBtn) prevBtn.disabled = index === 0;
        if (nextBtn) nextBtn.disabled = index === members.length - 1;

        var videoWrap = document.getElementById('expandedVideoWrap');
        var video = document.getElementById('expandedArtistVideo');
        var playBtn = document.getElementById('expandedVideoPlay');
        unloadArtistVideo();
        if (member.videoSrc && videoWrap && video) {
            videoWrap.hidden = false;
            video.setAttribute('data-src', member.videoSrc);
            if (member.image) video.setAttribute('poster', member.image);
            if (playBtn) playBtn.hidden = false;
        } else if (videoWrap) {
            videoWrap.hidden = true;
        }
    }

    function unloadArtistVideo() {
        var video = document.getElementById('expandedArtistVideo');
        var playBtn = document.getElementById('expandedVideoPlay');
        if (!video) return;
        try { video.pause(); } catch (e) { /* ignore */ }
        video.removeAttribute('src');
        while (video.firstChild) video.removeChild(video.firstChild);
        try { video.load(); } catch (e2) { /* ignore */ }
        if (playBtn) playBtn.hidden = false;
    }

    function attachExpandedVideoSrc(video, src) {
        if (!video || !src) return;
        if (video.getAttribute('src') === src) return;
        video.src = src;
        expandedVideoLoadedSrcs[src] = true;
    }

    function playArtistVideo() {
        var video = document.getElementById('expandedArtistVideo');
        var playBtn = document.getElementById('expandedVideoPlay');
        if (!video) return;
        var src = video.getAttribute('data-src');
        if (!src) return;
        attachExpandedVideoSrc(video, src);
        if (playBtn) playBtn.hidden = true;
        var playPromise = video.play();
        if (playPromise && typeof playPromise.catch === 'function') {
            playPromise.catch(function () {
                if (playBtn) playBtn.hidden = false;
            });
        }
    }

    function openArtist(index, selectedCard) {
        if (isAnimating || index === currentIndex && expandedEl && !expandedEl.hidden) return;
        if (!galleryEl || !expandedEl || !stageEl) return;

        isAnimating = true;
        currentIndex = index;

        var cards = galleryEl.querySelectorAll('.artist-flip-card');
        cards.forEach(function (card, i) {
            card.classList.toggle('artist-flip-card--fading', i !== index);
        });

        if (!selectedCard) {
            selectedCard = cards[index];
        }
        var inner = selectedCard && selectedCard.querySelector('.artist-flip-card__inner');
        if (inner) {
            selectedCard.classList.add('artist-flip-card--flipped');
        }

        var done = function () {
            populateExpanded(index);
            stageEl.classList.add('artists-stage--expanded');
            expandedEl.hidden = false;
            galleryEl.setAttribute('aria-hidden', 'true');
            expandedEl.setAttribute('aria-hidden', 'false');
            galleryEl.querySelectorAll('.artist-flip-card__trigger').forEach(function (trigger, i) {
                trigger.setAttribute('aria-expanded', i === index ? 'true' : 'false');
            });
            isAnimating = false;
            var backBtn = expandedEl.querySelector('.artist-expanded__back');
            if (backBtn) backBtn.focus();
        };

        if (inner) {
            var timer = window.setTimeout(done, FLIP_MS);
            inner.addEventListener('transitionend', function onEnd(ev) {
                if (ev.propertyName !== 'transform') return;
                inner.removeEventListener('transitionend', onEnd);
                window.clearTimeout(timer);
                done();
            });
        } else {
            done();
        }
    }

    function closeGalleryExpanded() {
        if (isAnimating) return;
        currentIndex = -1;
        stageEl.classList.remove('artists-stage--expanded');
        expandedEl.hidden = true;
        expandedEl.setAttribute('aria-hidden', 'true');
        galleryEl.removeAttribute('aria-hidden');

        unloadArtistVideo();

        galleryEl.querySelectorAll('.artist-flip-card').forEach(function (card) {
            card.classList.remove('artist-flip-card--flipped', 'artist-flip-card--fading');
        });
        galleryEl.querySelectorAll('.artist-flip-card__trigger').forEach(function (trigger) {
            trigger.setAttribute('aria-expanded', 'false');
        });

        var firstCard = galleryEl.querySelector('.artist-flip-card__trigger');
        if (firstCard) firstCard.focus();
    }

    function switchArtist(delta) {
        var members = getMembers();
        var next = currentIndex + delta;
        if (next < 0 || next >= members.length) return;
        populateExpanded(next);
        currentIndex = next;
        galleryEl.querySelectorAll('.artist-flip-card__trigger').forEach(function (trigger, i) {
            trigger.setAttribute('aria-expanded', i === next ? 'true' : 'false');
        });
    }

    function init() {
        galleryEl = document.getElementById('artistsGallery');
        expandedEl = document.getElementById('artistExpandedView');
        stageEl = document.getElementById('artistsStage');
        if (!galleryEl || !expandedEl || !stageEl) return;

        renderGallery();

        var backBtn = expandedEl.querySelector('.artist-expanded__back');
        if (backBtn) backBtn.addEventListener('click', closeGalleryExpanded);

        var prevBtn = document.getElementById('expandedPrevBtn');
        var nextBtn = document.getElementById('expandedNextBtn');
        var playBtn = document.getElementById('expandedVideoPlay');
        var video = document.getElementById('expandedArtistVideo');
        if (prevBtn) prevBtn.addEventListener('click', function () { switchArtist(-1); });
        if (nextBtn) nextBtn.addEventListener('click', function () { switchArtist(1); });
        if (playBtn) playBtn.addEventListener('click', playArtistVideo);
        if (video) {
            video.addEventListener('play', function () {
                if (playBtn) playBtn.hidden = true;
            });
            video.addEventListener('error', function () {
                if (playBtn) playBtn.hidden = false;
            });
            video.addEventListener('pause', function () {
                if (playBtn && video.currentTime && !video.ended) return;
            });
        }

        document.addEventListener('keydown', function (e) {
            if (currentIndex < 0 || expandedEl.hidden) return;
            if (e.key === 'Escape') {
                e.preventDefault();
                closeGalleryExpanded();
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                switchArtist(1);
            } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                switchArtist(-1);
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    document.addEventListener('languagechange', function () {
        renderGallery();
        if (currentIndex >= 0) {
            populateExpanded(currentIndex);
            galleryEl.querySelectorAll('.artist-flip-card__trigger').forEach(function (trigger, i) {
                trigger.setAttribute('aria-expanded', i === currentIndex ? 'true' : 'false');
            });
        }
    });
})();
