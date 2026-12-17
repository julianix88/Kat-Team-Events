(function () {
    'use strict';

    var loadedSources = Object.create(null);

    document.querySelectorAll('[data-lazy-video]').forEach(function (wrap) {
        var video = wrap.querySelector('video');
        var btn = wrap.querySelector('.artist-video-play');
        if (!video || !btn) return;

        function showPlayButton() {
            btn.hidden = false;
        }

        video.addEventListener('error', showPlayButton);

        btn.addEventListener('click', function () {
            var src = video.getAttribute('data-src');
            if (!src) return;
            if (!video.getAttribute('src')) {
                video.src = src;
                loadedSources[src] = true;
                try {
                    video.load();
                } catch (e) { /* ignore */ }
            }
            btn.hidden = true;
            var playPromise = video.play();
            if (playPromise && typeof playPromise.catch === 'function') {
                playPromise.catch(showPlayButton);
            }
        });
    });
})();