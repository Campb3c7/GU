/* Coverage map: Kidney Stones (Raaf). No syllabus objectives: these 7 come from the deck outline (see objectives.md).
   Sub-objectives = exam-testable points; no doses or statistics, but size cutoffs for passage and procedures are tested.
   Only append sub-objectives (ids are progress keys). */
(function () {
  "use strict";
  var O = QuestionsHub.O, U = QuestionsHub.U;
  QuestionsHub.lecture({
    id: "kidney-stones", title: "Kidney Stones", short: "Stones", by: "Raaf",
    decks: { "": "kidney-stones" },
    objectives: [
      O(1, "Describe how kidney stones form and the four stone types (calcium, struvite, uric acid, cystine) with their causes and clues.", [
        U(1, "Stones form when urine is supersaturated (more solute such as Ca, oxalate, uric acid, or less water) and crystals precipitate and grow", "4-6"),
        U(2, "Risk is higher in men, obesity and diabetes; stones recur often, so prevention matters", "7"),
        U(3, "Calcium stones are most common (mostly calcium oxalate); high urine Ca from primary hyperparathyroidism, immobilization, absorptive or renal hypercalciuria", "9-10"),
        U(4, "Randall's plaque is the anchoring surface for calcium oxalate stones", "11"),
        U(5, "Low dietary calcium paradoxically increases calcium oxalate stones: gut calcium binds oxalate so it leaves in stool", "12-14"),
        U(6, "Struvite (Mg-ammonium-phosphate, infection stones): urea-splitting bacteria (Proteus, Providencia, Klebsiella, Staph) raise urine pH; women with recurrent UTIs", "15"),
        U(7, "Struvite clues: UTI, mild flank pain, hematuria, alkaline urine (>7), coffin-lid crystals; most common cause of staghorn calculi, which need surgery", "16-18"),
        U(8, "Uric acid stones: linked to gout, acidic urine, radiolucent (invisible on x-ray)", "19"),
        U(9, "Cystine stones: autosomal recessive cystinuria (PCT reabsorption defect), more common in children, hexagonal crystals", "20")
      ]),
      O(2, "Explain why stones cause pain, how obstruction affects kidney function, and what determines spontaneous passage.", [
        U(1, "Pain comes from ureteral obstruction and hydronephrosis stretching Gerota's fascia; isolated intrarenal stones don't hurt", "21-22"),
        U(2, "Unilateral obstruction usually doesn't raise creatinine (other kidney compensates); a rise suggests a solitary kidney or prior renal disease", "23"),
        U(3, "Passage depends on size, shape, location and degree of obstruction; size and location are the strongest predictors", "24, 28"),
        U(4, "Stones ≤4-5 mm usually pass; >10 mm, irregular or proximal stones are less likely to; most that pass do so within 4 weeks", "25, 28"),
        U(5, "Obstruction sites: UPJ, pelvic brim, and the UVJ (most common, narrowest)", "26-27")
      ]),
      O(3, "Recognize the clinical presentation of nephrolithiasis, its important mimics and differential diagnosis, and risk factors for a poor outcome.", [
        U(1, "Classic: crampy flank pain radiating to the groin, writhing and unable to get comfortable, nausea/vomiting, hematuria", "8, 30"),
        U(2, "Red flags: fever, chills, infected UA, or sepsis suggest an infected obstructed stone", "31"),
        U(3, "By location: proximal = flank/CVA pain; mid/distal = lower quadrant pain with urgency, frequency, dysuria; painless gross hematuria points to malignancy more than stone", "32"),
        U(4, "History: prior or family stones, low fluid intake, high animal protein, gout, primary hyperparathyroidism", "34"),
        U(5, "Exam: restless writhing patient with CVA tenderness, unlike the still, rigid acute abdomen", "35"),
        U(6, "Ruptured AAA is the classic mimic misdiagnosed as a stone: stones don't cause hypotension; get a CT", "36"),
        U(7, "Renal artery infarction mimics a stone (flank pain, hematuria) and can be missed on noncontrast CT", "37"),
        U(8, "Differential: vascular, renal (pyelo, RCC), ureter, bladder, GI (appendicitis, biliary), GYN (ectopic, torsion), GU (testicular torsion, epididymitis)", "38-39"),
        U(9, "Poor-outcome risks: DM, HTN, CKD, single/horseshoe/transplant kidney, bilateral obstruction, prior difficult stones, fever, hypotension, infection", "40")
      ]),
      O(4, "Describe the diagnostic workup: labs and the choice of imaging.", [
        U(1, "Labs: UA with culture (infection), CBC, BMP (kidney function), urine hCG in every woman of childbearing age (consider ectopic)", "42-43"),
        U(2, "Hematuria supports but can't confirm or exclude a stone; some stones have none", "43"),
        U(3, "Noncontrast CT abdomen/pelvis is the gold standard: size, location, hydronephrosis, fat stranding; but no renal function and weaker for other diagnoses", "44-47"),
        U(4, "Ultrasound for pregnancy, children, or no CT: shows hydronephrosis but misses small stones and is operator dependent", "48-49"),
        U(5, "KUB can't rule a stone in or out (uric acid is radiolucent); used to follow a visible stone found on CT", "50")
      ]),
      O(5, "Describe treatment and disposition: pain and nausea control, who is admitted, medical expulsion therapy, surgical options and when each is used, discharge and follow-up.", [
        U(1, "Goals: relieve pain, assess kidney function, judge chance of passage; IV fluids only for a deficit (they don't speed passage)", "52-53"),
        U(2, "NSAIDs are first line (block prostaglandins acting on the ureter); ketorolac (Toradol) IV, avoided in the elderly, pregnancy, CKD, GI bleed", "54-55"),
        U(3, "Opioids are reserved for NSAID contraindications, GFR <30, or pain not controlled", "56"),
        U(4, "Antiemetics: ondansetron (Zofran) common; metoclopramide (Reglan) studied in renal colic and also eases pain; both prolong QT", "57"),
        U(5, "Admit with fever/infection or renal insufficiency (IV antibiotics); also intractable pain, worsening kidney function, proximal or irregular stones, return visits", "58, 78"),
        U(6, "MET: tamsulosin (Flomax), an alpha-blocker, for distal ureteral stones ≤10 mm (best >5 mm) for up to 4 weeks; main risk orthostatic hypotension", "59-60"),
        U(7, "Emergent surgery: obstructing stone with UTI (drain first, remove later) or bilateral obstruction with AKI; small asymptomatic stones need none", "61-62, 68"),
        U(8, "Shock wave lithotripsy: least invasive; not in pregnancy or coagulopathy; less effective with obesity", "63-64"),
        U(9, "Ureteroscopy: scope plus laser and basket; a ureteral stent may follow (solitary kidney, injury, edema)", "65-66"),
        U(10, "PCNL through the flank: first line for stones >2 cm and staghorn calculi", "67-68"),
        U(11, "By size: <1 cm Flomax, SWL or URS; 1-2 cm lower pole URS or PCNL, otherwise SWL or URS; >2 cm PCNL; open surgery rarely", "70-71"),
        U(12, "Discharge: most stones <6 mm without infection or renal impairment; strain urine to analyze the stone; return for fever, vomiting, intractable pain; urology within 7 days", "78-81")
      ]),
      O(6, "Describe the evaluation of recurrent stones and prevention by diet and by medication for each stone type.", [
        U(1, "Diet risks: nondairy animal protein, sugar/fructose (soda), high sodium, low fluid; limit purines (beer, shellfish, red meat) for uric acid stones", "73-74"),
        U(2, "Prevention diet: enough water for 2 L urine a day, low sodium, NORMAL calcium, less animal protein", "75"),
        U(3, "Recurrent stones: stone analysis, 24-h urine, Ca, phos, BUN/Cr; PTH and vitamin D if Ca is abnormal; uric acid for urate stones", "76"),
        U(4, "Thiazides for calcium stones with high urine calcium", "77"),
        U(5, "Potassium citrate for calcium stones with low urine citrate and first line for uric acid and cystine stones (alkalinizes urine)", "77"),
        U(6, "Allopurinol for calcium oxalate stones with high urine uric acid", "77")
      ]),
      O(7, "Describe the presentation, imaging and treatment of kidney stones in pregnancy.", [
        U(1, "Usually in the 2nd or 3rd trimester with the usual flank pain and hematuria", "83"),
        U(2, "Ultrasound first, but physiologic hydronephrosis is common; low-dose CT or MRI with urology and OB if needed", "83-84"),
        U(3, "No NSAIDs; opioids are used for pain; alpha-blockers are acceptable; no lithotripsy", "63, 84")
      ])
    ]
  });
})();
