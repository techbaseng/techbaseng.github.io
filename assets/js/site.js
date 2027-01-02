/* Techbase company pages: spotlight hover, path finder, testimonial slider, counters, filters,
   photo viewer, FAQ filter, forms, reading progress. Plain JavaScript, no dependencies. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* spotlight that follows the pointer */
  $$('.spot').forEach(function (el) {
    el.addEventListener('pointermove', function (e) {
      var r = el.getBoundingClientRect();
      el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      el.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  /* animated counters */
  var counters = $$('[data-count]');
  if (counters.length && 'IntersectionObserver' in window && !reduce) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        cio.unobserve(en.target);
        var el = en.target, end = parseInt(el.getAttribute('data-count'), 10), t0 = null, suffix = el.getAttribute('data-suffix') === '+' ? '+' : '';
        var step = function (t) {
          if (t0 === null) t0 = t;
          var p = Math.min(1, (t - t0) / 1100);
          el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + (p >= 1 ? suffix : '');
          if (p < 1) requestAnimationFrame(step);
        };
        el.textContent = '0'; requestAnimationFrame(step);
      });
    }, { threshold: 0.5 });
    counters.forEach(function (c) { cio.observe(c); });
  }

  /* path finder tabs (arrow keys, roving tabindex) */
  $$('[data-pathfinder]').forEach(function (box) {
    var tabs = $$('[role="tab"]', box), panels = $$('[role="tabpanel"]', box);
    var select = function (i, focus) {
      tabs.forEach(function (t, j) { t.setAttribute('aria-selected', j === i ? 'true' : 'false'); t.tabIndex = j === i ? 0 : -1; });
      panels.forEach(function (p, j) { if (j === i) p.removeAttribute('data-js-hidden'); else p.setAttribute('data-js-hidden', ''); });
      if (focus) tabs[i].focus();
    };
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(i); });
      t.addEventListener('keydown', function (e) {
        var k = e.key, n = tabs.length;
        if (k === 'ArrowRight') { e.preventDefault(); select((i + 1) % n, true); }
        else if (k === 'ArrowLeft') { e.preventDefault(); select((i - 1 + n) % n, true); }
        else if (k === 'Home') { e.preventDefault(); select(0, true); }
        else if (k === 'End') { e.preventDefault(); select(n - 1, true); }
      });
    });
  });

  /* testimonial slider + read more */
  $$('[data-slider]').forEach(function (box) {
    var track = $('.tslider-track', box);
    $$('[data-slide]', box).forEach(function (b) {
      b.addEventListener('click', function () {
        var card = track.querySelector('.tcard');
        var w = card ? card.getBoundingClientRect().width + 20 : 320;
        track.scrollBy({ left: w * parseInt(b.getAttribute('data-slide'), 10), behavior: reduce ? 'auto' : 'smooth' });
      });
    });
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') track.scrollBy({ left: 300 }); else if (e.key === 'ArrowLeft') track.scrollBy({ left: -300 });
    });
  });
  function initClamp(scope) {
    $$('[data-clamp]', scope).forEach(function (p) {
      var btn = p.parentNode.parentNode.querySelector('[data-clamp-toggle]');
      if (!btn) return;
      p.classList.add('is-clamped');
      if (p.scrollHeight <= p.clientHeight + 2) { p.classList.remove('is-clamped'); return; }
      btn.hidden = false;
      btn.addEventListener('click', function () {
        var open = p.classList.toggle('is-clamped') === false;
        btn.textContent = open ? 'Show less' : 'Read more';
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    });
  }
  initClamp(document);

  /* portfolio year filter */
  $$('[data-filter-group]').forEach(function (g) {
    var items = $$('[data-year]', g.parentNode);
    $$('[data-filter]', g).forEach(function (b) {
      b.addEventListener('click', function () {
        var y = b.getAttribute('data-filter');
        $$('[data-filter]', g).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        items.forEach(function (it) { it.hidden = !(y === 'all' || it.getAttribute('data-year') === y); });
      });
    });
  });

  /* FAQ filter + open the question named in the address */
  var ff = $('#faq-filter');
  if (ff) {
    var empty = $('#faq-empty');
    ff.addEventListener('input', function () {
      var q = ff.value.trim().toLowerCase(), n = 0;
      $$('.faq').forEach(function (d) { var ok = !q || d.getAttribute('data-search').indexOf(q) > -1; d.hidden = !ok; if (ok) n++; });
      if (empty) empty.classList.toggle('is-visible', n === 0);
    });
    var openHash = function () { var d = location.hash && $(location.hash); if (d && d.classList && d.classList.contains('faq')) d.open = true; };
    openHash(); window.addEventListener('hashchange', openHash);
  }

  /* photo viewer */
  var lb = $('#lightbox');
  if (lb && typeof lb.showModal === 'function') {
    var img = $('img', lb), cap = $('figcaption', lb);
    $$('[data-lightbox]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        var thumb = $('img', a);
        img.src = a.getAttribute('href'); img.alt = thumb ? thumb.alt : '';
        cap.textContent = a.getAttribute('data-caption') || '';
        lb.showModal();
      });
    });
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target.closest('.lb-close')) lb.close(); });
  }

  /* reading progress + copy link */
  var bar = $('#read-bar'), body = $('#article-body');
  if (bar && body) {
    var upd = function () {
      var r = body.getBoundingClientRect(), h = r.height - window.innerHeight * 0.6;
      bar.style.width = Math.max(0, Math.min(100, (-r.top + 80) / Math.max(h, 1) * 100)) + '%';
    };
    window.addEventListener('scroll', upd, { passive: true }); upd();
  }
  $$('[data-copy-link]').forEach(function (b) {
    b.addEventListener('click', function () {
      var url = b.getAttribute('data-copy-link');
      var done = function () { var l = $('[data-label]', b); if (l) l.textContent = 'Link copied'; if (window.TB) TB.toast('Link copied'); };
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, function () { window.prompt('Copy this link', url); });
      else window.prompt('Copy this link', url);
    });
  });

  /* enquiry + application forms: stored in Firestore (create-only), see firebase/firestore.rules */
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var WEB3FORMS_KEY = 'b50cc150-6c72-4a68-a4c1-2063c99fd35d'; // public by design; messages go to the inbox it was created with
  function sendMail(to, kind, data) {
    var body = {};
    Object.keys(data).forEach(function (k) { body[k] = data[k]; });
    body.access_key = WEB3FORMS_KEY;
    body.subject = (kind === 'applications' ? 'Instructor application' : kind === 'subscribe' ? 'Blog subscription request' : 'Website enquiry') + ' from ' + (data.name || data.email || 'the Techbase website');
    return fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().then(function (j) { return r.ok && j.success === true; }); })
      .catch(function () { return false; });
  }

  // If sending fails, offer the typed message as an email or WhatsApp message instead of losing it.
  function showFallback(form, status, data, kind) {
    var old = form.querySelector('.form-fallback'); if (old) old.remove();
    var text = (kind === 'applications' ? 'Instructor application' : kind === 'subscribe' ? 'Blog subscription request' : 'Website enquiry') + '\n\n' + Object.keys(data).map(function (k) { return k + ': ' + data[k]; }).join('\n');
    var mail = form.getAttribute('data-mail-to'), wa = form.getAttribute('data-wa');
    var box = document.createElement('div'); box.className = 'form-fallback';
    if (mail && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mail)) { var a = document.createElement('a'); a.className = 'btn btn--ghost'; a.href = 'mailto:' + encodeURIComponent(mail).replace(/%40/g, '@') + '?subject=' + encodeURIComponent(kind === 'applications' ? 'Instructor application' : kind === 'subscribe' ? 'Blog subscription request' : 'Website enquiry') + '&body=' + encodeURIComponent(text); a.textContent = 'Send by email'; box.appendChild(a); }
    if (wa) {
      try {
        var waUrl = new URL(wa, window.location.origin);
        var waHost = waUrl.hostname.toLowerCase();
        var waAllowed = (waUrl.protocol === 'https:' || waUrl.protocol === 'http:') && (waHost === 'wa.me' || waHost === 'api.whatsapp.com');
        if (waAllowed) {
          var w = document.createElement('a'); w.className = 'btn btn--ghost';
          w.href = waUrl.toString() + (waUrl.search ? '&' : '?') + 'text=' + encodeURIComponent(text);
          w.target = '_blank'; w.rel = 'noopener noreferrer'; w.textContent = 'Send on WhatsApp'; box.appendChild(w);
        }
      } catch (e) {}
    }
    status.insertAdjacentElement('afterend', box);
  }


  /* ---- sections edited in the admin area (gallery, partners, process) replace the built-in version when saved ---- */
  var liveEls = $$('[data-live]');
  if (liveEls.length && document.body.getAttribute('data-accounts') === 'on') {
    var BASE = (document.body.getAttribute('data-root') || '').replace(/[^a-z0-9_.\/-]/gi, '');
    var FB = { p: document.body.getAttribute('data-fb-project'), k: document.body.getAttribute('data-fb-key') };
    // Reads one public document straight from Firestore's web address (no sign-in code needed); null when missing.
    var rest = function (path) {
      if (!FB.p || !FB.k) return Promise.resolve(null);
      return fetch('https://firestore.googleapis.com/v1/projects/' + encodeURIComponent(FB.p) + '/databases/(default)/documents/' + path + '?key=' + encodeURIComponent(FB.k))
        .then(function (r) { return r.ok ? r.json() : null; }).then(function (d) { return d && d.fields ? d.fields : null; }).catch(function () { return null; });
    };
    var plain = function (v) {
      if (!v) return null;
      if ('stringValue' in v) return v.stringValue;
      if ('mapValue' in v) { var o = {}, f = v.mapValue.fields || {}; Object.keys(f).forEach(function (k) { o[k] = plain(f[k]); }); return o; }
      if ('arrayValue' in v) return (v.arrayValue.values || []).map(plain);
      return null;
    };
    var mk = function (tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt !== undefined) e.textContent = txt; return e; };
    var sizesP = null;
    var photoSizes = function () {
      if (!sizesP) sizesP = fetch(BASE + 'assets/data/blog.json').then(function (r) { return r.json(); }).then(function (d) { return d.photos || {}; }).catch(function () { return {}; });
      return sizesP;
    };
    var picture = function (it, size, alt) {
      var img = mk('img'); img.alt = alt || ''; img.loading = 'lazy'; img.decoding = 'async';
      if (it.url && /^https:\/\/commons\.wikimedia\.org\/wiki\/Special:FilePath\/[^\s"'<>]+$/.test(it.url)) img.src = it.url;
      else if (it.image) { rest('postImages/' + it.image).then(function (f) { if (f && f.data && /^data:image\//.test(f.data.stringValue || '')) img.src = f.data.stringValue; }); }
      else if (it.photo) {
        // every photo exists only at the sizes it was built in, so look the real sizes up instead of guessing
        var pname = String(it.photo).replace(/[^a-z0-9_-]/gi, '');
        photoSizes().then(function (all) {
          var ws = (all[pname] && all[pname].widths) || [480], want = ws.filter(function (w) { return w >= size; })[0] || ws[ws.length - 1];
          img.src = BASE + 'assets/img/photos/' + encodeURIComponent(pname) + '-' + encodeURIComponent(want) + '.webp';
        });
      }
      else if (it.logo) img.src = BASE + 'assets/img/partners/' + encodeURIComponent(String(it.logo).replace(/[^a-z0-9_-]/gi, '')) + '.webp';
      return img;
    };
    var clear = function (el) { while (el.firstChild) el.removeChild(el.firstChild); };
    var renderers = {
      gallery: function (el, items) { clear(el); items.forEach(function (it, i) { var f = mk('figure', 'g' + (i + 1)); f.appendChild(picture(it, 960, it.alt)); el.appendChild(f); }); },
      process: function (el, items) { clear(el); items.forEach(function (it, i) { var li = mk('li', 'reveal is-in'); li.appendChild(mk('span', 'n', (i < 9 ? '0' : '') + (i + 1))); li.appendChild(mk('h3', '', it.t)); li.appendChild(mk('p', '', it.d)); el.appendChild(li); }); },
      partners: function (el, items) {
        clear(el);
        [['school', 'Partner schools'], ['org', 'Partner organisations']].forEach(function (g) {
          var rows = items.filter(function (it) { return (it.kind === 'org' ? 'org' : 'school') === g[0]; });
          if (!rows.length) return;
          el.appendChild(mk('h3', 'group-label', g[1]));
          var ul = mk('ul', 'partner-grid');
          rows.forEach(function (it) {
            var li = mk('li', 'reveal is-in'), tile = mk('span', 'logo-tile'); tile.appendChild(picture(it, 480, it.name + ' logo')); li.appendChild(tile);
            li.appendChild(mk('b', '', it.name)); if (it.place) li.appendChild(mk('small', '', it.place)); ul.appendChild(li);
          });
          el.appendChild(ul);
        });
      },
      testimonials: function (el, items) {
        clear(el);
        items.forEach(function (it, i) {
          var f = mk('figure', 'tcard tcard--full reveal is-in'), m = mk('span', 'tcard-mark'); m.setAttribute('aria-hidden', 'true'); f.appendChild(m);
          var bq = mk('blockquote'); bq.appendChild(mk('p', '', it.quote)); f.appendChild(bq);
          var cap = mk('figcaption'), av = mk('span', 'avatar', (it.name || '?').trim().split(/\s+/).pop().charAt(0)); av.setAttribute('aria-hidden', 'true');
          var who = mk('span'); who.appendChild(mk('b', '', it.name)); who.appendChild(mk('small', '', it.role));
          cap.appendChild(av); cap.appendChild(who); f.appendChild(cap); el.appendChild(f);
        });
      },
      'testimonials-slider': function (el, items) {
        clear(el);
        items.forEach(function (it) {
          var f = mk('figure', 'tcard'), m = mk('span', 'tcard-mark'); m.setAttribute('aria-hidden', 'true'); f.appendChild(m);
          var bq = mk('blockquote'), p = mk('p', 'quote-text', it.quote); p.setAttribute('data-clamp', ''); bq.appendChild(p); f.appendChild(bq);
          var t = mk('button', 'link-btn', 'Read more'); t.type = 'button'; t.hidden = true; t.setAttribute('data-clamp-toggle', ''); t.setAttribute('aria-expanded', 'false'); f.appendChild(t);
          var cap = mk('figcaption'), av = mk('span', 'avatar', (it.name || '?').trim().split(/\s+/).pop().charAt(0)); av.setAttribute('aria-hidden', 'true');
          var who = mk('span'); who.appendChild(mk('b', '', it.name)); who.appendChild(mk('small', '', it.role));
          cap.appendChild(av); cap.appendChild(who); f.appendChild(cap); el.appendChild(f);
        });
        initClamp(el);
      },
      faq: function (el, items) {
        var tpl = el.querySelector('summary svg'); clear(el);
        items.forEach(function (it, i) {
          var d = mk('details', 'faq'), sm = mk('summary'); d.id = 'q' + (i + 1); d.setAttribute('data-search', ((it.q || '') + ' ' + (it.a || '')).toLowerCase());
          sm.appendChild(mk('span', '', it.q)); if (tpl) sm.appendChild(tpl.cloneNode(true));
          d.appendChild(sm); d.appendChild(mk('p', '', it.a)); el.appendChild(d);
        });
      },
      team: function (el, items) {
        clear(el);
        items.forEach(function (it, i) {
          var a = mk('article', 'member reveal is-in'), ph = mk('div', 'member-photo');
          if (it.image || it.photo) { ph.appendChild(picture(it, 960, it.name)); } else { ph.appendChild(mk('span', 'member-initial', (it.name || '?').trim().charAt(0))); }
          var body = mk('div', 'member-body'); body.appendChild(mk('h2', '', it.name)); body.appendChild(mk('p', 'member-role', it.role)); body.appendChild(mk('p', '', it.bio));
          var tags = mk('ul', 'tags'); tags.setAttribute('aria-label', 'Expertise'); (Array.isArray(it.expertise) ? it.expertise : []).forEach(function (x) { tags.appendChild(mk('li', '', x)); }); body.appendChild(tags);
          if (/^https:\/\/(www\.)?linkedin\.com\//i.test(it.linkedin || '')) { var l = mk('a', 'link-arrow', (it.name || '').split(' ')[0] + ' on LinkedIn'); l.href = it.linkedin; l.target = '_blank'; l.rel = 'noopener noreferrer'; body.appendChild(l); }
          a.appendChild(ph); a.appendChild(body); el.appendChild(a);
        });
      },
      blogimages: function (el, items) {
        var slug = el.getAttribute('data-slug'), entry = items.filter(function (x) { return x && x.slug === slug; })[0];
        if (!entry) return;
        var imgs = Array.isArray(entry.images) ? entry.images : [];
        if (el.classList.contains('cover-art')) {
          Array.prototype.forEach.call(el.querySelectorAll('img.real-cover'), function (n) { n.remove(); });
          if (imgs[0]) { var c = picture(imgs[0], 1200, imgs[0].alt); c.className = 'stock-cover real-cover'; c.addEventListener('error', function () { c.remove(); }); el.appendChild(c); }
        } else {
          clear(el);
          imgs.slice(1).forEach(function (it) { var f = mk('figure'); f.appendChild(picture(it, 960, it.alt)); if (it.alt) f.appendChild(mk('figcaption', '', it.alt)); el.appendChild(f); });
        }
      },
      contact: function (el, items) {
        var c = items[0] || {}, digits = String(c.phone || '').replace(/[^0-9]/g, '');
        if (digits.charAt(0) === '0') digits = '234' + digits.slice(1);
        $$('[data-c]').forEach(function (n) { var v = c[n.getAttribute('data-c')]; if (typeof v === 'string' && v.trim()) n.textContent = v; });
        if (digits.length >= 10) $$('[data-c-tel]').forEach(function (n) { n.href = 'tel:+' + digits; });
        if (c.address) $$('[data-c-map]').forEach(function (n) { n.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(c.address); });
      },
      'partners-marquee': function (el, items) {
        clear(el);
        [0, 1].forEach(function (rep) { items.forEach(function (it) { var li = mk('li'); var im = picture(it, 480, rep ? '' : it.name + ' logo'); li.appendChild(im); if (rep) li.setAttribute('aria-hidden', 'true'); el.appendChild(li); }); });
      }
    };
    var cache = {};
    liveEls.forEach(function (el) {
      var name = el.getAttribute('data-live'), key = name === 'partners-marquee' ? 'partners' : name;
      cache[key] = cache[key] || rest('siteContent/' + key).then(function (f) { var items = f && f.items ? plain(f.items) : null; return items && items.length ? items : null; });
      cache[key].then(function (items) { if (items && renderers[name]) renderers[name](el, items); });
    });
  }

  $$('form[data-form]').forEach(function (form) {
    var status = $('[data-status]', form), btn = $('button[type="submit"]', form), label = $('[data-label]', btn);
    var say = function (msg, kind) { status.textContent = msg; status.className = 'form-status' + (kind ? ' is-' + kind : ''); };
    var fieldErr = function (name, msg) {
      var f = $('[data-field="' + name + '"]', form); if (!f) return;
      f.classList.toggle('has-error', !!msg); $('.err', f).textContent = msg || '';
      var inp = $('input,select,textarea', f); if (inp) inp.setAttribute('aria-invalid', msg ? 'true' : 'false');
    };
    var checkField = function (el) {
      var v = (el.value || '').trim(), n = el.name, msg = '';
      if (el.required && !v) msg = 'This field is required.';
      else if (n === 'email' && v && !EMAIL.test(v)) msg = 'Enter a valid email address.';
      else if (el.type === 'url' && v && !/^https?:\/\/\S+\.\S+/.test(v)) msg = 'Enter a full link starting with https://';
      fieldErr(n, msg); return msg;
    };
    /* check a field when the person leaves it, and clear its message as soon as they fix it */
    $$('[data-field] input, [data-field] select, [data-field] textarea', form).forEach(function (el) {
      if (!el.name || el.name === 'website') return;
      el.addEventListener('blur', function () { if (el.value || el.dataset.touched) { el.dataset.touched = '1'; checkField(el); } });
      el.addEventListener('input', function () { if (el.getAttribute('aria-invalid') === 'true') checkField(el); });
    });
    /* contact page: /contact/?service=web&who=schools picks the matching options (unknown values are ignored) */
    if (form.getAttribute('data-form') === 'enquiries' && window.URLSearchParams) {
      var q = new URLSearchParams(location.search);
      var pick = function (name, map) {
        var el = $('[name="' + name + '"]', form), key = (q.get(name) || '').toLowerCase();
        if (el && Object.prototype.hasOwnProperty.call(map, key)) {
          Array.prototype.forEach.call(el.options, function (o) { if (o.value === map[key]) el.value = o.value; });
        }
      };
      pick('service', { stem: 'STEM coding and robotics training', web: 'Web and app development', curriculum: 'Curriculum and teaching aids', ai: 'AI and tech solutions' });
      pick('who', { schools: 'School or institution', parents: 'Parent', individual: 'Individual learner', business: 'Organisation or business' });
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = {}, bad = null;
      $$('input,select,textarea', form).forEach(function (el) { if (el.name) data[el.name] = (el.value || '').trim(); });
      if (data.website) return; // honeypot: real people leave this empty
      $$('[data-field]', form).forEach(function (f) {
        var el = $('input,select,textarea', f), msg = checkField(el);
        if (msg && !bad) bad = el;
      });
      if (bad) { bad.focus(); say('Please fix the highlighted fields.', 'err'); return; }
      delete data.website;
      var last = 0; try { last = parseInt(localStorage.getItem('tb:form-last') || '0', 10); } catch (x) { /* ignore */ }
      if (Date.now() - last < 15000) { say('Please wait a few seconds before sending again.', 'err'); return; }
      btn.disabled = true; label.textContent = 'Sending…'; say('');
      var kind = form.getAttribute('data-form'), mailTo = form.getAttribute('data-mail-to');
      // 1) email straight to the Techbase inbox (works without accounts); 2) also keep a copy in the database when it is on
      var mailed = mailTo ? sendMail(mailTo, kind, data) : Promise.resolve(false);
      var saved = document.body.getAttribute('data-accounts') === 'on'
        ? TB.loadAuth().then(function () { if (!TB.auth) throw new Error('unavailable'); return TB.auth.submitForm(kind, data); }).then(function () { return true; }, function () { return false; })
        : Promise.resolve(false);
      Promise.all([mailed, saved]).then(function (r) {
        if (!r[0] && !r[1]) throw new Error('not sent');
        try { localStorage.setItem('tb:form-last', String(Date.now())); } catch (x) { /* ignore */ }
        var fb = form.querySelector('.form-fallback'); if (fb) fb.remove(); form.reset(); say(kind === 'subscribe' ? 'Thank you. You are on the list for new posts.' : 'Thank you. We have your message and will reply soon.', 'ok');
      }).catch(function () {
        say('That did not send. Please try again, or send it with one of the buttons below.', 'err');
        showFallback(form, status, data, kind);
      }).then(function () { btn.disabled = false; label.textContent = form.getAttribute('data-form') === 'applications' ? 'Send application' : 'Send enquiry'; });
    });
  });

  /* services: show the services that suit a visitor, and carry the choice into the enquiry link */
  var pbar = $('[data-persona-bar]');
  if (pbar) {
    var rows = $$('.svc-row'), pcount = $('[data-persona-count]'), personaIds = ['all', 'schools', 'parents', 'business'];
    var SVC_IDS = { stem: 'stem', web: 'web', curriculum: 'curriculum', ai: 'ai' }, WHO_IDS = { all: 'all', schools: 'schools', parents: 'parents', business: 'business' };
    var applyPersona = function (who) {
      who = WHO_IDS[who] || 'all';
      var shown = 0;
      rows.forEach(function (r) {
        var ok = who === 'all' || (r.getAttribute('data-personas') || '').split(' ').indexOf(who) > -1;
        r.hidden = !ok; if (ok) shown++;
        var a = $('[data-enquire]', r);
        var sid = a ? SVC_IDS[a.getAttribute('data-enquire')] : '';
        if (sid) a.setAttribute('href', '../contact/?service=' + sid + (who === 'all' ? '' : '&who=' + who));
      });
      $$('[data-persona]', pbar).forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-persona') === who ? 'true' : 'false'); });
      if (pcount) pcount.textContent = who === 'all' ? '' : shown + (shown === 1 ? ' service suits' : ' services suit') + ' this choice.';
    };
    $$('[data-persona]', pbar).forEach(function (b) { b.addEventListener('click', function () { applyPersona(b.getAttribute('data-persona')); }); });
  }

  /* tools: example starter prompts the visitor can edit and copy */
  var pbox = $('[data-prompt-box]');
  if (pbox) {
    var PROMPTS = {
      notes: 'Act as a [subject] teacher for [class or age group] in Nigeria. Write lesson notes on [topic] that follow the [curriculum or scheme of work]. Include learning objectives, key words, a short explanation, two worked examples and three questions to check understanding.',
      exam: 'Write [number] exam questions on [topic] for [class] [subject]. Mix [multiple choice, short answer and essay] questions, match the difficulty to [term] level, and give the correct answer for each question.',
      guide: 'Write a marking guide for these exam questions: [paste the questions]. For each question give the correct answer, how marks are shared, and common mistakes to watch for. The total is [number] marks.'
    };
    var out = $('[data-prompt-out]', pbox), picks = $$('[data-prompt-pick]', pbox), cbtn = $('[data-prompt-copy]', pbox);
    var showPrompt = function (k) {
      out.value = PROMPTS[k] || PROMPTS.notes;
      picks.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-prompt-pick') === k ? 'true' : 'false'); });
    };
    picks.forEach(function (b) { b.addEventListener('click', function () { showPrompt(b.getAttribute('data-prompt-pick')); }); });
    showPrompt('notes');
    cbtn.addEventListener('click', function () {
      var label = $('[data-label]', cbtn), done = function () { label.textContent = 'Copied'; setTimeout(function () { label.textContent = 'Copy prompt'; }, 1800); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(out.value).then(done, function () { out.select(); });
      else { out.select(); try { if (document.execCommand('copy')) done(); } catch (x) { /* ignore */ } }
    });
  }

  /* blog: long year lists show the newest six first, with a button for the rest (all posts stay in the page for no-JS and search engines) */
  $$('.cards-3').forEach(function (list) {
    var cards = $$(':scope > .pcard', list), LIMIT = 6;
    if (cards.length <= LIMIT + 2) return;
    var extra = cards.slice(LIMIT); extra.forEach(function (c) { c.hidden = true; });
    var year = (list.previousElementSibling && list.previousElementSibling.textContent || '').trim();
    var btn = document.createElement('button'); btn.type = 'button'; btn.className = 'btn btn--ghost show-more';
    btn.textContent = 'Show ' + extra.length + ' more' + (year ? ' from ' + year : '');
    btn.addEventListener('click', function () { extra.forEach(function (c) { c.hidden = false; }); btn.remove(); });
    list.insertAdjacentElement('afterend', btn);
  });
})();
