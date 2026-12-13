/* Exam review · CKD (Gulczinski, Part IV) · LOs 12-21 + sections. */
(function () {
  "use strict";
  var Q = Review.Q, S = Review.S, P = Review.P, C = "ckd";

  Review.lo(C, 12, [
    Q("Comfort care for a patient who declines dialysis?", "Stop nonessential meds and lab draws; hydration is fine", ["Continue all labs daily", "Start new preventive medications", "Restrict all fluids completely"], "Focus on comfort."),
    Q("Role of hospice?", "Support the patient and family and ease pain and dying with medications", ["Start hemodialysis at home with a hospice nurse", "Arrange an urgent kidney transplant", "Provide only legal and financial services"], "Comfort focus."),
    Q("Should hydration be withheld in comfort care?", "No; hydration is acceptable", ["Yes, always", "Only fluids by IV", "Only on weekends"], "Per the lecture.")
  ]);

  Review.lo(C, 13, [
    Q("When do uremic complications start?", "Late in stage 3", ["Stage 1", "Only on dialysis", "Stage 2"], "From inflammation, electrolytes, vascular stress, toxins."),
    Q("What share of CKD deaths does CAD cause or contribute to?", "Over half", ["Under 5%", "About 10%", "None"], "Leading cause."),
    Q("Why is CAD so common in CKD?", "Inflammation, high triglycerides, vascular stress, comorbidities, undertreatment", ["Low blood pressure and slow heart rates in most patients", "High HDL levels that block coronary flow", "Excess exercise causing plaque rupture"], "Multifactorial."),
    Q("What does secondary hyperparathyroidism do to the heart?", "Calcifies valves and the pericardium", ["Thickens the septum only", "Causes myocarditis", "Dilates the aorta"], "Vascular calcification."),
    Q("Uremic pericarditis findings?", "Pleuritic chest pain, fever, friction rub, overload signs", ["Crushing exertional pain relieved by rest", "Tearing pain radiating to the back", "Palpitations only"], "Dialysis indication."),
    Q("Why is heart failure common in CKD?", "CAD, LVH, fluid retention, anemia, AV access shunt", ["Low blood pressure and slow heart rate", "Excess exercise and a high-protein diet", "High HDL and low triglycerides"], "Many contributors."),
    Q("How does an AV fistula contribute to heart failure?", "It shunts blood, raising cardiac workload", ["It lowers cardiac output", "It causes valve disease", "It has no effect"], "High-output state."),
    Q("HF treatment in CKD?", "ACEi/ARB and diuretics, checking K and creatinine after changes", ["Avoid all diuretics because they harm the kidney", "NSAIDs for symptoms and fluid loading", "High-sodium diet to support blood pressure"], "Higher diuretic doses needed."),
    Q("Why do CKD patients need higher diuretic doses?", "Less drug reaches the tubule with low GFR", ["They absorb more drug", "Their liver clears it faster", "They are resistant to all drugs"], "Delivery-limited."),
    Q("Blood pressure target in a CKD patient with heart disease?", "≤130/80 with nephroprotective drugs", ["≤160/100 with any drug class", "≤150/90 with beta-blockers first", "≤110/60 with maximal diuretics"], "ACEi/ARB.")
  ]);

  Review.lo(C, 14, [
    Q("Early CNS effects of uremia?", "Cognitive decline, memory problems, insomnia, reduced DTRs and vibration sense", ["Seizures and coma from the start of stage 3", "Sudden hemiparesis with facial droop and aphasia", "Resting tremor, rigidity and a shuffling gait"], "Falls risk."),
    Q("Late CNS effects of uremia?", "Irritability, asterixis, lethargy, encephalopathy, seizures", ["Improved memory and sharper attention", "Hyperreflexia alone, without mental changes", "Ptosis and double vision late in the day"], "Dialysis indication."),
    Q("Peripheral neuropathy pattern in uremia?", "Stocking-glove paresthesias, restless legs, foot drop", ["Facial nerve palsy with drooping mouth", "Proximal weakness of hips and shoulders", "A single nerve lesion at the elbow"], "Plus autonomic neuropathy."),
    Q("Asterixis in a CKD patient suggests?", "Uremic encephalopathy", ["Hypoglycemia", "Stroke", "Normal finding"], "Flapping tremor.")
  ]);

  Review.lo(C, 15, [
    Q("GI symptoms of uremia?", "Metallic taste, nausea, anorexia, weight loss, gastritis, GI bleeding", ["Constipation only, without nausea or appetite change", "Watery diarrhea with fever and abdominal cramps", "Increased appetite with weight gain and bloating"], "Bleeding with platelet dysfunction."),
    Q("Why are uremic patients prone to GI bleeding?", "Gastritis/PUD plus platelet dysfunction", ["Low platelet count", "Vitamin K excess", "High hemoglobin"], "Platelets don't work well."),
    Q("Which skin and nail picture fits long-standing uremia?", "Yellowish color, severe pruritus with excoriations, nail changes", ["Malar rash, photosensitivity and oral ulcers", "Silvery plaques on the elbows and knees", "Patchy depigmentation of the hands and face"], "Brown distal nail bed, splinter hemorrhages."),
    Q("Classic uremic nail change?", "Brown distal nail bed (half-and-half nails)", ["Clubbing of all ten fingers", "Spoon-shaped nails (koilonychia)", "Pitting of the nail plate"], "Plus splinter hemorrhages and pallor.")
  ]);

  Review.lo(C, 16, [
    Q("What causes nephrogenic systemic fibrosis?", "Gadolinium MRI contrast in CKD", ["Iodinated CT contrast", "Aminoglycosides", "Sunlight exposure"], "Gadolinium activates fibroblasts."),
    Q("NSF pathophysiology?", "Gadolinium abnormally activates fibroblasts and macrophages", ["Immune complexes in skin vessels", "Bacterial skin infection", "Vitamin D excess"], "Fibrosis."),
    Q("NSF skin pattern?", "Symmetric indurated plaques starting at ankles, legs, feet and hands, moving proximally", ["A facial rash with malar distribution that spares the arms and legs", "A single scaly plaque on the trunk that slowly enlarges over months", "Tense blisters on the palms and soles that rupture and crust"], "Head spared."),
    Q("Early NSF is often mistaken for?", "Cellulitis (from edema)", ["Psoriasis (from scaling)", "Eczema (from itching)", "Lupus (from a rash)"], "Early edema."),
    Q("Which organs besides skin can NSF involve?", "Muscle, fascia, lungs, heart", ["Liver and spleen only", "Brain only", "Bone marrow only"], "Systemic fibrosis."),
    Q("How is NSF diagnosed?", "Skin biopsy weeks to months after exposure", ["Blood culture", "Serum gadolinium level", "Chest x-ray"], "Chronic course."),
    Q("NSF treatment?", "No known treatment", ["Antibiotics", "Steroids cure it", "Dialysis cures it"], "Prevention is everything."),
    Q("NSF prevention?", "Avoid gadolinium when GFR is below about 30-44; use safer agents", ["Give gadolinium with extra IV fluids to flush it out", "Use a double dose of gadolinium for better images", "Give steroids before gadolinium to block fibrosis"], "eGFR valid only with stable creatinine.")
  ]);

  Review.lo(C, 17, [
    Q("Three anemias of uremia?", "Low EPO, iron deficiency, anemia of chronic inflammation", ["B12, folate and copper deficiency", "Sickle cell, thalassemia, G6PD", "Hemolytic, aplastic, sideroblastic"], "Often overlap."),
    Q("Role of hepcidin in CKD anemia?", "High hepcidin traps iron so it can't be used", ["Low hepcidin wastes iron", "Hepcidin makes EPO", "Hepcidin has no role"], "Functional iron deficiency."),
    Q("Other mechanisms of CKD anemia?", "True iron loss, inflammatory suppression, shorter RBC life", ["Too much erythropoietin from the kidney", "Excess iron absorption from the gut", "Polycythemia from chronic hypoxia"], "Multifactorial."),
    Q("Why do uremic patients bleed?", "Platelet dysfunction (poor adhesion and aggregation from high BUN)", ["A low platelet count from marrow suppression", "Excess vitamin K blocking the clotting cascade", "High fibrinogen levels from inflammation"], "Count is often normal.")
  ]);

  Review.lo(C, 18, [
    Q("Two ESAs in common use?", "Epoetin alfa (Epogen, Procrit) and darbepoetin alfa (Aranesp)", ["Filgrastim (Neupogen) and pegfilgrastim (Neulasta)", "Iron sucrose (Venofer) and ferumoxytol (Feraheme)", "Romiplostim (Nplate) and eltrombopag (Promacta)"], "Know brand and generic."),
    Q("Epogen and Procrit are brands of?", "Epoetin alfa", ["Darbepoetin alfa", "Filgrastim", "Iron sucrose"], "Same drug, two brands."),
    Q("Aranesp is?", "Darbepoetin alfa", ["Epoetin alfa", "Romiplostim", "Ferumoxytol"], "Longer-acting ESA."),
    Q("Why give iron with an ESA?", "To overcome hepcidin resistance and support new RBCs", ["To lower blood pressure", "To prevent seizures", "To reduce the ESA dose to zero"], "Monitor iron studies."),
    Q("When to start an ESA?", "Hgb below 10 after other causes are excluded", ["Hgb below 13 in any CKD patient", "Any hemoglobin at CKD diagnosis", "Hgb below 7 only, after transfusion"], "Rule out other anemias."),
    Q("Upper Hgb target on an ESA?", "Keep under 11", ["Keep over 13", "Keep at 15", "No limit"], "Higher targets increase harm."),
    Q("ESA monitoring?", "Hemoglobin weekly and iron studies before and during", ["Hemoglobin once a year at the annual visit", "No monitoring once the dose is set", "Blood pressure only, no lab checks"], "Avoid rapid rise."),
    Q("ESA black box warnings?", "Death, CV events and stroke at Hgb ≥11; thrombosis with rapid rise; tumor progression", ["Hypoglycemia, liver failure and pancreatitis at any hemoglobin", "Hearing loss and vision changes with long-term use", "Pancreatitis, kidney stones and gout at high doses"], "Target low."),
    Q("ESA adverse effects?", "Hypertension and seizures", ["Hypotension and diarrhea", "Hyperkalemia only", "Rash only"], "Hold if hypertensive urgency."),
    Q("Patient on epoetin with BP 196/118. What do you do?", "Hold the ESA until BP is controlled", ["Double the ESA dose to fix the anemia", "Add IV iron and continue the ESA", "Ignore the BP and continue as planned"], "Hypertensive urgency.")
  ]);

  Review.lo(C, 19, [
    Q("Mechanism of secondary hyperparathyroidism in CKD?", "Phosphate retained, calcium lost, less calcitriol → PTH rises", ["PTH tumor making excess hormone", "Low phosphate, high calcium", "Vitamin D excess"], "Parathyroid hyperplasia."),
    Q("Why does CKD lower calcium?", "Less 1,25-vitamin D means less gut calcium absorption; phosphate binds calcium", ["Calcium is lost in stool from diarrhea", "Excess PTH", "High dietary calcium"], "Both mechanisms."),
    Q("What is renal osteodystrophy?", "Bone disease of CKD: pain, osteomalacia, fractures, metastatic calcification", ["Kidney stones forming from calcium oxalate", "Osteoporosis caused only by steroid use", "Primary bone cancer spreading to the kidney"], "Adynamic bone possible."),
    Q("SHPT labs?", "Low calcium, high PTH, phosphate >5.5", ["High calcium, low PTH", "Low phosphate, high calcium", "Normal labs"], "Correct calcium for albumin."),
    Q("When to start dietary phosphate restriction?", "Late stage 3b", ["Stage 1", "Only on dialysis", "Never"], "Prevention."),
    Q("High-phosphate foods to limit?", "Colas, beer, dairy, organ meats, sardines, chocolate, pizza", ["Apples, white rice, lettuce and cucumbers", "Plain water, herbal tea and black coffee", "Egg whites, olive oil and fresh berries"], "Per the lecture."),
    Q("When is parathyroidectomy done?", "When medical therapy fails", ["At CKD diagnosis", "Never", "Before diet change"], "Subtotal or total with autotransplant."),
    Q("Surgical options for SHPT?", "Subtotal (3½ gland) or total parathyroidectomy with forearm autotransplant", ["Total thyroidectomy with lifelong levothyroxine replacement", "Bilateral adrenalectomy with steroid replacement", "Bilateral nephrectomy before transplant listing"], "Leave some tissue."),
    Q("What is hungry bone syndrome after parathyroidectomy?", "Bone keeps taking up calcium as PTH drops, causing hypocalcemia for days", ["Calcium stays high for weeks after the glands are removed", "Bone breaks down quickly, raising calcium and phosphate", "Kidney stones form from the sudden calcium release"], "Monitor calcium.")
  ]);

  Review.lo(C, 20, [
    Q("Treatment order for SHPT?", "Diet → phosphate binders → vitamin D → calcimimetic → surgery", ["Surgery → diet → binders", "Calcimimetic → surgery → diet", "Vitamin D → surgery → binders"], "Stepwise."),
    Q("How are phosphate binders taken?", "With meals, to bind dietary phosphate", ["At bedtime", "Once weekly", "On an empty stomach"], "Gut action."),
    Q("PhosLo is which kind of binder?", "Calcium-containing (calcium acetate)", ["Non-calcium (sevelamer)", "Lanthanum-based", "Iron-based"], "Watch calcium."),
    Q("Which binders are non-calcium?", "Sevelamer (Renvela/Renagel), lanthanum (Fosrenol), Velphoro", ["PhosLo and calcium carbonate", "Calcitriol and paricalcitol", "Cinacalcet only"], "No calcium load."),
    Q("Which binder must be chewed?", "Lanthanum (Fosrenol)", ["Sevelamer", "Calcium acetate", "Cinacalcet"], "Chewable tablets."),
    Q("Rayaldee (calcifediol)?", "Extended-release vitamin D3 prohormone for CKD 3-4, not ESRD", ["Active vitamin D for ESRD only", "Calcimimetic", "Phosphate binder"], "Needs kidney activation."),
    Q("Rocaltrol is?", "Calcitriol, active vitamin D", ["Calcifediol, a prohormone", "Cinacalcet", "Sevelamer"], "No activation needed."),
    Q("Hectorol (doxercalciferol) needs activation where?", "Liver", ["Kidney", "Skin", "Gut"], "Then works in ESRD."),
    Q("Zemplar (paricalcitol) feature?", "Vitamin D analog targeting the parathyroid with less gut/bone effect", ["Calcium-containing phosphate binder taken with meals", "Calcimimetic that sensitizes the calcium receptor", "Iron supplement given with each dialysis session"], "Less hypercalcemia."),
    Q("Sensipar (cinacalcet) mechanism?", "Calcimimetic: sensitizes the parathyroid calcium receptor to lower PTH", ["Phosphate binder: binds dietary phosphate in the gut", "Active vitamin D: raises gut calcium absorption", "Aldosterone blocker: lowers potassium excretion"], "For persistent SHPT on HD."),
    Q("When is Sensipar used?", "Persistent SHPT on hemodialysis", ["Stage 1 CKD", "Hypoparathyroidism", "Low phosphate"], "After binders and vitamin D.")
  ]);

  Review.lo(C, 21, [
    Q("PhosLo = ?", "Calcium acetate", ["Sevelamer", "Lanthanum carbonate", "Cinacalcet"], "Calcium binder."),
    Q("Renvela / Renagel = ?", "Sevelamer", ["Calcium acetate", "Calcitriol", "Lanthanum"], "Non-calcium binder."),
    Q("Fosrenol = ?", "Lanthanum carbonate", ["Sevelamer", "Calcium acetate", "Calcifediol"], "Chewable."),
    Q("Rocaltrol = ?", "Calcitriol", ["Paricalcitol", "Calcifediol", "Cinacalcet"], "Active vitamin D."),
    Q("Sensipar = ?", "Cinacalcet", ["Calcitriol", "Sevelamer", "Paricalcitol"], "Calcimimetic."),
    Q("Calcium acetate brand?", "PhosLo", ["Renvela", "Fosrenol", "Sensipar"], "Calcium binder."),
    Q("Sevelamer brands?", "Renvela / Renagel", ["PhosLo", "Fosrenol", "Rocaltrol"], "Non-calcium."),
    Q("Cinacalcet brand?", "Sensipar", ["Rocaltrol", "Zemplar", "Renagel"], "Calcimimetic."),
    Q("Calcitriol brand?", "Rocaltrol", ["Sensipar", "Rayaldee", "Hectorol"], "Active D."),
    Q("Lanthanum brand?", "Fosrenol", ["Renvela", "PhosLo", "Velphoro"], "Chewable binder.")
  ]);

  Review.add(C, "tx", [
    Q("Diabetic with eGFR 50 and A3 albuminuria. Kidney-protective drugs?", "ACE inhibitor or ARB plus SGLT2 inhibitor", ["Beta-blocker plus calcium channel blocker", "Loop diuretic plus thiazide only", "No drugs until stage 4"], "Both for A2-A3.", 4),
    Q("CKD stage 4, rising PTH and phosphate 6.2. First step?", "Low-phosphate diet, then a phosphate binder with meals", ["Parathyroidectomy now", "Cinacalcet first", "Calcium supplements at bedtime"], "Stepwise.", 20),
    Q("ESRD on HD with persistent high PTH despite binders and vitamin D. Next?", "Cinacalcet (Sensipar)", ["Rayaldee", "Stop all binders", "Calcium supplement"], "Calcimimetic.", 20),
    Q("CKD 4, Hgb 9.2, iron studies low. Plan?", "Replete iron, then start an ESA if Hgb stays <10, target <11", ["Start an ESA now and target a hemoglobin of 13", "Transfuse to a hemoglobin of 12 every month", "No treatment, since CKD anemia is expected"], "Iron first.", 18),
    Q("CKD with K 6.6 and peaked T waves. Plan?", "IV calcium gluconate, insulin plus glucose, then binder or HD", ["Kayexalate alone and recheck in the morning", "Oral sodium bicarbonate alone at home", "Recheck tomorrow; no treatment tonight"], "Stabilize, shift, remove.", 3),
    Q("CKD with K 5.8, no ECG changes. Plan?", "GI binder (Kayexalate or Lokelma) and diet review", ["IV calcium and insulin", "Emergency dialysis", "No action"], "Mild hyperkalemia.", 3),
    Q("CKD with worsening metabolic acidosis. Plan?", "Oral sodium bicarbonate", ["IV HCl", "Acetazolamide", "Loop diuretic only"], "Replace bicarbonate.", 2),
    Q("ESRD on HD with uremic pericarditis. Plan?", "Intensify dialysis", ["NSAIDs and discharge", "Steroids alone", "Antibiotics alone"], "Uremic indication.", 13),
    Q("PD patient with cloudy effluent and abdominal pain. Plan?", "Broad IV antibiotics incl. Pseudomonas, then intraperitoneal 2-3 weeks, plus antifungal prophylaxis", ["Oral amoxicillin for 5 days at home, then resume PD without any changes", "Stop PD forever and switch to HD without any testing or treatment", "Observation only, since cloudy effluent usually clears on its own"], "PD peritonitis.", 7),
    Q("Stage 4 CKD needs an MRI. Plan to prevent NSF?", "Avoid gadolinium or use a safer agent; consider other imaging", ["Use a double dose of gadolinium for clarity", "Give steroids before the scan to block NSF", "Dialyze before every MRI, then use any agent"], "No known cure.", 16),
    Q("Stage 4 CKD in a 55-year-old. Access planning?", "Protect the non-dominant arm, vein mapping, refer for AV fistula", ["Use the arm for IVs and labs", "Wait for urgent dialysis", "Place a femoral catheter now"], "Fistula needs ~100 days.", 5),
    Q("ESRD patient declines dialysis with capacity. Plan?", "Respect the choice; comfort care and hospice", ["Start dialysis anyway", "Ask a court to order dialysis", "Stop all communication"], "Autonomy.", 11),
    Q("Post-parathyroidectomy calcium falling for days. Plan?", "Calcium (and calcitriol) replacement for hungry bones", ["Phosphate binders only", "Stop calcium", "Cinacalcet"], "Bone soaking up calcium.", 19),
    Q("Heart failure with CKD 3b. Diuretic dosing?", "Higher loop diuretic doses, checking K and creatinine", ["Standard low doses, as in normal kidneys", "Avoid diuretics to protect kidney function", "Thiazide only, since loops don't work in CKD"], "Delivery-limited.", 13)
  ]);

  Review.add(C, "wu", [
    Q("How is CKD staged?", "eGFR (G1-G5) plus albumin-to-creatinine ratio (A1-A3)", ["Serum creatinine alone", "Urine output", "Hemoglobin and potassium"], "E.g., G3bA2.", 1),
    Q("CKD patient with sudden creatinine rise. Look for?", "Low perfusion, obstruction, infection, nephrotoxins", ["Normal aging, which can't be reversed", "Weather changes and seasonal variation", "Nothing; CKD declines at a fixed rate"], "Reversible causes.", 4),
    Q("CKD with Hgb 9. Before an ESA, what must be done?", "Exclude other causes and check iron studies", ["Start ESA immediately", "Transfuse", "Bone marrow biopsy"], "Iron deficiency common.", 18),
    Q("SHPT lab pattern?", "Low calcium, high phosphate, high PTH", ["High calcium, low phosphate, high PTH", "Low PTH", "Normal phosphate"], "Tertiary has high Ca, low phos.", 19),
    Q("Post-transplant patient with high calcium, low phosphate, high PTH. Diagnosis?", "Tertiary hyperparathyroidism", ["Secondary hyperparathyroidism", "Hypoparathyroidism", "Vitamin D deficiency"], "Autonomous glands.", 9),
    Q("PD peritonitis confirmation?", "Effluent WBC >100 with >50% neutrophils or positive culture", ["Serum WBC above 12 on its own", "Cloudy urine on a dipstick", "Fever alone, without other findings"], "Cloudy bag.", 7),
    Q("Suspected NSF. Diagnostic test?", "Skin biopsy", ["Serum gadolinium", "CK level", "ANA"], "Weeks to months after exposure.", 16),
    Q("High K in a CKD patient with no ECG change. First step?", "Repeat to rule out hemolysis", ["Start dialysis", "Give calcium", "Add spironolactone"], "Pseudohyperkalemia.", 3),
    Q("Teenager with CKD. Most likely causes?", "Polycystic kidney disease or glomerulonephritis", ["Diabetes or hypertension", "Stones or obstruction", "Lupus only"], "Children differ.", 1),
    Q("When is biopsy indicated in CKD?", "Cause unclear", ["Every patient", "Only stage 1", "Never"], "Most diagnoses are clinical.", 1)
  ]);

  Review.add(C, "lhf", [
    Q("US adults with CKD?", "~1 in 7", ["~1 in 50", "~1 in 3", "~1 in 100"], "Most unaware.", 1),
    Q("Top two adult CKD causes?", "DM and HTN", ["PKD and GN", "Stones and UTI", "Lupus and HIV"], "Diabetes first.", 1),
    Q("Top two pediatric CKD causes?", "PKD and GN", ["DM and HTN", "Stones and UTI", "Obesity and asthma"], "Under 18.", 1),
    Q("Best predictor that CKD will progress?", "Proteinuria", ["Age", "Potassium", "Hemoglobin"], "Albuminuria.", 1),
    Q("Stage 3b GFR?", "30-44", ["45-59", "15-29", "60-89"], "Symptoms start.", 1),
    Q("CKD BP goal (quick)?", "≤130/80", ["≤140/90", "≤120/70", "≤150/90"], "2-3 drugs.", 4),
    Q("Refer to nephrology around GFR?", "40", ["90", "10", "60"], "Stage 3b.", 4),
    Q("Best access?", "AV fistula", ["AV graft", "Tunneled catheter", "Femoral catheter"], "Lowest everything.", 5),
    Q("Fistula maturation?", "~100 days", ["~1 day", "~1 week", "~1 year"], "Plan early.", 5),
    Q("1 kg gained = ?", "1 L to remove", ["100 mL", "10 L", "500 mL"], "HD fluid goal.", 6),
    Q("PD's top two complications?", "Peritonitis and hernia", ["Steal and aneurysm", "Clot and bleed", "Hypoglycemia and seizures"], "Peritonitis → switch.", 7),
    Q("RRT with lowest mortality?", "Transplant", ["HD", "PD", "Home HD"], "Lowest mortality.", 9),
    Q("Most expensive RRT?", "Hemodialysis", ["Transplant", "PD", "Conservative care"], "Per year.", 10),
    Q("Medicare covers ESRD at?", "80%", ["100%", "50%", "20%"], "Supplement covers rest.", 10),
    Q("ESA Hgb ceiling?", "<11", ["<13", "<15", "None"], "Black box.", 18),
    Q("Epogen/Procrit generic?", "Epoetin alfa", ["Darbepoetin", "Filgrastim", "Iron sucrose"], "ESA.", 18),
    Q("Aranesp generic?", "Darbepoetin alfa", ["Epoetin alfa", "Romiplostim", "Pegfilgrastim"], "ESA.", 18),
    Q("NSF trigger?", "Gadolinium", ["Iodinated contrast", "Barium", "Technetium"], "MRI contrast.", 16),
    Q("Uremic bleeding mechanism?", "Platelet dysfunction", ["Low platelet count", "Vitamin K excess", "High fibrinogen"], "High BUN.", 17),
    Q("Sensipar generic?", "Cinacalcet", ["Calcitriol", "Sevelamer", "Lanthanum"], "Calcimimetic.", 21)
  ]);

  Review.patient(C, P("Diabetic with rising creatinine", "A 62-year-old with type 2 diabetes and hypertension has eGFR 38 and urine albumin-to-creatinine ratio 450 mg/g.", [
    S("Staging", "", "CKD stage?", "G3b A3", ["G3a A2", "G4 A1", "G2 A3"], "eGFR 30-44, ACR >300."),
    S("Treatment", "", "Kidney-protective drugs?", "ACEi or ARB plus SGLT2 inhibitor", ["Beta-blocker plus CCB only", "Loop diuretic only", "No drugs until stage 4"], "Both for A3."),
    S("Goals", "", "BP and A1c goals?", "BP ≤130/80, A1c 7%", ["BP ≤150/90, A1c 9%", "BP ≤110/60, A1c 5%", "No goals"], "Per the lecture."),
    S("Referral", "", "Referral?", "Nephrology now (GFR near 40)", ["Not until GFR <10", "Only if symptomatic", "Never"], "Stage 3b."),
    S("Diet", "", "Diet changes?", "Limit sodium, potassium and phosphorus", ["High-protein, high-potassium diet", "Unlimited sodium", "Calcium restriction only"], "CKD diet.")
  ], 4));

  Review.patient(C, P("Tired and itchy on stage 4", "A 70-year-old with CKD stage 4 is tired and itchy. Hgb 8.9, calcium 7.9, phosphate 6.4, PTH high.", [
    S("Anemia work-up", "", "Before an ESA, what must you check?", "Iron studies and other causes", ["Bone marrow biopsy", "Nothing", "ANA"], "Iron deficiency is common."),
    S("Anemia treatment", "Ferritin low.", "Plan?", "Replete iron, then ESA if Hgb stays <10; target <11", ["Start an ESA right away and target Hgb 13", "Transfuse to a hemoglobin of 12 each month", "No treatment; anemia of CKD is harmless"], "Black box at ≥11."),
    S("Bone disease", "", "Mineral diagnosis?", "Secondary hyperparathyroidism", ["Tertiary hyperparathyroidism", "Primary hyperparathyroidism", "Hypoparathyroidism"], "Low Ca, high phos, high PTH."),
    S("Treatment", "", "First treatment for phosphate?", "Low-phosphate diet and a binder with meals", ["Calcimimetic first", "Parathyroidectomy", "Calcium at bedtime"], "Stepwise."),
    S("Drug choice", "Calcium is now 10.4.", "Which binder?", "Sevelamer (Renvela)", ["Calcium acetate (PhosLo)", "Calcium carbonate", "Calcitriol"], "Non-calcium binder."),
    S("Planning", "", "Other stage 4 planning?", "Discuss RRT options, protect an arm, refer for access and transplant", ["Wait until uremic", "Place a femoral catheter now", "No planning yet"], "Stage 4 is the time.")
  ], 20));

  Review.patient(C, P("Cloudy dialysis bag", "A 48-year-old on overnight PD has abdominal pain and a cloudy drain bag.", [
    S("Diagnosis", "Effluent WBC 640, 85% neutrophils.", "Diagnosis?", "PD peritonitis", ["Hernia", "Pleural effusion", "Normal effluent"], ">100 WBC with >50% PMNs."),
    S("Treatment", "", "Treatment?", "Broad IV antibiotics incl. Pseudomonas, then intraperitoneal 2-3 weeks, plus fluconazole or nystatin", ["Oral amoxicillin for 5 days at home, with no antifungal coverage needed", "Observation only, since most peritonitis clears without antibiotics", "High-dose steroids to calm the peritoneal inflammation and pain"], "Per the lecture."),
    S("Prevention", "", "Prevention going forward?", "Catheter technique review, home visit, mupirocin at exit site", ["Stop all exit-site hygiene to avoid irritation", "Swim daily to keep the catheter clean", "Skip exit care on dialysis days"], "Technique."),
    S("Outcome", "", "If peritonitis keeps recurring?", "Switch to hemodialysis", ["Continue PD regardless", "Stop dialysis", "Add more glucose"], "Main reason for switching.")
  ], 7));
})();
