/* Techbase Olympiad Challenge: age-based coding tasks for children. Progress is kept in this browser only. */
(function () {
  "use strict";
  var KEY = "tb-holiday-v1";
  var TITLES = ["Rookie Coder", "Circuit Cadet", "Code Ranger", "Byte Hero", "Tech Legend", "Master Maker"];
  var PRAISE = ["Brilliant!", "You did it!", "Superstar!", "Awesome coding!", "Great thinking!", "Well done!"];
  var BIT_SVG = '<svg viewBox="0 0 64 64" focusable="false"><rect x="29" y="7" width="6" height="11" rx="3" fill="#f5a524"/><circle cx="32" cy="7" r="4.5" fill="#f5a524"/><rect x="13" y="17" width="38" height="31" rx="10" fill="#2457e6"/><rect x="19" y="23" width="26" height="15" rx="7" fill="#fff"/><circle cx="27" cy="30" r="3.2" fill="#0e1525"/><circle cx="37" cy="30" r="3.2" fill="#0e1525"/><rect x="8" y="29" width="5" height="11" rx="2.5" fill="#1a43c0"/><rect x="51" y="29" width="5" height="11" rx="2.5" fill="#1a43c0"/><rect x="21" y="48" width="8" height="8" rx="3" fill="#1a43c0"/><rect x="35" y="48" width="8" height="8" rx="3" fill="#1a43c0"/><path d="M26 42 q6 5 12 0" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>';
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- saved progress ---------- */
  function loadState() {
    var d = { name: "", done: {}, missions: {}, sound: false, last: "", boss: { best: 0, tries: 0, passed: false } };
    try {
      var r = JSON.parse(localStorage.getItem(KEY) || "null");
      if (r && typeof r === "object") {
        if (typeof r.name === "string") d.name = r.name.replace(/[<>]/g, "").slice(0, 30);
        var k, v;
        if (r.done && typeof r.done === "object") for (k in r.done) { v = +r.done[k]; if (/^[a-z0-9]{1,8}$/.test(k) && v >= 1 && v <= 3) d.done[k] = v; }
        if (r.missions && typeof r.missions === "object") for (k in r.missions) if (/^[a-z0-9]{1,8}$/.test(k) && r.missions[k]) d.missions[k] = true;
        if (r.boss && typeof r.boss === "object") { d.boss.best = Math.max(0, Math.min(20, +r.boss.best || 0)); d.boss.tries = Math.max(0, Math.min(999, +r.boss.tries || 0)); d.boss.passed = !!r.boss.passed; }
        d.sound = !!r.sound;
        if (typeof r.last === "string" && /^[a-z]{1,12}$/.test(r.last)) d.last = r.last;
      }
    } catch (e) { /* private mode: play without saving */ }
    return d;
  }
  var S = loadState();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ } try { document.dispatchEvent(new CustomEvent("tb:progress")); } catch (e) { /* ignore */ } }
  function xp() {
    var n = 0, k;
    for (k in S.done) n += S.done[k] * 10 + 10;
    for (k in S.missions) n += 15;
    return n;
  }
  function levelOf(x) { return Math.floor(x / 60); }
  function levelName(x) { return TITLES[Math.min(TITLES.length - 1, levelOf(x))]; }

  /* ---------- small helpers ---------- */
  function h(tag, a, kids) {
    var e = document.createElement(tag), k, v;
    if (a) for (k in a) {
      v = a[k];
      if (v == null || v === false) continue;
      if (k === "class") e.className = v;
      else if (k === "text") e.textContent = v;
      else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? "" : v);
    }
    (kids || []).forEach(function (c) { if (c != null) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return e;
  }
  function clear(el) { while (el.firstChild) el.removeChild(el.firstChild); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function starsText(n) { return "★★★".slice(0, n) + "☆☆☆".slice(0, 3 - n); }

  /* ---------- sounds (off until the child turns them on) ---------- */
  var audio = null;
  function tone(freq, start, len, type) {
    if (!S.sound) return;
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      var o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + start;
      o.type = type || "sine"; o.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.18, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
      o.connect(g); g.connect(audio.destination); o.start(t); o.stop(t + len + 0.02);
    } catch (e) { /* no audio */ }
  }
  var sfx = {
    tap: function () { tone(520, 0, 0.07, "triangle"); },
    good: function () { tone(660, 0, 0.12, "triangle"); tone(880, 0.1, 0.16, "triangle"); },
    bad: function () { tone(220, 0, 0.18, "sawtooth"); },
    gem: function () { tone(988, 0, 0.1, "square"); tone(1319, 0.08, 0.14, "square"); },
    win: function () { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, i * 0.12, 0.2, "triangle"); }); }
  };
  function confetti() {
    if (reduce) return;
    var box = h("div", { class: "hc-confetti", "aria-hidden": "true" }), cols = ["#f5a524", "#2457e6", "#16a34a", "#e11d74", "#8b5cf6", "#06b6d4"];
    for (var i = 0; i < 44; i++) {
      var s = h("i"); s.style.left = Math.random() * 100 + "%"; s.style.background = cols[i % cols.length];
      s.style.animationDelay = Math.random() * 0.6 + "s"; s.style.animationDuration = 2 + Math.random() * 1.6 + "s";
      s.style.transform = "rotate(" + Math.floor(Math.random() * 360) + "deg)"; box.appendChild(s);
    }
    document.body.appendChild(box);
    setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, 4200);
  }

  /* =====================================================================
     HUB PAGE: progress on the age cards and a "keep playing" banner
     ===================================================================== */
  var cards = document.querySelectorAll(".hc-band");
  if (cards.length && document.getElementById("hc-resume")) {
    var corePct = {}, allOpen = true;
    Array.prototype.forEach.call(cards, function (c) {
      var core = (c.getAttribute("data-core") || "").split(",").filter(Boolean), nd = 0;
      core.forEach(function (id) { if (S.done[id]) nd++; });
      if (core.length) corePct[c.getAttribute("data-n")] = nd / core.length;
    });
    for (var q = 1; q <= 4; q++) if (!(corePct[q] >= 0.8)) allOpen = false;
    Array.prototype.forEach.call(cards, function (c) {
      var ids = (c.getAttribute("data-ids") || "").split(","), total = ids.length, n = 0, nn = +c.getAttribute("data-n") || 0, isBoss = c.getAttribute("data-band") === "final";
      ids.forEach(function (id) { if (S.done[id] || S.missions[id]) n++; });
      var open = isBoss ? allOpen : (nn <= 1 || corePct[nn - 1] >= 0.8);
      c.classList.toggle("is-locked", !open);
      var go = c.querySelector(".hc-band-go");
      var bar = c.querySelector("[data-prog]");
      if (n && bar) { bar.hidden = false; bar.firstChild.style.width = Math.round(n * 100 / total) + "%"; bar.setAttribute("title", n + " of " + total + " done"); }
      if (go && go.firstChild) {
        if (isBoss) go.firstChild.textContent = open ? (S.boss.tries ? "Best score " + S.boss.best + " of 20. Try again " : "Take the contest ") : "Opens after all four levels";
        else if (open && n) go.firstChild.textContent = "Keep playing ";
        else if (!open) go.firstChild.textContent = "Opens after Level " + (nn - 1);
      }
      if (S.last && c.getAttribute("data-band") === S.last && !isBoss) {
        var box = document.getElementById("hc-resume");
        if (box) {
          box.hidden = false;
          document.getElementById("hc-resume-name").textContent = S.name ? ", " + S.name : "";
          document.getElementById("hc-resume-text").textContent = "You have done " + n + " of " + total + " in " + c.querySelector(".hc-band-name").textContent + ".";
          document.getElementById("hc-resume-link").setAttribute("href", c.getAttribute("href"));
        }
      }
    });
  }

  /* =====================================================================
     PLAY PAGE
     ===================================================================== */
  var app = document.getElementById("hc-app");
  if (!app) return;
  var D;
  try { D = JSON.parse(document.getElementById("hc-data").textContent); } catch (e) { app.textContent = "Sorry, the tasks could not load."; return; }
  var E = window.HCEngine;
  var bandsById = {};
  D.bands.forEach(function (b) { bandsById[b.id] = b; });
  /* This page always lives at holiday-task/play/, so these paths are fixed. */
  var ROOT = "../../", SANDBOX = "../sandbox/index.html", HUB = D.hub || "../index.html";
  var live = h("div", { class: "visually-hidden", "aria-live": "polite", role: "status" });
  document.body.appendChild(live);
  function say(t) { live.textContent = ""; setTimeout(function () { live.textContent = t; }, 30); }

  var cleanup = null; // stops timers of the task that is open
  function route() {
    if (cleanup) { cleanup(); cleanup = null; }
    document.documentElement.classList.remove("hc-fit");
    var m = (location.hash || "").replace("#", "").split("/"), band = bandsById[m[0]];
    clear(app);
    if (m[0] === "final") { app.removeAttribute("data-band"); window.scrollTo(0, 0); return viewBoss(); }
    if (!band) return viewPicker();
    if (!unlocked(band)) { app.removeAttribute("data-band"); window.scrollTo(0, 0); return viewLocked(band); }
    app.setAttribute("data-band", band.id);
    S.last = band.id; save();
    var task = null;
    band.tasks.forEach(function (t) { if (t.id === m[1]) task = t; });
    if (task) viewTask(band, task); else viewMap(band);
    window.scrollTo(0, 0);
    var hd = app.querySelector("h1"); if (hd) { hd.setAttribute("tabindex", "-1"); hd.focus({ preventScroll: true }); }
  }
  window.addEventListener("hashchange", route);
  function fitTop() { var t = document.querySelector(".topbar"); document.documentElement.style.setProperty("--hc-top", (t ? Math.round(t.getBoundingClientRect().height) : 73) + "px"); }
  window.addEventListener("resize", fitTop);

  function go(band, id) { location.hash = "#" + band.id + (id ? "/" + id : ""); }
  function bandDone(b) { var n = 0; b.tasks.forEach(function (t) { if (!t.bonus && S.done[t.id]) n++; }); return n; }
  function bandStars(b) { var n = 0; b.tasks.forEach(function (t) { n += S.done[t.id] || 0; }); return n; }
  function nextTask(b, after) {
    var order = b.tasks.filter(function (t) { return !t.bonus; }).concat(b.tasks.filter(function (t) { return t.bonus; }));
    var start = after ? order.indexOf(after) + 1 : 0, i, k;
    for (i = 0; i < order.length; i++) { k = (start + i) % order.length; if (!S.done[order[k].id] && order[k] !== after) return order[k]; }
    return null;
  }
  function trackDone(b, track) {
    var all = b.tasks.filter(function (t) { return t.track === track && !t.bonus; });
    return all.length > 0 && all.every(function (t) { return S.done[t.id]; });
  }

  /* A level opens when 80% of the main tasks in the level before it are done. The Final Contest opens when all four levels are at 80%. */
  function pct(b) { var core = b.tasks.filter(function (t) { return !t.bonus; }).length; return core ? bandDone(b) / core : 0; }
  function unlocked(b) { return D.free || b.n === 1 || pct(D.bands[b.n - 2]) >= 0.8; }
  function bossOpen() { return !!D.boss && D.bands.every(function (b) { return pct(b) >= 0.8; }); }

  /* ---------- top bar ---------- */
  function topBar(band, mapLink) {
    var x = xp(), into = x % 60;
    var snd = h("button", { type: "button", class: "hc-sound", "aria-pressed": S.sound ? "true" : "false", title: "Sounds on or off",
      onclick: function () { S.sound = !S.sound; save(); snd.setAttribute("aria-pressed", S.sound ? "true" : "false"); snd.textContent = S.sound ? "🔊 Sound on" : "🔇 Sound off"; if (S.sound) sfx.good(); } }, [S.sound ? "🔊 Sound on" : "🔇 Sound off"]);
    return h("div", { class: "hc-bar" }, [
      h("div", { class: "hc-nav" }, [h("a", { class: "hc-back", href: HUB }, ["← All levels"]), mapLink || null]),
      h("div", { class: "hc-stats", "aria-label": "Your score" }, [
        h("span", { class: "hc-pill" }, ["⭐ " + bandStars(band)]),
        h("span", { class: "hc-pill" }, ["🏅 " + levelName(x)]),
        h("span", { class: "hc-xp", title: into + " of 60 XP to the next level" }, [h("i", { style: "width:" + Math.round(into * 100 / 60) + "%" })]),
        snd
      ])
    ]);
  }
  function bit(extra) { var s = h("span", { class: "hc-bit" + (extra ? " " + extra : ""), "aria-hidden": "true" }); s.innerHTML = BIT_SVG; return s; }

  /* ---------- level ladder ---------- */
  function viewPicker() {
    app.removeAttribute("data-band");
    var cards = D.bands.map(function (b) {
      var open = unlocked(b), p = Math.round(pct(b) * 100);
      return h(open ? "a" : "div", { class: "hc-band" + (open ? "" : " is-locked"), "data-band": b.id, href: open ? "#" + b.id : null }, [
        h("span", { class: "hc-band-emoji", "aria-hidden": "true" }, [open ? b.emoji : "🔒"]), h("span", { class: "hc-band-name" }, [b.name]), h("span", { class: "hc-band-tag" }, [b.tagline]),
        h("span", { class: "hc-band-meta" }, [h("span", { text: open ? p + "% done" : "Finish 80% of Level " + (b.n - 1) + " to unlock" })]),
        open ? h("span", { class: "hc-band-go" }, [p ? "Keep playing →" : "Play →"]) : null]);
    });
    var bo = bossOpen(), B = D.boss;
    if (B) cards.push(h(bo ? "a" : "div", { class: "hc-band hc-band--boss" + (bo ? "" : " is-locked"), "data-band": "final", href: bo ? "#final" : null }, [
      h("span", { class: "hc-band-emoji", "aria-hidden": "true" }, [bo ? B.emoji : "🔒"]), h("span", { class: "hc-band-name" }, [B.name]),
      h("span", { class: "hc-band-tag" }, [B.intro]),
      h("span", { class: "hc-band-meta" }, [h("span", { text: bo ? (S.boss.tries ? "Best score: " + S.boss.best + " of " + (B.draw * 4) : "30 minutes · 20 questions") : "Finish 80% of all four levels to unlock" })]),
      bo ? h("span", { class: "hc-band-go" }, ["Take the contest →"]) : null]));
    app.appendChild(h("div", { class: "hc-picker" }, [
      bit("hc-bit--big"), h("h1", { text: D.name || "Pick your level" }), h("p", { class: "hc-sub", text: D.pick || "Climb the four levels one by one, then face the Final Contest." }),
      h("div", { class: "hc-bands" }, cards)]));
  }
  function viewLocked(band) {
    var prev = D.bands[band.n - 2];
    app.appendChild(h("div", { class: "hc-picker" }, [bit("hc-bit--big"), h("h1", { text: "This level is locked" }),
      h("p", { class: "hc-sub", text: "Finish 80% of the main tasks in " + prev.name + " to open " + band.name + "." }),
      h("a", { class: "btn btn--lg", href: "#" + prev.id }, ["Go to " + prev.name]), " ", h("a", { class: "btn btn--ghost", href: "#" }, ["All levels"])]));
  }

  /* ---------- the adventure map ---------- */
  function viewMap(band) {
    var done = bandDone(band), core = band.tasks.filter(function (t) { return !t.bonus; }).length, nxt = nextTask(band, null);
    app.appendChild(topBar(band));
    var nameIn = h("input", { type: "text", maxlength: "30", class: "hc-name", placeholder: "Your first name", value: S.name, "aria-label": "Your name",
      onchange: function () { S.name = nameIn.value.replace(/[<>]/g, "").trim(); save(); route(); } });
    var hello = S.name ? "Hi " + S.name + "! " : "";
    app.appendChild(h("section", { class: "hc-hero" }, [
      bit("hc-bit--big"),
      h("div", { class: "hc-hero-text" }, [
        h("span", { class: "hc-badge-age" }, [band.emoji + " " + (D.unit || "Level") + " " + band.n + " of " + D.bands.length]),
        h("h1", { text: band.name }),
        h("p", { class: "hc-bubble", text: hello + band.intro }),
        S.name ? null : h("label", { class: "hc-namebox" }, [h("span", { text: "What is your name? (optional)" }), nameIn]),
        nxt ? h("a", { class: "btn btn--lg hc-start", href: "#" + band.id + "/" + nxt.id }, [(done ? "Next: " : "Start here: ") + nxt.title + " →"]) : h("p", { class: "hc-allgood", text: "You finished every task! Amazing!" })
      ])
    ]));
    app.appendChild(h("div", { class: "hc-progress", role: "img", "aria-label": done + " of " + core + " main tasks done" }, [
      h("span", { text: done + " of " + core + " main tasks done" }), h("span", { class: "hc-meter" }, [h("i", { style: "width:" + Math.round(done * 100 / core) + "%" })])]));

    app.appendChild(h("h2", { class: "hc-h2", text: "Your adventure map" }));
    var grid = h("ol", { class: "hc-map" });
    band.tasks.forEach(function (t, i) {
      var st = S.done[t.id] || 0, tr = D.tracks[t.track];
      grid.appendChild(h("li", null, [
        h("a", { class: "hc-node" + (st ? " is-done" : "") + (nxt && nxt.id === t.id ? " is-next" : "") + (t.bonus ? " is-bonus" : ""), href: "#" + band.id + "/" + t.id,
          "aria-label": t.title + ". " + tr.label + ". " + (st ? st + " stars" : "not played yet") }, [
          h("span", { class: "hc-node-icon", "aria-hidden": "true" }, [t.icon]),
          h("span", { class: "hc-node-no" }, [t.bonus ? "Bonus" : "Stop " + (i + 1)]),
          h("span", { class: "hc-node-title" }, [t.title]),
          h("span", { class: "hc-node-track" }, [tr.emoji + " " + tr.label]),
          h("span", { class: "hc-node-stars", "aria-hidden": "true" }, [st ? starsText(st) : (nxt && nxt.id === t.id ? "Start here" : "Play")])
        ])
      ]));
    });
    app.appendChild(grid);

    /* badges */
    var seen = {}, badges = [];
    band.tasks.forEach(function (t) { if (!seen[t.track]) { seen[t.track] = true; badges.push(t.track); } });
    app.appendChild(h("h2", { class: "hc-h2", text: "Your badges" }));
    app.appendChild(h("ul", { class: "hc-badges" }, badges.map(function (k) {
      var ok = trackDone(band, k), tr = D.tracks[k];
      return h("li", { class: ok ? "is-won" : "" }, [h("span", { "aria-hidden": "true" }, [ok ? tr.emoji : "🔒"]), tr.label + (ok ? " badge won" : "")]);
    })));

    /* offline missions */
    if (band.missions && band.missions.length) {
    app.appendChild(h("h2", { class: "hc-h2", text: "Offline missions (no screen needed)" }));
    app.appendChild(h("p", { class: "hc-sub", text: "Do the mission away from the screen, then tick the box. Each one earns 15 XP." }));
    app.appendChild(h("ul", { class: "hc-missions" }, band.missions.map(function (m) {
      var cb = h("input", { type: "checkbox", id: "m-" + m.id, checked: !!S.missions[m.id],
        onchange: function () { if (cb.checked) { S.missions[m.id] = true; sfx.good(); confetti(); } else delete S.missions[m.id]; save(); route(); } });
      return h("li", { class: S.missions[m.id] ? "is-done" : "" }, [cb, h("label", { for: "m-" + m.id }, [h("strong", { text: m.title }), h("span", { text: m.text })])]);
    })));

    }

    /* what is next */
    var nextLv = D.bands[band.n];
    if (nextLv || bossOpen()) {
      var openNext = nextLv ? unlocked(nextLv) : bossOpen();
      app.appendChild(h("section", { class: "hc-certbox" + (openNext ? " is-ready" : "") }, [
        h("div", null, [h("h2", { text: nextLv ? "⬆️ Next: " + nextLv.name : "🏆 The Final Contest" }),
          h("p", { text: openNext ? (nextLv ? "It is open. Ready when you are!" : "All four levels are at 80%. The Final Contest is open!") : "Finish 80% of the main tasks on this map to unlock it." })]),
        openNext ? h("a", { class: "btn btn--lg", href: "#" + (nextLv ? nextLv.id : "final") }, [nextLv ? "Go to Level " + nextLv.n : "Take the Final Contest"]) : h("span", { class: "hc-lockpill" }, ["🔒 Locked"])]));
    }

    /* certificate */
    var need = Math.ceil(core * 0.8), ready = done >= need;
    app.appendChild(h("section", { class: "hc-certbox" + (ready ? " is-ready" : "") }, [
      h("div", null, [h("h2", { text: "🎓 Your certificate" }), h("p", { text: ready ? "You earned it! Print it or save it as a PDF." : "Finish " + need + " of the " + core + " main tasks to unlock your certificate. You have done " + done + "." })]),
      h("button", { type: "button", class: "btn btn--lg", disabled: !ready, onclick: function () { certificate(band); } }, ["Get my certificate"])
    ]));

    /* keep learning */
    var links = [];
    badges.forEach(function (k) { var tr = D.tracks[k]; if (tr.url) links.push(h("a", { class: "hc-learn-chip", href: ROOT + tr.url }, [tr.emoji + " " + tr.label])); });
    if (links.length) {
      app.appendChild(h("section", { class: "hc-learn" }, [h("h2", { text: "Want to learn it properly?" }),
        h("p", { text: "Every track here has a free course at Techbase Academy, from your first lesson to real projects." }), h("div", { class: "hc-learn-links" }, links),
        h("a", { class: "btn btn--ghost", href: ROOT + "learn/index.html" }, ["See all free courses"])]));
    }
    app.appendChild(h("p", { class: "hc-foot" }, [
      h("button", { type: "button", class: "hc-link", onclick: function () { if (window.confirm("Start again from the beginning? Your stars on this browser will be cleared.")) { S.done = {}; S.missions = {}; save(); route(); } } }, ["Start over"]),
      " · Your progress is saved on this device only. · By Techbase Consultant Services"]));
  }

  function certificate(band) { location.href = "../../certificate/index.html#holiday/" + String(band.id).replace(/[^a-z]/g, ""); }

  /* ---------- one task ---------- */
  function viewTask(band, task) {
    var tr = D.tracks[task.track], hinted = false, finished = false;
    document.documentElement.classList.add("hc-fit"); fitTop();
    app.appendChild(topBar(band, h("a", { class: "hc-back hc-back--map", href: "#" + band.id }, ["← Back to the map"])));
    var stage = h("div", { class: "hc-stage" }), feedback = h("p", { class: "hc-feedback", role: "status", "aria-live": "polite" });
    var hintBox = h("p", { class: "hc-hintbox", hidden: true });
    var hintBtn = h("button", { type: "button", class: "btn btn--ghost hc-hintbtn", onclick: function () {
      hinted = true; hintBox.hidden = false; hintBox.textContent = "💡 " + task.hint;
      if (task.type !== "blocks") hintBtn.textContent = "Hint shown (one star less)"; else hintBtn.textContent = "Hint shown"; hintBtn.disabled = true; sfx.tap(); } },
      [task.type === "blocks" ? "💡 Need a hint?" : "💡 Need a hint? (one star less)"]);
    app.appendChild(h("section", { class: "hc-task" }, [
      h("div", { class: "hc-task-head" }, [
        h("span", { class: "hc-task-icon", "aria-hidden": "true" }, [task.icon]),
        h("div", null, [h("span", { class: "hc-chip" }, [tr.emoji + " " + tr.label + (task.bonus ? " · Bonus" : "")]), h("h1", { text: task.title })])]),
      h("p", { class: "hc-goal" }, [h("strong", { text: "Your mission: " }), task.goal]),
      h("p", { class: "hc-intro", text: task.intro }),
      stage, feedback, h("div", { class: "hc-helpers" }, [hintBtn]), hintBox
    ]));
    var win = h("div", { class: "hc-win", hidden: true, role: "status" });
    app.appendChild(win);

    function done(stars) {
      if (finished) return;
      finished = true;
      if (task.type !== "blocks" && hinted) stars = Math.max(1, stars - 1);
      var before = xp(), had = trackDone(band, task.track), old = S.done[task.id] || 0;
      if (stars > old) S.done[task.id] = stars;
      save();
      var gained = xp() - before, lvUp = levelOf(xp()) > levelOf(before), badge = !had && trackDone(band, task.track);
      sfx.win(); confetti();
      clear(win); win.hidden = false;
      var nxt = nextTask(band, task);
      var card = h("div", { class: "hc-win-card" });
      win.appendChild(card);
      card.appendChild(bit("hc-bit--win"));
      card.appendChild(h("div", { class: "hc-win-body" }, [
        h("h2", { text: PRAISE[Math.floor(Math.random() * PRAISE.length)] }),
        h("p", { class: "hc-win-stars", "aria-label": stars + " stars", text: starsText(stars) }),
        h("p", { text: gained > 0 ? "+" + gained + " XP" : "Practice makes perfect!" }),
        lvUp ? h("p", { class: "hc-win-extra", text: "🎉 Level up! You are now a " + levelName(xp()) + "." }) : null,
        badge ? h("p", { class: "hc-win-extra", text: "🏆 New badge: " + tr.label + "!" }) : null,
        h("div", { class: "hc-win-actions" }, [
          nxt ? h("a", { class: "btn btn--lg", href: "#" + band.id + "/" + nxt.id }, ["Next: " + nxt.title + " →"]) : h("a", { class: "btn btn--lg", href: "#" + band.id }, ["See my map →"]),
          h("a", { class: "btn btn--ghost", href: "#" + band.id }, ["Back to the map"]),
          h("button", { type: "button", class: "btn btn--ghost", onclick: function () { route(); } }, ["Play this again"])])
      ]));
      say("Task complete. " + stars + " stars.");
      var go1 = win.querySelector(".hc-win-actions a"); if (go1) go1.focus({ preventScroll: true });
    }
    var api = { stage: stage, say: function (t, cls) { feedback.textContent = t; feedback.className = "hc-feedback" + (cls ? " is-" + cls : ""); }, done: done, onLeave: function (fn) { cleanup = fn; } };
    var eng = ENGINES[task.type];
    if (eng) eng(task, api); else api.say("This task type is not ready yet.");
  }

  /* ---------- the Final Contest: timed, mixed, one try at a time ---------- */
  function fmt(sec) { sec = Math.max(0, sec); var m = Math.floor(sec / 60), r = sec % 60; return (m < 10 ? "0" : "") + m + ":" + (r < 10 ? "0" : "") + r; }
  function viewBoss() {
    var B = D.boss;
    if (!bossOpen()) { app.appendChild(h("div", { class: "hc-picker" }, [bit("hc-bit--big"), h("h1", { text: "The Final Contest is locked" }),
      h("p", { class: "hc-sub", text: "Finish 80% of the main tasks in all four levels to open it." }), h("a", { class: "btn btn--lg", href: "#" }, ["Back to the levels"])])); return; }
    var total = B.draw * 4;
    var barTop = h("div", { class: "hc-bar" }, [h("div", { class: "hc-nav" }, [h("a", { class: "hc-back", href: "#" }, ["← All levels"])])]);
    app.appendChild(barTop);
    var box = h("section", { class: "hc-boss" });
    app.appendChild(box);
    function intro() {
      clear(box);
      box.appendChild(h("div", { class: "hc-boss-intro" }, [bit("hc-bit--big"), h("h1", { text: B.emoji + " " + B.name }),
        h("p", { class: "hc-sub", text: B.intro }),
        h("ul", { class: "hc-rules" }, [h("li", { text: total + " questions: " + B.draw + " from each of the four levels, easy to hard" }), h("li", { text: B.minutes + " minutes on the clock" }),
          h("li", { text: "You find out the answers at the end, like a real Olympiad" }), h("li", { text: "Score " + Math.ceil(total * B.pass / 100) + " or more to earn your certificate" })]),
        S.boss.tries ? h("p", { class: "hc-sub", text: "Your best score: " + S.boss.best + " of " + total + (S.boss.passed ? " · Certificate earned" : "") }) : null,
        h("div", { class: "hc-actions" }, [h("button", { type: "button", class: "btn btn--lg", onclick: start }, ["Start the contest"]), S.boss.passed ? h("a", { class: "btn btn--ghost", href: "../../certificate/index.html#holiday/final" }, ["My certificate"]) : null])]));
      var hd = box.querySelector("h1"); if (hd) { hd.setAttribute("tabindex", "-1"); hd.focus({ preventScroll: true }); }
    }
    function start() {
      var qs = [];
      B.bank.forEach(function (lvl, li) {
        shuffle(lvl).slice(0, B.draw).forEach(function (q) {
          var idx = q.options.map(function (_, k) { return k; }), order = shuffle(idx);
          qs.push({ q: q.q, code: q.code, why: q.why, lvl: li, options: order.map(function (k) { return q.options[k]; }), a: order.indexOf(q.a), pick: -1 });
        });
      });
      var i = 0, end = Date.now() + B.minutes * 60000, over = false, timer = null;
      document.documentElement.classList.add("hc-fit"); fitTop();
      cleanup = function () { clearInterval(timer); };
      var clock = h("span", { class: "hc-pill hc-timer", role: "timer", "aria-label": "Time left" });
      function tick() { var left = Math.round((end - Date.now()) / 1000); clock.textContent = "⏱ " + fmt(left); clock.classList.toggle("is-low", left <= 120); if (left <= 0 && !over) finish(true); }
      function show() {
        clear(box); var q = qs[i];
        var dots = h("div", { class: "hc-dots", "aria-hidden": "true" }, qs.map(function (x, k) { return h("i", { class: (x.pick >= 0 ? "is-set " : "") + (k === i ? "is-now" : "") }); }));
        box.appendChild(h("div", { class: "hc-boss-top" }, [h("span", { class: "hc-qcount", text: "Question " + (i + 1) + " of " + total + " · " + D.bands[q.lvl].name }), clock]));
        box.appendChild(dots);
        var wrap = h("div", { class: "hc-quiz" });
        wrap.appendChild(h("h2", { class: "hc-q", text: q.q }));
        if (q.code) wrap.appendChild(h("pre", { class: "hc-code" }, [h("code", { text: q.code })]));
        var opts = h("div", { class: "hc-opts" });
        q.options.forEach(function (o, k) {
          var b = h("button", { type: "button", class: "hc-opt" + (q.pick === k ? " is-picked" : ""), "aria-pressed": q.pick === k ? "true" : "false", onclick: function () {
            q.pick = k; sfx.tap(); opts.querySelectorAll(".hc-opt").forEach(function (x, n) { x.classList.toggle("is-picked", n === k); x.setAttribute("aria-pressed", n === k ? "true" : "false"); }); nextB.disabled = false; dots.children[i].classList.add("is-set"); } },
            [h("span", { class: "hc-opt-key", "aria-hidden": "true", text: String.fromCharCode(65 + k) }), o]);
          opts.appendChild(b);
        });
        wrap.appendChild(opts); box.appendChild(wrap);
        var prevB = h("button", { type: "button", class: "btn btn--ghost", disabled: i === 0, onclick: function () { i--; show(); } }, ["← Back"]);
        var skipB = h("button", { type: "button", class: "btn btn--ghost", hidden: i === qs.length - 1, onclick: function () { i++; show(); } }, ["Skip for now"]);
        var last = i === qs.length - 1;
        var nextB = h("button", { type: "button", class: "btn btn--lg", disabled: q.pick < 0, onclick: function () { if (last) finish(false); else { i++; show(); } } }, [last ? "Finish the contest" : "Next →"]);
        box.appendChild(h("div", { class: "hc-actions hc-boss-nav" }, [prevB, skipB, nextB]));
      }
      function finish(timeUp) {
        if (over) return; over = true; clearInterval(timer); cleanup = null;
        document.documentElement.classList.remove("hc-fit");
        var score = 0, per = [0, 0, 0, 0];
        qs.forEach(function (q) { if (q.pick === q.a) { score++; per[q.lvl]++; } });
        var need = Math.ceil(total * B.pass / 100), pass = score >= need;
        S.boss.tries++; if (score > S.boss.best) S.boss.best = score; if (pass) S.boss.passed = true; save();
        clear(box);
        if (pass) { sfx.win(); confetti(); } else sfx.bad();
        var wrong = qs.filter(function (q) { return q.pick !== q.a; });
        box.appendChild(h("div", { class: "hc-boss-result" }, [bit("hc-bit--win"),
          h("h1", { text: pass ? "🏆 You passed the Final Contest!" : (timeUp ? "Time is up!" : "Good try!") }),
          h("p", { class: "hc-boss-score", text: score + " of " + total }),
          h("p", { class: "hc-sub", text: pass ? "Amazing work" + (S.name ? ", " + S.name : "") + "! Your certificate is ready." : "You need " + need + " to pass. Read the answers below, then try again. The questions are mixed every time." }),
          h("ul", { class: "hc-boss-levels" }, D.bands.map(function (b, k) { return h("li", null, [h("strong", { text: b.name }), h("span", { text: per[k] + " of " + B.draw })]); })),
          h("div", { class: "hc-actions" }, [pass ? h("a", { class: "btn btn--lg", href: "../../certificate/index.html#holiday/final" }, ["Get my certificate"]) : null,
            h("button", { type: "button", class: "btn" + (pass ? " btn--ghost" : " btn--lg"), onclick: function () { intro(); window.scrollTo(0, 0); } }, ["Try again"]), h("a", { class: "btn btn--ghost", href: "#" }, ["All levels"])]),
          wrong.length ? h("h2", { class: "hc-h2", text: "Check your answers (" + wrong.length + ")" }) : h("p", { class: "hc-sub", text: "Every answer was right. Perfect score!" }),
          h("ol", { class: "hc-review" }, wrong.map(function (q) {
            return h("li", null, [h("strong", { text: q.q }), q.code ? h("pre", { class: "hc-code" }, [h("code", { text: q.code })]) : null,
              h("span", { class: "hc-rv-bad", text: q.pick >= 0 ? "Your answer: " + q.options[q.pick] : "You did not answer" }), h("span", { class: "hc-rv-ok", text: "Right answer: " + q.options[q.a] }), h("span", { class: "hc-rv-why", text: q.why })]);
          }))]));
        window.scrollTo(0, 0); say("Contest finished. You scored " + score + " of " + total + ".");
      }
      show(); tick(); timer = setInterval(tick, 1000);
    }
    intro();
  }

  /* =====================================================================
     TASK ENGINES
     ===================================================================== */
  var ENGINES = {};

  /* ---- robot blocks ---- */
  ENGINES.blocks = function (t, api) {
    var level = D.levels[t.level], prog = [], active = prog, timer = null, running = false, W = level.w, H = level.h;
    var CMD = { F: ["⬆", "Forward"], L: ["↶", "Turn left"], R: ["↷", "Turn right"] };
    var board = h("div", { class: "hc-board", style: "--w:" + W + ";--h:" + H + ";max-width:" + Math.min(W * 62, 560) + "px" });
    var robot = h("div", { class: "hc-robot", style: "width:" + 100 / W + "%;height:" + 100 / H + "%" }, [h("span", { class: "hc-robot-in" }, ["🤖"]), h("span", { class: "hc-robot-dir", "aria-hidden": "true" }, ["▲"])]);
    var cellEls = {};
    function build() {
      clear(board);
      for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) {
        var cls = "hc-cell", txt = "";
        level.walls.forEach(function (w) { if (w[0] === x && w[1] === y) { cls += " is-wall"; txt = "🧱"; } });
        if (level.flag[0] === x && level.flag[1] === y) { cls += " is-flag"; txt = "🏁"; }
        level.stars.forEach(function (s) { if (s[0] === x && s[1] === y) { cls += " has-star"; txt = "⭐"; } });
        var c = h("span", { class: cls, "aria-hidden": "true" }, [txt]); cellEls[x + "," + y] = c; board.appendChild(c);
      }
      board.appendChild(robot);
    }
    function place(s) { robot.style.left = s.x * 100 / W + "%"; robot.style.top = s.y * 100 / H + "%"; robot.querySelector(".hc-robot-dir").style.transform = "rotate(" + s.d * 90 + "deg)"; }
    function reset() { clearTimeout(timer); running = false; build(); place({ x: level.start[0], y: level.start[1], d: level.start[2] }); robot.classList.remove("is-bump"); setBusy(false); }

    var progBox = h("div", { class: "hc-prog", "aria-label": "Your program" });
    function chip(cmd, arr, i) {
      return h("button", { type: "button", class: "hc-chip-cmd", "aria-label": CMD[cmd][1] + ". Tap to remove.", title: "Tap to remove",
        onclick: function () { if (running) return; arr.splice(i, 1); sfx.tap(); draw(); } }, [h("b", { text: CMD[cmd][0] }), CMD[cmd][1]]);
    }
    function list(arr, depth) {
      var ul = h("div", { class: "hc-list" });
      arr.forEach(function (it, i) {
        if (typeof it === "string") ul.appendChild(chip(it, arr, i));
        else {
          var isAct = active === it.body;
          var box = h("div", { class: "hc-rep" + (isAct ? " is-active" : "") }, [
            h("div", { class: "hc-rep-head" }, [
              h("span", { text: "🔁 Repeat" }),
              h("button", { type: "button", "aria-label": "Fewer times", onclick: function () { if (!running && it.rep > 2) { it.rep--; draw(); } } }, ["−"]),
              h("b", { class: "hc-rep-n", text: it.rep + "×" }),
              h("button", { type: "button", "aria-label": "More times", onclick: function () { if (!running && it.rep < 9) { it.rep++; draw(); } } }, ["+"]),
              h("button", { type: "button", class: "hc-rep-pick", "aria-pressed": isAct ? "true" : "false", onclick: function () { if (!running) { active = it.body; sfx.tap(); draw(); } } }, [isAct ? "Adding here" : "Add here"]),
              h("button", { type: "button", "aria-label": "Remove this repeat", onclick: function () { if (running) return; if (active === it.body || contains(it.body, active)) active = prog; arr.splice(i, 1); draw(); } }, ["✕"])]),
            it.body.length ? list(it.body, depth + 1) : h("p", { class: "hc-rep-empty", text: "Tap a block below to put it in here" })]);
          ul.appendChild(box);
        }
      });
      return ul;
    }
    function contains(arr, target) { return arr.some(function (it) { return typeof it !== "string" && (it.body === target || contains(it.body, target)); }); }
    function draw() {
      clear(progBox);
      if (!prog.length) progBox.appendChild(h("p", { class: "hc-prog-empty", text: "Your program is empty. Tap a block below to add it." }));
      else {
        if (prog.some(function (it) { return typeof it !== "string"; })) {
          progBox.appendChild(h("button", { type: "button", class: "hc-main-pick", "aria-pressed": active === prog ? "true" : "false",
            onclick: function () { if (!running) { active = prog; sfx.tap(); draw(); } } }, [active === prog ? "Adding to the main program" : "Add to the main program"]));
        }
        progBox.appendChild(list(prog, 0));
      }
      var n = E.count(prog); count.textContent = n + (n === 1 ? " block" : " blocks");
      if (!running) { place({ x: level.start[0], y: level.start[1], d: level.start[2] }); build(); place({ x: level.start[0], y: level.start[1], d: level.start[2] }); }
    }
    var count = h("span", { class: "hc-count" });
    var palette = h("div", { class: "hc-palette" });
    t.tools.forEach(function (k) {
      if (k === "REP") palette.appendChild(h("button", { type: "button", class: "hc-tool hc-tool--rep", onclick: function () {
        if (running) return; var rep = { rep: 2, body: [] }; active.push(rep); active = rep.body; sfx.tap(); draw(); } }, [h("b", { text: "🔁" }), "Repeat"]));
      else palette.appendChild(h("button", { type: "button", class: "hc-tool", onclick: function () { if (running) return; active.push(k); sfx.tap(); draw(); } }, [h("b", { text: CMD[k][0] }), CMD[k][1]]));
    });
    var run = h("button", { type: "button", class: "btn btn--lg hc-run", onclick: play }, ["▶ Run"]);
    var clearBtn = h("button", { type: "button", class: "btn btn--ghost", onclick: function () { if (running) return; prog.length = 0; active = prog; api.say(""); draw(); } }, ["Clear all"]);
    var resetBtn = h("button", { type: "button", class: "btn btn--ghost", onclick: function () { reset(); api.say(""); } }, ["Put Bit back"]);
    function setBusy(b) { run.disabled = b; clearBtn.disabled = b; }

    function play() {
      if (running) return;
      if (!prog.length) { api.say("Add some blocks first, then press Run.", "bad"); sfx.bad(); return; }
      reset(); running = true; setBusy(true);
      var res = E.simulate(level, prog), i = 0;
      api.say("Bit is on the move…");
      (function step() {
        if (i >= res.trace.length) return finish();
        var s = res.trace[i++]; place(s);
        if (s.gem) { var c = cellEls[s.x + "," + s.y]; if (c) { c.classList.remove("has-star"); c.classList.add("got-star"); c.textContent = "✨"; } sfx.gem(); } else if (s.cmd) sfx.tap();
        if (s.bump) { robot.classList.add("is-bump"); sfx.bad(); }
        timer = setTimeout(step, reduce ? 120 : 360);
      })();
      function finish() {
        running = false; setBusy(false);
        if (res.ok) {
          var r = E.rate(level, prog), tips = [];
          if (!r.result.allGems) tips.push("collect every ⭐");
          if (E.count(prog) > E.count(level.solution)) tips.push("use " + E.count(level.solution) + " blocks or fewer");
          api.say(tips.length ? "Bit made it! For 3 stars, " + tips.join(" and ") + ". You can try again, or keep going." : "Bit made it with a perfect program!", "good");
          api.done(r.stars);
        } else if (res.bumped) { api.say("Oops! Bit bumped into a wall or the edge. Change your blocks and try again.", "bad"); }
        else { api.say("Bit stopped before the flag 🏁. Change your blocks and try again.", "bad"); }
      }
    }
    api.stage.appendChild(h("div", { class: "hc-blocks" }, [
      h("div", { class: "hc-blocks-board" }, [board, h("p", { class: "hc-legend" }, ["🤖 Bit   🏁 flag" + (level.stars.length ? "   ⭐ collect them" : "") + (level.walls.length ? "   🧱 wall" : "")])]),
      h("div", { class: "hc-blocks-code" }, [
        h("div", { class: "hc-sec-title" }, [h("span", { text: "1. Tap blocks to build your program" }), count]),
        palette, h("div", { class: "hc-sec-title" }, [h("span", { text: "2. Your program" })]), progBox,
        h("div", { class: "hc-actions" }, [run, resetBtn, clearBtn])])
    ]));
    reset(); draw();
    api.onLeave(function () { clearTimeout(timer); });
  };

  /* ---- multiple choice quiz ---- */
  ENGINES.quiz = function (t, api) {
    var qi = 0, wrong = 0, wrap = h("div", { class: "hc-quiz" });
    api.stage.appendChild(wrap);
    function show() {
      clear(wrap); var q = t.questions[qi], answered = false;
      wrap.appendChild(h("p", { class: "hc-qcount", text: "Question " + (qi + 1) + " of " + t.questions.length }));
      wrap.appendChild(h("h2", { class: "hc-q", text: q.q }));
      if (q.code) wrap.appendChild(h("pre", { class: "hc-code" }, [h("code", { text: q.code })]));
      var opts = h("div", { class: "hc-opts" }), why = h("p", { class: "hc-why", hidden: true }), nextBtn = h("button", { type: "button", class: "btn btn--lg", hidden: true, onclick: function () { qi++; if (qi >= t.questions.length) api.done(wrong === 0 ? 3 : wrong <= 2 ? 2 : 1); else show(); } }, [qi + 1 >= t.questions.length ? "Finish ✔" : "Next question →"]);
      q.options.forEach(function (o, i) {
        var b = h("button", { type: "button", class: "hc-opt", onclick: function () {
          if (answered) return;
          if (i === q.a) { answered = true; b.classList.add("is-right"); sfx.good(); why.hidden = false; why.textContent = "✅ " + q.why; nextBtn.hidden = false; nextBtn.focus(); api.say("Correct! " + q.why, "good"); }
          else { wrong++; b.classList.add("is-wrong"); b.disabled = true; sfx.bad(); api.say("Not quite. Try another answer!", "bad"); }
        } }, [h("span", { class: "hc-opt-key", "aria-hidden": "true", text: String.fromCharCode(65 + i) }), o]);
        opts.appendChild(b);
      });
      wrap.appendChild(opts); wrap.appendChild(why); wrap.appendChild(nextBtn);
    }
    show();
  };

  /* ---- fill the gaps in code ---- */
  ENGINES.fill = function (t, api) {
    var attempts = 0, selects = [], pre = h("pre", { class: "hc-code hc-code--fill" }), code = h("code");
    var parts = t.code.split(/(\[\[\d+\]\])/);
    parts.forEach(function (p) {
      var m = /^\[\[(\d+)\]\]$/.exec(p);
      if (!m) { code.appendChild(document.createTextNode(p)); return; }
      var i = +m[1], sel = h("select", { "aria-label": "Gap " + (i + 1), class: "hc-gap" }, [h("option", { value: "", text: "choose…" })]);
      t.blanks[i].opts.forEach(function (o, k) { sel.appendChild(h("option", { value: String(k), text: o })); });
      sel.addEventListener("change", function () { sel.classList.remove("is-right", "is-wrong"); sfx.tap(); });
      selects[i] = sel; code.appendChild(sel);
    });
    pre.appendChild(code);
    var btn = h("button", { type: "button", class: "btn btn--lg", onclick: function () {
      attempts++; var ok = 0, empty = false;
      selects.forEach(function (s, i) { if (s.value === "") { empty = true; return; } var right = +s.value === t.blanks[i].a; s.classList.toggle("is-right", right); s.classList.toggle("is-wrong", !right); if (right) ok++; });
      if (empty) { api.say("Pick an answer for every gap first.", "bad"); return; }
      if (ok === selects.length) { sfx.good(); api.say("Every gap is right. The code works!", "good"); selects.forEach(function (s) { s.disabled = true; }); btn.disabled = true; api.done(attempts === 1 ? 3 : attempts === 2 ? 2 : 1); }
      else { sfx.bad(); api.say(ok + " of " + selects.length + " gaps are right. Fix the red ones.", "bad"); }
    } }, ["Check my code"]);
    api.stage.appendChild(h("div", { class: "hc-fill" }, [pre, h("div", { class: "hc-actions" }, [btn])]));
  };

  /* ---- put the steps in order ---- */
  ENGINES.order = function (t, api) {
    var correct = t.steps, pool = shuffle(correct), answer = [], attempts = 0, bad = {};
    while (pool.join("|") === correct.join("|")) pool = shuffle(correct);
    var wrap = h("div", { class: "hc-order" });
    api.stage.appendChild(wrap);
    function draw() {
      clear(wrap);
      wrap.appendChild(h("p", { class: "hc-sec-title", text: "Your order (tap a step to take it back)" }));
      var ans = h("ol", { class: "hc-slots" });
      correct.forEach(function (_, i) {
        var s = answer[i];
        ans.appendChild(h("li", null, [s ? h("button", { type: "button", class: "hc-step is-placed" + (bad[i] ? " is-wrong" : ""), onclick: function () { pool.push(s); answer.splice(i, 1); bad = {}; sfx.tap(); draw(); } }, [s]) : h("span", { class: "hc-slot-empty", text: "Step " + (i + 1) })]));
      });
      wrap.appendChild(ans);
      wrap.appendChild(h("p", { class: "hc-sec-title", text: "Steps to choose from" }));
      var pl = h("div", { class: "hc-pool" });
      pool.forEach(function (s, i) { pl.appendChild(h("button", { type: "button", class: "hc-step", onclick: function () { answer.push(s); pool.splice(i, 1); bad = {}; sfx.tap(); api.say(""); draw(); } }, [s])); });
      wrap.appendChild(pl);
      var chk = h("button", { type: "button", class: "btn btn--lg", disabled: pool.length > 0, onclick: function () {
        attempts++; bad = {}; var ok = 0;
        answer.forEach(function (s, i) { if (s === correct[i]) ok++; else bad[i] = true; });
        if (ok === correct.length) { sfx.good(); api.say("Perfect order!", "good"); chk.disabled = true; api.done(attempts === 1 ? 3 : attempts === 2 ? 2 : 1); draw(); wrap.querySelectorAll("button").forEach(function (b) { b.disabled = true; }); }
        else { sfx.bad(); api.say(ok + " of " + correct.length + " are in the right place. Tap the red ones to move them.", "bad"); draw(); }
      } }, ["Check my order"]);
      wrap.appendChild(h("div", { class: "hc-actions" }, [chk]));
    }
    draw();
  };

  /* ---- match pairs ---- */
  ENGINES.match = function (t, api) {
    var left = t.pairs.map(function (p, i) { return { t: p[0], i: i }; }), right = shuffle(t.pairs.map(function (p, i) { return { t: p[1], i: i }; })), sel = null, mistakes = 0, matched = 0;
    var lc = h("div", { class: "hc-col" }), rc = h("div", { class: "hc-col" });
    function mk(item, side) {
      var b = h("button", { type: "button", class: "hc-pair", onclick: function () {
        if (b.classList.contains("is-done")) return;
        if (side === "l") { if (sel) sel.el.classList.remove("is-sel"); sel = { i: item.i, el: b }; b.classList.add("is-sel"); sfx.tap(); return; }
        if (!sel) { api.say("Tap a word on the left first.", "bad"); return; }
        if (sel.i === item.i) { sel.el.classList.remove("is-sel"); sel.el.classList.add("is-done"); b.classList.add("is-done"); sel = null; matched++; sfx.good(); api.say("Match!", "good");
          if (matched === left.length) api.done(mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1); }
        else { mistakes++; sfx.bad(); b.classList.add("is-wrong"); setTimeout(function () { b.classList.remove("is-wrong"); }, 500); api.say("Not a match. Try another!", "bad"); }
      } }, [item.t]);
      return b;
    }
    left.forEach(function (x) { lc.appendChild(mk(x, "l")); }); right.forEach(function (x) { rc.appendChild(mk(x, "r")); });
    api.stage.appendChild(h("div", { class: "hc-match" }, [h("p", { class: "hc-sec-title", text: "Tap a word, then tap what it does" }), h("div", { class: "hc-cols" }, [lc, rc])]));
  };

  /* ---- sort into boxes, one card at a time ---- */
  ENGINES.sort = function (t, api) {
    var i = 0, wrong = 0, wrap = h("div", { class: "hc-sort" });
    api.stage.appendChild(wrap);
    function show() {
      clear(wrap); var it = t.items[i];
      wrap.appendChild(h("p", { class: "hc-qcount", text: "Card " + (i + 1) + " of " + t.items.length }));
      wrap.appendChild(h("div", { class: "hc-card", text: it.t }));
      var row = h("div", { class: "hc-buckets" });
      t.buckets.forEach(function (b, k) {
        row.appendChild(h("button", { type: "button", class: "hc-bucket hc-bucket--" + k, onclick: function () {
          if (k === it.b) { sfx.good(); i++; api.say("Yes!", "good"); if (i >= t.items.length) { clear(wrap); api.done(wrong === 0 ? 3 : wrong <= 2 ? 2 : 1); } else show(); }
          else { wrong++; sfx.bad(); wrap.querySelector(".hc-card").classList.add("is-shake"); api.say("Not that box. Try the other one!", "bad"); setTimeout(function () { var c = wrap.querySelector(".hc-card"); if (c) c.classList.remove("is-shake"); }, 500); }
        } }, [b]));
      });
      wrap.appendChild(row);
    }
    show();
  };

  /* ---- micro:bit lights ---- */
  ENGINES.led = function (t, api) {
    var on = [], finished = false, grid = h("div", { class: "hc-leds", role: "group", "aria-label": "Your micro:bit lights" }), cells = [];
    for (var y = 0; y < 5; y++) { on.push([0, 0, 0, 0, 0]); }
    function matches() { for (var y = 0; y < 5; y++) for (var x = 0; x < 5; x++) if (on[y][x] !== +t.target[y][x]) return false; return true; }
    for (y = 0; y < 5; y++) for (var x = 0; x < 5; x++) (function (x, y) {
      var b = h("button", { type: "button", class: "hc-led", "aria-pressed": "false", "aria-label": "Light row " + (y + 1) + " column " + (x + 1), onclick: function () {
        if (finished) return; on[y][x] = on[y][x] ? 0 : 1; b.setAttribute("aria-pressed", on[y][x] ? "true" : "false"); b.classList.toggle("is-on", !!on[y][x]); sfx.tap();
        if (matches()) { finished = true; sfx.good(); api.say("The lights match. You programmed the micro:bit!", "good"); api.done(3); }
      } });
      cells.push(b); grid.appendChild(b);
    })(x, y);
    var goal = h("div", { class: "hc-leds hc-leds--goal", "aria-label": "Copy this pattern" });
    t.target.forEach(function (row) { row.split("").forEach(function (c) { goal.appendChild(h("span", { class: "hc-led" + (c === "1" ? " is-on" : "") })); }); });
    var clr = h("button", { type: "button", class: "btn btn--ghost", onclick: function () { if (finished) return; cells.forEach(function (b) { b.classList.remove("is-on"); b.setAttribute("aria-pressed", "false"); }); on.forEach(function (r) { for (var k = 0; k < 5; k++) r[k] = 0; }); } }, ["Turn all off"]);
    api.stage.appendChild(h("div", { class: "hc-led-wrap" }, [
      h("div", null, [h("p", { class: "hc-sec-title", text: "Copy this" }), goal]),
      h("div", null, [h("p", { class: "hc-sec-title", text: "Your micro:bit (tap the lights)" }), grid, h("div", { class: "hc-actions" }, [clr])])]));
  };

  /* ---- type the code exactly: speed and accuracy ---- */
  ENGINES.type = function (t, api) {
    var target = t.text, started = 0, keys = 0, miss = 0, finished = false, prev = "";
    var shown = h("pre", { class: "hc-typeshow", "aria-hidden": "true" }), spans = [];
    target.split("").forEach(function (ch) { var sp = h("span", { text: ch }); spans.push(sp); shown.appendChild(sp); });
    var ta = h("textarea", { class: "hc-editor hc-typein", spellcheck: "false", autocapitalize: "off", autocomplete: "off", autocorrect: "off", rows: String(Math.min(8, target.split("\n").length + 1)), "aria-label": "Type the code shown above here" });
    var stat = h("p", { class: "hc-typestat", "aria-live": "off", text: "Start typing to begin the clock." });
    function paint() {
      var v = ta.value;
      for (var i = 0; i < spans.length; i++) spans[i].className = i < v.length ? (v.charAt(i) === target.charAt(i) ? "is-ok" : "is-bad") : (i === v.length ? "is-cur" : "");
    }
    ta.addEventListener("input", function () {
      if (finished) return;
      var v = ta.value.replace(/\r/g, "");
      if (!started) started = Date.now();
      if (v.length > prev.length) for (var i = prev.length; i < v.length; i++) { keys++; if (v.charAt(i) !== target.charAt(i)) miss++; }
      prev = v; paint();
      var secs = Math.max(1, (Date.now() - started) / 1000), wpm = Math.round((v.length / 5) / (secs / 60));
      stat.textContent = "Speed " + wpm + " words a minute · Mistakes " + miss;
      if (v === target) {
        finished = true; ta.disabled = true; sfx.good();
        var acc = keys ? Math.round((keys - miss) * 100 / keys) : 100, stars = acc >= 96 ? 3 : acc >= 85 ? 2 : 1;
        stat.textContent = "Done! " + wpm + " words a minute, " + acc + "% accurate.";
        api.say("Finished at " + wpm + " words a minute with " + acc + "% accuracy.", "good"); api.done(stars);
      }
    });
    api.stage.appendChild(h("div", { class: "hc-type" }, [h("p", { class: "hc-sec-title", text: "Type this exactly" }), shown, h("p", { class: "hc-sec-title", text: "Your typing" }), ta, stat,
      h("div", { class: "hc-actions" }, [h("button", { type: "button", class: "btn btn--ghost", onclick: function () { if (finished) return; ta.value = ""; prev = ""; keys = 0; miss = 0; started = 0; paint(); stat.textContent = "Start typing to begin the clock."; ta.focus(); } }, ["Start again"])])]));
    paint();
  };

  /* ---- write HTML, CSS or JavaScript and watch it work ---- */
  ENGINES.html = function (t, api) {
    var ta = h("textarea", { class: "hc-editor", spellcheck: "false", autocapitalize: "off", autocomplete: "off", autocorrect: "off", rows: "13", "aria-label": "Type your code here" });
    ta.value = t.starter;
    var frame = h("iframe", { class: "hc-preview", title: "Your page preview", sandbox: "allow-scripts", src: SANDBOX, referrerpolicy: "no-referrer" });
    var finished = false, tick = null;
    /* The preview page replaces itself when it shows code, so each run loads a fresh copy and then sends the code. */
    frame.addEventListener("load", function () { frame.contentWindow.postMessage({ type: "hc-run", code: ta.value }, "*"); });
    function post() { frame.setAttribute("src", SANDBOX + "?r=" + Date.now()); }
    var list = h("ul", { class: "hc-goals" }), items = [];
    t.goals.forEach(function (g) { var li = h("li", null, [h("span", { class: "hc-tick", "aria-hidden": "true", text: "○" }), g.label]); items.push(li); list.appendChild(li); });
    function check() {
      var ok = 0;
      t.goals.forEach(function (g, i) {
        var re = new RegExp(g.re, "gi"), m = ta.value.match(re), good = !!m && m.length >= (g.min || 1);
        items[i].classList.toggle("is-ok", good); items[i].firstChild.textContent = good ? "✔" : "○"; if (good) ok++;
      });
      return ok === t.goals.length;
    }
    function run() {
      post(); sfx.tap();
      if (check()) { if (!finished) { finished = true; sfx.good(); api.say("Every box is ticked. Great coding!", "good"); api.done(3); } }
      else api.say("Your page is running. Tick every box in the checklist to finish.", "");
    }
    ta.addEventListener("input", function () { check(); if (!t.js) { clearTimeout(tick); tick = setTimeout(function () { post(); }, 500); } });
    var runBtn = h("button", { type: "button", class: "btn btn--lg", onclick: run }, ["▶ Run my code"]);
    var reset = h("button", { type: "button", class: "btn btn--ghost", onclick: function () { ta.value = t.starter; check(); post(); } }, ["Start again"]);
    api.stage.appendChild(h("div", { class: "hc-html" }, [
      h("div", { class: "hc-html-code" }, [h("p", { class: "hc-sec-title", text: "1. Type your code" }), ta, h("div", { class: "hc-actions" }, [runBtn, reset]),
        h("p", { class: "hc-sec-title", text: "3. Checklist" }), list]),
      h("div", { class: "hc-html-view" }, [h("p", { class: "hc-sec-title", text: "2. See your page" }), frame])]));
    check();
    api.onLeave(function () { clearTimeout(tick); });
  };

  route();
})();
