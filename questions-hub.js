/* Questions hub (Anna, 2026-12-02): extra multiple-choice questions, each tagged to one or more sub-objectives,
   plus a Coverage map of every lecture → objective → sub-objective showing how many questions test it and how
   many of those she has answered. Data: data/questions-hub.js (registry and authoring helpers),
   data/coverage-<lecture>.js (the map), data/questions-<lecture>-<batch>.js (questions).
   Practice: pick a lecture (or everything), an objective or a single sub-objective; unanswered questions first;
   a miss comes back once at the end; the end screen lists the sub-objectives behind the misses.
   Progress "gu:questions:progress": q[id] = { tries, right (last try), first (first try right) }. */
(function () {
  "use strict";
  var reg = window.GU_QUESTIONS;
  var view = document.getElementById("questions-view");
  var content = document.getElementById("questions-content");
  var navBtn = document.getElementById("nav-questions");
  if (!reg || !view || !content || !navBtn) return;

  var KEY = "gu:questions:progress";
  var ROUND = 20;
  var session = null;

  function esc(v) { return String(v == null ? "" : v).replace(/[&<>'"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[c]; }); }
  function shuffle(a) { var c = a.slice(); for (var i = c.length - 1; i > 0; i -= 1) { var j = Math.floor(Math.random() * (i + 1)); var v = c[i]; c[i] = c[j]; c[j] = v; } return c; }
  function load() { try { var v = JSON.parse(localStorage.getItem(KEY) || "{}"); v.q = v.q || {}; return v; } catch (e) { return { q: {} }; } }
  function save(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  function pct(n, d) { return d ? Math.round(100 * n / d) : 0; }
  function el(id) { return document.getElementById(id); }
  function on(id, fn) { var x = el(id); if (x) x.addEventListener("click", fn); }
  function top() { window.scrollTo({ top: Math.max(0, view.offsetTop - 20), behavior: "smooth" }); }
  function plural(n, one, many) { return n + " " + (n === 1 ? one : (many || one + "s")); }

  /* ---------- Index the data once ---------- */
  var order = (window.GU_LECTURE_LIST || []).map(function (l) { return l.id; });
  var lectures = reg.lectures.slice().sort(function (a, b) { return order.indexOf(a.id) - order.indexOf(b.id); });
  var byLec = {}, subIndex = {}, allQuestions = [];
  lectures.forEach(function (L) {
    byLec[L.id] = L; L.questions = [];
    L.objectives.forEach(function (o) {
      o.id = "o" + o.n; o.lec = L;
      o.subs.forEach(function (u) { u.id = o.id + "-" + u.n; u.full = L.id + "|" + u.id; u.obj = o; u.lec = L; u.qs = []; subIndex[u.full] = u; });
    });
  });
  reg.batches.forEach(function (b) {
    var L = byLec[b.lecture];
    if (!L) { console.warn("Questions hub: no coverage map for lecture " + b.lecture); return; }
    b.list.forEach(function (q, i) {
      q.id = b.lecture + "|" + b.batch + "|" + i; q.lec = L;
      q.tags = (q.subs || []).map(function (s) { return subIndex[s.indexOf("|") > 0 ? s : L.id + "|" + s]; }).filter(Boolean);
      if (!q.tags.length) console.warn("Questions hub: " + q.id + " has no valid sub-objective");
      q.tags.forEach(function (u) { if (u.qs.indexOf(q) < 0) u.qs.push(q); });
      L.questions.push(q); allQuestions.push(q);
    });
  });
  function lecSubs(L) { var out = []; L.objectives.forEach(function (o) { out = out.concat(o.subs); }); return out; }
  function objQs(o) { var out = []; o.subs.forEach(function (u) { u.qs.forEach(function (q) { if (out.indexOf(q) < 0) out.push(q); }); }); return out; }
  function answered(list, p) { return list.filter(function (q) { return p.q[q.id]; }).length; }
  function rightN(list, p) { return list.filter(function (q) { return p.q[q.id] && p.q[q.id].right; }).length; }
  function misses(list, p) { return list.filter(function (q) { return p.q[q.id] && !p.q[q.id].right; }); }
  function covered(subs) { return subs.filter(function (u) { return u.qs.length; }).length; }

  /* Slides behind a sub-objective: "4-6, 9" or "II 12-14; I 3" (deck keys from the lecture's decks map). */
  function slideRefs(L, u) {
    if (!u.slides) return [];
    var out = [];
    String(u.slides).split(";").forEach(function (part) {
      part = part.trim(); if (!part) return;
      var m = part.match(/^([A-Za-z]+)\s+(.*)$/), key = m ? m[1] : "", list = m ? m[2] : part;
      var deck = (L.decks || {})[key] || (L.decks || {})[""] || L.id;
      list.split(",").forEach(function (r) {
        var ab = r.trim().split("-").map(function (x) { return parseInt(x, 10); });
        if (isNaN(ab[0])) return;
        for (var n = ab[0]; n <= (isNaN(ab[1]) ? ab[0] : ab[1]); n += 1) out.push({ deck: deck, key: key, n: n });
      });
    });
    return out;
  }
  function slideLabel(L, u) {
    if (!u.slides) return "";
    var multi = Object.keys(L.decks || {}).length > 1;
    return String(u.slides).split(";").map(function (part) {
      part = part.trim();
      var m = part.match(/^([A-Za-z]+)\s+(.*)$/);
      return m ? (multi ? "Part " + m[1] + " " : "") + "slides " + m[2] : "slides " + part;
    }).join(" · ").replace(/^slides/, "Slides");
  }
  function slideImg(ref) {
    var lec = ((window.SLIDE_STUDY || {}).lectures || []).filter(function (l) { return l.id === ref.deck; })[0];
    if (!lec || !lec.img) return "";
    return lec.img.replace("{nn}", String(ref.n).padStart(2, "0")).replace("{nnn}", String(ref.n).padStart(3, "0"));
  }

  /* ---------- Open / close ---------- */
  function open() {
    if (window.PasemHideAll) window.PasemHideAll();
    document.querySelectorAll(".walkthrough-view").forEach(function (s) { s.hidden = true; });
    view.hidden = false;
    if (window.PasemSetNav) window.PasemSetNav("questions");
    renderHome(currentTab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  var currentTab = "practice";

  function crumbs(L, o, last) {
    var parts = ['<button type="button" data-crumb="home">Questions</button>'];
    if (L) parts.push('<button type="button" data-crumb="lec" data-l="' + esc(L.id) + '">' + esc(L.short || L.title) + '</button>');
    if (o) parts.push('<span>LO ' + o.n + '</span>');
    if (last) parts.push('<span>' + esc(last) + '</span>');
    return '<nav class="tr-crumbs" aria-label="Where you are">' + parts.join('<i>›</i>') + '</nav>';
  }
  function bindCrumbs() {
    content.querySelectorAll("[data-crumb]").forEach(function (b) {
      b.addEventListener("click", function () {
        session = null;
        if (b.dataset.crumb === "home") renderHome(currentTab); else renderLecture(byLec[b.dataset.l]);
        top();
      });
    });
  }
  function mini(n, d, cls) { return '<span class="tr-mini ' + (cls || "") + '"><span style="width:' + pct(n, d) + '%"></span></span>'; }

  /* ---------- Home: Practice and Coverage tabs ---------- */
  function renderHome(tab) {
    session = null; currentTab = tab || "practice";
    var p = load(), subsAll = [], cov;
    lectures.forEach(function (L) { subsAll = subsAll.concat(lecSubs(L)); });
    cov = covered(subsAll);
    content.innerHTML = crumbs() +
      '<div class="mode-intro"><p class="eyebrow">GU / Nephrology</p><h3>Questions</h3>' +
      '<p>Extra questions, every one tied to the sub-objectives it tests. Coverage shows each lecture\'s objectives broken into sub-objectives, with how many questions test each one and how many you have answered, so new questions fill the gaps.</p></div>' +
      '<div class="qh-stats">' +
      '<div><b>' + allQuestions.length + '</b><span>questions</span></div>' +
      '<div><b>' + answered(allQuestions, p) + '</b><span>answered</span></div>' +
      '<div><b>' + cov + ' / ' + subsAll.length + '</b><span>sub-objectives with a question</span></div></div>' +
      '<div class="qh-tabs" role="tablist">' +
      '<button type="button" role="tab" data-tab="practice" class="' + (currentTab === "practice" ? "active" : "") + '">Practice</button>' +
      '<button type="button" role="tab" data-tab="coverage" class="' + (currentTab === "coverage" ? "active" : "") + '">Coverage</button></div>' +
      '<div id="qh-tab"></div>';
    bindCrumbs();
    content.querySelectorAll("[data-tab]").forEach(function (b) { b.addEventListener("click", function () { renderHome(b.dataset.tab); }); });
    if (currentTab === "coverage") renderCoverage(); else renderPractice();
  }

  function renderPractice() {
    var p = load(), box = el("qh-tab"), miss = misses(allQuestions, p);
    box.innerHTML =
      (allQuestions.length ? '<div class="tr-actions">' +
        '<button type="button" class="primary-action" id="qh-mix">▶ Mixed: ' + ROUND + ' from every lecture, unanswered first</button>' +
        (miss.length ? '<button type="button" class="secondary-action" id="qh-mix-miss">All my misses (' + miss.length + ')</button>' : "") + '</div>'
        : '<p class="qh-empty">No questions yet. The Coverage tab maps every objective and sub-objective, ready for questions to be added lecture by lecture.</p>') +
      '<div class="ss-lec-grid">' + lectures.map(function (L) {
        var subs = lecSubs(L), qs = L.questions;
        return '<button type="button" class="tr-lcard" data-lec="' + esc(L.id) + '"><strong>' + esc(L.title) + '</strong><small>' + esc(L.by || "") + ' · ' + plural(L.objectives.length, "objective") + ' · ' + plural(subs.length, "sub-objective") + '</small>' +
          '<span class="tr-lrow"><em>Questions</em><b>' + qs.length + '</b></span>' +
          '<span class="tr-lrow"><em>Answered</em>' + mini(answered(qs, p), qs.length, "q") + '<b>' + answered(qs, p) + '/' + qs.length + '</b></span>' +
          '<span class="tr-lrow"><em>Covered</em>' + mini(covered(subs), subs.length) + '<b>' + covered(subs) + '/' + subs.length + '</b></span></button>';
      }).join("") + '</div>';
    on("qh-mix", function () { startMixed(allQuestions, "Mixed", null); });
    on("qh-mix-miss", function () { startQuiz(misses(allQuestions, load()), "All my misses", null); });
    content.querySelectorAll("[data-lec]").forEach(function (b) { b.addEventListener("click", function () { renderLecture(byLec[b.dataset.lec]); top(); }); });
  }

  /* Coverage: every lecture, objective and sub-objective with question and answered counts. */
  var covFilter = "all";
  function subRow(u, p) {
    var n = u.qs.length, a = answered(u.qs, p), cls = n === 0 ? "gap" : n < 3 ? "thin" : "ok";
    return '<li class="qh-sub ' + cls + '"><span class="qh-num">' + u.obj.n + '.' + u.n + '</span>' +
      '<span class="qh-text">' + esc(u.text) + (u.slides ? '<small>' + esc(slideLabel(u.lec, u)) + '</small>' : "") + '</span>' +
      '<span class="qh-count" title="questions · answered"><b>' + n + '</b> Q · ' + a + ' done' +
      (n ? '<button type="button" class="qh-go" data-sub="' + esc(u.full) + '">Practice</button>' : "") + '</span></li>';
  }
  function keepSub(u, p) {
    if (covFilter === "gaps") return u.qs.length === 0;
    if (covFilter === "todo") return u.qs.length > answered(u.qs, p);
    return true;
  }
  function objectiveBlock(o, p, openIt) {
    var subs = o.subs.filter(function (u) { return keepSub(u, p); });
    if (!subs.length) return "";
    var qs = objQs(o);
    return '<details class="qh-obj"' + (openIt ? " open" : "") + '><summary><span class="qh-lo">LO ' + o.n + '</span><span class="qh-otext">' + esc(o.text) + '</span>' +
      '<span class="qh-ocount">' + covered(o.subs) + '/' + o.subs.length + ' covered · ' + qs.length + ' Q · ' + answered(qs, p) + ' done</span></summary>' +
      '<ul class="qh-subs">' + subs.map(function (u) { return subRow(u, p); }).join("") + '</ul></details>';
  }
  function objectivesHTML(L, p, openAll) {
    var group = null, html = "";
    L.objectives.forEach(function (o) {
      var block = objectiveBlock(o, p, openAll);
      if (!block) return;
      if (o.group && o.group !== group) { group = o.group; html += '<h4 class="qh-group">' + esc(group) + '</h4>'; }
      html += block;
    });
    return html || '<p class="qh-empty">Nothing here with this filter.</p>';
  }
  function filterBar() {
    return '<div class="qh-filter">Show: ' + [["all", "Everything"], ["gaps", "Gaps (no questions)"], ["todo", "Not answered yet"]].map(function (f) {
      return '<button type="button" data-f="' + f[0] + '" class="' + (covFilter === f[0] ? "active" : "") + '">' + f[1] + '</button>';
    }).join("") + '</div>' +
      '<p class="qh-key"><span class="qh-dot gap"></span>no questions <span class="qh-dot thin"></span>1-2 <span class="qh-dot ok"></span>3 or more</p>';
  }
  function renderCoverage() {
    var p = load(), box = el("qh-tab");
    box.innerHTML = filterBar() + lectures.map(function (L) {
      var subs = lecSubs(L), qs = L.questions, inner = objectivesHTML(L, p, false);
      return '<details class="qh-lec"><summary><strong>' + esc(L.title) + '</strong>' +
        '<span class="qh-lcount">' + covered(subs) + '/' + subs.length + ' sub-objectives covered · ' + qs.length + ' Q · ' + answered(qs, p) + ' answered</span>' +
        '<span class="progress-track"><span style="width:' + pct(covered(subs), subs.length) + '%"></span></span></summary>' +
        '<div class="qh-lec-body"><button type="button" class="secondary-action qh-open-lec" data-lec="' + esc(L.id) + '">Open ' + esc(L.short || L.title) + '</button>' + inner + '</div></details>';
    }).join("");
    bindCoverage(box, function () { renderCoverage(); });
    box.querySelectorAll(".qh-open-lec").forEach(function (b) { b.addEventListener("click", function () { renderLecture(byLec[b.dataset.lec]); top(); }); });
  }
  function bindCoverage(box, rerender) {
    box.querySelectorAll("[data-f]").forEach(function (b) { b.addEventListener("click", function () { covFilter = b.dataset.f; rerender(); }); });
    box.querySelectorAll(".qh-go").forEach(function (b) {
      b.addEventListener("click", function (e) {
        e.preventDefault();
        var u = subIndex[b.dataset.sub];
        startMixed(u.qs, u.obj.n + "." + u.n, u.lec, u.obj);
      });
    });
    box.querySelectorAll(".qh-obj-go").forEach(function (b) {
      b.addEventListener("click", function (e) {
        e.preventDefault();
        var L = byLec[b.dataset.lec], o = L.objectives.filter(function (x) { return x.id === b.dataset.obj; })[0];
        startMixed(objQs(o), "LO " + o.n, L, o);
      });
    });
  }

  /* ---------- One lecture ---------- */
  function renderLecture(L) {
    session = null;
    var p = load(), qs = L.questions, subs = lecSubs(L), miss = misses(qs, p);
    content.innerHTML = crumbs(L) +
      '<div class="mode-intro"><p class="eyebrow">Questions · ' + esc(L.by || "") + '</p><h3>' + esc(L.title) + '</h3>' +
      '<p>' + plural(L.objectives.length, "objective") + ', ' + plural(subs.length, "sub-objective") + ', ' + plural(qs.length, "question") + ' (' + answered(qs, p) + ' answered, ' + covered(subs) + ' of ' + subs.length + ' sub-objectives have at least one question).</p></div>' +
      (qs.length ? '<div class="tr-actions">' +
        '<button type="button" class="primary-action" id="qh-lec-go">▶ ' + Math.min(ROUND, qs.length) + ' questions, unanswered first</button>' +
        '<button type="button" class="secondary-action" id="qh-lec-all">All ' + qs.length + ', shuffled</button>' +
        (miss.length ? '<button type="button" class="secondary-action" id="qh-lec-miss">My misses (' + miss.length + ')</button>' : "") + '</div>'
        : '<p class="qh-empty">No questions for this lecture yet. Below is everything they will cover.</p>') +
      '<div id="qh-tab">' + filterBar() + objectivesHTML(L, p, true).replace(/<summary><span class="qh-lo">LO (\d+)<\/span>/g, function (m, n) {
        var o = L.objectives.filter(function (x) { return String(x.n) === n; })[0];
        return objQs(o).length ? m.replace("<summary>", '<summary><button type="button" class="qh-go qh-obj-go" data-lec="' + esc(L.id) + '" data-obj="' + o.id + '">Practice LO ' + n + '</button>') : m;
      }) + '</div>';
    bindCrumbs();
    on("qh-lec-go", function () { startMixed(qs, L.short || L.title, L); });
    on("qh-lec-all", function () { startQuiz(qs, (L.short || L.title) + " · all", L); });
    on("qh-lec-miss", function () { startQuiz(misses(qs, load()), (L.short || L.title) + " · misses", L); });
    bindCoverage(el("qh-tab"), function () { renderLecture(L); });
  }

  /* ---------- Quiz ---------- */
  function startMixed(list, label, L, o) {
    var p = load(), fresh = shuffle(list.filter(function (q) { return !p.q[q.id]; })),
      wrong = shuffle(misses(list, p)), rest = shuffle(list.filter(function (q) { return p.q[q.id] && p.q[q.id].right; }));
    startQuiz(fresh.concat(wrong, rest).slice(0, ROUND), label, L, o, true);
  }
  function startQuiz(list, label, L, o, keepOrder) {
    if (!list.length) return;
    var qs = keepOrder ? list.slice() : shuffle(list);
    session = { label: label, L: L, o: o, queue: qs, pos: 0, total: qs.length, right: 0, missed: {} };
    renderQ();
  }
  function tagLine(q) {
    return '<ul class="qh-tags">' + q.tags.map(function (u) {
      return '<li><span class="qh-num">' + (u.lec !== session.L ? esc(u.lec.short) + ' ' : "") + u.obj.n + '.' + u.n + '</span>' + esc(u.text) + '</li>';
    }).join("") + '</ul>';
  }
  function slideButtons(q) {
    var refs = [];
    q.tags.forEach(function (u) { slideRefs(u.lec, u).forEach(function (r) { if (slideImg(r) && !refs.some(function (x) { return x.deck === r.deck && x.n === r.n; })) refs.push(r); }); });
    if (!refs.length) return "";
    return '<div class="qh-slides"><span>Look at the slide:</span>' + refs.slice(0, 8).map(function (r, i) {
      return '<button type="button" class="qh-slide-btn" data-i="' + i + '">' + (r.key ? r.key + " " : "") + r.n + '</button>';
    }).join("") + '<div id="qh-slide-box"></div></div>';
  }
  function renderQ() {
    var q = session.queue[session.pos];
    if (!q) return renderEnd();
    var L = session.L || q.lec;
    content.innerHTML = crumbs(session.L, session.o, session.label) +
      '<div class="tr-session-head"><span>' + esc(session.label) + '</span><span>' + (session.pos + 1) + ' of ' + session.queue.length + '</span></div>' +
      '<div class="progress-track tr-session-bar"><span style="width:' + pct(session.pos, session.queue.length) + '%"></span></div>' +
      '<article class="question-card immersive-card"><p class="tr-qfrom">' + esc(q.lec.short || q.lec.title) + ' · LO ' + q.tags.map(function (u) { return u.obj.n + '.' + u.n; }).join(", ") + '</p>' +
      '<h3>' + esc(q.prompt) + '</h3><div class="choices">' + shuffle([q.answer].concat(q.wrong)).map(function (c, i) {
        return '<button type="button" class="choice" data-c="' + esc(c) + '"><span>' + "ABCD"[i] + '</span>' + esc(c) + '</button>';
      }).join("") + '</div><div id="qh-why"></div></article>';
    bindCrumbs();
    content.querySelectorAll(".choice").forEach(function (b) {
      b.addEventListener("click", function () {
        if (content.querySelector(".choice.correct")) return;
        var ok = b.dataset.c === q.answer, p = load(), r = p.q[q.id] || { tries: 0 };
        if (!r.tries) r.first = ok;
        r.tries += 1; r.right = ok; p.q[q.id] = r; save(p);
        content.querySelectorAll(".choice").forEach(function (x) { x.disabled = true; x.classList.add(x.dataset.c === q.answer ? "correct" : "dimmed"); });
        if (!ok) { b.classList.remove("dimmed"); b.classList.add("wrong"); }
        if (!ok && !session.missed[q.id]) { session.missed[q.id] = 1; session.queue.push(q); }
        else if (ok && !session.missed[q.id]) session.right += 1;
        el("qh-why").innerHTML = '<div class="tr-why ' + (ok ? "ok" : "bad") + '"><b>' + (ok ? "Right." : "Not quite: it's " + esc(q.answer) + ".") + '</b> ' + esc(q.why) +
          (ok ? "" : '<small>This one comes back at the end.</small>') + '</div>' +
          '<details class="qh-tested"' + (ok ? "" : " open") + '><summary>What this tests</summary>' + tagLine(q) + (ok ? "" : slideButtons(q)) + '</details>' +
          '<div class="tr-actions center"><button type="button" class="primary-action" id="qh-next">Next →</button></div>';
        var refs = [];
        q.tags.forEach(function (u) { slideRefs(u.lec, u).forEach(function (rr) { if (slideImg(rr) && !refs.some(function (x) { return x.deck === rr.deck && x.n === rr.n; })) refs.push(rr); }); });
        content.querySelectorAll(".qh-slide-btn").forEach(function (sb) {
          sb.addEventListener("click", function () { var rr = refs[+sb.dataset.i]; el("qh-slide-box").innerHTML = '<img class="qh-slide-img" alt="Slide ' + rr.n + '" loading="lazy" src="' + esc(slideImg(rr)) + '">'; });
        });
        on("qh-next", function () { session.pos += 1; renderQ(); });
        el("qh-why").scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    });
    top();
  }
  function renderEnd() {
    var p = load(), uniq = session.queue.filter(function (q, i, a) { return a.indexOf(q) === i; });
    var missedQs = uniq.filter(function (q) { return session.missed[q.id]; }), subs = [];
    missedQs.forEach(function (q) { q.tags.forEach(function (u) { if (subs.indexOf(u) < 0) subs.push(u); }); });
    content.innerHTML = crumbs(session.L, session.o, "Done") +
      '<section class="mode-intro"><p class="eyebrow">' + esc(session.label) + '</p><h3>' + session.right + ' of ' + session.total + ' right the first time (' + pct(session.right, session.total) + '%)</h3>' +
      '<p>' + (missedQs.length ? "Every miss came back once. These are the sub-objectives behind your misses:" : "No misses. Nice.") + '</p></section>' +
      (subs.length ? '<ul class="qh-tags qh-end">' + subs.map(function (u) {
        return '<li><span class="qh-num">' + esc(u.lec.short) + ' ' + u.obj.n + '.' + u.n + '</span>' + esc(u.text) + (u.slides ? ' <small>(' + esc(slideLabel(u.lec, u)) + ')</small>' : "") + '</li>';
      }).join("") + '</ul>' : "") +
      '<div class="tr-actions center">' +
      (missedQs.length ? '<button type="button" class="primary-action" id="qh-redo">Redo these ' + missedQs.length + ' misses</button>' : "") +
      '<button type="button" class="' + (missedQs.length ? "secondary" : "primary") + '-action" id="qh-again">Another round</button>' +
      '<button type="button" class="secondary-action" id="qh-back">' + (session.L ? "Back to " + esc(session.L.short || session.L.title) : "Back to Questions") + '</button></div>';
    bindCrumbs();
    var s = session;
    on("qh-redo", function () { startQuiz(missedQs, s.label + " · misses", s.L, s.o); });
    on("qh-again", function () {
      var pool = s.o ? objQs(s.o) : s.L ? s.L.questions : allQuestions;
      if (s.o && s.label.indexOf(".") > 0) { var u = subIndex[(s.L || {}).id + "|" + s.o.id + "-" + s.label.split(".")[1]]; if (u) pool = u.qs; }
      startMixed(pool, s.label, s.L, s.o);
    });
    on("qh-back", function () { if (s.L) renderLecture(s.L); else renderHome(currentTab); top(); });
    top();
  }

  navBtn.addEventListener("click", open);
  window.PasemOpenQuestions = open;
})();
