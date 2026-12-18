(function () {
    var root = document.documentElement;
    root.classList.remove('no-js');

    // thème clair / sombre (mémorisé)
    var saved = localStorage.getItem('theme');
    if (saved) root.setAttribute('data-theme', saved);
    function svg(d) { return '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; }
    var SUN = svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>');
    var MOON = svg('<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>');
    var BARS = svg('<path d="M4 6h16M4 12h16M4 18h16"/>');
    var CROSS = svg('<path d="M18 6 6 18M6 6l12 12"/>');
    var tBtn = document.querySelector('.theme');
    function icon() { if (tBtn) tBtn.innerHTML = root.getAttribute('data-theme') === 'light' ? MOON : SUN; }
    icon();
    if (tBtn) tBtn.addEventListener('click', function () {
        var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        root.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
        icon();
    });

    // pastille animée sous le lien actif du menu
    var menu = document.querySelector('.menu'), pill = document.querySelector('.menu .pill');
    function place(a) { if (!a || !pill) return; pill.style.left = a.offsetLeft + 'px'; pill.style.width = a.offsetWidth + 'px'; }
    var on = document.querySelector('.menu a.on');
    if (menu) {
        place(on);
        window.addEventListener('resize', function () { place(on); });
        menu.querySelectorAll('a').forEach(function (a) {
            a.addEventListener('mouseenter', function () { place(a); });
        });
        menu.addEventListener('mouseleave', function () { place(on); });
    }

    // menu mobile
    var burger = document.querySelector('.burger');
    if (burger) {
        burger.innerHTML = BARS;
        burger.addEventListener('click', function () {
            var open = menu.classList.toggle('open');
            burger.setAttribute('aria-expanded', open);
            burger.innerHTML = open ? CROSS : BARS;
        });
    }

    // apparition au scroll
    var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll('.rv').forEach(function (el) { io.observe(el); });

    // reflet qui suit la souris sur les cartes
    document.querySelectorAll('.card').forEach(function (c) {
        c.addEventListener('mousemove', function (e) {
            var r = c.getBoundingClientRect();
            c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
            c.style.setProperty('--my', (e.clientY - r.top) + 'px');
        });
    });

    // compteurs
    document.querySelectorAll('[data-count]').forEach(function (el) {
        var end = parseFloat(el.dataset.count), dec = (el.dataset.count.split('.')[1] || '').length, done = false;
        new IntersectionObserver(function (es, o) {
            if (!es[0].isIntersecting || done) return;
            done = true; o.disconnect();
            var t0 = performance.now();
            (function step(t) {
                var p = Math.min((t - t0) / 1400, 1), v = end * (1 - Math.pow(1 - p, 3));
                el.textContent = v.toFixed(dec).replace('.', ',');
                if (p < 1) requestAnimationFrame(step);
            })(t0);
        }).observe(el);
    });

    // copier e-mail / téléphone
    document.querySelectorAll('[data-copy]').forEach(function (b) {
        b.addEventListener('click', function (e) {
            e.preventDefault();
            navigator.clipboard.writeText(b.dataset.copy).then(function () {
                var old = b.textContent; b.textContent = 'Copié ✓';
                setTimeout(function () { b.textContent = old; }, 1400);
            });
        });
    });

    // impression du CV
    var pr = document.querySelector('[data-print]');
    if (pr) pr.addEventListener('click', function () { window.print(); });
})();
