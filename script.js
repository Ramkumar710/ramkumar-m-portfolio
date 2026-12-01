(function () {
  var doc = document.documentElement;
  doc.classList.add('js');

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

  // Active nav link (Featured projects highlights "Personal Projects")
  var links = Array.prototype.slice.call(menu.querySelectorAll('a'));
  var secs = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
  function setActive() {
    var y = window.scrollY + 140, id = secs[0].id;
    secs.forEach(function (s) { if (s.offsetTop <= y) id = s.id; });
    if (id === 'work') id = 'projects';
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) id = 'contact';
    links.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + id); });
  }
  window.addEventListener('scroll', setActive, { passive: true });
  setActive();

  // Scroll reveal + stat counters
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function count(el) {
    var end = +el.dataset.count;
    if (reduce) { el.textContent = end.toLocaleString('en-IN'); return; }
    var t0 = null;
    (function step(t) {
      t0 = t0 || t;
      var p = Math.min((t - t0) / 1400, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))).toLocaleString('en-IN');
      if (p < 1) requestAnimationFrame(step);
    })(performance.now());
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

  document.getElementById('yr').textContent = new Date().getFullYear();
})();
