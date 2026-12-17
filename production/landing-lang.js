(function () {
    'use strict';
    var enBtn = document.querySelector('.lang-switcher [data-lang="en"]');
    if (!enBtn) return;
    enBtn.addEventListener('click', function () {
        try { localStorage.setItem('kat-team-lang', 'en'); } catch (e) {}
        window.location.href = '/';
    });
})();
