/* Exam review registry (Anna, 2026-12-12): the before-the-exam path, one lecture at a time.
   Step 1 = master every LO in order (deep question sets per LO, misses repeat until right).
   Then four separate sections: Treatment plans, Diagnostic work-ups, Low-hanging fruit, Patient scenarios
   (step by step: diagnose → work up → read results → treat → disposition).
   Engine: review.js. LO text comes from the coverage maps (data/coverage-<lecture>.js).
   All questions are written fresh for this section (Anna asked to start from scratch).

   AUTHORING (any number of files per lecture, data/review-<lecture id>-<part>.js; load order = question order):
     Review.lo("<lecture id>", <LO number>, [Q...])        questions for one LO, in teaching order
     Review.add("<lecture id>", "tx" | "wu" | "lhf", [Q...])  Treatment plans / Diagnostic work-ups / Low-hanging fruit
     Review.patient("<lecture id>", P(title, stem, [S...], lo?))   one step-by-step patient
     Q(prompt, answer, [3 wrong], why, lo?)   lo = LO number this tests (branch questions; shown as a chip)
     S(label, info, prompt, answer, [3 wrong], why)   info = new findings shown before the step ("" for none)
   Ids (progress keys, only APPEND within a list): "<lec>|lo<n>|<i>", "<lec>|tx|<i>", "<lec>|wu|<i>",
   "<lec>|lhf|<i>", patients "<lec>|pt|<i>" with steps "<lec>|pt|<i>|<s>".
   Rules: only what the LOs make testable; no doses or statistics unless the LO asks; brand + generic for drugs;
   whys are real explanations (why right, why the tempting wrong one is wrong). */
(function () {
  "use strict";
  var reg = window.GU_REVIEW = window.GU_REVIEW || { lectures: {}, order: [] };
  function lec(id) {
    if (!reg.lectures[id]) { reg.lectures[id] = { id: id, lo: {}, tx: [], wu: [], lhf: [], pts: [] }; reg.order.push(id); }
    return reg.lectures[id];
  }
  window.Review = {
    Q: function (prompt, answer, wrong, why, lo) { return { prompt: prompt, answer: answer, wrong: wrong, why: why, lo: lo || 0 }; },
    S: function (label, info, prompt, answer, wrong, why) { return { label: label, info: info, prompt: prompt, answer: answer, wrong: wrong, why: why }; },
    P: function (title, stem, steps, lo) { return { title: title, stem: stem, steps: steps, lo: lo || 0 }; },
    lo: function (id, n, list) { var L = lec(id); L.lo[n] = (L.lo[n] || []).concat(list); },
    add: function (id, sec, list) { var L = lec(id); L[sec] = L[sec].concat(list); },
    patient: function (id, p) { lec(id).pts.push(p); }
  };
  /* Build order Anna asked for (2026-12-12): the lectures she studied today first, then her study-plan order. */
  reg.priority = ["electrolytes", "glomerular-disorders", "kidney-stones", "gu-history-physical", "sodium-disorders", "acid-base",
    "aki", "ckd", "mens-health-pharm", "gu-malignancy", "gu-anatomy-physiology", "urinary-tract", "incontinence",
    "neurogenic-bladder", "bph", "chronic-urinary-retention", "gu-emergencies", "gu-procedures"];
})();
