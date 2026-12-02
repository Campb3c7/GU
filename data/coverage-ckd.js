/* Coverage map: Chronic Kidney Disease (Gulczinski, AKI & CKD Parts III-IV). Objectives verbatim; sub-objectives =
   exam-testable points. Slides: "III n" = Part III deck (ckd-part-3), "IV n" = Part IV deck (ckd-part-4).
   Epidemiology and cost ranking ARE in this lecture's LOs (1, 10), so those numbers are fair game here.
   Only append sub-objectives (ids are progress keys). */
(function () {
  "use strict";
  var O = QuestionsHub.O, U = QuestionsHub.U;
  QuestionsHub.lecture({
    id: "ckd", title: "Chronic Kidney Disease (CKD)", short: "CKD", by: "Gulczinski",
    decks: { III: "ckd-part-3", IV: "ckd-part-4" },
    objectives: [
      O(1, "List the two most common causes of CKD in adults and in children under 18. Recall the epidemiology of CKD in the United States.", [
        U(1, "AKI becomes CKD after 3 months; CKD is progressive and irreversible, often to ESRD", "III 2"),
        U(2, "Prevalence: about 1 in 7 US adults (15%); common in diabetes and hypertension; most people with CKD don't know it", "III 2-3, 6"),
        U(3, "Proteinuria is the strongest predictor of CKD progression; CKD is a top-10 cause of death", "III 3"),
        U(4, "Who: highest incidence over 65; African Americans 3-4× (hypertension); women have more CKD but men more ESRD", "III 4-5"),
        U(5, "Staging by eGFR: G1 >90, G2 60-89, G3a 45-59, G3b 30-44, G4 15-29, G5 <15 or dialysis; stage 3+ is clinically significant", "III 7"),
        U(6, "Albuminuria staging by spot albumin-to-creatinine ratio (A1, A2, A3) combined with G stage (e.g. G3aA1)", "III 8"),
        U(7, "Adult causes: diabetes and hypertension first; others: glomerular disease, ADPKD, tubulointerstitial, vascular, infections, drugs, obstruction", "III 12"),
        U(8, "Children under 18: polycystic kidney disease and glomerulonephritis most common", "III 13"),
        U(9, "Biopsy only when the cause is unclear; CKD is an independent cardiovascular risk factor", "III 14"),
        U(10, "ESRD prognosis: minorities and low-income patients more affected; CVD the main cause of death, then sepsis and stroke; ASCVD risk several-fold higher", "IV 49-50")
      ]),
      O(2, "Describe the symptoms and physical exam findings that will be present initially and as CKD progresses.", [
        U(1, "Mostly silent until stage 3b-4; first symptoms mild and nonspecific", "III 6, 14"),
        U(2, "General and GI: malaise, fatigue, anorexia, nausea, metallic taste, hiccups", "III 15"),
        U(3, "Skin: sallow/yellow discoloration, easy bruising, severe itching", "III 15"),
        U(4, "Neuro: cognitive deficits, irritability, restless legs, clonus, asterixis, rarely coma", "III 16"),
        U(5, "Cardiovascular: volume overload (rales, edema, cardiomegaly), pericarditis with friction rub", "III 16"),
        U(6, "Endocrine and immune effects: low estrogen/progesterone with anovulation, low testosterone with impotence, rare pregnancy; relative immunosuppression", "IV 20-21"),
        U(7, "Metabolic: insulin needs change (less clearance, more resistance) with more hypoglycemia; high triglycerides; hypothyroidism more common; worsening metabolic acidosis treated with oral sodium bicarbonate", "IV 22-24")
      ]),
      O(3, "Describe why CKD patients are vulnerable to fluid overload, edema, hyperkalemia, and hyponatremia.", [
        U(1, "Surviving nephrons hyperfilter; rising glomerular pressure causes progressive sclerosis", "III 17"),
        U(2, "Advanced CKD can't make enough bicarbonate or excrete enough acid, potassium or water → acidosis, hyperkalemia, volume overload", "III 18"),
        U(3, "Hyponatremia comes from dilution in hypervolemia", "III 18"),
        U(4, "Albuminuria (A2-A3) causes peripheral edema: low-sodium diet, compression, leg elevation, diuretics, watch for stasis ulcers", "III 10"),
        U(5, "Hyperkalemia: significant >5.5 or symptomatic; rule out a hemolyzed sample first", "IV 46"),
        U(6, "Mild asymptomatic hyperkalemia → GI binder: Kayexalate (sodium polystyrene, nonselective, colon, cheap) or Lokelma (sodium zirconium cyclosilicate, selective, fast, costly)", "IV 46-47"),
        U(7, "K >6 or symptomatic: IV calcium gluconate (membrane), insulin + glucose (shift), then binder or HD; correcting acidemia helps", "IV 48")
      ]),
      O(4, "List the general measures that are used to slow the progression of CKD.", [
        U(1, "Treat diseases causing albuminuria (DM, HTN, lupus, amyloidosis)", "III 9"),
        U(2, "A1 albuminuria: RAAS inhibitor if hypertensive, SGLT-2 inhibitor if diabetic; A2-A3: both, regardless of HTN or DM", "III 9-10"),
        U(3, "Goals of CKD care: slow progression, fix reversible causes, treat complications, prepare for RRT", "III 19"),
        U(4, "Diet: restrict sodium, potassium, phosphorus; fluid restriction if overloaded; A1c goal 7%", "III 20"),
        U(5, "BP goal ≤130/80, usually 2-3 drugs; ACE inhibitors and ARBs are nephroprotective", "III 21"),
        U(6, "Reversible causes of sudden worsening: low perfusion (hypotension or severe HTN), obstruction, infection, nephrotoxins (including diuretics and ACEi/ARB)", "III 22"),
        U(7, "Refer to nephrology as GFR approaches 40 (stage 3b); start the RRT conversation in stage 4; access and transplant referral if progressing in stage 4", "III 23-25")
      ]),
      O(5, "Compare and contrast the three types of vascular access for hemodialysis with regards to the technique of creation, the immediacy of use, primary and secondary failure rates, complications, overall cost, and impact on morbidity and mortality of the HD patient.", [
        U(1, "Tunneled central venous catheter: placed in hours (IR, ultrasound), Dacron cuff blocks skin bacteria; infection is the major complication; short-term only", "III 31-33, 44"),
        U(2, "Non-tunneled temporary catheter: any clinician who places central lines; for a few emergent treatments or during bacteremia; highest infection risk", "III 34, 44"),
        U(3, "Tunneled femoral catheter: last resort; can fall out and bleed; long", "III 35"),
        U(4, "AV graft: synthetic PTFE between artery and vein; usable within weeks; more failure from thrombosis, infection, steal, aneurysm", "III 36-39"),
        U(5, "AV fistula: native vein sewn to an artery by a vascular surgeon; needs about 100 days to mature; high primary failure but low secondary failure", "III 40-43"),
        U(6, "Fistula is best overall: lowest infection, lowest long-term cost, lowest morbidity and mortality", "III 43; IV 54"),
        U(7, "Vascular steal (distal ischemia) and aneurysm defined", "III 39, 43"),
        U(8, "Planning: protect the likely arm in stage 4, vein mapping, place access as distal as possible (later ones go proximal)", "III 45-46")
      ]),
      O(6, "Describe the process of how hemodialysis and peritoneal dialysis are done.", [
        U(1, "HD does 48-72 h of kidney work in about 4 h: blood out the arterial side, through the machine, back the venous side", "III 30, 48"),
        U(2, "Dialyzer: porous capillary tubes with pores smaller than albumin; dialysate outside; toxins diffuse out", "III 47, 49"),
        U(3, "Countercurrent flow keeps the gradient along the whole filter; dialysate potassium and bicarbonate can be adjusted", "III 50"),
        U(4, "Transmembrane pressure drives convection (solvent drag) in addition to diffusion", "III 52-53"),
        U(5, "Fluid removal: weight gained since the last session = liters to remove (1 kg = 1 L); target 2-3 kg between sessions with a 1200 mL/day fluid limit", "III 54"),
        U(6, "PD types: CAPD (manual exchanges 4-6 times a day) vs CCPD (machine cycles overnight, more common); needs a surgical PD catheter", "III 62-63"),
        U(7, "PD process: dialysate instilled, dwell, drain; wastes diffuse from peritoneal capillaries", "III 64"),
        U(8, "Higher glucose dialysate (1.5% to 4.25%) pulls off more water; some glucose is absorbed", "III 65")
      ]),
      O(7, "Compare and contrast the patient experience for in-center HD, home HD, and PD, the advantages, complications, and side effects of each.", [
        U(1, "In-center HD: 3 times a week, 4-5 h, two needle sticks; nurses do it and help is close; fixed schedule, transport, strict diet and fluid limits", "III 55-57"),
        U(2, "Home HD: 1-2 h, 5-7 days a week; needs a trained partner, weeks of training, storage; fewer restrictions, better BP and SHPT control", "III 58-60"),
        U(3, "HD adverse effects: leg cramps, hypotension (dizziness, nausea, chest pain), exhaustion after treatment", "III 61"),
        U(4, "PD advantages: short training, independence and work, fewer diet limits, keeps residual renal function longer, no needles, gentle (good for frail patients)", "III 66-67"),
        U(5, "PD disadvantages: membrane wears out with hypertonic glucose, volume overload as residual function falls, albumin loss (watch nutrition), clean home and good technique needed", "III 68-69"),
        U(6, "PD's two most common adverse events: peritonitis and hernia; peritonitis is the main reason for switching to HD", "III 69-70"),
        U(7, "PD peritonitis: effluent WBC >100 with >50% neutrophils or positive culture; broad IV antibiotics incl. Pseudomonas, then intraperitoneal antibiotics 2-3 weeks, plus fluconazole or nystatin", "III 71-72"),
        U(8, "Peritonitis prevention: catheter handling training, home visits, mupirocin at the exit site, antibiotics before colonoscopy or GYN procedures", "III 73"),
        U(9, "PD hernias (umbilical, inguinal, catheter site) and pleural effusion through a diaphragm defect", "III 74"),
        U(10, "RRT outcomes: life expectancy short on dialysis (worst on HD); CVD is the most common cause of death; hyperkalemia the most common cause of sudden death", "III 29")
      ]),
      O(8, "Synthesize a dialysis treatment plan and practice patient counseling that takes into account the social determinants of health affecting a particular patient. Adapt dialysis planning to the patient's access barriers.", [
        U(1, "Match modality to the patient: health literacy, language, family and partner support, distance and transport, work schedule, home space", "III 75-76"),
        U(2, "Inclusive counseling: involve the patient's chosen support person and use correct terms for a spouse", "III 76"),
        U(3, "Shared decision-making with the nephrologist on HD, PD or transplant", "III 24, 26")
      ]),
      O(9, "Discuss the process of renal transplantation, the barriers faced by patients and the long-term issues faced by patients receiving a renal transplant.", [
        U(1, "Living (ABO compatible) or deceased donor; refer at GFR <30; wait time accrues at GFR <20 or on dialysis", "III 77"),
        U(2, "Barriers: long waits (about 4 years, longer for Black patients), pre-screening, stress of waiting", "III 78, 82"),
        U(3, "Transplant is the best RRT (lowest mortality); grafts last about 5-20 years, then back to dialysis", "III 79"),
        U(4, "Contraindications: active infection, active malignancy, short life expectancy, active substance abuse", "III 80"),
        U(5, "Long-term issues: lifelong anti-rejection drugs (cyclosporine, mycophenolate) with side effects, immunosuppression and higher cancer risk", "III 80, 82"),
        U(6, "Kidney placed in the lower pelvis (easy to biopsy)", "III 81"),
        U(7, "Tertiary hyperparathyroidism after transplant: autonomous PTH, high calcium, low phosphate; treated only by parathyroidectomy", "IV 42-43")
      ]),
      O(10, "Briefly describe the way that the US healthcare system manages dialysis costs and recall which modality of RRT is most and least expensive.", [
        U(1, "RRT options and use: in-center HD most common, then PD, few home HD", "III 27"),
        U(2, "When to start RRT: GFR 10-15 or higher with ESRD manifestations (acidosis pH <7.1, refractory overload or hyperkalemia, encephalopathy, pericarditis, severe GI symptoms)", "III 26"),
        U(3, "Most ESRD patients qualify for Medicare regardless of age; Medicare pays 80%, Medicaid or supplemental covers the rest", "III 83"),
        U(4, "ESRD is a small share of Medicare patients but a large share of its budget", "III 28, 84"),
        U(5, "Hemodialysis is the most expensive per year; transplant is the least expensive over time", "III 84")
      ]),
      O(11, "Recall that choosing not to engage in dialysis is an option for patients with ESRD. Describe the responsibilities of the treating clinician to determine if the patient is able to make this choice and the events that will occur if the patient chooses not to have RRT.", [
        U(1, "Declining dialysis is a valid choice after discussing options, benefits and drawbacks with the patient or decision maker", "III 85"),
        U(2, "The clinician must confirm the patient can appreciate the consequences (capacity), then respect the decision", "III 85"),
        U(3, "Without RRT the patient dies within days", "III 86")
      ]),
      O(12, "Summarize the role of palliative care and hospice in the management of these patients and list the treatments that would be used for continued comfort care.", [
        U(1, "Comfort care: stop nonessential medications and lab draws; hydration is fine", "III 86"),
        U(2, "Hospice supports the patient and family and gives medication to ease dying and pain", "III 86")
      ]),
      O(13, "Summarize the effects of uremia on the cardiovascular system in terms of hypertension, CAD, cardiac valvular disease, CHF, and pericardial disease. Recognize the treatment strategies that have previously been explored in the cardiovascular module as they pertain to these disorders.", [
        U(1, "Complications start late in stage 3 from inflammation, electrolyte problems, vascular stress and waste buildup", "IV 2"),
        U(2, "CAD causes or contributes to over half of CKD deaths: inflammation, high triglycerides, vascular stress, comorbidities, undertreatment", "IV 3"),
        U(3, "Accelerated and recurrent coronary stenosis; valve and pericardial calcification from secondary HPT; anemia and HD add workload", "IV 4"),
        U(4, "Uremic pericarditis: pleuritic chest pain, fever, friction rub, overload signs", "IV 5, 55"),
        U(5, "Why HF is common: accelerated CAD, LVH, fluid retention, anemia, AV fistula/graft shunt", "IV 6"),
        U(6, "HF treatment in CKD: ACEi/ARB and diuretics; check K and creatinine after changes; higher diuretic doses needed; watch renally cleared drugs", "IV 7"),
        U(7, "Hypertension control to ≤130/80 with nephroprotective drugs", "III 21")
      ]),
      O(14, "Describe the effects of uremia on the central and peripheral nervous system.", [
        U(1, "Early CNS: cognitive decline, memory problems, insomnia, decreased DTRs and vibration sense (falls)", "IV 9"),
        U(2, "Late CNS: irritability, asterixis, lethargy, encephalopathy, seizures", "IV 10"),
        U(3, "Peripheral: stocking-glove paresthesias, restless legs, foot drop; autonomic neuropathy", "IV 10")
      ]),
      O(15, "Review the most common GI and dermatologic symptoms of uremia.", [
        U(1, "GI: metallic taste, nausea, anorexia, weight loss, gastritis, PUD and GI bleeding (with platelet dysfunction)", "IV 8"),
        U(2, "Skin: yellowish color, severe pruritus with excoriations, nail changes (brown distal nail bed, splinter hemorrhages, pallor)", "IV 25")
      ]),
      O(16, "Describe the pathophysiology, exam findings and strategies to prevent nephrogenic systemic fibrosis.", [
        U(1, "NSF follows gadolinium (MRI contrast) in CKD; gadolinium abnormally activates fibroblasts and macrophages; can involve muscle, fascia, lungs, heart", "IV 26, 30"),
        U(2, "Exam: symmetric indurated papules, plaques or nodules starting at ankles, legs, feet and hands, moving proximally; head spared; early edema mistaken for cellulitis", "IV 27-29"),
        U(3, "Diagnosis by skin biopsy weeks to months after exposure; chronic course with no known treatment", "IV 30"),
        U(4, "Prevention: avoid gadolinium when GFR is below about 30-44 (use safer agents); eGFR only valid with a stable creatinine", "IV 30")
      ]),
      O(17, "Discuss the effect of uremia on hematopoiesis and describe why uremic patients frequently develop coagulopathies.", [
        U(1, "Three anemias in uremia: low erythropoietin (anemia of CKD), iron deficiency, anemia of chronic inflammation", "IV 11-12"),
        U(2, "Mechanisms: less EPO, high hepcidin trapping iron, true iron loss, inflammatory suppression, shorter RBC life", "IV 13"),
        U(3, "Bleeding comes from platelet dysfunction (poor adhesion and aggregation from high BUN), not low platelet count", "IV 19")
      ]),
      O(18, "Review the treatment of anemia in patients with CKD including target hemoglobin levels and recall the role in therapy and black box warnings/ adverse effects of the ESAs. Recall the brand and generic names of the two ESAs in common use.", [
        U(1, "ESAs: epoetin alfa (Epogen, Procrit) and darbepoetin alfa (Aranesp)", "IV 15"),
        U(2, "Iron supplementation overcomes hepcidin resistance and should be monitored with any ESA", "IV 14"),
        U(3, "Start an ESA when Hgb falls below 10 after other causes are excluded; keep Hgb under 11", "IV 16"),
        U(4, "Monitoring: hemoglobin weekly, iron studies before and during therapy", "IV 16"),
        U(5, "Black box: death, CV events and stroke when targeting Hgb ≥11; rapid rise causes thrombosis; cancer progression and shorter survival in cancer patients", "IV 17"),
        U(6, "ESA adverse effects: hypertension (hold until hypertensive urgency is controlled) and seizures", "IV 18")
      ]),
      O(19, "Detail the pathophysiology, symptoms, signs, treatment and prevention of secondary hyperparathyroidism and renal osteodystrophy.", [
        U(1, "Mechanism: phosphate retained and calcium lost → PTH rises → parathyroid hyperplasia; less 1,25-vitamin D lowers gut calcium absorption", "IV 31-32"),
        U(2, "Renal osteodystrophy: bone pain, osteomalacia, fractures (adynamic bone), weakness, metastatic calcification of valves and vessels", "IV 33"),
        U(3, "Labs: low (albumin-corrected) and ionized calcium, high PTH, phosphate >5.5", "IV 34"),
        U(4, "Prevention: limit dietary phosphate from late stage 3b (colas, beer, dairy, organ meats, sardines, chocolate, pizza)", "IV 35"),
        U(5, "Surgery when medical therapy fails: subtotal (3½ gland) parathyroidectomy or total with forearm autotransplant", "IV 41"),
        U(6, "Hungry bones: after parathyroidectomy, bone formation keeps going while PTH drops → recurrent hypocalcemia for days", "IV 44-45")
      ]),
      O(20, "Recall the treatment of a patient with secondary hyperparathyroidism and recall the mechanism of action and place in therapy for each of the following medications: Rayaldee, Phos-lo, Renvela/Renagel, Lanthanum, Rocaltrol, Zemplar, and Sensipar.", [
        U(1, "Treatment order: diet → phosphate binders → vitamin D → calcimimetic → surgery", "IV 35-41"),
        U(2, "Phosphate binders are taken with meals and bind dietary phosphate in the gut; calcium-based vs non-calcium", "IV 36"),
        U(3, "PhosLo (calcium acetate): calcium-containing binder", "IV 37"),
        U(4, "Renvela/Renagel (sevelamer), Fosrenol (lanthanum, chewable) and Velphoro: non-calcium binders", "IV 37"),
        U(5, "Rayaldee (calcifediol): extended-release vitamin D3 prohormone for CKD 3-4, not ESRD", "IV 38"),
        U(6, "Rocaltrol (calcitriol): active vitamin D; Hectorol (doxercalciferol) needs liver activation", "IV 39"),
        U(7, "Zemplar (paricalcitol): vitamin D analog that targets the parathyroid with less gut/bone effect", "IV 39"),
        U(8, "Sensipar (cinacalcet): calcimimetic that sensitizes the parathyroid calcium receptor to lower PTH; for persistent SHPT on HD", "IV 40")
      ]),
      O(21, "Know the following medications by trade and generic names: Phos-lo, Renvela/Renagel, Lanthanum, Rocaltrol, and Sensipar.", [
        U(1, "PhosLo = calcium acetate", "IV 37"),
        U(2, "Renvela/Renagel = sevelamer", "IV 37"),
        U(3, "Fosrenol = lanthanum carbonate", "IV 37"),
        U(4, "Rocaltrol = calcitriol", "IV 39"),
        U(5, "Sensipar = cinacalcet", "IV 40")
      ])
    ]
  });
})();
