/* Coverage map: Electrolytes (K, Mg, Cl, Phos) (Wireman). Objectives verbatim, numbered in syllabus order;
   sub-objectives = exam-testable points. Doses only where the LO asks for them. Only append sub-objectives (ids are progress keys). */
(function () {
  "use strict";
  var O = QuestionsHub.O, U = QuestionsHub.U;
  QuestionsHub.lecture({
    id: "electrolytes", title: "Electrolytes (K, Mg, Cl, Phos)", short: "Electrolytes", by: "Wireman",
    decks: { "": "electrolytes" },
    objectives: [
      O(1, "Indicate the most abundant cations and anions in each fluid compartment.", [
        U(1, "Intracellular (2/3 of body water): cations K and Mg; anions phosphate and proteins", "13"),
        U(2, "Extracellular (1/3): cation Na; anions Cl and bicarbonate; ECF is 4/5 interstitial, 1/5 plasma", "13"),
        U(3, "A serum level measures plasma only; highs come from excess, shift or fluid loss, lows from depletion, shift or fluid gain", "15, 19"),
        U(4, "Rapid changes cause more symptoms; correct over a time frame similar to how the problem developed", "20")
      ], "Fluid compartments"),

      O(2, "Recall the tissue type that contains most of our potassium, absorption rate of potassium in the small intestines, and describe potassium adaptation.", [
        U(1, "98% of K is intracellular, mostly in muscle; normal serum 3.7-5.2 mEq/L", "22"),
        U(2, "Source is fruits and vegetables; about 90% absorbed by passive diffusion in the small intestine", "22"),
        U(3, "Potassium adaptation: the higher the intake, the higher the urinary excretion (in health); the kidneys always waste some K", "24, 51")
      ], "Potassium"),
      O(3, "Describe the role aldosterone, kidneys (including the nephron sites of reabsorption and excretion), and the Na+-K+-ATPase pump have in regulating potassium levels.", [
        U(1, "Kidneys excrete 90% of K; reabsorbed in the PCT and loop of Henle, excreted in the DCT in exchange for Na", "24-25"),
        U(2, "Aldosterone makes the kidney keep Na and waste K", "26"),
        U(3, "The Na-K-ATPase pump controls shifts between the intracellular and extracellular compartments", "26"),
        U(4, "Roles of K: nerve impulse and muscle contraction, water and acid-base balance, prevents cell edema", "28-29")
      ], "Potassium"),
      O(4, "Analyze the role that insulin, beta-adrenergic agonists and catecholamines have on altering potassium balance in hypokalemia and hyperkalemia.", [
        U(1, "Insulin, beta-agonists (albuterol, terbutaline, dobutamine) and catecholamines raise pump activity and shift K into cells (lower K)", "33"),
        U(2, "Alkalosis shifts K into cells (about 0.4 mEq/L drop per 0.1 pH rise); acidosis shifts K out (about 0.7 rise per 0.1 pH drop)", "33, 53"),
        U(3, "Shifts that raise K: insulin deficiency/hyperglycemia, beta-blockers, digitalis, tissue breakdown and exercise, transfusions", "53"),
        U(4, "The same shift is used to treat hyperkalemia: insulin with glucose and nebulized albuterol", "61")
      ], "Potassium"),
      O(5, "Recall the diagnostic serum values of hypokalemia and hyperkalemia.", [
        U(1, "Hypokalemia K <3.5 mEq/L; critical <2.5", "31, 42"),
        U(2, "Hyperkalemia K >5.5 mEq/L; critical >6.5", "51, 58")
      ], "Potassium"),
      O(6, "Describe the causes of hypokalemia and hyperkalemia. Identify associated drug causes (those discussed in lecture).", [
        U(1, "Hypokalemia mechanisms: low intake (rarely alone), shift into cells, extrarenal loss, renal loss", "32"),
        U(2, "Drugs are the most common cause of hypokalemia in the US: shift (beta-agonists, theophylline, insulin), renal (loop/thiazide diuretics, fludrocortisone, steroids, high-dose penicillins, Mg-wasting drugs), stool (Kayexalate)", "37"),
        U(3, "GI loss from infectious diarrhea is the most common cause in developing countries; also sweat, vomiting/NG suction", "34, 38"),
        U(4, "Renal causes of hypokalemia: mineralocorticoid excess (Cushing, Conn), Gitelman and Bartter (recessive), Liddle (dominant)", "38"),
        U(5, "Other hypokalemia causes: hypokalemic periodic paralysis, hypothermia, hypomagnesemia", "35-36"),
        U(6, "Pseudohyperkalemia is the most common cause overall: traumatic draw, tourniquet and fist clenching, stored sample, high platelets or WBC; suspect when asymptomatic with a normal ECG", "52"),
        U(7, "High K load: supplements, IV K, aged blood, hemolysis, tumor lysis syndrome", "54"),
        U(8, "Renal failure is the most common cause of true hyperkalemia; also hypoaldosteronism and adrenal insufficiency", "55"),
        U(9, "Drugs that raise K: K-sparing diuretics (spironolactone, eplerenone, amiloride, triamterene), NSAIDs, trimethoprim (Bactrim), ACEI/ARBs, heparin, beta-blockers, digitalis", "53, 55")
      ], "Potassium"),
      O(7, "Anticipate the S/S of hypokalemia based on serum value. Describe ECG findings and potentially life-threatening complications.", [
        U(1, "Asymptomatic until <3.0: thirst, nausea, constipation, weakness and cramps", "39"),
        U(2, "<2.5: hyporeflexia, rhabdomyolysis, confusion; <2.0: flaccid paralysis and respiratory failure", "40"),
        U(3, "ECG: flat broad T waves, prominent U waves, long QT, ventricular ectopy leading to VT; highest risk in the elderly, heart disease, digoxin", "41"),
        U(4, "Life-threatening complications: arrhythmias, paralysis, rhabdomyolysis, respiratory failure", "31, 44")
      ], "Potassium"),
      O(8, "Describe the supplemental workup for hypokalemia, including findings regarding urinary potassium excretion.", [
        U(1, "Cause is usually clear from history (drugs, diarrhea); otherwise metabolic alkalosis or stool loss", "42"),
        U(2, "Urine K <20 mEq/L = non-renal cause (diarrhea); >40 = renal cause (mineralocorticoid excess)", "43"),
        U(3, "Also check acid-base, serum magnesium and ECG/cardiac monitoring", "43")
      ], "Potassium"),
      O(9, "Develop a treatment plan for replacing the potassium deficit in mild/moderate and severe hypokalemia. Appropriately address underlying causes. Recall correct dosages for PO and IV supplementation. Describe monitoring during treatment. Explain why potassium replacement should never be given as a push/rapid bolus.", [
        U(1, "Mild/moderate (3.0-3.5, no serious findings): oral plus diet; PO 10-20 mEq 2-4 times a day (20-80 mEq/day)", "45-46"),
        U(2, "KCl is used most (needed for diuretic-induced low K with low Cl); K bicarbonate for metabolic acidosis; 10 mEq raises K about 0.1", "45-46"),
        U(3, "Severe (<3.0 or serious findings): IV KCl 20 mEq in 250 mL NS at 100 mL/h on a pump, never over 10 mEq/h", "47"),
        U(4, "Severe monitoring: continuous ECG, K every 3 h until >3.0 and symptoms resolve, then switch to oral", "47"),
        U(5, "Never push IV K: a rapid bolus causes fatal cardiac arrest", "48"),
        U(6, "Correct the cause: stop or lower offending drugs and correct low Mg or K won't correct; severe cases are admitted", "36, 44, 49")
      ], "Potassium"),
      O(10, "Anticipate ECG findings of hyperkalemia and life-threatening complications based on serum value.", [
        U(1, "Usually asymptomatic until 6.0; paresthesia, ascending weakness or paralysis, arrhythmias", "56"),
        U(2, "ECG ladder: peaked T (>6.0), long PR (>7.5), wide QRS, then VF and asystole (>9.0)", "57"),
        U(3, "Workup: repeat K, rule out pseudohyperkalemia, CBC, ECG", "58")
      ], "Potassium"),
      O(11, "Choose the most appropriate treatment plan for hyperkalemia when given clinical scenarios based on mild/moderate and severe hyperkalemia. Specifically recall dosages for calcium gluconate, calcium chloride, insulin with glucose, and albuterol.", [
        U(1, "Mild/moderate = 5.5-6.5 without symptoms or ECG changes; severe = >6.5, symptoms, ECG changes or expected rise (rhabdo, crush)", "59"),
        U(2, "Pillar 1, stabilize the heart: calcium gluconate 10% 30 mL over 10 min or calcium chloride 10% 10 mL over 10 min (stronger, needs a central line)", "60"),
        U(3, "Pillar 2, shift K in: regular insulin 10 units with glucose (D10 500 mL over 60 min or D50 50 mL); albuterol 10 mg nebulized; bicarbonate only with acidosis, never alone", "61"),
        U(4, "Pillar 3, remove K: loop diuretic, GI binder (patiromer), dialysis especially with kidney disease", "62"),
        U(5, "Mild/moderate: low-K diet, stop the cause (e.g., Septra), diuretic or binder as needed, dialysis if severe renal impairment", "63")
      ], "Potassium"),
      O(12, "Describe hyperkalemia prevention, as well as management in patients with end-stage renal disease.", [
        U(1, "Check K within one week of starting or raising drugs that raise K (ACEI, ARB)", "64"),
        U(2, "ESRD: low-K diet, avoid fasting, IV dextrose if NPO for surgery, avoid K-raising drugs", "64")
      ], "Potassium"),

      O(13, "Differentiate magnesium from the electrolytes based on the ability to regulate abnormal levels (“the orphan”) and describe the regulators of magnesium (kidney and skeletal system).", [
        U(1, "The orphan: Mg does not exchange readily between cells and blood and has no known hormone regulating it", "68"),
        U(2, "Body Mg is mostly intracellular (60% bone, <1% serum); normal serum 1.5-2.5 mEq/L", "67"),
        U(3, "Kidneys are the main regulator, reabsorbing mostly in the loop of Henle (70%); bone adjusts slowly", "70")
      ], "Magnesium"),
      O(14, "Describe the major source of magnesium intake.", [
        U(1, "Fiber-containing foods: nuts, seeds, green leafy vegetables, legumes, fortified cereal; about one-third absorbed in the small intestine", "67, 69"),
        U(2, "Roles: cofactor in 300+ enzymes, neuromuscular function, Ca and K transport, bone, clotting", "69")
      ], "Magnesium"),
      O(15, "Recall the diagnostic serum values of hypomagnesemia and hypermagnesemia. Identify associated drugs (those discussed in the lecture).", [
        U(1, "Hypomagnesemia <1.5 mEq/L (critical <0.5); hypermagnesemia >2.5", "72, 87"),
        U(2, "Suspect low Mg with alcohol use, diuretics, chronic diarrhea, PPIs, or unexplained low Ca, refractory low K, ventricular arrhythmias", "72")
      ], "Magnesium"),
      O(16, "Describe the etiologies of hypomagnesemia. Identify associated drugs (those discussed in the lecture).", [
        U(1, "Chronic alcoholism (poor diet, GI loss, renal wasting, pancreatitis, ketoacidosis)", "73"),
        U(2, "Chronic diarrhea and fat malabsorption (Crohn's, celiac, bowel resection); diabetes (glucose diuresis); elderly", "73-74"),
        U(3, "Drugs: PPIs (over 1 year), loop and thiazide diuretics, aminoglycosides, amphotericin B, cisplatin, cyclosporine", "75")
      ], "Magnesium"),
      O(17, "Describe the correlation of hypomagnesemia with parathyroid hormone and hypokalemia.", [
        U(1, "Low Mg causes PTH resistance, then low PTH secretion, so low vitamin D and low Ca that won't correct until Mg is fixed", "76"),
        U(2, "Low Mg raises renal K loss; hypokalemia won't correct until Mg is normal", "36, 77")
      ], "Magnesium"),
      O(18, "Correlate history, physical exam, ECG, and lab findings to diagnose hypomagnesemia.", [
        U(1, "Symptoms overlap with low Ca and low K: nausea, weakness, tingling, cramps, seizures, arrhythmias", "78"),
        U(2, "ECG: long QT and torsades de pointes, can degenerate to VF", "78, 80"),
        U(3, "Workup: Mg and other electrolytes (Ca often low), kidney function, PTH (suppressed), vitamin D (low)", "79")
      ], "Magnesium"),
      O(19, "Apply this knowledge to identify the most likely etiology.", [
        U(1, "24-h urine Mg over 30 mg/day = renal wasting (diuretics, drugs); low urine Mg = GI loss or poor intake", "79"),
        U(2, "Match the history to the cause: alcohol, chronic PPI, diuretic, cisplatin or amphotericin, diarrhea or malabsorption", "72-75")
      ], "Magnesium"),
      O(20, "Choose an appropriate treatment plan for mild hypomagnesemia.", [
        U(1, "Mild (0.8-1.4), chronic, asymptomatic: outpatient oral elemental Mg in divided doses, sustained-release preferred (Slo-Mag, Mag-Delay, Mg oxide)", "81")
      ], "Magnesium"),
      O(21, "For severe hypomagnesemia, differentiate between hemodynamically unstable and hemodynamically stable to formulate the most appropriate treatment plan. Compare specific dosing in patients that are unstable versus stable.", [
        U(1, "Severe (<0.8) or symptomatic (tetany, arrhythmia, seizure): ER/admission with continuous cardiac monitoring", "82"),
        U(2, "Unstable (torsades): magnesium sulfate 1-2 g IV over 2-15 min", "83"),
        U(3, "Stable: magnesium sulfate 1-2 g IV over 5-60 min, then 4-8 g over 12-24 h until Mg >0.8", "83")
      ], "Magnesium"),
      O(22, "Explain the risks of treating hypomagnesemia in patients with compromised renal function and adjust the treatment plan. Describe the role of potassium-sparing diuretics in hypomagnesemia.", [
        U(1, "Renal failure can't clear Mg, risking severe hypermagnesemia: cut the dose by 50% and check Mg before each dose", "84"),
        U(2, "K-sparing diuretics help by increasing renal Mg reabsorption; also correct the cause", "85")
      ], "Magnesium"),
      O(23, "Describe etiologies that may result in elevated magnesium levels. Identify associated drugs (those discussed in the lecture).", [
        U(1, "Renal insufficiency is the most common cause; Mg antacids and laxatives are contraindicated in it", "87-88"),
        U(2, "Excess intake: IV Mg for pre-eclampsia/eclampsia, Epsom salt, Mg enemas and laxatives (Mg citrate)", "89")
      ], "Magnesium"),
      O(24, "Correlate the signs/symptoms of hypermagnesemia with lab findings. Describe ECG findings.", [
        U(1, "High Mg acts like a calcium-channel blocker: weakness, hyporeflexia, hypotension, bradycardia; it also suppresses PTH (low Ca)", "90, 92"),
        U(2, "Asymptomatic until 4; 4-6: nausea, flushing, lethargy, diminished DTRs", "91"),
        U(3, "6-10: absent DTRs, somnolence, hypotension, bradycardia; ECG long PR, wide QRS, long QT", "92"),
        U(4, ">10: flaccid paralysis, apnea, complete heart block, arrest; respiratory failure comes before cardiac collapse", "93")
      ], "Magnesium"),
      O(25, "Correlate renal function (eGFR) with the most appropriate treatment plan (do not need to know specific dosing).", [
        U(1, "GFR >45: stop Mg intake, may add a loop diuretic", "94"),
        U(2, "GFR 15-45: stop Mg, IV normal saline plus a loop diuretic", "95"),
        U(3, "GFR <15: IV calcium plus hemodialysis", "95")
      ], "Magnesium"),

      O(26, "Recall the normal sites of excretion and major source of intake. Recall that it is a major component of gastric acid. Recall the diagnostic serum values of hypochloremia and hyperchloremia.", [
        U(1, "Cl is the major ECF anion; 90% excreted in urine; source is salty foods; reabsorbed in the PCT along with Na and water", "98-99"),
        U(2, "Major component of gastric juice, so vomiting and NG suction lower it", "99, 103"),
        U(3, "Normal 97-107; hypochloremia <97, hyperchloremia >107; it is a concentration, so fluid shifts change it", "100, 102, 113")
      ], "Chloride"),
      O(27, "Identify the major extrarenal and genetic etiologies of extrarenal hypochloremia, as well as the medications associated with low chloride levels.", [
        U(1, "Usually with hyponatremia; most common cause is volume depletion", "102"),
        U(2, "Extrarenal: vomiting, NG suction, small bowel fistulas, burns (low salt intake is not a US problem)", "103"),
        U(3, "Renal and dilutional causes: diuretic abuse, salt-losing nephropathy, adrenal insufficiency; CHF, cirrhosis, nephrotic syndrome, SIADH", "104-106"),
        U(4, "Acid-base: metabolic alkalosis and compensated respiratory acidosis; genetic: cystic fibrosis and Bartter syndrome", "107"),
        U(5, "Medications: loop and thiazide diuretics, aldosterone, ACTH, corticosteroids, bicarbonate, laxatives", "108")
      ], "Chloride"),
      O(28, "Recall the treatment options for hypochloremia (do not need to know specific dosing).", [
        U(1, "No specific symptoms: dehydration, shallow breathing, muscle twitching; check BMP, pH, CO2, osmolality, ABG", "109-110"),
        U(2, "Treat the cause (e.g., metabolic alkalosis), stop diuretics, give IV normal saline, then KCl if more is needed", "111")
      ], "Chloride"),
      O(29, "Describe the association of hyperchloremia with excessive IV hydration and demonstrate cognizance of fluid management.", [
        U(1, "Hyperchloremia usually comes from too much IV normal saline and travels with hypernatremia: be mindful with fluids", "113")
      ], "Chloride"),

      O(30, "Recall the electrolytes that bind together to build and maintain bone health. Describe the major source of dietary phosphate. Recall factors that increase and decrease absorption rate.", [
        U(1, "Phosphate is the most abundant intracellular anion; 85% is in bone and teeth, bound to calcium", "117"),
        U(2, "Source: processed foods, soda and protein; US intake far exceeds need; 70-90% absorbed in the small intestine", "118"),
        U(3, "Calcitriol (vitamin D) increases absorption; antacids (Al, Ca, Mg) and diarrhea/malabsorption decrease it", "118")
      ], "Phosphate"),
      O(31, "Describe the regulation sites and regulators of phosphate homeostasis.", [
        U(1, "Sites: kidneys (main regulator, PCT reabsorption up to nearly 100%), small intestine, bone", "120-122"),
        U(2, "PTH pulls phosphate from bone, makes the PCT excrete more, and stimulates calcitriol", "123"),
        U(3, "Calcitriol raises gut and bone phosphate; phosphatonins (FGF23) lower renal reabsorption and calcitriol", "123")
      ], "Phosphate"),
      O(32, "Recall the diagnostic serum values of hypophosphatemia and hyperphosphatemia.", [
        U(1, "Hypophosphatemia <2.5 mg/dL (critical <1); hyperphosphatemia >4.5 mg/dL", "125, 146")
      ], "Phosphate"),
      O(33, "Describe the effects of glycolysis on phosphate levels and situations in which glycolysis is accelerated.", [
        U(1, "Glycolysis uses phosphate to make ATP, so faster glycolysis pulls phosphate into cells and serum phosphate drops", "126"),
        U(2, "Insulin surges: DKA treatment and refeeding in malnutrition, alcoholism or anorexia", "127, 130"),
        U(3, "Acute respiratory alkalosis (PCO2 <20) and hungry bone syndrome after parathyroidectomy", "128")
      ], "Phosphate"),
      O(34, "Describe factors that cause clinically significant hypophosphatemia to develop regarding decreased intestinal absorption. Recall medications that decrease intestinal absorption.", [
        U(1, "Poor intake alone rarely causes it (kidney reabsorbs nearly all); needs very low intake plus chronic diarrhea or malabsorption", "129"),
        U(2, "Starvation itself doesn't lower phosphate; refeeding without phosphate does", "130"),
        U(3, "Drugs: antacids (Al, Mg, Ca) and phosphate binders with heavy use or renal disease; very high-dose niacin", "131")
      ], "Phosphate"),
      O(35, "Describe the etiologies of increased urinary phosphate excretion.", [
        U(1, "Hyperparathyroidism and vitamin D deficiency (secondary hyperparathyroidism)", "132"),
        U(2, "Fanconi syndrome (often multiple myeloma), genetic defects, osmotic diuresis, volume expansion, IV iron, chemo", "133"),
        U(3, "Continuous renal replacement therapy removes phosphate; supplement to prevent it", "134")
      ], "Phosphate"),
      O(36, "Describe clinical manifestations that may result from hypophosphatemia.", [
        U(1, "Symptoms usually at <1 mg/dL: encephalopathy from low ATP (confusion, seizures, coma)", "135"),
        U(2, "Muscle weakness: respiratory failure, trouble weaning from the ventilator, ileus, dysphagia", "135"),
        U(3, "Cell instability: rhabdomyolysis (can hide the deficit), hemolysis, platelet and WBC dysfunction", "136"),
        U(4, "Chronic: osteomalacia, rickets, bone pain and fractures", "137")
      ], "Phosphate"),
      O(37, "Correlate results of a 24-hour urine collection with a renal or extrarenal etiology of hypophosphatemia.", [
        U(1, "Urine phosphate >100 mg/day (or spot ≥5%) = renal wasting; lower = kidneys responding, non-renal cause", "138"),
        U(2, "Other workup: electrolytes, kidney function, CBC, PTH, vitamin D, CK", "139")
      ], "Phosphate"),
      O(38, "Formulate a treatment plan based on mild, moderate, or severe hypophosphatemia (Specifically recall dosing for oral replacement). Choose appropriate times to switch from IV to oral replacement and describe the appropriate time to discontinue replacement. Recall the importance of treating any concurrent magnesium deficiency.", [
        U(1, "Mild (2.0-2.5): treat the cause (e.g., vitamin D); most need no replacement", "140"),
        U(2, "Moderate (1.0-2.0): oral sodium-potassium phosphate in 3 divided doses (e.g., 250 mmol three times a day)", "141"),
        U(3, "Severe (<1.0): IV sodium phosphate, with risk of high phosphate binding Ca (hypocalcemia, arrhythmia); switch to oral at 1.5", "142"),
        U(4, "Stop replacement at ≥2.0 mg/dL; treat any magnesium deficit; follow with PCP", "143-144")
      ], "Phosphate"),
      O(39, "Regarding hyperphosphatemia, describe the causes of decreased renal phosphate excretion, including the most common cause.", [
        U(1, "Advanced CKD (GFR <20) is the most common cause; also AKI", "148"),
        U(2, "Hypoparathyroidism, acromegaly, bisphosphonates and vitamin D toxicity increase renal reabsorption", "148")
      ], "Phosphate"),
      O(40, "Describe etiologies of excessive exogenous and endogenous hyperphosphatemia. Associate metabolic acidosis with hyperphosphatemia.", [
        U(1, "A load must be large and fast; usually in patients with CKD", "149"),
        U(2, "Exogenous: vitamin D toxicity, phosphate laxatives/enemas, IV sodium phosphate", "149"),
        U(3, "Endogenous: cell breakdown (rhabdomyolysis, tumor lysis), with high K too", "149"),
        U(4, "Metabolic acidosis slows glycolysis so phosphate stays in the ECF", "150")
      ], "Phosphate"),
      O(41, "Identify medical conditions and medications that may cause pseudohyperkalemia.", [
        U(1, "The slides teach this as pseudohyperphosphatemia (falsely high assay): hyperglobulinemia (myeloma), hyperlipidemia, hyperbilirubinemia", "151"),
        U(2, "Drugs causing pseudohyperphosphatemia: amphotericin B, heparin, recombinant tPA", "151")
      ], "Phosphate"),
      O(42, "Explain the correlation of hyperphosphatemia with hypocalcemia. Describe the clinical manifestations of hyperphosphatemia with concurrent hypocalcemia.", [
        U(1, "Phosphate binds calcium and lowers vitamin D, causing hypocalcemia; long-term it calcifies valves, joints, eyes and organs", "152"),
        U(2, "Mostly asymptomatic; with low Ca: cramps, tetany, carpopedal spasm, perioral tingling, hyperreflexia", "153"),
        U(3, "Chvostek (tap facial nerve, face twitches) and Trousseau (BP cuff above SBP for 5 min, carpal spasm)", "154"),
        U(4, "Workup: calcium, renal function, vitamin D, PTH, 24-h urine", "155")
      ], "Phosphate"),
      O(43, "Develop treatment plans for hyperphosphatemia based on the following: Acute symptomatic presentation with hypocalcemia and renal function (intact vs. compromised). Chronic presentation, including dietary restriction and phosphate binders. Specifically, recall the preferred phosphate binder and the caution associated with calcium-containing binders. Recall that phosphate binders must be taken with food.", [
        U(1, "Acute with symptomatic hypocalcemia: saline infusion if kidneys work (resolves in 6-12 h); hemodialysis if they don't", "156"),
        U(2, "Chronic (CKD): low-phosphate diet (limit processed foods and soda), then a binder", "157"),
        U(3, "Non-calcium binder sevelamer is preferred; calcium binders (carbonate, acetate) only with low Ca and with caution (hypercalcemia)", "158"),
        U(4, "Binders must be taken with meals", "158")
      ], "Phosphate")
    ]
  });
})();
