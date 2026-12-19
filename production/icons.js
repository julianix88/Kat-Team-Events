/**
 * Small local SVG sprite — replaces the Font Awesome kit.
 */
(function () {
    'use strict';

    var SPRITE_ID = 'kt-icon-sprite';

    var SPRITE =
        '<svg xmlns="http://www.w3.org/2000/svg" id="' + SPRITE_ID + '" aria-hidden="true" focusable="false" style="position:absolute;width:0;height:0;overflow:hidden">' +
        '<symbol id="kt-star" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2.6l2.4 6.9h7.2l-5.8 4.3 2.2 6.9L12 16.6 6 20.7l2.2-6.9L2.4 9.5h7.2z"/></symbol>' +
        '<symbol id="kt-play" viewBox="0 0 24 24"><path fill="currentColor" d="M8 5.2v13.6l11-6.8z"/></symbol>' +
        '<symbol id="kt-chevron-left" viewBox="0 0 24 24"><path fill="currentColor" d="M15.4 4.6L7 12l8.4 7.4 1.2-1.4L9.7 12l6.9-6z"/></symbol>' +
        '<symbol id="kt-chevron-right" viewBox="0 0 24 24"><path fill="currentColor" d="M8.6 4.6L7.4 6 14.3 12l-6.9 6 1.2 1.4L17 12z"/></symbol>' +
        '<symbol id="kt-chevron-down" viewBox="0 0 24 24"><path fill="currentColor" d="M4.6 8.6L6 7.4 12 13.3l6-5.9 1.4 1.2L12 16z"/></symbol>' +
        '<symbol id="kt-envelope" viewBox="0 0 24 24"><path fill="currentColor" d="M3 5h18v14H3zm9 7.2L4.7 7h14.6z"/></symbol>' +
        '<symbol id="kt-phone" viewBox="0 0 24 24"><path fill="currentColor" d="M6.6 3.5c.4-.4 1.1-.5 1.6-.2l3 1.7c.5.3.8.9.7 1.5l-.4 2.3c-.1.4.1.9.4 1.2l2.6 2.6c.3.3.8.5 1.2.4l2.3-.4c.6-.1 1.2.2 1.5.7l1.7 3c.3.5.2 1.2-.2 1.6l-1.5 1.5c-.9.9-2.3 1.2-3.5.7-2.8-1.1-5.4-2.9-7.5-5.1S4.4 9.3 3.3 6.5c-.5-1.2-.2-2.6.7-3.5z"/></symbol>' +
        '<symbol id="kt-volume-high" viewBox="0 0 24 24"><path fill="currentColor" d="M4 9h4l5-4v14l-5-4H4zm12.2 1.2a3 3 0 0 1 0 3.6l-1.2-1a1.5 1.5 0 0 0 0-1.6zm2.3-2.6a6 6 0 0 1 0 8.8l-1.2-1.1a4.4 4.4 0 0 0 0-6.6z"/></symbol>' +
        '<symbol id="kt-volume-xmark" viewBox="0 0 24 24"><path fill="currentColor" d="M4 9h4l5-4v14l-5-4H4zm11.2 1.1l1.4-1.4 1.4 1.4 1.4-1.4 1.1 1.1-1.4 1.4 1.4 1.4-1.1 1.1-1.4-1.4-1.4 1.4-1.1-1.1 1.4-1.4-1.4-1.4z"/></symbol>' +
        '<symbol id="kt-headphones" viewBox="0 0 24 24"><path fill="currentColor" d="M12 3a8 8 0 0 0-8 8v7a2.5 2.5 0 0 0 2.5 2.5H8V12H6.2A6.8 6.8 0 0 1 12 5.2 6.8 6.8 0 0 1 17.8 12H16v8.5h1.5A2.5 2.5 0 0 0 20 18v-7a8 8 0 0 0-8-8z"/></symbol>' +
        '<symbol id="kt-microphone" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a3.5 3.5 0 0 1 3.5 3.5v6a3.5 3.5 0 1 1-7 0v-6A3.5 3.5 0 0 1 12 2zm7 9.5a1 1 0 1 0-2 0 5 5 0 1 1-10 0 1 1 0 1 0-2 0 7 7 0 0 0 6 6.9V21h-3v2h8v-2h-3v-2.6a7 7 0 0 0 6-6.9z"/></symbol>' +
        '<symbol id="kt-comments" viewBox="0 0 24 24"><path fill="currentColor" d="M4 4h12a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H9l-5 4v-4H4a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3zm16 3h1a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3h-1v3l-3.5-3H14v-1.1c.7-.2 1.3-.6 1.8-1.1H20a1 1 0 0 0 1-1V10a1 1 0 0 0-1-1h-1z"/></symbol>' +
        '<symbol id="kt-wand-magic-sparkles" viewBox="0 0 24 24"><path fill="currentColor" d="M15.6 2.2l1.2 2.6 2.6 1.2-2.6 1.2-1.2 2.6-1.2-2.6-2.6-1.2 2.6-1.2zM4.2 13.3l9.6-9.6 2.8 2.8-9.6 9.6zM3 20.3l3.4-1.1-2.3-2.3zM18 13l1 2 2 1-2 1-1 2-1-2-2-1 2-1z"/></symbol>' +
        '<symbol id="kt-whatsapp" viewBox="0 0 24 24"><path fill="currentColor" d="M12.04 2C6.5 2 2 6.37 2 11.76c0 1.72.46 3.4 1.33 4.88L2 22l5.54-1.45a10.2 10.2 0 0 0 4.5 1.04h.04c5.54 0 10.04-4.37 10.04-9.76C22.12 6.37 17.58 2 12.04 2zm5.84 13.84c-.24.68-1.4 1.3-1.94 1.34-.5.04-1.12.06-1.8-.11-.42-.1-.95-.3-1.64-.59-2.88-1.25-4.76-4.16-4.9-4.35-.14-.2-1.16-1.54-1.16-2.94s.73-2.08 1-2.36c.24-.26.53-.33.7-.33h.5c.16 0 .38-.06.6.46.24.54.8 1.96.88 2.1.08.14.12.3.02.48-.1.2-.14.3-.28.46-.14.16-.3.36-.42.48-.14.14-.28.3-.12.58.16.3.7 1.16 1.5 1.88 1.04.92 1.9 1.2 2.18 1.34.28.14.44.12.6-.06.18-.2.74-.86.94-1.16.2-.3.4-.24.66-.14.28.1 1.74.82 2.04.97.3.14.5.22.58.34.08.14.08.78-.16 1.46z"/></symbol>' +
        '<symbol id="kt-facebook" viewBox="0 0 24 24"><path fill="currentColor" d="M14.5 8.5V6.8c0-.7.5-1.1 1.2-1.1H17V3h-2.4C12 3 10.5 4.6 10.5 7v1.5H8v2.7h2.5V21h3v-7.8h2.5l.5-2.7z"/></symbol>' +
        '<symbol id="kt-facebook-f" viewBox="0 0 24 24"><path fill="currentColor" d="M14.5 8.5V6.8c0-.7.5-1.1 1.2-1.1H17V3h-2.4C12 3 10.5 4.6 10.5 7v1.5H8v2.7h2.5V21h3v-7.8h2.5l.5-2.7z"/></symbol>' +
        '<symbol id="kt-instagram" viewBox="0 0 24 24"><path fill="currentColor" d="M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5zm8 2H8a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3zm-4 3.2A3.8 3.8 0 1 1 8.2 12 3.8 3.8 0 0 1 12 8.2zm0 2A1.8 1.8 0 1 0 13.8 12 1.8 1.8 0 0 0 12 10.2zM17.4 7a1 1 0 1 1-1 1 1 1 0 0 1 1-1z"/></symbol>' +
        '<symbol id="kt-google" viewBox="0 0 24 24"><path fill="currentColor" d="M21.6 12.3c0-.7-.1-1.4-.2-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3z"/><path fill="currentColor" d="M12 22c2.7 0 5-0.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22z"/><path fill="currentColor" d="M6.4 13.9A6 6 0 0 1 6.1 12c0-.7.1-1.3.3-1.9V7.5H3.1A10 10 0 0 0 2 12c0 1.6.4 3.1 1.1 4.5z"/><path fill="currentColor" d="M12 5.9c1.5 0 2.8.5 3.8 1.5l2.8-2.8C17 2.9 14.7 2 12 2A10 10 0 0 0 3.1 7.5l3.3 2.6C7.2 7.7 9.4 5.9 12 5.9z"/></symbol>' +
        '</svg>';

    function ensureSprite() {
        if (document.getElementById(SPRITE_ID)) return;
        var wrap = document.createElement('div');
        wrap.innerHTML = SPRITE;
        var svg = wrap.firstChild;
        var root = document.body || document.documentElement;
        root.insertBefore(svg, root.firstChild);
    }

    function iconName(name) {
        return String(name || 'star').replace(/^fa-/, '');
    }

    window.KatTeamIcon = function (name, extraClass) {
        ensureSprite();
        var cls = 'kt-icon' + (extraClass ? ' ' + extraClass : '');
        return '<svg class="' + cls + '" aria-hidden="true" focusable="false"><use href="#kt-' + iconName(name) + '"></use></svg>';
    };

    if (document.body) {
        ensureSprite();
    } else {
        document.addEventListener('DOMContentLoaded', ensureSprite);
    }
})();
