/* Why mode engine (Anna, 2026-12-15). Lives inside the Slide by slide view (#gu-slides-view) and reuses its
   lecture data (window.SLIDE_STUDY, stamped by slides-study.js, which must load first) and slide text.
   Data: window.WHY_MODE (data/why-mode.js + data/why-<lecture>.js).
   Flow per LO: slide (picture/text left, deep why right) → next slide …, with "Explain it" prompts after the
   slide they follow (no choices, no typing: Show answer, then Got it / Shaky). Shaky = comes back 4 steps later
   in this session (until Got it) and goes into the review queue. Got it = spaced out 1, 3, 7, 14 days.
   Progress gu:why:progress = { seen: {"<lec>|<n>":1}, at: {"<lec>|<lo>": slide n}, p: {"<prompt id>": {box, due, last, n}} }.
   Never scrolls on page load: only after a tap. */
(function () {
  "use strict";
  var reg = window.WHY_MODE, slides = window.SLIDE_STUDY;
  var view = document.getElementById("gu-slides-view");
  var content = document.getElementById("gu-slides-content");
  var studyView = document.getElementById("study-view");
  if (!reg || !slides || !view || !content) return;

  var KEY = "gu:why:progress", TEXT = window.SLIDE_TEXT || {};
  var DAYS = [0, 1, 3, 7, 14], DAY = 864e5;
  var session = null;

  function esc(v) { return String(v == null ? "" : v).replace(/[&<>'"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[c]; }); }
  function load() { try { var v = JSON.parse(localStorage.getItem(KEY) || "{}"); ["seen", "at", "p"].forEach(function (k) { v[k] = v[k] || {}; }); return v; } catch (e) { return { seen: {}, at: {}, p: {} }; } }
  function save(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  function el(id) { return document.getElementById(id); }
  function on(id, fn) { var x = el(id); if (x) x.addEventListener("click", fn); }
  function top() { window.scrollTo({ top: Math.max(0, view.offsetTop - 20), behavior: "smooth" }); }
  function pct(n, d) { return d ? Math.round(100 * n / d) : 0; }
  function mini(n, d, cls) { return '<span class="tr-mini ' + (cls || "") + '"><span style="width:' + pct(n, d) + '%"></span></span>'; }

  /* ---------- Data: lectures that have Why mode content, in Slide by slide order ---------- */
  var LECS = slides.lectures.filter(function (l) { return reg.lectures[l.id]; });
  LECS.forEach(function (lec) {
    var W = reg.lectures[lec.id], bySlide = {};
    lec.los.forEach(function (lo) { lo.slides.forEach(function (s) { bySlide[s.n] = s; }); });
    lec.wy = { why: W.why, asks: [] };
    W.ask.forEach(function (a, i) {
      var s = bySlide[a.after];
      lec.wy.asks.push({ id: lec.id + "|w|" + i, after: a.after, prompt: a.prompt, answer: a.answer, slide: s || null, lo: s ? s.lo : lec.los[0], lec: lec });
    });
  });
  function lecById(id) { return LECS.filter(function (l) { return l.id === id; })[0]; }
  function loById(lec, id) { return lec.los.filter(function (x) { return x.id === id; })[0]; }
  function asksOf(lo) { return lo.lec.wy.asks.filter(function (a) { return a.lo === lo; }); }
  function img(lec, n) { return lec.img ? lec.img.replace("{nn}", String(n).padStart(2, "0")).replace("{nnn}", String(n).padStart(3, "0")) : ""; }
  function seenN(lo, p) { return lo.slides.filter(function (s) { return p.seen[s.key]; }).length; }
  function slideCount(lec) { var n = 0; lec.los.forEach(function (lo) { n += lo.slides.length; }); return n; }
  function gotN(list, p) { return list.filter(function (a) { return p.p[a.id] && p.p[a.id].last === "got"; }).length; }
  function isDue(a, p, now) { var r = p.p[a.id]; return !!r && (r.last === "shaky" || r.due <= now); }
  function dueList(lecs, p) {
    var now = Date.now(), out = [];
    lecs.forEach(function (l) { l.wy.asks.forEach(function (a) { if (isDue(a, p, now)) out.push(a); }); });
    // Shaky first, then the longest overdue.
    return out.sort(function (a, b) {
      var ra = p.p[a.id], rb = p.p[b.id];
      if ((ra.last === "shaky") !== (rb.last === "shaky")) return ra.last === "shaky" ? -1 : 1;
      return ra.due - rb.due;
    });
  }
  function rate(a, got) {
    var p = load(), r = p.p[a.id] || { box: 0, n: 0 };
    r.n += 1; r.last = got ? "got" : "shaky";
    r.box = got ? Math.min(r.box + 1, DAYS.length - 1) : 0;
    r.due = Date.now() + (got ? DAYS[r.box] * DAY : 0);
    p.p[a.id] = r; save(p);
  }

  /* ---------- Breadcrumbs ---------- */
  function crumbs(lec, lo, last) {
    var parts = ['<button type="button" data-wc="slides">Slide by slide</button>', '<button type="button" data-wc="home">Why mode</button>'];
    if (lec) parts.push('<button type="button" data-wc="lec" data-l="' + esc(lec.id) + '">' + esc(lec.short || lec.title) + '</button>');
    if (lo) parts.push('<button type="button" data-wc="lo" data-l="' + esc(lec.id) + '" data-lo="' + esc(lo.id) + '">' + esc(lo.label) + '</button>');
    if (last) parts.push('<span>' + esc(last) + '</span>');
    return '<nav class="tr-crumbs" aria-label="Where you are">' + parts.join('<i>›</i>') + '</nav>';
  }
  function bindCrumbs() {
    content.querySelectorAll("[data-wc]").forEach(function (b) {
      b.addEventListener("click", function () {
        session = null;
        var w = b.dataset.wc, lec = lecById(b.dataset.l);
        if (w === "slides") { if (window.GUSlides && window.GUSlides.home) window.GUSlides.home(); }
        else if (w === "home") renderHome();
        else if (w === "lec") renderLecture(lec);
        else renderLO(loById(lec, b.dataset.lo));
        top();
      });
    });
  }

  /* ---------- Entry points ---------- */
  function show() {
    if (studyView) studyView.hidden = true;
    document.querySelectorAll(".walkthrough-view").forEach(function (s) { s.hidden = true; });
    view.hidden = false;
  }
  function intro() {
    return '<p>Slide on the left, the <b>why</b> on the right: the mechanism behind each symptom, lab and treatment, so the facts hang on a reason instead of being memorized one by one. ' +
      'No multiple choice. At the end of each LO, <b>Explain it</b> prompts on the LO <i>before</i> it (so there is a section in between) ask you to explain a concept out loud or on paper; then tap <b>Show answer</b>, compare, and mark it <b>Got it</b> or <b>Shaky</b>. ' +
      'Shaky ones come back a few slides later and wait in your review queue; Got it ones come back after 1, 3, 7, then 14 days.</p>';
  }
  // Box on the Slide by slide home and on each lecture page (slides-study.js calls these).
  function box(lec) {
    if (lec && !lecById(lec.id)) return "";
    var p = load(), list = lec ? [lecById(lec.id)] : LECS, due = dueList(list, p).length;
    return '<section class="wy-box"><div><p class="eyebrow">Why mode · no quiz</p><h3>' + (lec ? "Understand this deck, slide by slide" : "Why mode: understand the kidney lectures") + '</h3>' +
      '<p>Slide on the left, the reason behind it on the right, and "explain it" prompts (you answer to yourself, then check) instead of multiple choice.' + (lec ? "" : " AKI, CKD, Sodium, Electrolytes and Acid-Base.") + '</p></div>' +
      '<div class="tr-actions"><button type="button" class="primary-action" data-why-open="' + (lec ? esc(lec.id) : "") + '">▶ Open Why mode</button>' +
      (due ? '<button type="button" class="secondary-action" data-why-due="' + (lec ? esc(lec.id) : "") + '">Review queue (' + due + ')</button>' : "") + '</div></section>';
  }
  content.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("[data-why-open],[data-why-due]") : null;
    if (!b) return;
    var id = b.getAttribute("data-why-open"), lec;
    if (id === null) { id = b.getAttribute("data-why-due"); lec = lecById(id); startReview(lec ? [lec] : LECS, lec); return; }
    lec = lecById(id);
    if (lec) renderLecture(lec); else renderHome();
    top();
  });
  function openFromLaunch() {
    show(); renderHome(); window.scrollTo({ top: 0, behavior: "smooth" });
  }
  var launch = el("gu-why-launch");
  if (launch) launch.addEventListener("click", openFromLaunch);
  window.GUWhy = { box: box, open: function (id) { show(); var l = lecById(id); if (l) renderLecture(l); else renderHome(); } };

  /* ---------- Why mode home ---------- */
  function renderHome() {
    session = null;
    var p = load(), due = dueList(LECS, p);
    content.innerHTML = crumbs() +
      '<div class="mode-intro"><p class="eyebrow">Slide by slide · Why mode</p><h3>Understand it, don\'t just memorize it</h3>' + intro() + '</div>' +
      '<div class="tr-actions">' + (due.length ? '<button type="button" class="primary-action" id="wy-due-all">▶ Review queue: ' + due.length + ' to explain again</button>'
        : '<span class="tr-alldone">Review queue is empty. Shaky prompts and ones that are due show up here.</span>') + '</div>' +
      '<div class="ss-lec-grid">' + LECS.map(function (lec) {
        var all = slideCount(lec), seen = 0, d = dueList([lec], p).length;
        lec.los.forEach(function (lo) { seen += seenN(lo, p); });
        var g = gotN(lec.wy.asks, p);
        return '<button type="button" class="tr-lcard" data-lec="' + esc(lec.id) + '"><strong>' + esc(lec.title) + '</strong><small>' + esc(lec.by || "") + ' · ' + all + ' slides · ' + lec.wy.asks.length + ' explain-it prompts</small>' +
          '<span class="tr-lrow"><em>Read</em>' + mini(seen, all) + '<b>' + seen + '/' + all + '</b></span>' +
          '<span class="tr-lrow"><em>Got it</em>' + mini(g, lec.wy.asks.length, "q") + '<b>' + g + '/' + lec.wy.asks.length + '</b></span>' +
          (d ? '<span class="tr-lrow"><em>Due</em><b>' + d + ' to review</b></span>' : "") + '</button>';
      }).join("") + '</div>';
    bindCrumbs();
    on("wy-due-all", function () { startReview(LECS, null); });
    content.querySelectorAll("[data-lec]").forEach(function (b) { b.addEventListener("click", function () { renderLecture(lecById(b.dataset.lec)); top(); }); });
  }

  /* ---------- One lecture ---------- */
  function nextLO(lec, p) { return lec.los.filter(function (lo) { return seenN(lo, p) < lo.slides.length; })[0]; }
  function renderLecture(lec) {
    session = null;
    var p = load(), nx = nextLO(lec, p), due = dueList([lec], p), shaky = lec.wy.asks.filter(function (a) { return p.p[a.id] && p.p[a.id].last === "shaky"; });
    content.innerHTML = crumbs(lec) +
      '<div class="mode-intro"><p class="eyebrow">Why mode · ' + esc(lec.by || "") + '</p><h3>' + esc(lec.title) + '</h3>' + intro() + '</div>' +
      '<div class="tr-actions">' +
      (nx ? '<button type="button" class="primary-action" id="wy-next-lo">▶ ' + (seenN(nx, p) ? "Keep going: " : "Start: ") + esc(nx.label) + ' · ' + esc(nx.title) + '</button>' : '<span class="tr-alldone">✓ Every slide read</span>') +
      (due.length ? '<button type="button" class="secondary-action" id="wy-due">Review queue (' + due.length + ')</button>' : "") +
      (shaky.length ? '<button type="button" class="secondary-action" id="wy-shaky">Just my shaky ones (' + shaky.length + ')</button>' : "") +
      '<button type="button" class="secondary-action" id="wy-all">Explain-it prompts only (' + lec.wy.asks.length + ')</button></div>' +
      '<div class="ss-los">' + lec.los.map(function (lo, i) {
        var sn = seenN(lo, p), asks = asksOf(lo), g = gotN(asks, p), done = sn === lo.slides.length;
        return '<section class="ss-lo' + (done ? " done" : "") + '"><div class="ss-lo-head"><span class="tr-step-num">' + (done ? "✓" : i + 1) + '</span>' +
          '<div><strong>' + esc(lo.label) + ' · ' + esc(lo.title) + '</strong><small>' + esc(lo.objective) + '</small></div></div>' +
          '<div class="ss-lo-bars"><span class="tr-lrow"><em>Read</em>' + mini(sn, lo.slides.length) + '<b>' + sn + '/' + lo.slides.length + '</b></span>' +
          '<span class="tr-lrow"><em>Explain it</em>' + mini(g, asks.length, "q") + '<b>' + g + '/' + asks.length + ' got it</b></span></div>' +
          '<div class="tr-chunk-btns"><button type="button" class="tr-pill" data-lo="' + esc(lo.id) + '">' + (sn && !done ? "Keep going" : done ? "Go through again" : "Start") + ' ' + esc(lo.label) + '</button>' +
          (asks.length ? '<button type="button" class="tr-pill q" data-asks="' + esc(lo.id) + '">Explain-it prompts only (' + asks.length + ')</button>' : "") + '</div>' +
          '<div class="ss-chips">' + lo.slides.map(function (s) {
            return '<button type="button" class="ss-chip' + (p.seen[s.key] ? " seen" : "") + '" data-jump="' + esc(lo.id) + '|' + s.n + '" title="' + esc(s.title) + '">' + s.n + '</button>';
          }).join("") + '</div></section>';
      }).join("") + '</div>';
    bindCrumbs();
    on("wy-next-lo", function () { startLO(nx, true); });
    on("wy-due", function () { startReview([lec], lec); });
    on("wy-shaky", function () { startAsks(shaky, "Shaky ones · " + (lec.short || lec.title), lec); });
    on("wy-all", function () { startAsks(lec.wy.asks, "All prompts · " + (lec.short || lec.title), lec); });
    content.querySelectorAll("[data-lo]").forEach(function (b) {
      b.addEventListener("click", function () { var L = loById(lec, b.dataset.lo); startLO(L, seenN(L, load()) < L.slides.length); });
    });
    content.querySelectorAll("[data-asks]").forEach(function (b) {
      b.addEventListener("click", function () { var L = loById(lec, b.dataset.asks); startAsks(asksOf(L), "Explain it · " + L.label, lec, L); });
    });
    content.querySelectorAll("[data-jump]").forEach(function (b) {
      b.addEventListener("click", function () { var x = b.dataset.jump.split("|"); startLO(loById(lec, x[0]), false, Number(x[1])); });
    });
  }
  function renderLO(L) { renderLecture(L.lec); var b = content.querySelector('[data-lo="' + L.id + '"]'); if (b) b.closest(".ss-lo").classList.add("wy-flash"); }

  /* ---------- Walking an LO: slides with prompts after the slide they follow ---------- */
  // Delayed recall (Anna, 2026-12-15: prompts right after the slide were too easy): an LO's prompts come at the END
  // of the NEXT LO, so there is a whole section in between. The last LO also gets its own prompts at its end, after
  // the previous LO's. Prompts already marked Got it and not yet due are skipped here (they live in the review queue).
  function steps(L) {
    var lec = L.lec, i = lec.los.indexOf(L), prev = lec.los[i - 1], out = [], p = load(), now = Date.now();
    var fresh = function (a) { var r = p.p[a.id]; return !r || r.last !== "got" || r.due <= now; };
    L.slides.forEach(function (s) { out.push({ kind: "slide", s: s }); });
    var later = prev ? asksOf(prev).filter(fresh) : [];
    if (i === lec.los.length - 1) later = later.concat(asksOf(L).filter(fresh));
    later.forEach(function (a) { out.push({ kind: "ask", a: a }); });
    return out;
  }
  function startLO(L, resume, n) {
    var st = steps(L), at = 0, p = load(), target = n || (resume ? p.at[L.lec.id + "|" + L.id] : 0);
    if (target) st.forEach(function (x, i) { if (x.kind === "slide" && x.s.n === target) at = i; });
    session = { kind: "lo", L: L, st: st, at: at, rated: {}, got: 0, shaky: 0 };
    renderStep();
  }
  function renderStep() {
    var x = session.st[session.at];
    if (!x) return renderLOEnd();
    if (x.kind === "slide") renderSlide(x.s); else renderAsk(x.a, x.again);
  }
  function head(L, s) {
    var i = L.slides.indexOf(s), d = '<div class="lh-dots" aria-hidden="true">';
    L.slides.forEach(function (x, j) { d += '<span class="' + (j < i ? "past" : j === i ? "now" : "") + '"></span>'; });
    return '<div class="tr-session-head"><span>' + esc(L.label) + ' · slide ' + (i + 1) + ' of ' + L.slides.length + '</span><span>Deck slide ' + s.n + '</span></div>' + d + '</div>';
  }
  function slidePanel(s, open) {
    var lec = s.lo.lec, txt = s.html || (TEXT[lec.id] || {})[s.n] || "", src = img(lec, s.n);
    var textBox = (txt ? '<div class="ss-text">' + txt + '</div>' : "") + (s.pic ? '<div class="ss-text ss-pic"><p class="eyebrow">In the pictures</p>' + s.pic + '</div>' : "");
    return '<p class="card-number">Slide ' + s.n + '</p><h3>' + esc(s.title) + '</h3>' +
      (src ? '<a class="ss-img" href="' + esc(src) + '" target="_blank" rel="noopener"><img src="' + esc(src) + '" alt="Slide ' + s.n + ': ' + esc(s.title) + '" loading="lazy"></a>' +
        (textBox ? '<details class="wy-slidetext"' + (open ? " open" : "") + '><summary>Slide text</summary>' + textBox + '</details>' : "")
        : (textBox || '<p class="ss-none">Nothing on this page but a picture.</p>'));
  }
  function whyHTML(s) {
    var w = s.lo.lec.wy.why[s.n];
    return w ? w : (s.why ? s.why : '<p class="ss-none">This slide speaks for itself: nothing more to explain.</p>');
  }
  function renderSlide(s) {
    var L = session.L, p = load();
    p.seen[s.key] = 1; p.at[L.lec.id + "|" + L.id] = s.n; save(p);
    var nx = session.st[session.at + 1];
    var label = !nx ? "Finish " + L.label + " →" : nx.kind === "ask" ? "Check-in: explain what you learned earlier →" : "Next slide →";
    content.innerHTML = crumbs(L.lec, L, "Slide " + s.n + " · " + s.title) + head(L, s) +
      '<div class="wy-split"><div class="wy-left learn-card">' + slidePanel(s) + '</div>' +
      '<div class="wy-right"><p class="eyebrow">Why it works this way</p>' + whyHTML(s) + '</div></div>' +
      '<div class="hs-nav wy-nav">' + (session.at ? '<button class="secondary-action" id="wy-prev" type="button">← Back</button>' : "") +
      '<button class="primary-action" id="wy-next" type="button">' + label + '</button></div>';
    bindCrumbs();
    on("wy-prev", function () { session.at -= 1; renderStep(); top(); });
    on("wy-next", function () { session.at += 1; renderStep(); top(); });
  }

  /* One explain-it prompt: think, Show answer, then Got it / Shaky. */
  function askCard(a, again, where) {
    return '<article class="wy-ask"><p class="eyebrow">' + (again ? "Again: explain it" : "Explain it") + (where ? ' · ' + esc(where) : "") + '</p>' +
      '<h3>' + esc(a.prompt) + '</h3>' +
      '<p class="wy-ask-hint">Say it out loud or jot it down in your own words, start to finish. Then check.</p>' +
      '<div id="wy-ans" hidden><div class="wy-answer"><p class="eyebrow">A good answer</p>' + a.answer + '</div>' +
      (a.slide ? '<details class="ss-peek"><summary>Show slide ' + a.slide.n + '</summary><div class="wy-left learn-card">' + slidePanel(a.slide) + '</div></details>' : "") +
      '<p class="wy-rate-q">How did your explanation compare?</p>' +
      '<div class="wy-rate"><button type="button" class="wy-got" id="wy-got"><b>Got it</b><small>I had the main chain</small></button>' +
      '<button type="button" class="wy-shaky" id="wy-shk"><b>Shaky</b><small>Missing a step, or blank</small></button></div></div>' +
      '<div class="tr-actions center" id="wy-showbox"><button type="button" class="primary-action" id="wy-show">Show answer</button></div></article>';
  }
  function bindAsk(a, after) {
    on("wy-show", function () { el("wy-ans").hidden = false; el("wy-showbox").remove(); });
    on("wy-got", function () { rate(a, true); after(true); });
    on("wy-shk", function () { rate(a, false); after(false); });
  }
  function renderAsk(a, again) {
    var L = session.L;
    content.innerHTML = crumbs(L.lec, L, again ? "Explain it again" : "Explain it") + head(L, L.slides[L.slides.length - 1]) + askCard(a, again, "from " + a.lo.label + " · " + a.lo.title) +
      '<div class="hs-nav wy-nav"><button class="secondary-action" id="wy-prev" type="button">← Back</button><button class="secondary-action" id="wy-skip" type="button">Skip for now →</button></div>';
    bindCrumbs();
    on("wy-prev", function () { session.at -= 1; renderStep(); top(); });
    on("wy-skip", function () { session.at += 1; renderStep(); top(); });
    bindAsk(a, function (got) {
      if (!session.rated[a.id]) { session.rated[a.id] = 1; if (got) session.got += 1; else session.shaky += 1; }
      // Shaky: it comes back 4 steps later (or at the end of the LO), until Got it.
      if (!got) session.st.splice(Math.min(session.at + 5, session.st.length), 0, { kind: "ask", a: a, again: true });
      session.at += 1; renderStep(); top();
    });
  }
  function renderLOEnd() {
    var L = session.L, lec = L.lec, i = lec.los.indexOf(L), nx = lec.los[i + 1], p = load();
    var shaky = asksOf(L).filter(function (a) { return p.p[a.id] && p.p[a.id].last === "shaky"; });
    content.innerHTML = crumbs(lec, L, "Done") +
      '<section class="complete-panel lh-done"><span class="complete-icon">✓</span><p class="eyebrow">' + esc(L.label) + ' · ' + esc(L.title) + '</p>' +
      '<h3>You read all ' + L.slides.length + ' slides</h3>' +
      '<p>' + (session.got + session.shaky ? "Explain it: " + session.got + " got it, " + session.shaky + " shaky the first time." : "") +
      (shaky.length ? " " + shaky.length + " still shaky; they are waiting in your review queue." : "") + '</p></section>' +
      '<div class="tr-actions center">' + (nx ? '<button type="button" class="primary-action" id="wy-next">Next: ' + esc(nx.label) + ' · ' + esc(nx.title) + ' →</button>' : '<button type="button" class="primary-action" id="wy-next">Back to ' + esc(lec.short || lec.title) + '</button>') +
      (nx ? '<button type="button" class="secondary-action" id="wy-back">Back to ' + esc(lec.short || lec.title) + '</button>' : "") + '</div>';
    bindCrumbs();
    on("wy-next", function () { if (nx) startLO(nx, false); else renderLecture(lec); top(); });
    on("wy-back", function () { renderLecture(lec); top(); });
  }

  /* ---------- Prompt-only runs (review queue, shaky, all prompts): shaky ones come back 4 later ---------- */
  function startReview(lecs, lec) {
    var list = dueList(lecs, load());
    startAsks(list, lec ? "Review queue · " + (lec.short || lec.title) : "Review queue · all kidney lectures", lec);
  }
  function startAsks(list, label, lec, L) {
    session = { kind: "asks", queue: list.map(function (a) { return { a: a }; }), pos: 0, label: label, lec: lec || null, L: L || null, got: 0, shaky: 0, rated: {}, total: list.length };
    renderAskRun(); top();
  }
  function renderAskRun() {
    var x = session.queue[session.pos];
    if (!x) return renderAskEnd();
    var a = x.a, lec = session.lec;
    content.innerHTML = crumbs(lec, session.L, session.label) +
      '<div class="tr-session-head"><span>' + esc(session.label) + '</span><span>' + (session.pos + 1) + ' of ' + session.queue.length + '</span></div>' +
      '<div class="progress-track tr-session-bar"><span style="width:' + pct(session.pos, session.queue.length) + '%"></span></div>' +
      askCard(a, x.again, (lec ? "" : (a.lec.short || a.lec.title) + " · ") + a.lo.label) +
      '<div class="hs-nav wy-nav">' + (session.pos ? '<button class="secondary-action" id="wy-prev" type="button">← Back</button>' : "") +
      '<button class="secondary-action" id="wy-skip" type="button">Skip →</button></div>';
    bindCrumbs();
    on("wy-prev", function () { session.pos -= 1; renderAskRun(); });
    on("wy-skip", function () { session.pos += 1; renderAskRun(); top(); });
    bindAsk(a, function (got) {
      if (!session.rated[a.id]) { session.rated[a.id] = 1; if (got) session.got += 1; else session.shaky += 1; }
      if (!got) session.queue.splice(Math.min(session.pos + 5, session.queue.length), 0, { a: a, again: true });
      session.pos += 1; renderAskRun(); top();
    });
  }
  function renderAskEnd() {
    var lec = session.lec, n = session.got + session.shaky;
    content.innerHTML = crumbs(lec, session.L, session.label) +
      '<section class="complete-panel lh-done"><span class="complete-icon">' + (session.total ? "✓" : "·") + '</span><p class="eyebrow">' + esc(session.label) + '</p>' +
      '<h3>' + (session.total ? "Done: " + session.got + " got it, " + session.shaky + " shaky the first time" : "Nothing here right now") + '</h3>' +
      '<p>' + (n ? "Shaky ones stay in your review queue until you mark them Got it. Got it ones come back in 1, 3, 7, then 14 days." : "Prompts you mark Shaky, and ones that come due, show up in the review queue.") + '</p></section>' +
      '<div class="tr-actions center"><button type="button" class="primary-action" id="wy-next">' + (lec ? "Back to " + esc(lec.short || lec.title) : "Back to Why mode") + '</button></div>';
    bindCrumbs();
    on("wy-next", function () { if (lec) renderLecture(lec); else renderHome(); top(); });
  }

  /* Keys: Space shows the answer or goes on (keyboard.js NEXT_BUTTONS has wy-show and wy-next); 1 = Got it, 2 = Shaky. */
  document.addEventListener("keydown", function (e) {
    if (view.hidden || e.ctrlKey || e.metaKey || e.altKey) return;
    var t = (e.target && e.target.tagName || "").toLowerCase();
    if (t === "input" || t === "textarea") return;
    var ans = el("wy-ans");
    if (!ans || ans.hidden) return;
    if (e.key === "1") { e.preventDefault(); el("wy-got").click(); }
    else if (e.key === "2") { e.preventDefault(); el("wy-shk").click(); }
  });
})();
