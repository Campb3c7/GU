/* Coverage map: GU Procedures (Gardner). Objectives verbatim; sub-objectives = exam-testable points.
   Only append sub-objectives (ids are progress keys). */
(function () {
  "use strict";
  var O = QuestionsHub.O, U = QuestionsHub.U;
  QuestionsHub.lecture({
    id: "gu-procedures", title: "GU Procedures", short: "Procedures", by: "Gardner",
    decks: { "": "gu-procedures" },
    objectives: [
      O(1, "Write appropriate urinary catheter orders", [
        U(1, "Indwelling catheters are for drainage or measuring output, are often overused, and need a daily review of need", "2, 14"),
        U(2, "Alternatives: external (condom) catheter or peri-wick, suprapubic catheter, intermittent straight catheterization", "2-3"),
        U(3, "Urine output orders: hourly to every shift, never every 24 h; must fit the nurse-to-patient ratio; hourly output needs a catheter", "5-6"),
        U(4, "Catheter size and features: smaller isn't always better; balloon-to-tip distance; measuring bag", "4"),
        U(5, "Remove the catheter as soon as it is no longer needed", "14"),
        U(6, "Difficult placement options: coudé tip, cystoscopy over a guidewire, suprapubic catheter", "15")
      ]),
      O(2, "Discuss the risks of bladder catheters.", [
        U(1, "Infection is the most common complication", "12"),
        U(2, "Other complications: balloon malfunction, balloon inflated in the urethra, obstruction, bleeding, false passage", "12"),
        U(3, "Urethral injury (trauma or iatrogenic): consult urology, suprapubic catheter or cystoscopic placement", "13")
      ]),
      O(3, "Describe the indications and contraindications for the genitourinary procedures discussed", [
        U(1, "Indwelling catheter for monitoring: hourly output in critical illness, during long or high-fluid or laparoscopic surgery", "5"),
        U(2, "Indwelling catheter for retention: GU and nearby surgery, retention with or without outlet obstruction, clot hematuria (irrigating catheter), neurogenic bladder", "7"),
        U(3, "Indwelling catheter for hygiene and comfort: immobilized patients, sacral/perineal wounds with incontinence, end of life, incontinence after other therapies fail", "8"),
        U(4, "Indwelling catheter for therapy: intravesical chemo for bladder cancer, irrigation after surgery", "9"),
        U(5, "Continuous bladder irrigation: 3-way catheter with saline to flush clots in frank hematuria; urine output can't be measured reliably", "10"),
        U(6, "Only absolute contraindication to a urethral catheter: urethral injury (pelvic trauma; blood at the meatus or gross hematuria are clues)", "11"),
        U(7, "Relative contraindications: urethral stricture, recent urethral or bladder surgery, artificial sphincter", "11"),
        U(8, "Suprapubic catheter: placed surgically or percutaneously (Seldinger, ultrasound confirms a full bladder and no bowel); avoids urethral trauma and stricture, allows voiding trials and sex", "16-18"),
        U(9, "Cystoscopy: views urethra and bladder (hematuria workup); flexible with lidocaine gel in lithotomy vs rigid under general anesthesia; can remove clots/stones, biopsy, dilate strictures", "19-21"),
        U(10, "Ureteral stent: drains past partial obstruction (stone, tumor, fibrosis, clot); placed by cystoscopy or fluoroscopy; exchanged every 3 months if long term", "22-23"),
        U(11, "Percutaneous nephrostomy: decompresses an obstructed kidney (hydronephrosis) through the back with image guidance and Seldinger technique", "24-26"),
        U(12, "Nephrostomy risks: bleeding (most significant), bacteremia/urosepsis (give peri-procedure antibiotics)", "27"),
        U(13, "Ileal conduit: urinary diversion after radical cystectomy; ureters into an isolated ileal segment brought out as a stoma; urine always colonized", "31-33"),
        U(14, "Renal biopsy indications: proteinuria 1-2 g/day without DM/HTN, new idiopathic nephrotic syndrome, acute nephritic syndrome, unexplained AKI", "39"),
        U(15, "Renal biopsy contraindications: bleeding diathesis, uncontrolled HTN, multiple bilateral cysts, tumor, horseshoe kidney, infection, solitary kidney, small hyperechoic kidneys", "40"),
        U(16, "Renal biopsy technique and risk: ultrasound-guided core, bedrest 6-8 h; bleeding is the major complication", "37-38")
      ]),
      O(4, "Correlate the assessment of anatomy and function of the GU system with the examinations discussed.", [
        U(1, "VCUG: contrast in the bladder under fluoroscopy, then void; diagnoses vesicoureteral reflux, diverticula, masses, strictures, incomplete emptying (anatomy = function)", "28-30, 44"),
        U(2, "Renal Lasix scan (nuclear renogram): perfusion, filtration and drainage of each kidney, reported as split function; poor washout after Lasix = obstruction (function > anatomy)", "34-36, 44"),
        U(3, "Renal biopsy shows disease activity and chronicity and guides prognosis and therapy (SLE, amyloid, myeloma)", "41"),
        U(4, "Function tests: BUN/creatinine, urinalysis, urine output", "42"),
        U(5, "Anatomy tests: cystoscopy, renal biopsy; CT with IV contrast is anatomy more than function", "43-44")
      ])
    ]
  });
})();
