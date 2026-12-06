/* GU Flashcards engine (Anna, 2026-12-04). Data: window.GU_FLASHCARDS (data/flashcards.js + data/flashcards-<lecture>.js).
   Home → lecture (sets by LO) → round of cards. Two ways to answer, remembered on this device:
     Flip:  read the front, say the answer in your head, flip (Space), then Again (A) or Got it (B).
     Pick:  4 choices; wrong choices come from cards with the same tag in the same lecture.
   Every answer shows the card's one-line why / memory hook. A miss comes back later in the same round
   until it is right. Levels like Quizlet Learn: not studied → learning (missed) → familiar (right once)
   → mastered (right again in a later round). Progress: gu:flashcards:progress = { cards: {id: 0|1|2}, mode }.
   Each lecture's Learn/Test/Apply page gets a Flashcards card through window.PasemLectureIntros. */
(function () {
  "use strict";

  // ---- pure helpers (the validator loads these) ----------------------------------------------------
  function shuffle(items, rand) {
    var r = rand || Math.random, c = items.slice();
    for (var i = c.length - 1; i > 0; i -= 1) { var j = Math.floor(r() * (i + 1)); var v = c[i]; c[i] = c[j]; c[j] = v; }
    return c;
  }
  // Three wrong answers for `card`: same tag in the same set, then same tag in the lecture, then same set.
  function distractors(card, lecture, rand) {
    var used = {}, out = [];
    used[card.back] = true;
    var all = [];
    lecture.sets.forEach(function (s) { all = all.concat(s.cards); });
    function take(list) {
      shuffle(list, rand).forEach(function (c) {
        if (out.length < 3 && !used[c.back]) { used[c.back] = true; out.push(c.back); }
      });
    }
    // Explicit wrong answers (card.wrong) come first.
    if (card.wrong) card.wrong.forEach(function (w) { if (out.length < 3 && !used[w]) { used[w] = true; out.push(w); } });
    take(all.filter(function (c) { return c !== card && c.tag === card.tag && c.set === card.set; }));
    take(all.filter(function (c) { return c !== card && c.tag === card.tag; }));
    take(all.filter(function (c) { return c !== card && c.set === card.set; }));
    return out;
  }
  function question(card, lecture, rand) {
    var labels = shuffle([card.back].concat(distractors(card, lecture, rand)), rand);
    return { labels: labels, correct: labels.indexOf(card.back) };
  }
  if (typeof window !== "undefined") window.GUFlashHelpers = { distractors: distractors, question: question, shuffle: shuffle };
  if (typeof document === "undefined") return;

  var data = window.GU_FLASHCARDS;
  var launch = document.getElementById("gu-flash-launch");
  var view = document.getElementById("gu-flash-view");
  var content = document.getElementById("gu-flash-content");
  var studyView = document.getElementById("study-view");
  if (!data || !view || !content) return;

  var KEY = "gu:flashcards:progress";
  var ROUND = 10, RETURN_GAP = 3;
  var KIND = { fact: "Fact", cause: "Cause → effect", vs: "Look-alike" };
  var PRAISE = ["Nice!", "Correct!", "Got it!", "Yes!", "Exactly.", "Right."];
  var lectureOf = {}, setOf = {};
  data.lectures.forEach(function (l) { l.sets.forEach(function (s) { setOf[s.id + "@" + l.id] = s; s.cards.forEach(function (c) { lectureOf[c.id] = l; }); }); });
  var state = null;

  function esc(v) { return String(v == null ? "" : v).replace(/[&<>'"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[c]; }); }
  function el(id) { return content.querySelector("#" + id); }
  function cardsOf(lecture) { var a = []; lecture.sets.forEach(function (s) { a = a.concat(s.cards); }); return a; }
  function setFor(card) { return setOf[card.set + "@" + lectureOf[card.id].id]; }

  // ---- progress ----------------------------------------------------------------------------------
  function load() {
    try { var v = JSON.parse(localStorage.getItem(KEY) || "{}"); v.cards = v.cards || {}; v.mode = v.mode || "flip"; return v; }
    catch (e) { return { cards: {}, mode: "flip" }; }
  }
  function save(p) { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) {} }
  function level(id) { var l = load().cards[id]; return l == null ? -1 : l; }
  function setLevel(id, l) { var p = load(); p.cards[id] = l; save(p); }
  function mode() { return load().mode; }
  function setMode(m) { var p = load(); p.mode = m; save(p); }
  function counts(cards) {
    var p = load().cards, out = { fresh: 0, learning: 0, familiar: 0, mastered: 0, total: cards.length };
    cards.forEach(function (c) { var l = p[c.id]; if (l == null) out.fresh += 1; else if (l >= 2) out.mastered += 1; else if (l === 1) out.familiar += 1; else out.learning += 1; });
    return out;
  }
  function resetCards(cards) { var p = load(); cards.forEach(function (c) { delete p.cards[c.id]; }); save(p); }

  // ---- view plumbing -------------------------------------------------------------------------------
  function show() {
    if (studyView) studyView.hidden = true;
    document.querySelectorAll(".walkthrough-view").forEach(function (s) { s.hidden = true; });
    var sched = document.getElementById("schedule-view"); if (sched) sched.hidden = true;
    view.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function close() {
    state = null; view.hidden = true; if (studyView) studyView.hidden = false; content.innerHTML = "";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function top(label, backLabel, backFn) {
    return '<div class="session-top"><button type="button" id="gfc-back">← ' + esc(backLabel) + '</button><span>' + esc(label) + '</span></div>';
  }
  function bar(c) {
    var w = function (n) { return (n / Math.max(c.total, 1) * 100).toFixed(1) + "%"; };
    return '<span class="fc-bar"><span class="fc-bar-m" style="width:' + w(c.mastered) + '"></span><span class="fc-bar-f" style="width:' + w(c.familiar) + '"></span><span class="fc-bar-l" style="width:' + w(c.learning) + '"></span></span>';
  }
  function stats(c) {
    return '<div class="fc-stats"><div><strong>' + c.fresh + '</strong><span>Not studied</span></div><div class="l"><strong>' + (c.learning + c.familiar) + '</strong><span>Learning</span></div><div class="m"><strong>' + c.mastered + '</strong><span>Mastered</span></div></div>' + bar(c);
  }
  function modeToggle() {
    return '<div class="fc-dir gfc-mode"><span>Answer by</span><div class="hs-toggle">' +
      [["flip", "Flipping"], ["pick", "Picking from 4"]].map(function (m) {
        return '<button type="button" data-gfc-mode="' + m[0] + '" class="' + (mode() === m[0] ? "active" : "") + '">' + m[1] + '</button>';
      }).join("") + '</div></div>';
  }
  function bindMode(after) {
    content.querySelectorAll("[data-gfc-mode]").forEach(function (b) {
      b.addEventListener("click", function () { setMode(b.dataset.gfcMode); after(); });
    });
  }

  // ---- home: the four lectures ----------------------------------------------------------------------
  function renderHome() {
    state = null;
    var all = []; data.lectures.forEach(function (l) { all = all.concat(cardsOf(l)); });
    var a = counts(all);
    var html = '<div class="drill-heading"><p class="eyebrow">GU / Nephrology · flashcards</p><h2>Flashcards</h2>' +
      '<p>Short cards for the concept-heavy lectures, one set per learning objective. Each card asks one thing, has a short answer and a one-line memory hook. Look for <b>Cause → effect</b> and <b>Look-alike</b> cards: they are the ones exams twist.</p>' +
      '<span class="diseases-count-pill">' + a.mastered + ' / ' + a.total + ' mastered</span></div>' + modeToggle();
    html += '<div class="gfc-lectures">';
    data.lectures.forEach(function (l) {
      var c = counts(cardsOf(l));
      html += '<button type="button" class="gfc-lecture" data-gfc-lecture="' + l.id + '"><span class="gfc-lecture-k">' + esc(l.by || "") + '</span><strong>' + esc(l.title) + '</strong>' +
        '<small>' + l.sets.length + ' sets · ' + c.total + ' cards' + (c.mastered ? ' · ' + c.mastered + ' mastered' : '') + '</small>' + bar(c) + '</button>';
    });
    html += '</div>';
    content.innerHTML = html;
    bindMode(renderHome);
    content.querySelectorAll("[data-gfc-lecture]").forEach(function (b) {
      b.addEventListener("click", function () { renderLecture(byId(b.dataset.gfcLecture)); });
    });
  }
  function byId(id) { return data.lectures.find(function (l) { return l.id === id || l.lecture === id; }); }

  // ---- one lecture: sets by LO plus mixed modes -------------------------------------------------------
  function renderLecture(lec) {
    state = null;
    var cards = cardsOf(lec), c = counts(cards);
    var misses = cards.filter(function (x) { return level(x.id) === 0; });
    var vs = cards.filter(function (x) { return x.kind === "vs"; }), ce = cards.filter(function (x) { return x.kind === "cause"; });
    var html = top(lec.short, "All flashcards") +
      '<div class="drill-heading fc-head"><p class="eyebrow">Flashcards · ' + esc(lec.by || "") + '</p><h2>' + esc(lec.title) + '</h2>' +
      '<p>' + lec.sets.length + ' sets in objective order. Start at the top, or mix the whole lecture.</p></div>' + stats(c) + modeToggle();
    html += '<div class="gfc-quick">' +
      '<button type="button" class="primary-action" data-gfc-run="all">Mix the whole lecture →</button>' +
      '<button type="button" class="secondary-action" data-gfc-run="vs">Look-alikes only <span>' + vs.length + '</span></button>' +
      '<button type="button" class="secondary-action" data-gfc-run="cause">Cause → effect only <span>' + ce.length + '</span></button>' +
      '<button type="button" class="secondary-action" data-gfc-run="miss"' + (misses.length ? "" : " disabled") + '>My misses <span>' + misses.length + '</span></button></div>';
    html += '<div class="fc-sets gfc-sets">';
    lec.sets.forEach(function (s, i) {
      var sc = counts(s.cards);
      html += '<button type="button" class="fc-set" data-gfc-set="' + s.id + '"><span class="fc-set-n">' + String(i + 1).padStart(2, "0") + '</span>' +
        '<span class="fc-set-copy"><strong>' + esc(s.title) + '</strong><small>' + s.cards.length + ' cards' + (sc.mastered === sc.total ? ' · ✓ mastered' : sc.mastered ? ' · ' + sc.mastered + ' mastered' : '') + '</small>' + bar(sc) + '</span><span class="fc-set-go">›</span></button>';
    });
    html += '</div>';
    content.innerHTML = html;
    el("gfc-back").addEventListener("click", renderHome);
    bindMode(function () { renderLecture(lec); });
    content.querySelectorAll("[data-gfc-set]").forEach(function (b) {
      b.addEventListener("click", function () { renderSet(lec, lec.sets.find(function (s) { return s.id === b.dataset.gfcSet; })); });
    });
    content.querySelectorAll("[data-gfc-run]").forEach(function (b) {
      b.addEventListener("click", function () {
        var k = b.dataset.gfcRun;
        var pool = k === "vs" ? vs : k === "cause" ? ce : k === "miss" ? misses : cards;
        var label = { all: "Whole lecture", vs: "Look-alikes", cause: "Cause → effect", miss: "My misses" }[k];
        startRound({ lec: lec, set: null, pool: pool, label: label, kindKey: k }, 1);
      });
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ---- one set ------------------------------------------------------------------------------------------
  function renderSet(lec, set) {
    state = null;
    var c = counts(set.cards), n = lec.sets.indexOf(set) + 1, done = c.mastered === c.total;
    var html = top("Set " + n + " of " + lec.sets.length, lec.short) +
      '<div class="drill-heading fc-head"><p class="eyebrow">' + esc(lec.short) + ' · set ' + n + '</p><h2>' + esc(set.title) + '</h2>' +
      '<p class="gfc-lo">' + esc(set.lo) + '</p></div>' + stats(c) + modeToggle();
    html += '<div class="session-actions fc-actions">' +
      (done ? '<button type="button" class="primary-action" id="gfc-restart">Study again from the start</button>'
        : '<button type="button" class="primary-action" id="gfc-learn">' + (c.fresh === c.total ? "Start" : "Continue") + ' →</button>') +
      (!done && c.fresh < c.total ? '<button type="button" class="secondary-action" id="gfc-reset">Reset this set</button>' : "") + '</div>';
    html += '<h3 class="fc-terms-title">Cards in this set (' + set.cards.length + ')</h3><p class="gfc-cover-note">Tap a card to see its answer.</p><div class="gfc-list">';
    set.cards.forEach(function (card) {
      var l = level(card.id);
      html += '<details class="gfc-item"><summary><span class="gfc-kind gfc-k-' + card.kind + '">' + KIND[card.kind] + '</span><span class="gfc-item-front">' + esc(card.front) + '</span>' +
        '<em class="' + (l >= 2 ? "m" : l >= 0 ? "l" : "") + '">' + (l >= 2 ? "Mastered" : l === 0 ? "Missed" : l === 1 ? "Familiar" : "") + '</em></summary>' +
        '<div class="gfc-item-back"><strong>' + esc(card.back) + '</strong><span>💡 ' + esc(card.why) + '</span></div></details>';
    });
    html += '</div>';
    content.innerHTML = html;
    el("gfc-back").addEventListener("click", function () { renderLecture(lec); });
    bindMode(function () { renderSet(lec, set); });
    var learn = el("gfc-learn"), restart = el("gfc-restart"), reset = el("gfc-reset");
    var cfg = { lec: lec, set: set, pool: set.cards, label: set.title };
    if (learn) learn.addEventListener("click", function () { startRound(cfg, 1); });
    if (restart) restart.addEventListener("click", function () { resetCards(set.cards); startRound(cfg, 1); });
    if (reset) reset.addEventListener("click", function () {
      if (reset.dataset.armed) { resetCards(set.cards); renderSet(lec, set); return; }
      reset.dataset.armed = "1"; reset.textContent = "Tap again to reset";
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ---- rounds ------------------------------------------------------------------------------------------
  function pickRound(cards, size, keepOrder) {
    var p = load().cards;
    var started = cards.filter(function (c) { return p[c.id] != null && p[c.id] < 2; });
    var fresh = cards.filter(function (c) { return p[c.id] == null; });
    var order = shuffle(started).sort(function (a, b) { return p[a.id] - p[b.id]; }).concat(keepOrder ? fresh : shuffle(fresh));
    if (!order.length) order = shuffle(cards); // everything mastered: review a fresh mix
    return keepOrder ? order.slice(0, size) : shuffle(order.slice(0, size));
  }
  function startRound(cfg, number) {
    // A single set goes in card order the first time through, so its cards build on each other.
    var picked = pickRound(cfg.pool, ROUND, !!cfg.set);
    if (!picked.length) { cfg.set ? renderSet(cfg.lec, cfg.set) : renderLecture(cfg.lec); return; }
    state = { cfg: cfg, number: number, queue: picked.map(function (c) { return { card: c, retry: false }; }), pos: 0, firstTry: {}, size: picked.length };
    renderCard();
  }
  function backToOverview() { var cfg = state.cfg; if (cfg.set) renderSet(cfg.lec, cfg.set); else renderLecture(cfg.lec); }

  function cardTop(item) {
    var s = state, card = item.card, done = Object.keys(s.firstTry).length;
    return top("Round " + s.number + " · " + s.cfg.label, s.cfg.set ? "Set" : s.cfg.lec.short) +
      '<div class="fc-progress"><span style="width:' + (done / s.size * 100).toFixed(1) + '%"></span></div>' +
      '<div class="fc-meta"><span>' + done + ' / ' + s.size + ' this round</span><span>' + esc(s.cfg.lec.short) + '</span></div>' +
      '<article class="question-card immersive-card fc-card gfc-card">' +
      '<div class="fc-card-top"><span class="gfc-kind gfc-k-' + card.kind + '">' + KIND[card.kind] + '</span>' +
      (item.retry ? '<span class="fc-again">Again</span>' : level(card.id) === 1 ? '<span class="fc-familiar">Familiar</span>' : "") +
      (s.cfg.set ? "" : '<span class="fc-from">' + esc(setFor(card).title) + '</span>') + '</div>' +
      '<h3 class="gfc-front">' + esc(card.front) + '</h3>';
  }
  function renderCard() {
    var s = state;
    if (s.pos >= s.queue.length) { renderRoundDone(); return; }
    var item = s.queue[s.pos], card = item.card;
    var html = cardTop(item);
    if (mode() === "pick") {
      var q = question(card, s.cfg.lec); item.q = q;
      html += '<div class="choices fc-choices">' + q.labels.map(function (l, i) {
        return '<button class="choice" type="button" data-choice="' + i + '"><span>' + "ABCD"[i] + '</span>' + esc(l) + '</button>';
      }).join("") + '</div><div class="fc-foot"><button type="button" class="fc-dunno" id="gfc-dunno">Don\'t know?</button></div>';
    } else {
      html += '<p class="gfc-think">Say the answer in your head, then flip.</p><div class="gfc-backside" id="gfc-backside" hidden></div>';
    }
    html += '<div class="gfc-fb" id="gfc-fb" hidden></div></article>';
    html += mode() === "pick" ? '<button class="primary-action full-action" id="gfc-next" type="button" hidden>Next →</button>'
      : '<button class="primary-action full-action" id="gfc-flip" type="button">Flip <small>Space</small></button>' +
        '<div class="choices gfc-grade" id="gfc-grade" hidden><button class="choice gfc-again-btn" type="button" data-grade="0"><span>A</span>Again</button><button class="choice gfc-got-btn" type="button" data-grade="1"><span>B</span>Got it</button></div>';
    content.innerHTML = html;
    el("gfc-back").addEventListener("click", backToOverview);
    if (mode() === "pick") {
      content.querySelectorAll("[data-choice]").forEach(function (b) {
        b.addEventListener("click", function () { answerPick(item, Number(b.dataset.choice)); });
      });
      el("gfc-dunno").addEventListener("click", function () { answerPick(item, -1); });
      el("gfc-next").addEventListener("click", advance);
    } else {
      el("gfc-flip").addEventListener("click", function () { flip(item); });
      content.querySelectorAll("[data-grade]").forEach(function (b) {
        b.addEventListener("click", function () { grade(item, b.dataset.grade === "1"); });
      });
    }
    content.scrollIntoView({ behavior: "instant", block: "start" });
  }
  function flip(item) {
    var back = el("gfc-backside");
    back.hidden = false;
    back.innerHTML = '<div class="gfc-answer">' + esc(item.card.back) + '</div><p class="gfc-why">💡 ' + esc(item.card.why) + '</p>';
    content.querySelector(".gfc-think").hidden = true;
    el("gfc-flip").hidden = true;
    el("gfc-grade").hidden = false;
  }
  function record(item, right) {
    var s = state, card = item.card, before = level(card.id);
    if (!item.retry && !(card.id in s.firstTry)) s.firstTry[card.id] = right;
    if (right && !item.retry) setLevel(card.id, before >= 1 ? 2 : 1);
    if (!right) {
      setLevel(card.id, 0);
      s.queue.splice(Math.min(s.pos + 1 + RETURN_GAP, s.queue.length), 0, { card: card, retry: true });
    }
  }
  function grade(item, right) {
    if (item.done) return;
    item.done = true;
    record(item, right);
    advance();
  }
  function answerPick(item, pick) {
    if (!state || item.done) return;
    item.done = true;
    var q = item.q, card = item.card, right = pick === q.correct;
    content.querySelectorAll("[data-choice]").forEach(function (b) {
      var i = Number(b.dataset.choice); b.disabled = true;
      b.classList.add(i === q.correct ? "correct" : i === pick ? "wrong" : "dimmed");
    });
    el("gfc-dunno").hidden = true;
    record(item, right);
    var fb = el("gfc-fb");
    fb.hidden = false;
    fb.className = "gfc-fb " + (right ? "ok" : "bad");
    fb.innerHTML = '<strong>' + (right ? PRAISE[Math.floor(Math.random() * PRAISE.length)] : pick < 0 ? "Here's the answer" : "Not quite") + '</strong>' +
      (right ? "" : '<div class="gfc-answer">' + esc(card.back) + '</div>') +
      '<p class="gfc-why">💡 ' + esc(card.why) + '</p>' + (right ? "" : '<small>This one comes back later in the round.</small>');
    var next = el("gfc-next"); next.hidden = false; next.focus({ preventScroll: true });
  }
  function advance() {
    if (!state) return;
    state.pos += 1;
    renderCard();
  }

  function renderRoundDone() {
    var s = state, cfg = s.cfg, c = counts(cfg.pool), ids = Object.keys(s.firstTry);
    var right = ids.filter(function (id) { return s.firstTry[id]; }).length;
    var finished = c.mastered === c.total;
    var byCard = {}; s.queue.forEach(function (q) { byCard[q.card.id] = q.card; });
    var html = '<section class="complete-panel fc-done"><span class="complete-icon">' + (finished ? "🎉" : "✓") + '</span>' +
      '<p class="eyebrow">' + esc(cfg.lec.short) + ' · ' + esc(cfg.label) + '</p>' +
      '<h3>' + (finished ? "All mastered!" : "Round " + s.number + " done") + '</h3>' +
      '<p>' + right + ' of ' + ids.length + ' right the first time</p>' + stats(c) +
      '<ul class="fc-round-list gfc-round-list">' + ids.map(function (id) {
        var card = byCard[id];
        return '<li class="' + (s.firstTry[id] ? "ok" : "bad") + '"><b>' + (s.firstTry[id] ? "✓" : "✗") + '</b><strong>' + esc(card.front) + '</strong><span>' + esc(card.back) +
          (s.firstTry[id] ? "" : '<br><i>💡 ' + esc(card.why) + '</i>') + '</span></li>';
      }).join("") + '</ul>';
    var nextSet = cfg.set ? cfg.lec.sets[cfg.lec.sets.indexOf(cfg.set) + 1] : null;
    html += '<div class="session-actions">' +
      (finished ? (nextSet ? '<button class="primary-action" id="gfc-go" type="button">Next set: ' + esc(nextSet.title) + ' →</button>' : "")
        : '<button class="primary-action" id="gfc-go" type="button">Keep going: round ' + (s.number + 1) + ' →</button>') +
      '<button class="secondary-action" id="gfc-over" type="button">' + (cfg.set ? "Set overview" : esc(cfg.lec.short) + " sets") + '</button></div></section>';
    content.innerHTML = html;
    var go = el("gfc-go");
    if (go) go.addEventListener("click", function () {
      if (finished) renderSet(cfg.lec, nextSet);
      else {
        // "My misses" refreshes its pool so cards fixed this round drop out.
        if (cfg.kindKey === "miss") cfg.pool = cardsOf(cfg.lec).filter(function (x) { return level(x.id) === 0; });
        startRound(cfg, s.number + 1);
      }
    });
    el("gfc-over").addEventListener("click", backToOverview);
    content.scrollIntoView({ behavior: "instant", block: "start" });
  }

  // ---- entry points -------------------------------------------------------------------------------------
  function openHome() { show(); renderHome(); }
  function openLecture(id) { var l = byId(id); show(); if (l) renderLecture(l); else renderHome(); }
  window.GUFlashcards = { open: openHome, openLecture: openLecture };
  if (launch) launch.addEventListener("click", openHome);
  var back = document.getElementById("gu-flash-back");
  if (back) back.addEventListener("click", close);

  // A "Flashcards" card at the top of each covered lecture's Learn/Test/Apply page.
  window.PasemLectureIntros = window.PasemLectureIntros || {};
  // `also` lists more lecture ids that share one flashcard deck (Urology Disorders covers four syllabus lectures).
  data.lectures.forEach(function (l) {
    [l.lecture].concat(l.also || []).forEach(function (lecId) { if (lecId) intro(l, lecId); });
  });
  function intro(l, lecId) {
    if (window.PasemLectureIntros[lecId]) return;
    window.PasemLectureIntros[lecId] = function (slot) {
      if (!slot) return;
      var c = counts(cardsOf(l));
      slot.innerHTML = '<button type="button" class="gfc-intro" id="gfc-intro-' + esc(l.id) + '"><span class="gfc-intro-k">Flashcards</span>' +
        '<strong>' + c.total + ' short cards, one set per objective</strong><small>One question, one short answer, one memory hook. ' +
        (c.mastered ? c.mastered + ' mastered so far.' : 'Flip or pick from 4; misses come back.') + '</small>' + bar(c) + '</button>';
      slot.querySelector("button").addEventListener("click", function () { openLecture(l.id); });
    };
  }
}());
