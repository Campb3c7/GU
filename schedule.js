/* Front-page class schedule: weeks of Mon-Fri day cards from window.GU_SCHEDULE.
   Today is highlighted, past days fade, and tapping a class opens its lecture. */
(function () {
  "use strict";
  var data = window.GU_SCHEDULE;
  var host = document.getElementById("schedule");
  if (!data || !host) return;
  var KIND = { lecture: "Lecture", async: "Asynch", exam: "Exam", sim: "Sim", app: "Application", due: "Due", virtual: "Virtual", study: "Study" };
  var DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  function esc(v) { return String(v == null ? "" : v).replace(/[&<>'"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[c]; }); }
  function parse(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function iso(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function addDays(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }
  function monday(d) { return addDays(d, -((d.getDay() + 6) % 7)); }

  var byDate = {};
  data.days.forEach(function (day) { byDate[day.date] = day; });
  var first = monday(parse(data.days[0].date));
  var last = parse(data.days[data.days.length - 1].date);
  var today = iso(new Date());

  function nextUp() {
    var now = new Date();
    for (var i = 0; i < data.days.length; i += 1) {
      var day = data.days[i];
      if (day.date < today) continue;
      for (var j = 0; j < day.items.length; j += 1) {
        var item = day.items[j];
        if (day.date > today) return { day: day, item: item };
        var m = item.time.match(/(\d+):(\d+)\s*(AM|PM)/);
        var h = (+m[1] % 12) + (m[3] === "PM" ? 12 : 0);
        if (h * 60 + +m[2] >= now.getHours() * 60 + now.getMinutes()) return { day: day, item: item };
      }
    }
    return null;
  }

  function itemHtml(item) {
    var lect = (item.lectures || [])[0];
    var tag = lect ? "button" : "div";
    return '<' + tag + (lect ? ' type="button" data-lecture="' + esc(lect) + '"' : "") + ' class="sch-item k-' + esc(item.kind) + '">' +
      '<span class="sch-time">' + esc(item.time) + '<b>' + esc(KIND[item.kind] || "") + '</b></span>' +
      '<strong>' + esc(item.title) + '</strong>' +
      (item.who || item.note ? '<small>' + esc([item.who, item.note].filter(Boolean).join(" · ")) + '</small>' : "") +
      '</' + tag + '>';
  }

  var weeks = "";
  var wk = 1;
  for (var start = first; start <= last; start = addDays(start, 7), wk += 1) {
    var cells = "";
    for (var i = 0; i < 5; i += 1) {
      var d = addDays(start, i), key = iso(d), day = byDate[key];
      if (d > last) break;
      var state = key === today ? " is-today" : key < today ? " is-past" : "";
      cells += '<div class="sch-day' + state + (day ? "" : " is-empty") + '"><div class="sch-date"><span>' + DOW[d.getDay()] + '</span><strong>' + d.getDate() + '</strong><em>' + MON[d.getMonth()] + '</em>' + (key === today ? '<i>Today</i>' : "") + '</div>' +
        (day ? day.items.map(itemHtml).join("") : '<p class="sch-none">No class</p>') + '</div>';
    }
    weeks += '<div class="sch-week"><p class="sch-week-label">Week ' + wk + ' · ' + MON[start.getMonth()] + ' ' + start.getDate() + '</p><div class="sch-grid">' + cells + '</div></div>';
  }

  var up = nextUp();
  var upHtml = up ? '<div class="sch-next"><span>Next up</span><strong>' + esc(up.item.title) + '</strong><small>' + DOW[parse(up.day.date).getDay()] + ' ' + MON[parse(up.day.date).getMonth()] + ' ' + parse(up.day.date).getDate() + ' · ' + esc(up.item.time) + (up.item.who ? ' · ' + esc(up.item.who) : "") + '</small></div>' : "";
  var legend = ["lecture", "async", "app", "sim", "study", "exam", "due"].map(function (k) { return '<span class="sch-key k-' + k + '">' + KIND[k] + '</span>'; }).join("");

  host.innerHTML = '<div class="section-heading"><div><p class="eyebrow">PHAS 529 · Nov 30 – Dec 15</p><h2>Class schedule</h2></div>' + upHtml + '</div><div class="sch-legend">' + legend + '</div>' + weeks +
    '<p class="sch-foot">Tap a class to open its lecture. Lectures are built in this order.</p>';
  host.addEventListener("click", function (event) {
    var btn = event.target.closest("[data-lecture]");
    if (btn && window.PasemOpenLecture) window.PasemOpenLecture(data.course, btn.dataset.lecture);
  });
}());
