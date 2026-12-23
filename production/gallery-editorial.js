(function () {
    'use strict';

    function getLang() {
        var lang = document.documentElement.getAttribute('lang') || 'ro';
        return /^en\b/i.test(String(lang)) ? 'en' : 'ro';
    }

    function pick(obj) {
        if (!obj) return '';
        var lang = getLang();
        return obj[lang] || obj.en || obj.ro || '';
    }

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function getItems() {
        return window.KAT_TEAM_GALLERY || [];
    }

    function renderMosaic() {
        var mosaic = document.getElementById('galleryMosaic');
        if (!mosaic) return;

        var items = getItems();
        mosaic.innerHTML = items.map(function (item, index) {
            var alt = pick(item.alt) || ('Gallery image ' + item.id);
            var size = item.size || 'sm';
            var delay = (Math.min(index, 8) * 0.06).toFixed(2);

            return (
                '<figure class="gallery-mosaic__item gallery-mosaic__item--' + escapeHtml(size) + '"' +
                    ' style="--gallery-delay: ' + delay + 's"' +
                    ' data-gallery-index="' + index + '">' +
                    '<button type="button" class="gallery-mosaic__btn" aria-label="' + escapeHtml(alt) + '">' +
                        '<img' +
                            ' class="gallery-mosaic__img"' +
                            ' src="' + escapeHtml(item.thumb) + '"' +
                            ' data-full-src="' + escapeHtml(item.full) + '"' +
                            ' alt="' + escapeHtml(alt) + '"' +
                            ' width="640"' +
                            ' height="480"' +
                            ' loading="lazy"' +
                            ' decoding="async"' +
                        '>' +
                        '<span class="gallery-mosaic__shade" aria-hidden="true"></span>' +
                        '<span class="gallery-mosaic__accent" aria-hidden="true"></span>' +
                    '</button>' +
                '</figure>'
            );
        }).join('');
    }

    function initLightbox() {
        var root = document.getElementById('gallery-lightbox');
        if (!root) return;

        var lbImg = root.querySelector('.gallery-lightbox__img');
        var btnClose = root.querySelector('.gallery-lightbox__close');
        var btnPrev = root.querySelector('.gallery-lightbox__prev');
        var btnNext = root.querySelector('.gallery-lightbox__next');
        var counter = root.querySelector('.gallery-lightbox__counter');
        var currentIndex = 0;
        var touchStartX = 0;
        var touchDeltaX = 0;
        var lastTrigger = null;

        function dialogFocusables() {
            return [btnClose, btnPrev, btnNext].filter(function (el) {
                return el && !el.disabled;
            });
        }

        function items() {
            return getItems();
        }

        function updateLightbox() {
            var list = items();
            if (!list.length || !lbImg) return;
            var item = list[currentIndex];
            if (!item) return;
            lbImg.src = item.full;
            lbImg.alt = pick(item.alt) || '';
            if (counter) {
                counter.textContent = (currentIndex + 1) + ' / ' + list.length;
            }
            if (btnPrev) btnPrev.disabled = list.length < 2;
            if (btnNext) btnNext.disabled = list.length < 2;
        }

        function openAt(index) {
            var list = items();
            if (!list.length) return;
            currentIndex = Math.max(0, Math.min(index, list.length - 1));
            lastTrigger = document.activeElement;
            updateLightbox();
            root.classList.add('is-open');
            root.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
            document.body.classList.add('gallery-lightbox-open');
            if (btnClose) btnClose.focus();
        }

        function closeLightbox() {
            root.classList.remove('is-open');
            root.setAttribute('aria-hidden', 'true');
            if (lbImg) {
                lbImg.removeAttribute('src');
                lbImg.alt = '';
            }
            document.body.style.overflow = '';
            document.body.classList.remove('gallery-lightbox-open');
            if (lastTrigger && typeof lastTrigger.focus === 'function') {
                try { lastTrigger.focus(); } catch (err) { /* ignore */ }
            }
            lastTrigger = null;
        }

        function goNext() {
            var list = items();
            if (list.length < 2) return;
            currentIndex = (currentIndex + 1) % list.length;
            updateLightbox();
        }

        function goPrev() {
            var list = items();
            if (list.length < 2) return;
            currentIndex = (currentIndex - 1 + list.length) % list.length;
            updateLightbox();
        }

        document.addEventListener('click', function (e) {
            var btn = e.target.closest && e.target.closest('.gallery-mosaic__btn');
            if (!btn) return;
            var figure = btn.closest('[data-gallery-index]');
            if (!figure) return;
            var idx = parseInt(figure.getAttribute('data-gallery-index'), 10);
            if (isNaN(idx)) return;
            e.preventDefault();
            openAt(idx);
        });

        if (btnClose) btnClose.addEventListener('click', function (e) {
            e.stopPropagation();
            closeLightbox();
        });
        if (btnPrev) btnPrev.addEventListener('click', function (e) {
            e.stopPropagation();
            goPrev();
        });
        if (btnNext) btnNext.addEventListener('click', function (e) {
            e.stopPropagation();
            goNext();
        });

        root.addEventListener('click', function (e) {
            if (e.target === root) closeLightbox();
        });

        document.addEventListener('keydown', function (e) {
            if (!root.classList.contains('is-open')) return;
            if (e.key === 'Escape') {
                e.preventDefault();
                closeLightbox();
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                goNext();
            } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                goPrev();
            } else if (e.key === 'Tab') {
                var nodes = dialogFocusables();
                if (!nodes.length) return;
                var first = nodes[0];
                var last = nodes[nodes.length - 1];
                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                } else if (nodes.indexOf(document.activeElement) === -1) {
                    e.preventDefault();
                    first.focus();
                }
            }
        });

        root.addEventListener('touchstart', function (e) {
            if (!e.changedTouches || !e.changedTouches[0]) return;
            touchStartX = e.changedTouches[0].clientX;
            touchDeltaX = 0;
        }, { passive: true });

        root.addEventListener('touchmove', function (e) {
            if (!e.changedTouches || !e.changedTouches[0]) return;
            touchDeltaX = e.changedTouches[0].clientX - touchStartX;
        }, { passive: true });

        root.addEventListener('touchend', function () {
            if (Math.abs(touchDeltaX) < 50) return;
            if (touchDeltaX < 0) goNext();
            else goPrev();
            touchDeltaX = 0;
        });
    }

    function init() {
        renderMosaic();
        initLightbox();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    document.addEventListener('languagechange', renderMosaic);
})();
