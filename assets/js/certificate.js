/* Techbase certificates: built from saved progress. Sections: Lessons (one per lesson and one per course), Projects, Challenges. */
(function () {
  "use strict";
  var data;
  try { data = JSON.parse(document.getElementById("cert-data").textContent); } catch (e) { return; }
  var SAFE = /^[a-z0-9-]{1,60}$/;
  data.courses = (data.courses || []).filter(function (c) { return SAFE.test(c.slug); });
  data.bands = (data.bands || []).filter(function (b) { return SAFE.test(b.id); });
  data.arenaBands = (data.arenaBands || []).filter(function (b) { return SAFE.test(b.id) && /^[a-z0-9\/.-]{1,80}$/.test(b.url || ""); });
  data.projects = (data.projects || []).filter(function (p) { return SAFE.test(p.slug); });
  var LSAFE = /^lesson_\d{1,4}$/;
  data.courses.forEach(function (c) { c.lessons = (c.lessons || []).filter(function (l) { return LSAFE.test(l.f); }); });
  var $ = function (id) { return document.getElementById(id); };
  var NAME_KEY = "tb:certname", HOLIDAY_KEY = "tb-holiday-v1", PARTIAL = 0.5, HOLIDAY_PASS = 0.8;
  var list = $("cp-list"), view = $("cp-view"), stage = $("cert-stage"), cert = $("cert");

  /* ---------- saved things ---------- */
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function put(k, v) { try { localStorage.setItem(k, v); document.dispatchEvent(new CustomEvent("tb:progress")); } catch (e) { /* private mode */ } }
  function json(k, fb) { try { var v = JSON.parse(get(k)); return v == null ? fb : v; } catch (e) { return fb; } }
  function holiday() { var h = json(HOLIDAY_KEY, {}), bs = (h && h.boss) || {}; return { done: (h && h.done) || {}, name: (h && h.name) || "", best: Math.max(0, Math.min(99, +bs.best || 0)), passed: !!bs.passed }; }
  var name = (get(NAME_KEY) || "").replace(/[<>]/g, "").slice(0, 40);
  function setName(v) { name = v.replace(/[<>]/g, "").slice(0, 40); put(NAME_KEY, name); }

  /* ---------- what has been earned ---------- */
  function courseItems() {
    return data.courses.map(function (c) {
      var d = json("tb:done:" + c.slug, []), n = Array.isArray(d) ? Math.min(new Set(d).size, c.total) : 0, pct = c.total ? n / c.total : 0;
      return { id: "course/" + c.slug, group: "course", section: "lessons", c: c, n: n, total: c.total, pct: pct, tier: pct >= 1 ? "completion" : pct >= PARTIAL ? "participation" : null };
    });
  }
  function projectItems() {
    return data.projects.map(function (c) {
      var d = json("tb:done:project-" + c.slug, []), n = Array.isArray(d) ? Math.min(new Set(d).size, c.total) : 0, pct = c.total ? n / c.total : 0;
      return { id: "project/" + c.slug, group: "project", section: "projects", c: c, n: n, total: c.total, pct: pct, tier: pct >= 1 ? "completion" : pct >= PARTIAL ? "participation" : null };
    });
  }
  function lessonItem(c, l) {
    var d = json("tb:done:" + c.slug, []), on = Array.isArray(d) && d.indexOf(l.f + ".html") > -1;
    return { id: "lesson/" + c.slug + "/" + l.f, group: "lesson", section: "lessons", c: c, l: l, n: on ? 1 : 0, total: 1, pct: on ? 1 : 0, tier: on ? "completion" : null };
  }
  function bandItems() {
    var h = holiday();
    var out = [];
    if (data.boss && SAFE.test(data.boss.id)) {
      var hb = holiday();
      out.push({ id: "holiday/" + data.boss.id, group: "holiday", section: "challenges", b: { id: data.boss.id, name: data.boss.name, emoji: data.boss.emoji, boss: true }, n: hb.best, total: data.boss.total, need: data.boss.need, stars: 0, pct: data.boss.total ? hb.best / data.boss.total : 0, tier: hb.passed ? "achievement" : null });
    }
    return out.concat(data.bands.concat(data.arenaBands).map(function (b) {
      var n = 0, stars = 0;
      b.core.forEach(function (id) { if (h.done[id]) n++; });
      b.ids.forEach(function (id) { stars += +h.done[id] || 0; });
      var need = Math.ceil(b.core.length * HOLIDAY_PASS);
      return { id: "holiday/" + b.id, group: "holiday", section: "challenges", b: b, n: n, total: b.core.length, need: need, stars: stars, pct: b.core.length ? n / b.core.length : 0, tier: n >= need ? "achievement" : null };
    }));
  }
  function describe(it) {
    if (it.group === "course") {
      var c = it.c, noun = c.noun + "s";
      if (it.tier === "completion") return { sub: "of Completion", text: "for successfully completing the course", subject: c.title, detail: "All " + c.total + " " + noun + " completed · " + c.level + " level" };
      return { sub: "of Participation", text: "for actively taking part in the course", subject: c.title, detail: "Completed " + it.n + " of " + c.total + " " + noun + " (" + Math.round(it.pct * 100) + "%)" };
    }
    if (it.group === "lesson") {
      var nn = it.c.noun.charAt(0).toUpperCase() + it.c.noun.slice(1);
      return { sub: "of Completion", text: "for successfully completing the " + it.c.noun, subject: it.l.t, detail: nn + " " + it.l.n + " of the " + it.c.title + " course" };
    }
    if (it.group === "project") {
      var pj = it.c;
      if (it.tier === "completion") return { sub: "of Completion", text: "for successfully completing the project", subject: pj.title, detail: "All " + pj.total + " sessions completed · " + pj.level + " level" };
      return { sub: "of Participation", text: "for actively taking part in the project", subject: pj.title, detail: "Completed " + it.n + " of " + pj.total + " sessions (" + Math.round(it.pct * 100) + "%)" };
    }
    var b = it.b;
    if (b.boss) return { sub: "of Achievement", text: "for passing the Final Contest of the Techbase Olympiad Challenge", subject: b.name, detail: "Best score " + it.n + " of " + it.total + " in the timed contest" };
    return { sub: "of Achievement", text: (b.arena ? "for completing a Techbase Challenge round" : "for completing the Techbase Olympiad Challenge"), subject: (b.arena ? b.arena + ": " : "") + b.name, detail: "Finished " + it.n + " of " + it.total + " tasks and earned " + it.stars + " stars" };
  }
  function find(id) {
    var m = id.split("/");
    if (m[0] === "lesson" && m.length === 3) {
      var c = data.courses.filter(function (x) { return x.slug === m[1]; })[0], l = c && c.lessons.filter(function (x) { return x.f === m[2]; })[0];
      return c && l ? lessonItem(c, l) : null;
    }
    return courseItems().concat(projectItems(), bandItems()).filter(function (x) { return x.id === id; })[0] || null;
  }

  /* ---------- the date a certificate was first issued is remembered ---------- */
  function issued(id, tier) {
    var k = "tb:certdate:" + id + ":" + tier, v = get(k);
    if (!v || !/^\d{4}-\d{2}-\d{2}$/.test(v)) { v = new Date().toISOString().slice(0, 10); put(k, v); }
    var p = v.split("-");
    return new Date(+p[0], +p[1] - 1, +p[2]).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  }

  /* ---------- small DOM helpers ---------- */
  function h(tag, a, kids) {
    var e = document.createElement(tag), k;
    if (a) for (k in a) { if (a[k] == null || a[k] === false) continue; if (k === "class") e.className = a[k]; else if (k === "text") e.textContent = a[k]; else e.setAttribute(k, a[k] === true ? "" : a[k]); }
    (kids || []).forEach(function (c) { if (c != null) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return e;
  }
  function clear(el) { while (el.firstChild) el.removeChild(el.firstChild); }
  var CERT_PAGE = location.pathname.replace(/[^/]*$/, "");

  /* ---------- the list ---------- */
  var tab = "lessons";
  try { var tv = sessionStorage.getItem("tb:certtab"); if (tv === "projects" || tv === "challenges" || tv === "lessons") tab = tv; } catch (e) { /* ignore */ }
  function keepLink(it) {
    if (it.group === "course" || it.group === "lesson") return "../" + it.c.slug + "/index.html";
    if (it.group === "project") return "../projects/" + it.c.slug + "/index.html";
    return "../" + (it.b.url || "holiday-task/play/index.html") + "#" + it.b.id;
  }
  function card(it) {
    var earned = !!it.tier, title = it.group === "holiday" ? it.b.emoji + " " + (it.b.arena ? it.b.arena + ": " : "") + it.b.name : (it.group === "project" ? (it.c.emoji ? it.c.emoji + " " : "") + it.c.title : it.c.title);
    var status, hint, noun = it.group === "holiday" ? "task" : (it.group === "project" ? "session" : it.c.noun);
    if (it.group !== "holiday") {
      status = it.tier === "completion" ? "Completion certificate ready" : it.tier === "participation" ? "Participation certificate ready" : "Not unlocked yet";
      hint = it.tier === "completion" ? "You finished all " + it.total + " " + noun + "s." : it.n + " of " + it.total + " " + noun + "s done. " + (it.tier ? "Finish them all for the completion certificate." : "Finish " + (Math.ceil(it.total * PARTIAL) - it.n) + " more for a participation certificate.");
    } else {
      status = earned ? "Achievement certificate ready" : "Not unlocked yet";
      hint = it.b.boss ? "Best score " + it.n + " of " + it.total + ". " + (earned ? "You passed!" : "Score " + it.need + " or more in the timed contest to unlock it.") : it.n + " of " + it.total + " main tasks done." + (earned ? "" : " Finish " + (it.need - it.n) + " more to unlock it.");
    }
    var kids = [h("span", { class: "cp-status", text: (earned ? "🎓 " : "🔒 ") + status }), h("h3", { text: title }),
      h("span", { class: "cp-meter", role: "img", "aria-label": Math.round(it.pct * 100) + " percent done" }, [h("i", { style: "width:" + Math.round(it.pct * 100) + "%" })]),
      h("p", { text: hint })];
    if (it.group === "course") kids.push(lessonList(it));
    kids.push(earned ? h("a", { class: "btn", href: "#" + it.id }, ["View certificate"])
      : h("a", { class: "btn btn--ghost", href: keepLink(it) }, [it.group === "holiday" ? "Play the Olympiad Challenge" : it.group === "project" ? "Keep building" : "Keep learning"]));
    return h("li", { id: it.group === "course" ? "cp-c-" + it.c.slug : null }, [h("article", { class: "cp-card" + (earned ? " is-earned" : "") }, kids)]);
  }
  function lessonList(courseItem) {
    var c = courseItem.c, got = c.lessons.map(function (l) { return lessonItem(c, l); }).filter(function (x) { return x.tier; });
    if (!got.length) return h("p", { class: "cp-none", text: "No lesson certificates yet. Finish a " + c.noun + " to earn the first one." });
    var ul = h("ul", { class: "cp-lessons" });
    got.forEach(function (x) { ul.appendChild(h("li", null, [h("a", { href: "#" + x.id }, [h("span", { class: "cp-ln", text: String(x.l.n) }), h("span", { text: x.l.t })])])); });
    return h("details", { class: "cp-more" }, [h("summary", { text: "🎓 " + got.length + " lesson certificate" + (got.length === 1 ? "" : "s") }), ul]);
  }
  function paintList() {
    var cs = courseItems(), ps = projectItems(), bs = bandItems(), nLess = 0;
    data.courses.forEach(function (c) { c.lessons.forEach(function (l) { if (lessonItem(c, l).tier) nLess++; }); });
    var nc = cs.filter(function (x) { return x.tier; }).length, np = ps.filter(function (x) { return x.tier; }).length, nb = bs.filter(function (x) { return x.tier; }).length;
    var counts = { lessons: nLess + nc, projects: np, challenges: nb }, earned = counts.lessons + np + nb;
    var box = $("cp-courses"); clear(box);
    var ordered = cs.slice().sort(function (a, b) { return (b.n > 0) - (a.n > 0); });
    var grid = h("ul", { class: "cp-grid" }); ordered.forEach(function (x) { grid.appendChild(card(x)); }); box.appendChild(grid);
    var jump = $("cp-jump"); clear(jump);
    jump.appendChild(h("option", { value: "", text: "Choose a course…" }));
    ordered.forEach(function (x) { jump.appendChild(h("option", { value: x.c.slug, text: x.c.title + (x.n ? " (" + x.n + " done)" : "") })); });
    clear($("cp-projects")); ps.forEach(function (x) { $("cp-projects").appendChild(card(x)); });
    if (!ps.length) $("cp-projects").appendChild(h("li", null, [h("p", { class: "cp-none", text: "No projects yet." })]));
    clear($("cp-bands")); bs.forEach(function (x) { $("cp-bands").appendChild(card(x)); });
    ["lessons", "projects", "challenges"].forEach(function (k) {
      var cnt = document.querySelector('[data-count="' + k + '"]'); if (cnt) cnt.textContent = counts[k] ? String(counts[k]) : "";
    });
    showTab(tab);
    $("cp-summary").textContent = earned ? "You have earned " + earned + (earned === 1 ? " certificate." : " certificates.") + " Pick a section, then tap View certificate to print one." : "Finish a lesson, half of a course or project, or most of a challenge level, and your first certificate will appear here.";
    $("cp-name-in").value = name;
  }
  function showTab(t) {
    tab = t; try { sessionStorage.setItem("tb:certtab", t); } catch (e) { /* ignore */ }
    ["lessons", "projects", "challenges"].forEach(function (k) {
      var pn = $("cp-p-" + k); if (pn) pn.hidden = k !== t;
      var bt = document.querySelector('.cp-tab[data-tab="' + k + '"]'); if (bt) bt.setAttribute("aria-pressed", k === t ? "true" : "false");
    });
  }
  Array.prototype.forEach.call(document.querySelectorAll(".cp-tab"), function (bt) { bt.addEventListener("click", function () { showTab(bt.getAttribute("data-tab")); }); });
  $("cp-jump").addEventListener("change", function (e) {
    var v = e.target.value, el = v && $("cp-c-" + v); if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" }); var dt = el.querySelector("details"); if (dt) dt.open = true; e.target.value = "";
  });

  /* ---------- fitting long text onto the certificate ---------- */
  function fit(el, px, min, maxH) {
    el.style.fontSize = px + "px";
    var guard = 60;
    while (guard-- && px > min && (el.scrollWidth > el.clientWidth + 1 || (maxH && el.scrollHeight > maxH))) { px -= 2; el.style.fontSize = px + "px"; }
  }
  function field(f) { return cert.querySelector('[data-f="' + f + '"]'); }
  function paintCert(it) {
    var d = describe(it);
    cert.setAttribute("data-kind", it.tier);
    field("sub").textContent = d.sub;
    field("name").textContent = name.trim() || "Your Name";
    field("text").textContent = d.text; field("subject").textContent = d.subject; field("detail").textContent = d.detail;
    field("date").textContent = issued(it.id, it.tier);
    var nm = field("name"); nm.style.width = "100%"; fit(nm, 58, 28, 0);
    fit(field("subject"), 36, 22, 84);
    scale();
  }
  function scale() {
    var w = stage.clientWidth || 1123, s = Math.min(1, w / 1123);
    cert.style.transform = s < 1 ? "scale(" + s + ")" : "none";
    stage.style.height = Math.round(794 * s) + "px";
  }

  /* ---------- routing: #course/slug, #holiday/band, or the list ---------- */
  /* where are the certificates kept? */
  var signedIn = !!json("tb:signedin", null);
  function syncNote() {
    var box = $("cp-sync"); if (!box) return; clear(box);
    if (signedIn) { box.className = "cp-sync is-in"; box.appendChild(h("span", { text: "✅ Signed in. Your certificates are saved to your account, so you can open them on any phone, tablet or computer. Just sign in there." })); }
    else { box.className = "cp-sync"; box.appendChild(h("span", { text: "Want your certificates on every device? " })); box.appendChild(h("a", { href: "../login/index.html", text: "Sign in or create a free account" })); box.appendChild(h("span", { text: " and they follow you everywhere." })); }
  }
  var current = null, hero = document.querySelector(".page-hero");
  function route() {
    var id = decodeURIComponent((location.hash || "").replace("#", "")).replace(/[^a-z0-9_\/-]/gi, "");
    var it = id ? find(id) : null;
    current = it; syncNote();
    if (it && it.section) { tab = it.section; }
    if (hero) hero.hidden = !!it;
    if (!it) { view.hidden = true; list.hidden = false; paintList(); return; }
    list.hidden = true; view.hidden = false;
    $("cp-back").setAttribute("href", "#");
    $("cp-name-view").value = name;
    var locked = $("cp-locked");
    if (!it.tier) {
      stage.hidden = true; $("cp-print").disabled = true; $("cp-tip").textContent = "";
      clear(locked); locked.hidden = false;
      locked.appendChild(h("h2", { text: "Not unlocked yet" }));
      locked.appendChild(h("p", { text: it.group === "lesson" ? "Finish this " + it.c.noun + " to unlock its certificate." : it.group !== "holiday" ? "You have done " + it.n + " of " + it.total + " " + (it.group === "project" ? "session" : it.c.noun) + "s. Finish at least half to unlock a participation certificate, or all of them for a completion certificate." : "Finish " + it.need + " of the " + it.total + " main tasks to unlock this certificate. You have done " + it.n + "." }));
      locked.appendChild(h("a", { class: "btn", href: keepLink(it) }, [it.group === "holiday" ? "Play the Olympiad Challenge" : it.group === "project" ? "Keep building" : "Keep learning"]));
      return;
    }
    locked.hidden = true; stage.hidden = false;
    paintCert(it); tip();
    window.scrollTo(0, 0);
  }
  function tip() {
    var ok = !!name.trim();
    $("cp-print").disabled = !ok;
    $("cp-tip").textContent = ok ? "Looks good? Press the button, then choose Save as PDF to keep it or your printer to print it. Choose landscape and no margins if asked." : "Type your full name above. It is printed on the certificate.";
  }
  $("cp-name-in").addEventListener("input", function (e) { setName(e.target.value); });
  $("cp-name-view").addEventListener("input", function (e) { setName(e.target.value); if (current && current.tier) { field("name").textContent = name.trim() || "Your Name"; field("name").style.fontSize = ""; fit(field("name"), 58, 28, 0); } tip(); });
  $("cp-print").addEventListener("click", function () { if (current && current.tier && name.trim()) window.print(); });
  window.addEventListener("hashchange", route);
  window.addEventListener("resize", function () { if (!view.hidden) scale(); });
  /* signing in brings saved progress across from the account, so look again when it arrives */
  ["tb:repaint", "tb:progress"].forEach(function (ev) { window.addEventListener(ev, function () { if (!name) { name = (holiday().name || "").slice(0, 40); } route(); }); document.addEventListener(ev, function () { route(); }); });
  document.addEventListener("tb:auth", function (e) {
    var u = e.detail && e.detail.user;
    signedIn = !!u;
    if (u && !name && u.displayName) { setName(u.displayName); }
    route();
  });

  if (!name) { var hn = holiday().name; if (hn) name = hn.replace(/[<>]/g, "").slice(0, 40); }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (current && current.tier) paintCert(current); });
  route();
})();
