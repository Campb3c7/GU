/* Study plan (Anna, 2026-12-06): the GU block day by day, Mon 12/7 to the exam Fri 12/18, in timed blocks.
   Data: data/study-plan.js (window.GU_STUDY_PLAN). Header button #nav-plan opens #plan-view; while the plan runs
   the site opens on it. A "Today" card sits at the top of the course page (#plan-today).
   Each study block has a checkbox (progress "gu:plan:progress": done[block id] = true). Unchecked blocks from
   earlier days are listed under Catch up. Links open the matching site tool. */
(function () {
  "use strict";
  var P = window.GU_STUDY_PLAN;
  var view = document.getElementById("plan-view");
  var content = document.getElementById("plan-content");
  var nav = document.getElementById("nav-plan");
  var todayCard = document.getElementById("plan-today");
  if (!P || !view || !content || !nav) return;

  var KEY = "gu:plan:progress";
  var COURSE = "gu-nephrology";
  var COUNTED = { new: 1, hard: 1, review: 1, prep: 1, admin: 1 };
  var KIND = { new: "New lecture", hard: "Hard topic", review: "Review", prep: "Application prep", admin: "Assignment", catch: "Catch-up (optional)", rest: "", meal: "", off: "" };
  var DOW = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var openDays = null;

  function esc(v) { return String(v == null ? "" : v).replace(/[&<>'"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[c]; }); }
  function load() { try { var v = JSON.parse(localStorage.getItem(KEY) || "{}"); v.done = v.done || {}; return v; } catch (e) { return { done: {} }; } }
  function save(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  function parse(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function iso(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function mins(t) { var p = t.split(":"); return +p[0] * 60 + +p[1]; }
  function clock(t, withAmPm) {
    var m = mins(t), h = Math.floor(m / 60), mm = m % 60, ap = h >= 12 ? "PM" : "AM", h12 = h % 12 || 12;
    return h12 + ":" + String(mm).padStart(2, "0") + (withAmPm ? " " + ap : "");
  }
  function span(b) { return clock(b.s) + "–" + clock(b.e, true); }
  function dayName(date) { var d = parse(date); return DOW[d.getDay()] + ", " + MON[d.getMonth()] + " " + d.getDate(); }
  function shortName(date) { var d = parse(date); return DOW[d.getDay()].slice(0, 3) + " " + d.getDate(); }
  function nowInfo() { var n = new Date(); return { date: iso(n), m: n.getHours() * 60 + n.getMinutes() }; }
  function counted(b) { return !!COUNTED[b.kind]; }
  function dayStats(day, p) { var all = day.blocks.filter(counted); return { all: all.length, done: all.filter(function (b) { return p.done[b.id]; }).length }; }
  function inPlan(date) { return date >= P.days[0].date && date <= P.days[P.days.length - 1].date; }
  function focusDay(today) {
    if (today < P.days[0].date) return P.days[0].date;
    if (today > P.days[P.days.length - 1].date) return P.days[P.days.length - 1].date;
    var d = P.days.filter(function (x) { return x.date >= today; })[0];
    return d ? d.date : P.days[0].date;
  }
  function daysToExam() {
    var exam = new Date(P.exam), now = new Date();
    var a = new Date(now.getFullYear(), now.getMonth(), now.getDate()), b = new Date(exam.getFullYear(), exam.getMonth(), exam.getDate());
    return Math.round((b - a) / 86400000);
  }
  // The block to do now (today): the one running, else the next one, else the first unchecked one.
  function currentBlock(day, p, m) {
    var bl = day.blocks.filter(function (b) { return counted(b) || b.kind === "catch"; });
    var running = bl.filter(function (b) { return mins(b.s) <= m && m < mins(b.e); })[0];
    if (running && !p.done[running.id]) return { b: running, label: "Now" };
    var next = bl.filter(function (b) { return mins(b.s) >= m && !p.done[b.id]; })[0];
    if (next) return { b: next, label: "Next" };
    var open = bl.filter(function (b) { return counted(b) && !p.done[b.id]; })[0];
    return open ? { b: open, label: "Still open" } : null;
  }

  function linksHtml(b) {
    if (!b.links.length) return "";
    return '<div class="pl-links">' + b.links.map(function (l) {
      return '<button type="button" class="pl-link" data-go="' + esc(l[0]) + '" data-id="' + esc(l[1]) + '">' + esc(l[2]) + ' ›</button>';
    }).join("") + '</div>';
  }
  function blockHtml(b, p, opts) {
    opts = opts || {};
    var check = counted(b) || b.kind === "catch";
    if (!check) {
      return '<div class="pl-block pl-k-' + esc(b.kind) + '"><span class="pl-time">' + esc(span(b)) + '</span>' +
        '<div class="pl-body"><strong>' + esc(b.title) + '</strong>' + (b.steps.length ? '<small>' + esc(b.steps.join(" ")) + '</small>' : "") + '</div></div>';
    }
    var done = !!p.done[b.id];
    return '<div class="pl-block pl-k-' + esc(b.kind) + (done ? " is-done" : "") + (opts.now ? " is-now" : "") + '" data-block="' + esc(b.id) + '">' +
      '<span class="pl-time">' + esc(opts.dayLabel ? opts.dayLabel + " · " : "") + esc(span(b)) + (opts.now ? '<i>' + esc(opts.now) + '</i>' : "") + '</span>' +
      '<div class="pl-body">' +
        '<label class="pl-check"><input type="checkbox" data-check="' + esc(b.id) + '"' + (done ? " checked" : "") + '><span class="pl-box"></span>' +
          '<span class="pl-title"><em>' + esc(KIND[b.kind]) + '</em><strong>' + esc(b.title) + '</strong></span></label>' +
        (b.steps.length && !opts.compact ? '<ul class="pl-steps">' + b.steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join("") + '</ul>' : "") +
        linksHtml(b) +
      '</div></div>';
  }
  function dayHtml(day, p, now, isOpen) {
    var st = dayStats(day, p), cur = day.date === now.date ? currentBlock(day, p, now.m) : null, html = "", prevEnd = null;
    day.blocks.forEach(function (b) {
      if (prevEnd != null && mins(b.s) - prevEnd >= 5) html += '<div class="pl-gap">' + (mins(b.s) - prevEnd) + ' min break</div>';
      html += blockHtml(b, p, { now: cur && cur.b === b ? cur.label : "" });
      prevEnd = mins(b.e);
    });
    var cls = day.date === now.date ? " is-today" : day.date < now.date ? " is-past" : "";
    var full = st.all && st.done === st.all;
    return '<details class="pl-day' + cls + (full ? " is-full" : "") + '" id="pl-day-' + esc(day.date) + '" data-day="' + esc(day.date) + '"' + (isOpen ? " open" : "") + '>' +
      '<summary><span class="pl-date"><b>' + esc(dayName(day.date)) + '</b>' + (day.date === now.date ? '<i>Today</i>' : "") + '</span>' +
      '<strong>' + esc(day.theme) + '</strong><small>' + esc(day.sub) + '</small>' +
      (st.all ? '<span class="pl-count">' + (full ? "✓ " : "") + st.done + '/' + st.all + '</span>' : "") + '</summary>' +
      '<p class="pl-classes">' + esc(day.classes) + '</p>' + html + '</details>';
  }

  function render() {
    var p = load(), now = nowInfo(), all = 0, done = 0;
    P.days.forEach(function (d) { var s = dayStats(d, p); all += s.all; done += s.done; });
    if (!openDays) { openDays = {}; openDays[focusDay(now.date)] = true; }
    var catchUp = [];
    P.days.forEach(function (d) {
      if (d.date >= now.date) return;
      d.blocks.forEach(function (b) { if (counted(b) && !p.done[b.id]) catchUp.push({ b: b, d: d }); });
    });
    var left = daysToExam();
    var countdown = left > 1 ? left + " days to the exam" : left === 1 ? "Exam tomorrow, 10 AM" : left === 0 ? "Exam today, 10 AM" : "Exam done";
    content.innerHTML =
      '<div class="pl-head"><div><p class="eyebrow">GU / Renal · Dec 7 – Dec 18</p><h2>Study plan</h2>' +
        '<p>Class 9 to 4, home by 4:30, study from 5. Hard topics first while you\'re fresh, easier ones after dinner, and most nights end by 10:45.</p></div>' +
        '<div class="pl-count-box"><strong>' + esc(countdown) + '</strong><span>' + done + ' of ' + all + ' blocks done</span>' +
        '<span class="pl-bar"><span style="width:' + (all ? Math.round(100 * done / all) : 0) + '%"></span></span></div></div>' +
      '<details class="pl-rules"' + (done ? "" : " open") + '><summary>How this works</summary><ul>' + P.rules.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join("") + '</ul></details>' +
      (catchUp.length ? '<details class="pl-catch"' + (catchUp.length <= 3 ? " open" : "") + '><summary><h3>Catch up <span>' + catchUp.length + '</span></h3><p>Unchecked from earlier days. Do them in a catch-up slot, or check them off if you already did them.</p></summary>' +
        catchUp.map(function (x) { return blockHtml(x.b, p, { dayLabel: shortName(x.d.date), compact: true }); }).join("") + '</details>' : "") +
      '<div class="pl-legend">' + ["new", "hard", "review", "prep", "admin", "catch"].map(function (k) { return '<span class="pl-key pl-k-' + k + '">' + esc(KIND[k].replace(" (optional)", "")) + '</span>'; }).join("") + '</div>' +
      '<nav class="pl-strip">' + P.days.map(function (d) {
        var s = dayStats(d, p);
        return '<button type="button" class="pl-chip' + (d.date === now.date ? " is-today" : "") + (s.all && s.done === s.all ? " is-full" : "") + '" data-jump="' + esc(d.date) + '">' + esc(shortName(d.date)) + '<small>' + (s.all ? s.done + "/" + s.all : "exam") + '</small></button>';
      }).join("") + '</nav>' +
      '<div class="pl-days">' + P.days.map(function (d) { return dayHtml(d, p, now, !!openDays[d.date]); }).join("") + '</div>';
    renderToday();
  }

  function renderToday() {
    if (!todayCard) return;
    var p = load(), now = nowInfo();
    if (now.date > P.days[P.days.length - 1].date) { todayCard.hidden = true; return; }
    var date = focusDay(now.date), day = P.days.filter(function (d) { return d.date === date; })[0], st = dayStats(day, p);
    var cur = date === now.date ? currentBlock(day, p, now.m) : null;
    todayCard.hidden = false;
    todayCard.innerHTML = '<button type="button" class="pl-today" id="plan-today-open">' +
      '<span class="pl-today-kicker">' + (date === now.date ? "Today's plan" : "Plan starts " + esc(dayName(date))) + ' · ' + st.done + '/' + st.all + ' done</span>' +
      '<strong>' + esc(day.theme) + '</strong>' +
      (cur ? '<small>' + esc(cur.label) + ': ' + esc(span(cur.b)) + ' · ' + esc(cur.b.title) + '</small>' : '<small>' + esc(day.sub) + '</small>') +
      '<span class="pl-today-go">Open study plan ›</span></button>';
    document.getElementById("plan-today-open").addEventListener("click", open);
  }

  function hidePlan() { view.hidden = true; nav.classList.remove("active"); }
  function launch(id, then) {
    window.PasemOpenCourse(COURSE);
    var btn = document.getElementById(id);
    if (btn) btn.click();
    if (then) { var t = document.querySelector(then); if (t) t.click(); }
  }
  function go(kind, id) {
    hidePlan();
    if (kind === "lec") window.PasemOpenLecture(COURSE, id);
    else if (kind === "slides") { window.PasemOpenCourse(COURSE); if (window.GUSlides) window.GUSlides.openLecture(id); }
    else if (kind === "flash") { if (window.GUFlashcards) window.GUFlashcards.openLecture(id); }
    else if (kind === "cases") launch("gu-cases-launch", '#gu-cases-content [data-lec="' + id + '"]');
    else if (kind === "tool") launch(id);
    else if (kind === "questions") { if (window.PasemOpenQuestions) window.PasemOpenQuestions(); }
  }

  content.addEventListener("change", function (e) {
    var box = e.target.closest("[data-check]");
    if (!box) return;
    var p = load();
    if (box.checked) p.done[box.dataset.check] = true; else delete p.done[box.dataset.check];
    save(p);
    var y = window.scrollY; render(); window.scrollTo(0, y);
  });
  content.addEventListener("toggle", function (e) {
    var d = e.target;
    if (d.classList && d.classList.contains("pl-day") && openDays) openDays[d.dataset.day] = d.open;
  }, true);
  content.addEventListener("click", function (e) {
    var link = e.target.closest("[data-go]");
    if (link) { go(link.dataset.go, link.dataset.id); return; }
    var jump = e.target.closest("[data-jump]");
    if (jump) {
      var d = document.getElementById("pl-day-" + jump.dataset.jump);
      if (d) { d.open = true; openDays[jump.dataset.jump] = true; d.scrollIntoView({ behavior: "smooth", block: "start" }); }
    }
  });

  function open() {
    if (window.PasemHideAll) window.PasemHideAll();
    document.querySelectorAll(".walkthrough-view").forEach(function (s) { s.hidden = true; });
    view.hidden = false;
    if (window.PasemSetNav) window.PasemSetNav("plan");
    nav.classList.add("active");
    openDays = null; render();
    var d = document.getElementById("pl-day-" + focusDay(nowInfo().date));
    if (d && nowInfo().date > P.days[0].date) d.scrollIntoView({ block: "start" }); else window.scrollTo(0, 0);
  }
  nav.addEventListener("click", open);
  ["nav-lectures", "nav-schedule", "nav-questions"].forEach(function (id) {
    var b = document.getElementById(id); if (b) b.addEventListener("click", hidePlan);
  });
  window.GUStudyPlan = { open: open };

  renderToday();
  // While the plan runs, the site opens on it (the night before counts too).
  var t = nowInfo().date, before = iso(new Date(parse(P.days[0].date).getTime() - 86400000));
  if (inPlan(t) || t === before) open();
}());
