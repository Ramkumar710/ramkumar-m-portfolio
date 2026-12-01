(function () {
  var doc = document.documentElement;
  doc.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Mobile menu
  var burger = document.querySelector('.burger');
  var menu = document.getElementById('menu');
  function closeMenu() {
    menu.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }
  burger.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
  });
  menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeMenu); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  // Active nav link
  var links = Array.prototype.slice.call(menu.querySelectorAll('a'));
  var secs = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
  function setActive() {
    var y = window.scrollY + 140, id = secs[0].id;
    secs.forEach(function (s) { if (s.offsetTop <= y) id = s.id; });
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) id = 'contact';
    links.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + id); });
  }
  window.addEventListener('scroll', setActive, { passive: true });
  setActive();

  // Scroll reveal + counters
  function count(el) {
    var end = +el.dataset.count;
    if (reduce) { el.textContent = end.toLocaleString('en-IN'); return; }
    var t0 = null;
    requestAnimationFrame(function step(t) {
      t0 = t0 || t;
      var p = Math.min((t - t0) / 1400, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))).toLocaleString('en-IN');
      if (p < 1) requestAnimationFrame(step);
    });
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        e.target.querySelectorAll('[data-count]').forEach(count);
        io.unobserve(e.target);
      });
    }, { threshold: 0.15 });
    document.querySelectorAll('.rv').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.rv').forEach(function (el) { el.classList.add('in'); });
  }

  // Skill cards: click (or Enter/Space) zooms one card slightly; click again to release
  var skills = document.querySelectorAll('.skill');
  function toggle(card) {
    var on = !card.classList.contains('zoom');
    skills.forEach(function (c) { c.classList.remove('zoom'); });
    if (on) card.classList.add('zoom');
  }
  skills.forEach(function (c) {
    c.addEventListener('click', function () { toggle(c); });
    c.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(c); }
    });
  });

  // Hero particles (soft cyan/purple/pink dots)
  var cv = document.getElementById('fx');
  if (cv && !reduce) {
    var ctx = cv.getContext('2d'), dots = [], w, h, visible = true;
    var cols = ['34,211,238', '139,92,246', '236,72,153'];
    function size() {
      w = cv.width = cv.offsetWidth; h = cv.height = cv.offsetHeight;
      dots = [];
      for (var i = 0, n = Math.min(60, Math.round(w / 22)); i < n; i++) {
        dots.push({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.8 + .6,
          vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25,
          c: cols[i % 3], a: Math.random() * .5 + .2 });
      }
    }
    function draw() {
      if (visible) {
        ctx.clearRect(0, 0, w, h);
        dots.forEach(function (d) {
          d.x = (d.x + d.vx + w) % w; d.y = (d.y + d.vy + h) % h;
          ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 6.283);
          ctx.fillStyle = 'rgba(' + d.c + ',' + d.a + ')'; ctx.fill();
        });
      }
      requestAnimationFrame(draw);
    }
    size(); draw();
    window.addEventListener('resize', size);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }).observe(cv);
    }
  }

  document.getElementById('yr').textContent = new Date().getFullYear();
})();
