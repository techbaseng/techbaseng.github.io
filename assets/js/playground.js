/* "Try it" for code blocks in lessons and project sessions.
   HTML, Python and JavaScript blocks get a button that opens an editable copy of the code with a live result.
   The result runs in a sandboxed frame from this site (no access to the site, the account or saved progress). Nothing is saved. */
(function () {
  'use strict';
  var HTML_FRAME = '/holiday-task/sandbox/index.html';   /* fixed addresses, never read from the page */
  var RUN_FRAME = '/holiday-task/runner/index.html';
  var MAX = 20000;                                         /* longest piece of code we will run */
  var LANGS = { html: 'html', python: 'python', py: 'python', 'starter.py': 'python', javascript: 'js', js: 'js' };

  function el(tag, attrs, text) {
    var n = document.createElement(tag);
    for (var k in attrs) if (Object.prototype.hasOwnProperty.call(attrs, k)) n.setAttribute(k, attrs[k]);
    if (text) n.textContent = text;
    return n;
  }
  function looksLikeHtml(src) { return /<\s*[a-z!][^>]*>/i.test(src); }
  /* a block that loads its own css or js files cannot work inside the isolated preview, so it gets no button */
  function needsOtherFiles(src) { return /<\s*script[^>]*\ssrc\s*=|<\s*link[^>]*rel\s*=\s*["']?stylesheet/i.test(src); }
  /* JavaScript that works on a web page's own elements has nothing to work on here */
  function needsAPage(src) { return /\b(document|window|localStorage|fetch|XMLHttpRequest)\b/.test(src); }

  function enhance(wrap) {
    var langEl = wrap.querySelector('.v2-code-lang');
    var code = wrap.querySelector('.v2-code-body code');
    var bar = wrap.querySelector('.v2-code-bar');
    if (!langEl || !code || !bar) return;
    var lang = LANGS[langEl.textContent.trim().toLowerCase()];
    if (!lang) return;
    var start = code.innerText;
    if (start.length > MAX || start.replace(/\s/g, '').length < 3) return;
    if (lang === 'html' && (!looksLikeHtml(start) || needsOtherFiles(start))) return;
    if (lang === 'js' && needsAPage(start)) return;
    function asksForTyping(t) { return lang === 'python' ? /\binput\s*\(/.test(t) : /\bprompt\s*\(/.test(t); }
    var wantsInput = asksForTyping(start);

    var btn = el('button', { type: 'button', class: 'copy-btn try-btn', 'aria-expanded': 'false' }, 'Try it');
    var copy = bar.querySelector('.copy-btn');
    bar.insertBefore(btn, copy || null);

    var panel = null, frame = null, ta = null, inp = null, note = null;
    function stop() { if (frame) { frame.onload = null; frame.src = 'about:blank'; } if (note && lang !== 'html') note.textContent = 'Stopped. Press Run to start again.'; }
    function run() {
      if (!frame || !ta) return;
      var text = ta.value.slice(0, MAX), typed = inp ? inp.value : '';
      if (lang === 'html') {
        frame.onload = function () { frame.contentWindow.postMessage({ type: 'hc-run', code: text }, '*'); };
        frame.src = HTML_FRAME + '?r=' + Date.now();   /* a fresh load clears any old page and its listeners */
      } else {
        frame.hidden = false;
        frame.onload = function () { frame.contentWindow.postMessage({ type: 'tb-run', lang: lang, code: text, input: typed }, '*'); };
        frame.src = RUN_FRAME + '?r=' + Date.now();
        if (note) note.textContent = lang === 'python' ? 'Python loads the first time you press Run. Nothing here is saved.' : 'Change the code, then press Run. Nothing here is saved.';
      }
    }
    function open() {
      if (!panel) {
        panel = el('div', { class: 'try-panel' });
        ta = el('textarea', { class: 'try-edit', spellcheck: 'false', 'aria-label': 'Edit the code and press Run', autocapitalize: 'off', autocorrect: 'off' });
        ta.value = start;
        panel.appendChild(ta);
        if (lang !== 'html') {   /* shown only while the code asks for typing */
          inp = el('textarea', { class: 'try-in', spellcheck: 'false', rows: '2', 'aria-label': 'Answers for input, one per line', placeholder: 'This code asks for typing. Write each answer on its own line here.' });
          inp.hidden = !wantsInput;
          panel.appendChild(inp);
          ta.addEventListener('input', function () { inp.hidden = !asksForTyping(ta.value); });
        }
        var row = el('div', { class: 'try-row' });
        var go = el('button', { type: 'button', class: 'try-go' }, 'Run');
        var reset = el('button', { type: 'button', class: 'try-reset' }, 'Reset');
        row.appendChild(go); row.appendChild(reset);
        if (lang !== 'html') { var halt = el('button', { type: 'button', class: 'try-reset' }, 'Stop'); row.appendChild(halt); halt.addEventListener('click', stop); }
        note = el('span', { class: 'try-note' }, lang === 'html' ? 'Change the code, then press Run. Nothing here is saved.' : 'Press Run to see the result. Nothing here is saved.');
        row.appendChild(note);
        frame = el('iframe', { class: 'try-frame', title: 'Result of your code', sandbox: 'allow-scripts', referrerpolicy: 'no-referrer' });
        if (lang !== 'html') frame.hidden = true;
        panel.appendChild(row); panel.appendChild(frame);
        wrap.appendChild(panel);
        go.addEventListener('click', run);
        reset.addEventListener('click', function () { ta.value = start; run(); });
        ta.addEventListener('keydown', function (e) {
          if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); run(); }
          if (e.key === 'Tab' && !e.shiftKey) {            /* keep spaces instead of leaving the box */
            e.preventDefault();
            var s = ta.selectionStart; ta.value = ta.value.slice(0, s) + '    ' + ta.value.slice(ta.selectionEnd);
            ta.selectionStart = ta.selectionEnd = s + 4;
          }
        });
        if (lang === 'html') run();   /* HTML shows straight away; Python waits for Run so nothing large downloads by accident */
      }
      panel.hidden = false;
      btn.setAttribute('aria-expanded', 'true');
      btn.textContent = 'Hide';
    }
    function close() {
      if (panel) panel.hidden = true;
      btn.setAttribute('aria-expanded', 'false');
      btn.textContent = 'Try it';
    }
    btn.addEventListener('click', function () {
      if (btn.getAttribute('aria-expanded') === 'true') close(); else open();
    });
  }

  function init() { var all = document.querySelectorAll('.v2-code-wrap'); for (var i = 0; i < all.length; i++) enhance(all[i]); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
