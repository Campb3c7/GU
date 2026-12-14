/* Exam review 2 (Anna, 2026-12-14, four days before the GU exam): exam-style questions for every lecture, built from the
   learning objectives with each professor's application session (Menti, practice quiz, example questions) setting the
   emphasis. Separate from Exam review (review.js), Question rounds, Patient cases and the Questions hub: all new questions.
   Engine: patient-cases.js (createExamPrep, ids "gu-xr2", with the endless mode). Application notes: project files
   gu/applications/.
     ExamReview2.lecture("<coverage lecture id>", [Q...])     lecture ids are the syllabus ids of data/coverage-*.js.
     Q("o<n>-<m>", kind, prompt, answer, [3 wrong], why)
       sub: one sub-objective of that lecture's coverage map; its LO becomes the topic and its first slide the "See slide N".
       kind: "Case" | "Next step" | "Work-up" | "Treatment" | "Mechanism" | "Fact" | "Classify" | "Complication" | "Math"
       why: 2-3 sentences: why the answer is right, and why the tempting wrong choice is wrong.
   Only what the LOs make testable (no doses or statistics unless an LO asks); drugs by generic AND brand; all four choices
   similar in length. Question ids "<lecture>|<index>" are progress keys: only APPEND to a lecture's list.
   Run node scripts/validate-exam-review2.cjs after editing. */
(function () {
  "use strict";
  var reg = window.GU_EXAM_REVIEW2 = window.GU_EXAM_REVIEW2 || { raw: [] };
  var GROUP = {
    "gu-anatomy-physiology": "Foundations", "gu-history-physical": "Foundations", "gu-procedures": "Foundations",
    "mens-health-pharm": "Men's health & urology", "gu-malignancy": "Men's health & urology", "urinary-tract": "Men's health & urology",
    "incontinence": "Men's health & urology", "neurogenic-bladder": "Men's health & urology", "bph": "Men's health & urology",
    "chronic-urinary-retention": "Men's health & urology", "gu-emergencies": "Men's health & urology", "kidney-stones": "Men's health & urology",
    "aki": "Kidney injury & disease", "ckd": "Kidney injury & disease", "glomerular-disorders": "Kidney injury & disease",
    "acid-base": "Acid-base & electrolytes", "sodium-disorders": "Acid-base & electrolytes", "electrolytes": "Acid-base & electrolytes"
  };
  function firstSlide(ref, decks) {
    // "4-6, 9" → main deck slide 4; "II 12-14; I 3" → deck II slide 12.
    var m = String(ref || "").match(/^\s*([IVX]+)?\s*(\d+)/);
    if (!m) return null;
    var lec = decks ? decks[m[1] || ""] : null;
    return lec ? { n: +m[2], lec: lec } : null;
  }
  window.ExamReview2 = {
    GROUP: GROUP,
    Q: function (sub, kind, prompt, answer, wrong, why) { return { sub: sub, kind: kind, prompt: prompt, answer: answer, wrong: wrong, why: why }; },
    lecture: function (id, qs) { reg.raw.push({ id: id, qs: qs }); },
    // Resolve against the coverage maps (window.GU_QUESTIONS) into the createExamPrep shape.
    build: function () {
      var cov = (window.GU_QUESTIONS || { lectures: [] }).lectures, out = [];
      reg.raw.forEach(function (r) {
        var c = cov.filter(function (l) { return l.id === r.id; })[0];
        if (!c) return;
        var subs = {}, used = {};
        c.objectives.forEach(function (o) { o.subs.forEach(function (u) { subs["o" + o.n + "-" + u.n] = { o: o, u: u }; }); });
        var qs = r.qs.map(function (q) {
          var s = subs[q.sub], k = s ? "o" + s.o.n : "other", sl = s ? firstSlide(s.u.slides, c.decks) : null;
          if (s) used[k] = s.o;
          return { concept: k, kind: q.kind, n: sl ? sl.n : 0, slideLec: sl ? sl.lec : "", prompt: q.prompt, answer: q.answer, wrong: q.wrong, why: q.why, sub: q.sub };
        });
        var concepts = {};
        Object.keys(used).sort(function (a, b) { return +a.slice(1) - +b.slice(1); }).forEach(function (k) {
          var t = used[k].text; concepts[k] = "LO " + used[k].n + ": " + (t.length > 90 ? t.slice(0, 87).replace(/\s+\S*$/, "") + "…" : t);
        });
        if (qs.some(function (q) { return q.concept === "other"; })) concepts.other = "Other";
        out.push({ id: r.id, title: c.title, short: c.short, group: GROUP[r.id] || "Foundations", concepts: concepts, qs: qs });
      });
      return { course: "gu-nephrology", lectures: out };
    }
  };
})();
