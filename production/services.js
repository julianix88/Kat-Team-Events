(function () {
    'use strict';

    var EQUIP_LABELS = {
        en: {
            open: 'VIEW TECHNICAL EQUIPMENT',
            close: 'HIDE TECHNICAL EQUIPMENT'
        },
        ro: {
            open: 'VEZI ECHIPAMENTUL TEHNIC',
            close: 'ASCUNDE ECHIPAMENTUL TEHNIC'
        }
    };

    function getLang() {
        return document.documentElement.getAttribute('lang') || 'en';
    }

    function pick(obj) {
        if (!obj) return '';
        var lang = getLang();
        if (lang === 'en-GB') lang = 'en';
        return obj[lang] || obj.en || obj.ro || '';
    }

    function pickHref(item) {
        if (!item || !item.href) return '';
        if (typeof item.href === 'string') return item.href;
        return pick(item.href);
    }

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function equipLabels() {
        var lang = getLang();
        return EQUIP_LABELS[lang] || EQUIP_LABELS.en;
    }

    function render() {
        var grid = document.getElementById('servicesGrid');
        if (!grid) return;

        var items = window.KAT_TEAM_SERVICES || [];
        grid.innerHTML = items.map(function (item, index) {
            var title = pick(item.title);
            var desc = pick(item.desc);
            var icon = item.icon || 'star';
            var delay = (index * 0.07).toFixed(2);
            var iconHtml = window.KatTeamIcon
                ? window.KatTeamIcon(icon)
                : '';
            var linkHtml = '';
            var itemHref = pickHref(item);
            if (itemHref) {
                var linkText = pick(item.linkLabel) || title;
                linkHtml =
                    '<p class="services-item__more"><a href="' + escapeHtml(itemHref) + '">' +
                    escapeHtml(linkText) + '</a></p>';
            }

            return (
                '<li class="services-item" style="--services-delay: ' + delay + 's">' +
                    '<div class="services-item__icon" aria-hidden="true">' +
                        iconHtml +
                    '</div>' +
                    '<h3 class="services-item__title">' + escapeHtml(title) + '</h3>' +
                    '<p class="services-item__desc">' + escapeHtml(desc) + '</p>' +
                    linkHtml +
                    '<span class="services-item__accent" aria-hidden="true"></span>' +
                '</li>'
            );
        }).join('');
    }

    function updateToggleLabel(btn, open) {
        if (!btn) return;
        var labels = equipLabels();
        btn.setAttribute('data-label-open', labels.open);
        btn.setAttribute('data-label-close', labels.close);
        var labelEl = btn.querySelector('.services-equipment-toggle__label');
        if (labelEl) labelEl.textContent = open ? labels.close : labels.open;
    }

    function initEquipmentToggle() {
        var btn = document.getElementById('offerEquipmentToggle');
        var panel = document.getElementById('offerEquipment');
        if (!btn || !panel) return;

        updateToggleLabel(btn, !panel.hidden);

        btn.addEventListener('click', function () {
            var open = panel.hidden;
            panel.hidden = !open;
            btn.setAttribute('aria-expanded', String(open));
            btn.classList.toggle('is-open', open);
            updateToggleLabel(btn, open);
            if (open) {
                try {
                    panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                } catch (e) {}
            }
        });
    }

    function syncToggleOnLang() {
        var btn = document.getElementById('offerEquipmentToggle');
        var panel = document.getElementById('offerEquipment');
        if (!btn || !panel) return;
        updateToggleLabel(btn, !panel.hidden);
    }

    function init() {
        render();
        initEquipmentToggle();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    document.addEventListener('languagechange', function () {
        render();
        syncToggleOnLang();
    });
})();
