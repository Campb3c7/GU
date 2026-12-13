/* Exam review · Electrolytes (Wireman) · Sections: treatment plans, work-ups, low-hanging fruit, patients. */
(function () {
  "use strict";
  var Q = Review.Q, S = Review.S, P = Review.P, E = "electrolytes";

  Review.add(E, "tx", [
    Q("K 3.4, no symptoms, normal ECG, on HCTZ. Best plan?", "Oral KCl and dietary K, recheck, review the thiazide", ["IV KCl 20 mEq over 2 hours with telemetry", "Admit for continuous ECG", "Stop all diuretics and give potassium bicarbonate"], "3.0-3.5 without serious findings is treated orally (10-20 mEq 2-4 times daily). KCl replaces the chloride a thiazide also wastes.", 9),
    Q("K 2.7 with leg weakness and ectopy on the monitor. Best initial plan?", "IV KCl 20 mEq in 250 mL NS at 100 mL/h, continuous ECG", ["Oral KCl 20 mEq twice daily at home", "KCl 20 mEq IV push", "Potassium bicarbonate orally"], "Under 3.0 with serious findings is severe: IV KCl on a pump, never over 10 mEq/h, with continuous monitoring and K every 3 hours.", 9),
    Q("A patient's hypokalemia keeps failing IV and oral KCl. Mg is 1.1. What next?", "Replace magnesium, then continue K", ["Double the IV potassium rate", "Switch to potassium bicarbonate", "Add a loop diuretic"], "Low Mg makes the kidney waste K; K won't correct until Mg is normal.", 17),
    Q("K 7.2 with peaked T waves and a wide QRS, peripheral IV only. First drug?", "Calcium gluconate 10%, 30 mL over 10 min", ["Calcium chloride 10%, 10 mL over 10 min", "Regular insulin 10 units IV", "Patiromer by mouth"], "Pillar 1 is calcium; with only a peripheral IV, use gluconate (chloride needs a central line).", 11),
    Q("After calcium for severe hyperkalemia, what is the next pillar and how?", "Shift K in: regular insulin 10 units with glucose, plus albuterol 10 mg neb", ["Remove K: patiromer alone, since it works within minutes", "Repeat calcium every 10 minutes until the potassium is normal", "Give sodium bicarbonate alone, even without acidosis"], "Pillar 2 shifts K into cells; bicarbonate is only an add-on with acidosis.", 11),
    Q("After calcium and insulin for K 7.0 in a patient making urine with mild CKD, what removes K?", "IV loop diuretic and/or a GI binder; dialysis if they fail", ["More insulin every hour", "Calcium chloride via central line", "Sodium bicarbonate monotherapy"], "Pillar 3 removes K: loop diuretic (IV furosemide), GI cation exchanger, or dialysis.", 11),
    Q("K 6.7 in a dialysis patient who missed two sessions, ECG with peaked T waves. Complete plan?", "Calcium, insulin with glucose and albuterol, then urgent hemodialysis", ["Low-K diet tonight and a repeat potassium tomorrow morning", "Furosemide 40 mg by mouth, then discharge with follow-up", "Patiromer by mouth alone and observe in the waiting room"], "Stabilize, shift, then remove; in ESRD, dialysis is the way to remove K.", 11),
    Q("K 5.8 on lisinopril and spironolactone, normal ECG, no symptoms. Plan?", "Stop or reduce the spironolactone, low-K diet, recheck K", ["Calcium gluconate and insulin now", "Emergency dialysis", "Add a potassium supplement"], "Mild-moderate: remove the cause, restrict K, add a diuretic or binder if needed.", 11),
    Q("A diabetic on insulin with K 6.9 is given 10 units regular insulin IV. What must be given with it?", "Glucose (D50 50 mL or D10 500 mL)", ["Potassium chloride", "Calcium chloride", "Magnesium sulfate"], "Glucose prevents hypoglycemia from the insulin; the insulin is doing the K shifting.", 11),
    Q("Which hyperkalemia plan is WRONG?", "Sodium bicarbonate alone for a non-acidotic patient", ["Calcium gluconate first for ECG changes", "Insulin 10 units with D50", "Albuterol 10 mg nebulized"], "Bicarbonate is only for acidotic patients and never monotherapy.", 11),
    Q("Torsades de pointes, BP 76/40, Mg 0.5. Treatment?", "Magnesium sulfate 1-2 g IV over 2-15 minutes", ["Magnesium sulfate 1-2 g IV over 5-60 minutes", "Oral magnesium oxide", "Calcium gluconate 30 mL"], "Unstable torsades gets Mg fast; then an infusion of 4-8 g over 12-24 h.", 21),
    Q("Mg 0.7, stable vitals, cramps. Treatment?", "Mg sulfate 1-2 g IV over 5-60 min, then 4-8 g over 12-24 h", ["Mg sulfate 1-2 g over 2 minutes", "Oral magnesium at home", "No treatment needed"], "Severe but stable: slower initial dose then infusion until Mg >0.8, with cardiac monitoring.", 21),
    Q("Mg 1.2, no symptoms, chronic PPI use. Treatment?", "Oral sustained-release Mg in divided doses, review the PPI", ["IV magnesium sulfate in the ER", "Hemodialysis", "Spironolactone only"], "Mild chronic asymptomatic: outpatient oral Mg (Slo-Mag, Mag-Delay, Mg oxide).", 20),
    Q("A dialysis patient needs IV magnesium for Mg 0.7. How do you adjust?", "Half the dose, and check Mg before each dose", ["Double the dose", "Usual dose, no checks needed", "Give it as an enema"], "Renal failure can't clear Mg, so cut the dose 50% and check before each dose.", 22),
    Q("Mg 5.5 in a patient with GFR 70 who used Epsom salts. Plan?", "Stop Mg intake; may add a loop diuretic", ["IV calcium and urgent dialysis", "IV saline and loop diuretic plus dialysis", "Give phosphate binders"], "GFR >45: stopping Mg lets levels fall; a loop diuretic can help.", 25),
    Q("Mg 6.8 with GFR 30 after Mg antacids. Plan?", "Stop Mg, IV normal saline, loop diuretic", ["Stop Mg only", "IV calcium and dialysis", "Oral magnesium oxide"], "GFR 15-45: stop Mg-containing meds, saline plus a loop diuretic.", 25),
    Q("Mg 8.5, absent reflexes, bradycardia, GFR 9. Plan?", "IV calcium while arranging hemodialysis", ["Stop Mg and observe", "IV saline and furosemide only", "Magnesium sulfate infusion"], "GFR <15: IV calcium antagonizes Mg; dialysis removes it.", 25),
    Q("Cl 92 after days of vomiting, volume depleted, alkalotic. Plan?", "Treat the cause and give IV normal saline; add KCl if needed", ["Give sodium bicarbonate to correct the low chloride", "Start furosemide to remove the extra fluid", "Restrict salt and fluids until chloride normalizes"], "Replace volume and chloride with NS, then KCl if more chloride is needed.", 28),
    Q("Phosphate 2.2 with vitamin D deficiency. Plan?", "Replace vitamin D; phosphate replacement usually not needed", ["Oral phosphate 250 mmol three times a day", "IV sodium phosphate until the level is 2.0", "Start sevelamer with meals and recheck"], "Mild hypophosphatemia: treat the cause.", 38),
    Q("Phosphate 1.4 in an alcoholic being refed. Plan?", "Oral sodium-potassium phosphate in 3 divided doses; check and treat Mg", ["IV sodium phosphate over several hours, then stop at 1.5", "No replacement; refeeding fixes it once insulin settles", "A phosphate binder with meals to protect her calcium"], "Moderate (1.0-2.0) gets oral repletion; treat concurrent Mg deficit.", 38),
    Q("Phosphate 0.6 with confusion and respiratory weakness. Plan?", "IV sodium phosphate; switch to oral at 1.5, stop at ≥2.0", ["Oral phosphate only, since IV phosphate is never used", "Vitamin D alone, recheck the level in a week", "Saline infusion to push phosphate up over 6-12 hours"], "Severe needs IV, watching for hypocalcemia and arrhythmias from overshoot.", 38),
    Q("Acute hyperphosphatemia after a phosphate enema, symptomatic low Ca, normal kidneys. Plan?", "Saline infusion to increase excretion", ["Hemodialysis", "Oral calcium carbonate only", "IV phosphate"], "Intact kidneys: saline clears phosphate over 6-12 hours.", 43),
    Q("Acute hyperphosphatemia with tetany in a patient with ESRD. Plan?", "Hemodialysis", ["Saline infusion", "Oral sevelamer only", "Low-phosphate diet only"], "Impaired kidneys can't excrete it; dialysis removes phosphate.", 43),
    Q("Chronic hyperphosphatemia in CKD, normal calcium, diet already restricted. Next?", "Sevelamer with meals", ["Calcium acetate between meals", "Aluminum hydroxide at bedtime", "IV saline weekly"], "Non-calcium binder preferred, taken with food.", 43),
    Q("Chronic hyperphosphatemia in CKD with LOW calcium. Which binder can be considered?", "Calcium acetate with meals, watching calcium", ["Sevelamer is contraindicated so none", "IV calcium chloride daily", "Vitamin D toxicity dosing"], "Calcium binders can be used with concurrent hypocalcemia, cautiously, to avoid hypercalcemia.", 43),
    Q("Treatment for hyperchloremia after large-volume NS?", "Be mindful of fluids: stop excess NS", ["Give more NS", "Give furosemide and KCl", "Give sodium bicarbonate"], "Hyperchloremia usually means too much NS; adjust the fluid plan.", 29),
    Q("ESRD patient going NPO for surgery. Hyperkalemia prevention?", "IV dextrose while NPO, avoid K-raising drugs", ["IV KCl while NPO", "Hold dialysis until after surgery", "Start spironolactone"], "Avoid fasting (insulin keeps K in cells); dextrose if NPO.", 12),
    Q("Started lisinopril last week. What monitoring prevents hyperkalemia?", "Check K within one week of starting or raising the dose", ["Check K once a year at the annual physical", "No labs needed unless symptoms of weakness appear", "Check a urine K daily for the first month"], "Labs within a week of starting or increasing K-raising drugs.", 12)
  ]);

  Review.add(E, "wu", [
    Q("K 6.6 in an asymptomatic patient with a normal ECG and no cause. First step?", "Repeat the K", ["Calcium gluconate", "Emergency dialysis", "Insulin and glucose"], "Pseudohyperkalemia is the most common cause of a high K; repeat before treating.", 10),
    Q("Hyperkalemia work-up beyond repeating K?", "CBC and ECG", ["Renal biopsy", "Adrenal CT", "Urine magnesium"], "CBC looks for hemolysis or high platelets/WBCs; ECG shows cardiac danger.", 10),
    Q("Hypokalemia, cause unclear. Urine K is 55 mEq/L and BP is high. Next?", "Look for mineralocorticoid excess (Conn or Cushing)", ["Look for laxative abuse", "Look for infectious diarrhea", "Look for pseudohypokalemia"], "High urine K means renal wasting; with hypertension, think aldosterone or cortisol excess.", 8),
    Q("Hypokalemia with urine K 10 mEq/L. Where is K being lost?", "Gut (e.g., diarrhea)", ["Kidney (e.g., diuretics)", "Skin (e.g., sweat)", "Into cells (e.g., insulin)"], "Low urine K means the kidney is conserving; the loss is extrarenal.", 8),
    Q("Which three tests does the lecture add in a hypokalemia work-up?", "Acid-base status, serum Mg, ECG", ["PTH, vitamin D, 24-h urine phosphate", "Lipase, LFTs, CBC", "Cortisol, TSH, aldosterone"], "Acid-base clues the cause, Mg can block correction, and the ECG shows danger.", 8),
    Q("Hypomagnesemia, cause unclear. 24-hour urine Mg is 75 mg/day. Interpretation?", "Renal Mg wasting (drug or diuretic)", ["GI loss", "Poor intake", "Appropriate conservation"], "More than 30 mg/day despite low serum Mg is renal wasting.", 19),
    Q("Hypomagnesemia work-up labs?", "Mg, other electrolytes, kidney function, PTH, vitamin D, 24-h urine Mg", ["Troponin, BNP, D-dimer, lipid panel and a chest x-ray", "Urine K, renin, aldosterone and a morning cortisol", "CBC, lipase, LFTs, A1c and thyroid-stimulating hormone"], "Ca is often low, PTH suppressed, vitamin D low; urine Mg sorts renal vs GI.", 18),
    Q("Which ECG fits hypomagnesemia?", "Long QT with torsades", ["Peaked T waves", "Prolonged PR and wide QRS", "Prominent U waves only"], "Low Mg causes long QT and torsades; prolonged PR/wide QRS is high Mg.", 18),
    Q("Which ECG fits hypermagnesemia?", "Prolonged PR, wide QRS, long QT", ["Torsades de pointes", "Peaked T waves", "U waves"], "High Mg acts like a calcium-channel blocker, slowing conduction.", 24),
    Q("Which ECG fits hypokalemia?", "Flat broad T waves with U waves", ["Tall peaked T waves", "Prolonged PR, wide QRS", "Short QT with tall R"], "Low K flattens T waves and adds U waves; ectopy can lead to VT.", 7),
    Q("Hypochloremia work-up?", "BMP/CMP, pH, CO2, serum osmolality, ABG, 24-h urine", ["CBC, blood cultures, lactate and procalcitonin", "PTH, vitamin D, calcium and a 24-h urine phosphate", "Lipase, amylase, LFTs and an abdominal CT"], "These sort out volume and acid-base causes of low Cl.", 28),
    Q("Hypophosphatemia with 24-hour urine phosphate 300 mg/day. Interpretation?", "Renal phosphate wasting", ["Appropriate renal conservation", "GI loss", "Shift into cells"], "Over 100 mg/day despite low serum phosphate is renal wasting.", 37),
    Q("Hypophosphatemia with spot urine phosphate 2%. Interpretation?", "Kidneys conserving; non-renal cause", ["Renal wasting", "Fanconi syndrome", "Hyperparathyroidism"], "Under 5% on spot urine means appropriate conservation.", 37),
    Q("Supplemental work-up for hypophosphatemia?", "Electrolytes, kidney function, CBC, PTH, vitamin D, CK", ["Troponin, BNP, D-dimer, lipids and a chest x-ray", "TSH, cortisol, ACTH, renin and aldosterone", "Lipase, amylase, LFTs, ammonia and a lactate"], "CBC finds hemolysis, CK finds rhabdo, PTH/vitamin D find renal causes.", 37),
    Q("Hyperphosphatemia work-up?", "Calcium, renal function, vitamin D, PTH, 24-h urine", ["CBC, CK, LFTs, lactate and a urinalysis", "Troponin, BNP, D-dimer and a lipid panel", "Lipase, amylase, ammonia and a TSH"], "Ca shows the complication, renal function the usual cause.", 42),
    Q("High phosphate in a myeloma patient with normal kidneys and calcium. Next thought?", "Pseudohyperphosphatemia from paraproteins", ["Start dialysis", "Tumor lysis syndrome", "Start sevelamer"], "Hyperglobulinemia interferes with the assay.", 41),
    Q("A patient with recurrent hypokalemia, metabolic alkalosis, normal BP, and no diuretic use. Which genetic cause fits?", "Gitelman or Bartter syndrome", ["Liddle syndrome", "Conn syndrome", "Cushing syndrome"], "Gitelman and Bartter behave like diuretics: renal K loss with normal BP. Liddle, Conn and Cushing cause hypertension (standard teaching).", 6),
    Q("You suspect hypomagnesemia but only have a BMP. What do you do?", "Order a separate magnesium level", ["Calculate Mg from the anion gap", "Use calcium as a proxy", "Assume normal if K is normal"], "Mg and phosphate are not on BMP or CMP; order them separately.", 15),
    Q("Which bedside tests show neuromuscular irritability from low calcium?", "Chvostek and Trousseau signs", ["Babinski and Romberg", "Murphy and McBurney", "Kernig and Brudzinski"], "Tap the facial nerve (Chvostek) or inflate a BP cuff above SBP (Trousseau).", 42),
    Q("Pseudohyperkalemia is suspected. What draw technique avoids it on the repeat?", "No fist clenching, short tourniquet time, gentle draw, prompt processing", ["Tighter tourniquet for 5 minutes", "Draw from a hand vein with clenching", "Store the sample overnight"], "Fist clenching, trauma and delays release K from cells.", 6)
  ]);

  Review.add(E, "lhf", [
    Q("Normal K range quoted in lecture?", "3.7-5.2 mEq/L", ["1.5-2.5 mEq/L", "2.5-4.5 mg/dL", "97-107 mEq/L"], "Cutoffs for disease are <3.5 and >5.5.", 2),
    Q("Normal Mg?", "1.5-2.5 mEq/L", ["3.7-5.2 mEq/L", "2.5-4.5 mg/dL", "8.5-10.5 mg/dL"], "Hypo <1.5 (critical <0.5); hyper >2.5.", 13),
    Q("Normal phosphate?", "2.5-4.5 mg/dL", ["1.5-2.5 mEq/L", "97-107 mEq/L", "3.7-5.2 mEq/L"], "Hypo <2.5 (critical <1); hyper >4.5.", 30),
    Q("Normal chloride?", "97-107 mEq/L", ["135-145 mEq/L", "22-28 mEq/L", "2.5-4.5 mg/dL"], "Hypo <97, hyper >107.", 26),
    Q("Critical K values?", "Under 2.5 or over 6.5 mEq/L", ["Under 3.5 or over 5.5", "Under 1.5 or over 2.5", "Under 3.0 or over 9.0"], "3.5 and 5.5 diagnose; 2.5 and 6.5 are critical.", 5),
    Q("Most common cause of hypokalemia in the US?", "Drugs", ["Diarrhea", "Low intake", "Cushing syndrome"], "Diuretics and other drugs lead in the US; infectious diarrhea in developing countries.", 6),
    Q("Most common cause of a high K overall?", "Pseudohyperkalemia", ["Renal failure", "Hemolysis", "ACE inhibitors"], "Renal failure is the most common cause of TRUE hyperkalemia.", 6),
    Q("Most common cause of true hyperkalemia?", "Renal failure", ["Pseudohyperkalemia", "K supplements", "Beta-blockers"], "Kidneys excrete 90% of K.", 6),
    Q("Most common cause of hypermagnesemia?", "Renal insufficiency", ["Pre-eclampsia treatment", "Epsom salt", "Diet"], "Mg rises as kidney function falls.", 23),
    Q("Most common cause of hyperphosphatemia?", "Advanced CKD (GFR <20)", ["Tumor lysis", "Vitamin D toxicity", "Acromegaly"], "Dying kidneys can't excrete phosphate.", 39),
    Q("Most common cause of hypochloremia?", "Volume depletion", ["Low salt intake", "Cystic fibrosis", "SIADH"], "Diuresis, vomiting and NG suction take Cl with the volume.", 27),
    Q("Usual cause of hyperchloremia?", "Excessive IV normal saline", ["Vomiting", "Diuretics", "Bartter syndrome"], "Be mindful with fluids.", 29),
    Q("The 'orphan' electrolyte?", "Magnesium", ["Phosphate", "Potassium", "Chloride"], "No hormone regulates it and it doesn't exchange readily.", 13),
    Q("Most abundant intracellular anion?", "Phosphate", ["Chloride", "Bicarbonate", "Proteins"], "85% of it is in bone and teeth with calcium.", 30),
    Q("Which ECG change comes first with rising K?", "Peaked T waves", ["Wide QRS", "Long PR", "U waves"], "Peaked T (>6.0), long PR (>7.5), wide QRS, VF/asystole (>9.0).", 10),
    Q("Hallmark ECG of low K?", "Flat broad T with U waves", ["Peaked narrow T waves", "Torsades with long QT", "Long PR and wide QRS"], "May also see long QT and ectopy leading to VT.", 7),
    Q("pH and K: 0.1 drop in pH (acidosis) raises K by?", "About 0.7 mEq/L", ["About 0.4", "About 0.1", "About 1.5"], "And alkalosis drops K about 0.4 per 0.1 rise.", 4),
    Q("Oral KCl: 10 mEq raises serum K by about?", "0.1 mEq/L", ["1.0 mEq/L", "0.5 mEq/L", "0.01 mEq/L"], "A K of 3.4 needs about 10 mEq to reach 3.5.", 9),
    Q("Max IV potassium rate?", "10 mEq/h", ["20 mEq/h", "40 mEq/h", "No limit with a pump"], "Never push K; a bolus can cause cardiac arrest.", 9),
    Q("Albuterol dose for hyperkalemia?", "10 mg nebulized", ["2.5 mg nebulized", "90 mcg inhaled", "1 mg IV"], "Several times the asthma dose; shifts K into cells.", 11),
    Q("Calcium gluconate 10% dose for hyperkalemia?", "30 mL over 10 minutes", ["10 mL over 10 minutes", "100 mL over 1 hour", "5 mL push"], "Calcium chloride 10% is 10 mL over 10 minutes via central line.", 11),
    Q("Hypermagnesemia: symptoms start around?", "4 mEq/L", ["2.5 mEq/L", "1.5 mEq/L", "10 mEq/L"], "4-6 diminished DTRs, 6-10 absent DTRs and hypotension, >10 paralysis and arrest.", 24),
    Q("In severe hypermagnesemia, what fails first?", "Breathing (respiratory failure)", ["The heart (cardiac arrest)", "The kidneys (acute injury)", "The liver (acute failure)"], "Respiratory failure usually precedes cardiac collapse.", 24),
    Q("Where is most Mg reabsorbed?", "Loop of Henle (70%)", ["PCT (90%)", "DCT (70%)", "Collecting duct"], "That is why loop diuretics waste Mg.", 13),
    Q("Where is most phosphate reabsorbed?", "PCT", ["Loop of Henle", "DCT", "Collecting duct"], "Fanconi syndrome (PCT dysfunction) wastes phosphate.", 31),
    Q("Where is K secreted?", "Distal tubule, in exchange for Na", ["Proximal tubule, along with glucose", "Loop of Henle, along with chloride", "Glomerulus, by filtration alone"], "Aldosterone drives that exchange.", 3),
    Q("Preferred phosphate binder?", "Sevelamer", ["Calcium carbonate", "Calcium acetate", "Aluminum hydroxide"], "Non-calcium; take with meals.", 43),
    Q("Phosphate binders must be taken when?", "With meals", ["At bedtime", "On an empty stomach", "Once a week"], "They trap dietary phosphate in the gut.", 43),
    Q("Stop phosphate repletion at?", "≥2.0 mg/dL", ["≥1.5 mg/dL", "≥2.5 mg/dL", "≥4.5 mg/dL"], "Switch IV to oral at 1.5; stop at 2.0.", 38),
    Q("Mg infusion continues until Mg is above?", "0.8 mEq/L", ["2.5 mEq/L", "1.5 mEq/L", "4.0 mEq/L"], "4-8 g over 12-24 h, repeated until >0.8.", 21),
    Q("Autosomal dominant hypokalemia syndrome?", "Liddle", ["Gitelman", "Bartter", "Fanconi"], "Gitelman and Bartter are recessive.", 6),
    Q("Trimethoprim (Bactrim, Septra) does what to K?", "Raises it", ["Lowers it", "No effect", "Lowers it only in CKD"], "It acts like amiloride on distal Na channels.", 6),
    Q("Chronic PPI use (>1 yr) causes which electrolyte problem?", "Hypomagnesemia", ["Hyperkalemia", "Hyperphosphatemia", "Hyperchloremia"], "PPIs reduce Mg absorption.", 16),
    Q("Which drugs cause pseudohyperphosphatemia?", "Amphotericin B, heparin, tPA", ["Insulin, albuterol, theophylline", "Furosemide, HCTZ, bumetanide", "Sevelamer, calcium acetate"], "They interfere with the assay.", 41),
    Q("Chvostek sign?", "Facial twitch on tapping the facial nerve", ["Carpal spasm with a BP cuff", "Ankle clonus", "Positive Babinski"], "Trousseau is carpal spasm with the cuff.", 42),
    Q("Glycolysis does what to serum phosphate?", "Lowers it (pulls phosphate into cells)", ["Raises it", "No effect", "Raises it only in acidosis"], "Insulin, respiratory alkalosis and hungry bone all speed it.", 33),
    Q("Metabolic acidosis does what to phosphate?", "Raises it (slower glycolysis)", ["Lowers it", "No effect", "Lowers it by renal wasting"], "Phosphate sits in the ECF instead of being used.", 40),
    Q("Which electrolytes are NOT on a BMP or CMP?", "Magnesium and phosphate", ["Potassium and chloride", "Sodium and bicarbonate", "Calcium and glucose"], "They must be ordered separately.", 15),
    Q("Share of total body water that is intracellular?", "2/3", ["1/3", "1/5", "4/5"], "ECF is 1/3; plasma is 1/5 of ECF.", 1)
  ]);

  Review.patient(E, P("Weak after a stomach bug", "A 68-year-old woman on furosemide for heart failure has had 4 days of diarrhea. She feels weak and her legs cramp. HR 96 with occasional extra beats.", [
    S("Work-up", "", "Which first tests matter most?", "BMP with Mg, and an ECG", ["CBC and blood cultures only", "Chest CT", "TSH and cortisol"], "Diuretic plus diarrhea points to low K and low Mg; the ECG shows arrhythmia risk."),
    S("Results", "K 2.8, Mg 1.1, Cl 95. ECG: flat T waves, prominent U waves, PVCs.", "How do you classify her potassium?", "Severe hypokalemia (under 3.0 with ectopy)", ["Mild hypokalemia (treat with diet alone)", "Moderate hypokalemia (oral at home)", "Pseudohypokalemia (repeat the draw)"], "Under 3.0 and serious findings both make it severe."),
    S("Treatment", "", "What is the potassium plan?", "IV KCl 20 mEq in 250 mL NS at 100 mL/h, never over 10 mEq/h", ["KCl 40 mEq IV push", "Oral KCl 20 mEq once and discharge", "Potassium bicarbonate PO"], "Severe means IV on a pump with continuous ECG and K every 3 hours."),
    S("Treatment", "After 6 hours her K is only 3.0 despite the KCl.", "Why is her K so slow to correct, and what fixes it?", "Low Mg is wasting K; replace magnesium", ["She needs a faster K push", "Add a thiazide", "She has Liddle syndrome"], "Hypokalemia is refractory until Mg is normal."),
    S("Disposition", "Next day K 3.4, Mg 1.6, no ectopy, diarrhea resolved.", "What now?", "Switch to oral KCl, review furosemide, PCP follow-up", ["Continue IV KCl for a week", "Discharge with no follow-up", "Start spironolactone and KCl together without labs"], "Once K is above 3.0 and symptoms resolve, move to oral and address the cause.")
  ], 9));

  Review.patient(E, P("Missed dialysis", "A 54-year-old man on hemodialysis missed two sessions. He feels tingly and weak.", [
    S("Work-up", "", "First two things to get?", "Potassium level and an ECG", ["Chest x-ray and lipase", "Renal ultrasound and urine K", "CBC and troponin only"], "Missed dialysis plus paresthesias and weakness suggests hyperkalemia."),
    S("Results", "K 7.4. ECG: peaked T waves and a prolonged PR interval.", "Classification?", "Severe hyperkalemia", ["Mild-moderate hyperkalemia", "Pseudohyperkalemia", "Normal for a dialysis patient"], "Above 6.5 with ECG changes is severe."),
    S("Treatment", "He has one peripheral IV.", "First drug?", "Calcium gluconate 10%, 30 mL over 10 minutes", ["Calcium chloride 10 mL through the peripheral IV", "Patiromer", "Furosemide 80 mg IV"], "Stabilize the heart first; chloride needs a central line."),
    S("Treatment", "", "Next, to shift K into cells?", "Regular insulin 10 units with D50, plus albuterol 10 mg nebulized", ["Sodium bicarbonate alone, since it works fastest in every patient", "A second dose of calcium gluconate, which also lowers potassium", "Potassium-free IV fluids at a high rate to dilute the potassium"], "Insulin with glucose and albuterol push K inside."),
    S("Treatment", "", "How do you remove the K?", "Urgent hemodialysis", ["IV furosemide", "Oral patiromer alone", "Low-K diet"], "In ESRD, diuretics won't work; dialysis removes K."),
    S("Disposition", "", "Prevention going forward?", "Low-K diet, don't miss dialysis, avoid fasting, avoid K-raising drugs", ["High-protein diet, daily NSAIDs, extra dialysis only if tired", "Potassium supplements on non-dialysis days to stay even", "Add spironolactone and an ACE inhibitor for heart protection"], "ESRD prevention is diet, adherence, no fasting and drug caution.")
  ], 11));

  Review.patient(E, P("Twisting rhythm in the ICU", "A 59-year-old man with alcohol use disorder admitted for pancreatitis suddenly develops a wide polymorphic tachycardia. BP 74/40.", [
    S("Diagnosis", "ECG strip: polymorphic VT twisting around the baseline; QT was long on admission.", "What is this rhythm?", "Torsades de pointes", ["Monomorphic VT", "Atrial fibrillation with RVR", "Sinus tachycardia"], "Polymorphic VT with a long QT is torsades."),
    S("Results", "Mg 0.5, K 3.0, Ca 7.5.", "Which deficit is driving it?", "Hypomagnesemia", ["Hyperkalemia", "Hypernatremia", "Hyperphosphatemia"], "Low Mg prolongs QT and causes torsades."),
    S("Treatment", "", "What is the dose?", "Mg sulfate 1-2 g IV over 2-15 minutes", ["Mg sulfate 1-2 g over 5-60 minutes", "Oral Mg oxide", "Calcium chloride 10 mL"], "Unstable torsades gets Mg fast."),
    S("Treatment", "Rhythm converts; BP 112/70.", "What follows?", "Mg sulfate 4-8 g over 12-24 h until Mg >0.8, with K replacement", ["Nothing more", "Oral Mg only", "Stop Mg once the rhythm is fixed"], "Infuse until Mg is above 0.8; correct K too."),
    S("Treatment", "His calcium is still 7.5 despite calcium replacement.", "Why won't his calcium come up?", "Low Mg causes PTH resistance and low PTH", ["He needs calcium chloride", "Hyperphosphatemia", "Vitamin D toxicity"], "Ca is refractory until Mg is normal.")
  ], 21));

  Review.patient(E, P("Refeeding", "A 24-year-old woman with severe malnutrition is admitted and started on tube feeds. On day 3 she is confused and short of breath.", [
    S("Diagnosis", "Phosphate 0.7 mg/dL (2.8 on admission).", "What happened?", "Refeeding hypophosphatemia", ["Tumor lysis syndrome", "Hungry bone syndrome", "Pseudohypophosphatemia"], "Carbohydrate refeeding triggers insulin and glycolysis, pulling phosphate into cells."),
    S("Diagnosis", "", "Why is she short of breath?", "Diaphragm weakness from low ATP", ["Pulmonary embolism", "Pneumonia", "Fluid overload from feeds"], "Severe low phosphate weakens skeletal muscle, including the diaphragm."),
    S("Treatment", "", "Treatment?", "IV sodium phosphate", ["Oral phosphate 250 mmol TID", "Vitamin D only", "Stop feeds and observe"], "Under 1.0 is severe and needs IV."),
    S("Treatment", "", "What must you watch for with IV phosphate?", "Hypocalcemia and arrhythmias from overshoot", ["Hyperkalemia from the sodium-potassium salt", "Hypernatremia from the sodium load", "Hypermagnesemia from shared renal transport"], "Phosphate can precipitate with calcium."),
    S("Treatment", "Phosphate now 1.5.", "Next step?", "Switch to oral; stop at ≥2.0; check and treat Mg", ["Continue IV until phosphate reaches 4.5", "Stop all replacement now; she's out of danger", "Start sevelamer to prevent an overshoot"], "IV to oral at 1.5, stop at 2.0, treat Mg.")
  ], 38));

  Review.patient(E, P("Constipated grandpa", "An 82-year-old man with CKD stage 4 has used milk of magnesia daily for 2 weeks. He is drowsy.", [
    S("Results", "BP 86/50, HR 48, deep tendon reflexes absent. Mg 7.8.", "What is causing his findings?", "Hypermagnesemia", ["Hypokalemia", "Hypercalcemia", "Hyponatremia"], "Absent reflexes, hypotension and bradycardia at 6-10 mEq/L."),
    S("Diagnosis", "", "Why did this happen?", "Mg laxative with poor renal clearance", ["A magnesium-poor diet in old age", "Long-term PPI use blocking absorption", "Loop diuretic causing renal Mg loss"], "Mg antacids and laxatives are contraindicated in renal failure."),
    S("Work-up", "ECG: prolonged PR and wide QRS.", "What mechanism explains the ECG and BP?", "Mg acts like a calcium-channel blocker", ["Mg causes peaked T waves", "Mg stimulates beta receptors", "Mg causes U waves"], "High Mg slows conduction and dilates vessels."),
    S("Treatment", "eGFR is 12.", "Treatment?", "IV calcium while arranging hemodialysis", ["Stop the laxative and observe", "IV saline and furosemide only", "Oral magnesium oxide"], "GFR <15: calcium plus dialysis."),
    S("Disposition", "", "What do you tell him at discharge?", "Avoid Mg-containing laxatives and antacids", ["Switch to Epsom salt", "Take Mg citrate instead", "Double the milk of magnesia"], "Prevention: no Mg products with renal failure.")
  ], 25));

  Review.patient(E, P("CKD with tingling", "A 61-year-old woman on dialysis has perioral tingling and hand cramps.", [
    S("Results", "Phosphate 8.4, calcium 7.2.", "Why is her calcium low?", "Phosphate binds calcium and lowers vitamin D", ["Magnesium is high and suppresses PTH", "Vitamin D toxicity is driving calcium out", "Hungry bone syndrome after surgery"], "Hyperphosphatemia causes hypocalcemia."),
    S("Work-up", "", "Which bedside sign confirms neuromuscular irritability?", "Trousseau sign: carpal spasm with a BP cuff", ["Murphy sign: pain stopping inspiration", "Babinski sign: upgoing toe on stroking", "Kernig sign: pain with knee extension"], "Trousseau and Chvostek show low-Ca irritability."),
    S("Treatment", "", "Her kidneys don't work. Acute treatment for symptomatic hyperphosphatemia?", "Hemodialysis", ["Saline infusion", "IV phosphate", "Oral phosphate"], "Saline only works with working kidneys."),
    S("Treatment", "", "Chronic plan?", "Low-phosphate diet, then a binder with meals", ["High-protein soda diet", "Binder at bedtime only", "No changes"], "Limit processed foods and soda, then binders."),
    S("Treatment", "Next month calcium is 10.6.", "Which binder?", "Sevelamer", ["Calcium acetate", "Calcium carbonate", "Aluminum hydroxide"], "With high calcium, avoid calcium-based binders.")
  ], 43));

  Review.patient(E, P("Asthma flare and a low K", "A 19-year-old with asthma gets continuous albuterol nebs in the ED. A BMP shows K 3.1. He feels fine and the ECG is normal.", [
    S("Diagnosis", "", "What is the mechanism of his low K?", "Beta-agonist shifting K into cells", ["Renal K wasting from steroids", "GI loss of K from mouth breathing", "Low K intake while acutely ill"], "Albuterol stimulates the Na-K pump."),
    S("Diagnosis", "", "How do you classify it?", "Mild-moderate hypokalemia", ["Severe hypokalemia", "Critical hypokalemia", "Normal"], "3.0-3.5 without serious findings."),
    S("Treatment", "", "Best plan?", "Oral KCl and recheck as the albuterol is weaned", ["IV KCl push to correct it within minutes", "Admit to the ICU for continuous telemetry", "Insulin and glucose to stabilize the level"], "Oral replacement is safest; the shift reverses as the albuterol stops."),
    S("Treatment", "", "Same drug, different use: when would albuterol be a treatment?", "Hyperkalemia, 10 mg nebulized", ["Hypomagnesemia", "Hyperphosphatemia", "Hypochloremia"], "Albuterol's K-lowering shift is used on purpose in hyperkalemia.")
  ], 4));

  Review.patient(E, P("New BP med, high K", "A 70-year-old man started lisinopril 10 days ago and had spironolactone added for heart failure. Routine labs show K 6.2. He feels fine.", [
    S("Work-up", "", "First step?", "Repeat K and get an ECG", ["Calcium gluconate", "Dialysis", "Stop all meds and discharge"], "Rule out pseudohyperkalemia and check the ECG."),
    S("Results", "Repeat K 6.1, ECG normal, no symptoms.", "Classification?", "Mild-moderate hyperkalemia", ["Severe hyperkalemia", "Pseudohyperkalemia", "Normal"], "5.5-6.5 without symptoms or ECG changes."),
    S("Diagnosis", "", "Which drugs are causing it?", "Lisinopril and spironolactone", ["Furosemide and HCTZ", "Albuterol and insulin", "Metformin and aspirin"], "ACE inhibitors and K-sparing diuretics raise K."),
    S("Treatment", "", "Plan?", "Stop or reduce spironolactone, low-K diet, loop diuretic or binder if needed, recheck", ["Calcium gluconate, insulin with D50 and albuterol, then admit to the ICU", "Emergency hemodialysis tonight, then restart both drugs at the same doses", "Add an oral potassium supplement and continue both drugs unchanged"], "Mild-moderate: remove the cause, restrict K."),
    S("Disposition", "", "What should have prevented this?", "Checking K within a week of starting the drugs", ["Checking K in 6 months", "Avoiding all diuretics forever", "Daily urine K"], "Labs within one week of starting or raising K-raising drugs.")
  ], 12));

  Review.patient(E, P("Vomiting for days", "A 33-year-old woman with hyperemesis has vomited for a week. She's dizzy and twitchy.", [
    S("Results", "Na 132, K 3.2, Cl 86, HCO3 34.", "Which acid-base picture explains the low chloride?", "Metabolic alkalosis from losing gastric HCl", ["Metabolic acidosis", "Respiratory alkalosis", "Normal anion gap acidosis"], "Vomiting removes HCl; bicarbonate rises and Cl falls."),
    S("Diagnosis", "", "What is the most common cause category of her hypochloremia?", "Volume depletion", ["Dilution", "Genetic", "Low salt intake"], "Cl is lost with the volume."),
    S("Treatment", "", "Initial replacement?", "IV normal saline", ["D5W", "Sodium bicarbonate", "Furosemide"], "NS replaces volume and chloride."),
    S("Treatment", "", "If more chloride and potassium are needed?", "Add KCl", ["Add potassium bicarbonate", "Add calcium chloride", "Add ammonium bicarbonate"], "KCl replaces both."),
    S("Diagnosis", "", "Why is her K low even though gastric fluid has little K?", "Alkalosis and volume loss make the kidney waste K", ["Potassium is lost directly in the vomit", "She hasn't eaten, so intake is low", "An insulin surge drove K into cells"], "Renal K loss drives hypokalemia with vomiting.")
  ], 27));
})();
