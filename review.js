/* Exam review (Anna, 2026-12-12). Per lecture:
   Step 1  Master the LOs: every LO in order, a deep set of questions per LO. A miss comes back a few questions
           later and keeps coming back until she gets it right. An LO is mastered when every one of its
           questions was right on its last try.
   Step 2  Treatment plans   Step 3  Diagnostic work-ups   Step 4  Low-hanging fruit
           (sets of 20: new first, then misses; same miss rule)
   Step 5  Patient scenarios: one patient at a time, step by step (diagnose → work up → results → treat →
           disposition), with the chart growing as findings come in.
   Data: data/review.js (registry + helpers) and data/review-<lecture>-*.js. LO text from data/coverage-*.js.
   Progress "gu:review:progress": q[id] = { tries, right (last try), first (first try right) }, pt[id] = best %. */
(function () {
  "use strict";
  var reg = window.GU_REVIEW, cov = window.GU_QUESTIONS;
  var view = document.getElementById("review-view"), content = document.getElementById("review-content");
  if (!reg || !view || !content) return;

  var KEY = "gu:review:progress", SET = 20, GAP = 4;
  var SECTIONS = [
    { id: "tx", step: 2, name: "Treatment plans", blurb: "What you give or do, in what order, and why" },
    { id: "wu", step: 3, name: "Diagnostic work-ups", blurb: "What to order first, what it shows, what comes next" },
    { id: "lhf", step: 4, name: "Low-hanging fruit", blurb: "Quick facts, numbers, buzzwords, look-alikes" }
  ];
  var session = null;

  function esc(v) { return String(v == null ? "" : v).replace(/[&<>'"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[c]; }); }
  function shuffle(a) { var c = a.slice(); for (var i = c.length - 1; i > 0; i -= 1) { var j = Math.floor(Math.random() * (i + 1)); var v = c[i]; c[i] = c[j]; c[j] = v; } return c; }
  function load() { try { var v = JSON.parse(localStorage.getItem(KEY) || "{}"); v.q = v.q || {}; v.pt = v.pt || {}; return v; } catch (e) { return { q: {}, pt: {} }; } }
  function save(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  function pct(n, d) { return d ? Math.round(100 * n / d) : 0; }
  function el(id) { return document.getElementById(id); }
  function on(id, fn) { var x = el(id); if (x) x.addEventListener("click", fn); }
  function top() { window.scrollTo({ top: Math.max(0, view.offsetTop - 20), behavior: "smooth" }); }
  function plural(n, one, many) { return n + " " + (n === 1 ? one : (many || one + "s")); }
  function mini(n, d, cls) { return '<span class="tr-mini ' + (cls || "") + '"><span style="width:' + pct(n, d) + '%"></span></span>'; }

  /* ---------- Index ---------- */
  var covBy = {};
  ((cov && cov.lectures) || []).forEach(function (L) { covBy[L.id] = L; });
  var lectures = [];
  (reg.priority || []).concat(reg.order.filter(function (id) { return (reg.priority || []).indexOf(id) < 0; })).forEach(function (id) {
    var C = covBy[id], R = reg.lectures[id];
    if (!C) return;
    var L = { id: id, title: C.title, short: C.short || C.title, by: C.by || "", built: !!R, objectives: [], sec: {}, pts: [], all: [] };
    C.objectives.forEach(function (o) {
      var qs = ((R && R.lo[o.n]) || []).map(function (q, i) { q.id = id + "|lo" + o.n + "|" + i; q.L = L; q.lo = o.n; return q; });
      L.objectives.push({ n: o.n, text: o.text, group: o.group || "", qs: qs, L: L });
      L.all = L.all.concat(qs);
    });
    SECTIONS.forEach(function (s) {
      L.sec[s.id] = ((R && R[s.id]) || []).map(function (q, i) { q.id = id + "|" + s.id + "|" + i; q.L = L; q.sec = s.id; return q; });
      L.all = L.all.concat(L.sec[s.id]);
    });
    L.pts = ((R && R.pts) || []).map(function (p, i) {
      p.id = id + "|pt|" + i; p.L = L; p.n = i + 1;
      p.steps.forEach(function (s, j) { s.id = p.id + "|" + j; });
      return p;
    });
    L.built = !!(R && (L.all.length || L.pts.length));
    lectures.push(L);
  });
  function byId(id) { return lectures.filter(function (L) { return L.id === id; })[0]; }
  function objText(L, n) { var o = L.objectives.filter(function (x) { return x.n === n; })[0]; return o ? o.text : ""; }

  function rightLast(q, p) { var r = p.q[q.id]; return !!(r && r.right); }
  function nRight(list, p) { return list.filter(function (q) { return rightLast(q, p); }).length; }
  function nDone(list, p) { return list.filter(function (q) { return p.q[q.id]; }).length; }
  function mastered(o, p) { return o.qs.length > 0 && nRight(o.qs, p) === o.qs.length; }
  function loStatus(o, p) {
    if (!o.qs.length) return { cls: "none", text: "coming" };
    if (mastered(o, p)) return { cls: "ok", text: "Mastered" };
    var d = nDone(o.qs, p);
    return d ? { cls: "part", text: nRight(o.qs, p) + "/" + o.qs.length + " right" } : { cls: "new", text: o.qs.length + " questions" };
  }
  function builtLOs(L) { return L.objectives.filter(function (o) { return o.qs.length; }); }

  /* ---------- Open / close ---------- */
  function open(lecId) {
    if (window.PasemHideAll) window.PasemHideAll();
    document.querySelectorAll(".walkthrough-view").forEach(function (s) { s.hidden = true; });
    view.hidden = false;
    if (window.PasemSetNav) window.PasemSetNav("lectures");
    var L = lecId && byId(lecId);
    if (L && L.built) renderLecture(L); else renderHome();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function crumbs(L, last) {
    var parts = ['<button type="button" data-crumb="home">Exam review</button>'];
    if (L) parts.push('<button type="button" data-crumb="lec" data-l="' + esc(L.id) + '">' + esc(L.short) + '</button>');
    if (last) parts.push('<span>' + esc(last) + '</span>');
    return '<nav class="tr-crumbs" aria-label="Where you are">' + parts.join('<i>›</i>') + '</nav>';
  }
  function bindCrumbs() {
    content.querySelectorAll("[data-crumb]").forEach(function (b) {
      b.addEventListener("click", function () { session = null; if (b.dataset.crumb === "home") renderHome(); else renderLecture(byId(b.dataset.l)); top(); });
    });
  }

  /* ---------- Home ---------- */
  function renderHome() {
    session = null;
    var p = load(), built = lectures.filter(function (L) { return L.built; });
    var next = null;
    built.some(function (L) { var o = builtLOs(L).filter(function (x) { return !mastered(x, p); })[0]; if (o) { next = o; return true; } return false; });
    content.innerHTML = crumbs() +
      '<div class="mode-intro"><p class="eyebrow">GU / Nephrology · before the exam</p><h3>Exam review</h3>' +
      '<p>One lecture at a time, in this order: <b>1. Master every LO</b> (lots of questions per LO; anything you miss keeps coming back until you get it right), then <b>2. Treatment plans</b>, <b>3. Diagnostic work-ups</b>, <b>4. Low-hanging fruit</b>, and <b>5. Patient scenarios</b> you work through step by step, from diagnosis to sending them home.</p></div>' +
      (next ? '<div class="tr-actions"><button type="button" class="primary-action" id="rv-continue">▶ Continue: ' + esc(next.L.short) + ' · LO ' + next.n + '</button></div>' : "") +
      '<div class="ss-lec-grid">' + lectures.map(function (L) {
        if (!L.built) return '<div class="tr-lcard rv-soon"><strong>' + esc(L.title) + '</strong><small>' + esc(L.by) + ' · being written now</small></div>';
        var los = builtLOs(L), m = los.filter(function (o) { return mastered(o, p); }).length, secQs = [];
        SECTIONS.forEach(function (s) { secQs = secQs.concat(L.sec[s.id]); });
        return '<button type="button" class="tr-lcard" data-lec="' + esc(L.id) + '"><strong>' + esc(L.title) + '</strong><small>' + esc(L.by) + ' · ' + L.all.length + ' questions · ' + plural(L.pts.length, "patient") + '</small>' +
          '<span class="tr-lrow"><em>LOs mastered</em>' + mini(m, L.objectives.length) + '<b>' + m + '/' + L.objectives.length + '</b></span>' +
          '<span class="tr-lrow"><em>Sections</em>' + mini(nRight(secQs, p), secQs.length, "q") + '<b>' + nRight(secQs, p) + '/' + secQs.length + '</b></span></button>';
      }).join("") + '</div>';
    bindCrumbs();
    on("rv-continue", function () { startLO(next); });
    content.querySelectorAll("[data-lec]").forEach(function (b) { b.addEventListener("click", function () { renderLecture(byId(b.dataset.lec)); top(); }); });
  }

  /* ---------- One lecture ---------- */
  function renderLecture(L) {
    session = null;
    var p = load(), los = builtLOs(L), m = los.filter(function (o) { return mastered(o, p); }).length;
    var next = los.filter(function (o) { return !mastered(o, p); })[0];
    var group = null;
    var loList = L.objectives.map(function (o) {
      var st = loStatus(o, p), head = "";
      if (o.group && o.group !== group) { group = o.group; head = '<h5 class="rv-group">' + esc(group) + '</h5>'; }
      return head + '<button type="button" class="rv-lo ' + st.cls + '" data-lo="' + o.n + '"' + (o.qs.length ? "" : " disabled") + '>' +
        '<span class="rv-lo-n">LO ' + o.n + '</span><span class="rv-lo-t">' + esc(o.text) + '</span>' +
        '<span class="rv-lo-s">' + (st.cls === "ok" ? "✓ " : "") + esc(st.text) + '</span>' +
        (o.qs.length ? mini(nRight(o.qs, p), o.qs.length, st.cls === "ok" ? "" : "q") : "") + '</button>';
    }).join("");
    content.innerHTML = crumbs(L) +
      '<div class="mode-intro"><p class="eyebrow">Exam review · ' + esc(L.by) + '</p><h3>' + esc(L.title) + '</h3>' +
      '<p>' + m + ' of ' + L.objectives.length + ' LOs mastered. Do Step 1 in order, then the four sections.</p></div>' +
      '<h4 class="qh-group">Step 1 · Master every LO</h4>' +
      '<p class="qh-key">Each LO is a deep set of questions, built up from the basics. Miss one and it comes back a few questions later, and again, until you get it right. An LO turns green when every question in it was right on its last try.</p>' +
      (next ? '<div class="tr-actions"><button type="button" class="primary-action" id="rv-next-lo">▶ ' + (nDone(next.qs, p) ? "Continue" : "Start") + ' LO ' + next.n + '</button></div>' : (los.length ? '<p class="rv-done">Every LO mastered. Now the sections below, or redo any LO.</p>' : "")) +
      '<div class="rv-los">' + loList + '</div>' +
      SECTIONS.map(function (s) {
        var list = L.sec[s.id]; if (!list.length) return "";
        var miss = list.filter(function (q) { return p.q[q.id] && !p.q[q.id].right; });
        return '<h4 class="qh-group">Step ' + s.step + ' · ' + esc(s.name) + '</h4><p class="qh-key">' + esc(s.blurb) + '. ' + list.length + ' questions.</p>' +
          '<div class="rv-sec"><span class="tr-lrow"><em>Right</em>' + mini(nRight(list, p), list.length, "q") + '<b>' + nRight(list, p) + '/' + list.length + '</b></span>' +
          '<div class="tr-actions"><button type="button" class="primary-action" data-sec="' + s.id + '">▶ ' + Math.min(SET, list.length) + ' questions, new first</button>' +
          (miss.length ? '<button type="button" class="secondary-action" data-secmiss="' + s.id + '">My misses (' + miss.length + ')</button>' : "") +
          '<button type="button" class="secondary-action" data-secall="' + s.id + '">All ' + list.length + ' in a row</button></div></div>';
      }).join("") +
      (L.pts.length ? '<h4 class="qh-group">Step 5 · Patient scenarios</h4><p class="qh-key">One patient at a time: what is it, what do you order, what does the result mean, what do you give, and what happens next. The chart fills in as you go.</p>' +
        '<div class="ss-lec-grid qh-rounds">' + L.pts.map(function (pt) {
          var b = p.pt[pt.id];
          return '<button type="button" class="tr-lcard" data-pt="' + (pt.n - 1) + '"><strong>Patient ' + pt.n + '</strong><small>' + esc(pt.title) + ' · ' + plural(pt.steps.length, "step") + '</small>' +
            '<span class="tr-lrow"><em>Best</em><b>' + (b != null ? b + "%" : "not done yet") + '</b></span></button>';
        }).join("") + '</div>' : "");
    bindCrumbs();
    on("rv-next-lo", function () { startLO(next); });
    content.querySelectorAll("[data-lo]").forEach(function (b) { b.addEventListener("click", function () { startLO(L.objectives.filter(function (o) { return o.n === +b.dataset.lo; })[0]); }); });
    content.querySelectorAll("[data-sec]").forEach(function (b) { b.addEventListener("click", function () { startSection(L, b.dataset.sec, "set"); }); });
    content.querySelectorAll("[data-secmiss]").forEach(function (b) { b.addEventListener("click", function () { startSection(L, b.dataset.secmiss, "miss"); }); });
    content.querySelectorAll("[data-secall]").forEach(function (b) { b.addEventListener("click", function () { startSection(L, b.dataset.secall, "all"); }); });
    content.querySelectorAll("[data-pt]").forEach(function (b) { b.addEventListener("click", function () { startPatient(L.pts[+b.dataset.pt]); }); });
  }

  /* ---------- Question sessions (LO or section) ---------- */
  function startLO(o) {
    var p = load(), notYet = o.qs.filter(function (q) { return !rightLast(q, p); });
    var list = notYet.length ? notYet : shuffle(o.qs);
    run({ kind: "lo", L: o.L, o: o, label: "LO " + o.n, queue: list.slice(), full: !notYet.length || notYet.length === o.qs.length });
  }
  function startSection(L, sid, how) {
    var p = load(), all = L.sec[sid], s = SECTIONS.filter(function (x) { return x.id === sid; })[0], list;
    if (how === "miss") list = shuffle(all.filter(function (q) { return p.q[q.id] && !p.q[q.id].right; }));
    else if (how === "all") list = all.slice();
    else list = shuffle(all.filter(function (q) { return !p.q[q.id]; })).concat(shuffle(all.filter(function (q) { return p.q[q.id] && !p.q[q.id].right; })), shuffle(all.filter(function (q) { return rightLast(q, p); }))).slice(0, SET);
    if (!list.length) return;
    run({ kind: "sec", L: L, sid: sid, label: s.name, queue: list });
  }
  function run(s) {
    s.pos = 0; s.firstRight = 0; s.missed = {}; s.unique = s.queue.length;
    session = s; renderQ();
  }
  function renderQ() {
    var s = session, q = s.queue[s.pos];
    if (!q) return renderEnd();
    var left = s.queue.length - s.pos;
    var chip = s.kind === "lo" ? "LO " + q.lo : (q.lo ? "LO " + q.lo : "") ;
    content.innerHTML = crumbs(s.L, s.label) +
      '<div class="tr-session-head"><span>' + esc(s.L.short) + ' · ' + esc(s.label) + '</span><span>' + left + ' to go</span></div>' +
      '<div class="progress-track tr-session-bar"><span style="width:' + pct(s.pos, s.queue.length) + '%"></span></div>' +
      (s.kind === "lo" && s.pos === 0 ? '<p class="rv-lo-head"><b>LO ' + s.o.n + '.</b> ' + esc(s.o.text) + '</p>' : "") +
      '<article class="question-card immersive-card"><p class="tr-qfrom">' + esc(chip) + (s.missed[q.id] ? ' · <b>again</b>' : "") + '</p>' +
      '<h3>' + esc(q.prompt) + '</h3><div class="choices">' + shuffle([q.answer].concat(q.wrong)).map(function (c, i) {
        return '<button type="button" class="choice" data-c="' + esc(c) + '"><span>' + "ABCD"[i] + '</span>' + esc(c) + '</button>';
      }).join("") + '</div><div id="rv-why"></div></article>';
    bindCrumbs();
    content.querySelectorAll(".choice").forEach(function (b) { b.addEventListener("click", function () { answer(q, b); }); });
    top();
  }
  function answer(q, b) {
    if (content.querySelector(".choice.correct")) return;
    var s = session, ok = b.dataset.c === q.answer, p = load(), r = p.q[q.id] || { tries: 0 };
    if (!r.tries) r.first = ok;
    r.tries += 1; r.right = ok; p.q[q.id] = r; save(p);
    content.querySelectorAll(".choice").forEach(function (x) { x.disabled = true; x.classList.add(x.dataset.c === q.answer ? "correct" : "dimmed"); });
    if (!ok) { b.classList.remove("dimmed"); b.classList.add("wrong"); }
    var again = "";
    if (ok) { if (!s.missed[q.id]) s.firstRight += 1; }
    else {
      s.missed[q.id] = (s.missed[q.id] || 0) + 1;
      var at = Math.min(s.pos + 1 + GAP, s.queue.length);
      s.queue.splice(at, 0, q);
      again = '<small>This one comes back ' + (at >= s.queue.length - 1 ? "at the end" : "in a few questions") + ', and keeps coming back until you get it.</small>';
    }
    var lo = (s.kind === "sec" && q.lo) ? '<p class="rv-lo-ref">LO ' + q.lo + ': ' + esc(objText(q.L, q.lo)) + '</p>' : "";
    el("rv-why").innerHTML = '<div class="tr-why ' + (ok ? "ok" : "bad") + '"><b>' + (ok ? "Right." : "Not quite. The answer is " + esc(q.answer) + ".") + '</b> ' + esc(q.why) + again + '</div>' + (ok ? "" : lo) +
      '<div class="tr-actions center"><button type="button" class="primary-action" id="rv-next">Next →</button></div>';
    on("rv-next", function () { s.pos += 1; renderQ(); });
    el("rv-why").scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  function renderEnd() {
    var s = session, p = load(), L = s.L, missedIds = Object.keys(s.missed);
    var missedQs = s.queue.filter(function (q, i, a) { return a.indexOf(q) === i && s.missed[q.id]; });
    var head, btns = "";
    if (s.kind === "lo") {
      var los = builtLOs(L), idx = los.indexOf(s.o), nextO = los.slice(idx + 1).filter(function (o) { return !mastered(o, p); })[0] || los[idx + 1];
      var isM = mastered(s.o, p);
      head = (isM ? "LO " + s.o.n + " mastered ✓" : "LO " + s.o.n + ": " + nRight(s.o.qs, p) + " of " + s.o.qs.length + " right") ;
      btns = (nextO ? '<button type="button" class="primary-action" id="rv-go-next">LO ' + nextO.n + ' →</button>' : '<button type="button" class="primary-action" id="rv-to-sec">On to the sections →</button>') +
        (missedQs.length ? '<button type="button" class="secondary-action" id="rv-redo-miss">Redo the ' + missedQs.length + ' I missed</button>' : "") +
        '<button type="button" class="secondary-action" id="rv-redo-lo">Redo all of LO ' + s.o.n + '</button>';
      s.nextO = nextO;
    } else {
      head = s.label + " done";
      btns = '<button type="button" class="primary-action" id="rv-again">Next ' + SET + ' →</button>' +
        (missedQs.length ? '<button type="button" class="secondary-action" id="rv-redo-miss">Redo the ' + missedQs.length + ' I missed</button>' : "");
    }
    content.innerHTML = crumbs(L, "Done") +
      '<section class="mode-intro"><p class="eyebrow">' + esc(L.short + " · " + s.label) + '</p><h3>' + esc(head) + '</h3>' +
      '<p>' + s.firstRight + ' of ' + s.unique + ' right the first time (' + pct(s.firstRight, s.unique) + '%).' + (missedIds.length ? " Every miss came back until you got it." : " No misses.") + '</p></section>' +
      (missedQs.length ? '<h4 class="qh-group">What you missed</h4><ul class="rv-missed">' + missedQs.map(function (q) {
        return '<li><b>' + esc(q.prompt) + '</b><span>' + esc(q.answer) + '</span></li>';
      }).join("") + '</ul>' : "") +
      '<div class="tr-actions center">' + btns + '<button type="button" class="secondary-action" id="rv-back">Back to ' + esc(L.short) + '</button></div>';
    bindCrumbs();
    on("rv-go-next", function () { startLO(s.nextO); });
    on("rv-to-sec", function () { renderLecture(L); top(); });
    on("rv-redo-miss", function () { run({ kind: s.kind, L: L, o: s.o, sid: s.sid, label: s.label + " · misses", queue: missedQs.slice() }); });
    on("rv-redo-lo", function () { run({ kind: "lo", L: L, o: s.o, label: "LO " + s.o.n, queue: s.o.qs.slice() }); });
    on("rv-again", function () { startSection(L, s.sid, "set"); });
    on("rv-back", function () { renderLecture(L); top(); });
    top();
  }

  /* ---------- Patient scenarios ---------- */
  function startPatient(pt) { session = { kind: "pt", L: pt.L, pt: pt, step: 0, right: 0, results: [] }; renderStep(); }
  function chartHTML(pt, upto) {
    var rows = '<p class="rv-stem">' + esc(pt.stem) + '</p>';
    for (var i = 0; i < upto; i += 1) {
      var st = pt.steps[i];
      if (st.info) rows += '<p class="rv-info"><b>' + esc(st.label) + ':</b> ' + esc(st.info) + '</p>';
    }
    return '<div class="rv-chart"><p class="rv-chart-h">Patient ' + pt.n + ' · ' + esc(pt.title) + '</p>' + rows + '</div>';
  }
  function renderStep() {
    var s = session, pt = s.pt, st = pt.steps[s.step];
    if (!st) return renderPatientEnd();
    content.innerHTML = crumbs(s.L, "Patient " + pt.n) +
      '<div class="tr-session-head"><span>Patient ' + pt.n + '</span><span>Step ' + (s.step + 1) + ' of ' + pt.steps.length + '</span></div>' +
      '<div class="progress-track tr-session-bar"><span style="width:' + pct(s.step, pt.steps.length) + '%"></span></div>' +
      '<ol class="rv-steps">' + pt.steps.map(function (x, i) { return '<li class="' + (i < s.step ? (s.results[i] ? "ok" : "bad") : i === s.step ? "now" : "") + '">' + esc(x.label) + '</li>'; }).join("") + '</ol>' +
      chartHTML(pt, s.step + 1) +
      '<article class="question-card immersive-card"><p class="tr-qfrom"><b>' + esc(st.label) + '</b></p><h3>' + esc(st.prompt) + '</h3><div class="choices">' +
      shuffle([st.answer].concat(st.wrong)).map(function (c, i) { return '<button type="button" class="choice" data-c="' + esc(c) + '"><span>' + "ABCD"[i] + '</span>' + esc(c) + '</button>'; }).join("") +
      '</div><div id="rv-why"></div></article>';
    bindCrumbs();
    content.querySelectorAll(".choice").forEach(function (b) {
      b.addEventListener("click", function () {
        if (content.querySelector(".choice.correct")) return;
        var ok = b.dataset.c === st.answer, p = load(), r = p.q[st.id] || { tries: 0 };
        if (!r.tries) r.first = ok; r.tries += 1; r.right = ok; p.q[st.id] = r; save(p);
        s.results[s.step] = ok; if (ok) s.right += 1;
        content.querySelectorAll(".choice").forEach(function (x) { x.disabled = true; x.classList.add(x.dataset.c === st.answer ? "correct" : "dimmed"); });
        if (!ok) { b.classList.remove("dimmed"); b.classList.add("wrong"); }
        var last = s.step === pt.steps.length - 1;
        el("rv-why").innerHTML = '<div class="tr-why ' + (ok ? "ok" : "bad") + '"><b>' + (ok ? "Right." : "Not quite. The answer is " + esc(st.answer) + ".") + '</b> ' + esc(st.why) + '</div>' +
          '<div class="tr-actions center"><button type="button" class="primary-action" id="rv-next">' + (last ? "Finish patient →" : "Next step →") + '</button></div>';
        on("rv-next", function () { s.step += 1; renderStep(); });
        el("rv-why").scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    });
    top();
  }
  function renderPatientEnd() {
    var s = session, pt = s.pt, L = s.L, p = load(), sc = pct(s.right, pt.steps.length);
    if (p.pt[pt.id] == null || sc > p.pt[pt.id]) p.pt[pt.id] = sc; save(p);
    var nextPt = L.pts[pt.n];
    content.innerHTML = crumbs(L, "Patient " + pt.n) +
      '<section class="mode-intro"><p class="eyebrow">' + esc(L.short) + ' · Patient ' + pt.n + '</p><h3>' + s.right + ' of ' + pt.steps.length + ' steps right</h3><p>' + esc(pt.title) + '</p></section>' +
      chartHTML(pt, pt.steps.length) +
      '<ol class="rv-review">' + pt.steps.map(function (st, i) {
        return '<li class="' + (s.results[i] ? "ok" : "bad") + '"><b>' + esc(st.label) + ':</b> ' + esc(st.answer) + (s.results[i] ? "" : '<small>' + esc(st.why) + '</small>') + '</li>';
      }).join("") + '</ol>' +
      '<div class="tr-actions center">' + (nextPt ? '<button type="button" class="primary-action" id="rv-next-pt">Patient ' + nextPt.n + ' →</button>' : "") +
      '<button type="button" class="secondary-action" id="rv-redo-pt">Redo this patient</button>' +
      '<button type="button" class="secondary-action" id="rv-back">Back to ' + esc(L.short) + '</button></div>';
    bindCrumbs();
    on("rv-next-pt", function () { startPatient(nextPt); });
    on("rv-redo-pt", function () { startPatient(pt); });
    on("rv-back", function () { renderLecture(L); top(); });
    top();
  }

  /* ---------- Wire up ---------- */
  window.GUOpenReview = open;
  var launch = el("gu-review-launch"), back = el("review-back"), st = el("gu-review-status");
  if (launch) launch.addEventListener("click", function () { open(); });
  if (back) back.addEventListener("click", function () { session = null; view.hidden = true; var nav = el("nav-lectures"); if (nav) nav.click(); });
  if (st) {
    var n = 0, b = 0;
    lectures.forEach(function (L) { if (L.built) { b += 1; n += L.all.length; L.pts.forEach(function (pt) { n += pt.steps.length; }); } });
    st.textContent = b ? b + " of " + lectures.length + " lectures ready · " + n + " questions" : "";
  }
})();
