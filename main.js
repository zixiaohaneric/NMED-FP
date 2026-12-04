// Shared script: mobile menu, reading progress, back-to-top, contents highlight, hero slider
(function () {
    var toTop = document.querySelector('.to-top');
    var progress = document.querySelector('.progress');
    var tocLinks = document.querySelectorAll('.a-toc a');
    var heads = Array.prototype.map.call(tocLinks, function (a) { return document.querySelector(a.getAttribute('href')); });

    function onScroll() {
        var y = window.scrollY;
        if (toTop) toTop.classList.toggle('show', y > 700);
        if (progress) {
            var h = document.documentElement.scrollHeight - window.innerHeight;
            progress.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
        }
        if (tocLinks.length) {
            var cur = 0;
            heads.forEach(function (el, i) { if (el && el.getBoundingClientRect().top < 160) cur = i; });
            tocLinks.forEach(function (a, i) { a.classList.toggle('on', i === cur); });
        }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (toTop) toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

    var btn = document.querySelector('.menu-btn');
    if (btn) btn.addEventListener('click', function () {
        var nav = document.querySelector('.nav');
        var open = nav.classList.toggle('open');
        btn.setAttribute('aria-expanded', open);
        btn.textContent = open ? '✕' : '☰';
    });

    var slider = document.querySelector('.slider');
    if (slider) {
        var slides = slider.querySelectorAll('.slide');
        var box = slider.querySelector('.slider-dots');
        var i = 0, timer;
        slides.forEach(function (s, n) {
            var b = document.createElement('button');
            b.setAttribute('aria-label', 'Slide ' + (n + 1));
            b.addEventListener('click', function () { go(n); restart(); });
            box.appendChild(b);
        });
        var dots = box.querySelectorAll('button');
        function go(n) {
            slides[i].classList.remove('active'); dots[i].classList.remove('on');
            i = (n + slides.length) % slides.length;
            slides[i].classList.add('active'); dots[i].classList.add('on');
        }
        function restart() { clearInterval(timer); timer = setInterval(function () { go(i + 1); }, 5000); }
        go(0); restart();
    }
})();
