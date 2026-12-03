/* Patient cases (Anna, 2026-12-03, ported from pasem2 Cardio 3 "Vignettes"): short, exam-length patient cases for every
   GU lecture, separate from Learn/Test/Apply, Slide by slide, Tiers and the Questions hub. Engine: patient-cases.js.
     Cases.lecture({ id, title, short, group, concepts, qs: [V...] })   id = the Slide by slide lecture id.
       group: "Foundations" | "Men's health & urology" | "Kidney injury & disease" | "Acid-base & electrolytes"
       concepts: { key: "Topic name (LO n)" }, every key used by at least one case.
     V(concept, kind, slide, prompt, answer, [3 wrong], why)
       kind: "Diagnosis" | "What's happening" | "Next step" | "Test to order" | "Pick the drug" | "Classify" | "Complication"
       slide: the deck slide behind the answer (0 = none, e.g. a standard-teaching point).
       prompt: a patient (age/sex or setting + findings) and one question, 70-420 characters, ending in "?".
       why: ONE short sentence. Only what the LOs make testable: no doses or statistics unless the LO asks (Electrolytes).
       Drugs by generic AND brand. Never patient-identifying information.
   Question ids "<lecture>|<index>" are progress keys: only append. Run node scripts/validate-cases.cjs after editing. */
(function () {
  "use strict";
  var reg = window.GU_CASES = window.GU_CASES || { course: "gu-nephrology", lectures: [] };
  window.Cases = {
    V: function (concept, kind, n, prompt, answer, wrong, why) { return { concept: concept, kind: kind, n: n, prompt: prompt, answer: answer, wrong: wrong, why: why }; },
    lecture: function (l) { reg.lectures.push(l); }
  };
})();
