/* Pathophysiology section (Anna, 2026-12-15): every lecture in class-schedule order, each with the
   list of diseases and conditions it talks about. Each name opens its own page, which shows the
   condition's pathophysiology once it is written (Pathophys.detail) and "coming soon" until then.
   Data: data/pathophys.js (registry + helpers) and data/pathophys-<lecture id>.js (one list per lecture).
   Opens from the header button #nav-pathophys and the launch box #gu-pathophys-launch. */
(function () {
  "use strict";
  var reg = window.GU_PATHOPHYS;
  var view = document.getElementById("pathophys-view");
  var content = document.getElementById("pathophys-content");
  var nav = document.getElementById("nav-pathophys");
  if (!reg || !view || !content) return;

  function esc(v) { return String(v == null ? "" : v).replace(/[&<>'"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[c]; }); }
  function el(id) { return document.getElementById(id); }
  function plural(n, one, many) { return n + " " + (n === 1 ? one : (many || one + "s")); }

  /* ---------- index ---------- */
  var titles = {}, order = [];
  (window.GU_LECTURE_LIST || []).forEach(function (l) { titles[l.id] = l.title; order.push(l.id); });
  // Class dates from the schedule, so lectures show in the order they were taught.
  var dates = {};
  ((window.GU_SCHEDULE && window.GU_SCHEDULE.days) || []).forEach(function (d) {
    (d.items || []).forEach(function (it) { (it.lectures || []).forEach(function (id) { if (!dates[id]) dates[id] = d.date; }); });
  });
  function rank(id) { return (dates[id] || "9999") + String(1000 + order.indexOf(id)); }
  var lectures = reg.lectures.slice().sort(function (a, b) { return rank(a.id) < rank(b.id) ? -1 : 1; });
  var byId = {}, bySame = {}, total = 0;
  lectures.forEach(function (L, li) {
    L.n = li + 1; L.title = titles[L.id] || L.id; L.items = [];
    L.groups.forEach(function (g) { g.items.forEach(function (it) { it.L = L; L.items.push(it); byId[it.id] = it; total += 1; }); });
    L.items.forEach(function (it, i) {
      it.i = i;
      var key = reg.alias[it.slug] || it.slug;
      (bySame[key] = bySame[key] || []).push(it);
    });
  });
  function alsoIn(it) {
    var key = reg.alias[it.slug] || it.slug;
    return (bySame[key] || []).filter(function (o) { return o.L !== it.L; });
  }
  function detailOf(it) { return reg.details[it.id] || null; }
  var written = 0;
  Object.keys(byId).forEach(function (id) { if (reg.details[id]) written += 1; });

  function dateLabel(iso) {
    if (!iso) return "";
    var d = new Date(iso + "T12:00:00");
    return d.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
  }

  /* ---------- state ---------- */
  var openLecs = {}, query = "", lastItem = null;

  /* ---------- home: every lecture, each with its list ---------- */
  function itemButton(it, showLecture) {
    var done = detailOf(it);
    return '<button type="button" class="pp-item' + (done ? " pp-done" : "") + '" data-pp-item="' + esc(it.id) + '">' +
      '<span class="pp-item-name">' + esc(it.name) + '</span>' +
      (showLecture ? '<span class="pp-item-lec">' + esc(it.L.title) + '</span>' : "") +
      (it.note ? '<span class="pp-item-note">' + esc(it.note) + '</span>' : "") +
      '</button>';
  }
  function lectureBlock(L) {
    var open = !!openLecs[L.id];
    return '<details class="pp-lecture" data-pp-lec="' + esc(L.id) + '"' + (open ? " open" : "") + '>' +
      '<summary><span class="pp-lec-num">' + (L.n < 10 ? "0" : "") + L.n + '</span>' +
      '<span class="pp-lec-copy"><strong>' + esc(L.title) + '</strong><small>' +
      esc([L.by, dateLabel(dates[L.id])].filter(Boolean).join(" · ")) + '</small></span>' +
      '<span class="pp-lec-count">' + plural(L.items.length, "disease") + (L.items.every(detailOf) ? " ✓" : "") + '</span></summary>' +
      '<div class="pp-lec-body">' +
      L.groups.map(function (g) {
        return '<div class="pp-group"><h4>' + esc(g.name) + ' <span>' + g.items.length + '</span></h4>' +
          '<div class="pp-items">' + g.items.map(function (it) { return itemButton(it, false); }).join("") + '</div></div>';
      }).join("") +
      (L.deck ? '<p class="pp-source">From: ' + esc(L.deck) + '.</p>' : "") +
      '</div></details>';
  }
  function searchResults() {
    var q = query.toLowerCase().trim();
    var hits = [];
    lectures.forEach(function (L) {
      L.items.forEach(function (it) {
        if ((it.name + " " + it.note + " " + it.group).toLowerCase().indexOf(q) >= 0) hits.push(it);
      });
    });
    if (!hits.length) return '<p class="pp-empty">Nothing matches "' + esc(query) + '".</p>';
    return '<p class="pp-hits">' + plural(hits.length, "match", "matches") + '</p><div class="pp-items pp-items-search">' +
      hits.map(function (it) { return itemButton(it, true); }).join("") + '</div>';
  }
  function renderHome(keepScroll) {
    var allOpen = lectures.every(function (L) { return openLecs[L.id]; });
    content.innerHTML =
      '<div class="pp-head"><p class="eyebrow">GU / Nephrology</p><h2>Pathophysiology</h2>' +
      '<p>The core GU diseases to know for the exam, each listed once under the lecture that teaches it, in class order. ' +
      'Causes, look-alikes and repeats are left out; subtypes and complications go inside each disease\'s page. ' +
      'Choose a disease, switch between the drawings, then test yourself.</p>' +
      '<div class="pp-stats"><span><strong>' + lectures.length + '</strong> lectures</span><span><strong>' + total +
      '</strong> diseases</span><span><strong>' + written + '</strong> illustrated</span></div></div>' +
      '<div class="pp-tools"><input type="search" id="pp-search" placeholder="Find a disease (e.g. torsion, SIADH)" value="' + esc(query) + '" autocomplete="off">' +
      '<button type="button" class="secondary-action" id="pp-toggle-all">' + (allOpen ? "Close all" : "Open all") + '</button></div>' +
      '<div id="pp-body">' + (query.trim() ? searchResults() : lectures.map(lectureBlock).join("")) + '</div>';
    var s = el("pp-search");
    s.addEventListener("input", function () {
      query = s.value;
      el("pp-body").innerHTML = query.trim() ? searchResults() : lectures.map(lectureBlock).join("");
    });
    el("pp-toggle-all").addEventListener("click", function () {
      var openAll = !lectures.every(function (L) { return openLecs[L.id]; });
      lectures.forEach(function (L) { openLecs[L.id] = openAll; });
      query = ""; renderHome(true);
    });
    if (!keepScroll) window.scrollTo(0, 0);
    if (lastItem) {
      var b = content.querySelector('[data-pp-item="' + lastItem.replace(/"/g, '\\"') + '"]');
      if (b) { b.scrollIntoView({ block: "center" }); b.classList.add("pp-last"); }
      lastItem = null;
    }
  }

  /* ---------- one condition ---------- */
  function renderItem(it) {
    var L = it.L, prev = L.items[it.i - 1], next = L.items[it.i + 1], d = detailOf(it), also = alsoIn(it);
    lastItem = it.id; openLecs[L.id] = true;
    content.innerHTML =
      '<nav class="pp-crumbs"><button type="button" data-pp-home>Pathophysiology</button><span>›</span>' +
      '<button type="button" data-pp-home="' + esc(L.id) + '">' + esc(L.title) + '</button></nav>' +
      '<article class="pp-page">' +
      '<p class="eyebrow">' + esc(L.title) + ' · ' + esc(it.group) + '</p>' +
      '<h2>' + esc(it.name) + '</h2>' +
      (it.note ? '<p class="pp-page-note">' + esc(it.note) + '</p>' : "") +
      (d ? '<div class="pp-detail learn-body">' + d.html + '</div>' :
        '<div class="pp-soon"><strong>Coming soon</strong><p>The pathophysiology for this disease hasn\'t been written yet. ' +
        'This page is its spot.</p></div>') +
      (also.length ? '<div class="pp-also"><span>Also in</span>' + also.map(function (o) {
        return '<button type="button" data-pp-item="' + esc(o.id) + '">' + esc(o.L.title) + '</button>';
      }).join("") + '</div>' : "") +
      '</article>' +
      '<div class="pp-nav">' +
      (prev ? '<button type="button" class="secondary-action" data-pp-item="' + esc(prev.id) + '">← ' + esc(prev.name) + '</button>' : '<span></span>') +
      (next ? '<button type="button" class="secondary-action" data-pp-item="' + esc(next.id) + '">' + esc(next.name) + ' →</button>' : '<span></span>') +
      '</div>';
    window.scrollTo(0, Math.max(0, view.offsetTop - 20));
  }

  content.addEventListener("click", function (event) {
    var button = event.target.closest("[data-frame]");
    if (!button) return;
    var story = button.closest("[data-story]");
    story.querySelectorAll("[data-frame]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b === button));
    });
    story.querySelector(".pa-panel").innerHTML = reg.details[story.dataset.story].panels[button.dataset.frame];
  });

  /* ---------- events (delegated) ---------- */
  content.addEventListener("click", function (e) {
    var t = e.target.closest("[data-pp-item],[data-pp-home]");
    if (!t) return;
    if (t.hasAttribute("data-pp-item")) { var it = byId[t.getAttribute("data-pp-item")]; if (it) renderItem(it); return; }
    var lec = t.getAttribute("data-pp-home");
    if (lec) { openLecs[lec] = true; }
    renderHome(!!lec && !!lastItem);
  });
  content.addEventListener("toggle", function (e) {
    var d = e.target;
    if (d && d.matches && d.matches("details[data-pp-lec]")) {
      openLecs[d.getAttribute("data-pp-lec")] = d.open;
      var btn = el("pp-toggle-all");
      if (btn) btn.textContent = lectures.every(function (L) { return openLecs[L.id]; }) ? "Close all" : "Open all";
    }
  }, true);

  /* ---------- open / close ---------- */
  function open(lectureId) {
    if (window.PasemHideAll) window.PasemHideAll();
    document.querySelectorAll(".walkthrough-view").forEach(function (s) { s.hidden = true; });
    view.hidden = false;
    if (window.PasemSetNav) window.PasemSetNav("pathophys");
    document.querySelectorAll(".top-nav .nav-btn").forEach(function (b) { b.classList.toggle("active", b === nav); });
    if (lectureId && byId) { openLecs[lectureId] = true; }
    lastItem = null;
    renderHome();
    if (lectureId) {
      var d = content.querySelector('[data-pp-lec="' + lectureId + '"]');
      if (d) d.scrollIntoView({ block: "start" });
    }
  }
  function close() { var b = el("nav-lectures"); if (b) b.click(); }
  if (nav) nav.addEventListener("click", function () { open(); });
  var launch = el("gu-pathophys-launch");
  if (launch) launch.addEventListener("click", function () { open(); });
  var back = el("pathophys-back");
  if (back) back.addEventListener("click", close);
  document.querySelectorAll(".top-nav .nav-btn").forEach(function (b) {
    if (b !== nav) b.addEventListener("click", function () { if (nav) nav.classList.remove("active"); view.hidden = true; });
  });
  var status = el("gu-pathophys-status");
  if (status) status.textContent = lectures.length + " lectures · " + total + " diseases" + (written ? " · " + written + " illustrated" : "");

  window.GUPathophys = { open: open, openItem: function (id) { open(); if (byId[id]) renderItem(byId[id]); } };
}());
