/* Opening animation: parallel requests travel along their lines and reach the backend.
   The lines are one SVG path; each request is a small element moved by the compositor. */
(function () {
  'use strict';

  var calm = window.site.calm, t = window.site.t;
  var hero = document.querySelector('.hero'), stage = hero.querySelector('.stream');
  var portrait = hero.querySelector('.portrait'), btn = hero.querySelector('.stream-toggle');
  var svg = stage.querySelector('svg'), path = svg.querySelector('path'), fade = svg.querySelector('linearGradient');
  var LINES = 20, STEPS = 24, dots = [], runs = [], size = '', seen = true, paused = false;

  for (var i = 0; i < LINES * 2; i++) {
    var el = document.createElement('i');
    if (i % 4 === 1) el.className = 'ok';
    stage.appendChild(el);
    dots.push(el);
  }

  function layout() {
    var box = hero.getBoundingClientRect(), w = box.width, pw = portrait.offsetWidth, ph = portrait.offsetHeight;
    if (size === [w, box.height, pw].join()) return;
    size = [w, box.height, pw].join();
    /* offset* ignores the entrance animation, so the target is where the portrait will stand. */
    var x1 = portrait.offsetLeft + pw * 0.5, y1 = portrait.offsetTop + ph * 0.46;
    var x0 = Math.max(-20, x1 - pw * (w > 760 && w <= 1020 ? 0.7 : 0.98)), top = Math.max(0, y1 - ph * 0.58), span = ph * 1.08;
    var cx = x0 + (x1 - x0) * 0.5, dx = x0 + (x1 - x0) * 0.6, d = '', at = runs.map(function (r) { return r.currentTime; });
    runs.forEach(function (r) { r.cancel(); });
    runs = [];

    dots.forEach(function (el, i) {
      var line = i % LINES, y0 = top + span * line / (LINES - 1), frames = [];
      if (i < LINES) d += 'M' + x0 + ' ' + y0 + 'C' + cx + ' ' + y0 + ' ' + dx + ' ' + y1 + ' ' + x1 + ' ' + y1;
      for (var n = 0; n <= STEPS; n++) {
        var q = n / STEPS, u = 1 - q;
        var x = u * u * u * x0 + 3 * u * u * q * cx + 3 * u * q * q * dx + q * q * q * x1;
        var y = (u * u * u + 3 * u * u * q) * y0 + (3 * u * q * q + q * q * q) * y1;
        var slope = Math.atan2(6 * u * q * (y1 - y0), 3 * u * u * (cx - x0) + 6 * u * q * (dx - cx) + 3 * q * q * (x1 - dx));
        frames.push({ transform: 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) rotate(' + slope.toFixed(3) + 'rad)', opacity: Math.min(1, q * 5) });
      }
      var time = 1000 / (0.16 + line * 7 % 5 * 0.016), start = (line * 0.618 + (i < LINES ? 0 : 0.5)) % 1;
      if (calm.matches) { Object.assign(el.style, frames[Math.round(start * STEPS)]); return; }
      var run = el.animate(frames, { duration: time, iterations: Infinity });
      run.currentTime = at[i] || start * time;
      runs.push(run);
    });
    path.setAttribute('d', d);
    fade.setAttribute('x1', x0); fade.setAttribute('x2', x1);
    sync();
  }
  /* Runs only while it can be seen and nobody has stopped it. */
  function sync() {
    runs.forEach(function (r) { if (seen && !paused) r.play(); else r.pause(); });
    btn.hidden = calm.matches;
  }
  function label() {
    btn.setAttribute('aria-label', t(paused ? 'play' : 'pause'));
    btn.querySelector('use').setAttribute('href', paused ? '#i-play' : '#i-pause');
  }
  btn.addEventListener('click', function () { paused = !paused; label(); sync(); });
  document.addEventListener('langchange', label);
  calm.addEventListener('change', function () { size = ''; layout(); });
  new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; sync(); }).observe(hero);
  new ResizeObserver(layout).observe(hero);
  label();
})();
