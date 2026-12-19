(function () {
    'use strict';

    var reduceMotion = false;

    function prefersReducedMotion() {
        return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    function getItems(root) {
        return Array.prototype.slice.call(root.querySelectorAll('.faq-item'));
    }

    function setOpen(item, open, animate) {
        var trigger = item.querySelector('.faq-item__trigger');
        var panel = item.querySelector('.faq-item__panel');
        var inner = panel && panel.querySelector('.faq-item__panel-inner');
        if (!trigger || !panel || !inner) return;

        var shouldAnimate = animate !== false && !reduceMotion;

        if (open) {
            item.classList.add('is-open');
            trigger.setAttribute('aria-expanded', 'true');
            panel.setAttribute('aria-hidden', 'false');
            if ('inert' in panel) panel.inert = false;

            if (!shouldAnimate) {
                panel.style.height = 'auto';
                return;
            }

            panel.style.height = panel.offsetHeight + 'px';
            requestAnimationFrame(function () {
                panel.style.height = inner.scrollHeight + 'px';
            });
            var onEnd = function (e) {
                if (e.propertyName !== 'height') return;
                panel.removeEventListener('transitionend', onEnd);
                if (item.classList.contains('is-open')) panel.style.height = 'auto';
            };
            panel.addEventListener('transitionend', onEnd);
        } else {
            if (shouldAnimate && panel.style.height === 'auto') {
                panel.style.height = inner.scrollHeight + 'px';
                panel.offsetHeight; // force reflow
            }

            item.classList.remove('is-open');
            trigger.setAttribute('aria-expanded', 'false');
            panel.setAttribute('aria-hidden', 'true');
            if ('inert' in panel) panel.inert = true;

            if (!shouldAnimate) {
                panel.style.height = '0px';
                return;
            }

            requestAnimationFrame(function () {
                panel.style.height = '0px';
            });
        }
    }

    function closeOthers(root, except) {
        getItems(root).forEach(function (item) {
            if (item === except) return;
            if (item.classList.contains('is-open')) setOpen(item, false, true);
        });
    }

    function initAccordion(root) {
        getItems(root).forEach(function (item) {
            var trigger = item.querySelector('.faq-item__trigger');
            var panel = item.querySelector('.faq-item__panel');
            if (!trigger || !panel) return;

            panel.style.height = '0px';
            if ('inert' in panel) panel.inert = true;

            trigger.addEventListener('click', function () {
                var isOpen = item.classList.contains('is-open');
                if (isOpen) {
                    setOpen(item, false, true);
                } else {
                    closeOthers(root, item);
                    setOpen(item, true, true);
                }
            });
        });
    }

    function initDisclosures() {
        var faqSection = document.getElementById('faq');
        var openFromHash = window.location.hash === '#faq';

        document.querySelectorAll('.faq-disclosure').forEach(function (disclosure) {
            var openForHash = openFromHash && faqSection && faqSection.contains(disclosure);
            if (openForHash) {
                disclosure.open = true;
            } else {
                disclosure.removeAttribute('open');
            }
        });
    }

    function init() {
        reduceMotion = prefersReducedMotion();
        initDisclosures();
        document.querySelectorAll('[data-faq-accordion]').forEach(initAccordion);
        window.addEventListener('hashchange', initDisclosures);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
