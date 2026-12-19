/* Techbase Academy: project pages (overview and sessions).
   Progress uses the same storage keys as lessons (tb:done:<slug>), so it saves to the learner's account like any course. */
(function () {
  'use strict';
  var TB = window.TB || { load: function (k, f) { return f; }, save: function () {}, toast: function () {} };

  /* ---------- project overview: progress, ticks, continue ---------- */
  var page = document.querySelector('[data-project-page]');
  if (page) {
    var slug = String(page.getAttribute('data-project-page')).replace(/[^a-z0-9-]/g, '');
    var items = Array.prototype.slice.call(document.querySelectorAll('.lesson[data-file]'));
    var paint = function () {
      var done = TB.load('tb:done:' + slug, []);
      if (!Array.isArray(done)) done = [];
      var count = 0;
      items.forEach(function (it) {
        var on = done.indexOf(it.getAttribute('data-file')) > -1;
        it.classList.toggle('is-done', on);
        if (on) count++;
      });
      var pc = document.getElementById('progress-card');
      if (pc && count > 0) {
        pc.classList.add('has-progress');
        pc.querySelector('.bar > i').style.width = Math.round(count / items.length * 100) + '%';
        pc.querySelector('[data-progress-text]').textContent = count + ' of ' + items.length + ' sessions done';
      }
      var cont = document.getElementById('continue-btn'), start = document.getElementById('start-btn');
      var last = TB.load('tb:last:' + slug, null), target = null;
      if (last && typeof last.f === 'string') {
        items.forEach(function (i) { if (i.getAttribute('data-file') === last.f) target = last.f; });
      }
      if (!target && count > 0) {
        items.some(function (i) { if (!i.classList.contains('is-done')) { target = i.getAttribute('data-file'); return true; } return false; });
      }
      if (cont && target) {
        cont.href = target + '/';
        cont.querySelector('[data-label]').textContent = 'Continue with ' + target.replace('session-', 'Session ').replace(/^Session 0/, 'Session ');
        cont.hidden = false;
        if (start) start.classList.add('btn--ghost');
      }
    };
    paint();
    window.addEventListener('tb:repaint', paint);
  }

  /* ---------- session page ---------- */
  var main = document.getElementById('project-session');
  if (!main) return;
  var cslug = String(main.getAttribute('data-course')).replace(/[^a-z0-9-]/g, '');
  var file = String(main.getAttribute('data-file')).replace(/[^a-z0-9-]/g, '');
  TB.save('tb:last:' + cslug, { f: file, t: main.getAttribute('data-title'), n: main.getAttribute('data-num') });

  var mark = document.getElementById('mark-done');
  if (mark) {
    var paintMark = function () {
      var on = TB.load('tb:done:' + cslug, []).indexOf(file) > -1;
      mark.setAttribute('aria-pressed', on ? 'true' : 'false');
      mark.querySelector('[data-label]').textContent = on ? 'Marked as done' : 'Mark as done';
    };
    mark.addEventListener('click', function () {
      var d = TB.load('tb:done:' + cslug, []), i = d.indexOf(file);
      if (i > -1) d.splice(i, 1); else d.push(file);
      TB.save('tb:done:' + cslug, d); paintMark();
      if (i === -1) TB.toast('Nice work. Session saved as done.');
    });
    paintMark();
    window.addEventListener('tb:repaint', paintMark);
  }

  /* copy buttons */
  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('[data-action="copy"]');
    if (!btn) return;
    var wrap = btn.closest('.v2-code-wrap'), code = wrap && wrap.querySelector('code');
    if (!code) return;
    var text = code.innerText;
    var ok = function () {
      var label = btn.querySelector('[data-label]') || btn, old = label.textContent;
      label.textContent = 'Copied'; btn.classList.add('copied');
      setTimeout(function () { label.textContent = old; btn.classList.remove('copied'); }, 1800);
    };
    var fallback = function () {
      var ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
      try { if (document.execCommand('copy')) ok(); } catch (err) { /* ignore */ }
      ta.remove();
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, fallback); else fallback();
  });

  /* reading bar */
  var bar = document.getElementById('lesson-bar');
  if (bar) {
    var tick = function () {
      var r = main.getBoundingClientRect(), total = r.height - window.innerHeight * 0.6;
      var p = total > 0 ? Math.min(1, Math.max(0, (-r.top + window.innerHeight * 0.2) / total)) : 1;
      bar.style.width = Math.round(p * 100) + '%';
    };
    window.addEventListener('scroll', tick, { passive: true }); window.addEventListener('resize', tick); tick();
  }

  /* contents list: highlight the section in view */
  var links = Array.prototype.slice.call(document.querySelectorAll('.side-toc a'));
  if (links.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id); });
      });
    }, { rootMargin: '-15% 0px -70% 0px' });
    Array.prototype.forEach.call(main.querySelectorAll('h2[id]'), function (h) { io.observe(h); });
  }
})();
