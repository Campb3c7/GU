/* Electrolytes: K, Mg, Cl, Phos (Wireman). Learn/Test/Apply by objective block, from the deck
   (source-material/text/electrolytes.md). Learn cards follow Anna's class chart (electrolytes-chart.docx):
   general info, etiology, clinical manifestations, evaluation, management. Section 14 is that chart filled in.
   Every drug is named by generic AND brand. Anything not in the deck is marked "(standard teaching)".
   q(prompt, answer, [3 wrong], why, card) builds a question with the answer first; app.js shuffles choices.
   Objective ids are progress keys: never rename. Only append questions. */
(function () {
  "use strict";
  function q(prompt, answer, wrong, why, card) {
    var o = { prompt: prompt, choices: [answer].concat(wrong), correct: 0, explanation: why };
    if (card != null) o.card = card;
    return o;
  }
  window.GU_OBJECTIVES = window.GU_OBJECTIVES || {};
  window.GU_OBJECTIVES["electrolytes"] = [
    /* ------------------------------------------------------------ 1 */
    {
      id: "01-compartments-and-basics",
      title: "1. Fluid compartments and electrolyte basics",
      description: "Indicate the most abundant cations and anions in each fluid compartment.",
      cards: [
        { title: "Where the water is", highYield: true, html:
          "<p>Water ≈ <b>60% of body weight</b> (less with more body fat).</p>" +
          "<table><tr><th>Compartment</th><th>Share</th><th>Cations</th><th>Anions</th></tr>" +
          "<tr><td><b>Intracellular (ICF)</b></td><td><b>2/3</b> of body water</td><td><b>K</b>, Mg</td><td><b>Phosphate</b>, proteins</td></tr>" +
          "<tr><td><b>Extracellular (ECF)</b></td><td><b>1/3</b>: interstitial 4/5, plasma 1/5</td><td><b>Na</b></td><td><b>Cl</b>, HCO3</td></tr></table>" +
          "<div class=\"box-hy\"><span class=\"lbl\">Key point</span>Mnemonic: <b>\"K-Mg-Phos stay home (in the cell); Na-Cl go out.\"</b></div>" },
        { title: "What a lab draw measures", highYield: true, html:
          "<p>A serum level = <b>plasma</b> only (1/5 of the 1/3 ECF). Since K, Mg and phosphate live mostly inside cells, a serum value can hide a large total-body deficit.</p>" +
          "<p><b>BMP</b> = Na, K, Cl, CO2/HCO3, BUN, Cr, glucose (+ Ca). <b>CMP</b> adds albumin, total protein, AST, ALT, bilirubin, ALP. <b>Mg and phosphate are in neither</b>: order separately.</p>" +
          "<p>Units: mEq/L (US) or mmol/L (SI). Urine lytes (24-h = accurate; spot = quick) show whether the <b>kidney</b> is wasting or saving.</p>" },
        { title: "General rules", html:
          "<p><b>High</b> serum value = too much ion, shift <b>out</b> of cells, or <b>fluid loss</b>. <b>Low</b> = too little, shift <b>in</b>, or <b>fluid gain</b>.</p>" +
          "<p><b>Speed matters</b>: rapid changes cause more symptoms; correct over about the <b>same time</b> the problem took to develop.</p>" }
      ],
      test: [
        q("What is the major extracellular cation?", "Sodium", ["Potassium", "Magnesium", "Calcium"], "Sodium dominates the ECF.", 0),
        q("What is the major intracellular anion?", "Phosphate", ["Chloride", "Bicarbonate", "Sodium"], "Phosphate balances K inside cells.", 0),
        q("What share of body water is extracellular?", "1/3", ["2/3", "1/5", "4/5"], "ICF is 2/3 and ECF is 1/3.", 0),
        q("Which electrolytes need a separate order from a CMP?", "Magnesium and phosphate", ["Potassium and calcium", "Sodium and chloride", "Bicarbonate and BUN"], "Neither panel includes Mg or phosphate.", 1),
        q("A serum electrolyte level reflects which compartment?", "Plasma", ["Intracellular fluid", "Interstitial fluid", "Bone"], "Blood draws sample plasma only.", 1),
        q("Which change raises a serum level without adding any ion?", "Fluid loss", ["Fluid gain", "Shift into cells", "Renal wasting"], "Losing water concentrates the ion.", 2)
      ],
      apply: [
        q("A patient has slowly developed hyponatremia over three weeks. How fast should it be corrected?", "Slowly, over a similar time frame", ["As fast as possible", "Within one hour", "It should not be corrected"], "Correction should match the pace of onset.", 2),
        q("A patient has normal serum potassium after weeks of diarrhea, yet is weak. What explains a normal level despite losses?", "Serum shows only plasma, while most K is inside cells", ["Diarrhea doesn't lose potassium", "The lab measures intracellular K", "Weakness is never from potassium"], "A small plasma sample can hide a total-body deficit.", 1),
        q("You order a BMP and need Mg and phosphate too. What else do you order?", "Separate magnesium and phosphate levels", ["Nothing, they are included", "A CBC", "A urinalysis"], "Mg and phosphate are not in the BMP or CMP.", 1)
      ]
    },
    /* ------------------------------------------------------------ 2 */
    {
      id: "02-potassium-basics",
      title: "2. Potassium: stores, absorption, adaptation and regulation",
      description: "Recall the tissue type that contains most of our potassium, absorption rate of potassium in the small intestines, and describe potassium adaptation. Describe the role aldosterone, kidneys (including the nephron sites of reabsorption and excretion), and the Na+-K+-ATPase pump have in regulating potassium levels. Analyze the role that insulin, beta-adrenergic agonists and catecholamines have on altering potassium balance.",
      cards: [
        { title: "Potassium: general info", highYield: true, html:
          "<ul><li><b>98% intracellular</b>, mostly in <b>muscle</b>.</li><li>Intake <b>40-120 mEq/day</b> (fruits and vegetables: figs, avocados, bananas, potatoes, spinach, tomatoes).</li><li><b>90% absorbed</b> by passive diffusion, mainly in the <b>small intestine</b>.</li><li>Serum <b>3.7-5.2 mEq/L</b>.</li></ul>" },
        { title: "The kidney and adaptation", highYield: true, html:
          "<p><b>90%</b> excreted by the kidney (rest stool, sweat). <b>Reabsorbed: PCT and loop of Henle. Excreted: DCT</b> (in exchange for Na).</p>" +
          "<p>Can excrete up to <b>6 mEq/kg/day</b>, but always wastes at least <b>5 mmol/day</b>.</p>" +
          "<div class=\"box-hy\"><span class=\"lbl\">Key point</span><b>Potassium adaptation</b>: the higher the intake, the higher the urine K (in health). So diet alone rarely causes hyperkalemia unless the load is acute.</div>" },
        { title: "Aldosterone and the Na-K pump", highYield: true, html:
          "<p><b>Aldosterone</b>: kidney <b>keeps Na, wastes K</b>.</p>" +
          "<p><b>Na-K-ATPase</b> controls shifts between ECF and ICF. Things that <b>speed the pump push K into cells</b> (serum K falls): <b>insulin</b>, <b>β-agonists</b> (albuterol (ProAir), terbutaline, dobutamine), <b>catecholamines</b> (dopamine, epinephrine, norepinephrine).</p>" +
          "<table><tr><th>pH</th><th>K shift</th><th>Rule</th></tr><tr><td><b>Alkalosis</b></td><td>K into cells</td><td>K ↓ <b>0.4</b> per 0.1 pH rise</td></tr><tr><td><b>Acidosis</b></td><td>K out of cells</td><td>K ↑ <b>0.7</b> per 0.1 pH fall</td></tr></table>" +
          "<p>Opposite side: <b>beta-blockers</b>, <b>insulin deficiency</b>, <b>digoxin (Lanoxin)</b> let K leak out (serum K rises).</p>" },
        { title: "What potassium does", html:
          "<p>With Na: <b>water and acid-base balance</b>; the Na-K flux makes the <b>resting potential</b> for nerve and muscle (why K problems cause arrhythmias and weakness); pumping Na out <b>prevents cell edema</b>. Also protein synthesis, carbohydrate metabolism and <b>glucose → glycogen</b>.</p>" }
      ],
      test: [
        q("Which tissue holds most body potassium?", "Muscle", ["Bone", "Plasma", "Fat"], "About 98% is intracellular, mainly in muscle.", 0),
        q("What percent of dietary potassium is absorbed?", "90%", ["33%", "50%", "10%"], "K is absorbed well by passive diffusion.", 0),
        q("Where is potassium excreted in the nephron?", "Distal convoluted tubule", ["Loop of Henle", "Proximal tubule", "Glomerulus"], "The DCT secretes K in exchange for Na.", 1),
        q("What is potassium adaptation?", "Urine K rises as intake rises", ["Gut absorption falls as intake rises", "Cells release K as intake rises", "Aldosterone falls with intake"], "Healthy kidneys match excretion to intake.", 1),
        q("What effect does aldosterone have on potassium?", "Increases its excretion", ["Increases its reabsorption", "Shifts it out of cells", "Blocks its absorption"], "Aldosterone conserves Na and wastes K.", 2),
        q("Which drug shifts potassium into cells?", "Albuterol (ProAir)", ["Propranolol (Inderal)", "Spironolactone (Aldactone)", "Digoxin (Lanoxin)"], "Beta-agonists speed the Na-K pump.", 2),
        q("Serum K changes by how much for each 0.1 rise in pH?", "Falls 0.4 mEq/L", ["Rises 0.7 mEq/L", "Falls 0.7 mEq/L", "Rises 0.4 mEq/L"], "Alkalosis pushes K into cells.", 2),
        q("What is the normal serum potassium in the deck?", "3.7-5.2 mEq/L", ["3.0-4.0 mEq/L", "5.5-6.5 mEq/L", "1.5-2.5 mEq/L"], "Labs vary, but this is the deck's range.", 0)
      ],
      apply: [
        q("A patient in the ICU on a dobutamine drip has a new K of 3.2. What is the mechanism?", "Beta-agonist shift of potassium into cells", ["Renal potassium wasting", "GI loss", "Pseudohypokalemia"], "Dobutamine stimulates beta receptors that drive the pump.", 2),
        q("A patient's pH rises from 7.40 to 7.60 after vomiting; K was 4.2. What K do you predict from the shift alone?", "About 3.4", ["About 3.8", "About 5.6", "About 4.2"], "Two 0.1 steps of alkalosis lower K about 0.8.", 2),
        q("A healthy person eats a high-potassium diet with normal kidneys. What happens to serum K?", "Stays normal as urine K rises", ["Rises to above 6", "Falls", "Shifts into bone"], "Potassium adaptation keeps the level normal.", 1),
        q("A patient with an adrenal adenoma making aldosterone has hypertension. Which potassium result fits?", "Low K with high urine K", ["High K with low urine K", "Normal K with low urine K", "High K with high urine K"], "Aldosterone wastes K in the urine.", 2)
      ]
    },
    /* ------------------------------------------------------------ 3 */
    {
      id: "03-hypokalemia-causes",
      title: "3. Hypokalemia: definition and causes",
      description: "Recall the diagnostic serum values of hypokalemia. Describe the causes of hypokalemia. Identify associated drug causes (those discussed in lecture).",
      cards: [
        { title: "Hypokalemia: numbers", highYield: true, html:
          "<p>K <b>&lt;3.5 mEq/L</b>; critical <b>&lt;2.5</b>. Most dangerous consequences: <b>arrhythmias</b>, <b>paralysis</b> (including respiratory failure), <b>rhabdomyolysis</b>.</p>" +
          "<p>Four mechanisms: <b>low intake</b> (rarely alone), <b>shift into cells</b>, <b>extra-renal loss</b>, <b>renal loss</b>.</p>" },
        { title: "Etiology", highYield: true, html:
          "<table><tr><th>Shift in</th><td>Insulin, β-agonists, catecholamines, <b>alkalosis</b>, hypothermia, hypokalemic periodic paralysis (autosomal dominant)</td></tr>" +
          "<tr><th>Extra-renal</th><td>GI loss, sweat; <b>infectious diarrhea = MCC in developing countries</b></td></tr>" +
          "<tr><th>Renal</th><td>Loop/thiazide diuretics; <b>Cushing</b> (cortisol), <b>Conn</b> (aldosterone tumor); <b>Gitelman, Bartter</b> (recessive), <b>Liddle</b> (dominant); vomiting/NG suction</td></tr>" +
          "<tr><th>Low Mg</th><td>Increases urine K loss: <b>fix Mg or K won't correct</b></td></tr></table>" },
        { title: "Drugs: the most common US cause", highYield: true, html:
          "<table><tr><th>Shift</th><td>β2-agonists (epinephrine, bronchodilators, decongestants, tocolytics), theophylline, caffeine, verapamil overdose, chloroquine, insulin overdose</td></tr>" +
          "<tr><th>Renal loss</th><td>Diuretics: acetazolamide (Diamox), thiazides (HCTZ (Microzide)), chlorthalidone (Thalitone), furosemide (Lasix); fludrocortisone (Florinef); high-dose steroids; high-dose penicillin, nafcillin; Mg-depleting: aminoglycosides, cisplatin (Platinol), foscarnet (Foscavir), amphotericin B (AmBisome)</td></tr>" +
          "<tr><th>Stool loss</th><td>Phenolphthalein laxatives, sodium polystyrene sulfonate (Kayexalate)</td></tr></table>" }
      ],
      test: [
        q("What K level defines hypokalemia?", "Below 3.5 mEq/L", ["Below 3.7 mEq/L", "Below 3.0 mEq/L", "Below 2.5 mEq/L"], "Under 3.5 is hypokalemia.", 0),
        q("What is critically low potassium?", "Below 2.5 mEq/L", ["Below 3.0 mEq/L", "Below 3.5 mEq/L", "Below 2.0 mEq/L"], "Under 2.5 is the critical value.", 0),
        q("What is the most common cause of hypokalemia in the US?", "Drugs", ["Diarrhea", "Low intake", "Bartter syndrome"], "Medications lead in the US.", 2),
        q("Which genetic cause of hypokalemia is autosomal dominant?", "Liddle syndrome", ["Gitelman syndrome", "Bartter syndrome", "Cystic fibrosis"], "Gitelman and Bartter are recessive.", 1),
        q("Which diuretic causes hypokalemia?", "Hydrochlorothiazide (Microzide)", ["Spironolactone (Aldactone)", "Amiloride (Midamor)", "Triamterene (Dyrenium)"], "Thiazides waste K; the others spare it.", 2),
        q("Which deficiency makes hypokalemia refractory?", "Magnesium", ["Phosphate", "Chloride", "Calcium"], "Low Mg keeps the kidney wasting K.", 1),
        q("Which antiviral is on the Mg-depleting list that causes hypokalemia?", "Foscarnet (Foscavir)", ["Acyclovir (Zovirax)", "Oseltamivir (Tamiflu)", "Valacyclovir (Valtrex)"], "Foscarnet wastes Mg and K.", 2)
      ],
      apply: [
        q("A 30-year-old woman with asthma uses albuterol many times a day and drinks a lot of coffee. Her K is 3.1. What is the main mechanism?", "Shift of potassium into cells", ["Renal wasting from aldosterone", "Stool loss", "Low intake"], "Beta-agonists and caffeine both drive K into cells.", 2),
        q("A 45-year-old with resistant hypertension has K 2.9 and high urine K, not on diuretics. What is the likely cause?", "Conn syndrome (primary hyperaldosteronism)", ["Diarrhea", "Hypokalemic periodic paralysis", "Insulin overdose"], "Hypertension plus renal K wasting points to aldosterone excess.", 1),
        q("A patient on furosemide (Lasix) has K 3.0 that hasn't improved with oral KCl for a week. What should you check?", "Magnesium", ["Chloride", "Phosphate", "Sodium"], "Low Mg makes hypokalemia refractory.", 1),
        q("A traveler returns with days of watery infectious diarrhea and K 3.0. Which category of cause is this?", "Extra-renal GI loss", ["Renal loss", "Transcellular shift", "Drug effect"], "Diarrhea loses potassium in stool.", 1),
        q("A patient takes acetazolamide (Diamox) for altitude sickness and feels weak. Which lab change fits?", "Low potassium", ["High potassium", "High magnesium", "High phosphate"], "Acetazolamide is on the renal-loss drug list.", 2)
      ]
    },
    /* ------------------------------------------------------------ 4 */
    {
      id: "04-hypokalemia-signs-workup",
      title: "4. Hypokalemia: symptoms, ECG and workup",
      description: "Anticipate the S/S of hypokalemia based on serum value. Describe ECG findings and potentially life-threatening complications. Describe the supplemental workup for hypokalemia, including findings regarding urinary potassium excretion.",
      cards: [
        { title: "Clinical manifestations by level", highYield: true, html:
          "<table><tr><th>K level</th><th>Findings</th></tr>" +
          "<tr><td>3.0-3.5</td><td>Usually <b>none</b></td></tr>" +
          "<tr><td><b>&lt;3.0</b></td><td>Thirst, anorexia, N/V, <b>constipation</b>, abdominal distension, <b>weakness and cramps</b></td></tr>" +
          "<tr><td><b>&lt;2.5</b></td><td><b>Hyporeflexia</b>, <b>rhabdomyolysis</b>, confusion, depression</td></tr>" +
          "<tr><td><b>&lt;2.0</b></td><td><b>Flaccid paralysis</b>, <b>respiratory failure</b> (diaphragm)</td></tr></table>" },
        { title: "ECG", highYield: true, html:
          "<p>Hallmark: <b>flattened, broad T waves</b> + <b>prominent U waves</b>; may <b>prolong QT</b>; ectopic ventricular beats → <b>VT</b>.</p>" +
          "<p>Highest risk: older patients, heart disease, antiarrhythmics such as <b>digoxin (Lanoxin)</b>.</p>" },
        { title: "Evaluation", highYield: true, html:
          "<p>K <b>&lt;3.5</b> makes the diagnosis. Cause is usually obvious from the <b>history and med list</b>: drugs first, then <b>metabolic alkalosis</b> or <b>diarrhea</b>.</p>" +
          "<table><tr><th>Urine K</th><th>Meaning</th></tr><tr><td><b>&lt;20 mEq/L</b> (appropriately low)</td><td><b>Non-renal</b> (diarrhea)</td></tr><tr><td><b>&gt;40 mEq/L</b> (inappropriately high)</td><td><b>Renal</b> (mineralocorticoid excess)</td></tr></table>" +
          "<p>Plus acid-base status, <b>serum Mg</b>, ECG/monitoring.</p>" }
      ],
      test: [
        q("Below what K level do symptoms usually begin?", "3.0 mEq/L", ["3.5 mEq/L", "2.5 mEq/L", "4.0 mEq/L"], "Most are asymptomatic above 3.0.", 0),
        q("Flaccid paralysis and respiratory failure appear below what K?", "2.0 mEq/L", ["3.0 mEq/L", "2.5 mEq/L", "3.5 mEq/L"], "Diaphragm weakness comes at the lowest levels.", 0),
        q("What is the ECG hallmark of hypokalemia?", "Flat broad T waves with U waves", ["Peaked T waves", "Wide QRS sine waves", "Short QT"], "U waves mark low K.", 1),
        q("Urine K of 15 mEq/L in hypokalemia points to what?", "Non-renal loss", ["Renal loss", "Conn syndrome", "Diuretic use"], "The kidney is holding K appropriately.", 2),
        q("Urine K above what value suggests a renal cause?", "40 mEq/L", ["20 mEq/L", "10 mEq/L", "100 mEq/L"], "Over 40 is inappropriate wasting.", 2),
        q("Which drug raises the arrhythmia risk of hypokalemia?", "Digoxin (Lanoxin)", ["Acetaminophen (Tylenol)", "Omeprazole (Prilosec)", "Atorvastatin (Lipitor)"], "Low K increases digoxin toxicity.", 1)
      ],
      apply: [
        q("An 80-year-old on digoxin (Lanoxin) and HCTZ has K 2.9 and new frequent PVCs. What is the main concern?", "Ventricular arrhythmia such as VT", ["Hypertensive crisis", "Tetany", "Peaked T waves"], "Low K plus digoxin raises ventricular ectopy risk.", 1),
        q("A patient with K 2.3 has weakness, low reflexes and dark urine. What complication is likely?", "Rhabdomyolysis", ["Hemolysis", "Kidney stone", "Hepatitis"], "Below 2.5, muscle breaks down.", 0),
        q("A woman with K 3.0 and normal blood pressure has a urine K of 10 mEq/L. Which cause fits best?", "Laxative or diarrhea loss", ["Liddle syndrome", "Conn syndrome", "Loop diuretic"], "Low urine K means a non-renal cause.", 2),
        q("A patient with K 3.1 has an ECG showing a long QT. Which other lab should be drawn?", "Magnesium", ["Lipase", "Troponin only", "Ammonia"], "Mg is part of the hypokalemia workup.", 2)
      ]
    },
    /* ------------------------------------------------------------ 5 */
    {
      id: "05-hypokalemia-treatment",
      title: "5. Hypokalemia: replacing potassium",
      description: "Develop a treatment plan for replacing the potassium deficit in mild/moderate and severe hypokalemia. Appropriately address underlying causes. Recall correct dosages for PO and IV supplementation. Describe monitoring during treatment. Explain why potassium replacement should never be given as a push/rapid bolus.",
      cards: [
        { title: "Goals", html:
          "<p>Prevent the killers (arrhythmia, paralysis, rhabdo, diaphragm weakness); <b>replace the deficit</b>; <b>fix the cause</b>: correct <b>Mg</b>, stop or lower offending drugs.</p>" },
        { title: "Mild to moderate (3.0-3.5)", highYield: true, html:
          "<p><b>Oral</b> is safest. Diet (figs, avocados, potatoes, spinach, prunes, tomatoes, bananas) + supplement <b>10-20 mEq 2-4×/day</b> (20-80 mEq/day).</p>" +
          "<table><tr><th>KCl</th><td>Most used (Klor-Con, K-Dur); <b>needed in diuretic-induced hypokalemia</b> to replace chloride (food K is mostly phosphate)</td></tr><tr><th>K bicarbonate</th><td>For <b>metabolic acidosis</b></td></tr></table>" +
          "<div class=\"box-hy\"><span class=\"lbl\">Key point</span><b>10 mEq raises K by 0.1</b> (3.4 → 3.5 needs 10 mEq). The 20 mEq tablet is a big \"horse pill\".</div>" },
        { title: "Severe (&lt;3.0 or serious signs)", highYield: true, html:
          "<ul><li><b>IV KCl 20 mEq in 250 mL NS at 100 mL/h</b> on an <b>infusion pump</b></li><li><b>Never more than 10 mEq/h</b></li><li><b>Continuous ECG</b></li><li>Check K <b>every 3 h</b> until &gt;3.0 and symptoms gone, then oral</li></ul>" +
          "<div class=\"box-hy\"><span class=\"lbl\">Key point</span><b>Never push K:</b> a rapid bolus stops the heart (it is the drug used in lethal injection).</div>" +
          "<p>Disposition: severe = <b>admit</b>; all need PCP follow-up ± nephrology/endocrinology.</p>" }
      ],
      test: [
        q("What is the usual oral potassium dose?", "10-20 mEq 2-4 times a day", ["100 mEq once", "5 mEq weekly", "1 g twice daily"], "Total 20-80 mEq per day.", 1),
        q("How much does 10 mEq of oral K raise serum K?", "About 0.1 mEq/L", ["About 1.0 mEq/L", "About 0.5 mEq/L", "About 0.01 mEq/L"], "This rule sets the dose.", 1),
        q("What is the maximum IV potassium rate?", "10 mEq per hour", ["20 mEq per hour", "40 mEq per hour", "No limit with a pump"], "Faster rates risk arrhythmia.", 2),
        q("Which K salt fits metabolic acidosis?", "Potassium bicarbonate", ["Potassium chloride", "Potassium phosphate", "Potassium iodide"], "It replaces K and buffers acid.", 1),
        q("Which K salt is needed after diuretic-induced hypokalemia?", "Potassium chloride", ["Potassium bicarbonate", "Potassium citrate", "Potassium phosphate"], "Diuretics also deplete chloride.", 1),
        q("How often is K checked during IV replacement?", "Every 3 hours", ["Every 15 minutes", "Every 24 hours", "Only at discharge"], "Frequent checks prevent overshoot.", 2),
        q("Why is IV potassium never pushed?", "A bolus can cause cardiac arrest", ["It only burns the vein", "It is inactivated", "It causes seizures only"], "Rapid K stops the heart.", 2)
      ],
      apply: [
        q("A 50-year-old on HCTZ has K 3.3 and no symptoms. What is the best plan?", "Oral KCl and recheck", ["IV KCl push", "IV KCl at 20 mEq/h", "Calcium gluconate"], "Mild cases get oral KCl, which also replaces chloride.", 1),
        q("A patient with K 3.2 needs about how much oral KCl to reach 3.5?", "30 mEq", ["10 mEq", "60 mEq", "100 mEq"], "Each 10 mEq raises K about 0.1.", 1),
        q("A patient with K 2.6 and muscle weakness is in the ED. What is the right regimen?", "KCl 20 mEq in 250 mL NS at 100 mL/h with continuous ECG", ["KCl 40 mEq IV push", "Oral KCl 20 mEq and discharge", "Insulin and glucose"], "Severe hypokalemia needs monitored IV KCl at ≤10 mEq/h.", 2),
        q("A patient with renal tubular acidosis has K 3.1. Which supplement fits best?", "Potassium bicarbonate", ["Potassium chloride", "Magnesium oxide", "Sodium phosphate"], "Bicarbonate also treats the acidosis.", 1),
        q("A nurse asks to give 20 mEq KCl as a quick IV push to save time. What do you say?", "No; it must run on a pump at no more than 10 mEq/h", ["Yes, if the K is under 3.0", "Yes, if the ECG is normal", "Yes, but in a central line"], "A K bolus can stop the heart.", 2)
      ]
    },
    /* ------------------------------------------------------------ 6 */
    {
      id: "06-hyperkalemia-causes-ecg",
      title: "6. Hyperkalemia: definition, causes and ECG",
      description: "Recall the diagnostic serum values of hyperkalemia. Describe the causes of hyperkalemia and associated drugs. Anticipate ECG findings of hyperkalemia and life-threatening complications based on serum value.",
      cards: [
        { title: "Hyperkalemia: numbers", highYield: true, html:
          "<p>K <b>&gt;5.5</b>; critical <b>&gt;6.5</b>. Usually <b>multifactorial</b>; intake alone rarely causes it (adaptation) unless acute.</p>" +
          "<div class=\"box-hy\"><span class=\"lbl\">Key point</span><b>MCC overall: pseudohyperkalemia.</b> <b>MCC of true hyperkalemia: renal failure.</b></div>" },
        { title: "Etiology", highYield: true, html:
          "<table><tr><th>Pseudo</th><td>Traumatic draw (lysis), <b>tourniquet + fist clenching</b> (+1-2), old sample, marked <b>platelets/WBC</b>. Suspect when <b>asymptomatic + normal ECG + no cause</b>.</td></tr>" +
          "<tr><th>Shift out</th><td><b>Acidosis</b> (+0.7 per 0.1 pH), tissue breakdown, exercise, <b>beta-blockers</b>, <b>insulin deficiency</b>, <b>digitalis</b>, hyperkalemic periodic paralysis, transfusions</td></tr>" +
          "<tr><th>Load</th><td>Supplements, IV K, aged blood, hemolysis, <b>tumor lysis</b></td></tr>" +
          "<tr><th>Less excretion</th><td><b>Renal failure</b>; hypoaldosteronism and drugs: K-sparing diuretics (spironolactone (Aldactone), eplerenone (Inspra), amiloride (Midamor), triamterene (Dyrenium)), <b>NSAIDs</b>, <b>trimethoprim</b> (Bactrim, Septra), <b>ACEi/ARB</b>, chronic <b>heparin</b>, adrenal insufficiency; lupus, sickle cell</td></tr></table>" },
        { title: "Symptoms and ECG ladder", highYield: true, html:
          "<p>Usually silent until <b>6.0</b>: paresthesia, <b>ascending weakness/paralysis</b>, arrhythmias.</p>" +
          "<table><tr><th>K</th><th>ECG</th></tr><tr><td>&gt;6.0</td><td><b>Peaked T</b></td></tr><tr><td>&gt;7.5</td><td><b>Long PR, wide QRS</b></td></tr><tr><td>&gt;9.0</td><td>Idioventricular, <b>sine wave</b></td></tr><tr><td>→</td><td><b>VF, asystole</b></td></tr></table>" +
          "<p>Workup: <b>repeat K</b>, CBC, ECG, H&P.</p>" }
      ],
      test: [
        q("What K level defines hyperkalemia?", "Above 5.5 mEq/L", ["Above 5.2 mEq/L", "Above 6.5 mEq/L", "Above 5.0 mEq/L"], "Over 5.5 is hyperkalemia.", 0),
        q("What is the most common cause of a high K result overall?", "Pseudohyperkalemia", ["Renal failure", "ACE inhibitors", "Tumor lysis"], "Spurious results from the draw lead overall.", 0),
        q("What is the most common cause of true hyperkalemia?", "Renal failure", ["Pseudohyperkalemia", "Diet", "Beta-blockers"], "The kidney can't excrete K.", 1),
        q("How much does K rise for each 0.1 fall in pH?", "0.7 mEq/L", ["0.4 mEq/L", "0.1 mEq/L", "1.5 mEq/L"], "Acidosis shifts K out of cells.", 1),
        q("Which antibiotic raises potassium?", "Trimethoprim (Bactrim)", ["Nitrofurantoin (Macrobid)", "Azithromycin (Zithromax)", "Amoxicillin (Amoxil)"], "Trimethoprim blocks distal K secretion like amiloride.", 1),
        q("What is the first ECG sign of hyperkalemia?", "Peaked T waves", ["U waves", "Sine wave", "Wide QRS"], "Peaked T appears above 6.0.", 2),
        q("At what level do PR prolongation and QRS widening appear?", "Above 7.5 mEq/L", ["Above 6.0 mEq/L", "Above 9.0 mEq/L", "Above 5.5 mEq/L"], "They come after peaked T waves.", 2)
      ],
      apply: [
        q("A healthy 25-year-old has K 6.2 on routine labs, a normal ECG and no symptoms; the draw was difficult. What next?", "Repeat the potassium", ["Calcium gluconate", "Emergency dialysis", "Admit to ICU"], "This fits pseudohyperkalemia.", 1),
        q("A 70-year-old with CKD on lisinopril (Zestril) and spironolactone (Aldactone) takes ibuprofen for knee pain. K is 6.4. What explains it?", "Several drugs that block K excretion on top of CKD", ["Pseudohyperkalemia", "Alkalosis", "Insulin excess"], "True hyperkalemia is usually multifactorial.", 1),
        q("A patient with leukemia and a WBC of 200,000 has K 6.8 but a normal ECG. What should you suspect?", "Pseudohyperkalemia from leukocytosis", ["Tumor lysis needing dialysis", "Renal failure", "Beta-blocker effect"], "Fragile white cells leak K in the tube.", 1),
        q("A patient with K 7.8 shows which ECG change?", "Wide QRS and long PR", ["Only U waves", "Short QT", "Normal ECG"], "Above 7.5, conduction slows.", 2),
        q("A patient in DKA has K 6.0 and pH 7.10. Why is K high?", "Acidosis and insulin deficiency shift K out of cells", ["Total-body K is high", "The kidneys hold K in DKA", "Pseudohyperkalemia"], "K leaves cells despite a total-body deficit.", 1)
      ]
    },
    /* ------------------------------------------------------------ 7 */
    {
      id: "07-hyperkalemia-treatment",
      title: "7. Hyperkalemia: treatment and prevention",
      description: "Choose the most appropriate treatment plan for hyperkalemia when given clinical scenarios based on mild/moderate and severe hyperkalemia. Specifically recall dosages for calcium gluconate, calcium chloride, insulin with glucose, and albuterol. Describe hyperkalemia prevention, as well as management in patients with end-stage renal disease.",
      cards: [
        { title: "Mild-moderate vs severe", highYield: true, html:
          "<table><tr><th>Mild-moderate</th><td>5.5-6.5, <b>no</b> symptoms, <b>no</b> ECG changes, no further rise expected</td></tr>" +
          "<tr><th>Severe</th><td><b>&gt;6.5</b>, OR symptoms, OR <b>ECG changes</b>, OR rise expected (rhabdo, crush injury, large K ingestion)</td></tr></table>" },
        { title: "Severe: 3 pillars", highYield: true, html:
          "<div class=\"box-hy\"><span class=\"lbl\">Key point</span>Mnemonic <b>\"Stabilize → Shift → Shed\"</b>.</div>" +
          "<table><tr><th>1 Stabilize</th><td><b>Calcium gluconate 10% 30 mL over 10 min</b> or <b>calcium chloride 10% 10 mL over 10 min</b> (more potent, <b>central line</b>)</td></tr>" +
          "<tr><th>2 Shift</th><td><b>Regular insulin (Humulin R) 10 units in 500 mL D10 over 60 min</b>, or 10 units IV + <b>1 amp D50</b> (25 g); <b>albuterol (Ventolin) 10 mg nebulized</b>; sodium bicarbonate slow IV (<b>never alone</b>, mainly with acidosis)</td></tr>" +
          "<tr><th>3 Shed</th><td><b>IV furosemide (Lasix) 40-160 mg</b>; GI cation exchanger <b>patiromer (Veltassa)</b>; <b>dialysis</b> (esp. kidney disease)</td></tr></table>" },
        { title: "Mild-moderate and prevention", highYield: true, html:
          "<p><b>Mild-moderate</b>: fix the cause (stop TMP-SMX (Septra)), low-K diet, loop or thiazide diuretic, patiromer (Veltassa); dialysis if severe renal impairment.</p>" +
          "<p><b>Prevention</b>: labs <b>within 1 week</b> of starting or raising ACEi/ARB and other K-raising drugs. <b>ESRD</b>: low-K diet, <b>avoid fasting</b> (NPO → <b>IV dextrose</b>), avoid K-raising drugs.</p>" }
      ],
      test: [
        q("What is the calcium gluconate dose for severe hyperkalemia?", "10% solution, 30 mL over 10 minutes", ["10% solution, 10 mL push", "1 g orally", "50 mL of 50%"], "This is the deck's dose.", 1),
        q("What is the calcium chloride dose?", "10% solution, 10 mL over 10 minutes", ["10% solution, 30 mL over 10 minutes", "100 mL over 1 hour", "5 mL IM"], "It is stronger, so the volume is smaller.", 1),
        q("Which calcium form requires a central line?", "Calcium chloride", ["Calcium gluconate", "Calcium carbonate", "Calcium acetate"], "Calcium chloride is irritating and potent.", 1),
        q("What is the albuterol dose for hyperkalemia?", "10 mg nebulized", ["2.5 mg nebulized", "2 puffs MDI", "0.5 mg IV"], "Hyperkalemia needs a high dose.", 1),
        q("What insulin regimen is in the deck?", "10 units regular insulin with dextrose", ["100 units glargine", "1 unit lispro", "10 units NPH alone"], "Regular insulin with glucose shifts K into cells.", 1),
        q("What does calcium do in hyperkalemia?", "Stabilizes the cardiac membrane", ["Lowers serum K", "Removes K from the body", "Shifts K into cells"], "It protects the heart but doesn't lower K.", 1),
        q("When should K be checked after starting an ACE inhibitor?", "Within one week", ["In six months", "Only with symptoms", "Never"], "Early labs catch a rise.", 2)
      ],
      apply: [
        q("A dialysis patient missed sessions; K is 7.4 with peaked T waves and a wide QRS. What is the first drug?", "Calcium gluconate 10% 30 mL over 10 minutes", ["Patiromer (Veltassa)", "Furosemide (Lasix)", "Low-K diet"], "Stabilize the heart first.", 1),
        q("After calcium, the same patient needs K moved into cells. What is given?", "Regular insulin 10 units with D50 and albuterol 10 mg nebulized", ["More calcium only", "Potassium-sparing diuretic", "Normal saline bolus"], "Insulin and albuterol shift K into cells.", 1),
        q("After shifting K, what definitively removes it in this dialysis patient?", "Hemodialysis", ["Albuterol", "Calcium", "Insulin"], "Dialysis removes K from the body.", 1),
        q("A patient started on TMP-SMX (Bactrim) has K 5.9, no symptoms and a normal ECG. What is the plan?", "Stop the TMP-SMX and recheck", ["Calcium gluconate now", "Insulin with D50", "Emergency dialysis"], "Mild hyperkalemia is managed by removing the cause.", 2),
        q("A patient with ESRD will be NPO overnight before surgery. What prevents hyperkalemia?", "IV dextrose", ["IV KCl", "Holding all fluids", "Oral K bicarbonate"], "Fasting lowers insulin, so dextrose keeps K in cells.", 2),
        q("A crush-injury patient has K 6.1 with a normal ECG. How is this classified?", "Severe, because further rise is expected", ["Mild-moderate", "Pseudohyperkalemia", "Normal"], "Ongoing muscle release makes it severe.", 0)
      ]
    },
    /* ------------------------------------------------------------ 8 */
    {
      id: "08-magnesium-and-hypomagnesemia",
      title: "8. Magnesium and hypomagnesemia",
      description: "Differentiate magnesium from the electrolytes based on the ability to regulate abnormal levels (\"the orphan\") and describe the regulators of magnesium (kidney and skeletal system). Describe the major source of magnesium intake. Recall the diagnostic serum values of hypomagnesemia. Describe the etiologies and associated drugs. Describe the correlation of hypomagnesemia with parathyroid hormone and hypokalemia. Correlate history, physical exam, ECG, and lab findings to diagnose hypomagnesemia and identify the most likely etiology.",
      cards: [
        { title: "Magnesium: general info", highYield: true, html:
          "<ul><li>Intake <b>360 mg/day</b>, <b>1/3 absorbed</b> (small intestine). Source: <b>fiber foods</b>: nuts, seeds, green leafy vegetables, legumes, fortified cereal.</li><li>Body 25 g: <b>&lt;1% serum</b>, <b>60% bone</b>, rest soft tissue. Serum <b>1.5-2.5 mEq/L</b>.</li><li>Cofactor in <b>300+ enzymes</b> (protein synthesis, nerve/muscle, glucose, Ca and K transport, clotting, bone).</li></ul>" +
          "<div class=\"box-hy\"><span class=\"lbl\">Key point</span><b>\"The orphan\"</b>: no hormone or enzyme directly regulates it; it moves slowly between bone and blood (weeks). Regulators: <b>kidney</b> (reabsorbs <b>70% in the loop of Henle</b>, excretes ≈120 mg/day) and, slowly, <b>bone</b>.</div>" },
        { title: "Hypomagnesemia: etiology", highYield: true, html:
          "<p>Mg <b>&lt;1.5</b>; critical <b>&lt;0.5</b>.</p>" +
          "<table><tr><th>Alcohol</th><td>Poor diet, vomiting/diarrhea, pancreatitis steatorrhea, renal wasting, ketoacidosis</td></tr>" +
          "<tr><th>GI</th><td>Chronic diarrhea, malabsorption (Crohn's, celiac, bowel resection)</td></tr>" +
          "<tr><th>Diabetes</th><td>Glucose diuresis</td></tr><tr><th>Elderly</th><td>Less intake/absorption, more renal loss</td></tr>" +
          "<tr><th>Drugs</th><td><b>PPI &gt;1 year</b> (omeprazole (Prilosec)), <b>loop/thiazide diuretics</b>, <b>aminoglycosides</b>, <b>amphotericin B</b> (AmBisome), <b>cisplatin</b> (Platinol), <b>cyclosporine</b> (Neoral)</td></tr></table>" },
        { title: "Links: PTH, calcium and potassium", highYield: true, html:
          "<p>Low Mg → <b>PTH resistance</b> (and less PTH release when severe) → low vitamin D → <b>hypocalcemia</b>. Low Mg → more renal K loss → <b>hypokalemia</b>.</p>" +
          "<div class=\"box-hy\"><span class=\"lbl\">Key point</span>Both the hypocalcemia and the hypokalemia are <b>refractory until Mg is fixed</b>.</div>" },
        { title: "Clinical picture and evaluation", highYield: true, html:
          "<p>Signs overlap with low Ca/K: anorexia, N/V, fatigue, weakness, <b>numbness/tingling</b>, <b>cramps</b>, <b>tetany</b>, <b>seizures</b>, personality change, arrhythmias, coronary spasm.</p>" +
          "<p>ECG: <b>long QT</b>, <b>torsades de pointes</b> (polymorphic VT → can become VF).</p>" +
          "<p>Workup: Mg and lytes (<b>Ca often low</b>), kidney function, <b>24-h urine Mg &gt;30 mg/day = renal wasting</b>, <b>PTH often low</b>, vitamin D often low, ECG.</p>" }
      ],
      test: [
        q("Why is magnesium called the orphan?", "No hormone directly regulates it", ["It is only in bone", "It has no function", "It is never measured"], "Kidney and bone adjust it without a hormone.", 0),
        q("Where is most magnesium reabsorbed?", "Loop of Henle", ["Proximal tubule", "Collecting duct", "Distal tubule"], "About 70% is reabsorbed there.", 0),
        q("What defines hypomagnesemia?", "Mg below 1.5 mEq/L", ["Mg below 2.5 mEq/L", "Mg below 0.5 mEq/L", "Mg below 3.5 mEq/L"], "Critical is below 0.5.", 1),
        q("Which PPI use causes hypomagnesemia?", "Chronic use over a year", ["A single dose", "Use for 3 days", "Only IV use"], "Long-term PPIs lower Mg.", 1),
        q("Which ECG rhythm is classic for hypomagnesemia?", "Torsades de pointes", ["Atrial flutter", "Sine wave", "Peaked T waves"], "Low Mg lengthens QT and triggers torsades.", 3),
        q("What 24-hour urine Mg suggests renal wasting?", "Above 30 mg/day", ["Below 30 mg/day", "Above 300 mg/day only", "Any detectable Mg"], "The kidney should hold Mg when it is low.", 3),
        q("What is the main dietary source of magnesium?", "Fiber foods like nuts, seeds and leafy greens", ["Salty canned foods", "Soda", "Red meat only"], "Mg comes with fiber.", 0)
      ],
      apply: [
        q("A 55-year-old with alcohol use disorder has tetany, Ca 7.4, K 3.0 and Mg 0.9. Calcium and K replacement aren't working. Why?", "Hypomagnesemia blocks PTH and wastes K", ["Hyperphosphatemia", "Pseudohypocalcemia", "Vitamin D toxicity"], "Mg must be corrected first.", 2),
        q("A patient on omeprazole (Prilosec) for 3 years has cramps and a long QT. Which lab explains it?", "Low magnesium", ["High magnesium", "High potassium", "High chloride"], "Chronic PPI use causes hypomagnesemia.", 1),
        q("A cancer patient on cisplatin (Platinol) has Mg 1.1 with a 24-hour urine Mg of 80 mg. What is the mechanism?", "Renal magnesium wasting", ["GI loss", "Poor intake", "Shift into bone"], "Urine Mg over 30 mg/day while low means the kidney is losing it.", 3),
        q("A patient with Crohn's disease and chronic diarrhea has paresthesias and Mg 1.2. What is the cause?", "GI loss and malabsorption", ["Renal wasting from a diuretic", "Excess intake", "PTH excess"], "Chronic diarrhea and malabsorption lose Mg.", 1),
        q("A patient has polymorphic VT twisting around the baseline with a long QT. Which electrolyte is most likely low?", "Magnesium", ["Sodium", "Chloride", "Phosphate"], "Torsades is the hypomagnesemia rhythm.", 3)
      ]
    },
    /* ------------------------------------------------------------ 9 */
    {
      id: "09-hypomagnesemia-treatment",
      title: "9. Hypomagnesemia: treatment",
      description: "Choose an appropriate treatment plan for mild hypomagnesemia. For severe hypomagnesemia, differentiate between hemodynamically unstable and hemodynamically stable to formulate the most appropriate treatment plan. Compare specific dosing in patients that are unstable versus stable. Explain the risks of treating hypomagnesemia in patients with compromised renal function and adjust the treatment plan. Describe the role of potassium-sparing diuretics in hypomagnesemia.",
      cards: [
        { title: "Mild (0.8-1.4): outpatient", highYield: true, html:
          "<p>Chronic and asymptomatic: <b>240-1000 mg elemental Mg PO per day</b> in divided doses: <b>Slo-Mag</b>, <b>Mag-Delay</b>, <b>magnesium oxide (Mag-Ox)</b>. <b>Sustained-release preferred</b>.</p>" },
        { title: "Severe (&lt;0.8) or symptomatic", highYield: true, html:
          "<p>Tetany, arrhythmia, seizure → ER/admit, <b>continuous cardiac monitoring</b>.</p>" +
          "<table><tr><th>Unstable (torsades)</th><td><b>1-2 g MgSO4 IV in 10 mL dextrose over 2-15 min</b></td></tr>" +
          "<tr><th>Stable</th><td><b>1-2 g in 50-100 mL D5W or NS over 5-60 min</b></td></tr>" +
          "<tr><th>Then</th><td><b>4-8 g over 12-24 h</b>, repeat until Mg &gt;0.8</td></tr></table>" +
          "<div class=\"box-hy\"><span class=\"lbl\">Key point</span>Same 1-2 g dose; <b>unstable = small volume, fast</b>; stable = more volume, slower.</div>" },
        { title: "Kidneys and diuretics", highYield: true, html:
          "<p>Normal kidneys clear extra Mg, so overshoot is unlikely. <b>Renal failure</b>: <b>cut the dose 50%</b> and <b>check Mg before each dose</b> (risk of severe hypermagnesemia).</p>" +
          "<p>Fix the cause. <b>K-sparing diuretics</b> (amiloride (Midamor), spironolactone (Aldactone)) <b>increase renal Mg reabsorption</b>.</p>" }
      ],
      test: [
        q("What is the oral elemental magnesium dose for mild cases?", "240-1000 mg per day in divided doses", ["5-10 g once", "50 mg weekly", "4-8 g IV"], "This is the deck's oral range.", 0),
        q("Which oral magnesium formulation is preferred?", "Sustained-release", ["Immediate-release", "Liquid laxative", "Enema"], "It is better tolerated.", 0),
        q("How is magnesium given to an unstable patient in torsades?", "1-2 g MgSO4 IV in 10 mL over 2-15 minutes", ["4-8 g over 24 hours only", "Oral Mg oxide", "1-2 g in 100 mL over 60 minutes"], "Unstable patients need it fast.", 1),
        q("How is magnesium given to a stable patient with severe deficiency?", "1-2 g in 50-100 mL over 5-60 minutes", ["1-2 g in 10 mL over 2 minutes", "IM injection", "No IV needed"], "Stable patients get a slower, more dilute dose.", 1),
        q("How is magnesium dosing changed in renal failure?", "Cut by 50% and check levels before each dose", ["Double the dose", "No change", "Give it all at once"], "Failing kidneys can't clear Mg.", 2),
        q("Which diuretic class helps the kidney keep magnesium?", "Potassium-sparing", ["Loop", "Thiazide", "Osmotic"], "K-sparing diuretics increase Mg reabsorption.", 2)
      ],
      apply: [
        q("A 60-year-old has Mg 1.2, no symptoms and chronic diarrhea that is improving. What is the plan?", "Oral sustained-release magnesium such as Slo-Mag", ["IV MgSO4 over 2 minutes", "Calcium chloride", "Dialysis"], "Mild chronic cases are treated orally.", 0),
        q("A patient is in torsades and hypotensive. Mg is 0.6. What is given?", "1-2 g MgSO4 IV over 2-15 minutes", ["Oral magnesium oxide", "1-2 g over 60 minutes", "Potassium chloride push"], "Unstable torsades needs fast IV Mg.", 1),
        q("A stable patient has Mg 0.7 and cramps. After the first 1-2 g IV dose, what comes next?", "4-8 g over 12-24 hours until Mg is above 0.8", ["Nothing", "Dialysis", "Oral binder"], "The infusion refills stores.", 1),
        q("A patient on hemodialysis has Mg 0.7. How do you adjust replacement?", "Give half the dose and check Mg before each dose", ["Give the full dose twice", "Never give magnesium", "Give it as an enema"], "Impaired kidneys risk severe hypermagnesemia.", 2),
        q("A patient with renal Mg wasting from a thiazide needs continued diuresis. What change helps?", "Add or switch to a potassium-sparing diuretic", ["Add a loop diuretic", "Add a PPI", "Add a laxative"], "K-sparing diuretics help the kidney hold Mg.", 2)
      ]
    },
    /* ------------------------------------------------------------ 10 */
    {
      id: "10-hypermagnesemia",
      title: "10. Hypermagnesemia",
      description: "Describe etiologies that may result in elevated magnesium levels. Identify associated drugs (those discussed in the lecture). Correlate the signs/symptoms of hypermagnesemia with lab findings. Describe ECG findings. Correlate renal function (eGFR) with the most appropriate treatment plan (do not need to know specific dosing).",
      cards: [
        { title: "Hypermagnesemia: etiology", highYield: true, html:
          "<p>Mg <b>&gt;2.5</b>. <b>Rare</b> (kidneys excrete Mg well).</p>" +
          "<table><tr><th>MCC</th><td><b>Renal insufficiency</b>; Mg antacids and laxatives are <b>contraindicated</b> in renal failure</td></tr>" +
          "<tr><th>Intake</th><td><b>Pre-eclampsia/eclampsia IV Mg</b> (5-7 mEq/L), <b>Epsom salt</b>, Mg <b>enemas</b> and <b>laxatives</b> (magnesium citrate, milk of magnesia)</td></tr></table>" },
        { title: "Signs climb with the level", highYield: true, html:
          "<p>High Mg blocks nerve-muscle transmission, acts like a <b>calcium-channel blocker</b>, and <b>inhibits PTH</b> (→ hypocalcemia).</p>" +
          "<table><tr><th>Mg</th><th>Findings</th></tr><tr><td>&lt;4</td><td>Usually none</td></tr>" +
          "<tr><td><b>4-6</b></td><td>Nausea, <b>flushing</b>, headache, lethargy, <b>diminished DTRs</b></td></tr>" +
          "<tr><td><b>6-10</b></td><td>Somnolence, <b>absent DTRs</b>, <b>hypotension</b>, <b>bradycardia</b>, hypocalcemia; ECG <b>long PR</b>, wider QRS, longer QT</td></tr>" +
          "<tr><td><b>&gt;10</b></td><td><b>Flaccid paralysis</b>, <b>apnea</b>, <b>complete heart block</b>, arrest (breathing fails first)</td></tr></table>" },
        { title: "Treatment by GFR", highYield: true, html:
          "<table><tr><th>GFR &gt;45</th><td><b>Stop the Mg</b> ± loop diuretic</td></tr>" +
          "<tr><th>GFR 15-45</th><td>Stop Mg, <b>IV normal saline</b>, <b>loop diuretic</b> (furosemide (Lasix), torsemide (Demadex))</td></tr>" +
          "<tr><th>GFR &lt;15</th><td><b>IV calcium</b> while awaiting <b>hemodialysis</b></td></tr></table>" }
      ],
      test: [
        q("What defines hypermagnesemia?", "Mg above 2.5 mEq/L", ["Mg above 1.5 mEq/L", "Mg above 4 mEq/L", "Mg above 10 mEq/L"], "Normal tops out at 2.5.", 0),
        q("What is the most common cause of hypermagnesemia?", "Renal insufficiency", ["Pre-eclampsia treatment", "Epsom salt", "Diet"], "Failing kidneys can't excrete Mg.", 0),
        q("At what Mg level do symptoms begin?", "4 mEq/L", ["2.5 mEq/L", "6 mEq/L", "10 mEq/L"], "Below 4 is usually silent.", 1),
        q("Absent deep tendon reflexes suggest Mg in what range?", "6-10 mEq/L", ["2.5-4 mEq/L", "4-6 mEq/L", "1.5-2.5 mEq/L"], "Reflexes are only diminished at 4-6.", 1),
        q("Which ECG finding fits hypermagnesemia?", "Prolonged PR interval", ["U waves", "Torsades", "Peaked T waves"], "High Mg slows conduction.", 1),
        q("What is the treatment for hypermagnesemia with GFR below 15?", "IV calcium and hemodialysis", ["Stop Mg only", "Normal saline only", "K-sparing diuretic"], "Severely impaired kidneys need dialysis.", 2)
      ],
      apply: [
        q("A woman on IV magnesium for eclampsia becomes drowsy with absent knee jerks and slow breathing. What is happening?", "Magnesium toxicity", ["Seizure recurrence", "Hypoglycemia", "Hypokalemia"], "Absent reflexes and slow breathing mean Mg is too high.", 1),
        q("A patient with CKD stage 4 uses milk of magnesia daily and has Mg 4.8. What do you tell them?", "Stop Mg-containing laxatives; they are contraindicated in renal failure", ["Increase the dose", "Switch to Mg citrate", "Add an Mg supplement"], "Failing kidneys can't clear Mg.", 0),
        q("Mg is 5.0 after Epsom salt ingestion in a patient with GFR 90. What is the plan?", "Stop the magnesium, with or without a loop diuretic", ["Hemodialysis", "IV calcium and dialysis", "Normal saline only"], "Normal kidneys clear Mg quickly once intake stops.", 2),
        q("Mg is 6.5 in a patient with GFR 30 and low BP. What is the plan?", "Stop Mg, IV normal saline and a loop diuretic", ["Stop Mg only", "Hemodialysis only", "Oral binder"], "GFR 15-45 gets saline plus a loop diuretic.", 2),
        q("Mg is 11 in a dialysis patient with heart block. What bridges until dialysis?", "IV calcium", ["IV magnesium", "Insulin and glucose", "Potassium chloride"], "Calcium counters Mg until dialysis removes it.", 2)
      ]
    },
    /* ------------------------------------------------------------ 11 */
    {
      id: "11-chloride",
      title: "11. Chloride: hypochloremia and hyperchloremia",
      description: "Recall the normal sites of excretion and major source of intake. Recall that it is a major component of gastric acid. Recall the diagnostic serum values of hypochloremia and hyperchloremia. Identify the major extrarenal and genetic etiologies of hypochloremia, as well as the medications associated with low chloride levels. Recall the treatment options for hypochloremia. Describe the association of hyperchloremia with excessive IV hydration and demonstrate cognizance of fluid management.",
      cards: [
        { title: "Chloride: general info", highYield: true, html:
          "<ul><li><b>Major ECF anion</b>; normal <b>97-107 mEq/L</b>.</li><li><b>90% excreted in urine</b> (rest sweat, stool). Source: <b>salty foods</b> (canned goods).</li><li>Balances pH, affects nerves and muscle, <b>major part of gastric juice</b> (HCl).</li><li>Reabsorbed in the <b>proximal tubule</b> with Na and water.</li><li>It's a <b>concentration</b>: fluid loss raises it, fluid gain lowers it.</li></ul>" },
        { title: "Hypochloremia (&lt;97): etiology", highYield: true, html:
          "<p>Rarely alone (goes with <b>hyponatremia</b>). <b>MCC: volume depletion</b>: <b>diuresis, vomiting, NG suction</b>.</p>" +
          "<table><tr><th>Extrarenal</th><td>GI loss (vomiting, NG suction, small bowel fistula), <b>burns</b>; low intake (not in the US)</td></tr>" +
          "<tr><th>Renal</th><td>Diuretic abuse, salt-losing nephropathy (interstitial nephritis, adrenal insufficiency)</td></tr>" +
          "<tr><th>Dilutional</th><td>Hypertonic infusions, early hyperglycemia; CHF, cirrhosis, nephrotic syndrome; water drinkers, hypothyroidism, <b>SIADH</b>; drugs: barbiturates, morphine, nicotine, tricyclics</td></tr>" +
          "<tr><th>Acid-base</th><td><b>Metabolic alkalosis</b>, compensated respiratory acidosis</td></tr>" +
          "<tr><th>Genetic</th><td><b>Cystic fibrosis</b>, <b>Bartter's</b></td></tr>" +
          "<tr><th>Drugs</th><td><b>Loop/thiazide diuretics</b>, aldosterone, ACTH, <b>corticosteroids</b>, <b>bicarbonate</b>, <b>laxatives</b></td></tr></table>" },
        { title: "Hypochloremia: picture, workup, treatment", html:
          "<p>No specific signs: dehydration, <b>shallow breathing</b> (compensating alkalosis), muscle twitching.</p>" +
          "<p>Workup: BMP/CMP, pH, CO2, serum osmolarity, ABG, 24-h urine.</p>" +
          "<p>Treatment: fix the cause, stop diuretics, <b>IV normal saline</b>; more Cl if needed with <b>KCl</b> (PO or IV).</p>" },
        { title: "Hyperchloremia (&gt;107)", highYield: true, html:
          "<p>Rarely alone (goes with <b>hypernatremia</b>). Usually from <b>too much IV normal saline</b>. Be mindful of fluid totals.</p>" }
      ],
      test: [
        q("What is the normal serum chloride?", "97-107 mEq/L", ["135-145 mEq/L", "22-28 mEq/L", "3.7-5.2 mEq/L"], "This is the deck's range.", 0),
        q("How is most chloride excreted?", "In urine", ["In stool", "In sweat", "In bile"], "About 90% leaves through the kidney.", 0),
        q("Chloride is a major part of what secretion?", "Gastric juice", ["Pancreatic juice", "Bile", "Saliva"], "Stomach acid is HCl.", 0),
        q("What is the most common cause of hypochloremia?", "Volume depletion from diuresis, vomiting or NG suction", ["Low salt diet", "Hypothyroidism", "Cystic fibrosis"], "Chloride is lost with the fluid.", 1),
        q("Which genetic diseases cause hypochloremia?", "Cystic fibrosis and Bartter's", ["Liddle and Gitelman", "Sickle cell and lupus", "Fanconi and Wilson"], "These are the deck's two.", 1),
        q("What is the first treatment for hypochloremia?", "IV normal saline", ["Sodium bicarbonate", "D5W", "Loop diuretic"], "Saline replaces chloride and volume.", 2),
        q("What usually causes hyperchloremia?", "Excess IV normal saline", ["Vomiting", "Diuretics", "Burns"], "Saline is rich in chloride.", 3)
      ],
      apply: [
        q("A patient with an NG tube on suction for 4 days has Cl 86 and HCO3 36. What is the cause and fix?", "Chloride lost in gastric fluid; give IV normal saline", ["Excess saline; stop fluids", "Bartter's; start indomethacin", "SIADH; restrict water"], "Gastric suction removes HCl, and saline replaces it.", 2),
        q("A patient with cirrhosis and ascites has Cl 92 and Na 128. What mechanism lowers chloride?", "Dilution from water retention", ["Renal chloride wasting", "GI loss", "Genetic defect"], "Edema states dilute chloride.", 1),
        q("A child with recurrent lung infections and salty skin has low chloride. Which genetic disease fits?", "Cystic fibrosis", ["Bartter's syndrome", "Liddle syndrome", "Sickle cell disease"], "CF loses chloride in sweat.", 1),
        q("A septic patient received 8 L of normal saline and now has Cl 116. What is the lesson?", "Be mindful of fluid management with saline", ["Give more saline", "Start KCl", "Start a loop diuretic for Mg"], "Large saline volumes cause hyperchloremia.", 3),
        q("A patient abusing laxatives and furosemide (Lasix) has Cl 90. Which category of causes fits?", "Medications", ["Genetic", "Dilutional", "Saline excess"], "Diuretics and laxatives are on the drug list.", 1)
      ]
    },
    /* ------------------------------------------------------------ 12 */
    {
      id: "12-phosphate-and-hypophosphatemia",
      title: "12. Phosphate and hypophosphatemia",
      description: "Recall the electrolytes that bind together to build and maintain bone health. Describe the major source of dietary phosphate. Recall factors that increase and decrease absorption rate. Describe the regulation sites and regulators of phosphate homeostasis. Recall the diagnostic serum values of hypophosphatemia. Describe the effects of glycolysis on phosphate levels and situations in which glycolysis is accelerated. Describe factors that cause hypophosphatemia from decreased intestinal absorption and the medications involved. Describe the etiologies of increased urinary phosphate excretion. Describe clinical manifestations. Correlate results of a 24-hour urine collection with a renal or extrarenal etiology.",
      cards: [
        { title: "Phosphate: general info", highYield: true, html:
          "<ul><li><b>Most abundant intracellular anion</b>; <b>85% in bone and teeth</b>, bound to <b>calcium</b>; 1% in ECF.</li><li>Serum <b>2.5-4.5 mg/dL</b> (higher in kids: growth hormone).</li><li>Source: <b>processed foods, soda</b>, protein; intake 1000-1600 mg, <b>70-90% absorbed</b>.</li><li><b>↑ absorption: calcitriol</b>. <b>↓ absorption: antacids</b> (Al, Ca, Mg), diarrhea/malabsorption.</li><li>Roles: <b>ATP</b>, signaling, protein synthesis, nucleic acids, bone.</li></ul>" },
        { title: "Regulation", highYield: true, html:
          "<p>Sites: <b>kidney</b> (primary; <b>PCT</b> can reabsorb nearly 100%), <b>small intestine</b>, <b>bone</b> (±300 mg/day).</p>" +
          "<table><tr><th>PTH</th><td>Pulls phosphate from bone, <b>↓ PCT reabsorption → more urine phosphate</b>, ↑ calcitriol</td></tr>" +
          "<tr><th>Calcitriol</th><td>↑ absorption from gut and bone</td></tr>" +
          "<tr><th>FGF23 (phosphatonin)</th><td>Blocks calcidiol → calcitriol, ↓ renal reabsorption, regulates bone</td></tr></table>" },
        { title: "Hypophosphatemia (&lt;2.5): etiology", highYield: true, html:
          "<p>Critical <b>&lt;1</b>.</p>" +
          "<table><tr><th>Shift in (glycolysis)</th><td><b>Insulin</b> (DKA treatment, <b>refeeding</b> in malnutrition, alcoholism, anorexia), <b>acute respiratory alkalosis</b> (pCO2 &lt;20 → &lt;1), <b>hungry bone</b> (after parathyroidectomy, cinacalcet (Sensipar))</td></tr>" +
          "<tr><th>Less gut absorption</th><td>Intake &lt;100 mg/day long term, or poor intake + <b>chronic diarrhea</b>; heavy <b>antacids/binders</b>; high-dose <b>niacin</b> (Niaspan). Starvation alone doesn't; refeeding does.</td></tr>" +
          "<tr><th>Renal wasting</th><td><b>Hyperparathyroidism</b>, <b>vitamin D deficiency</b> (→ secondary hyperparathyroidism), <b>Fanconi</b> (multiple myeloma), osmotic diuresis, IV iron, chemo</td></tr>" +
          "<tr><th>CRRT</th><td>Removed in effluent: supplement</td></tr></table>" },
        { title: "Clinical picture and evaluation", highYield: true, html:
          "<p>Symptoms usually <b>&lt;1 mg/dL</b> (no ATP): <b>encephalopathy</b> (confusion to seizures, coma), <b>weakness</b>, <b>failure to wean from the ventilator</b>, ileus, dysphagia, <b>rhabdomyolysis</b>, <b>hemolysis</b>, platelet dysfunction, infections; chronic: <b>osteomalacia/rickets</b>.</p>" +
          "<table><tr><th>Urine phosphate</th><th>Meaning</th></tr><tr><td><b>&gt;100 mg/day</b> (24-h) or <b>≥5%</b> (spot)</td><td><b>Renal wasting</b></td></tr><tr><td>&lt;100 mg/day or &lt;5%</td><td>Kidney saving it → <b>non-renal</b></td></tr></table>" +
          "<p>Also lytes, kidney function, CBC, PTH, vitamin D, <b>CK</b>, imaging as needed.</p>" }
      ],
      test: [
        q("Phosphate binds which ion in bone?", "Calcium", ["Sodium", "Potassium", "Chloride"], "Bone mineral is calcium phosphate.", 0),
        q("What is the normal serum phosphate?", "2.5-4.5 mg/dL", ["1.5-2.5 mEq/L", "3.7-5.2 mEq/L", "97-107 mEq/L"], "Phosphate is reported in mg/dL.", 0),
        q("What raises intestinal phosphate absorption?", "Calcitriol", ["Antacids", "Diarrhea", "FGF23"], "Active vitamin D boosts absorption.", 0),
        q("What does PTH do to renal phosphate?", "Increases its excretion", ["Increases its reabsorption", "Has no effect", "Stops all excretion"], "PTH removes PCT phosphate transporters.", 1),
        q("Which situation speeds glycolysis and lowers phosphate?", "Acute respiratory alkalosis", ["Metabolic acidosis", "Starvation", "Hypothermia"], "Alkalosis speeds glycolysis inside cells.", 2),
        q("Which disease is most often behind Fanconi syndrome?", "Multiple myeloma", ["Lupus", "Diabetes", "Hepatitis"], "Myeloma damages the PCT.", 2),
        q("A 24-hour urine phosphate above what value means renal wasting?", "100 mg/day", ["10 mg/day", "1000 mg/day", "30 mg/day"], "The kidney should save phosphate when it is low.", 3),
        q("Hypophosphatemia usually becomes symptomatic below what level?", "1 mg/dL", ["2.5 mg/dL", "2.0 mg/dL", "3.0 mg/dL"], "Severe deficits cause symptoms.", 3)
      ],
      apply: [
        q("A 30-year-old with anorexia nervosa is admitted and fed; on day 3 they are confused and weak with phosphate 0.7. What is the cause?", "Refeeding hypophosphatemia", ["Starvation alone", "Hyperparathyroidism", "Fanconi syndrome"], "Carbohydrate refeeding drives phosphate into cells.", 2),
        q("A patient with a panic attack breathing fast has pCO2 18 and phosphate 0.9. What is the mechanism?", "Acute respiratory alkalosis speeding glycolysis", ["Renal wasting", "GI loss", "Pseudohypophosphatemia"], "Very low pCO2 drives phosphate into cells.", 2),
        q("After parathyroidectomy, a patient with osteopenia has low calcium and low phosphate. What is it?", "Hungry bone syndrome", ["Hypoparathyroidism", "Tumor lysis", "Vitamin D toxicity"], "Bone rapidly takes up calcium and phosphate.", 2),
        q("A ventilated ICU patient fails repeated weaning trials; phosphate is 0.8. What explains the failure?", "Diaphragm weakness from low ATP", ["Pulmonary embolism", "Fluid overload", "Hyperkalemia"], "Severe hypophosphatemia weakens respiratory muscles.", 3),
        q("A patient with hypophosphatemia has a 24-hour urine phosphate of 300 mg/day and high PTH. What is the cause?", "Hyperparathyroidism with renal wasting", ["Refeeding", "Diarrhea", "Antacid overuse"], "PTH makes the kidney waste phosphate.", 3),
        q("A patient using large amounts of aluminum antacids with kidney disease has low phosphate. Why?", "Antacids bind gut phosphate", ["Antacids raise PTH", "Antacids shift phosphate into cells", "Antacids cause Fanconi syndrome"], "Bound phosphate leaves in the stool.", 2)
      ]
    },
    /* ------------------------------------------------------------ 13 */
    {
      id: "13-hypophosphatemia-treatment",
      title: "13. Hypophosphatemia: treatment",
      description: "Formulate a treatment plan based on mild, moderate, or severe hypophosphatemia (specifically recall dosing for oral replacement). Choose appropriate times to switch from IV to oral replacement and describe the appropriate time to discontinue replacement. Recall the importance of treating any concurrent magnesium deficiency.",
      cards: [
        { title: "Treatment by level", highYield: true, html:
          "<table><tr><th>Mild 2.0-2.5</th><td><b>Treat the cause</b> (vitamin D supplementation); most need <b>no phosphate</b></td></tr>" +
          "<tr><th>Moderate 1.0-2.0</th><td><b>Oral</b>, up to <b>1000 mmol/day in 3 divided doses</b> (250 mmol TID = 750 mmol); usually <b>sodium-potassium phosphate</b> (K-Phos Neutral)</td></tr>" +
          "<tr><th>Severe &lt;1.0</th><td><b>IV sodium phosphate</b>, carefully (overshoot binds calcium → hypocalcemia, fatal arrhythmias)</td></tr></table>" +
          "<div class=\"box-hy\"><span class=\"lbl\">Key point</span>Numbers to remember: <b>switch IV → oral at 1.5</b>, <b>stop at ≥2.0</b>. Always <b>fix magnesium</b>.</div>" +
          "<p>Long-term repletion only if the cause can't be fixed. Follow-up with PCP; refer nephrology (renal), endocrinology (PTH) or GI (gut).</p>" }
      ],
      test: [
        q("What treats mild hypophosphatemia?", "Treating the cause, such as vitamin D", ["IV sodium phosphate", "Phosphate binders", "Calcitonin"], "Most mild cases need no phosphate.", 0),
        q("What is the oral dosing limit for moderate hypophosphatemia?", "Up to 1000 mmol per day in 3 divided doses", ["Up to 100 mmol once", "5 g IV", "250 mmol weekly"], "This is the deck's regimen.", 0),
        q("When is IV phosphate switched to oral?", "At 1.5 mg/dL", ["At 1.0 mg/dL", "At 2.5 mg/dL", "At 4.5 mg/dL"], "IV runs until 1.5.", 0),
        q("When is phosphate repletion stopped?", "At 2.0 mg/dL or higher", ["At 1.5 mg/dL", "At 4.5 mg/dL", "After 24 hours"], "Stop once at least 2.0.", 0),
        q("What risk comes with IV phosphate?", "Hypocalcemia and arrhythmias", ["Hypokalemia only", "Hypernatremia only", "Hyperglycemia"], "Phosphate precipitates with calcium.", 0)
      ],
      apply: [
        q("A patient with phosphate 2.2 has low vitamin D and no symptoms. What is the plan?", "Vitamin D supplementation", ["IV sodium phosphate", "Oral phosphate 1000 mmol", "Sevelamer (Renvela)"], "Mild cases get the cause treated.", 0),
        q("A patient with phosphate 1.4 can take pills. What is the plan?", "Oral sodium-potassium phosphate in 3 divided doses", ["IV sodium phosphate", "Vitamin D only", "No treatment"], "Moderate cases get oral repletion.", 0),
        q("A patient with phosphate 0.6 and weakness gets IV sodium phosphate. The level is now 1.5. What next?", "Switch to oral phosphate", ["Stop all phosphate", "Continue IV until 4.5", "Start a binder"], "The switch point is 1.5.", 0),
        q("Oral phosphate has brought the level to 2.1. What now?", "Stop repletion if the cause is fixed", ["Increase the dose", "Switch to IV", "Add calcium chloride"], "Repletion stops at 2.0 or higher.", 0),
        q("A malnourished patient with phosphate 0.8 also has Mg 1.0. What else must be done?", "Replace magnesium too", ["Give a phosphate binder", "Restrict fluids", "Ignore the Mg"], "Concurrent Mg deficits must be treated.", 0)
      ]
    },
    /* ------------------------------------------------------------ 14 */
    {
      id: "14-hyperphosphatemia",
      title: "14. Hyperphosphatemia",
      description: "Regarding hyperphosphatemia, describe the causes of decreased renal phosphate excretion, including the most common cause. Describe etiologies of excessive exogenous and endogenous hyperphosphatemia. Associate metabolic acidosis with hyperphosphatemia. Identify medical conditions and medications that may cause pseudohyperphosphatemia. Explain the correlation of hyperphosphatemia with hypocalcemia. Describe the clinical manifestations of hyperphosphatemia with concurrent hypocalcemia.",
      cards: [
        { title: "Hyperphosphatemia (&gt;4.5): etiology", highYield: true, html:
          "<p>Ask: <b>what is overwhelming the kidney?</b> Usually the kidneys are failing.</p>" +
          "<table><tr><th>Less renal clearance</th><td><b>Advanced CKD (GFR &lt;20) = MCC</b>, AKI; <b>hypoparathyroidism</b>, <b>acromegaly</b>, <b>bisphosphonates</b> (alendronate (Fosamax)), <b>vitamin D toxicity</b></td></tr>" +
          "<tr><th>Acute load</th><td>Large and fast, usually with CKD. Exogenous: vitamin D toxicity, <b>phosphate laxatives/enemas</b> (Fleet), IV sodium phosphate. Endogenous: <b>rhabdomyolysis</b>, <b>tumor lysis</b> (with <b>hyperkalemia</b>)</td></tr>" +
          "<tr><th>Shift out</th><td><b>Metabolic acidosis</b> slows glycolysis</td></tr>" +
          "<tr><th>Pseudo</th><td>Assay interference: <b>myeloma</b> (hyperglobulinemia), <b>hyperlipidemia</b>, <b>hyperbilirubinemia</b>; <b>amphotericin B</b>, <b>heparin</b>, <b>tPA</b> (alteplase (Activase))</td></tr></table>" },
        { title: "The calcium link and the picture", highYield: true, html:
          "<p>Phosphate <b>binds calcium</b> → low ionized Ca; high phosphate <b>lowers vitamin D</b> → less gut Ca. Long term: calcification of <b>valves, joints, eyes, organs</b>.</p>" +
          "<p>Mostly <b>asymptomatic</b>; symptoms are those of <b>hypocalcemia</b>: cramps, <b>tetany</b>, <b>Chvostek</b> (tap facial nerve → twitch), <b>Trousseau</b> (cuff 20 above SBP for 5 min → carpal spasm), hyperreflexia, carpopedal spasm, perioral tingling.</p>" +
          "<p>Workup: <b>calcium</b>, renal function, vitamin D, 24-h urine, PTH.</p>" },
        { title: "Treatment", highYield: true, html:
          "<table><tr><th>Acute</th><td>Kidneys OK: <b>saline infusion</b> (resolves 6-12 h). Kidneys impaired: <b>hemodialysis</b></td></tr>" +
          "<tr><th>Chronic (CKD)</th><td><b>Low-phosphate diet</b> (cut processed food/soda), then <b>binder taken with meals</b></td></tr></table>" +
          "<table><tr><th>Non-calcium (preferred)</th><td><b>Sevelamer carbonate (Renvela)</b></td></tr><tr><th>Calcium-based</th><td><b>Calcium carbonate (Tums)</b>, <b>calcium acetate (PhosLo)</b>: if also hypocalcemic; watch for hypercalcemia</td></tr></table>" }
      ],
      test: [
        q("What defines hyperphosphatemia?", "Phosphate above 4.5 mg/dL", ["Above 2.5 mg/dL", "Above 3.5 mg/dL", "Above 10 mg/dL"], "Normal tops out at 4.5.", 0),
        q("What is the most common cause of hyperphosphatemia?", "Advanced CKD", ["Vitamin D toxicity", "Acromegaly", "Laxatives"], "GFR below 20 can't clear phosphate.", 0),
        q("Which acid-base disorder raises phosphate?", "Metabolic acidosis", ["Respiratory alkalosis", "Metabolic alkalosis", "None"], "Acidosis slows glycolysis.", 0),
        q("Which drug can falsely raise phosphate?", "Heparin", ["Insulin", "Albuterol (ProAir)", "Furosemide (Lasix)"], "It interferes with the assay.", 0),
        q("Why does hyperphosphatemia cause hypocalcemia?", "Phosphate binds calcium", ["Phosphate raises calcitonin", "Phosphate increases urine calcium", "Phosphate blocks PTH completely"], "Calcium precipitates with phosphate.", 1),
        q("When must phosphate binders be taken?", "With meals", ["At bedtime", "Fasting", "Weekly"], "They bind food phosphate.", 2),
        q("Which phosphate binder is preferred?", "Sevelamer carbonate (Renvela)", ["Calcium acetate (PhosLo)", "Calcium carbonate (Tums)", "Aluminum hydroxide"], "Non-calcium binders avoid calcium overload.", 2)
      ],
      apply: [
        q("A hemodialysis patient has phosphate 7.5 and calcium 9.4. What is the best long-term plan?", "Low-phosphate diet and sevelamer (Renvela) with meals", ["IV saline", "Calcium acetate at bedtime", "Vitamin D supplements"], "Chronic CKD gets diet plus a non-calcium binder.", 2),
        q("A patient starting chemotherapy for leukemia has phosphate 8, K 6.5 and new tetany. What is happening?", "Tumor lysis syndrome", ["Pseudohyperphosphatemia", "Hypoparathyroidism", "Vitamin D toxicity"], "Lysed cells release phosphate and potassium.", 0),
        q("A patient with high phosphate has carpal spasm when a BP cuff is inflated. Why?", "Concurrent hypocalcemia", ["Hyperkalemia", "Hypermagnesemia", "Hyponatremia"], "Symptoms of high phosphate come from low calcium.", 1),
        q("A patient with myeloma has phosphate 9 but no symptoms and normal calcium. What should you suspect?", "Pseudohyperphosphatemia", ["Tumor lysis", "CKD", "Hypoparathyroidism"], "Paraproteins interfere with the assay.", 0),
        q("Acute hyperphosphatemia after rhabdomyolysis in a patient with normal kidneys: what is the treatment?", "Saline infusion", ["Hemodialysis", "Phosphate binder", "Calcium chloride"], "Saline increases excretion when kidneys work.", 2),
        q("A CKD patient with low calcium and high phosphate needs a binder. Which is reasonable?", "Calcium acetate (PhosLo)", ["Sevelamer only, never calcium", "IV sodium phosphate", "Aluminum hydroxide long term"], "Calcium binders help when the patient is hypocalcemic.", 2)
      ]
    },
    /* ------------------------------------------------------------ 15 */
    {
      id: "15-the-electrolyte-chart",
      title: "15. The electrolyte chart (all four)",
      description: "The class chart filled in: general info, etiology, clinical manifestations, evaluation and management for potassium, magnesium, chloride and phosphate.",
      cards: [
        { title: "Potassium chart", highYield: true, html:
          "<table><tr><th></th><th>Hypokalemia &lt;3.5</th><th>Hyperkalemia &gt;5.5</th></tr>" +
          "<tr><th>General</th><td colspan=\"2\">98% in cells (muscle); 90% absorbed; 90% renal; PCT/LOH reabsorb, DCT excretes; aldosterone wastes K; 3.7-5.2</td></tr>" +
          "<tr><th>Etiology</th><td>Drugs (US MCC), GI loss (developing MCC), shift (insulin, β-agonists, alkalosis), renal (diuretics, Conn, Cushing, Gitelman/Bartter/Liddle), low Mg</td><td>Pseudo (MCC overall), renal failure (MCC true), acidosis, load, K-sparing/NSAID/TMP/ACEi/ARB/heparin</td></tr>" +
          "<tr><th>Clinical</th><td>&lt;3.0 weakness, constipation; &lt;2.5 rhabdo; &lt;2.0 paralysis; flat T, U waves</td><td>≥6.0 paresthesia, ascending weakness; peaked T → wide QRS → sine → VF</td></tr>" +
          "<tr><th>Evaluation</th><td>Urine K &lt;20 non-renal, &gt;40 renal; Mg; ECG</td><td>Repeat K, CBC, ECG</td></tr>" +
          "<tr><th>Management</th><td>PO KCl 10-20 mEq 2-4×/day; IV ≤10 mEq/h; fix Mg</td><td>Ca → insulin/D50, albuterol 10 mg → furosemide, patiromer, dialysis</td></tr></table>" },
        { title: "Magnesium chart", highYield: true, html:
          "<table><tr><th></th><th>Hypomagnesemia &lt;1.5</th><th>Hypermagnesemia &gt;2.5</th></tr>" +
          "<tr><th>General</th><td colspan=\"2\">The orphan; 360 mg/day, 1/3 absorbed; 60% bone, &lt;1% serum; 70% reabsorbed in LOH; 1.5-2.5</td></tr>" +
          "<tr><th>Etiology</th><td>Alcohol, diarrhea, diabetes, elderly, PPI &gt;1 yr, loop/thiazide, aminoglycosides, amphotericin, cisplatin, cyclosporine</td><td>Renal insufficiency (MCC), pre-eclampsia Mg, Epsom salt, enemas/laxatives</td></tr>" +
          "<tr><th>Clinical</th><td>Tingling, cramps, tetany, seizures; torsades, long QT; low Ca and K</td><td>4-6 flushing, ↓DTR; 6-10 absent DTR, ↓BP, ↓HR, long PR; &gt;10 apnea, heart block</td></tr>" +
          "<tr><th>Evaluation</th><td>24-h urine Mg &gt;30 mg = renal; PTH low; Ca low</td><td>Renal function (GFR)</td></tr>" +
          "<tr><th>Management</th><td>Mild PO 240-1000 mg; unstable 1-2 g over 2-15 min; stable over 5-60 min; then 4-8 g; halve in renal failure</td><td>GFR &gt;45 stop ± loop; 15-45 NS + loop; &lt;15 IV Ca + dialysis</td></tr></table>" },
        { title: "Chloride chart", html:
          "<table><tr><th></th><th>Hypochloremia &lt;97</th><th>Hyperchloremia &gt;107</th></tr>" +
          "<tr><th>General</th><td colspan=\"2\">Major ECF anion; 90% in urine; gastric juice; salty food; proximal tubule; 97-107</td></tr>" +
          "<tr><th>Etiology</th><td>Volume loss (MCC: diuresis, vomiting, NG), burns, salt-losing kidney, dilution, metabolic alkalosis, CF, Bartter's, diuretics, steroids, bicarbonate, laxatives</td><td>Excess normal saline</td></tr>" +
          "<tr><th>Clinical</th><td>Nonspecific: dehydration, shallow breathing, twitching</td><td>Follows hypernatremia</td></tr>" +
          "<tr><th>Evaluation</th><td>BMP, pH, CO2, osmolarity, ABG, 24-h urine</td><td>Fluid totals</td></tr>" +
          "<tr><th>Management</th><td>Fix cause; IV NS; KCl</td><td>Fluid management</td></tr></table>" },
        { title: "Phosphate chart", highYield: true, html:
          "<table><tr><th></th><th>Hypophosphatemia &lt;2.5</th><th>Hyperphosphatemia &gt;4.5</th></tr>" +
          "<tr><th>General</th><td colspan=\"2\">85% bone with Ca; processed food/soda; 70-90% absorbed; calcitriol ↑, antacids ↓; PCT; PTH ↑ urine loss; FGF23; 2.5-4.5 mg/dL</td></tr>" +
          "<tr><th>Etiology</th><td>Shift (insulin/DKA/refeeding, resp. alkalosis, hungry bone), gut (diarrhea, antacids, niacin), renal (hyperPTH, low vit D, Fanconi), CRRT</td><td>CKD GFR &lt;20 (MCC), hypoPTH, acromegaly, bisphosphonates, vit D toxicity, enemas, rhabdo/TLS, acidosis, pseudo</td></tr>" +
          "<tr><th>Clinical</th><td>&lt;1: encephalopathy, failure to wean, rhabdo, hemolysis; osteomalacia</td><td>Low Ca: tetany, Chvostek, Trousseau; calcification</td></tr>" +
          "<tr><th>Evaluation</th><td>Urine &gt;100 mg/day or ≥5% = renal; PTH, vit D, CK</td><td>Ca, renal function, vit D, PTH</td></tr>" +
          "<tr><th>Management</th><td>Mild treat cause; moderate PO ≤1000 mmol in 3 doses; severe IV → PO at 1.5, stop ≥2.0; fix Mg</td><td>Acute saline or dialysis; chronic diet + binder with meals (sevelamer)</td></tr></table>" }
      ],
      test: [
        q("Which disorder's MCC is pseudohyperkalemia?", "High potassium results overall", ["True hyperkalemia", "Hypermagnesemia", "Hyperphosphatemia"], "True hyperkalemia is mostly renal failure.", 0),
        q("Which electrolyte disorder is mainly caused by renal insufficiency?", "Hypermagnesemia", ["Hypochloremia", "Hypokalemia", "Hypophosphatemia"], "Failing kidneys can't clear Mg.", 1),
        q("Which electrolyte disorder is usually caused by normal saline?", "Hyperchloremia", ["Hypochloremia", "Hyperkalemia", "Hypermagnesemia"], "Saline is high in chloride.", 2),
        q("Which disorder is mainly caused by advanced CKD?", "Hyperphosphatemia", ["Hypophosphatemia", "Hypokalemia", "Hypochloremia"], "GFR below 20 can't clear phosphate.", 3),
        q("Which deficiency must be corrected for low K and low Ca to correct?", "Magnesium", ["Phosphate", "Chloride", "Sodium"], "Low Mg blocks both.", 1),
        q("Which urine cutoffs mean renal wasting for K, Mg and phosphate?", "K above 40 mEq/L, Mg above 30 mg/day, phosphate above 100 mg/day", ["K above 20, Mg above 100, phosphate above 30", "All above 10", "K above 100, Mg above 40, phosphate above 30"], "Each has its own threshold.", 0)
      ],
      apply: [
        q("A patient on furosemide (Lasix) has K 3.0, Mg 1.1, Cl 92 and HCO3 32. Which order of fixes is best?", "Replace Mg and K (as KCl) and stop or lower the diuretic", ["Give calcium gluconate", "Give sevelamer (Renvela)", "Give sodium bicarbonate"], "The diuretic caused all three, and KCl replaces both K and Cl.", 0),
        q("A dialysis patient who missed sessions has K 6.9 with peaked T waves, Mg 3.4 and phosphate 8. What comes first?", "IV calcium", ["Sevelamer (Renvela)", "Magnesium sulfate", "Oral KCl"], "Calcium stabilizes the heart and also counters high Mg.", 0),
        q("An alcoholic patient being refed has phosphate 0.8, K 2.9 and Mg 0.9. What else besides phosphate and K must be replaced?", "Magnesium", ["Chloride only", "Nothing else", "Calcium only"], "Low Mg makes K replacement fail and must be treated with phosphate.", 1),
        q("A patient on 6 L of normal saline has Cl 114. Which chart row explains it?", "Hyperchloremia from excess saline", ["Hypochloremia from vomiting", "Hypermagnesemia from laxatives", "Hyperkalemia from acidosis"], "Saline overload raises chloride.", 2)
      ]
    }
  ];
})();
