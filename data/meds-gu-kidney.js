/*
  Medications: diuretics, kidney-protective drugs, CKD anemia and CKD mineral-bone drugs
  (GU Medications tool). Source: aki-part-1 slides 18, 21; aki-part-2 12, 33, 58, 66, 70;
  ckd-part-3 9-10, 21-22; ckd-part-4 14-18, 24, 36-40; glomerular 5, 23, 44-45, 84-86, 138;
  electrolytes K/Mg/Phos sections; acid-base slides 70, 99; kidney-stones 77.
  Doses only where an LO asks (none here). Only append questions.
*/
(function () {
  "use strict";
  var H = window.DiseaseContent, M = window.MedContent;
  var Tbl = H.Tbl, HY = H.HY, Mn = H.Mn, Q = H.Q, L = H.L, Med = M.Med, Guide = M.Guide, ul = M.ul;

  window.GU_MEDS_DIURETICS = L("meds-diuretics", "Diuretics", [

    Med("med-loop", "Loop diuretics (furosemide (Lasix), torsemide (Demadex), bumetanide (Bumex))", "Block Na-K-2Cl in the thick ascending limb; the strongest diuretics; waste potassium and magnesium", ["AKI Part I", "AKI Part II", "CKD Part IV", "Glomerular Disorders", "Electrolytes", "Sodium Disorders"], {
      uses: ul(["Volume overload: AKI (daily dose or a <strong>Lasix drip</strong> to avoid oliguria and overload), CKD edema (higher doses in stage 3b-4), heart failure in CKD, nephrotic edema.",
        "<strong>Hyperkalemia</strong>: removes potassium (pillar 3); hypermagnesemia with GFR above 15 (with saline when GFR is 15-45)."]),
      moa: "<p>Inhibit the <strong>Na/K/2Cl co-transporter</strong> in the <strong>thick ascending limb of the loop of Henle</strong>, the segment that reabsorbs the most salt and also calcium and magnesium.</p>",
      avoid: ul(["Volume depletion: diuretics of any type are on the AKI <strong>nephrotoxin</strong> list (pre-renal).", "Sulfa allergy (standard teaching)."]),
      se: ul(["<strong>Hypokalemia</strong> and <strong>hypomagnesemia</strong>, hypochloremia and metabolic (contraction) alkalosis.", "Volume depletion and pre-renal AKI; ototoxicity at high IV doses (standard teaching).", "Diuretics can cause AIN."]),
      pearls: ul(["<strong>Nephrotic syndrome</strong>: loops are protein bound, so larger doses are needed.", "Late CKD needs higher doses; ESRD needs dialysis for fluid.", "Volume overload that doesn't respond to a Lasix drip is an indication for urgent dialysis."]) +
        HY("Loop = thick ascending limb, K and Mg go out, bigger doses in CKD and nephrotic syndrome.")
    }, [
      Q("moa", "A student asks where furosemide (Lasix) works. What is the answer?", ["Na-K-2Cl in the thick ascending limb", "NaCl in the distal convoluted tubule", "ENaC in the collecting duct", "Carbonic anhydrase in the proximal tubule"], 0, "Loop diuretics block the Na/K/2Cl co-transporter in the thick ascending limb."),
      Q("se", "A 66-year-old on high-dose furosemide has palpitations, a potassium of 2.9 and a magnesium of 1.1. Why both?", ["Loops waste potassium and magnesium", "Furosemide shifts potassium into bone", "He eats too much salt", "Furosemide blocks aldosterone"], 0, "The thick ascending limb also reabsorbs magnesium, so loops waste both K and Mg."),
      Q("pearls", "A 40-year-old with nephrotic syndrome has heavy edema despite usual furosemide doses. Why?", ["Loops are protein bound, so larger doses are needed", "Furosemide doesn't work in kidney disease", "The edema is from heart failure only", "He needs a thiazide only"], 0, "With low albumin and heavy proteinuria, loop diuretics need higher doses."),
      Q("uses", "A 70-year-old with ESRD has a potassium of 6.8 after calcium and insulin. Which drug removes potassium if he still makes urine?", ["IV furosemide (Lasix)", "Spironolactone (Aldactone)", "Potassium chloride", "Amiloride (Midamor)"], 0, "Pillar 3 removes potassium: IV furosemide, a GI binder or dialysis.")
    ]),

    Med("med-thiazide", "Thiazide diuretics (hydrochlorothiazide (Microzide), chlorthalidone)", "Block NaCl in the distal convoluted tubule; lower urine calcium (stone prevention); cause low Na and K", ["AKI Part I", "Kidney Stones", "Electrolytes", "Sodium Disorders"], {
      uses: ul(["<strong>Calcium stone prevention</strong> when the 24-hour urine shows high urine calcium.", "Hypertension and edema (standard teaching); mild-moderate hyperkalemia (loop or thiazide)."]),
      moa: "<p>Inhibit <strong>NaCl reabsorption in the distal convoluted tubule</strong> (about 5% of filtered NaCl); they also increase calcium reabsorption there, lowering urine calcium (standard teaching).</p>",
      avoid: ul(["Volume depletion (pre-renal AKI).", "Poor effect at low GFR (standard teaching)."]),
      se: ul(["<strong>Hypokalemia</strong>, <strong>hyponatremia</strong>, hypomagnesemia, hypochloremia, contraction alkalosis.", "Higher serum calcium (standard teaching); ED (diuretics are on the ED drug list)."]),
      pearls: ul(["Thiazides are a leading drug cause of hypokalemia, the most common cause of low K in the US."]) + HY("Thiazide = DCT, urine calcium down → fewer calcium stones.")
    }, [
      Q("uses", "A 50-year-old with recurrent calcium oxalate stones has high urine calcium on a 24-hour collection. Which drug fits?", ["Hydrochlorothiazide (Microzide)", "Furosemide (Lasix)", "Tamsulosin (Flomax)", "Acetazolamide (Diamox)"], 0, "Thiazides lower urine calcium in hypercalciuric stone formers."),
      Q("moa", "Where do thiazide diuretics act?", ["The distal convoluted tubule", "The thick ascending limb", "The proximal tubule", "The glomerulus"], 0, "Thiazides block NaCl reabsorption in the DCT."),
      Q("se", "A 76-year-old started hydrochlorothiazide and now has a potassium of 3.0. What is the most common cause of hypokalemia in the US?", ["Drugs such as diuretics", "Low dietary potassium", "Diarrhea", "Sweating"], 0, "Drugs, diuretics above all, are the most common US cause.")
    ]),

    Med("med-k-sparing", "Potassium-sparing diuretics (spironolactone (Aldactone), eplerenone (Inspra), amiloride (Midamor), triamterene (Dyrenium))", "Keep potassium and magnesium; a common cause of hyperkalemia", ["Electrolytes", "AKI Part I"], {
      uses: ul(["Help correct <strong>hypomagnesemia</strong> by increasing magnesium reabsorption.", "Offset potassium loss from other diuretics (standard teaching); mineralocorticoid excess (spironolactone, eplerenone; standard teaching)."]),
      moa: "<p>Spironolactone and eplerenone block the <strong>aldosterone receptor</strong>; amiloride and triamterene block the <strong>sodium channel</strong> in the late distal tubule and collecting duct. Either way less sodium is reabsorbed and less potassium is secreted.</p>",
      avoid: ul(["<strong>Hyperkalemia</strong>, CKD, and combinations with ACE inhibitors, ARBs, NSAIDs or trimethoprim."]),
      se: ul(["<strong>Hyperkalemia</strong>: K-sparing diuretics are on the deck's list of causes of less K excretion.", "Spironolactone: gynecomastia (standard teaching)."]),
      pearls: ul(["Aldosterone acts in the late distal tubule and collecting duct: it keeps sodium and wastes potassium; these drugs do the opposite."]) + HY("K-sparing: K goes up, Mg goes up. Watch with ACEi, ARB, Bactrim, CKD.")
    }, [
      Q("se", "A 72-year-old with CKD on lisinopril was started on spironolactone (Aldactone) and now has a potassium of 6.2. Why?", ["Both drugs reduce potassium excretion", "Spironolactone shifts K out of bone", "Lisinopril contains potassium", "It is pseudohyperkalemia only"], 0, "K-sparing diuretics plus ACE inhibitors block potassium excretion."),
      Q("uses", "A 60-year-old on a loop diuretic has a persistently low magnesium. Which add-on can help keep magnesium?", ["A potassium-sparing diuretic such as amiloride", "A second loop diuretic", "A thiazide", "Acetazolamide (Diamox)"], 0, "K-sparing diuretics increase magnesium reabsorption."),
      Q("moa", "How does amiloride (Midamor) spare potassium?", ["It blocks distal sodium channels", "It blocks the aldosterone receptor", "It blocks Na-K-2Cl", "It blocks carbonic anhydrase"], 0, "Amiloride blocks ENaC, so less sodium enters and less potassium is secreted.")
    ]),

    Med("med-acetazolamide", "Acetazolamide (Diamox)", "Carbonic anhydrase inhibitor: dumps bicarbonate, causing a non-gap acidosis; used for overloaded metabolic alkalosis", ["Acid-Base"], {
      uses: ul(["<strong>Saline-unresponsive metabolic alkalosis in a hypervolemic patient</strong>: makes the kidney excrete bicarbonate.", "Glaucoma and altitude sickness (standard teaching)."]),
      moa: "<p>Inhibits <strong>carbonic anhydrase</strong> in the proximal tubule, so bicarbonate isn't reabsorbed and is lost in the urine.</p>",
      avoid: ul(["Existing metabolic acidosis (standard teaching)."]),
      se: ul(["<strong>Non-anion gap (hyperchloremic) metabolic acidosis</strong>: the A in DURHAAM.", "Hypokalemia (standard teaching)."]),
      pearls: ul(["In the acid-base deck it appears both as a <strong>cause</strong> (NAGMA) and a <strong>treatment</strong> (alkalosis with overload)."]) + HY("Diamox: dumps HCO3. Cause of NAGMA, fix for overloaded alkalosis.")
    }, [
      Q("uses", "A 65-year-old with heart failure is fluid overloaded with a metabolic alkalosis from diuretics. Which drug dumps bicarbonate?", ["Acetazolamide (Diamox)", "Normal saline", "Sodium bicarbonate", "Calcium carbonate (Tums)"], 0, "Acetazolamide makes the kidney excrete bicarbonate without adding volume."),
      Q("se", "A 70-year-old started acetazolamide for glaucoma and now has a low bicarbonate with a normal anion gap. Why?", ["The kidney wastes bicarbonate", "Acetazolamide adds an unmeasured acid", "It causes lactic acidosis", "It causes hypoventilation"], 0, "Carbonic anhydrase inhibition dumps bicarbonate: a non-gap acidosis."),
      Q("moa", "Which enzyme does acetazolamide block?", ["Carbonic anhydrase", "Na-K-ATPase", "5-alpha reductase", "PDE-5"], 0, "Acetazolamide is a carbonic anhydrase inhibitor.")
    ])
  ]);

  window.GU_MEDS_CKD = L("meds-ckd", "Kidney-protective drugs", [

    Med("med-raas", "ACE inhibitors and ARBs (lisinopril (Zestril), losartan (Cozaar))", "Nephroprotective: lower glomerular pressure and proteinuria; raise potassium and can tip into AKI", ["CKD Part III", "Glomerular Disorders", "AKI Part II", "CKD Part IV"], {
      uses: ul(["<strong>Albuminuria</strong>: A1 albuminuria with hypertension → RAAS inhibitor; <strong>all A2 and A3</strong> → RAAS inhibitor <strong>plus</strong> an SGLT2 inhibitor.",
        "<strong>CKD hypertension</strong>: goal 130/80 or less; ACEi and ARBs are nephroprotective.", "Glomerular disease: acute GN blood pressure control, IgA nephropathy (titrate to proteinuria under 0.5 g/day), membranous low risk, secondary FSGS.", "Heart failure in CKD."]),
      moa: "<p>Less angiotensin II → the <strong>efferent arteriole relaxes</strong> → glomerular pressure and protein leak fall, slowing CKD (standard teaching).</p>",
      avoid: ul(["Volume depletion, hypotension or severe renal artery stenosis: then they become <strong>nephrotoxic</strong> (on the deck's AKI nephrotoxin list).", "<strong>Hyperkalemia</strong>.", "Pregnancy (standard teaching)."]),
      se: ul(["<strong>Hyperkalemia</strong> and a rise in creatinine.", "Cough and angioedema with ACE inhibitors (standard teaching)."]),
      pearls: ul(["Check <strong>potassium and creatinine within a week</strong> of starting or raising the dose.", "Normally nephroprotective, they can become nephrotoxic in reversible acute worsening of CKD."]) + HY("ACEi/ARB: protect the kidney, but check K and Cr within a week.")
    }, [
      Q("uses", "A 58-year-old with diabetes has A2 albuminuria and a normal BP. What does the deck recommend?", ["A RAAS inhibitor plus an SGLT2 inhibitor", "No treatment until A3", "A loop diuretic only", "A statin only"], 0, "All A2 and A3 albuminuria gets both a RAAS inhibitor and an SGLT2 inhibitor."),
      Q("pearls", "A 66-year-old with CKD starts losartan (Cozaar). When should labs be rechecked?", ["Potassium and creatinine within a week", "A lipid panel in a year", "Nothing unless he feels ill", "TSH in 6 weeks"], 0, "ACEi and ARBs can raise potassium and creatinine."),
      Q("avoid", "A 72-year-old on lisinopril has vomiting and diarrhea for three days and a rising creatinine. What should happen to the lisinopril?", ["Hold it during the volume depletion", "Double it to protect the kidney", "Add an ARB", "Keep it the same"], 0, "With volume depletion ACEi/ARBs become nephrotoxic, so hold them."),
      Q("uses", "A 30-year-old with IgA nephropathy has 0.9 g/day of protein and a BP of 142/90. What is first-line therapy?", ["An ACE inhibitor or ARB titrated to the maximum tolerated dose", "Prednisone first", "Cyclophosphamide", "Plasmapheresis"], 0, "RAAS blockade is first line, aiming for protein under 0.5 g/day and BP under 130/80.")
    ]),

    Med("med-sglt2", "SGLT2 inhibitors (empagliflozin (Jardiance), dapagliflozin (Farxiga))", "Waste sodium and glucose, slowing albuminuria and CKD; added to RAAS blockade", ["CKD Part III", "Glomerular Disorders"], {
      uses: ul(["<strong>A1 albuminuria with diabetes</strong>; <strong>all A2-A3</strong> albuminuria with a RAAS inhibitor.", "Acute GN (helps waste sodium); IgA nephropathy when BP or protein goals aren't met on RAAS blockade."]),
      moa: "<p>Block sodium-glucose reabsorption in the <strong>proximal tubule</strong> → sodium reaches the macula densa → afferent constriction lowers glomerular pressure (standard teaching).</p>",
      avoid: ul(["<strong>Don't start during an unstable AKI</strong> (the deck's GN checkpoint).", "Volume depletion (standard teaching)."]),
      se: ul(["Genital yeast infections, volume depletion (standard teaching)."]),
      pearls: ul(["Microalbuminuria or worse → RAAS blocker + SGLT2 inhibitor to slow progression."]) + HY("SGLT2i + ACEi/ARB = the albuminuria combo. Not mid-AKI.")
    }, [
      Q("uses", "A 55-year-old with diabetes, normal BP and A1 albuminuria asks what to start. What does the deck say?", ["An SGLT2 inhibitor such as empagliflozin (Jardiance)", "A loop diuretic", "Nothing at A1", "Prednisone"], 0, "A1 albuminuria with diabetes gets an SGLT2 inhibitor."),
      Q("avoid", "A 40-year-old has acute GN with a creatinine of 4.7 and oliguria. Should an SGLT2 inhibitor start today?", ["No: not during an unstable AKI", "Yes: it reverses AKI", "Yes: at double dose", "Only with steroids"], 0, "Stabilize the AKI first; the deck's checkpoint warns against starting SGLT2i mid-AKI."),
      Q("uses", "A 35-year-old with IgA nephropathy is on a maximum ARB but protein is still 0.8 g/day. What add-on fits?", ["An SGLT2 inhibitor", "A second ARB", "An NSAID", "A thiazide alone"], 0, "SGLT2 inhibitors are added in IgA nephropathy when goals aren't met.")
    ]),

    Med("med-statin-nephrotic", "Statins and anticoagulation in nephrotic syndrome", "Aggressive statins for nephrotic lipids; anticoagulate clots for 3-6 months or longer", ["Glomerular Disorders"], {
      uses: ul(["<strong>Statins</strong> (for example atorvastatin (Lipitor), standard teaching): aggressive pharmacotherapy for nephrotic hyperlipidemia, since diet helps little.",
        "<strong>Anticoagulation</strong> (for example warfarin (Coumadin), standard teaching): any clot for <strong>3-6 months or until the nephrotic syndrome is controlled, whichever is longer</strong>; renal vein thrombosis or recurrent clots = indefinite; consider prophylaxis in the first 6 months when risk is high."]),
      moa: "<p>Nephrotic syndrome makes the liver overproduce lipoproteins and loses anticoagulant proteins in the urine, so lipids rise and blood clots (standard teaching).</p>",
      avoid: ul(["Bleeding risk with anticoagulation; stop antiplatelets and anticoagulants before a renal biopsy."]),
      se: ul(["Statins: myalgias (standard teaching). Anticoagulants: bleeding."]),
      pearls: ul(["Clot risk is highest when albumin is under 2 g/dL and in membranous nephropathy."]) + HY("Nephrotic: aggressive statin; clot → 3-6 months or until controlled, whichever is longer.")
    }, [
      Q("uses", "A 48-year-old with membranous nephropathy has a DVT. How long should anticoagulation last?", ["3-6 months or until the nephrotic syndrome is controlled, whichever is longer", "Two weeks only", "Only while in the hospital", "Never in nephrotic syndrome"], 0, "That is the deck's rule for clots in nephrotic syndrome."),
      Q("uses", "A 52-year-old with nephrotic syndrome has renal vein thrombosis. How long is anticoagulation?", ["Indefinitely", "One week", "3 days", "Until the edema is gone"], 0, "Renal vein thrombosis or recurrent clots need indefinite anticoagulation."),
      Q("uses", "A 45-year-old with nephrotic syndrome has an LDL of 220 despite diet. What does the deck advise?", ["Aggressive statin therapy", "Diet alone for a year", "Fish oil only", "Nothing; it will normalize"], 0, "Diet helps little, so nephrotic hyperlipidemia gets aggressive statins.")
    ])
  ]);

  window.GU_MEDS_ANEMIA = L("meds-anemia", "CKD anemia", [

    Med("med-esa", "Erythropoiesis-stimulating agents (epoetin alfa (Epogen, Procrit), darbepoetin alfa (Aranesp))", "Replace the EPO failing kidneys can't make; start under Hgb 10, keep under 11", ["CKD Part IV"], {
      uses: ul(["<strong>Anemia of CKD/ESRD</strong>: start once <strong>Hgb is below 10 g/dL</strong> after excluding other causes.", "Can be given at the end of hemodialysis; IV preferred."]),
      moa: "<p>Replace the <strong>erythropoietin</strong> the kidney no longer makes → the marrow makes red cells. This creates a high <strong>demand for iron</strong>.</p>",
      avoid: ul(["<strong>Hypertensive urgency</strong> until BP is controlled; caution in hypertension.", "Caution with a <strong>seizure</strong> history.", "<strong>Active cancer</strong> (boxed warning)."]),
      se: ul(["<strong>Boxed warning</strong>: more death, serious CV events and <strong>stroke</strong> when targeting <strong>Hgb 11 or higher</strong>; a fast Hgb rise also risks thrombosis.", "<strong>Second boxed warning</strong>: cancer recurrence or progression and shorter survival in patients with cancer.", "<strong>Raised BP</strong> and seizure risk."]),
      pearls: ul(["Reduce the dose to keep Hgb <strong>under 11</strong>; use the lowest dose that avoids transfusion; go slow.", "Monitor Hgb <strong>weekly</strong> and iron studies before and during therapy; give <strong>iron</strong> with ESAs."]) +
        HY("ESA: start < 10, keep < 11, go slow, give iron, watch BP and cancer.")
    }, [
      Q("uses", "A 66-year-old with stage 4 CKD has a hemoglobin of 9.4; other causes are excluded. Which drug fits?", ["An ESA such as epoetin alfa (Epogen)", "Calcitriol (Rocaltrol)", "Cinacalcet (Sensipar)", "Sevelamer (Renvela)"], 0, "ESAs replace missing EPO once Hgb is under 10."),
      Q("se", "A 70-year-old on darbepoetin alfa (Aranesp) has a hemoglobin of 12.1. What is the risk?", ["Stroke, CV events and death from targeting Hgb ≥ 11", "No risk; higher is better", "Iron overload only", "Hypokalemia"], 0, "The boxed warning ties Hgb targets of 11 or more to stroke and death."),
      Q("avoid", "A 60-year-old with CKD has metastatic breast cancer and anemia. Which ESA warning applies?", ["Cancer progression and shorter survival", "Tendon rupture", "Orange urine", "Hypoglycemia"], 0, "ESAs carry a boxed warning for cancer progression and shorter survival."),
      Q("pearls", "Why is iron given alongside an ESA?", ["ESAs create a high iron demand and iron overcomes hepcidin resistance", "Iron replaces the ESA", "Iron lowers BP", "Iron prevents seizures"], 0, "Iron supplementation reduces ESA resistance and must be monitored."),
      Q("se", "A 58-year-old on epoetin (Procrit) has a BP of 190/115 with headache. What should happen to the ESA?", ["Hold it until BP is controlled", "Double it", "Switch to darbepoetin at once", "Give it faster"], 0, "ESAs raise BP and are contraindicated in hypertensive urgency until it's controlled.")
    ])
  ]);

  window.GU_MEDS_MBD = L("meds-mbd", "Phosphate binders, vitamin D and cinacalcet", [

    Med("med-ca-binders", "Calcium-based phosphate binders (calcium acetate (PhosLo), calcium carbonate (Tums))", "Taken with meals to bind food phosphate; can raise calcium", ["CKD Part IV", "Electrolytes", "Acid-Base"], {
      uses: ul(["<strong>Hyperphosphatemia in CKD</strong> that persists despite a low-phosphate diet.", "Preferred when the patient is <strong>also hypocalcemic</strong>."]),
      moa: "<p>Calcium binds dietary phosphate in the gut so it passes out in stool unabsorbed.</p>",
      avoid: ul(["<strong>Hypercalcemia</strong>: switch to a non-calcium binder."]),
      se: ul(["<strong>Hypercalcemia</strong>; heavy calcium carbonate use can cause <strong>milk-alkali syndrome</strong> (hypercalcemia, metabolic alkalosis, AKI)."]),
      pearls: ul(["Must be taken <strong>with meals</strong>.", "Other calcium acetate brands: Eliphos, Phoslyra, Calphron."]) + HY("PhosLo: with meals, adds calcium. High Ca → switch to sevelamer.")
    }, [
      Q("pearls", "A 62-year-old on dialysis takes calcium acetate (PhosLo) at bedtime and his phosphate stays high. What is wrong?", ["It must be taken with meals", "He needs it IV", "The dose is too high", "He should take it weekly"], 0, "Binders work on food phosphate in the gut, so they go with meals."),
      Q("avoid", "A 64-year-old on calcium acetate has a calcium of 11.2 and a high phosphate. What next?", ["Switch to a non-calcium binder such as sevelamer", "Add calcium carbonate", "Add calcitriol", "Stop all binders forever"], 0, "Calcium binders raise calcium; non-calcium binders avoid that."),
      Q("se", "A 70-year-old takes many Tums for heartburn and now has hypercalcemia, metabolic alkalosis and AKI. What is it?", ["Milk-alkali syndrome", "Tumor lysis syndrome", "Hyperaldosteronism", "Hungry bone syndrome"], 0, "Calcium carbonate causes the milk-alkali triad.")
    ]),

    Med("med-noncalcium-binders", "Non-calcium phosphate binders (sevelamer (Renvela, Renagel), lanthanum (Fosrenol), sucroferric oxyhydroxide (Velphoro))", "Bind phosphate without adding calcium; preferred in hyperphosphatemia", ["CKD Part IV", "Electrolytes"], {
      uses: ul(["Hyperphosphatemia in CKD, <strong>preferred</strong> (Electrolytes deck), especially when calcium is normal or high."]) +
        Tbl(["Drug", "Standout"], [
          ["Sevelamer (<strong>Renvela, Renagel</strong>)", "The usual non-calcium binder"],
          ["Lanthanum (<strong>Fosrenol</strong>)", "<strong>Chewable</strong>, crushable"],
          ["Sucroferric oxyhydroxide (<strong>Velphoro</strong>)", "Iron-based binder"]
        ]),
      moa: "<p>Bind dietary phosphate in the gut without adding calcium.</p>",
      avoid: ul(["Bowel obstruction (standard teaching)."]),
      se: ul(["GI upset, constipation (standard teaching)."]),
      pearls: ul(["Like all binders, taken <strong>with meals</strong>.", "First step is always a low-phosphate diet (limit processed foods, colas, dairy)."]) + HY("Renvela = no calcium. Fosrenol = chewable. Velphoro = iron.")
    }, [
      Q("uses", "A 60-year-old on dialysis has a phosphate of 7 and a normal calcium. Which binder is preferred?", ["Sevelamer (Renvela)", "Calcium acetate (PhosLo)", "Calcitriol (Rocaltrol)", "Cinacalcet (Sensipar)"], 0, "Non-calcium binders like sevelamer are preferred."),
      Q("uses", "A patient on dialysis can't swallow large pills. Which non-calcium binder is chewable?", ["Lanthanum (Fosrenol)", "Sevelamer (Renagel)", "Calcium acetate (PhosLo)", "Velphoro is the only chewable"], 0, "Lanthanum carbonate is chewable and crushable."),
      Q("uses", "Which phosphate binder is iron-based?", ["Sucroferric oxyhydroxide (Velphoro)", "Lanthanum (Fosrenol)", "Sevelamer (Renvela)", "Calcium carbonate (Tums)"], 0, "Velphoro is sucroferric oxyhydroxide, an iron-based binder.")
    ]),

    Med("med-vitd", "Vitamin D for secondary HPT (calcifediol (Rayaldee), calcitriol (Rocaltrol), doxercalciferol (Hectorol), paricalcitol (Zemplar))", "Replace the active vitamin D failing kidneys can't make and lower PTH", ["CKD Part IV", "AKI Part I"], {
      uses: ul(["<strong>Secondary hyperparathyroidism in CKD</strong>: normalize vitamin D and lower PTH."]) +
        Tbl(["Drug", "Key point"], [
          ["Calcifediol (<strong>Rayaldee</strong>)", "Extended-release vitamin D3 prohormone; <strong>CKD stage 3-4 only</strong>, not ESRD"],
          ["Calcitriol (<strong>Rocaltrol</strong>)", "The potent <strong>active</strong> metabolite (1,25-dihydroxy D), oral or IV"],
          ["Doxercalciferol (<strong>Hectorol</strong>)", "Synthetic; must be <strong>activated by the liver</strong>"],
          ["Paricalcitol (<strong>Zemplar</strong>)", "<strong>Selective for the parathyroid</strong>, less gut and bone effect"]
        ]),
      moa: "<p>The kidney does the second hydroxylation that makes active vitamin D. Failing kidneys can't, so calcium absorption falls and PTH rises; vitamin D therapy restores the signal and suppresses PTH.</p>",
      avoid: ul(["Hypercalcemia and high phosphate (standard teaching).", "Rayaldee in ESRD (stage 5)."]),
      se: ul(["<strong>Hypercalcemia</strong> and hyperphosphatemia (standard teaching); vitamin D toxicity raises phosphate."]),
      pearls: ul(["Calcitriol is what a dialysis patient needs when the kidney can't do the second hydroxylation.", "Paricalcitol is the pick when calcitriol raises calcium (less gut effect)."]) + HY("Rayaldee = stage 3-4. Rocaltrol = active D. Hectorol = liver-activated. Zemplar = parathyroid-selective.")
    }, [
      Q("uses", "A 60-year-old with stage 3 CKD and SHPT is not on dialysis. Which extended-release prohormone fits?", ["Calcifediol (Rayaldee)", "Cinacalcet (Sensipar)", "Paricalcitol (Zemplar)", "Lanthanum (Fosrenol)"], 0, "Rayaldee is for SHPT in CKD stages 3-4, not ESRD."),
      Q("uses", "A patient on dialysis needs the potent active form of vitamin D. Which drug?", ["Calcitriol (Rocaltrol)", "Calcifediol (Rayaldee)", "Ergocalciferol (Drisdol)", "Cholecalciferol alone"], 0, "Calcitriol is the active metabolite the kidney can't make."),
      Q("uses", "Calcitriol raised a dialysis patient's calcium. Which analog acts mainly on the parathyroid?", ["Paricalcitol (Zemplar)", "Doxercalciferol (Hectorol)", "Calcifediol (Rayaldee)", "Calcium acetate (PhosLo)"], 0, "Paricalcitol is parathyroid-selective with less gut and bone effect."),
      Q("moa", "Which vitamin D analog must be activated by the liver?", ["Doxercalciferol (Hectorol)", "Calcitriol (Rocaltrol)", "Paricalcitol (Zemplar)", "Cinacalcet (Sensipar)"], 0, "Doxercalciferol is a synthetic analog activated by the liver.")
    ]),

    Med("med-cinacalcet", "Cinacalcet (Sensipar)", "Calcimimetic that lowers PTH; reserved for persistent SHPT on hemodialysis", ["CKD Part IV", "Electrolytes"], {
      uses: ul(["<strong>Persistent secondary hyperparathyroidism on hemodialysis</strong> despite binders and vitamin D."]),
      moa: "<p>A <strong>calcimimetic</strong>: makes the parathyroid's <strong>calcium-sensing receptors more sensitive</strong>, so the gland senses more calcium and makes less PTH.</p>",
      avoid: ul(["Hypocalcemia (standard teaching)."]),
      se: ul(["<strong>Hypocalcemia</strong> and hypophosphatemia (hungry-bone physiology: the deck lists cinacalcet as a cause of low phosphate)."]),
      pearls: ul(["If medicines fail: parathyroidectomy (3½ glands, or total with forearm autotransplant); watch for hungry bones after."]) + HY("Sensipar: tricks the parathyroid into seeing more calcium → PTH falls.")
    }, [
      Q("uses", "A 60-year-old on hemodialysis has persistent SHPT despite sevelamer and calcitriol. Which drug is next?", ["Cinacalcet (Sensipar)", "Calcifediol (Rayaldee)", "Calcium carbonate (Tums)", "Furosemide (Lasix)"], 0, "Cinacalcet is reserved for persistent SHPT on HD."),
      Q("moa", "How does cinacalcet lower PTH?", ["It sensitizes the parathyroid calcium receptor", "It replaces active vitamin D", "It binds phosphate in the gut", "It destroys the parathyroid"], 0, "As a calcimimetic, it makes the gland respond as if calcium were higher."),
      Q("se", "A patient started cinacalcet and now has tingling around the mouth and a low phosphate. Why?", ["PTH falls fast, so bone takes up calcium and phosphate", "Cinacalcet causes kidney failure", "It raises calcium too high", "It is an allergic reaction"], 0, "Lowering PTH can cause hungry-bone-type hypocalcemia and hypophosphatemia.")
    ])
  ]);
}());
