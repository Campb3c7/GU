/* Acid-Base Disorders (Lark; Thu 12/3). Learn/Test/Apply by objective, from the handout text
   (source-material/docs/acid-base.txt). Anything not in the handout is marked "(standard teaching)".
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
  window.GU_OBJECTIVES["acid-base"] = [
    /* ------------------------------------------------------------ 1 */
    {
      id: "01-normal-ph-maintenance",
      title: "1. How the body keeps pH at 7.4",
      description: "Discuss the normal physiologic maintenance of a neutral body pH.",
      cards: [
        { title: "Acids, bases and the target pH", highYield: true, html:
          "<p>Target <b>pH 7.4</b> (normal 7.35-7.45); pH under <b>7.2 is deadly</b>. pH is set by the ratio of <b>HCO3</b> to <b>CO2</b> (Henderson-Hasselbalch); normal ratio of bicarbonate to carbonic acid is <b>20:1</b>.</p>" +
          "<table><tr><th>Acids (lower pH)</th><td>Carbonic (from CO2), lactic (anaerobic glucose use), ketoacids (fat breakdown), sulfuric/phosphoric/uric (protein breakdown)</td></tr>" +
          "<tr><th>Bases (raise pH)</th><td><b>Bicarbonate</b> (the primary base), phosphate, amino acids</td></tr></table>" +
          "<p>CO2 isn't an acid itself: CO2 + H2O → <b>carbonic acid</b> (carbonic anhydrase) → H<sup>+</sup> + HCO3.</p>" },
        { title: "Three systems", highYield: true, html:
          "<table><tr><th>1. Buffers</th><td>First line, seconds. Proteins (<b>hemoglobin</b>), phosphate, bicarbonate</td></tr>" +
          "<tr><th>2. Lungs</th><td>Minutes. Breathe out CO2. Minute ventilation = tidal volume × rate. Not exhaling → CO2 builds → acidosis</td></tr>" +
          "<tr><th>3. Kidneys</th><td>Hours to days. <b>Reabsorb HCO3 in the proximal tubule</b>, make new HCO3, excrete H by the ATP proton pump and <b>ammoniagenesis</b> (NH3 + H → NH4). Urine pH about <b>5.5</b></td></tr></table>" },
        { title: "How CO2 travels", html:
          "<table><tr><th>As HCO3 in plasma</th><td><b>75%</b>. Made in the RBC, leaves by the <b>chloride shift</b></td></tr>" +
          "<tr><th>Carbaminohemoglobin</th><td><b>20%</b>. Binds best in deoxygenated blood; released in the lungs (<b>Haldane effect</b>)</td></tr>" +
          "<tr><th>Dissolved CO2</th><td><b>5%</b>. This is the pCO2 on the blood gas</td></tr></table>" +
          "<p>Plasma is the HCO3 reservoir; the RBC is where CO2 is converted. In the lungs everything reverses and CO2 is exhaled.</p>" }
      ],
      test: [
        q("Which body buffer is a protein?", "Hemoglobin", ["Phosphate", "Bicarbonate", "Chloride"], "Proteins like hemoglobin buffer H+.", 1),
        q("What is the primary base in the body?", "Bicarbonate", ["Ammonia", "Phosphate", "Albumin"], "HCO3 is the main base.", 0),
        q("Most CO2 from metabolism travels in blood as what?", "Bicarbonate", ["Dissolved gas", "Carbaminohemoglobin", "Carbon monoxide"], "About 75% rides as plasma HCO3.", 2),
        q("What is the chloride shift?", "HCO3 leaving the RBC in exchange for chloride", ["Chloride lost in urine", "Chloride moving into bone", "Chloride binding hemoglobin"], "It moves bicarbonate into plasma.", 2),
        q("How do the kidneys get rid of hydrogen ion?", "Proton pump and ammoniagenesis", ["Exhaling it", "Storing it in bone", "Binding it to glucose"], "H+ leaves in urine, often as ammonium.", 1),
        q("Why is normal urine acidic?", "Kidneys excrete the body's daily acid", ["Bacteria in the bladder", "Urine contains CO2 gas", "Bicarbonate is excreted"], "Urine pH runs about 5.5.", 1),
        q("Which acids come from protein breakdown?", "Sulfuric, phosphoric and uric", ["Lactic and pyruvic", "Acetoacetic and β-hydroxybutyric", "Formic and glycolic"], "Protein metabolism yields these acids.", 0),
        q("What does the Haldane effect describe?", "Oxygen releasing CO2 from hemoglobin in the lungs", ["CO2 raising oxygen binding", "Acid shifting potassium", "Bicarbonate leaving RBCs"], "High oxygen tension frees CO2.", 2)
      ],
      apply: [
        q("A patient hypoventilates after a large opioid dose. Which value changes first?", "pCO2 rises", ["HCO3 falls", "Chloride rises", "Albumin falls"], "Less breathing retains CO2 right away.", 1),
        q("Which system takes days to fully correct a pH change?", "Kidneys", ["Buffers", "Lungs", "Red cells"], "Renal compensation is the slowest.", 1),
        q("A patient on acetazolamide (Diamox) loses bicarbonate in urine. Which enzyme is blocked?", "Carbonic anhydrase", ["Alcohol dehydrogenase", "Pyruvate dehydrogenase", "Na-K ATPase"], "Carbonic anhydrase is needed to reclaim HCO3.", 0),
        q("Why does the pCO2 on a blood gas underestimate how much CO2 the body carries?", "It reports only the dissolved 5%", ["It is calculated from sodium", "It reports only hemoglobin-bound CO2", "It measures venous CO2 only"], "Most CO2 is carried as HCO3.", 2)
      ]
    },
    /* ------------------------------------------------------------ 2 */
    {
      id: "02-symptoms-acidemia-alkalemia",
      title: "2. Symptoms and consequences of acidemia and alkalemia",
      description: "List the symptoms and signs of acidemia and alkalemia and recognize the clinical consequences of each.",
      cards: [
        { title: "Acidosis versus alkalosis", highYield: true, html:
          "<table><tr><th></th><th>Acidosis (pH &lt;7.4)</th><th>Alkalosis (pH &gt;7.4)</th></tr>" +
          "<tr><th>Brain</th><td>Confusion, coma</td><td>Cerebral vasoconstriction, confusion, HA → <b>seizures, tetany</b>, muscle spasms</td></tr>" +
          "<tr><th>Heart</th><td><b>Myocardial suppression</b> → low output, hypotension, arrhythmias</td><td>More contractility, then failure at pH &gt;7.7; refractory ventricular arrhythmias</td></tr>" +
          "<tr><th>Lungs</th><td>Pulmonary vasoconstriction, <b>hyperventilation</b></td><td>Pulmonary vasodilation, <b>hypoventilation</b></td></tr>" +
          "<tr><th>Vessels</th><td>Systemic vasodilation → hypotension</td><td></td></tr>" +
          "<tr><th>Electrolytes</th><td><b>Hyperkalemia</b></td><td><b>Low K, Mg, Ca, phos</b></td></tr>" +
          "<tr><th>Other</th><td>Insulin resistance; inhibits ATP synthase</td><td></td></tr></table>" },
        { title: "Metabolic acidosis at the bedside", highYield: true, html:
          "<p>Headache, N/V, diarrhea, abdominal pain, weakness, flushed skin, dyspnea, confusion. <b>Tachypnea is often the first sign of critical illness</b> (Kussmaul breathing in DKA).</p>" +
          "<ul><li><b>K rises 0.6 mEq/L for every 0.1 drop in pH</b> (cells take in H and release K to stay electroneutral).</li>" +
          "<li>pH &lt;7.2 impairs cardiac contractility.</li>" +
          "<li>Catecholamines bind receptors poorly, so <b>pressors may not work</b>.</li></ul>" },
        { title: "Respiratory acidosis at the bedside", html:
          "<p>High CO2 → <b>cerebral vasodilation</b> → raised ICP → confusion, somnolence, coma. Early tachypnea, then agitation, somnolence, coma if CO2 keeps rising.</p>" }
      ],
      test: [
        q("Which electrolyte problem goes with acidemia?", "Hyperkalemia", ["Hypokalemia", "Hypocalcemia", "Hypophosphatemia"], "Acid shifts K out of cells.", 0),
        q("Which electrolyte changes go with alkalemia?", "Low K, Mg, Ca and phosphate", ["High K and Mg", "High sodium", "High chloride"], "Alkalosis lowers all four.", 0),
        q("What does alkalemia do to cerebral vessels?", "Constricts them", ["Dilates them", "No effect", "Causes bleeding"], "Low CO2 constricts brain vessels.", 0),
        q("What does high CO2 do to cerebral vessels?", "Dilates them", ["Constricts them", "No effect", "Clots them"], "Vasodilation raises intracranial pressure.", 2),
        q("Above what pH does the heart start to fail in alkalosis?", "7.7", ["7.45", "7.55", "8.0"], "Contractility fails above 7.7.", 0),
        q("How much does K rise for each 0.1 fall in pH?", "0.6 mEq/L", ["0.1 mEq/L", "1 mEq/L", "2 mEq/L"], "The handout gives 0.6.", 1),
        q("What is often the first sign of critical illness in metabolic acidosis?", "Tachypnea", ["Fever", "Rash", "Bradycardia"], "Fast breathing is the compensation.", 1)
      ],
      apply: [
        q("A patient in septic shock with pH 7.05 stays hypotensive on norepinephrine (Levophed). Why?", "Acidosis blunts catecholamine receptor binding", ["Norepinephrine causes acidosis", "The dose is always too high", "Sepsis lowers potassium"], "Low pH weakens pressor effect.", 1),
        q("A man who hyperventilates from panic has tingling and carpopedal spasm. Why?", "Alkalosis lowers ionized calcium and excites nerves", ["Acidosis raises potassium", "Hypoxia from panic", "Low sodium"], "Tetany is a sign of alkalosis.", 0),
        q("A DKA patient's pH drops from 7.4 to 7.1. About how much will K rise?", "1.8 mEq/L", ["0.6 mEq/L", "0.3 mEq/L", "5 mEq/L"], "0.3 drop × 0.6 per 0.1 = 1.8.", 1),
        q("A COPD patient on too much oxygen becomes sleepy and hard to arouse. What is happening?", "CO2 narcosis from rising pCO2", ["Hypoglycemia", "Alkalosis", "Hypernatremia"], "High CO2 dilates brain vessels and sedates.", 2),
        q("A patient on a bicarbonate drip develops weakness and U waves on EKG. Which electrolyte fell?", "Potassium", ["Sodium", "Chloride", "Glucose"], "Alkalosis drives K into cells.", 0)
      ]
    },
    /* ------------------------------------------------------------ 3 */
    {
      id: "03-reading-the-blood-gas",
      title: "3. The blood gas, normals and the four disorders",
      description: "If given a set of blood gas results and a clinical problem, be able to work through the acid-base disturbance.",
      cards: [
        { title: "Normals and panic values", highYield: true, html:
          "<table><tr><th></th><th>Normal</th><th>Panic</th></tr>" +
          "<tr><th>pH</th><td>7.4 (7.35-7.45)</td><td>&lt;7.2 or &gt;7.6</td></tr>" +
          "<tr><th>pCO2</th><td>40 (35-45)</td><td>&lt;20 or &gt;70</td></tr>" +
          "<tr><th>HCO3</th><td>24 (22-26)</td><td>&lt;10 or &gt;40</td></tr></table>" +
          "<p><b>Rule of 4s</b>: Na 140, Cl 104, HCO3 24, pH 7.4, pCO2 40, K 4.0, PO4 4.0, albumin 4.0.</p>" },
        { title: "Gas plus BMP", highYield: true, html:
          "<ul><li>Need a <b>blood gas</b> (pH, pCO2) and a <b>BMP/RFP/CMP</b> (HCO3, anion gap).</li>" +
          "<li>The <b>\"CO2\" on the BMP is bicarbonate</b> (total CO2), not dissolved CO2.</li>" +
          "<li>The gas <b>calculates</b> HCO3, so the <b>BMP HCO3 is more accurate</b>; use the gas HCO3 in compensation formulas.</li>" +
          "<li>VBG: pCO2 a bit higher, so pH a bit lower; PaO2 useless (use pulse ox). ABG more reliable.</li></ul>" },
        { title: "The four disorders", highYield: true, html:
          "<table><tr><th>Disorder</th><th>pH</th><th>Primary change</th><th>Compensation</th></tr>" +
          "<tr><td>Metabolic acidosis</td><td>↓</td><td>HCO3 ↓</td><td>Hyperventilate (CO2 ↓)</td></tr>" +
          "<tr><td>Metabolic alkalosis</td><td>↑</td><td>HCO3 ↑</td><td>Hypoventilate (CO2 ↑)</td></tr>" +
          "<tr><td>Respiratory acidosis</td><td>↓</td><td>CO2 ↑</td><td>Retain HCO3</td></tr>" +
          "<tr><td>Respiratory alkalosis</td><td>↑</td><td>CO2 ↓</td><td>Excrete HCO3</td></tr></table>" +
          "<p><b>HCO3 moves with pH = metabolic. CO2 moves opposite pH = respiratory.</b> Compensation never overcorrects.</p>" },
        { title: "Compensation formulas", highYield: true, html:
          "<table><tr><th>Metabolic acidosis</th><td>Winters: pCO2 = <b>1.5 × HCO3 + 8</b> ± 2 (shortcut: pCO2 ≈ last two digits of pH)</td></tr>" +
          "<tr><th>Metabolic alkalosis</th><td>pCO2 = <b>40 + 0.7 × (HCO3 − 24)</b> ± 2</td></tr>" +
          "<tr><th>Respiratory acidosis</th><td>HCO3 up <b>1 (acute) or 4 (chronic)</b> per 10 rise in pCO2</td></tr>" +
          "<tr><th>Respiratory alkalosis</th><td>HCO3 down <b>2 (acute) or 4 (chronic)</b> per 10 fall in pCO2</td></tr></table>" +
          "<p>Metabolic: measured CO2 higher than predicted = also respiratory acidosis; lower = also respiratory alkalosis. Respiratory: measured HCO3 higher = also metabolic alkalosis; lower = also metabolic acidosis.</p>" }
      ],
      test: [
        q("What is a panic-low pH?", "Below 7.2", ["Below 7.35", "Below 7.3", "Below 7.0 only"], "Critical limits are 7.2 and 7.6.", 0),
        q("What does the \"CO2\" on a BMP represent?", "Bicarbonate", ["Dissolved CO2", "Oxygen", "Carbon monoxide"], "It is total CO2, mostly HCO3.", 1),
        q("What is a normal chloride by the rule of 4s?", "104", ["140", "24", "94"], "The rule lists Cl 104.", 0),
        q("Which formula predicts pCO2 in metabolic acidosis?", "1.5 × HCO3 + 8", ["40 + 0.7 × (HCO3 − 24)", "HCO3 + 15", "2 × HCO3"], "That is Winters formula.", 3),
        q("In chronic respiratory acidosis, HCO3 rises how much per 10 rise in pCO2?", "4", ["1", "2", "0.7"], "Days of renal compensation.", 3),
        q("In acute respiratory alkalosis, HCO3 falls how much per 10 fall in pCO2?", "2", ["1", "4", "0.7"], "The acute renal response is 2.", 3),
        q("If pH and pCO2 move in opposite directions, the primary disorder is what?", "Respiratory", ["Metabolic", "Mixed always", "Normal"], "CO2 drives pH the opposite way.", 2),
        q("Does compensation ever bring pH past normal?", "No", ["Yes, often", "Only in COPD", "Only in metabolic alkalosis"], "The body never overcorrects.", 2)
      ],
      apply: [
        q("pH 7.25, pCO2 60, HCO3 26. What is it?", "Acute respiratory acidosis", ["Chronic respiratory acidosis", "Metabolic acidosis", "Metabolic alkalosis"], "pCO2 up 20 → HCO3 up 2 acutely.", 3),
        q("pH 7.30, pCO2 30, HCO3 14. Is compensation appropriate?", "Yes", ["No, also respiratory acidosis", "No, also respiratory alkalosis", "It's respiratory alkalosis"], "Winters predicts 29 ± 2.", 3),
        q("pH 7.52, pCO2 45, HCO3 35. What is it?", "Metabolic alkalosis with appropriate compensation", ["Respiratory alkalosis", "Respiratory acidosis", "Metabolic acidosis"], "Predicted pCO2 is 47.7 ± 2.", 3),
        q("pH 7.46, pCO2 30, HCO3 20. The patient has had cirrhosis for years. What is it?", "Chronic respiratory alkalosis", ["Acute respiratory alkalosis", "Metabolic alkalosis", "Metabolic acidosis"], "pCO2 down 10 → HCO3 down 4.", 3),
        q("A VBG shows pH 7.33 and pCO2 46 in a well patient. What explains it?", "Venous values run slightly more acidic", ["Respiratory acidosis needing BiPAP", "Metabolic acidosis", "Lab error always"], "Venous CO2 is a bit higher than arterial.", 1)
      ]
    },
    /* ------------------------------------------------------------ 4 */
    {
      id: "04-metabolic-acidosis-anion-gap",
      title: "4. Metabolic acidosis and the anion gap",
      description: "Describe the common situations predisposing to and pathophysiology of metabolic acidosis. Discuss the utility of the anion gap and list the common causes of high anion gap metabolic acidosis.",
      cards: [
        { title: "Gain of acid or loss of HCO3", highYield: true, html:
          "<table><tr><th>Gain of acid: more H made</th><td>Ketoacidosis, lactic acidosis, salicylates, methanol, ethylene glycol, paraldehyde</td></tr>" +
          "<tr><th>Gain of acid: less H excreted</th><td>Uremia, <b>distal (type I) RTA</b></td></tr>" +
          "<tr><th>Loss of HCO3</th><td><b>Diarrhea</b>, <b>proximal (type II) RTA</b>, renal failure</td></tr></table>" },
        { title: "Anion gap", highYield: true, html:
          "<p><b>AG = Na − (Cl + HCO3)</b>. Normal <b>8-12</b> → NAGMA (chloride high). <b>&gt;12</b> → AGMA (unmeasured anions). Calculate it only in metabolic acidosis.</p>" +
          "<p><b>Albumin correction</b>: adjusted AG = AG + <b>2.5 × (4 − albumin)</b>. Low albumin and <b>multiple myeloma</b> lower the gap.</p>" +
          "<p>Unmeasured anions: β-hydroxybutyrate (DKA, alcohol, starvation), lactate, glycols, formic acid (methanol), phosphates/sulfates (renal failure), hippuric acid (toluene). Order lactate, ketones, ethanol level.</p>" },
        { title: "MUDPILES and GOLDMARK", highYield: true, html:
          "<table><tr><th>MUDPILES</th><td><b>M</b>ethanol, <b>U</b>remia, <b>D</b>KA (alcohol, starvation), <b>P</b>ropylene glycol (IV lorazepam, diazepam, phenytoin, etomidate, esmolol), <b>I</b>ron/isoniazid, <b>L</b>actic acidosis (lactate &gt;4), <b>E</b>thylene glycol, <b>S</b>alicylates</td></tr>" +
          "<tr><th>GOLDMARK</th><td><b>G</b>lycols, <b>O</b>xoproline (chronic acetaminophen), <b>L</b>-lactate, <b>D</b>-lactate, <b>M</b>ethanol, <b>A</b>spirin, <b>R</b>enal failure, <b>K</b>etoacidosis</td></tr></table>" },
        { title: "Lactic acidosis", highYield: true, html:
          "<p>Lactate &gt;2 high, &gt;4 very concerning; not clearing with fluids = think <b>ischemia</b> (ischemic bowel: pain out of proportion). Liver clears 70%.</p>" +
          "<table><tr><th>Type A (hypoperfusion)</th><td>Shock, generalized seizure, severe anemia, hypoxemia, cardiac arrest, ischemic limb, mesenteric ischemia</td></tr>" +
          "<tr><th>Type B (non-hypoxic)</th><td>Liver failure, <b>thiamine deficiency</b>, lymphoma/leukemia, beta-2 agonists (albuterol, epinephrine), <b>metformin</b>, APAP, NRTIs, alcohols, nitroprusside, cyanide, CO, propofol, iron, cocaine, amphetamines</td></tr>" +
          "<tr><th>Type D</th><td>D-lactate from gut bacteria in short bowel syndrome</td></tr></table>" +
          "<p>Thiamine is needed by pyruvate dehydrogenase: <b>give thiamine before glucose</b>; check PO4, Mg, K before refeeding.</p>" }
      ],
      test: [
        q("Na 136, Cl 100, HCO3 16. What is the anion gap?", "20", ["10", "36", "12"], "136 − 116 = 20.", 1),
        q("What correction is added to the AG for each 1 g/dL albumin below 4?", "2.5", ["1.5", "4", "0.6"], "Albumin is an unmeasured anion.", 1),
        q("Which IV drugs contain propylene glycol?", "Lorazepam, diazepam and phenytoin", ["Vancomycin and heparin", "Insulin and potassium", "Ondansetron and famotidine"], "These formulations are on the MUDPILES list.", 2),
        q("Which lactic acidosis type is caused by metformin?", "Type B", ["Type A", "Type D", "Type 4"], "It impairs cell metabolism without hypoxia.", 3),
        q("Which lactate level is very concerning?", "Above 4", ["Above 1", "Above 0.5", "Below 2"], "Over 4 is the danger level.", 3),
        q("Which anion builds up in alcoholic ketoacidosis?", "β-hydroxybutyrate", ["Formate", "Oxalate", "Hippurate"], "Ketoacidosis makes β-hydroxybutyrate.", 1),
        q("What does the O in GOLDMARK stand for?", "Oxoproline", ["Oxalate", "Opioids", "Oxygen"], "Oxoproline comes from chronic acetaminophen.", 2),
        q("Which vitamin is needed for pyruvate to enter the Krebs cycle?", "Thiamine", ["Vitamin C", "Vitamin D", "Folate"], "Pyruvate dehydrogenase needs thiamine.", 3)
      ],
      apply: [
        q("A type 1 diabetic has glucose 520, pH 7.12, Na 134, Cl 98, HCO3 8. What is it?", "Anion gap metabolic acidosis from DKA", ["Non-gap acidosis", "Respiratory acidosis", "Metabolic alkalosis"], "Gap is 28 from ketones.", 1),
        q("A malnourished alcoholic has AG 12 and albumin 1.6. What is the corrected gap?", "18", ["12", "14", "24"], "12 + 2.5 × 2.4 = 18.", 1),
        q("A patient with AF has severe belly pain, a soft abdomen and lactate rising despite fluids. What next?", "Urgent evaluation for mesenteric ischemia", ["Discharge with antacids", "Repeat lactate in a week", "Give bicarbonate only"], "Lactate that won't clear suggests dying bowel.", 3),
        q("A man after gastric bypass and poor intake has lactic acidosis and confusion. What do you give before dextrose?", "Thiamine", ["Insulin", "Potassium", "Bicarbonate"], "Thiamine deficiency causes type B lactic acidosis.", 3),
        q("A patient on high-dose IV lorazepam (Ativan) in the ICU develops an anion gap acidosis. What is a likely cause?", "Propylene glycol toxicity", ["Opioid withdrawal", "Diarrhea", "Respiratory alkalosis"], "Lorazepam's vehicle is propylene glycol.", 2),
        q("A woman with short bowel syndrome has confusion and an anion gap acidosis after a carb-heavy meal. What is it?", "D-lactic acidosis", ["Type A lactic acidosis", "DKA", "Methanol poisoning"], "Colonic bacteria ferment carbs into D-lactate.", 3)
      ]
    },
    /* ------------------------------------------------------------ 5 */
    {
      id: "05-toxins-and-gaps",
      title: "5. Toxins, the osmolar gap and the delta gap",
      description: "Review the common situations in which carbon monoxide, cyanide, ethylene glycol, salicylates, and methanol cause metabolic acidosis, with regards to signs, symptoms, and emergent treatment. List other medications that can cause metabolic acidosis. Discuss the utility of the delta gap and the osmolar gap.",
      cards: [
        { title: "The five toxins", highYield: true, html:
          "<table><tr><th>Toxin</th><th>Source and clues</th><th>Treatment</th></tr>" +
          "<tr><td><b>Salicylates</b></td><td>Aspirin, Excedrin, wintergreen oil, Pepto-Bismol. First <b>respiratory alkalosis</b>, then AGMA. Tinnitus, hyperthermia, N/V, tachypnea, CNS changes. Level &gt;30-40 mg/dL, trend q2-4 h</td><td>Charcoal within 2 h; <b>IV sodium bicarbonate</b> to urine pH &gt;7.5; dialysis if no improvement; empiric dextrose if AMS; watch K</td></tr>" +
          "<tr><td><b>Carbon monoxide</b></td><td>Exhaust, fires, heaters. Binds Hgb 250×. Diagnose by <b>CO-oximetry</b>. 10-20% HA; 30-40% confusion, syncope; 40-60% coma, seizures</td><td><b>100% O2</b> by non-rebreather or HFNC; maybe hyperbaric</td></tr>" +
          "<tr><td><b>Cyanide</b></td><td>House fires (plastics), <b>nitroprusside</b>, fruit pits, cassava. Blocks oxidative phosphorylation. Cherry red skin, <b>bitter almond</b></td><td><b>Hydroxocobalamin</b> (Cyanokit)</td></tr>" +
          "<tr><td><b>Methanol</b></td><td>Washer fluid, paint remover, bootleg alcohol. → formic acid. Delay 6-24 h. Triad: <b>vision loss</b>, CNS depression, AGMA</td><td><b>Fomepizole</b> (Antizol) or ethanol; dialysis</td></tr>" +
          "<tr><td><b>Ethylene glycol</b></td><td>Antifreeze, sweet. Looks drunk. Oxalic acid → <b>hypocalcemia, calcium oxalate crystals, AKI</b>; glycolic acid → AGMA</td><td>Fomepizole or ethanol (block alcohol dehydrogenase)</td></tr></table>" },
        { title: "Osmolar gap", highYield: true, html:
          "<p>Calculated osm = <b>2 Na + glucose/18 + BUN/2.8 + ethanol/4.6</b>. Osmolar gap = measured − calculated. Normal <b>&lt;10</b>; &gt;10 = unmeasured solutes like <b>toxic alcohols or glycols</b>.</p>" },
        { title: "Delta/delta", highYield: true, html:
          "<p>Only in AGMA: <b>(AG − 12) / (24 − HCO3)</b>.</p>" +
          "<table><tr><th>&lt;1</th><td>AGMA plus NAGMA</td></tr><tr><th>1-2</th><td>Pure AGMA</td></tr><tr><th>&gt;2</th><td>AGMA plus metabolic alkalosis</td></tr></table>" +
          "<p>An unexplained AGMA can kill: find the cause.</p>" },
        { title: "Drugs that cause metabolic acidosis", html:
          "<p><b>Gap</b>: salicylates, metformin (Glucophage), propylene glycol vehicles (lorazepam, diazepam, phenytoin, etomidate, esmolol), iron, isoniazid, acetaminophen (oxoproline), NRTIs, nitroprusside, propofol, albuterol/epinephrine, toluene.</p>" +
          "<p><b>Non-gap</b>: acetazolamide (Diamox), cholestyramine (Questran), normal saline, TPN.</p>" }
      ],
      test: [
        q("Which toxin causes tinnitus?", "Salicylates", ["Methanol", "Cyanide", "Carbon monoxide"], "Ringing ears are classic for aspirin toxicity.", 0),
        q("What is the antidote for cyanide?", "Hydroxocobalamin (Cyanokit)", ["Fomepizole (Antizol)", "Naloxone (Narcan)", "Atropine"], "Cobalt binds cyanide.", 0),
        q("What test confirms carbon monoxide poisoning?", "CO-oximetry", ["Pulse oximetry", "Serum lactate", "Chest x-ray"], "It measures carboxyhemoglobin.", 0),
        q("What is the methanol triad?", "Vision changes, CNS depression and AGMA", ["Tinnitus, fever and alkalosis", "Hypocalcemia, crystals and AKI", "Cherry red skin, seizures and almond odor"], "Formic acid injures the eye and brain.", 0),
        q("Which toxic alcohol causes calcium oxalate crystals?", "Ethylene glycol", ["Methanol", "Isopropanol", "Ethanol"], "Its oxalic acid binds calcium.", 0),
        q("What is a normal osmolar gap?", "Under 10", ["Under 2", "20-30", "Over 50"], "Above 10 means unmeasured osmoles.", 1),
        q("A delta/delta under 1 means what?", "AGMA plus NAGMA", ["Pure AGMA", "AGMA plus metabolic alkalosis", "Respiratory acidosis"], "Bicarbonate fell more than the gap rose.", 2),
        q("Which non-gap acidosis drug is a bile acid resin?", "Cholestyramine (Questran)", ["Acetazolamide (Diamox)", "Metformin (Glucophage)", "Spironolactone (Aldactone)"], "It causes chloride absorption in the gut.", 3)
      ],
      apply: [
        q("A family is found confused in a cold house with a gas heater running; pulse ox reads 99%. What is it and what do you give?", "CO poisoning; 100% oxygen", ["Cyanide; hydroxocobalamin", "Methanol; fomepizole", "Hypothermia only; warm blankets"], "Pulse ox can't detect carboxyhemoglobin.", 0),
        q("A man who drank bootleg liquor the day before now says everything looks like a snowfield. What do you give?", "Fomepizole (Antizol)", ["Hydroxocobalamin", "Activated charcoal only", "Sodium bicarbonate only"], "Methanol causes snowfield vision.", 0),
        q("A woman took 50 aspirin 1 hour ago. Besides labs, what is the first treatment?", "Activated charcoal", ["Fomepizole", "Hyperbaric oxygen", "Hydroxocobalamin"], "Charcoal helps within 2 hours.", 0),
        q("A patient on a nitroprusside (Nipride) drip for days develops lactic acidosis and confusion. What is it?", "Cyanide toxicity", ["Methanol poisoning", "Salicylate toxicity", "CO poisoning"], "Nitroprusside releases cyanide.", 0),
        q("AG 30, HCO3 18. What is the delta/delta and what does it mean?", "3, AGMA plus metabolic alkalosis", ["1.5, pure AGMA", "0.5, AGMA plus NAGMA", "3, AGMA plus NAGMA"], "(30 − 12)/(24 − 18) = 3.", 2),
        q("Measured osm 330, Na 140, glucose 90, BUN 14, no ethanol. What is the osmolar gap?", "40", ["5", "10", "100"], "Calculated is 280 + 5 + 5 = 290.", 1)
      ]
    },
    /* ------------------------------------------------------------ 6 */
    {
      id: "06-non-gap-acidosis-rta",
      title: "6. Non-gap acidosis, RTA and the urine anion gap",
      description: "List the common causes of non-anion gap metabolic acidosis.",
      cards: [
        { title: "NAGMA causes: DURHAAM", highYield: true, html:
          "<p><b>D</b>iarrhea (and high-output ileostomy, pancreatic or biliary fistula), <b>U</b>reteral diversion (ureterosigmoidostomy), <b>R</b>TA, <b>H</b>yperalimentation (TPN), <b>A</b>cetazolamide, <b>A</b>ddison disease. Also early CKD, cholestyramine and <b>normal saline</b>.</p>" +
          "<p>Normal saline has <b>154 Cl</b>; to stay electroneutral HCO3 falls → hyperchloremic NAGMA; high Cl also causes renal vasoconstriction and AKI.</p>" },
        { title: "IV fluids", html:
          "<table><tr><th>Fluid</th><th>Na</th><th>Cl</th><th>Osm</th><th>Other</th></tr>" +
          "<tr><td>0.9% NS</td><td>154</td><td>154</td><td>308</td><td>pH 5.5</td></tr>" +
          "<tr><td>LR</td><td>130</td><td>109</td><td>275</td><td>K 4, Ca, lactate</td></tr>" +
          "<tr><td>Plasmalyte</td><td>140</td><td>98</td><td>294</td><td>K 5, Mg, acetate, gluconate</td></tr>" +
          "<tr><td>3% NS</td><td>513</td><td>513</td><td>1027</td><td>Hypertonic</td></tr>" +
          "<tr><td>0.45% NS</td><td>77</td><td>77</td><td>154</td><td>Hypotonic</td></tr></table>" },
        { title: "Renal tubular acidosis", highYield: true, html:
          "<table><tr><th>Type 1 (distal)</th><td>Can't excrete H; <b>urine pH &gt;5.5</b></td></tr>" +
          "<tr><th>Type 2 (proximal)</th><td>Can't reabsorb HCO3; HCO3 wasted in urine</td></tr>" +
          "<tr><th>Type 4</th><td>Hypoaldosteronism or resistance; <b>hyperkalemia</b></td></tr></table>" +
          "<p>All: hyperchloremic NAGMA with relatively preserved GFR. Order urine pH and urine AG.</p>" },
        { title: "Urine anion gap", highYield: true, html:
          "<p><b>(Urine Na + urine K) − urine Cl</b>. <b>Positive</b> = renal HCO3 loss (RTA). <b>Negative</b> = GI loss (diarrhea). Memory aid (standard teaching): \"neGUTive\".</p>" }
      ],
      test: [
        q("What does the U in DURHAAM stand for?", "Ureteral diversion", ["Uremia", "Urinary retention", "Urea"], "Ureterosigmoidostomy loses HCO3 to the colon.", 0),
        q("How much chloride is in lactated Ringer's?", "109", ["154", "98", "77"], "LR's chloride is 109.", 1),
        q("Which RTA type has urine pH above 5.5?", "Type 1", ["Type 2", "Type 4", "None"], "Distal RTA can't acidify urine.", 2),
        q("Which RTA type wastes bicarbonate in urine?", "Type 2", ["Type 1", "Type 4", "Type 3"], "The proximal tubule can't reabsorb HCO3.", 2),
        q("A negative urine anion gap points to what?", "GI bicarbonate loss", ["RTA", "Lactic acidosis", "Ketoacidosis"], "Kidneys excrete acid normally in diarrhea.", 3),
        q("What is the urine anion gap formula?", "(Urine Na + urine K) − urine Cl", ["Serum Na − serum Cl", "Urine Cl − urine K", "(Urine Na + Cl) − HCO3"], "Cations minus chloride in urine.", 3),
        q("Which electrolyte is high in a NAGMA?", "Chloride", ["Sodium", "Bicarbonate", "Lactate"], "Chloride replaces lost bicarbonate.", 0)
      ],
      apply: [
        q("A trauma patient got 10 L of normal saline and now has HCO3 16 with AG 10. What is the likely cause?", "Hyperchloremic acidosis from saline", ["Lactic acidosis", "DKA", "Renal failure gap acidosis"], "Saline's chloride drops bicarbonate.", 0),
        q("A patient with NAGMA has no diarrhea and urine AG +20. What is likely?", "Renal tubular acidosis", ["Laxative abuse", "Cholera", "Ileostomy losses"], "A positive urine gap points to the kidney.", 3),
        q("A diabetic with CKD has NAGMA and K 6.1. Which RTA fits?", "Type 4", ["Type 1", "Type 2", "None, it's DKA"], "Low aldosterone causes hyperkalemia.", 2),
        q("A patient on acetazolamide (Diamox) for altitude sickness has HCO3 18 and AG 10. Why?", "Carbonic anhydrase inhibition wastes bicarbonate", ["Hypoxia causes lactic acidosis", "Ketosis from fasting", "Salicylate toxicity"], "It causes a non-gap acidosis.", 0),
        q("Which fluid would you choose for big-volume resuscitation to limit hyperchloremic acidosis?", "Lactated Ringer's or Plasmalyte", ["0.9% saline only", "3% saline", "0.45% saline"], "Balanced fluids have less chloride.", 1)
      ]
    },
    /* ------------------------------------------------------------ 7 */
    {
      id: "07-metabolic-alkalosis",
      title: "7. Metabolic alkalosis: saline-responsive versus unresponsive",
      description: "Compare and contrast the etiologies and clinical picture of patients with saline responsive metabolic alkalosis to those with saline unresponsive metabolic alkalosis and detail the treatment strategies to be used in each.",
      cards: [
        { title: "Two kinds", highYield: true, html:
          "<table><tr><th></th><th>Saline-responsive (chloride depleted)</th><th>Saline-unresponsive</th></tr>" +
          "<tr><th>Causes</th><td><b>Vomiting/NG suction</b>, <b>loop and thiazide diuretics</b>, volume depletion (contraction alkalosis), post-hypercapnia, chronic diarrhea or laxatives, CF sweat</td><td><b>Severe hypokalemia</b> (K &lt;2), <b>exogenous alkali</b> (calcium carbonate/milk-alkali, bicarbonate tabs, citrate in massive transfusion, acetate in TPN), <b>mineralocorticoid excess</b></td></tr>" +
          "<tr><th>Looks</th><td><b>Dry</b> (dry mucosa, poor turgor, tachycardia, hypotension)</td><td>Often <b>volume expanded</b>, hypertensive with aldosterone excess</td></tr>" +
          "<tr><th>Urine Cl</th><td><b>&lt;10</b></td><td><b>&gt;30</b></td></tr>" +
          "<tr><th>Treat</th><td><b>0.9% saline</b> + replace K, Mg, phos; post-hypercapnic needs nothing</td><td>Treat the cause, replace K and Mg, <b>stop calcium</b>; if hypervolemic give <b>acetazolamide</b></td></tr></table>" },
        { title: "Why chloride matters", html:
          "<p>Kidneys excrete HCO3 by swapping it for chloride. With no chloride they can't dump HCO3, and volume loss (RAAS) makes them reabsorb NaHCO3 and excrete H. Saline restores both.</p>" },
        { title: "Mineralocorticoid excess and milk-alkali", highYield: true, html:
          "<p><b>Aldosterone</b>: Na reabsorbed, K and H excreted → <b>hypokalemia, alkalosis, volume expansion (HTN)</b>. Primary (adenoma, bilateral hyperplasia), secondary (renin tumor, <b>renal artery stenosis</b>, malignant HTN, CHF or cirrhosis on diuretics), Cushing, fludrocortisone, hydrocortisone, <b>black licorice</b>. Screen with aldosterone/renin ratio.</p>" +
          "<p><b>Milk-alkali triad</b>: hypercalcemia, metabolic alkalosis, AKI (calcium carbonate supplements or antacids).</p>" },
        { title: "Compensation and potassium pearls", html:
          "<p>Predicted pCO2 = <b>40 + 0.7 × (HCO3 − 24)</b> ± 2; compensation is limited because hypoventilation causes hypoxia.</p>" +
          "<ul><li>10 mEq K raises serum K about <b>0.1</b>.</li><li>Max IV K: <b>10 mEq/h peripheral, 20 mEq/h central</b>.</li><li>Stubborn hypokalemia → give <b>magnesium</b>. Careful in CKD.</li></ul>" }
      ],
      test: [
        q("Urine chloride under 10 means what?", "Saline-responsive alkalosis", ["Saline-unresponsive alkalosis", "RTA", "Respiratory alkalosis"], "Chloride is depleted.", 0),
        q("Which is a saline-unresponsive cause?", "Primary hyperaldosteronism", ["Vomiting", "Loop diuretics", "NG suction"], "Aldosterone excess doesn't fix with saline.", 0),
        q("What is the milk-alkali triad?", "Hypercalcemia, metabolic alkalosis, AKI", ["Hypocalcemia, acidosis, AKI", "Hyperkalemia, alkalosis, HTN", "Hypercalcemia, acidosis, stones"], "Calcium carbonate causes all three.", 2),
        q("What drug treats metabolic alkalosis in a volume-overloaded patient?", "Acetazolamide (Diamox)", ["Normal saline", "Sodium bicarbonate", "Calcium carbonate"], "It increases HCO3 excretion.", 0),
        q("What is the maximum peripheral IV potassium rate?", "10 mEq/h", ["20 mEq/h", "40 mEq/h", "2 mEq/h"], "Faster is unsafe peripherally.", 3),
        q("Which food causes pseudohyperaldosteronism?", "Black licorice", ["Grapefruit", "Aged cheese", "Spinach"], "Licorice mimics aldosterone.", 2),
        q("Why does massive transfusion cause alkalosis?", "Citrate becomes bicarbonate in the liver", ["Blood products are alkaline", "It causes vomiting", "It lowers chloride"], "Citrate is the anticoagulant in stored blood.", 0)
      ],
      apply: [
        q("A woman with gastroenteritis has vomited for 3 days, looks dry, and has HCO3 34, K 3.0. What do you give?", "Normal saline with potassium", ["Acetazolamide", "Furosemide", "Spironolactone"], "Saline-responsive alkalosis needs volume and chloride.", 0),
        q("A man with BP 178/104 has K 2.9 and HCO3 32 on no meds. What is the next test?", "Aldosterone to renin ratio", ["Urine drug screen", "Serum ketones", "Osmolar gap"], "HTN with hypokalemic alkalosis suggests aldosterone excess.", 2),
        q("An older woman takes many calcium carbonate (Tums) tablets daily. Ca 12.8, HCO3 33, creatinine up. What do you do first?", "Stop the calcium carbonate and give fluids", ["Add more calcium", "Give acetazolamide only", "Start a thiazide"], "Milk-alkali syndrome is treated by stopping calcium.", 2),
        q("A patient's K stays at 2.8 despite 80 mEq of potassium. What should you check?", "Magnesium", ["Sodium", "Glucose", "Albumin"], "Low Mg keeps potassium low.", 3),
        q("HCO3 38 with pCO2 50 in metabolic alkalosis. Is compensation appropriate?", "Yes", ["No, also respiratory acidosis", "No, also respiratory alkalosis", "There is no alkalosis"], "Predicted pCO2 is 49.8 ± 2.", 3),
        q("A CHF patient on high-dose furosemide (Lasix) has edema, crackles and HCO3 36. Which drug helps the alkalosis?", "Acetazolamide (Diamox)", ["Normal saline bolus", "Sodium bicarbonate", "Hydrochlorothiazide"], "Saline would worsen overload; acetazolamide dumps HCO3.", 0)
      ]
    },
    /* ------------------------------------------------------------ 8 */
    {
      id: "08-respiratory-disorders",
      title: "8. Respiratory acidosis and alkalosis",
      description: "Describe the common situations predisposing to and pathophysiology of development for respiratory acidosis and respiratory alkalosis.",
      cards: [
        { title: "Respiratory acidosis causes", highYield: true, html:
          "<table><tr><th>Drugs</th><td>Opioids, alcohol, benzodiazepines</td></tr>" +
          "<tr><th>Obstruction</th><td>COPD, asthma; upper airway (foreign body, tumor, angioedema, epiglottitis, Ludwig angina)</td></tr>" +
          "<tr><th>Neuro</th><td>Brainstem lesion, meningitis/encephalitis, cervical cord injury, Guillain-Barré, phrenic palsy, ALS, MS, myasthenia gravis</td></tr>" +
          "<tr><th>Lung/chest</th><td>Pneumonia, pneumothorax, edema, effusion, PE, ILD, kyphoscoliosis</td></tr>" +
          "<tr><th>Other</th><td>Obesity hypoventilation, sleep apnea, hypothyroidism, low K or phos, myopathy</td></tr></table>" +
          "<p>Treat the cause; consider <b>BiPAP</b>; repeat the gas.</p>" },
        { title: "Respiratory alkalosis causes", highYield: true, html:
          "<table><tr><th>Lung</th><td>Pneumonia, PE, CHF, asthma, ILD</td></tr>" +
          "<tr><th>Brain</th><td>Meningitis, TBI, tumor, stroke</td></tr>" +
          "<tr><th>Metabolic</th><td>Thyrotoxicosis, <b>pregnancy</b> (progesterone), <b>cirrhosis</b>, <b>sepsis</b></td></tr>" +
          "<tr><th>Toxins</th><td><b>Salicylates</b>, beta agonists, alcohol withdrawal</td></tr>" +
          "<tr><th>Other</th><td>Anxiety, pain, high altitude</td></tr></table>" +
          "<p><b>Always check oxygenation</b>: SpO2 &lt;90% → look for a lung cause; normal → pain, anxiety, toxins. Treat the cause.</p>" },
        { title: "Acute versus chronic", highYield: true, html:
          "<table><tr><th></th><th>Acute</th><th>Chronic (days)</th></tr>" +
          "<tr><th>Respiratory acidosis</th><td>HCO3 <b>+1</b> per 10 ↑ pCO2; pH clearly acidotic</td><td>HCO3 <b>+4</b> per 10; pH near normal</td></tr>" +
          "<tr><th>Respiratory alkalosis</th><td>HCO3 <b>−2</b> per 10 ↓ pCO2</td><td>HCO3 <b>−4</b> per 10</td></tr></table>" +
          "<p>All ± 2. Measured HCO3 higher than predicted = also metabolic alkalosis; lower = also metabolic acidosis.</p>" }
      ],
      test: [
        q("Which neuromuscular disease is a respiratory acidosis cause?", "Myasthenia gravis", ["Migraine", "Essential tremor", "Carpal tunnel"], "Weak respiratory muscles retain CO2.", 0),
        q("Which hormone explains respiratory alkalosis in pregnancy?", "Progesterone", ["Estrogen", "Oxytocin", "Prolactin"], "Progesterone stimulates breathing.", 1),
        q("What must always be checked in respiratory alkalosis?", "Oxygenation", ["Serum ketones", "Urine chloride", "Anion gap"], "Hypoxia points to a lung cause.", 1),
        q("In acute respiratory acidosis, HCO3 rises how much per 10 rise in pCO2?", "1", ["2", "4", "10"], "The kidneys haven't caught up.", 2),
        q("In chronic respiratory alkalosis, HCO3 falls how much per 10 fall in pCO2?", "4", ["1", "2", "0.7"], "Days of renal excretion.", 2),
        q("Which noninvasive support helps respiratory acidosis?", "BiPAP", ["Non-rebreather", "Nasal cannula 2 L", "Incentive spirometry alone"], "Bilevel pressure improves ventilation.", 0)
      ],
      apply: [
        q("A climber at 14,000 feet is short of breath with pH 7.50 and pCO2 30. What is driving it?", "Hypoxia stimulating breathing", ["Anxiety only", "Vomiting", "CO2 retention"], "Altitude hypoxia drives hyperventilation.", 1),
        q("A man with ALS has pH 7.32, pCO2 58, HCO3 31. What is it?", "Chronic respiratory acidosis, compensated", ["Acute respiratory acidosis", "Metabolic alkalosis", "Metabolic acidosis"], "pCO2 up 18 → HCO3 up about 7.", 2),
        q("A woman with sudden pleuritic chest pain has pH 7.49, pCO2 30, SpO2 85%. Which test next?", "CTA chest", ["Reassure and breathing bag", "Urine drug screen only", "Lumbar puncture"], "Hypoxic respiratory alkalosis suggests PE.", 1),
        q("An asthmatic in a severe attack has a pCO2 that rose from 32 to 48. What does it mean?", "She is tiring and heading toward respiratory failure", ["She is improving", "It's normal for asthma", "She has metabolic alkalosis"], "A normal or rising CO2 in an attack is ominous (standard teaching).", 0),
        q("pH 7.20, pCO2 80, HCO3 34 in a COPD patient with a new pneumonia. What is it?", "Acute-on-chronic respiratory acidosis", ["Pure chronic respiratory acidosis", "Metabolic alkalosis", "Respiratory alkalosis"], "HCO3 fits chronic retention but pH shows an acute rise.", 2)
      ]
    },
    /* ------------------------------------------------------------ 9 */
    {
      id: "09-working-through-a-gas",
      title: "9. Working through a gas, step by step",
      description: "If given a set of blood gas results and a clinical problem, be able to work through the acid-base disturbance.",
      cards: [
        { title: "The steps", highYield: true, html:
          "<ol><li><b>pH</b>: &lt;7.4 acidosis, &gt;7.4 alkalosis.</li>" +
          "<li><b>pCO2 and HCO3</b>: HCO3 same direction as pH = metabolic; pCO2 opposite = respiratory.</li>" +
          "<li><b>Compensation</b> (Winters, 0.7 rule, 1/4 and 2/4 rules) → look for a second disorder.</li>" +
          "<li>Metabolic acidosis → <b>anion gap</b> (correct for albumin).</li>" +
          "<li>AGMA → <b>delta/delta</b>; toxic alcohol concern → <b>osmolar gap</b>.</li>" +
          "<li>NAGMA without a clear history → <b>urine anion gap</b>.</li>" +
          "<li>Lactate, ketones, tox screen, CK, UA, LFTs. <b>Treat the cause.</b></li></ol>" },
        { title: "Worked example from the lecture", html:
          "<p>80-year-old man with diarrhea and fever: pH 7.29, pCO2 30, HCO3 14; Na 128, Cl 94.</p>" +
          "<ul><li>Acidosis, metabolic.</li><li>Winters 1.5 × 14 + 8 = 29 ≈ 30: appropriate.</li><li>AG 128 − 108 = 20: AGMA.</li><li>Delta/delta 8/10 = 0.8: plus a NAGMA.</li></ul>" +
          "<p>Final: AGMA with appropriate respiratory compensation plus NAGMA.</p>" }
      ],
      test: [
        q("What is the first step in reading any gas?", "Look at the pH", ["Calculate the anion gap", "Check albumin", "Look at sodium"], "pH decides acidosis or alkalosis.", 0),
        q("Which disorders need an anion gap?", "Metabolic acidosis only", ["All four", "Respiratory acidosis", "Metabolic alkalosis"], "The gap separates AGMA from NAGMA.", 0),
        q("When is the delta/delta used?", "After finding an AGMA", ["In every gas", "In respiratory alkalosis", "In NAGMA only"], "It looks for a second metabolic disorder.", 0),
        q("Which number is the normal pCO2 anchor?", "40", ["24", "7.4", "104"], "Compare pCO2 to 40.", 0)
      ],
      apply: [
        q("pH 7.38, pCO2 25, HCO3 14, Na 140, Cl 102. What is it?", "AGMA plus respiratory alkalosis", ["AGMA with appropriate compensation", "Normal gas", "NAGMA"], "AG is 24, and pCO2 25 is below the Winters prediction of 29 ± 2.", 0),
        q("pH 7.28, pCO2 24, HCO3 11, Na 135, Cl 112. What is it?", "NAGMA with appropriate compensation", ["AGMA", "Respiratory acidosis", "Metabolic alkalosis"], "AG is 12 and Winters predicts 24.5 ± 2.", 0),
        q("A vomiting alcoholic has pH 7.40, HCO3 24, Na 140, Cl 86. What is hidden?", "AGMA plus metabolic alkalosis", ["Nothing", "NAGMA only", "Respiratory acidosis"], "AG 30 with normal HCO3 means two offsetting disorders.", 0),
        q("pH 7.15, pCO2 50, HCO3 17. What is it?", "Combined metabolic and respiratory acidosis", ["Pure metabolic acidosis", "Pure respiratory acidosis", "Metabolic alkalosis"], "Low HCO3 and high CO2 both lower pH.", 0),
        q("pH 7.62, pCO2 30, HCO3 30. What is it?", "Combined metabolic and respiratory alkalosis", ["Pure metabolic alkalosis", "Pure respiratory alkalosis", "Metabolic acidosis"], "High HCO3 and low CO2 both raise pH.", 0)
      ]
    }
  ];
})();
