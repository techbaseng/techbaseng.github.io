/* "Try it" for HTML code blocks in lessons and project sessions.
   Adds a button to each code window labelled html. It opens an editable copy of the code
   with a live preview. The preview runs in the same sandboxed frame the Holiday Challenge uses,
   so learner code can never touch the site, the account or any saved progress. */
(function () {
  'use strict';
  var SANDBOX = '/holiday-task/sandbox/index.html';   /* fixed address, never read from the page */
  var MAX = 20000;                                     /* longest piece of code we will run */

  function el(tag, attrs, text) {
    var n = document.createElement(tag);
    for (var k in attrs) if (Object.prototype.hasOwnProperty.call(attrs, k)) n.setAttribute(k, attrs[k]);
    if (text) n.textContent = text;
    return n;
  }

  function looksLikeHtml(src) { return /<\s*[a-z!][^>]*>/i.test(src); }
  /* a block that loads its own css or js files cannot work inside the isolated preview, so it gets no button */
  function needsOtherFiles(src) { return /<\s*script[^>]*\ssrc\s*=|<\s*link[^>]*rel\s*=\s*["']?stylesheet/i.test(src); }

  function enhance(wrap) {
    var lang = wrap.querySelector('.v2-code-lang');
    var code = wrap.querySelector('.v2-code-body code');
    var bar = wrap.querySelector('.v2-code-bar');
    if (!lang || !code || !bar || lang.textContent.trim().toLowerCase() !== 'html') return;
    var start = code.innerText;
    if (!looksLikeHtml(start) || needsOtherFiles(start) || start.length > MAX) return;

    var btn = el('button', { type: 'button', class: 'copy-btn try-btn', 'aria-expanded': 'false' }, 'Try it');
    var copy = bar.querySelector('.copy-btn');
    bar.insertBefore(btn, copy || null);

    var panel = null, frame = null, ta = null;
    function run() {
      if (!frame || !ta) return;
      var code = ta.value.slice(0, MAX);
      frame.onload = function () { frame.contentWindow.postMessage({ type: 'hc-run', code: code }, '*'); };
      frame.src = SANDBOX + '?r=' + Date.now();   /* a fresh load clears any old page and its listeners */
    }
    function open() {
      if (!panel) {
        panel = el('div', { class: 'try-panel' });
        ta = el('textarea', { class: 'try-edit', spellcheck: 'false', 'aria-label': 'Edit the code and press Run', autocapitalize: 'off', autocorrect: 'off' });
        ta.value = start;
        var row = el('div', { class: 'try-row' });
        var go = el('button', { type: 'button', class: 'try-go' }, 'Run');
        var reset = el('button', { type: 'button', class: 'try-reset' }, 'Reset');
        row.appendChild(go); row.appendChild(reset);
        row.appendChild(el('span', { class: 'try-note' }, 'Change the code, then press Run. Nothing here is saved.'));
        frame = el('iframe', { class: 'try-frame', title: 'Preview of your code', sandbox: 'allow-scripts', referrerpolicy: 'no-referrer' });
        panel.appendChild(ta); panel.appendChild(row); panel.appendChild(frame);
        wrap.appendChild(panel);
        go.addEventListener('click', run);
        reset.addEventListener('click', function () { ta.value = start; run(); });
        ta.addEventListener('keydown', function (e) {
          if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); run(); }
          if (e.key === 'Tab' && !e.shiftKey) {            /* keep two spaces instead of leaving the box */
            e.preventDefault();
            var s = ta.selectionStart; ta.value = ta.value.slice(0, s) + '  ' + ta.value.slice(ta.selectionEnd);
            ta.selectionStart = ta.selectionEnd = s + 2;
          }
        });
        run();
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
