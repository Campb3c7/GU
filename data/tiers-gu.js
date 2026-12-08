/* GU Tiers (Anna, 2026-12-03, ported from pasem2 Cardio 3): the whole course in three passes, most important first.
   Tier -> lecture -> chunks; each chunk = story pages (Learn) + key questions + extra practice (bank).
   Engine: tiers.js. Figures: gu-figures.js (window.GUFigure). Progress key: gu:tiers:gu-nephrology:progress.

   Every lecture-tier starts as a placeholder; a lecture file replaces its units.
   To fill a lecture in, add data/tiers-gu-<lecture id>.js (Slide by slide lecture ids) that sets
     units["<tier>|<lecture>"] = { chunks: [ { id, title, goal, pages: [{ title, fig, html }], remember, check: [Q], bank: [Q] } ] };
   Learn is a STORY: one idea per page, a picture on every page, patient stories welcome. About 3 check questions and 1 bank
   question per chunk. Progress ids: learned "<tier>|<lecture>|<chunk>", questions "<tier>|<lecture>|<chunk>|check|<i>" or
   "...|bank|<i>": never rename a chunk id, only append pages and questions. */
(function () {
  "use strict";

  var tiers = [
    { id: "t1", name: "Tier 1", title: "Foundations", tag: "Finish this first",
      blurb: "The must-know core every other fact hangs on. Do it for every lecture before moving on.",
      tools: [{ label: "See it as brain maps", launch: "gu-maps-launch" }] },
    { id: "t2", name: "Tier 2", title: "Standard details", tag: "Next",
      blurb: "Workups, drug choices, criteria and the usual exam questions built on Tier 1.",
      tools: [{ label: "Drill the hallmarks", launch: "gu-hallmarks-launch" }] },
    { id: "t3", name: "Tier 3", title: "The weeds", tag: "Last",
      blurb: "Cutoffs, exceptions and one-off slide facts. Worth points, but only after Tiers 1 and 2.",
      tools: [{ label: "Go slide by slide", launch: "gu-slides-launch" }] }
  ];
  var lectures = ["gu-anatomy-physiology", "gu-history-physical", "mens-health-pharm", "aki-part-1", "aki-part-2", "ckd-part-3", "ckd-part-4",
    "gu-malignancy", "gu-procedures", "acid-base", "glomerular-disorders", "urinary-tract", "urology-disorders", "gu-emergencies", "sodium-disorders", "kidney-stones", "electrolytes"];

  var titles = { "gu-anatomy-physiology": "GU Anatomy & Physiology", "gu-history-physical": "GU History & Physical", "mens-health-pharm": "Men's Health & Pharmacology",
    "aki-part-1": "AKI Part I: renal physiology", "aki-part-2": "AKI Part II", "ckd-part-3": "CKD Part III", "ckd-part-4": "CKD Part IV: complications",
    "gu-malignancy": "GU Malignancy", "gu-procedures": "GU Procedures", "acid-base": "Acid-Base", "glomerular-disorders": "Glomerular Disorders",
    "urinary-tract": "GU Infections", "urology-disorders": "Urology Disorders", "gu-emergencies": "GU Emergencies", "sodium-disorders": "Sodium Disorders", "kidney-stones": "Kidney Stones", "electrolytes": "Electrolytes (K, Mg, Cl, Phos)" };

  function placeholder() {
    return { placeholder: true, chunks: [{ id: "main", title: "Coming soon", goal: "", pages: [{ title: "Coming soon", html: "<p>This part hasn't been written yet.</p>" }], remember: [], check: [], bank: [] }] };
  }
  var units = {};
  tiers.forEach(function (t) { lectures.forEach(function (l) { units[t.id + "|" + l] = placeholder(); }); });

  window.GU_TIERS = { course: "gu-nephrology", tiers: tiers, lectures: lectures, titles: titles, units: units };
})();
