/*
  GU block study plan (Anna, 2026-12-06): Mon 12/7 to the exam Fri 12/18, timed blocks with breaks.
  Drawn by study-plan.js (Study plan header button; opens first while the plan runs).
  Block ids are progress keys (gu:plan:progress): never rename one; add new blocks with new ids.
  kind: rest | meal | off (no checkbox) · new (new lecture) · hard (Acid-Base, Glomerular, Electrolytes, Sodium)
        · review (older lectures) · prep (application session prep) · admin (assignments) · catch (optional catch-up)
  links: [kind, id or launch id, label]
    lec    = the lecture page (Learn / Test / Apply / Recall) by syllabus lecture id
    slides = Slide by slide, one lecture (slide-study id)
    flash  = Flashcards, one deck (aki, ckd, acid-base, electrolytes, urology-disorders)
    cases  = Patient cases, one lecture (slide-study id)
    tool   = a launch button on the course page (gu-hallmarks-launch, gu-maps-launch, ...)
*/
(function () {
  "use strict";
  function B(id, s, e, kind, title, steps, links) { return { id: id, s: s, e: e, kind: kind, title: title, steps: steps || [], links: links || [] }; }
  function lec(id, label) { return ["lec", id, label]; }
  function slides(id, label) { return ["slides", id, label || "Slide by slide"]; }
  function flash(id, label) { return ["flash", id, label || "Flashcards"]; }
  function cases(id, label) { return ["cases", id, label || "Patient cases"]; }
  var HALLMARKS = ["tool", "gu-hallmarks-launch", "Hallmarks"];
  var MAPS = ["tool", "gu-maps-launch", "Brain maps"];
  var ALLCASES = ["tool", "gu-cases-launch", "Patient cases (all)"];
  var MEDS = ["tool", "gu-meds-launch", "Medications"];
  var HOME = function (id) { return B(id, "16:30", "17:00", "rest", "Home: snack, change, reset", ["No studying yet. Thirty minutes to land."]); };
  var DINNER = function (id) { return B(id, "19:00", "19:45", "meal", "Dinner", ["Away from the desk. No flashcards at the table."]); };

  window.GU_STUDY_PLAN = {
    start: "2026-12-07",
    exam: "2026-12-18T10:00",
    rules: [
      "Start at 5:00. Stop when the day says stop, even if it doesn't feel finished.",
      "New lecture = 1) its LOs on your Quizlet, 2) review it on this site, 3) star what won't stick.",
      "Hard topics (Acid-Base, Glomerular, Electrolytes, Sodium) come back 2-3 times. The first pass is allowed to be messy.",
      "Hard stuff goes first while you're fresh; easier stuff after dinner.",
      "Skipped a block? Leave it unchecked. It shows up under Catch up, and Friday night and Sunday afternoon have room for it."
    ],
    days: [
      { date: "2026-12-07", theme: "Urology Disorders + GU Emergencies", sub: "New: both of today's lectures · Review: AKI, CKD",
        classes: "Class: Urology Disorders 9 AM, GU Emergencies 1 PM",
        blocks: [
          HOME("d1-home"),
          B("d1-uro-q", "17:00", "18:00", "new", "Urology Disorders: LOs on your Quizlet",
            ["Go in order: incontinence → neurogenic bladder → BPH → chronic retention.", "Star anything that won't stick."],
            [lec("incontinence", "Lecture page")]),
          B("d1-uro-r", "18:10", "19:00", "new", "Urology Disorders: review on the site",
            ["Flashcards → Urology Disorders → Mix the whole lecture, 2 rounds.", "Stuck on something? Find its slide in Slide by slide."],
            [flash("urology-disorders"), slides("urology-disorders")]),
          DINNER("d1-dinner"),
          B("d1-em-q", "19:45", "20:45", "new", "GU Emergencies: LOs on your Quizlet",
            ["All 11 LOs. The big one: torsion vs epididymitis vs orchitis.", "Star what won't stick."],
            [lec("gu-emergencies", "Lecture page")]),
          B("d1-em-r", "20:55", "21:45", "new", "GU Emergencies: review on the site",
            ["Brain maps → GU Emergencies → the whole-lecture map (Explore, then Cover up).", "Patient cases → GU Emergencies, about 15 cases."],
            [MAPS, cases("gu-emergencies")]),
          B("d1-rev", "21:55", "22:45", "review", "Cumulative: AKI + CKD questions",
            ["25 min AKI: Flashcards → AKI → Mix, one round.", "25 min CKD: Flashcards → CKD → Mix, one round."],
            [flash("aki", "AKI flashcards"), flash("ckd", "CKD flashcards")]),
          B("d1-off", "22:45", "23:30", "off", "Done. Phone down, bed by 11:30.")
        ] },

      { date: "2026-12-08", theme: "Acid-Base part 1 + Kidney Stones", sub: "Hard: Acid-Base first half · New: Kidney Stones · Review: GU Infections, Men's Health",
        classes: "Class: Sodium Disorders 9 AM and 1 PM, Kidney Stones 2:30 PM",
        blocks: [
          HOME("d2-home"),
          B("d2-ab1", "17:00", "18:00", "hard", "Acid-Base part 1: pH and reading the gas",
            ["Quizlet: LOs 1, 2 and 7.", "Slide by slide → Acid-Base → first two blocks (keeping pH neutral; the gas and the four disorders)."],
            [slides("acid-base"), lec("acid-base", "Lecture page")]),
          B("d2-ab2", "18:10", "19:00", "hard", "Acid-Base part 1: metabolic acidosis and the anion gap",
            ["Quizlet: LOs 3, 5 and 6.", "Slide by slide blocks 3-4 (anion gap; lactic acidosis, toxins and the gaps).", "Flashcards → Acid-Base → just those sets."],
            [slides("acid-base"), flash("acid-base")]),
          DINNER("d2-dinner"),
          B("d2-st-q", "19:45", "20:45", "new", "Kidney Stones: LOs on your Quizlet",
            ["You just had it today, so this should go fast.", "Know the size cutoffs for passing vs procedures."],
            [lec("kidney-stones", "Lecture page")]),
          B("d2-st-r", "20:55", "21:45", "new", "Kidney Stones: review on the site",
            ["Hallmarks → Kidney Stones (the stone types).", "Patient cases → Kidney Stones, about 15 cases."],
            [HALLMARKS, cases("kidney-stones")]),
          B("d2-rev", "21:55", "22:40", "review", "Cumulative: GU Infections + Men's Health",
            ["You reviewed both this weekend, so this is just a check.", "Patient cases → GU Infections, then → Men's Health. Read the why on every miss."],
            [cases("urinary-tract", "Cases: GU Infections"), cases("mens-health-pharm", "Cases: Men's Health")]),
          B("d2-off", "22:40", "23:30", "off", "Done. Bed by 11:30.")
        ] },

      { date: "2026-12-09", theme: "Glomerular part 1 + H&P", sub: "Hard: the nephritic side · New: GU H&P (easy) · Review: GU Malignancy, Urology Disorders",
        classes: "Class: Central Line Sim 9 AM, Electrolytes async 12 PM",
        blocks: [
          HOME("d3-home"),
          B("d3-gl1", "17:00", "18:00", "hard", "Glomerular part 1: nephritic vs nephrotic, acute GN, PSGN",
            ["Quizlet: LOs 1-4.", "Slide by slide → Glomerular → blocks 1-3 (ends with Mr Red, post-strep GN)."],
            [slides("glomerular-disorders"), lec("glomerular-disorders", "Lecture page")]),
          B("d3-gl2", "18:10", "19:00", "hard", "Glomerular part 1: IgA, HSP, anti-GBM, RPGN",
            ["Slide by slide blocks 4-7 (Mr Yellow, Mr Purple, Mr Green, RPGN).", "Hallmarks → Glomerular Disorders, the nephritic ones only."],
            [slides("glomerular-disorders"), HALLMARKS]),
          DINNER("d3-dinner"),
          B("d3-hp", "19:45", "20:45", "new", "GU H&P: LOs on Quizlet + quick review",
            ["Easy one. Quizlet LOs, then skim Slide by slide → GU H&P and do its questions."],
            [slides("gu-history-physical"), lec("gu-history-physical", "Lecture page")]),
          B("d3-rev", "20:55", "21:45", "review", "Cumulative: GU Malignancy + Urology Disorders",
            ["Patient cases → GU Malignancy, about 15 cases.", "Flashcards → Urology Disorders → My misses (from Monday)."],
            [cases("gu-malignancy", "Cases: Malignancy"), flash("urology-disorders", "Uro flashcards")]),
          B("d3-off", "21:45", "23:00", "off", "Done early. Rest is part of the plan.")
        ] },

      { date: "2026-12-10", theme: "Acid-Base part 2 + Sodium", sub: "Hard: Acid-Base second half, then Sodium · Prep: tomorrow's Acid-Base application",
        classes: "Class: Central Line Sim 9 AM, Electrolytes async 12 PM · Select Electrolyte Disorders due 11:59 PM",
        blocks: [
          HOME("d4-home"),
          B("d4-due", "17:00", "17:40", "admin", "Finish Select Electrolyte Disorders (due 11:59 PM)",
            ["Already done in class? Then take the 40 minutes as a break."]),
          B("d4-ab1", "17:50", "19:00", "hard", "Acid-Base part 2: non-gap acidosis, RTA, Winters, metabolic alkalosis",
            ["Quizlet: the rest of LOs 3-5 and 7.", "Slide by slide → Acid-Base → blocks 5-6.", "Flashcards → Acid-Base → those sets."],
            [slides("acid-base"), flash("acid-base")]),
          DINNER("d4-dinner"),
          B("d4-ab2", "19:45", "20:45", "hard", "Acid-Base part 2: respiratory disorders + reading any gas",
            ["Slide by slide blocks 7-9 (respiratory acidosis, respiratory alkalosis, step by step).", "Work the step-by-step on every gas in block 9 out loud."],
            [slides("acid-base")]),
          B("d4-na", "20:55", "21:45", "hard", "Sodium Disorders: LOs on your Quizlet",
            ["Quizlet: LOs 1-7 and 13 (water and volume basics, the three-step work-up, correction rates).", "Slide by slide → Sodium Disorders → first 3 blocks, or Flashcards → Sodium Disorders → first sets if you're fading.", "It sits next to acid-base on purpose: both are water and kidney handling."],
            [slides("sodium-disorders"), flash("sodium-disorders"), lec("sodium-disorders", "Lecture page")]),
          B("d4-prep", "21:55", "22:35", "prep", "Ready for tomorrow's Acid-Base application",
            ["Flashcards → Acid-Base → Look-alikes only.", "Patient cases → Acid-Base, about 15 cases."],
            [flash("acid-base"), cases("acid-base", "Cases: Acid-Base")]),
          B("d4-off", "22:35", "23:30", "off", "Done. Bed by 11:30: application at 9.")
        ] },

      { date: "2026-12-11", theme: "Anatomy & Phys + Procedures", sub: "New: two easy ones · Review: GU Emergencies, Men's Health (both on Monday's applications)",
        classes: "Class: Application, Acid Base 9 AM",
        blocks: [
          HOME("d5-home"),
          B("d5-anat", "17:00", "18:00", "new", "GU Anatomy & Phys: LOs on Quizlet + quick review",
            ["Quizlet LOs, then Questions → GU Anatomy & Physiology, one round of 20.", "Monday's application covers Anatomy."],
            [["questions", "", "Questions hub"], slides("gu-anatomy-physiology")]),
          B("d5-proc", "18:10", "19:00", "new", "GU Procedures: LOs on Quizlet + quick review",
            ["Easy one. Quizlet LOs, then Patient cases → GU Procedures."],
            [cases("gu-procedures", "Cases: Procedures"), slides("gu-procedures")]),
          DINNER("d5-dinner"),
          B("d5-rev", "19:45", "20:45", "review", "Cumulative: GU Emergencies + Men's Health",
            ["Patient cases → GU Emergencies, about 15 cases (Monday's misses come back in My misses).", "Patient cases → Men's Health, about 15 cases."],
            [cases("gu-emergencies", "Cases: Emergencies"), cases("mens-health-pharm", "Cases: Men's Health")]),
          B("d5-off", "20:45", "21:00", "off", "Done by 8:45. Friday night is yours."),
          B("d5-catch", "21:00", "22:00", "catch", "Catch-up (only if something this week is unchecked)",
            ["Nothing under Catch up? Skip this. You earned it."])
        ] },

      { date: "2026-12-12", theme: "Electrolytes part 1 + Glomerular part 2", sub: "Hard: potassium, then the nephrotic side · Easy review: Kidney Stones, H&P",
        classes: "No class",
        blocks: [
          B("d6-am", "09:00", "09:30", "rest", "Breakfast, coffee, set up"),
          B("d6-ly1", "09:30", "10:30", "hard", "Electrolytes part 1: basics and potassium on Quizlet",
            ["Quizlet: LOs 1-11 (basics, hypokalemia, hyperkalemia)."],
            [lec("electrolytes", "Lecture page")]),
          B("d6-ly2", "10:40", "11:30", "hard", "Electrolytes part 1: potassium on the site",
            ["Slide by slide → Electrolytes → blocks 1-4.", "Flashcards → Electrolytes → the K sets. Know the three hyperkalemia pillars and the ECG."],
            [slides("electrolytes"), flash("electrolytes")]),
          B("d6-lunch", "11:30", "12:30", "meal", "Lunch + get outside for a bit"),
          B("d6-gl1", "12:30", "13:30", "hard", "Glomerular part 2: nephrotic syndrome, minimal change, FSGS, membranous",
            ["Quizlet: LOs 5-7.", "Slide by slide → Glomerular → blocks 8-9."],
            [slides("glomerular-disorders")]),
          B("d6-gl2", "13:40", "14:30", "hard", "Glomerular part 2: tubulointerstitial disease and PCKD",
            ["Quizlet: LOs 8-10.", "Slide by slide blocks 10-12.", "Brain maps → Glomerular Disorders, whole-lecture map."],
            [slides("glomerular-disorders"), MAPS]),
          B("d6-rev", "14:40", "15:30", "review", "Easy review: Kidney Stones + H&P",
            ["Patient cases → Kidney Stones, about 10 cases.", "Patient cases → GU H&P, about 15 cases."],
            [cases("kidney-stones", "Cases: Stones"), cases("gu-history-physical", "Cases: H&P")]),
          B("d6-off", "15:30", "23:00", "off", "Done at 3:30. The rest of Saturday is off. Really.")
        ] },

      { date: "2026-12-13", theme: "Electrolytes part 2 + Monday prep", sub: "Hard: Mg, Cl, Phos · Prep: Monday's applications · Acid-Base second pass · DDx Schema",
        classes: "No class",
        blocks: [
          B("d7-am", "09:00", "09:30", "rest", "Breakfast, coffee, set up"),
          B("d7-ly1", "09:30", "10:30", "hard", "Electrolytes part 2: Mg, Cl and Phos on Quizlet",
            ["Quizlet: LOs 12-41 (magnesium, chloride, phosphate)."],
            [lec("electrolytes", "Lecture page")]),
          B("d7-ly2", "10:40", "11:30", "hard", "Electrolytes part 2: on the site",
            ["Slide by slide → Electrolytes → blocks 5-12 (ends with the pop quiz).", "Learn → section 15, your class chart, filled in for K, Mg, Cl and Phos."],
            [slides("electrolytes"), flash("electrolytes")]),
          B("d7-lunch", "11:30", "12:30", "meal", "Lunch"),
          B("d7-prep", "12:30", "13:30", "prep", "Prep for Monday's applications",
            ["About 10 patient cases each: Anatomy, Men's Health, GU Emergencies, Electrolytes, GU Malignancy.", "Read the why on every miss, don't redo them yet."],
            [ALLCASES]),
          B("d7-ab", "13:40", "14:30", "hard", "Acid-Base second pass",
            ["Flashcards → Acid-Base → My misses.", "Slide by slide → Acid-Base → Final test (stop at 30 minutes, it saves your place)."],
            [flash("acid-base"), slides("acid-base")]),
          B("d7-ddx", "14:40", "15:40", "admin", "DDx Schema: get a first draft done (due Tue 11:59 PM)"),
          B("d7-catch", "15:50", "16:40", "catch", "Catch-up (only if something is unchecked)",
            ["Nothing under Catch up? You're done for the weekend."]),
          B("d7-off", "16:40", "23:00", "off", "Done. Early night before three applications.")
        ] },

      { date: "2026-12-14", theme: "Glomerular second pass + Tuesday prep", sub: "Hard: Glomerular again · Prep: Tuesday's applications · DDx Schema",
        classes: "Class: Applications: Anatomy & Men's Health 9 AM, GU Emergencies 10:30 AM, Electrolytes & Malignancy 1 PM (virtual)",
        blocks: [
          HOME("d8-home"),
          B("d8-gl", "17:00", "18:00", "hard", "Glomerular second pass",
            ["Hallmarks → Glomerular Disorders, quiz both ways.", "Slide by slide → Glomerular → Final test (stop at 30 minutes)."],
            [HALLMARKS, slides("glomerular-disorders")]),
          B("d8-akickd", "18:10", "19:00", "prep", "Tuesday prep: AKI + CKD",
            ["Flashcards → AKI → My misses, then CKD → My misses.", "Patient cases → AKI Part II, about 15 cases."],
            [flash("aki", "AKI flashcards"), flash("ckd", "CKD flashcards"), cases("aki-part-2", "Cases: AKI")]),
          DINNER("d8-dinner"),
          B("d8-uro", "19:45", "20:45", "prep", "Tuesday prep: Urology Disorders, GU Infections, Kidney Stones",
            ["Patient cases → Urology Disorders, GU Infections, Kidney Stones, about 10 cases each."],
            [cases("urology-disorders", "Cases: Uro"), cases("urinary-tract", "Cases: Infections"), cases("kidney-stones", "Cases: Stones")]),
          B("d8-ddx", "20:55", "21:45", "admin", "DDx Schema: finish the draft"),
          B("d8-off", "21:45", "23:00", "off", "Done. Four applications tomorrow.")
        ] },

      { date: "2026-12-15", theme: "Submit DDx + Electrolytes, Sodium, Acid-Base again", sub: "Hard: Electrolytes + Sodium second pass, Acid-Base third pass · Your misses",
        classes: "Class: Applications: AKI & CKD 9 AM, Urology 10:30 AM, Infection & Stones 12:30 PM, Glomerular 2 PM · DDx Schema due 11:59 PM",
        blocks: [
          HOME("d9-home"),
          B("d9-ddx", "17:00", "17:45", "admin", "DDx Schema: finish and submit (due 11:59 PM)"),
          B("d9-ly", "17:55", "19:00", "hard", "Electrolytes + Sodium second pass",
            ["Flashcards → Electrolytes → My misses.", "Slide by slide → Electrolytes → Final test (stop at 40 minutes).", "Last 10 minutes: Patient cases → Sodium Disorders, or your Sodium Quizlet stars."],
            [flash("electrolytes"), slides("electrolytes"), cases("sodium-disorders", "Cases: Sodium")]),
          DINNER("d9-dinner"),
          B("d9-ab", "19:45", "20:45", "hard", "Acid-Base third pass",
            ["Finish the Acid-Base Final test from Sunday.", "Then Patient cases → My misses."],
            [slides("acid-base"), cases("acid-base", "Cases: Acid-Base")]),
          B("d9-miss", "20:55", "21:45", "review", "Misses from everywhere",
            ["Patient cases → My misses.", "Flashcards → any deck → My misses."],
            [ALLCASES, ["tool", "gu-flash-launch", "Flashcards"]]),
          B("d9-off", "21:45", "23:00", "off", "Done. Classes are over.")
        ] },

      { date: "2026-12-16", theme: "Study day 1: the whole course, part 1", sub: "Foundations, Men's Health, Malignancy, AKI/CKD, Glomerular, Sodium · the 12/17 due items",
        classes: "GU/Renal Study Day",
        blocks: [
          B("d10-am", "08:30", "09:00", "rest", "Breakfast, coffee, set up"),
          B("d10-found", "09:00", "10:00", "review", "Anatomy, H&P, Procedures",
            ["Patient cases → each of the three, about 15 cases.", "Misses: read the slide it points to."],
            [cases("gu-anatomy-physiology", "Cases: Anatomy"), cases("gu-history-physical", "Cases: H&P"), cases("gu-procedures", "Cases: Procedures")]),
          B("d10-men", "10:10", "11:00", "review", "Men's Health + GU Malignancy",
            ["Hallmarks → Men's Health and GU Malignancy.", "Medications → brand ⇄ generic for the men's health drugs."],
            [HALLMARKS, ["tool", "gu-brands-launch", "Brand ⇄ Generic"]]),
          B("d10-kid", "11:10", "12:00", "review", "AKI + CKD",
            ["Slide by slide → AKI Part II → Final test.", "Flashcards → CKD → Mix."],
            [slides("aki-part-2", "AKI Part II"), flash("ckd")]),
          B("d10-lunch", "12:00", "13:00", "meal", "Lunch + walk"),
          B("d10-gl", "13:00", "14:00", "hard", "Glomerular + Sodium",
            ["Patient cases → Glomerular, about 15 cases.", "Sodium: Flashcards → Sodium Disorders → My misses, then its Final test (stop at 25 minutes)."],
            [cases("glomerular-disorders", "Cases: Glomerular"), flash("sodium-disorders", "Flashcards: Sodium"), slides("sodium-disorders", "Sodium slides + Final")]),
          B("d10-due", "14:10", "15:40", "admin", "Group Exam, Nephro Exam, Scholarship Cognitive 3 (due Thu 11:59 PM)",
            ["Get them done today so Thursday is only studying."]),
          B("d10-maps", "15:50", "16:40", "review", "Brain maps: cover up",
            ["Brain maps → AKI, CKD and Glomerular whole-lecture maps → Cover up."],
            [MAPS]),
          B("d10-off", "16:40", "23:00", "off", "Done. Real dinner, early night.")
        ] },

      { date: "2026-12-17", theme: "Study day 2: the whole course, part 2", sub: "Acid-Base, Electrolytes, Urology, Emergencies, Infections, Stones · mixed review",
        classes: "GU/Renal Study Day · Group Exam, Nephro Exam, Scholarship Cognitive 3 due 11:59 PM",
        blocks: [
          B("d11-am", "08:30", "09:00", "rest", "Breakfast, coffee, set up"),
          B("d11-ab", "09:00", "10:00", "hard", "Acid-Base: last pass",
            ["Patient cases → Acid-Base, about 15 cases.", "Read three gases step by step out loud."],
            [cases("acid-base", "Cases: Acid-Base"), flash("acid-base")]),
          B("d11-ly", "10:10", "11:00", "hard", "Electrolytes: last pass",
            ["Flashcards → Electrolytes → Look-alikes only.", "The doses the LOs ask for: oral/IV K, the hyperkalemia pillars, IV Mg, phosphate."],
            [flash("electrolytes"), MEDS]),
          B("d11-uro", "11:10", "12:00", "review", "Urology Disorders + GU Emergencies",
            ["Patient cases → My misses first, then about 10 cases each of Urology Disorders and GU Emergencies."],
            [cases("urology-disorders", "Cases: Uro"), cases("gu-emergencies", "Cases: Emergencies")]),
          B("d11-lunch", "12:00", "13:00", "meal", "Lunch + walk"),
          B("d11-inf", "13:00", "14:00", "review", "GU Infections + Kidney Stones",
            ["Medications → the UTI antibiotic \"which drug when\" guide.", "Patient cases → GU Infections and Kidney Stones."],
            [MEDS, cases("urinary-tract", "Cases: Infections"), cases("kidney-stones", "Cases: Stones")]),
          B("d11-mix", "14:10", "15:00", "review", "Everything mixed",
            ["Patient cases → Smart mix. Don't look anything up mid-round."],
            [ALLCASES]),
          B("d11-catch", "15:10", "16:00", "catch", "Catch-up: due items or misses",
            ["Anything due tonight still open? Do it now. Otherwise My misses."]),
          B("d11-off", "16:00", "22:00", "off", "Done. Light dinner, pack your bag, bed by 10. No new material tonight.")
        ] },

      { date: "2026-12-18", theme: "Exam day", sub: "GU/Renal Exam at 10:00 AM",
        classes: "GU/Renal Exam 10:00 AM",
        blocks: [
          B("d12-am", "07:30", "08:00", "rest", "Breakfast. Real food."),
          B("d12-warm", "08:00", "08:25", "review", "Warm-up only",
            ["Flashcards → Acid-Base or Electrolytes → Look-alikes only, one round. Nothing new."],
            [["tool", "gu-flash-launch", "Flashcards"]]),
          B("d12-exam", "10:00", "12:00", "off", "GU/Renal Exam. You did the work.")
        ] }
    ]
  };
}());
