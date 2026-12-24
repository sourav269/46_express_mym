(function () {
  'use strict';
  var root = document.documentElement;

  /* ---------- language (Bangla default) ---------- */
  var KEY = '46x-lang';
  function setLang(l) {
    root.setAttribute('data-lang', l);
    root.setAttribute('lang', l);
    document.querySelectorAll('[data-set-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-set-lang') === l));
    });
    try { localStorage.setItem(KEY, l); } catch (e) {}
  }
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  setLang(saved === 'en' || saved === 'bn' ? saved : 'bn');
  document.querySelectorAll('[data-set-lang]').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-set-lang')); });
  });

  /* ---------- boarding city picker ---------- */
  var road = document.querySelector('.road');
  if (!road) return;
  var stops = Array.prototype.slice.call(road.querySelectorAll('.stop'));
  var results = Array.prototype.slice.call(document.querySelectorAll('.result'));
  var current = 0;

  function select(i, focus) {
    if (i === current && stops[i].getAttribute('aria-checked') === 'true') return;
    road.setAttribute('data-dir', i < current ? 'left' : 'right');
    current = i;
    road.setAttribute('data-stop', String(i));
    stops.forEach(function (s, k) {
      var on = k === i;
      s.setAttribute('aria-checked', String(on));
      s.setAttribute('tabindex', on ? '0' : '-1');
    });
    results.forEach(function (r, k) { r.hidden = k !== i; });
    if (focus) stops[i].focus();
  }
  stops.forEach(function (s, i) {
    s.addEventListener('click', function () { select(i, false); });
    s.addEventListener('keydown', function (e) {
      var k = e.key, n = stops.length;
      if (k === 'ArrowRight' || k === 'ArrowDown') { e.preventDefault(); select((current + 1) % n, true); }
      if (k === 'ArrowLeft' || k === 'ArrowUp') { e.preventDefault(); select((current - 1 + n) % n, true); }
    });
  });

  /* ---------- one reveal: the road draws, the coach drives in ---------- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { road.classList.add('is-in'); io.disconnect(); }
      });
    }, { threshold: 0.5 });
    io.observe(road);
  } else {
    road.classList.add('is-in');
  }
})();
