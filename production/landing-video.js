(function () {
    'use strict';
    document.querySelectorAll('[data-lazy-video]').forEach(function (wrap) {
        var video = wrap.querySelector('video');
        var btn = wrap.querySelector('.artist-video-play');
        if (!video || !btn) return;
        btn.addEventListener('click', function () {
            var src = video.getAttribute('data-src');
            if (src && !video.getAttribute('src')) {
                video.src = src;
                video.load();
            }
            video.play();
            btn.hidden = true;
        });
    });
})();
