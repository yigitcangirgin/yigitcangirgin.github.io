/* The three interactive exhibits. Each one mirrors behaviour in the linked repository. */
(function () {
  'use strict';

  var t = window.site.t;
  var calm = window.site.calm;
  var EASE = 'cubic-bezier(.22,.8,.3,1)';

  /* A stage holds tokens that travel between the slots of its zones. */
  function Stage(el, tokens) {
    this.el = el;
    this.tokens = tokens;
    el.querySelectorAll('.slots').forEach(function (s) {
      for (var i = 0; i < +s.dataset.slots; i++) s.appendChild(document.createElement('i'));
    });
    tokens.forEach(function (tk) { el.appendChild(tk.el); });
    var self = this;
    new ResizeObserver(function () { self.settle(); }).observe(el);
  }
  Stage.prototype.at = function (target) {
    var a = this.el.getBoundingClientRect(), b = target.getBoundingClientRect(), k = this.tokens[0].el.offsetWidth / 2;
    return 'translate(' + (b.left - a.left + b.width / 2 - k) + 'px,' + (b.top - a.top + b.height / 2 - k) + 'px)';
  };
  Stage.prototype.slot = function (zone, i) { return this.el.querySelectorAll('.zone-' + zone + ' .slots i')[i]; };
  /* Put every token where it belongs right now, without motion. */
  Stage.prototype.settle = function () {
    var self = this;
    this.tokens.forEach(function (tk) { tk.el.style.transform = self.at(tk.home); });
  };
  Stage.prototype.stop = function () {
    this.tokens.forEach(function (tk) { tk.el.getAnimations().forEach(function (a) { a.cancel(); }); });
  };

  function whenSeen(el, fn) {
    var io = new IntersectionObserver(function (en) {
      if (en.some(function (e) { return e.isIntersecting; })) { io.disconnect(); fn(); }
    }, { threshold: 0.45 });
    io.observe(el);
  }
  function segmented(box, onPick) {
    var buttons = box.querySelectorAll('.seg button');
    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        buttons.forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); });
        onPick(b.dataset.mode);
      });
    });
  }
  function token(cls, text) {
    var el = document.createElement('span');
    el.className = 'token ' + cls;
    el.textContent = text || '';
    return { el: el, home: null };
  }

  /* StokFatura: 20 parallel requests for 5 units */
  (function () {
    var box = document.getElementById('race');
    var tokens = [];
    for (var i = 0; i < 20; i++) tokens.push(token('request'));
    var stage = new Stage(box.querySelector('.stage'), tokens);
    var gate = box.querySelector('.gate'), stockEl = box.querySelector('.race-stock');
    var okEl = box.querySelector('.n-ok'), noEl = box.querySelector('.n-no'), status = box.querySelector('.race-status');
    var mode = 'guard', run = 0, statusKey = '';

    function say(key) { statusKey = key; status.textContent = key ? t(key) : ''; }
    function reset() {
      stage.stop();
      tokens.forEach(function (tk, i) { tk.home = stage.slot('queue', i); tk.el.dataset.state = ''; });
      stage.settle();
      paint(5, 0, 0);
    }
    function paint(stock, ok, no) {
      stockEl.textContent = String(stock).replace('-', '−');
      okEl.textContent = ok; noEl.textContent = no;
      gate.dataset.state = stock < 0 ? 'broken' : stock === 0 ? 'empty' : '';
    }
    function start() {
      var id = ++run, stock = 5, ok = 0, no = 0;
      reset();
      var order = tokens.slice().sort(function () { return Math.random() - 0.5; });
      function land(tk) {
        var pass = mode === 'naive' || stock > 0;
        if (pass) { stock--; tk.home = stage.slot('ok', ok++); } else tk.home = stage.slot('no', no++);
        tk.el.dataset.state = pass ? 'ok' : 'no';
        paint(stock, ok, no);
        if (ok + no === 20) say(mode === 'naive' ? 'raceDoneNaive' : 'raceDoneGuard');
      }
      if (calm.matches) { order.forEach(land); stage.settle(); return; }
      say('raceRunning');
      order.forEach(function (tk, i) {
        var from = tk.el.style.transform, mid = stage.at(gate);
        tk.el.animate([{ transform: from }, { transform: mid }], { duration: 420, delay: 250 + i * 110, easing: 'cubic-bezier(.5,0,.8,.6)', fill: 'forwards' })
          .finished.then(function () {
            if (id !== run) return;
            land(tk);
            var to = stage.at(tk.home);
            tk.el.style.transform = to;
            tk.el.getAnimations().forEach(function (a) { a.cancel(); });
            tk.el.animate([{ transform: mid }, { transform: to }], { duration: 480, easing: EASE });
          }, function () { /* cancelled by a newer run */ });
      });
    }

    segmented(box, function (m) {
      mode = m;
      box.dataset.mode = m;
      box.querySelector('.sql-guard').hidden = m !== 'guard';
      box.querySelector('.sql-naive').hidden = m !== 'naive';
      start();
    });
    box.querySelector('.race-run').addEventListener('click', start);
    document.addEventListener('langchange', function () { say(statusKey); });
    reset();
    whenSeen(stage.el, function () { if (!run) start(); });
  })();

  /* KargoTakip: ALLOWED_TRANSITIONS from app/router/shipments.py */
  (function () {
    var NEXT = {
      created: ['picked_up', 'cancelled'],
      picked_up: ['in_transit', 'cancelled'],
      in_transit: ['at_branch', 'cancelled'],
      at_branch: ['in_transit', 'out_for_delivery', 'cancelled'],
      out_for_delivery: ['delivered', 'delivery_failed'],
      delivered: [],
      delivery_failed: ['out_for_delivery', 'returned'],
      returned: [],
      cancelled: []
    };
    var box = document.getElementById('machine'), grid = box.querySelector('.states');
    var status = box.querySelector('.machine-status'), log = box.querySelector('.machine-log');
    var now, last, buttons = {};

    function say(key, a, b) {
      last = [key, a, b];
      status.textContent = t(key).replace('{a}', a).replace('{b}', b);
      status.dataset.state = key === 'smNo' ? 'no' : 'ok';
    }
    function paint() {
      Object.keys(buttons).forEach(function (s) {
        var b = buttons[s];
        b.dataset.state = s === now ? 'now' : NEXT[now].indexOf(s) > -1 ? 'open' : '';
        if (s === now) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
      });
    }
    function record() {
      var li = document.createElement('li');
      li.textContent = now;
      log.appendChild(li);
    }
    function reset() { now = 'created'; log.textContent = ''; record(); paint(); say('smStart'); }
    function pick(s) {
      if (NEXT[now].indexOf(s) < 0) {
        say('smNo', now, s);
        if (!calm.matches) buttons[s].animate([{ transform: 'none' }, { transform: 'translateX(-5px)' }, { transform: 'translateX(4px)' }, { transform: 'none' }], { duration: 240 });
        return;
      }
      now = s; record(); paint();
      say(NEXT[s].length ? 'smOk' : 'smEnd');
    }
    Object.keys(NEXT).forEach(function (s) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'state';
      b.innerHTML = s.replace(/_/g, '_<wbr>'); /* long names break at the underscore */
      b.addEventListener('click', function () { pick(s); });
      grid.appendChild(b);
      buttons[s] = b;
    });
    box.querySelector('.machine-reset').addEventListener('click', reset);
    document.addEventListener('langchange', function () { say.apply(null, last); });
    reset();
  })();

  /* DermaGAN: split by photo leaks, split by lesion does not */
  (function () {
    var box = document.getElementById('split');
    var tokens = [];
    'ABCDEF'.split('').forEach(function (l, n) {
      for (var i = 0; i < 3; i++) {
        var tk = token('photo', l);
        tk.el.dataset.lesion = n; tk.lesion = l; tk.shot = i;
        tokens.push(tk);
      }
    });
    var stage = new Stage(box.querySelector('.stage'), tokens), status = box.querySelector('.split-status');
    var mode = 'photo';
    function inTest(tk) { return mode === 'lesion' ? tk.lesion === 'D' : tk.shot === 1 && 'BDF'.indexOf(tk.lesion) > -1; }
    function say() {
      status.textContent = t(mode === 'photo' ? 'spLeak' : 'spClean');
      status.dataset.state = mode === 'photo' ? 'no' : 'ok';
    }
    function arrange(animate) {
      var n = { train: 0, test: 0 };
      tokens.forEach(function (tk, i) {
        var from = getComputedStyle(tk.el).transform, z = inTest(tk) ? 'test' : 'train';
        tk.home = stage.slot(z, n[z]++);
        tk.el.dataset.leak = String(mode === 'photo' && 'BDF'.indexOf(tk.lesion) > -1);
        var to = stage.at(tk.home);
        tk.el.getAnimations().forEach(function (a) { a.cancel(); });
        tk.el.style.transform = to;
        if (animate && !calm.matches) tk.el.animate([{ transform: from }, { transform: to }], { duration: 520, delay: i * 14, easing: EASE, fill: 'backwards' });
      });
      say();
    }
    segmented(box, function (m) { mode = m; arrange(true); });
    document.addEventListener('langchange', say);
    arrange(false);
  })();
})();
