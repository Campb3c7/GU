/* Coverage map: BPH (Palmer, "Urologic conditions with Pharm", slides 62-118). Objectives verbatim;
   sub-objectives = exam-testable points. No doses or statistics; IPSS cutoffs are diagnostic. Only append sub-objectives. */
(function () {
  "use strict";
  var O = QuestionsHub.O, U = QuestionsHub.U;
  QuestionsHub.lecture({
    id: "bph", title: "Benign Prostatic Hyperplasia (BPH)", short: "BPH", by: "Palmer",
    decks: { "": "urology-disorders" },
    objectives: [
      O(1, "Describe the pathophysiology and recall the essential factors for the development of BPH.", [
        U(1, "Prostate functions and the three tissues (epithelium, stroma, capsule) with their drug targets", "63-64"),
        U(2, "BPH grows in the transitional zone; nodules are mostly stroma (stroma to epithelium about 5:1)", "64, 69-70"),
        U(3, "Age and Leydig cells are essential; 5-alpha reductase type II makes DHT, which drives growth", "71-72")
      ]),
      O(2, "Recall the risk factors that increase and decrease the risk of developing BPH.", [
        U(1, "Nonmodifiable: age, race, family history of bladder cancer, prostatitis", "65-66"),
        U(2, "Modifiable: obesity and metabolic syndrome, caffeine, alcohol, beta-blockers, heavy smoking raise risk; exercise lowers it", "67"),
        U(3, "Heart failure, hypertension, neurologic disease and diabetes worsen LUTS", "68")
      ]),
      O(3, "Recognize the clinical manifestations and physical exam findings of BPH, and formulate a workup (labs/imaging), diagnosis, and treatment plan when given a clinical vignette.", [
        U(1, "Size doesn't match symptoms; storage versus voiding LUTS", "73-74"),
        U(2, "IPSS: 0-7 mild, 8-19 moderate, 20-35 severe", "75"),
        U(3, "Complications and atypical features (hematuria) of BPH", "76"),
        U(4, "History clues: drugs that raise outflow resistance, stricture history, voiding diary", "77"),
        U(5, "DRE: smooth rubbery symmetric (BPH), nodule (cancer), tender (prostatitis), grades and median sulcus; biopsy not needed", "78-82"),
        U(6, "Labs: UA, culture if infected, PSA after shared decision and before a 5-ARI, creatinine then renal ultrasound", "83-85"),
        U(7, "PVR and uroflowmetry initially; cytology, cystoscopy and ultrasound when indicated", "86-87"),
        U(8, "Rapid PSA rise with abnormal DRE needs urology", "88"),
        U(9, "Differential: stricture, bladder neck contracture, prostate cancer, UTI/prostatitis, neurogenic bladder, bladder stones, bladder cancer", "89")
      ]),
      O(4, "Discriminate the differences between when to treat a BPH case and refer the case to urology.", [
        U(1, "Re-evaluate after starting a drug; follow at least a year after a procedure", "110"),
        U(2, "Refer: age under 45, IPSS over 20, abnormal DRE or PSA, hematuria, upper or lower tract injury, neuropathy", "111")
      ]),
      O(5, "Choose the proper medication (both single and combination therapy) for BPH management.", [
        U(1, "Lifestyle first; drugs that worsen LUTS (alpha agonists, anticholinergics, phenothiazines, cholinesterase inhibitors)", "90-91"),
        U(2, "Who needs drug therapy", "93"),
        U(3, "Tadalafil (Cialis) is FDA approved for BPH, good with ED", "107"),
        U(4, "Anticholinergics only with a low PVR, usually added to an alpha-blocker", "108"),
        U(5, "Combinations: alpha + 5-ARI (severe), tadalafil + 5-ARI (BPH + ED), alpha + anticholinergic (storage, low PVR)", "109")
      ]),
      O(6, "Recognize the method of action, pertinent facts, adverse effects, and contraindications for alpha-1 blockers and 5-alpha reductase inhibitors", [
        U(1, "Alpha-1 blockers: mechanism, names and brands, most prescribed", "92, 94-95"),
        U(2, "Generations: 1st not used (alpha-2), 2nd first-dose syncope (bedtime titration), 3rd uroselective alpha-1A", "96-97"),
        U(3, "Alpha-blocker side effects: orthostasis, floppy iris, ejaculatory problems, PDE-5 interaction; prazosin not recommended", "98-99"),
        U(4, "5-ARIs: mechanism, best over 50-60 g, up to 6 months; finasteride type II, dutasteride I and II", "100-101"),
        U(5, "5-ARI outcomes and pearls: halves PSA, slows progression, continue indefinitely, Propecia", "102-103"),
        U(6, "5-ARI adverse effects: Category X, liver caution, high-grade cancer signal, sexual and mood effects", "104-106")
      ]),
      O(7, "Recall the gold standard surgical treatment for BPH and the risks/complications associated with the surgery.", [
        U(1, "TURP is the gold standard; bipolar avoids TURP syndrome", "113"),
        U(2, "TURP education: antibiotic prophylaxis, catheter, activity and sex restrictions", "114"),
        U(3, "TURP complications: retrograde ejaculation most common, TURP syndrome, stricture", "115")
      ]),
      O(8, "Recall the indications for surgical intervention of BPH and be able to distinguish between when to use minimally invasive vs. invasive surgical treatment.", [
        U(1, "Indications: failed 12-24 months of combination therapy, renal insufficiency, refractory retention, median lobe", "112"),
        U(2, "Ablation: TUMT and TUNA no longer recommended; TUIP preserves ejaculation; laser vaporization", "116"),
        U(3, "MIST: fewer sexual side effects, early retention; options listed", "117"),
        U(4, "Open prostatectomy for very large glands or added problems", "118")
      ])
    ]
  });
})();
