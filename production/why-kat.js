(function () {
    'use strict';

    function getLang() {
        return document.documentElement.getAttribute('lang') || 'en';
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

    function render() {
        var grid = document.getElementById('whyKatGrid');
        if (!grid) return;

        var items = window.KAT_TEAM_WHY || [];
        if (!items.length) {
            grid.innerHTML = '';
            return;
        }

        grid.innerHTML = items.map(function (item, index) {
            var title = pick(item.title);
            var desc = pick(item.desc);
            var icon = item.icon || 'star';
            var delay = (index * 0.08).toFixed(2);
            var iconHtml = window.KatTeamIcon
                ? window.KatTeamIcon(icon)
                : '';

            return (
                '<article class="why-kat__card" role="listitem" style="--why-delay: ' + delay + 's">' +
                    '<div class="why-kat__icon" aria-hidden="true">' +
                        iconHtml +
                    '</div>' +
                    '<h3 class="why-kat__card-title">' + escapeHtml(title) + '</h3>' +
                    '<p class="why-kat__card-desc">' + escapeHtml(desc) + '</p>' +
                '</article>'
            );
        }).join('');
    }

    function init() {
        render();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    document.addEventListener('languagechange', render);
})();
