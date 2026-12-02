/* Coverage map: Acute Kidney Injury (Gulczinski, AKI & CKD Parts I-II). Objectives verbatim; sub-objectives =
   exam-testable points. Slides: "I n" = Part I deck (aki-part-1), "II n" = Part II deck (aki-part-2).
   Only append sub-objectives (ids are progress keys). */
(function () {
  "use strict";
  var O = QuestionsHub.O, U = QuestionsHub.U;
  QuestionsHub.lecture({
    id: "aki", title: "Acute Kidney Injury (AKI)", short: "AKI", by: "Gulczinski",
    decks: { I: "aki-part-1", II: "aki-part-2" },
    objectives: [
      O(1, "Describe the normal physiology of the glomerulus and its unique features that allow for ultrafiltration to take place. Know the effect on glomerular pressure and GFR if either the afferent or efferent arteriole is constricted.", [
        U(1, "Urine formation: filtration (passive), tubular reabsorption and secretion (active)", "I 2-3"),
        U(2, "Glomerulus is a high-pressure bed between two arterioles, and the efferent is narrower than the afferent", "I 4"),
        U(3, "Filtrate resembles plasma but has almost no protein (too big for the basement membrane)", "I 5-6"),
        U(4, "Normal GFR about 125 mL/min, estimated with the race-free CKD-EPI equation", "I 6"),
        U(5, "Efferent constriction raises glomerular pressure and GFR; afferent constriction lowers both", "I 7"),
        U(6, "Peritubular capillaries come off the efferent arteriole and are low pressure, built for reabsorption", "I 8-9"),
        U(7, "What is reabsorbed (water, urea passively; Na, K, Cl, Ca, PO4, glucose, amino acids actively) vs secreted (H+, K+, urate); about 1 of 125 mL/min becomes urine", "I 10")
      ]),
      O(2, "Define the following terms: transport maximum, renal threshold, and renal clearance.", [
        U(1, "Renal clearance: volume of plasma completely cleared of a substance per minute; depends on filtration, reabsorption and secretion", "I 11"),
        U(2, "Transport maximum: the most a tubule can reabsorb per unit time, set by the number of carrier proteins", "I 12"),
        U(3, "Renal threshold: the plasma level at which a substance appears in the urine (glucose spills at about 160-180 mg/dL in uncontrolled DM)", "I 13")
      ]),
      O(3, "Recall the location within the nephron if actions are extensively detailed- for example, if ALL the information within a colored box from the nephron diagram is provided in the stem of a question, you need to be able to recall the location within the nephron where this is occurring (This is the only way this question will be asked on the exam, pieces of the information will not be asked). Also recall the site of action of loop diuretics, thiazide diuretics, and aldosterone antagonists in the nephron.", [
        U(1, "Proximal tubule box: about 65% of reabsorption, nearly all glucose and amino acids, Na and water in equal proportion, secretes organic acids/bases and drugs (penicillin, aspirin, morphine)", "I 14-16, 23"),
        U(2, "Thin descending limb box: water leaves, filtrate most concentrated at the bend", "I 17, 19"),
        U(3, "Ascending limb box: impermeable to water, solutes reabsorbed, so filtrate is diluted (the diluting segment)", "I 17, 20"),
        U(4, "Thick ascending limb box: Na-K-2Cl reabsorption, passive Ca and Mg", "I 17-18"),
        U(5, "Distal convoluted tubule box: about 5% of NaCl, PTH-regulated calcium reabsorption", "I 21"),
        U(6, "Late distal tubule and cortical collecting duct box: aldosterone (Na in, K out), main site of K regulation; ADH and aquaporin-2 in the collecting duct", "I 22, 26"),
        U(7, "Loop diuretics (furosemide/Lasix, torsemide/Demadex, bumetanide/Bumex) block Na-K-2Cl in the thick ascending limb", "I 18"),
        U(8, "Thiazides block NaCl reabsorption in the DCT", "I 21"),
        U(9, "Aldosterone antagonists act in the late distal tubule/cortical collecting duct", "I 22, 27")
      ]),
      O(4, "Describe the effect of sympathetic stimulation, prostaglandins, and the juxtaglomerular apparatus on renal blood flow.", [
        U(1, "Kidneys get 20-25% of cardiac output, mostly for filtration rather than their own metabolism", "I 28"),
        U(2, "Autoregulation keeps glomerular perfusion constant across a wide BP range but fails when BP falls in shock", "I 29-30"),
        U(3, "JG complex senses arteriolar stretch, distal tubule pressure and urine sodium; low GFR or low urine Na → renin → RAAS", "I 31-33"),
        U(4, "Angiotensin II vasoconstricts and aldosterone retains Na and water, raising BP", "I 33"),
        U(5, "Strong sympathetic stimulation constricts the afferent arteriole and lowers RBF and GFR", "I 30"),
        U(6, "Prostaglandins protect against sympathetic and angiotensin II vasoconstriction; NSAIDs remove that protection and can cause AKI", "I 34"),
        U(7, "High glucose or protein → osmotic diuresis → less distal Na → higher GFR (supranormal GFR in uncontrolled DM)", "I 35")
      ]),
      O(5, "Briefly review the renal regulation of sodium, potassium, pH, and uric acid.", [
        U(1, "Serum osmolality (mostly sodium) sensed by brain osmoreceptors; ADH released for high osmolality or low effective circulating volume", "I 24-25"),
        U(2, "ADH inserts aquaporin-2: small volume of concentrated urine; no ADH: large volume of dilute urine", "I 26"),
        U(3, "Aldosterone: nearly all distal Na reabsorbed; K is filtered, reabsorbed and secreted under aldosterone", "I 27"),
        U(4, "Only the kidneys remove H+; they reclaim bicarbonate; urine buffers are bicarbonate, phosphate and ammonia", "I 36-37"),
        U(5, "Kidneys make a fixed daily amount of bicarbonate and adjust slowly", "I 37"),
        U(6, "Protein → ammonia → urea (liver) → BUN excreted by the kidney; buildup causes encephalopathy; acidosis >24-48 h increases ammonia", "I 38-39"),
        U(7, "Uric acid from purines: filtered, reabsorbed and secreted in the proximal tubule; high turnover (malignancy, chemo) raises it; gout and stones", "I 40"),
        U(8, "Only unbound drugs are filtered; changing urine pH can speed elimination of weak acids/bases", "I 41")
      ]),
      O(6, "Explain the clinical use of creatinine clearance and eGFR, including why the 2021 CKD-EPI calculation, which is race-free, better evaluates the severity of CKD.", [
        U(1, "Creatinine comes from muscle creatine and meat, is released at a steady rate, freely filtered and also secreted", "I 39, 48"),
        U(2, "Creatinine rises after a meal and falls with vegetarian diet, malnutrition, amputation, muscle wasting, frailty", "I 39, 48, 50"),
        U(3, "Creatinine clearance needs a 24-h urine or Cockcroft-Gault; higher in athletes and pregnancy, lower with low muscle mass", "I 49-50"),
        U(4, "CrCl overestimates GFR (tubular secretion of creatinine), so it is an upper limit", "I 51"),
        U(5, "2021 CKD-EPI is race-free; older race-based equations overestimated GFR in Black patients and delayed CKD recognition", "I 6, 47"),
        U(6, "eGFR is used for most renal dose adjustment; CrCl still used for some drugs (e.g. nitrofurantoin/Macrobid is avoided at CrCl <60)", "I 52, 56"),
        U(7, "Normal GFR depends on age, sex and body size (about 120-130 mL/min/1.73 m²)", "I 52"),
        U(8, "With stable function a creatinine rise means lower GFR; nephron loss and GFR do not track exactly (hyperfiltration)", "I 53-54"),
        U(9, "Creatinine does not reflect GFR when not in steady state or once dialysis has started", "I 55"),
        U(10, "Clinical cases where eGFR and CrCl lead to different decisions (frail elderly woman; transgender patient on testosterone)", "I 56-57")
      ]),
      O(7, "Discuss the endocrine functions of the kidney as they relate to calcium and RBC mass maintenance.", [
        U(1, "Three endocrine roles: RAAS (BP), vitamin D activation (calcium), erythropoietin (RBCs)", "I 42"),
        U(2, "Erythropoietin is made mostly by the kidney in response to tissue hypoxia (anemia, altitude, smoking, heart/lung disease)", "I 43"),
        U(3, "Anemia of CKD comes from low erythropoietin and is treated with recombinant erythropoietin", "I 44"),
        U(4, "Vitamin D needs 25-hydroxylation in the liver then 1-hydroxylation in the kidney (1,25-dihydroxy, calcitriol)", "I 45-46"),
        U(5, "Active vitamin D raises GI calcium absorption and regulates bone deposition; ESRD patients need calcitriol", "I 45-46")
      ]),
      O(8, "List the diagnostic criteria for AKI and describe how it is classified, recall each of the etiologies of pre-renal azotemia, intrinsic azotemia, and post-renal azotemia.", [
        U(1, "Renal failure = failure to remove wastes and regulate fluid, electrolytes and pH; AKI often reversible, CKD rarely", "II 2"),
        U(2, "Most AKI is found on labs (high creatinine, abnormal UA) in asymptomatic patients", "II 3"),
        U(3, "KDIGO criteria: creatinine up ≥0.3 mg/dL in 48 h, or ≥1.5× baseline in 7 days, or urine <0.5 mL/kg/h for >6 h", "II 5"),
        U(4, "AKI raises in-hospital morbidity and mortality and can progress to ESRD", "II 4"),
        U(5, "Prerenal: less blood sent to be filtered without injuring the kidney; causes: volume loss, hypotension/shock, low effective volume (HF, cirrhosis, nephrotic), renal artery problems, drugs (NSAIDs, ACEi/ARB)", "II 6-7, 35-37"),
        U(6, "Intrinsic: ATN (85%: ischemia or nephrotoxins), plus glomerulonephritis and acute interstitial nephritis", "II 8, 43"),
        U(7, "Postrenal: obstruction anywhere past the kidney (stones, BPH, tumors, strictures, catheter problems, bilateral ureteral or bladder outlet obstruction)", "II 9, 38-40"),
        U(8, "Postrenal management: image, then relieve the obstruction fast (Foley, ureteral stent, nephrostomy); function recovers after relief", "II 41-42")
      ]),
      O(9, "Discuss the elements of the H&P that would be important to determine the etiology of AKI, along with what type of AKI to which they would predispose a person.", [
        U(1, "History: prior creatinine (new vs chronic), urine output and color, infection symptoms", "II 10"),
        U(2, "Hypotension, blood loss, diarrhea, recent surgery/anesthesia/narcotics (vasodilation) → prerenal", "II 11"),
        U(3, "Hesitancy, retention, frequency → obstruction (postrenal)", "II 11"),
        U(4, "Nephrotoxic drug review: diuretics, ACEi/ARB, iodinated contrast, NSAIDs, metformin, vancomycin, aminoglycosides", "II 12"),
        U(5, "Exam: orthostatic vitals (SBP drop >20, DBP >10, HR rise ≥30), JVD, rales, edema, daily weights", "II 13"),
        U(6, "Palpable bladder, prostate exam, post-void residual >200-250 mL → retention", "II 14"),
        U(7, "AKI symptoms when present: low/no urine, flank pain, discolored urine, edema/dyspnea, HTN", "II 15"),
        U(8, "Don't-miss clues: fever, arthralgias and lung lesions → vasculitis (urgent biopsy); recent aortic catheterization + livedo reticularis → cholesterol emboli", "II 16"),
        U(9, "CKD symptoms start around stage 3b: fatigue (anemia), anorexia, nausea, slowed cognition", "II 17")
      ]),
      O(10, "Detail the laboratory workup of AKI including the diagnostic utility of the fractional excretion of sodium (FeNa) and indications for imaging and renal biopsy in AKI.", [
        U(1, "Labs in renal failure: high creatinine and BUN, hyperkalemia, hyperphosphatemia, metabolic acidosis (low bicarbonate)", "II 18"),
        U(2, "BUN:Cr ratio: normal 15:1, prerenal >20:1 (extra urea reabsorption), intrinsic stays near 15:1", "II 19-20"),
        U(3, "Urinalysis findings and what each means (specific gravity, glucose, ketones, nitrite, leukocyte esterase, protein, crystals, cells, casts)", "II 21-22"),
        U(4, "Urine volume: anuria suggests obstruction; oliguria is <400 mL/day", "II 23"),
        U(5, "Sediment: prerenal → hyaline/fine granular casts; ATN → muddy brown granular casts and tubular epithelial cells", "II 23"),
        U(6, "Urine indices: prerenal (urine Na <20, osm >500, FeNa <1%) vs ATN (urine Na >40, osm <350, FeNa >2%) and why (tubules can't reabsorb)", "II 24"),
        U(7, "FeNa formula: (urine Na × plasma Cr) / (plasma Na × urine Cr) × 100", "II 24"),
        U(8, "Imaging indications: suspected obstruction, or to tell chronic from acute without baseline labs", "II 25"),
        U(9, "Renal ultrasound when obstruction is unlikely and no abdominal pain; non-contrast CT when obstruction is suspected; small kidneys = late CKD", "II 25-28"),
        U(10, "Renal biopsy: suspected vasculitis/GN, AKI not prerenal or ATN that doesn't improve, oliguria >4 weeks", "II 29")
      ]),
      O(11, "Describe the pathophysiology/ symptoms and special testing (if indicated) of the following common causes of ATN: ischemia, aminoglycosides, NSAIDS/COX-2 inhibitors, radiocontrast, myoglobin, hemoglobin, uric acid, light chains disease.", [
        U(1, "ATN mechanism: tubular cell dysfunction (straight proximal tubule, thick ascending limb), back-leak, Na/K-ATPase damage, sloughed cells → muddy brown casts, less NO, free radicals at reperfusion", "II 43-45"),
        U(2, "ATN phases: initiation, maintenance (GFR low 1-2 weeks, uremic complications), recovery (diuresis with salt and water loss)", "II 44, 46"),
        U(3, "Ischemic ATN: severe prerenal state (shock, sepsis, dehydration, major surgery with anesthesia) progressing to tubular injury", "II 47"),
        U(4, "Aminoglycosides: ATN even at therapeutic levels; elderly and CKD at risk; appears 5-10 days in, mild and non-oliguric; stop drug, hydrate", "II 50-51"),
        U(5, "NSAIDs/COX-2: block vasodilating prostaglandins in patients who depend on them (CKD 3+, volume depletion, hypercalcemia, HFrEF, nephrotic syndrome, cirrhosis)", "II 52-53"),
        U(6, "NSAID ATN improves 3-7 days after stopping; some NSAIDs cause AIN with nephrotic-range proteinuria", "II 54"),
        U(7, "Acute interstitial nephritis: T-cell allergic reaction to drugs (rifampin, penicillins, cephalosporins, sulfa, fluoroquinolones, NSAIDs, allopurinol, phenytoin, diuretics, PPIs)", "II 49, 55"),
        U(8, "Contrast ATN: 24-96 h after iodinated contrast, recovers in 7-10 days, no treatment; risks: CKD 3+, DM, age >65, low volume, large/repeated doses", "II 56-57"),
        U(9, "Other exogenous toxins: cyclosporine (biopsy to tell from rejection), cisplatin, solvents, heavy metals", "II 59"),
        U(10, "Myoglobin (rhabdomyolysis): muscle pain, dark brown urine, dipstick blood positive with no RBCs, very high CK; hyperkalemia, hyperphosphatemia, hyperuricemia", "II 60-62"),
        U(11, "Rhabdo treatment: high-rate IV fluids, sometimes bicarbonate to alkalinize; follow urine output, CK, creatinine", "II 63"),
        U(12, "Hemoglobin: massive hemolysis (transfusion reaction) overwhelms haptoglobin; treat the cause and hydrate", "II 64"),
        U(13, "Uric acid: tumor lysis after chemo for lymphoma/ALL; crystals block tubules; TLS = high K, high phos, high uric acid, low Ca; prevent with hydration and allopurinol or rasburicase", "II 65-66"),
        U(14, "Light chains (multiple myeloma) plug tubules; UA misses them (it detects albumin), so order serum/urine protein electrophoresis; treat the myeloma and hydrate", "II 67-68")
      ]),
      O(12, "Review the general factors that will predispose a patient to ATN and discuss the treatment guidelines for general management of ATN.", [
        U(1, "Prevention: know high-risk situations and patients, correct electrolytes, hydrate, avoid nephrotoxins", "II 48"),
        U(2, "Contrast prevention: less contrast, 0.45% saline before and after (care in HF), hold nephrotoxins 24-48 h; N-acetylcysteine has inconsistent benefit", "II 58"),
        U(3, "General ATN care: gentle hydration, avoid nephrotoxins, nutrition (catabolic state), avoid volume overload and hyperkalemia with fluid restriction and loop diuretics", "II 70"),
        U(4, "Dose drugs for renal function; transfuse anemia only if symptomatic (volume overload risk)", "II 72"),
        U(5, "Infection is the most common cause of death in ATN", "II 72"),
        U(6, "Course and prognosis: oliguria 1-2 weeks, diuresis heralds recovery; prognosis depends on the underlying disease; may keep a lower GFR and poor concentrating ability", "II 73")
      ]),
      O(13, "Practice clinical care and identify barriers to effective treatment by adapting AKI discharge teaching for a patient with low vision.", [
        U(1, "Discharge after AKI: eGFR substantially improved (not always to baseline); chemistry panel 3-5 days after discharge, result to the PCP", "II 74"),
        U(2, "Low-vision teaching: accessible format, teach-back, confirm how and where she gets the repeat labs and who reviews them, med changes and return precautions", "II 75")
      ]),
      O(14, "List the indications for urgent HD and be able to recognize these if given a clinical scenario", [
        U(1, "Lab thresholds: hyperkalemia is the most deadly abnormality (dangerous >5.5); BUN rises 10-20/day, uremic symptoms >80; acidosis tolerated while bicarbonate >15; treat phosphorus >5.5", "II 18, 30-31"),
        U(2, "Deadly complications of uremia: volume overload, metabolic acidosis, hyperkalemia; others: pericarditis, encephalopathy, seizures, coagulopathy, itching", "II 32"),
        U(3, "Urgent HD indications: volume overload, hyperkalemia or acidosis not responding to medical treatment, and uremic effects (pericarditis, confusion, seizures, coagulopathy, bleeding)", "II 33, 71"),
        U(4, "In ATN, dialyze often enough to keep BUN under 80", "II 71")
      ])
    ]
  });
})();
