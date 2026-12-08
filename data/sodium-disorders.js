/* Sodium Disorders: "Disorders of Sodium and Fluid Balance" (Gulczinski, Tue 12/8). Learn/Test/Apply, one section per
   syllabus objective, from the deck (source-material/text/sodium-disorders.md, 145 slides). Anything not on the slides is
   marked "(standard teaching)". Numbers are tested only where the LOs ask: the correction rates and limits (LO 13, 15),
   the hyponatremia cutoffs and osmolality bands the work-up uses (LO 7), the 3% saline bolus (LO 11). No other doses, no
   statistics. Objective ids are progress keys: never rename. Only append questions. */
(function () {
  "use strict";
  function q(prompt, answer, wrong, why, card) {
    var o = { prompt: prompt, choices: [answer].concat(wrong), correct: 0, explanation: why };
    if (card != null) o.card = card;
    return o;
  }

  window.GU_OBJECTIVES = window.GU_OBJECTIVES || {};
  window.GU_OBJECTIVES["sodium-disorders"] = [
    /* ------------------------------------------------------------ 1 */
    {
      id: "01-describe-the-mechanisms-by-which-the",
      title: "1. How the body keeps volume and osmolality normal",
      description: "Describe the mechanisms by which the body maintains normal fluid, osmolality and volume homeostasis.",
      cards: [
        { title: "Three boxes of water (1 : 3 : 8)", highYield: true, html:
          "<p>Total body water is <b>50-60% of body weight</b>: <b>2/3 intracellular</b>, <b>1/3 extracellular</b>. Of the ECF, <b>75% is interstitial</b> and <b>25% is intravascular</b>. Picture three boxes sized <b>1 (vessels) : 3 (interstitium) : 8 (cells)</b>.</p>" +
          "<table><tr><th>Membrane</th><th>What crosses</th></tr>" +
          "<tr><td>Vessel wall (vascular ↔ interstitial)</td><td><b>Water and sodium</b> (not protein)</td></tr>" +
          "<tr><td>Cell membrane (ECF ↔ ICF)</td><td><b>Water only</b></td></tr></table>" +
          "<p>You can only add or remove fluid through box 1 (the blood). All compartments sit at the same osmolality, about <b>300 mOsm/L</b>. Fluid in excess of the normal volume in either compartment is in the <b>\"third space\"</b>.</p>" },
        { title: "The fluid balance rules", highYield: true, html:
          "<ul><li><b>Sodium stays in the extracellular space</b>; water moves freely between ICF and ECF.</li>" +
          "<li><b>Osmotic pressure</b> (chemical, pulls water in) <b>trumps hydrostatic pressure</b> (physical, pushes water out).</li>" +
          "<li><b>Protein</b> can't cross the vessel pores, so plasma oncotic pressure keeps water in the vessels.</li>" +
          "<li><b>The kidney sees any hypoperfusion as volume depletion</b> and retains sodium and water to fix it.</li></ul>" +
          "<p>Water vs salt water: 1200 mL of <b>free water</b> spreads through all three boxes (mostly into cells). <b>Isotonic</b> fluid (NS, LR) stays in the <b>ECF</b> (1 + 3 boxes), because the sodium can't enter cells.</p>" },
        { title: "Volume = RAAS; osmolality = ADH", highYield: true, html:
          "<table><tr><th></th><th>Volume (RAAS → aldosterone)</th><th>Osmolality (ADH)</th></tr>" +
          "<tr><td>Sensor</td><td><b>Baroreceptors</b>: atria, pulmonary vessels, carotid sinus, aortic arch, juxtaglomerular apparatus</td><td><b>Osmoreceptors</b> in the third ventricle (hypothalamus)</td></tr>" +
          "<tr><td>Made in</td><td>Adrenal gland (end product of RAAS)</td><td>Released from the <b>posterior pituitary</b></td></tr>" +
          "<tr><td>Acts at</td><td><b>Distal convoluted tubule</b></td><td><b>Collecting duct</b></td></tr>" +
          "<tr><td>Does</td><td>Reabsorbs <b>sodium</b>, water follows; loses K⁺ and H⁺</td><td>Retains <b>free water only</b>: urine more concentrated, plasma more dilute</td></tr></table>" +
          "<p>Both stimulate <b>thirst</b>. Low volume: fast hemodynamic response (tachycardia, vasoconstriction), then renal (RAAS over 12-24 h). <b>A 10% drop in ECF volume releases ADH regardless of osmolality</b>: volume wins in extreme situations. Once fixed, ADH and thirst are suppressed.</p>" },
        { title: "Osmolality, tonicity and ECV", highYield: true, html:
          "<p><b>Calculated serum osmolality = 2 × Na + BUN/2.8 + glucose/18.</b> Tonicity (effective osmolality) leaves out BUN, because urea crosses cell membranes freely (slide notes).</p>" +
          "<p>Sodium is the main extracellular cation, so <b>disorders of osmolality show up as abnormal sodium</b>. An <b>osmolar gap</b> (measured minus calculated) means an extra osmole: glucose, methanol, ethylene glycol.</p>" +
          "<p><b>Effective circulating volume (ECV)</b> = the fullness the baroreceptors sense in the arterial tree. Usually ECV tracks ECF, but in <b>HFrEF, cirrhosis and nephrotic syndrome</b> the ECF is high and the ECV is low, because fluid hides in the third space (effusions, ascites, edema/anasarca).</p>" }
      ],
      test: [
        q("About what fraction of total body water is intracellular?", "Two thirds", ["One third", "One quarter", "Three quarters"], "Cells hold most body water, so ICF is 2/3 and ECF 1/3.", 0),
        q("Of the extracellular fluid, how much is in the vascular space?", "About 25%", ["About 75%", "About 50%", "About 10%"], "Most ECF is interstitial, leaving a quarter inside the vessels.", 0),
        q("Which membrane lets only water cross?", "The cell membrane between ECF and ICF", ["The capillary wall", "The glomerular basement membrane", "The peritoneum"], "Sodium can't enter cells freely, so only water moves across the cell membrane.", 1),
        q("Where does a liter of 0.9% saline go once infused?", "It stays in the extracellular space", ["It spreads evenly into all compartments", "Mostly into the cells", "It stays only in the vessels"], "Its sodium can't enter cells, so the water stays with it in the ECF.", 1),
        q("Which pressure wins when osmotic and hydrostatic pressures oppose each other?", "Osmotic pressure", ["Hydrostatic pressure", "They cancel out", "Atmospheric pressure"], "The deck's rule: osmotic pressure trumps hydrostatic pressure.", 1),
        q("Which system mainly maintains volume homeostasis?", "The RAAS", ["ADH", "ANP alone", "Cortisol"], "Volume is defended by aldosterone retaining sodium, with water following.", 2),
        q("Which hormone mainly maintains osmolality?", "ADH", ["Aldosterone", "Renin", "Parathyroid hormone"], "ADH adjusts free water retention to keep osmolality in a narrow range.", 2),
        q("Where does ADH act?", "The collecting duct", ["The proximal tubule", "The loop of Henle", "The glomerulus"], "ADH inserts water channels in the collecting duct to retain free water.", 2),
        q("Where does aldosterone act and what does it reabsorb?", "Distal tubule; sodium (losing K⁺ and H⁺)", ["Collecting duct; free water only", "Proximal tubule; glucose", "Loop of Henle; calcium"], "Aldosterone trades potassium and hydrogen for sodium distally.", 2),
        q("Where are the osmoreceptors located?", "The third ventricle of the brain", ["The carotid sinus", "The juxtaglomerular apparatus", "The left atrium"], "Hypothalamic osmoreceptors sense blood osmolality and trigger ADH and thirst.", 2),
        q("What drop in ECF volume releases ADH even if osmolality is low?", "About 10%", ["About 1%", "About 50%", "Any drop at all"], "A big volume loss overrides osmolality because perfusion comes first.", 2),
        q("What is the calculated serum osmolality formula?", "2 × Na + BUN/2.8 + glucose/18", ["Na + K + BUN", "2 × Na + glucose/2.8", "Na + BUN/18 + glucose/2.8"], "Sodium and its anions dominate, with smaller terms for urea and glucose.", 3),
        q("Why is BUN left out of the tonicity formula?", "Urea crosses cell membranes freely", ["BUN is always normal", "BUN is too small to measure", "Urea is inside cells only"], "An osmole that crosses membranes can't pull water, so it doesn't count toward tonicity.", 3),
        q("In which disorders is the ECV much lower than the ECF?", "HFrEF, cirrhosis and nephrotic syndrome", ["Dehydration and diarrhea", "SIADH and polydipsia", "Hyperthyroidism and fever"], "These diseases hide fluid in the third space, so arteries feel empty despite extra total fluid.", 3)
      ],
      apply: [
        q("A student drinks 1200 mL of water during class. Where does most of it end up?", "Inside the cells", ["In the blood vessels", "In the interstitium only", "In the third space"], "Free water distributes by size of compartment, and the cells are the biggest box.", 1),
        q("A patient with cirrhosis has ascites and leg edema, yet his kidneys avidly retain sodium. Why?", "His low effective circulating volume makes the kidney sense hypovolemia", ["His total body water is low", "Aldosterone is suppressed", "His kidneys are overfilled"], "The kidney sees hypoperfusion as volume depletion even when total fluid is high.", 3),
        q("A patient's measured osmolality is far above the calculated value and glucose is normal. What does this suggest?", "An extra osmole such as methanol or ethylene glycol", ["Hyponatremia from SIADH", "Simple dehydration", "Lab error only"], "An osmolar gap estimates an unmeasured osmotically active toxin.", 3),
        q("After a hemorrhage, a patient's ADH rises even though serum osmolality is 278. Why?", "A volume loss of about 10% or more releases ADH regardless of osmolality", ["Osmoreceptors sense the low osmolality", "Aldosterone stimulates ADH directly", "The pituitary is damaged"], "In severe volume loss, defending perfusion overrides osmolality.", 2),
        q("A nephrotic patient has an albumin of 1.8 and anasarca. What moves the fluid out of his vessels?", "Loss of plasma oncotic pressure", ["High plasma sodium", "Low hydrostatic pressure", "Too much albumin in the interstitium"], "Protein lost in urine can't hold water in the vessels anymore.", 3)
      ]
    },
    /* ------------------------------------------------------------ 2 */
    {
      id: "02-describe-those-situations-in-which-hypovolemia",
      title: "2. When hypovolemia and hypervolemia happen",
      description: "Describe those situations in which hypovolemia and hypervolemia are likely to occur.",
      cards: [
        { title: "Hypovolemia: negative fluid balance", highYield: true, html:
          "<p><b>Hypovolemia</b> = a state of negative fluid balance causing cardiopulmonary and electrolyte changes and altered mental status. It happens when you <b>lose</b> fluid (renal, GI, skin, lungs), <b>don't take it in</b> (nausea, sore mouth, can't sense thirst, can't reach fluids), or <b>shift</b> it out of the vessels (ascites, effusions, capillary leak, bowel obstruction).</p>" },
        { title: "Hypervolemia: intake beats excretion", highYield: true, html:
          "<p><b>Hypervolemia</b> = net gain of sodium and/or water. A <b>healthy</b> person handles it with vasodilation and more urine. A <b>vulnerable</b> person first gets higher BP and ECV, then <b>third-spaces</b> fluid:</p>" +
          "<ul><li><b>HFrEF</b>, <b>nephrotic syndrome</b>, <b>cirrhosis</b> (lowest threshold: their ECV is already low)</li>" +
          "<li>Oliguria from <b>AKI or glomerulonephritis</b>, <b>later-stage CKD</b></li>" +
          "<li><b>Primary hyperaldosteronism</b> or <b>Cushing's syndrome</b></li></ul>" +
          "<p>Fluid leaves the vessels from <b>high capillary hydrostatic pressure</b> or <b>low oncotic pressure</b>.</p>" },
        { title: "Hypervolemic but intravascularly dry: the vicious cycle", highYield: true, html:
          "<ol><li>Weak heart (or failing liver, leaky glomerulus) → fluid hides in the third space.</li>" +
          "<li>The kidney sees a low ECV and turns on <b>RAAS</b> (and ADH).</li>" +
          "<li>More sodium and water retained → more third-spacing → the cycle repeats.</li></ol>" +
          "<p><b>Cardiorenal syndrome</b>: low cardiac output → low renal perfusion → water and Na⁺ retention → more congestion → worse heart. <b>Hepatorenal syndrome</b>: low albumin and portal hypertension → fluid into the third space → kidney sees low ECV → retains more. The kidney's response <b>worsens the primary disease</b>.</p>" }
      ],
      test: [
        q("What is hypovolemia?", "A negative fluid balance causing cardiopulmonary, electrolyte and mental status changes", ["Any low serum sodium", "Fluid in the third space only", "A high hematocrit"], "Losing more fluid than you take in drains the circulation.", 0),
        q("What is hypervolemia?", "A net gain of sodium and/or water when intake exceeds excretion", ["A high serum sodium", "Low albumin", "Any edema"], "More salt and water in than out expands the body's fluid.", 1),
        q("How does a healthy person handle a large fluid load?", "Vasodilation and more urine output", ["Third-spacing into the lungs", "Turning on RAAS", "Releasing more ADH"], "Healthy heart and kidneys simply excrete the extra.", 1),
        q("Which patients third-space fluid at the lowest threshold?", "Those with HFrEF, nephrotic syndrome or cirrhosis", ["Healthy athletes", "Patients with diabetes insipidus", "Patients on thiazides"], "Their effective circulating volume is already low.", 1),
        q("Which endocrine disorders cause hypervolemia?", "Primary hyperaldosteronism and Cushing's syndrome", ["Addison's disease and hypothyroidism", "Diabetes insipidus and SIADH", "Hyperparathyroidism and pheochromocytoma"], "Both drive sodium retention through mineralocorticoid action.", 1),
        q("What are the two forces that push fluid out of vessels in hypervolemia?", "High capillary hydrostatic pressure or low oncotic pressure", ["High oncotic and low hydrostatic pressure", "High sodium and low potassium", "High ADH and low renin"], "Fluid leaks when it is pushed out harder or held in less.", 1),
        q("What is cardiorenal syndrome?", "Low cardiac output makes the kidney retain fluid, which worsens the heart failure", ["Kidney stones causing chest pain", "Renal artery stenosis from atherosclerosis", "Heart failure from dialysis"], "The kidney's attempt to fix perfusion overloads a weak heart.", 2),
        q("Why does a cirrhotic patient third-space fluid?", "Low albumin lowers oncotic pressure and portal congestion raises hydrostatic pressure", ["Too much albumin pulls water out", "The heart pumps too hard", "The kidney loses salt"], "Both forces push fluid out of the vessels into ascites and edema.", 2)
      ],
      apply: [
        q("A 70-year-old with HFrEF gains 4 kg and has leg edema, yet his kidneys keep retaining salt. Which mechanism is driving it?", "Low effective circulating volume turning on RAAS", ["Low total body sodium", "Suppressed aldosterone", "Free water loss"], "His kidney senses a low ECV and retains salt, which feeds the cycle.", 2),
        q("A healthy 25-year-old is given 2 L of NS during a minor surgery. What will most likely happen?", "She vasodilates and urinates off the extra volume", ["She develops pulmonary edema", "She becomes hyponatremic", "She develops ascites"], "Normal heart and kidneys handle a volume load without harm.", 1),
        q("A patient with oliguric acute glomerulonephritis develops edema and hypertension. What kind of volume problem is this?", "Hypervolemia from reduced excretion", ["Hypovolemia from renal loss", "Third-spacing from low albumin only", "Diabetes insipidus"], "Oliguria means intake exceeds what the kidney can excrete.", 1),
        q("A patient with severe acute pancreatitis is edematous but tachycardic and hypotensive. What is happening to his fluid?", "Capillary leak shifting fluid out of the vessels", ["Free water loss in urine", "Hypervolemia with good ECV", "Sodium gain from IV fluids"], "Leaky capillaries move fluid into the third space and drain the circulation.", 0),
        q("A woman with liver cirrhosis has new ascites and a rising creatinine. What process best explains the kidney injury?", "Hepatorenal syndrome from low effective circulating volume", ["Postrenal obstruction", "Glomerulonephritis", "Volume overload of the kidney"], "Third-spaced fluid leaves the kidney underperfused even though she has extra fluid.", 2)
      ]
    },
    /* ------------------------------------------------------------ 3 */
    {
      id: "03-list-the-populations-most-vulnerable-to",
      title: "3. Who gets hypovolemic, and how it looks",
      description: "List the populations most vulnerable to hypovolemia and the signs and symptoms of hypovolemia on exam.",
      cards: [
        { title: "Who is vulnerable", highYield: true, html:
          "<p>Anyone can get hypovolemic, but especially:</p><ul><li><b>Infants</b> (and young children: GI illness is a big cause of pediatric admissions)</li><li><b>Very elderly</b> persons</li><li>People with <b>conditions that predispose to volume loss</b> (CF, DM, hyperthyroidism, CKD)</li></ul>" +
          "<p>History: intake (volume, type, frequency), urine output (last wet diaper, dark vs dilute), stool and emesis (frequency, blood, bilious), sick contacts/daycare, comorbidities, <b>how infant formula is mixed</b>, fever, appetite, weight now vs before, <b>travel</b> (traveler's diarrhea), <b>recent antibiotics</b> (C. diff).</p>" },
        { title: "Mild, moderate, severe", highYield: true, html:
          "<table><tr><th></th><th>Mild</th><th>Moderate</th><th>Severe</th></tr>" +
          "<tr><td>LOC</td><td>Alert</td><td>Lethargic</td><td>Obtunded</td></tr>" +
          "<tr><td>Cap refill</td><td>&lt; 2 s</td><td>2-4 s</td><td>&gt; 4 s, cool skin</td></tr>" +
          "<tr><td>Mucous membranes</td><td>Tacky</td><td>Dry</td><td>Parched, fissured</td></tr>" +
          "<tr><td>HR</td><td>Slightly up</td><td>Increased</td><td>Very increased</td></tr>" +
          "<tr><td>BP</td><td>Normal</td><td>Normal, <b>orthostatic</b></td><td><b>Low</b></td></tr>" +
          "<tr><td>Pulse</td><td>Normal</td><td>Thready</td><td>Barely palpable</td></tr>" +
          "<tr><td>Respirations</td><td>Normal</td><td>Increased</td><td>Hyperpnea</td></tr>" +
          "<tr><td>Skin turgor</td><td>Normal</td><td>Slow</td><td>Tenting</td></tr>" +
          "<tr><td>Urine output</td><td>Decreased</td><td>Oliguria</td><td>Anuria</td></tr></table>" },
        { title: "Infants: tears, eyes, fontanel; labs", highYield: true, html:
          "<table><tr><th></th><th>Mild</th><th>Moderate</th><th>Severe</th></tr>" +
          "<tr><td>Tears</td><td>Normal</td><td>Decreased</td><td>Absent</td></tr>" +
          "<tr><td>Eyes</td><td>Normal</td><td>Sunken</td><td>Very sunken</td></tr>" +
          "<tr><td>Fontanel</td><td>Normal</td><td>Depressed</td><td>Sunken</td></tr></table>" +
          "<p>Diagnosis is mainly <b>history and exam</b>. Labs: <b>hemoconcentration</b> (↑ H&amp;H, ↑ BUN), possible <b>AKI</b> (↑ Cr), possible <b>lactic acidosis</b>. Sodium may change depending on whether salt-rich fluid was lost or water intake fell.</p>" }
      ],
      test: [
        q("Which populations are most vulnerable to hypovolemia?", "Infants, the very elderly and people with conditions that cause volume loss", ["Young athletes and pregnant women", "Teenagers and middle-aged men", "People on beta-blockers only"], "Infants and elders can't easily get fluid or sense thirst, and some diseases drain volume.", 0),
        q("What is the level of consciousness in moderate hypovolemia?", "Lethargic", ["Alert", "Obtunded", "Agitated and combative"], "LOC goes alert, then lethargic, then obtunded as volume falls.", 1),
        q("What capillary refill fits severe hypovolemia?", "More than 4 seconds with cool skin", ["Less than 2 seconds", "2-4 seconds", "Instant"], "Shutting down skin perfusion slows refill and cools the skin.", 1),
        q("What blood pressure finding marks moderate hypovolemia?", "Normal BP but orthostatic", ["Low BP lying flat", "High BP", "Wide pulse pressure"], "Compensation holds BP lying down until standing unmasks the deficit.", 1),
        q("What does skin turgor look like in severe hypovolemia?", "Tenting", ["Normal", "Slow", "Pitting"], "Skin that stays tented shows severe interstitial fluid loss.", 1),
        q("What urine output fits severe hypovolemia?", "Anuria", ["Decreased", "Oliguria", "Polyuria"], "With no perfusion pressure the kidneys stop making urine.", 1),
        q("What fontanel finding fits severe dehydration in an infant?", "Sunken", ["Normal", "Bulging", "Pulsating"], "Low volume makes the fontanel sink below the skull line.", 2),
        q("What tear finding fits moderate dehydration in an infant?", "Decreased tears", ["Normal tears", "Absent tears", "Excess tears"], "Tears fall in moderate and disappear in severe dehydration.", 2),
        q("Which labs show hemoconcentration?", "High hemoglobin/hematocrit and BUN", ["Low hemoglobin and low BUN", "High albumin only", "Low creatinine"], "Losing water concentrates blood cells and urea.", 2),
        q("Which history question finds a dehydrated infant's hidden cause?", "How the formula is mixed", ["Immunization dates", "Birth weight only", "Parents' blood types"], "Wrong water-to-powder ratios cause fluid and sodium problems in infants.", 0)
      ],
      apply: [
        q("A 9-month-old has had diarrhea for 2 days. He is lethargic, has dry mucous membranes, sunken eyes, decreased tears and cap refill of 3 seconds. How severe is his dehydration?", "Moderate", ["Mild", "Severe", "None"], "Lethargy, dry membranes, sunken eyes and 2-4 s refill are the moderate column.", 1),
        q("An 85-year-old is obtunded with BP 78/40, barely palpable pulse, tenting skin and no urine. How severe is her hypovolemia?", "Severe", ["Mild", "Moderate", "Not hypovolemic"], "Obtundation, hypotension and anuria are the severe column.", 1),
        q("A man with 3 days of vomiting has BUN 48, Cr 1.9 and a high hematocrit. What do the labs show?", "Hemoconcentration with prerenal AKI", ["Hemodilution", "SIADH", "Intrinsic renal disease"], "Losing water concentrates blood and the low perfusion raises creatinine.", 2),
        q("A child with watery diarrhea after a recent course of amoxicillin is dehydrated. Which history clue matters most?", "Recent antibiotic use pointing to C. diff", ["Daycare immunizations", "Birth order", "Sleep habits"], "Antibiotics raise the risk of C. diff colitis as the cause of the losses.", 0),
        q("A previously alert 6-month-old now has no tears, very sunken eyes and a sunken fontanel. What is the next priority?", "Treat as severe dehydration", ["Reassure and observe", "Check thyroid function", "Start a fluid restriction"], "Absent tears and a sunken fontanel mean severe dehydration.", 2)
      ]
    },
    /* ------------------------------------------------------------ 4 */
    {
      id: "04-recall-the-etiologies-of-hypovolemia-and",
      title: "4. Causes of hypovolemia by mechanism",
      description: "Recall the etiologies of hypovolemia and classify them by pathophysiologic mechanism.",
      cards: [
        { title: "Four mechanisms", highYield: true, html:
          "<table><tr><th>Mechanism</th><th>Examples</th></tr>" +
          "<tr><td><b>1. Renal loss</b></td><td><b>Osmotic diuresis</b> (uncontrolled DM, nephrotic syndrome), <b>aggressive diuretics</b>, <b>tubulointerstitial disease</b> (ATN, VUR, obstructive uropathy, analgesic-induced), <b>adrenal insufficiency</b>, <b>nephrogenic DI</b></td></tr>" +
          "<tr><td><b>2. Extra-renal loss</b></td><td><b>Insensible losses</b>: rapid breathing, sweating, fever, heat. <b>GI losses</b>: vomiting, diarrhea, ileostomy</td></tr>" +
          "<tr><td><b>3. Decreased intake</b></td><td>Nausea, stomatitis/esophagitis/odynophagia, <b>can't sense thirst</b>, <b>can't access fluids</b></td></tr>" +
          "<tr><td><b>4. Fluid shift</b></td><td>Ascites, pleural/pericardial effusions, <b>capillary leak</b> (burns, sepsis, tissue ischemia, acute pancreatitis), <b>GI obstruction</b> (SBO, LBO, pyloric)</td></tr></table>" },
        { title: "Telling them apart", html:
          "<ul><li><b>Renal</b>: urine keeps flowing despite dehydration (glucose, diuretic, salt-wasting kidney or no aldosterone).</li>" +
          "<li><b>Extra-renal</b>: the kidney is doing its job, urine is scant and concentrated.</li>" +
          "<li><b>Intake</b>: think of the elder who lives alone, the bedbound or demented patient, the person with painful swallowing.</li>" +
          "<li><b>Shift</b>: the fluid is still in the body but not in the vessels; the patient may look swollen yet be intravascularly dry.</li></ul>" }
      ],
      test: [
        q("Uncontrolled diabetes causes hypovolemia by which mechanism?", "Renal loss from osmotic diuresis", ["Extra-renal loss", "Decreased intake", "Fluid shift"], "Glucose in the urine drags water out with it.", 0),
        q("Nephrogenic diabetes insipidus causes hypovolemia by which mechanism?", "Renal loss of water", ["GI loss", "Fluid shift", "Decreased intake"], "The kidney can't respond to ADH, so it pours out dilute urine.", 0),
        q("Adrenal insufficiency causes hypovolemia by which mechanism?", "Renal loss", ["Insensible loss", "Capillary leak", "GI obstruction"], "Without aldosterone the kidney can't hold onto sodium and water.", 0),
        q("Fever, tachypnea and sweating cause which kind of loss?", "Increased insensible losses", ["Renal loss", "Fluid shift", "Osmotic diuresis"], "Water evaporates from skin and lungs without being measured.", 0),
        q("An ileostomy causes hypovolemia by which mechanism?", "Extra-renal (GI) loss", ["Renal loss", "Decreased intake", "Third-spacing"], "High stoma output drains fluid from the gut.", 0),
        q("Burns, sepsis and acute pancreatitis cause hypovolemia by which mechanism?", "Fluid shift from capillary leak", ["Renal loss", "Decreased intake", "Osmotic diuresis"], "Leaky capillaries move plasma out of the vessels.", 0),
        q("A small bowel obstruction causes hypovolemia by which mechanism?", "Fluid shift into the bowel", ["Renal loss", "Insensible loss", "Decreased thirst"], "Fluid pools in the obstructed gut lumen, outside the circulation.", 0),
        q("Odynophagia causes hypovolemia by which mechanism?", "Decreased fluid intake", ["Renal loss", "Fluid shift", "GI loss"], "Painful swallowing keeps the patient from drinking.", 0),
        q("Which is a tubulointerstitial cause of renal fluid loss?", "Obstructive uropathy or ATN", ["Nephrotic syndrome", "Sepsis", "Pancreatitis"], "Damaged tubules can't concentrate urine.", 0)
      ],
      apply: [
        q("A 90-year-old with dementia living alone is found dehydrated in summer. Which mechanism is most likely?", "Decreased intake: can't sense thirst or reach fluids", ["Renal salt wasting", "Capillary leak", "Osmotic diuresis"], "Elders often lose thirst and access to fluids.", 0),
        q("A patient with glucose 650 has polyuria and dry mucous membranes. Why is he hypovolemic?", "Osmotic diuresis from glucosuria", ["Too little ADH", "GI losses", "Third-spacing"], "Glucose spills into urine and pulls water with it.", 0),
        q("A burn patient is edematous but hypotensive on day 1. Which mechanism explains the hypovolemia?", "Capillary leak shifting fluid out of the vessels", ["Decreased intake", "Renal loss", "Insensible losses only"], "Burns make capillaries leaky so plasma moves into the tissues.", 0),
        q("A man on high-dose furosemide becomes orthostatic with a rising BUN. What is the mechanism?", "Renal loss from aggressive diuretic use", ["GI loss", "Fluid shift", "Decreased intake"], "The diuretic forces the kidney to excrete salt and water.", 0),
        q("A woman with a pyloric obstruction is vomiting and has a distended stomach. Which two mechanisms are draining her volume?", "GI loss and fluid shift into the obstructed gut", ["Renal loss and osmotic diuresis", "Insensible loss and capillary leak", "Decreased thirst and DI"], "She vomits fluid out and pools more behind the obstruction.", 0)
      ]
    },
    /* ------------------------------------------------------------ 5 */
    {
      id: "05-describe-the-treatment-of-hypovolemia",
      title: "5. Treating hypovolemia (and hypervolemia)",
      description: "Describe the treatment of hypovolemia.",
      cards: [
        { title: "Replace fluid: oral first", highYield: true, html:
          "<p><b>Fluid replacement is the mainstay.</b> Use <b>oral rehydration solutions</b>: <b>Pedialyte, Infalyte, Rehydralyte</b>. <b>Not</b> ginger ale, apple juice or chicken broth (too much carbohydrate, too little sodium). In the hospital, use <b>isotonic IV fluid</b>.</p>" },
        { title: "IV fluids: where they go", highYield: true, html:
          "<table><tr><th>Fluid</th><th>Contents</th><th>Stays intravascular</th></tr>" +
          "<tr><td><b>0.9% NS</b></td><td>Na 154, Cl 154; osm 310</td><td>25%</td></tr>" +
          "<tr><td><b>Lactated Ringer's</b></td><td>Na 130, Cl 109, K 4; osm 275</td><td>25%</td></tr>" +
          "<tr><td><b>D5W</b></td><td>Just enough dextrose to prevent RBC lysis; dextrose is metabolized at once (= free water)</td><td>8.3%</td></tr>" +
          "<tr><td>D5 ½NS, D5 NS</td><td>Dextrose plus half or full saline</td><td></td></tr></table>" +
          "<p>NS and LR stay <b>100% in the ECF</b> (25% in vessels, 75% interstitial). D5W acts like free water and spreads everywhere. (The deck calls LR a colloid; it is a crystalloid, standard teaching.)</p>" },
        { title: "Choosing the fluid", highYield: true, html:
          "<ul><li><b>Hypotensive</b> → <b>0.9% NS or LR</b>: they stay in the extracellular space and restore perfusion.</li>" +
          "<li><b>Normal sodium and normo- or hypertensive</b> → they are perfusing the kidney; don't add to the extracellular load → give a <b>hypotonic</b> fluid to rehydrate.</li></ul>" +
          "<p><b>Hypervolemia</b> (for contrast): <b>sodium restriction 2 g/day</b>, <b>diuretics</b> (all block sodium reabsorption; water follows), <b>volume restriction 1200-1800 mL/day</b> from all sources. Diuretic sites: acetazolamide PCT, loops thick ascending limb (most potent), thiazides DCT (most used), spironolactone/amiloride/triamterene collecting duct (K-sparing).</p>" }
      ],
      test: [
        q("What is the mainstay of hypovolemia treatment?", "Fluid replacement", ["Diuretics", "Fluid restriction", "Salt tablets"], "Hypovolemia is a fluid deficit, so you give fluid back.", 0),
        q("Which oral fluid is appropriate for rehydration?", "Pedialyte (an oral rehydration solution)", ["Apple juice", "Ginger ale", "Chicken broth"], "ORS balances sodium and glucose for absorption.", 0),
        q("Why are clear liquids like apple juice and ginger ale poor rehydration fluids?", "Too much carbohydrate and too little sodium", ["Too much sodium", "Too much potassium", "They are hypertonic in sodium"], "Sugar-heavy, salt-poor drinks don't restore volume and can worsen diarrhea.", 0),
        q("What sodium content does 0.9% NS have?", "154 mEq/L", ["130 mEq/L", "77 mEq/L", "513 mEq/L"], "Normal saline is 154 of both sodium and chloride.", 1),
        q("What share of an NS bolus stays in the vessels?", "About 25%", ["100%", "8%", "50%"], "Isotonic fluid spreads through the ECF, which is 1/4 intravascular.", 1),
        q("Which IV fluid contains potassium?", "Lactated Ringer's", ["0.9% NS", "D5W", "3% saline"], "LR has 4 mEq/L of potassium.", 1),
        q("Why does so little D5W stay in the vessels?", "The dextrose is metabolized and it acts as free water", ["It is hypertonic", "It contains protein", "It is excreted immediately"], "Free water spreads into every compartment, mostly into cells.", 1),
        q("Which fluid do you give a hypotensive hypovolemic patient?", "0.9% NS or LR", ["D5W", "Half normal saline", "Free water by mouth"], "Isotonic fluid stays in the ECF and restores perfusion.", 2),
        q("What are the hypervolemia treatment mainstays?", "Sodium restriction, diuretics and volume restriction", ["IV saline and salt tablets", "Free water and vaptans", "Fludrocortisone and fluids"], "Removing salt and water is the opposite of treating hypovolemia.", 2),
        q("Which diuretics are the most potent?", "Loop diuretics", ["Thiazides", "Acetazolamide", "Amiloride"], "They block Na-K-2Cl in the thick ascending limb, where much sodium is reabsorbed.", 2)
      ],
      apply: [
        q("A 4-year-old with gastroenteritis is mildly dehydrated and tolerating sips. What do you recommend?", "Oral rehydration solution such as Pedialyte", ["IV normal saline bolus", "Apple juice and crackers", "Nothing by mouth for 24 hours"], "Mild dehydration is treated by mouth with a proper ORS.", 0),
        q("A woman with severe diarrhea has BP 82/50 and HR 124. Which fluid do you start?", "0.9% NS or LR bolus", ["D5W", "Half normal saline", "3% saline"], "Hypotension needs isotonic fluid that stays extracellular.", 2),
        q("An elderly man is dry after a week of poor intake; his sodium is 140 and BP 150/88. Which fluid is best?", "A hypotonic fluid", ["NS bolus", "3% saline", "No fluid"], "He is perfusing his kidneys, so give water without more extracellular salt.", 2),
        q("A patient with HFrEF is volume overloaded. Which plan fits?", "2 g sodium diet, diuretic, fluid limit of 1200-1800 mL/day", ["IV NS and salt tabs", "D5W infusion", "Unrestricted fluids"], "Hypervolemia is treated by removing and limiting salt and water.", 2),
        q("A hospitalized patient needs fluid for dehydration. Why choose LR over D5W to fill the vessels?", "LR stays in the ECF while D5W spreads into cells", ["D5W contains sodium", "LR is hypotonic", "D5W raises sodium"], "Only isotonic salt fluid stays outside the cells.", 1)
      ]
    },
    /* ------------------------------------------------------------ 6 */
    {
      id: "06-detail-the-general-signs-and-symptoms",
      title: "6. Hyponatremia symptoms and why they happen",
      description: "Detail the general signs and symptoms of hyponatremia and discuss the pathophysiology by which they occur.",
      cards: [
        { title: "Low Na = water into brain cells", highYield: true, html:
          "<p><b>Hyponatremia</b> = serum Na <b>&lt; 135</b>. It says nothing about total body sodium (low, normal or high), osmolality, or volume status.</p>" +
          "<p>Whatever the cause, the <b>symptoms are neurologic</b>: neurons are the cells most sensitive to volume and osmolarity changes. As serum sodium falls, <b>water moves into cells</b> → <b>cerebral edema</b>.</p>" },
        { title: "Acute: symptoms track the level", highYield: true, html:
          "<table><tr><th>Na (acute)</th><th>Symptoms</th></tr>" +
          "<tr><td>125-130</td><td>Nausea, malaise</td></tr>" +
          "<tr><td>115-125</td><td>Headache, lethargy → confusion</td></tr>" +
          "<tr><td>&lt; 115</td><td>Worsening LOC → obtundation, <b>seizures</b>, <b>respiratory arrest</b></td></tr></table>" +
          "<p>The other factor besides severity: <b>how fast</b> it fell. <b>Herniation</b> is the most dreaded complication, almost only in: <b>women and children with acute post-op hyponatremia</b>; <b>hyperacute</b> water intake (psychosis, marathon running, ecstasy); patients with <b>intracranial pathology</b> (brain tumor).</p>" },
        { title: "Chronic: the brain adapts", highYield: true, html:
          "<ol><li>Cell swelling pushes extracellular fluid out of the brain into the <b>CSF</b>.</li>" +
          "<li>Neurons <b>extrude osmolytes</b> (amino acids, carbohydrates) to shrink back. This starts on the <b>first day</b>.</li>" +
          "<li>If sodium is corrected later, reuptake of osmolytes <b>takes time</b> (why fast correction is dangerous).</li></ol>" +
          "<p>Chronic hyponatremia is often \"<b>asymptomatic</b>\" even at 115-120, or vague: <b>gait disturbance, forgetfulness, dizziness, weakness, malaise, cramps</b>. Correcting it still improves mental function.</p>" }
      ],
      test: [
        q("What serum sodium defines hyponatremia?", "Less than 135 mEq/L", ["Less than 145", "Less than 130", "Less than 120"], "The normal range is 135-145.", 0),
        q("Why are hyponatremia symptoms neurologic?", "Neurons are the most sensitive cells to changes in volume and osmolarity", ["Sodium is only found in the brain", "Low sodium damages the spinal cord directly", "The kidneys make neurotoxins"], "Water moving into brain cells causes cerebral edema.", 0),
        q("Which way does water move as serum sodium drops?", "Into the cells", ["Out of the cells", "Into the vessels only", "It doesn't move"], "Cells are now relatively hypertonic, so water flows in.", 0),
        q("What symptoms fit an acute sodium of 125-130?", "Nausea and malaise", ["Seizures", "Coma", "Respiratory arrest"], "Mild acute drops cause vague GI symptoms.", 1),
        q("At what acute sodium do seizures and respiratory arrest become likely?", "Below 115", ["Below 135", "125-130", "Above 145"], "The lowest band brings obtundation and seizures.", 1),
        q("Besides severity, what most influences hyponatremia symptoms?", "How fast the sodium fell", ["The patient's height", "Potassium level", "Blood type"], "The brain needs time to adapt, so speed matters.", 1),
        q("Who is at highest risk of herniation from hyponatremia?", "Women and children with acute post-op hyponatremia", ["Elderly men with chronic hyponatremia", "Patients with beer potomania", "Patients with mild chronic SIADH"], "Acute drops in these groups give the brain no time to adapt.", 1),
        q("How does the brain adapt to chronic hyponatremia?", "Neurons extrude osmolytes to reduce their volume", ["Neurons take up more sodium", "The skull expands", "CSF production increases"], "Losing osmolytes lets water leave the cells.", 2),
        q("Which symptoms fit chronic hyponatremia?", "Gait disturbance, forgetfulness and muscle cramps", ["Seizures at 130", "Sudden coma", "Hyperthermia"], "Chronic hyponatremia gives vague, easily missed symptoms.", 2)
      ],
      apply: [
        q("A marathon runner who drank water at every station is confused and vomiting; Na 121. Why is she at high risk of herniation?", "Her hyponatremia is hyperacute, so her brain had no time to adapt", ["She has chronic hyponatremia", "She lost too much sodium in urine", "Her osmolytes are high"], "Rapid water loading swells brain cells before they can adapt.", 1),
        q("An 80-year-old with sodium 119 is walking around with only mild unsteadiness. Why is she so well?", "Her hyponatremia is chronic and her brain has adapted", ["Her lab is wrong", "Elderly brains don't swell", "Her sodium is actually normal for age"], "Slow drops let neurons extrude osmolytes and stay near normal size.", 2),
        q("A woman with a brain tumor develops a sodium of 126 after surgery. Why is she worrying?", "Intracranial pathology raises the risk of herniation", ["Tumors raise sodium", "126 is normal post-op", "Tumors protect from edema"], "A brain with less room tolerates swelling poorly.", 1),
        q("A man with sodium 118 has seizures. What is happening in his brain?", "Cerebral edema from water moving into neurons", ["Demyelination", "Brain shrinkage", "Hemorrhage from high pressure"], "Low serum sodium swells neurons and causes seizures.", 0),
        q("A patient's chronic sodium of 124 is corrected and her family says she is 'sharper'. Why?", "Correcting even 'asymptomatic' hyponatremia improves mental function", ["Placebo effect only", "Her potassium also rose", "Her osmolytes increased"], "Chronic hyponatremia quietly dulls thinking.", 2)
      ]
    },
    /* ------------------------------------------------------------ 7 */
    {
      id: "07-review-the-diagnostic-work-up-of",
      title: "7. Work-up: tonicity first",
      description: "Review the diagnostic work-up of hyponatremia and describe the sodium level, total body sodium, and effective circulating volume of isotonic, hypotonic, and hypertonic hyponatremia.",
      cards: [
        { title: "Order these four", highYield: true, html:
          "<table><tr><th>Lab</th><th>Normal</th><th>Tells you</th></tr>" +
          "<tr><td>Serum sodium</td><td>135-145</td><td>Makes the diagnosis</td></tr>" +
          "<tr><td>Serum osmolality</td><td>280-295</td><td>Narrows the differential (tonicity)</td></tr>" +
          "<tr><td>Urine sodium</td><td>about 20</td><td>Is the kidney holding or losing salt?</td></tr>" +
          "<tr><td>Urine osmolality</td><td>50-1200</td><td>Is the urine dilute or concentrated?</td></tr></table>" +
          "<p>History: weight now vs baseline, fluid intake, urine output, thirst. <b>Most hyponatremia is a water problem, not a sodium problem.</b> What should a hyponatremic body do? Make <b>maximally dilute urine</b> with little sodium.</p>" },
        { title: "Three steps", highYield: true, html:
          "<ol><li><b>Serum Na</b> &lt; 135 → hyponatremia.</li>" +
          "<li><b>Serum osm</b>: <b>&gt; 295 hypertonic</b> (glucose, mannitol, sorbitol, glycerol, maltose, radiocontrast) · <b>280-295 isotonic</b> (irrigation fluids; the chart also lists hyperproteinemia and hyperlipidemia) · <b>&lt; 280 hypotonic</b>.</li>" +
          "<li>Hypotonic only: <b>assess volume status</b> → hypovolemic, euvolemic or hypervolemic (exam: orthostatics, mucous membranes, JVD, edema, lungs).</li></ol>" },
        { title: "Na, total body Na and ECV by type", highYield: true, html:
          "<table><tr><th>Type</th><th>Serum osm</th><th>Total body Na</th><th>ECF / ECV</th></tr>" +
          "<tr><td>Hypertonic</td><td>&gt; 295</td><td>Normal (water pulled out of cells dilutes it)</td><td>Normal</td></tr>" +
          "<tr><td>Isotonic</td><td>280-295</td><td>Normal (diluted by absorbed sodium-free fluid)</td><td>Normal</td></tr>" +
          "<tr><td>Hypotonic hypovolemic</td><td>&lt; 280</td><td><b>Low</b></td><td>Low ECF, low ECV</td></tr>" +
          "<tr><td>Hypotonic euvolemic</td><td>&lt; 280</td><td>Normal (extra water)</td><td>Normal</td></tr>" +
          "<tr><td>Hypotonic hypervolemic</td><td>&lt; 280</td><td><b>High</b></td><td><b>High ECF, low ECV</b></td></tr></table>" +
          "<p class=\"muted\">Total body sodium for the hypertonic, isotonic and euvolemic rows follows from the deck's mechanisms (standard teaching).</p>" }
      ],
      test: [
        q("Which four labs should you get in every hyponatremic patient?", "Serum Na, serum osm, urine Na, urine osm", ["CBC, BMP, TSH, cortisol", "ABG, lactate, BUN, Cr", "Serum K, Mg, phos, Ca"], "Serum tests sort tonicity; urine tests show what the kidney is doing.", 0),
        q("What is the normal serum osmolality?", "280-295", ["135-145", "50-1200", "300-350"], "The deck uses 280-295 as normal.", 0),
        q("What is the second step after confirming hyponatremia?", "Determine the serum osmolality", ["Assess volume status", "Give 3% saline", "Check urine potassium"], "Tonicity splits hyponatremia into hypertonic, isotonic and hypotonic.", 1),
        q("When do you need to assess volume status?", "Only in hypotonic hyponatremia", ["In every hyponatremia", "Only in hypertonic hyponatremia", "Never"], "Volume status is the third step that sorts the hypotonic causes.", 1),
        q("What serum osmolality defines hypertonic hyponatremia?", "More than 295", ["Less than 280", "280-295", "More than 320 only"], "An extra osmole raises osmolality while diluting sodium.", 1),
        q("What serum osmolality defines hypotonic hyponatremia?", "Less than 280", ["280-295", "More than 295", "More than 280"], "True water excess lowers osmolality along with sodium.", 1),
        q("Most hyponatremia is due to an imbalance of what?", "Water", ["Sodium", "Potassium", "Protein"], "Retained water, not lost salt, causes most hyponatremia.", 0),
        q("What is total body sodium in hypervolemic hypotonic hyponatremia?", "High", ["Low", "Normal", "Zero"], "These patients retain both salt and even more water.", 2),
        q("What is the ECV in hypervolemic hyponatremia?", "Low, despite a high ECF", ["High", "Normal", "Unmeasurable"], "Fluid is third-spaced, so the arteries feel underfilled.", 2),
        q("What is total body sodium in hypovolemic hypotonic hyponatremia?", "Low", ["High", "Normal", "Variable with glucose"], "These patients have lost salt along with volume.", 2),
        q("What should a normal kidney do in hyponatremia?", "Make maximally dilute urine with little sodium", ["Make concentrated urine", "Retain all free water", "Waste sodium"], "Excreting free water raises the serum sodium.", 0)
      ],
      apply: [
        q("A patient has Na 128 and serum osm 310. Which category is this?", "Hypertonic hyponatremia", ["Isotonic hyponatremia", "Hypotonic hypovolemic", "Hypotonic euvolemic"], "Osmolality over 295 with low sodium means an extra osmole.", 1),
        q("A patient has Na 126 and serum osm 288. Which category is this?", "Isotonic hyponatremia", ["Hypertonic hyponatremia", "Hypotonic hyponatremia", "Normal"], "Osmolality 280-295 with low sodium is isotonic.", 1),
        q("A patient has Na 124 and serum osm 262. What do you do next?", "Assess his volume status", ["Diagnose SIADH", "Give 3% saline", "Correct for glucose"], "Hypotonic hyponatremia needs the volume exam to find the cause.", 1),
        q("A man with Na 125 and serum osm 265 has JVD, crackles and edema. What are his total body sodium and ECV?", "High total body sodium, low ECV", ["Low total body sodium, high ECV", "Normal sodium, normal ECV", "Low sodium, low ECV"], "Hypervolemic hyponatremia hides retained salt water in the third space.", 2),
        q("A woman with Na 127 and serum osm 268 is orthostatic with dry mucous membranes. What is her total body sodium?", "Low", ["High", "Normal", "It can't be estimated"], "Hypovolemic hyponatremia means she lost salt and water.", 2)
      ]
    },
    /* ------------------------------------------------------------ 8 */
    {
      id: "08-discuss-the-work-up-and-lab",
      title: "8. Euvolemic hyponatremia: reading the urine",
      description: "Discuss the work-up and lab findings in euvolemic hypotonic hyponatremia.",
      cards: [
        { title: "Euvolemic hypotonic: the numbers", highYield: true, html:
          "<p>Na <b>&lt; 135</b>, serum osm <b>&lt; 280</b>, <b>normal ECF</b>: volume full but not overloaded (no wet lungs, no JVD). One patient can have several causes.</p>" +
          "<p><b>Urine sodium and urine osmolality</b> separate the causes:</p>" +
          "<table><tr><th></th><th>Urine Na</th><th>Urine osm</th><th>Meaning</th></tr>" +
          "<tr><td><b>SIADH</b></td><td><b>High</b> (normal to elevated)</td><td><b>High</b> (inappropriately concentrated)</td><td>ADH retaining water it shouldn't</td></tr>" +
          "<tr><td><b>Psychogenic polydipsia / beer potomania / tea and toast</b></td><td><b>Low</b></td><td><b>Low</b> (maximally dilute)</td><td>Kidney working; too much water in or too little solute</td></tr></table>" +
          "<p class=\"muted\">Slide 89 leaves these blank for class; the answers follow from slides 86, 90 and 137 and the chart's UNa cutoffs.</p>" },
        { title: "SIADH vs low ECV: the hard one", highYield: true, html:
          "<p>Both make <b>concentrated urine</b> (both have ADH on). Tell them apart with:</p>" +
          "<table><tr><th></th><th>Urine Na</th><th>BUN and uric acid</th></tr>" +
          "<tr><td><b>Reduced ECV</b> (hypovolemia, GI loss)</td><td><b>Low</b> (&lt; 10 on the chart)</td><td><b>High</b></td></tr>" +
          "<tr><td><b>SIADH</b></td><td><b>Normal to high</b></td><td><b>Low</b></td></tr></table>" +
          "<p>Why: a dry kidney avidly holds sodium and urea; SIADH is slightly volume-expanded, so the kidney lets sodium go (aldosterone works normally).</p>" }
      ],
      test: [
        q("Which tests separate SIADH from psychogenic polydipsia?", "Urine sodium and urine osmolality", ["Serum potassium", "TSH and cortisol", "CBC"], "The urine shows whether the kidney is diluting appropriately.", 0),
        q("What are urine sodium and osmolality in SIADH?", "Both high (inappropriately)", ["Both low", "Na low, osm high", "Na high, osm low"], "ADH concentrates the urine and the kidney still excretes salt.", 0),
        q("What are urine sodium and osmolality in psychogenic polydipsia?", "Both low", ["Both high", "Na high, osm low", "Na low, osm high"], "A working kidney makes maximally dilute urine when flooded with water.", 0),
        q("What are urine sodium and osmolality in beer potomania?", "Both low", ["Both high", "Na high, osm low", "Na low, osm high"], "The kidney dilutes maximally but can't excrete enough water without solute.", 0),
        q("What do reduced ECV and SIADH have in common?", "Both make concentrated urine", ["Both have low urine sodium", "Both have high BUN", "Both have edema"], "ADH is active in both.", 1),
        q("What urine sodium and BUN fit reduced ECV?", "Low urine Na, high BUN and uric acid", ["High urine Na, low BUN", "High urine Na, high BUN", "Low urine Na, low BUN"], "A dry kidney holds onto sodium and urea.", 1),
        q("What urine sodium and BUN fit SIADH?", "Normal-high urine Na, low BUN and uric acid", ["Low urine Na, high BUN", "Low urine Na, low BUN", "High urine Na, high BUN"], "Mild volume expansion lets sodium and urea escape.", 1),
        q("How does a euvolemic patient look on exam?", "Volume full but no JVD, crackles or edema", ["Orthostatic with dry membranes", "Edematous with JVD", "Hypotensive and tachycardic"], "Euvolemic means neither dry nor overloaded.", 0)
      ],
      apply: [
        q("A 68-year-old smoker has Na 124, serum osm 262, normal exam, urine osm 540 and urine Na 60. What is the likely diagnosis?", "SIADH", ["Psychogenic polydipsia", "Hypovolemia from vomiting", "Beer potomania"], "Concentrated, salty urine in a euvolemic patient means inappropriate ADH.", 0),
        q("A man with schizophrenia has Na 123, serum osm 258, urine osm 60 and low urine Na. What is the likely diagnosis?", "Psychogenic polydipsia", ["SIADH", "Cerebral salt wasting", "Adrenal insufficiency"], "Maximally dilute urine means the kidney is fine and water intake is huge.", 0),
        q("Two hyponatremic patients both have concentrated urine. One has urine Na 8 and BUN 45; the other urine Na 55 and BUN 7. Which has SIADH?", "The one with urine Na 55 and BUN 7", ["The one with urine Na 8 and BUN 45", "Both", "Neither"], "High urine sodium with low BUN and uric acid points to SIADH.", 1),
        q("A hyponatremic woman has a low uric acid, low BUN and urine Na 50. What does this pattern suggest?", "SIADH rather than volume depletion", ["Volume depletion", "Hypertonic hyponatremia", "Diuretic overdose"], "SIADH lowers BUN and uric acid by mild volume expansion.", 1),
        q("A frail man who lives on tea and toast has Na 125, urine osm 80 and urine Na low. What is the mechanism?", "Too little solute to excrete his water", ["Inappropriate ADH", "Salt wasting", "Fluid shift"], "Without solute, even maximally dilute urine can't clear the water.", 0)
      ]
    },
    /* ------------------------------------------------------------ 9 */
    {
      id: "09-discuss-the-pathophysiology-of-the-etiologies",
      title: "9. Hypertonic and isotonic hyponatremia",
      description: "Discuss the pathophysiology of the etiologies causing hypertonic and isotonic hyponatremia.",
      cards: [
        { title: "Hypertonic: an extra osmole pulls water out of cells", highYield: true, html:
          "<p>Serum osm <b>&gt; 295</b> with Na &lt; 135. A <b>dilutional</b> hyponatremia: an osmotically active solute in the blood (<b>glucose</b>, <b>mannitol</b>, sorbitol, glycerol, maltose, radiocontrast) pulls <b>free water out of the cells</b> into the vessels, diluting a constant amount of sodium.</p>" +
          "<p><b>Corrected Na = measured Na + 2 × (glucose − 100) / 100.</b></p>" +
          "<p>Hugh: glucose 400, Na 130 → 130 + 2 × 3 = <b>136</b>, a normal corrected sodium. Treat the glucose, not the sodium.</p>" },
        { title: "Isotonic: absorbed irrigation fluid", highYield: true, html:
          "<p>Serum osm <b>280-295</b> with Na &lt; 135. Most commonly from absorbing large volumes of <b>iso-osmolar, sodium-free irrigating solutions</b> (<b>glycine or sorbitol</b>, non-conducting so electrocautery is safe) during:</p>" +
          "<ul><li><b>TURP</b> or bladder surgery</li><li><b>Hysteroscopy</b></li><li><b>Laparoscopy</b></li></ul>" +
          "<p>Uncommon because surgeons know the risk. Treatment: <b>0.9% NS</b> to flush out the excess water. Ivan: TURP prolonged by a urethral injury → Na 123 on POD 1.</p>" +
          "<p>The deck's chart also lists <b>hyperproteinemia</b> and <b>hyperlipidemia</b> (chylomicrons, triglycerides) as isotonic causes: a lab artifact (pseudohyponatremia, standard teaching).</p>" }
      ],
      test: [
        q("What is the mechanism of hypertonic hyponatremia?", "An extra osmole pulls water out of cells, diluting sodium", ["The kidney wastes sodium", "ADH retains free water", "The patient drinks too much water"], "Water shifts into the vessels toward the extra solute.", 0),
        q("Which is a cause of hypertonic hyponatremia?", "Hyperglycemia", ["SIADH", "Beer potomania", "TURP irrigation"], "Glucose is the classic extra osmole.", 0),
        q("Which drug causes hypertonic hyponatremia?", "Mannitol", ["Furosemide", "Sertraline", "Carbamazepine"], "Mannitol stays in the vessels and draws water out of cells.", 0),
        q("What is the corrected sodium formula?", "Measured Na + 2 × (glucose − 100)/100", ["Measured Na − glucose/18", "Measured Na × 2 + BUN", "Measured Na + glucose/100"], "Each 100 of glucose above 100 lowers sodium about 2.", 0),
        q("What serum osmolality defines isotonic hyponatremia?", "280-295", ["Below 280", "Above 295", "Above 320"], "Osmolality stays normal because the absorbed fluid is iso-osmolar.", 1),
        q("What causes most isotonic hyponatremia?", "Absorbed sodium-free irrigation fluid during surgery", ["Hyperglycemia", "SIADH", "Diuretics"], "Glycine or sorbitol solutions dilute the sodium without changing osmolality.", 1),
        q("Why are glycine and sorbitol used for irrigation?", "They are non-conducting, so electrocautery is safe", ["They contain sodium", "They are cheap antiseptics", "They prevent bleeding"], "Saline would conduct current from the cautery.", 1),
        q("Which procedures risk isotonic hyponatremia?", "TURP, hysteroscopy and laparoscopy", ["Appendectomy and cholecystectomy", "Cataract surgery", "Knee arthroscopy only"], "These use large volumes of irrigation fluid.", 1),
        q("How is irrigation-fluid hyponatremia treated?", "0.9% NS to flush out the excess water", ["Fluid restriction", "Tolvaptan", "D5W"], "Isotonic saline restores sodium and promotes diuresis of the water.", 1)
      ],
      apply: [
        q("A diabetic has glucose 600 and sodium 128. What is his corrected sodium?", "138", ["128", "118", "148"], "128 + 2 × 5 = 138, so the sodium is actually normal.", 0),
        q("A man with glucose 400 and Na 130 has a negative beta-hydroxybutyrate. How do you treat his sodium?", "Treat the hyperglycemia; the corrected sodium is normal", ["3% saline", "Fluid restriction", "Tolvaptan"], "His corrected sodium is 136, so lowering the glucose fixes it.", 0),
        q("A 70-year-old has Na 123 on POD 1 after a long TURP. Serum osm is 285. What is the likely cause?", "Absorbed glycine or sorbitol irrigation fluid", ["SIADH from pain", "Hyperglycemia", "Cerebral salt wasting"], "A prolonged TURP absorbs lots of sodium-free iso-osmolar fluid.", 1),
        q("After a long hysteroscopy, a woman's Na is 124 and serum osm is 287. What is the treatment?", "0.9% normal saline", ["Fluid restriction", "Salt tablets", "Vaptan"], "Isotonic saline flushes the absorbed water and restores sodium.", 1),
        q("A patient gets mannitol for raised intracranial pressure and his sodium drops to 130 with serum osm 310. What happened?", "Mannitol pulled water out of cells and diluted the sodium", ["He developed SIADH", "He lost sodium in urine", "He drank too much water"], "Mannitol is an extra osmole that causes hypertonic hyponatremia.", 0)
      ]
    },
    /* ------------------------------------------------------------ 10 */
    {
      id: "10-discuss-the-pathophysiology-of-the-etiologies",
      title: "10. Hypotonic hyponatremia: hypo-, eu- and hypervolemic causes",
      description: "Discuss the pathophysiology of the etiologies causing hypovolemic, hypervolemic and euvolemic hypotonic hyponatremia. Describe the patient population that develops these etiologies.",
      cards: [
        { title: "Hypotonic in general", highYield: true, html:
          "<p>Serum osm <b>&lt; 280</b>, Na &lt; 135. In theory, drinking more water than the kidney can excrete (up to <b>30 L/day</b>) can do it; much more often the <b>kidney improperly retains free water</b>.</p>" },
        { title: "Hypovolemic: lost salt, ADH on", highYield: true, html:
          "<p>Low total body Na, low ECF and ECV → baroreceptors stimulate <b>ADH and thirst</b> → more water in and kept despite low osmolality.</p>" +
          "<table><tr><th>Cause</th><th>Urine Na</th></tr>" +
          "<tr><td><b>GI salt loss</b>: vomiting, diarrhea, dehydration</td><td><b>Low</b> (&lt; 10)</td></tr>" +
          "<tr><td><b>Medications</b>: diuretics, ACEI</td><td><b>Inappropriately high</b> (&gt; 20)</td></tr>" +
          "<tr><td><b>Disease</b>: mineralocorticoid deficiency, cerebral salt wasting (also nephropathies on the chart)</td><td><b>Inappropriately high</b></td></tr></table>" +
          "<p>Treat with <b>0.9% NS</b>. Cleo: post-op brain surgery, ileus, nausea, barely drinking → lethargic, dry MM, Na 127, BUN 58, Cr 2.3 = hypovolemic.</p>" },
        { title: "Hypervolemic: high ECF, low ECV", highYield: true, html:
          "<p><b>Increased total body Na</b>, serum osm &lt; 280, <b>high ECF but low ECV</b>. Population: <b>HFrEF, cirrhosis/advanced liver disease, advanced kidney disease, nephrotic syndrome</b>. Fluid is third-spaced → baroreceptors sense low ECV → <b>ADH and aldosterone</b> → retain water and sodium (more water than salt).</p>" +
          "<p>Connie: HFrEF (EF 10%), off her 1 L/day fluid restriction because a new drug dried her mouth → decompensated, Na 125.</p>" },
        { title: "Euvolemic: the long list", highYield: true, html:
          "<ul><li><b>Hypotonic IV fluids</b> in the hospital, worsened by ADH from <b>pain</b> (post-op)</li>" +
          "<li><b>SIADH</b>: pain, malignancy, reset osmostat, meds (AEDs, antidepressants, antipsychotics, chemo), neuro and pulmonary disease</li>" +
          "<li><b>Severe hypothyroidism</b> (contributes; replace thyroid hormone)</li>" +
          "<li><b>Psychogenic polydipsia</b>: psychiatric patients (anticholinergic dry mouth, or part of the illness)</li>" +
          "<li><b>Beer potomania / tea and toast</b>: heavy beer drinkers and malnourished elders; too little solute to excrete the water</li>" +
          "<li><b>Exercise-associated</b>: endurance events, lots of low-solute fluid plus ADH from exertion, N/V, pain, NSAIDs (hypernatremia is more common there, so confirm)</li>" +
          "<li><b>Adrenal insufficiency</b> (low cortisol → low BP → ADH), <b>HIV</b> (pneumonia/CNS disease → SIADH), <b>ecstasy</b> (thirst + ADH), idiosyncratic <b>ACEI/thiazide</b> reactions</li></ul>" }
      ],
      test: [
        q("What usually causes hypotonic hyponatremia?", "Improper retention of free water by the kidney", ["Drinking more than 30 L a day", "Sodium loss in sweat", "High glucose"], "Overwhelming a normal kidney with water is rare; ADH-driven retention is common.", 0),
        q("In hypovolemic hyponatremia, why does the patient keep retaining water?", "Low ECV stimulates ADH and thirst despite low osmolality", ["Aldosterone is suppressed", "The kidney wastes water", "Osmoreceptors sense high osmolality"], "Volume defense overrides osmolality.", 1),
        q("What urine sodium fits hyponatremia from vomiting and diarrhea?", "Low", ["Inappropriately high", "Normal", "It varies with glucose"], "The kidney is avidly holding salt.", 1),
        q("What urine sodium fits hyponatremia from a diuretic?", "Inappropriately high", ["Low", "Zero", "Always normal"], "The diuretic forces the kidney to lose sodium.", 1),
        q("Which disease causes hypovolemic hyponatremia with high urine sodium?", "Mineralocorticoid deficiency", ["Heart failure", "Psychogenic polydipsia", "Beer potomania"], "No aldosterone means the kidney wastes salt.", 1),
        q("Which populations develop hypervolemic hyponatremia?", "HFrEF, cirrhosis, advanced kidney disease, nephrotic syndrome", ["Marathon runners", "Psychiatric patients", "Post-op TURP patients"], "These diseases third-space fluid and drive ADH and aldosterone.", 2),
        q("What is the ECF and ECV in hypervolemic hyponatremia?", "High ECF, low ECV", ["Low ECF, low ECV", "Normal ECF, normal ECV", "High ECF, high ECV"], "Fluid sits in the third space while arteries feel empty.", 2),
        q("Who develops psychogenic polydipsia?", "Psychiatric patients", ["Marathon runners", "Patients with heart failure", "Post-op surgical patients"], "Anticholinergic dry mouth or the illness itself drives huge water intake.", 3),
        q("Why does beer potomania cause hyponatremia?", "Too little solute to excrete all the free water", ["Beer contains ADH", "Alcohol causes salt wasting", "Beer is hypertonic"], "Urine needs solute; without it water can't be cleared.", 3),
        q("Which hospital practice commonly causes euvolemic hyponatremia?", "Hypotonic IV fluids, especially with post-op pain", ["Normal saline", "Lactated Ringer's", "Albumin infusion"], "Free water plus pain-driven ADH dilutes the sodium.", 3),
        q("How does adrenal insufficiency cause euvolemic hyponatremia?", "Low cortisol lowers BP and increases ADH", ["High cortisol retains water", "It causes polyuria", "It blocks ADH"], "The slide lists it as low cortisol driving ADH.", 3),
        q("How does ecstasy cause hyponatremia?", "It stimulates thirst and ADH secretion", ["It causes salt wasting", "It causes osmotic diuresis", "It suppresses ADH"], "Users drink a lot while ADH keeps the water in.", 3)
      ],
      apply: [
        q("A 46-year-old is lethargic 4 days after brain surgery with ileus and minimal intake. She has dry mucous membranes, Na 127, BUN 58, Cr 2.3. Which type of hyponatremia is this?", "Hypovolemic hypotonic", ["Euvolemic (SIADH)", "Hypervolemic", "Hypertonic"], "Dry exam and high BUN show she is volume depleted.", 1),
        q("A woman with EF 10% stops her fluid restriction and is admitted with edema, crackles and Na 125. What type of hyponatremia is this?", "Hypervolemic hypotonic", ["Hypovolemic hypotonic", "Euvolemic SIADH", "Isotonic"], "HFrEF with overload is the classic hypervolemic picture.", 2),
        q("A man on hydrochlorothiazide has Na 126, is orthostatic and has urine Na 45. What is the cause?", "Diuretic-induced renal sodium loss", ["Vomiting", "SIADH", "Beer potomania"], "Hypovolemia with high urine sodium points at the diuretic.", 1),
        q("A post-op patient on D5 ½NS with severe pain has Na 128 on day 2 and is euvolemic. What is the fix?", "Stop the hypotonic fluids and treat the pain", ["Give a vaptan", "Give furosemide", "Give 3% saline"], "Hypotonic fluids plus pain-driven ADH caused it.", 3),
        q("A 58-year-old who drinks a 24-pack of beer daily and eats little has Na 125 with very low urine Na and osm. What is the cause?", "Beer potomania", ["SIADH", "Cirrhosis", "Cerebral salt wasting"], "Huge water intake with almost no solute and maximally dilute urine.", 3),
        q("A patient with hyponatremia has hyperpigmentation, low BP and hyperkalemia. Which cause should you suspect?", "Adrenal insufficiency", ["SIADH", "Heart failure", "Psychogenic polydipsia"], "Low cortisol and aldosterone drive ADH and salt loss (standard teaching for the skin and potassium).", 3)
      ]
    },
    /* ------------------------------------------------------------ 11 */
    {
      id: "11-detail-the-treatment-of-both-symptomatic",
      title: "11. Treating hyponatremia: risk, urgency and cause",
      description: "Detail the treatment of both symptomatic and asymptomatic hyponatremia with regards to the etiology of the hyponatremia: which etiologies are best treated by fluid restriction, IV hydration, salt tablets, the vaptans, loop diuretics, and urea.",
      cards: [
        { title: "Risk stratify: severity, speed, symptoms", highYield: true, html:
          "<table><tr><th>Severity</th><th>Na</th></tr><tr><td>Mild</td><td>130-134</td></tr><tr><td>Moderate</td><td>121-129</td></tr><tr><td>Severe</td><td>≤ 120</td></tr></table>" +
          "<table><tr><th>Onset</th><th>Time</th></tr><tr><td>Hyperacute</td><td>A few hours (always water intoxication)</td></tr><tr><td>Acute</td><td>&lt; 24 h</td></tr><tr><td>Subacute</td><td>24-48 h</td></tr><tr><td>Chronic</td><td>&gt; 48 h <b>or unknown</b></td></tr></table>" +
          "<p>Symptoms: absent · mild-moderate (headache, N/V, gait change, fatigue, confusion; ominous if acute) · <b>severe (seizures, obtundation, coma, respiratory arrest)</b>.</p>" +
          "<p><b>Outpatient</b> only if chronic, mild (130-134) and asymptomatic. <b>Hospitalize</b> if acute/subacute, Na &lt; 130, or any symptoms.</p>" },
        { title: "Emergency: 3% saline", highYield: true, html:
          "<p>Give <b>hypertonic 3% saline</b> now if <b>severe symptoms</b> (seizures, obtundation, respiratory arrest) or <b>rapidly falling sodium</b>.</p>" +
          "<ul><li><b>100 mL bolus over 10 minutes</b>, recheck Na in 1-2 h; up to <b>two more boluses</b> if needed; check Na hourly.</li>" +
          "<li>Goal: raise Na <b>1-2 mEq/L/h</b> to a total of <b>4-6 mEq/L</b> (out of danger), never more than 8 in 24 h.</li>" +
          "<li>3% saline: 513 mmol/L Na, osm 1,025: a small squirt raises sodium a lot.</li></ul>" +
          "<p>Jerry (ecstasy, drinking water, Na 118, barely responsive) → <b>3% saline bolus now</b>.</p>" },
        { title: "Non-emergent: match the treatment to the cause", highYield: true, html:
          "<p>First <b>treat the underlying cause</b>: stop thiazides, SSRIs, hypotonic IV fluids; replace thyroid or glucocorticoid/mineralocorticoid.</p>" +
          "<table><tr><th>Treatment</th><th>Best for</th></tr>" +
          "<tr><td><b>Fluid restriction</b> (&lt; 1200 mL/day)</td><td><b>SIADH</b>, psychogenic polydipsia, low-solute diet, <b>hypervolemic</b> (HF, cirrhosis)</td></tr>" +
          "<tr><td><b>0.9% NS</b></td><td><b>Hypovolemic only</b> (GI or renal salt loss, CSW); isotonic causes. <b>Never SIADH</b></td></tr>" +
          "<tr><td><b>Salt tablets</b></td><td>SIADH, polydipsia, low-solute diet when restriction isn't enough; CSW chronically. <b>Contraindicated in hypervolemia</b></td></tr>" +
          "<tr><td><b>Urea</b></td><td><b>Low-solute diet</b> (beer potomania, tea and toast); SIADH</td></tr>" +
          "<tr><td><b>Loop diuretic</b></td><td><b>Hypervolemic</b> (with 2 g Na and fluid restriction)</td></tr>" +
          "<tr><td><b>Vaptans</b></td><td>Hospitalized, symptomatic Na &lt; 125 resistant to other methods; eu- or hypervolemic</td></tr></table>" },
        { title: "Why not just give everyone NS?", highYield: true, html:
          "<p>In <b>SIADH</b> the patient is euvolemic and aldosterone works normally, so the <b>sodium from NS is excreted</b> in the urine while <b>ADH keeps some of the water</b> → the serum sodium <b>falls further</b>.</p>" +
          "<p>Hypovolemic correction warning (Tina): restoring volume <b>turns off ADH</b> → a big water diuresis can overcorrect. Check Na every 4 h (and replace K⁺ after vomiting/diarrhea).</p>" }
      ],
      test: [
        q("What sodium range is moderate hyponatremia?", "121-129", ["130-134", "120 or less", "135-140"], "The deck's bands are 130-134 mild, 121-129 moderate, ≤ 120 severe.", 0),
        q("How do you classify hyponatremia of unknown duration?", "Chronic", ["Acute", "Hyperacute", "Subacute"], "Unknown duration is treated as chronic, over 48 hours.", 0),
        q("Which hyponatremia can be followed as an outpatient?", "Chronic, mild (130-134) and asymptomatic", ["Acute and mild", "Chronic with Na 124", "Any symptomatic case"], "All other cases need admission.", 0),
        q("When is immediate 3% saline indicated?", "Severe symptoms or rapidly falling sodium", ["Any sodium below 135", "Chronic asymptomatic Na 128", "Hypervolemic hyponatremia with edema"], "Only danger justifies a rapid partial correction.", 1),
        q("How is 3% saline usually given in an emergency?", "100 mL bolus over 10 minutes, recheck in 1-2 hours", ["1 L over 1 hour", "Continuous infusion for 48 hours", "500 mL push"], "A small bolus gives a quick, controlled rise.", 1),
        q("How much should urgent therapy raise the sodium?", "4-6 mEq/L", ["10-12 mEq/L", "To 135 at once", "1 mEq/L"], "The goal is just to get out of danger.", 1),
        q("Which hyponatremia is treated with 0.9% NS?", "Hypovolemic", ["SIADH", "Hypervolemic", "Psychogenic polydipsia"], "Only volume-depleted patients need salt and water back.", 2),
        q("Why can NS worsen SIADH?", "The sodium is excreted while ADH retains the water", ["NS contains no sodium", "NS raises ADH", "NS is hypotonic"], "Net free water is kept, so sodium falls.", 3),
        q("When are salt tablets contraindicated?", "Hypervolemic hyponatremia (HF, cirrhosis)", ["SIADH", "Psychogenic polydipsia", "Low-solute diet"], "More salt worsens their overload.", 2),
        q("Which treatment is primarily used for a low-solute diet?", "Urea", ["Vaptans", "3% saline", "Loop diuretic alone"], "Urea supplies the solute they need to excrete water.", 2),
        q("Which hyponatremia gets a loop diuretic?", "Hypervolemic", ["Hypovolemic", "Isotonic", "Hypertonic"], "Loops remove the excess salt and water in overloaded patients.", 2),
        q("Which patients qualify for a vaptan?", "Hospitalized, symptomatic, Na < 125 resistant to other methods", ["Outpatients with Na 132", "Hypovolemic patients", "Anyone with cirrhosis"], "Vaptans are reserved for refractory inpatients.", 2),
        q("What is the first step in SIADH treatment?", "Fix reversible causes: stop the drug, treat pain, cancer or infection", ["Start tolvaptan", "Give NS", "Give 3% saline"], "Removing the stimulus for ADH is the cure.", 2),
        q("Why can hypovolemic hyponatremia overcorrect with NS?", "Restoring volume turns off ADH and causes a water diuresis", ["NS contains too much sodium", "The kidney stops working", "Aldosterone rises"], "Once ADH stops, the kidney dumps free water fast.", 3)
      ],
      apply: [
        q("An 18-year-old who took ecstasy and drank water all day is barely responsive; Na 118. What do you do now?", "Give a 100 mL bolus of 3% saline over 10 minutes", ["Restrict fluids", "Give 1 L NS", "Start tolvaptan"], "Severe symptoms need an immediate partial correction.", 1),
        q("A 58-year-old heavy beer drinker is minimally symptomatic, euvolemic, Na 125 with very low urine Na and osm. What do you start with?", "Free water restriction, adding salt tabs or urea if needed", ["3% saline bolus", "NS 2 L", "Furosemide"], "Beer potomania needs less water and more solute.", 2),
        q("A man with HFrEF and liver disease has pulmonary edema and Na 123. Which plan fits?", "IV loop diuretic, 2 g sodium diet, fluid restriction", ["NS bolus", "Salt tablets", "Urea"], "Hypervolemic hyponatremia needs salt and water removed.", 2),
        q("A honeymooner with 24 h of vomiting and diarrhea is hypotensive with Na 128, serum osm 271, low urine Na and high urine osm. What do you give?", "0.9% NS", ["Fluid restriction", "Tolvaptan", "Salt tablets alone"], "Hypovolemic hyponatremia needs isotonic volume.", 2),
        q("A woman with SIADH from small cell lung cancer is given 1 L of NS and her sodium drops. Why?", "She excreted the sodium and kept some of the water", ["NS is hypotonic", "The cancer took up the sodium", "She was hypovolemic"], "In SIADH, saline's salt leaves while ADH holds water.", 3),
        q("A 75-year-old with Na 132 found on routine labs has no symptoms and it has been there for months. What is the plan?", "Outpatient follow-up and treat the cause", ["Admit for 3% saline", "Start a vaptan", "Give NS in clinic"], "Chronic, mild and asymptomatic hyponatremia can be managed outpatient.", 0),
        q("A woman with known SIADH on fluid restriction still has Na 128 after a week. What is the next step?", "Add salt tablets with meals", ["Give NS", "Start a loop diuretic alone", "Stop the fluid restriction"], "Salt tablets are step 3 in SIADH when restriction fails.", 2)
      ]
    },
    /* ------------------------------------------------------------ 12 */
    {
      id: "12-recall-the-mechanism-of-action-for",
      title: "12. How each treatment works",
      description: "Recall the mechanism of action for fluid restriction, IV hydration, salt tablets, the vaptans, loop diuretics and urea with regards to the treatment of hyponatremia.",
      cards: [
        { title: "Mechanisms side by side", highYield: true, html:
          "<table><tr><th>Treatment</th><th>How it raises sodium</th></tr>" +
          "<tr><td><b>Fluid restriction</b></td><td>Less free water in, so ongoing losses concentrate the sodium. Patients rarely adhere long-term.</td></tr>" +
          "<tr><td><b>0.9% NS</b></td><td>Restores volume → baroreceptors switch off ADH → kidney excretes free water. Helps only in hypovolemia.</td></tr>" +
          "<tr><td><b>Salt tablets</b> (1 g NaCl)</td><td>A <b>salt load without water</b>: more solute to excrete, so more water leaves with it. Gentler and slower than 3% saline. 9 g ≈ the sodium in 1 L NS; 1 g ≈ 35 mL of 3% saline.</td></tr>" +
          "<tr><td><b>Urea</b></td><td>An <b>osmolyte freely filtered</b> into urine that pulls free water with it: <b>osmotic diuresis</b>. Cheap and safe; may pair with restriction.</td></tr>" +
          "<tr><td><b>Loop diuretics</b></td><td>Block Na-K-2Cl in the loop → natriuresis and diuresis of salt and water; theoretically may worsen hyponatremia, so free water can't rise.</td></tr>" +
          "<tr><td><b>Vaptans</b></td><td>Block vasopressin (ADH) receptors → <b>selective free-water diuresis</b> (aquaresis). Cause thirst; patient must NOT drink more.</td></tr>" +
          "<tr><td><b>3% saline</b></td><td>513 mmol/L Na, osm 1,025: a hypertonic load that pulls water out of swollen brain cells.</td></tr></table>" },
        { title: "The vaptans", highYield: true, html:
          "<table><tr><th></th><th><b>Tolvaptan (Samsca)</b></th><th><b>Conivaptan (Vaprisol)</b></th></tr>" +
          "<tr><td>Receptor</td><td>Selective <b>V2</b></td><td><b>V1A and V2</b> (V1A = vasoconstriction)</td></tr>" +
          "<tr><td>Route</td><td>Oral; start in hospital</td><td>IV</td></tr>" +
          "<tr><td>Limit</td><td>Max <b>30 days</b></td><td>Max <b>4 days</b>; mainly HF with hyponatremia</td></tr>" +
          "<tr><td>Use</td><td>Euvolemic and hypervolemic; no HF contraindication</td><td>Not recommended in liver/renal disease</td></tr>" +
          "<tr><td>Cautions</td><td><b>Contraindicated in liver disease</b>; liver injury (monitor AST/ALT); many DDIs, grapefruit; no effect if CrCl &lt; 10; GI bleed risk in liver disease; very expensive</td><td>Many DDIs</td></tr></table>" +
          "<p>Adverse effects: nausea, <b>thirst</b>, increased voiding, dry mouth.</p>" }
      ],
      test: [
        q("How does fluid restriction raise sodium?", "It limits free water intake so the sodium concentrates", ["It adds sodium", "It blocks ADH", "It causes osmotic diuresis"], "Less water in means ongoing losses raise the concentration.", 0),
        q("How does NS raise sodium in hypovolemic hyponatremia?", "Restoring volume turns off ADH so the kidney excretes free water", ["It is hypertonic", "It blocks V2 receptors", "It causes osmotic diuresis with urea"], "The baroreceptor drive for ADH goes away.", 0),
        q("How do salt tablets raise sodium?", "They add solute without water, so more water is excreted", ["They block ADH", "They pull water into cells", "They inhibit the loop of Henle"], "Extra solute carries free water out in the urine.", 0),
        q("How does urea raise sodium?", "It is freely filtered and pulls free water into urine (osmotic diuresis)", ["It blocks V2 receptors", "It adds sodium", "It suppresses thirst"], "Urea's osmotic weight drags water out.", 0),
        q("How do vaptans raise sodium?", "They block vasopressin receptors, causing a free-water diuresis", ["They add sodium", "They block the loop of Henle", "They raise aldosterone"], "Blocking ADH makes the kidney dump water but not salt.", 1),
        q("Which receptor does tolvaptan block?", "V2 only", ["V1A and V2", "V1A only", "Mineralocorticoid receptor"], "Tolvaptan is the selective V2 antagonist.", 1),
        q("Which receptors does conivaptan block?", "V1A and V2", ["V2 only", "V1B only", "Beta-1"], "Conivaptan also hits vasoconstrictive V1A receptors.", 1),
        q("What is the brand name of tolvaptan?", "Samsca", ["Vaprisol", "Lasix", "Aldactone"], "Samsca is oral tolvaptan.", 1),
        q("What is the brand name of conivaptan?", "Vaprisol", ["Samsca", "Diamox", "Bumex"], "Vaprisol is IV conivaptan.", 1),
        q("How long can tolvaptan be used?", "Maximum 30 days", ["Maximum 4 days", "Lifelong", "One dose only"], "Liver injury risk limits its duration.", 1),
        q("How long can conivaptan be used?", "Maximum 4 days", ["Maximum 30 days", "Up to a year", "No limit"], "It is a short IV course, mostly in HF.", 1),
        q("In which disease is tolvaptan contraindicated?", "Liver disease", ["Heart failure", "SIADH", "Hypothyroidism"], "It can cause liver injury and GI bleeding in liver disease.", 1),
        q("Why must a patient on a vaptan not drink more water?", "The drug causes thirst and extra intake would cancel the free-water loss", ["Water inactivates the drug", "It causes hypernatremia only with water", "Water causes kidney stones"], "The thirst is a side effect, not a signal to drink.", 1)
      ],
      apply: [
        q("A patient with SIADH asks why salt tablets help if her problem is water. What do you tell her?", "The salt gives your kidney solute to carry the extra water out", ["Salt blocks ADH", "Salt dehydrates the brain", "Salt pulls water into your cells"], "More solute in the urine lets more free water leave.", 0),
        q("A patient on tolvaptan feels very thirsty and asks to drink more. What do you say?", "No, keep fluids restricted while on the drug", ["Yes, drink as much as you want", "Switch to beer", "Stop the drug and drink"], "Drinking more would cancel the free-water diuresis.", 1),
        q("A man with cirrhosis and refractory hyponatremia is being considered for tolvaptan. What is the concern?", "Tolvaptan is contraindicated in liver disease", ["It worsens heart failure", "It causes hyperkalemia", "It needs dialysis"], "It can injure the liver and raise GI bleeding risk.", 1),
        q("A hospitalized HFrEF patient needs a short IV vaptan for hyponatremia. Which fits?", "Conivaptan (Vaprisol), up to 4 days", ["Tolvaptan IV for 30 days", "Urea", "Salt tablets"], "Conivaptan is the IV agent mainly used in HF.", 1),
        q("A malnourished elder on a tea-and-toast diet has Na 126 despite fluid restriction. Which cheap, safe add-on works by osmotic diuresis?", "Urea", ["Tolvaptan", "3% saline", "Furosemide"], "Urea supplies solute so water can be excreted.", 0)
      ]
    },
    /* ------------------------------------------------------------ 13 */
    {
      id: "13-recall-the-rate-of-correction-within",
      title: "13. Correction rates and goals",
      description: "Recall the rate of correction within the first 24 and 48 hours and goal serum sodium level.",
      cards: [
        { title: "The numbers to know", highYield: true, html:
          "<table><tr><th>Situation</th><th>Limit</th></tr>" +
          "<tr><td>Any method, routine</td><td><b>0.5 mEq/L/h</b>; max <b>8 mEq/L in the first 24 h</b></td></tr>" +
          "<tr><td>Maximum for any treatment</td><td><b>&lt; 8-10 mEq/L in 24 h</b> and <b>&lt; 18 mEq/L in 48 h</b></td></tr>" +
          "<tr><td>Urgent 3% saline</td><td><b>1-2 mEq/L/h</b> for a few hours to a total of <b>4-6 mEq/L</b> (the goal), still ≤ 8 in 24 h</td></tr></table>" +
          "<p>Patients correct faster than expected with any treatment, so <b>low-ball your numbers</b> and check sodium about <b>every 4 hours</b> (hourly during 3% saline; q2-4 h, more often the lower the sodium).</p>" },
        { title: "Sodium deficit (if you calculate)", html:
          "<p><b>Sodium deficit = TBW × desired change in Na.</b> TBW = lean body weight (kg) × <b>0.5 women</b> (0.45 elderly) or <b>0.6 men</b> (0.5 elderly). 3% saline has about 1 mEq Na per 2 mL (500 mEq/L).</p>" +
          "<p>In practice: 100 mL of 3% over 10 minutes, repeat if symptoms or sodium don't improve, with frequent levels so you don't overshoot.</p>" }
      ],
      test: [
        q("What is the routine maximum correction rate for hyponatremia?", "0.5 mEq/L per hour", ["2 mEq/L per hour", "5 mEq/L per hour", "0.1 mEq/L per hour"], "Slow correction protects the adapted brain.", 0),
        q("What is the maximum sodium rise in the first 24 hours?", "8 (to 10) mEq/L", ["18 mEq/L", "4 mEq/L", "20 mEq/L"], "Above 8-10 in a day risks osmotic demyelination.", 0),
        q("What is the maximum sodium rise over 48 hours?", "Less than 18 mEq/L", ["Less than 8 mEq/L", "Less than 30 mEq/L", "Less than 12 mEq/L"], "The deck caps two-day correction under 18.", 0),
        q("What is the goal rise with urgent 3% saline?", "4-6 mEq/L", ["8-10 mEq/L", "To 135 at once", "12-18 mEq/L"], "A small boost gets the patient out of danger.", 0),
        q("How fast should sodium rise during urgent 3% saline?", "1-2 mEq/L per hour for a few hours", ["0.1 mEq/L per hour", "5 mEq/L per hour", "10 mEq/L in the first hour"], "A faster early rise is allowed only until the 4-6 goal is met.", 0),
        q("How often should sodium be checked during correction?", "About every 4 hours (hourly with 3% saline)", ["Once a day", "Once a week", "Only at discharge"], "Patients overcorrect easily, so frequent checks are essential.", 0),
        q("What is the sodium deficit formula?", "TBW × desired change in Na", ["Weight × Na", "TBW × (140 − Na)/Na", "0.6 × weight × K"], "Deficit = how much sodium to add to the body's water.", 1),
        q("What fraction of lean body weight is TBW in a young woman?", "50%", ["60%", "45%", "70%"], "Women 50% (45% elderly), men 60% (50% elderly).", 1)
      ],
      apply: [
        q("A patient's sodium was 114 at 8 AM. At 8 AM the next day it may be no higher than about what?", "122", ["132", "126", "118 only"], "The limit is 8 mEq/L in the first 24 hours.", 0),
        q("A seizing patient with Na 112 gets 3% saline. Her sodium is 117 two hours later and she is awake. What now?", "Stop the bolus approach and switch to slow correction", ["Keep giving boluses to 135", "Give a liter of 3% saline", "Start D5W immediately"], "She reached the 4-6 goal, so the rest is corrected slowly.", 0),
        q("A man's sodium goes from 118 to 128 in 24 hours. What is the concern?", "He was corrected too fast and risks osmotic demyelination", ["Nothing, that's the goal", "He is undercorrected", "He will become hypernatremic"], "A 10 mEq/L rise exceeds the 8 mEq/L limit.", 0),
        q("Over 48 hours, a patient's sodium may rise from 110 to at most what?", "Under 128", ["135", "140", "118"], "The 48-hour cap is less than 18 mEq/L.", 0),
        q("A 70-kg young man needs his sodium raised 6 mEq/L. What is his sodium deficit?", "About 252 mEq", ["About 420 mEq", "About 210 mEq", "About 60 mEq"], "TBW 0.6 × 70 = 42 L; 42 × 6 = 252.", 1)
      ]
    },
    /* ------------------------------------------------------------ 14 */
    {
      id: "14-describe-the-pathophysiology-symptoms-signs-treatment",
      title: "14. Osmotic demyelination syndrome",
      description: "Describe the pathophysiology, symptoms, signs, treatment and population most at risk of developing osmotic demyelination syndrome.",
      cards: [
        { title: "Why fast correction hurts", highYield: true, html:
          "<p>As hyponatremia develops, brain cells <b>extrude osmolytes</b> to shrink back to normal (starts on day 1). If that adapted brain is <b>corrected too fast</b>, the cells can't take osmolytes back quickly enough → they shrink → <b>osmotic demyelination syndrome (ODS)</b>, aka <b>central pontine myelinolysis</b>. Mechanism poorly understood.</p>" +
          "<p>The classic course: post-op hyponatremia → seizures → rapid correction → awake → then <b>coma or vegetative state</b> days later.</p>" },
        { title: "Signs, risk and treatment", highYield: true, html:
          "<ul><li><b>Onset 2-6 days after correction</b>; often <b>irreversible</b> or only partly reversible.</li>" +
          "<li>Symptoms: <b>dysarthria, dysphagia</b>, seizures, <b>paralysis</b>, behavioral changes, coma.</li>" +
          "<li>Highest risk: <b>pre-menopausal women</b>, <b>liver disease</b>, <b>malnourished</b> and <b>alcoholic</b> patients, and very low sodium (<b>&lt; 105</b>).</li>" +
          "<li>Detection: MRI may not show demyelination for up to <b>4 weeks</b>.</li>" +
          "<li>Treatment: <b>re-lower the sodium with D5W</b> (partly effective at best). <b>Prevention</b> is the strategy: check sodium q2-4 h.</li></ul>" }
      ],
      test: [
        q("What causes osmotic demyelination syndrome?", "Correcting chronic hyponatremia too rapidly", ["Correcting hypernatremia too slowly", "Untreated hyponatremia", "Too much potassium"], "An adapted brain can't regain osmolytes fast enough.", 0),
        q("What is another name for ODS?", "Central pontine myelinolysis", ["Wernicke encephalopathy", "Cerebral salt wasting", "Reset osmostat"], "Demyelination classically hits the pons.", 0),
        q("When do ODS symptoms begin?", "2-6 days after sodium correction", ["Immediately", "After 4 weeks", "Within 1 hour"], "The delay often fools clinicians into thinking the patient is fine.", 1),
        q("Which symptoms fit ODS?", "Dysarthria, dysphagia, paralysis and coma", ["Polyuria and thirst", "Rash and fever", "Edema and ascites"], "Pontine damage affects speech, swallowing and movement.", 1),
        q("Who is at greatest risk for ODS?", "Pre-menopausal women, liver disease, malnourished and alcoholic patients", ["Young men with acute hyponatremia", "Marathon runners", "Patients with hypertonic hyponatremia"], "These groups have less brain reserve to tolerate shifts.", 1),
        q("Which starting sodium raises ODS risk?", "Below 105", ["Below 135", "Below 130", "Above 145"], "The lower the start, the bigger the correction tempted.", 1),
        q("How long can MRI take to show ODS?", "Up to 4 weeks", ["1 hour", "1 day", "It never shows"], "Imaging lags behind the clinical picture.", 1),
        q("How is ODS treated?", "Re-lower the sodium with D5W", ["Give more 3% saline", "Give tolvaptan", "Restrict fluid more"], "Bringing sodium back down may partly reverse injury.", 1),
        q("What is the best strategy for ODS?", "Prevention by careful, frequent sodium monitoring", ["Early MRI", "Steroids", "Plasma exchange"], "Treatment is poor, so avoiding overcorrection is key.", 1)
      ],
      apply: [
        q("A malnourished alcoholic with Na 104 is corrected to 122 in 24 hours. Four days later she has dysarthria and trouble swallowing. What is it?", "Osmotic demyelination syndrome", ["Wernicke encephalopathy", "Stroke from hypernatremia", "Cerebral edema"], "Rapid correction in a high-risk patient, with delayed bulbar signs.", 1),
        q("A patient's sodium rose 14 mEq/L in 12 hours after starting NS for vomiting. What do you do?", "Re-lower the sodium with D5W", ["Continue NS", "Give 3% saline", "Start a vaptan"], "Overcorrection should be reversed to prevent demyelination.", 1),
        q("After rapid correction, a patient is awake and talking. Should you relax?", "No, ODS appears 2-6 days later", ["Yes, ODS happens immediately", "Yes, MRI is normal", "Only if she's male"], "The delay is classic, so keep watching.", 1),
        q("Which patient is most at risk of ODS if corrected too fast?", "A 32-year-old woman with cirrhosis and Na 108", ["A 70-year-old man with Na 132", "A marathoner with hyperacute Na 125", "A diabetic with glucose 600 and Na 129"], "Pre-menopausal, liver disease and very low sodium all add risk.", 1),
        q("Why does correcting chronic hyponatremia fast injure the brain?", "Cells that extruded osmolytes shrink when serum sodium rises quickly", ["Cells swell even more", "Sodium crosses into neurons", "The skull compresses the brain"], "Reuptake of osmolytes lags behind the serum change.", 0)
      ]
    },
    /* ------------------------------------------------------------ 15 */
    {
      id: "15-discuss-the-situations-predisposing-to-the",
      title: "15. Hypernatremia",
      description: "Discuss the situations predisposing to the development of hypernatremia, symptoms, signs, and treatment of hypernatremia including the rate of correction of the water deficit and consequences of a correction that is too rapid.",
      cards: [
        { title: "Usually water loss, not sodium gain", highYield: true, html:
          "<p>Three general causes:</p><ol><li><b>Osmotic diuresis</b>: losing free water to excrete a solute (<b>hyperglycemic hyperosmolar state</b> is a frequent cause).</li>" +
          "<li><b>High insensible losses</b>: fever, tachypnea, sweating.</li>" +
          "<li><b>Diabetes insipidus</b>: can't reabsorb water in the collecting tubule; <b>central</b> (no ADH) or <b>nephrogenic</b> (kidney ignores ADH).</li></ol>" +
          "<p>Who: anyone who <b>can't get to water or can't sense thirst</b>: elders living alone, patients who are obtunded, tube-fed or lose IV access (Yousef, 92, alone for 3 days, Na 153; Sally, tube feeds, IV out, Na 162).</p>" },
        { title: "Signs and symptoms", highYield: true, html:
          "<ul><li><b>Hypovolemia</b>: tachycardia, lowish BP, dizziness, lightheadedness.</li>" +
          "<li>Severe: <b>delirium, hyperthermia → coma</b>.</li>" +
          "<li>Elderly may present atypically; <b>any change in mental status is ominous</b>.</li></ul>" },
        { title: "Treatment and correction rate", highYield: true, html:
          "<ul><li><b>Hypotensive?</b> Give <b>0.9% NS first</b> to restore volume, even though it won't fix the sodium: <b>BP before sodium</b>.</li>" +
          "<li><b>Not hypotensive?</b> Replace the <b>free water</b> (hypotonic fluid such as D5W, or free water by mouth/tube; the slide leaves this blank).</li>" +
          "<li>Correct <b>gradually over 48 h</b>: no more than <b>0.5 mEq/L/h</b> and <b>10-12 mEq/L per day</b>.</li>" +
          "<li><b>Too fast</b> → <b>cerebral edema and seizures</b> (neurons swell).</li>" +
          "<li>Check sodium <b>every 2-3 h</b> at first, then every 4 h.</li></ul>" }
      ],
      test: [
        q("What usually causes hypernatremia?", "Excess water loss", ["Sodium gain", "Too much ADH", "Too much aldosterone"], "Most patients have lost water, not gained salt.", 0),
        q("Which is a frequent osmotic-diuresis cause of hypernatremia?", "Hyperglycemic hyperosmolar state", ["SIADH", "Beer potomania", "Heart failure"], "Glucose drags free water out in the urine.", 0),
        q("What is diabetes insipidus?", "Inability to reabsorb water in the collecting tubule", ["Too much ADH", "Glucose in the urine", "Sodium wasting in the proximal tubule"], "No ADH (central) or no response to it (nephrogenic).", 0),
        q("What are the two types of DI?", "Central and nephrogenic", ["Type 1 and type 2", "Acute and chronic", "Primary and secondary"], "One lacks ADH, the other ignores it.", 0),
        q("What symptoms mark severe hypernatremia?", "Delirium, hyperthermia, then coma", ["Edema and JVD", "Bradycardia and hypertension", "Polyphagia"], "Shrinking brain cells cause altered mental status.", 1),
        q("What must a hypotensive hypernatremic patient get first?", "0.9% NS to restore volume", ["D5W", "Free water by mouth", "3% saline"], "Raising BP matters more than fixing the sodium.", 2),
        q("What is the maximum correction rate for hypernatremia?", "0.5 mEq/L/h and 10-12 mEq/L per day", ["2 mEq/L/h", "20 mEq/L per day", "Fix it within 6 hours"], "Slow correction over about 48 hours protects the brain.", 2),
        q("What happens if hypernatremia is corrected too fast?", "Cerebral edema and seizures", ["Osmotic demyelination", "Hypokalemia only", "Heart failure"], "Water rushes into adapted neurons and swells them.", 2),
        q("How often should sodium be checked early in hypernatremia treatment?", "Every 2-3 hours", ["Once a day", "Every 12 hours", "Every week"], "Early frequent checks catch overcorrection.", 2)
      ],
      apply: [
        q("A 92-year-old found alone after 3 days has BP 88/40, HR 112, dry cracked lips, confusion and Na 153 with pyuria. What do you give first?", "0.9% NS to restore his blood pressure", ["D5W at a high rate", "Free water by mouth only", "3% saline"], "Hypotension comes first; then slowly replace free water.", 2),
        q("A tube-fed woman lost her IV for over a day; she's normotensive with Na 162. How do you correct her?", "Replace free water slowly over about 48 hours", ["NS bolus", "Drop sodium to 140 in 6 hours", "Fluid restriction"], "Free water fixes the deficit; slow avoids cerebral edema.", 2),
        q("A hypernatremic man's sodium drops from 160 to 146 in 12 hours and he seizes. Why?", "Too-rapid correction caused cerebral edema", ["Osmotic demyelination", "Hypoglycemia", "Undercorrection"], "Neurons swell when water rushes back in.", 2),
        q("After pituitary surgery a man makes liters of dilute urine and his sodium rises. What is the cause?", "Central diabetes insipidus", ["SIADH", "Osmotic diuresis", "Cerebral salt wasting"], "No ADH means the collecting duct can't keep water.", 0),
        q("An elderly nursing-home resident with Na 152 is just 'a little off'. How seriously should you take it?", "Very: any mental status change in elders is ominous", ["Not at all, it's age", "Only if she has a fever", "Only if Na is above 170"], "Elders present atypically, so subtle confusion matters.", 1),
        q("A hypernatremic patient's sodium is 158. What is the most it should fall in the first day?", "To about 146-148", ["To 140", "To 130", "To 155 only"], "The cap is 10-12 mEq/L per day.", 2)
      ]
    },
    /* ------------------------------------------------------------ 16 */
    {
      id: "16-review-the-pathophysiology-of-and-etiologies",
      title: "16. SIADH vs cerebral salt wasting",
      description: "Review the pathophysiology of and etiologies of SIADH and contrast SIADH to cerebral salt wasting.",
      cards: [
        { title: "SIADH: what goes wrong", highYield: true, html:
          "<p>ADH is secreted <b>without the normal stimulus</b> (not high osmolality, not low BP). Water is retained; once ECF expands, the body <b>stops reabsorbing sodium</b> to stay euvolemic → an <b>inappropriately concentrated urine with sodium in it</b>.</p>" +
          "<p>Lab picture: <b>euvolemic hypotonic</b> hyponatremia: Na &lt; 135, osm &lt; 280, normal volume status, urine <b>not maximally dilute</b> and <b>contains sodium</b>, low BUN and uric acid.</p>" },
        { title: "SIADH causes", highYield: true, html:
          "<ul><li><b>Paraneoplastic</b>: carcinomas (lung, pancreas, prostate, renal)</li>" +
          "<li><b>Reset osmostat</b>: threshold lowered so ADH flows at normal osmolality (elderly, TB, malnutrition)</li>" +
          "<li><b>Major surgery / cardiac cath</b> (especially abdominal; likely pain), <b>pain</b> in general</li>" +
          "<li><b>Drugs</b> that ↑ ADH: <b>SSRIs, TCAs</b>, chemotherapy, <b>carbamazepine (Tegretol)</b>, <b>ecstasy</b>, neuroleptics. Drugs that potentiate ADH: carbamazepine, <b>cyclophosphamide</b>, <b>NSAIDs</b>, <b>amiodarone</b></li>" +
          "<li><b>Transsphenoidal pituitary surgery</b>: late, worst on <b>POD 6-7</b></li>" +
          "<li><b>Pulmonary</b> disease (pneumonia), CNS disease</li>" +
          "<li>Others: hypothyroidism, adrenal insufficiency, HIV, exogenous <b>DDAVP</b>, genetic</li></ul>" +
          "<p>Treatment: <b>1</b> fix reversible causes → <b>2</b> fluid restrict → <b>3</b> salt tablets with meals (then urea or a vaptan if needed).</p>" },
        { title: "SIADH vs cerebral salt wasting", highYield: true, html:
          "<table><tr><th></th><th>SIADH</th><th>Cerebral salt wasting</th></tr>" +
          "<tr><td>Problem</td><td>Too much ADH, water retained</td><td>Kidney <b>wastes sodium</b> (poor proximal tubule reabsorption, mechanism unclear)</td></tr>" +
          "<tr><td>Setting</td><td>Many (cancer, drugs, lungs, pain)</td><td>After a <b>CNS event, especially SAH</b>; can happen without one (\"renal salt wasting\")</td></tr>" +
          "<tr><td>Volume</td><td><b>Euvolemic</b></td><td><b>Hypovolemic</b>: hypotension, poor turgor</td></tr>" +
          "<tr><td>Urine Na</td><td>High</td><td>High</td></tr>" +
          "<tr><td>Treatment</td><td><b>Fluid restriction</b>, salt tabs</td><td><b>Isotonic saline</b> (sometimes 3%), <b>not</b> water restriction; salt tabs chronically</td></tr></table>" +
          "<p>Key: both have high urine sodium; <b>volume status</b> tells them apart, and the treatments are opposite.</p>" }
      ],
      test: [
        q("What defines SIADH?", "ADH secreted without an appropriate osmotic or volume stimulus", ["Too little ADH", "Aldosterone excess", "Renal sodium wasting after SAH"], "ADH is released when the body doesn't need it.", 0),
        q("What is the volume status in SIADH?", "Euvolemic", ["Hypovolemic", "Hypervolemic with edema", "It varies daily"], "The kidney sheds sodium to keep volume normal.", 0),
        q("Why does SIADH urine contain sodium?", "Once ECF expands the body stops reabsorbing sodium", ["The kidney is damaged", "Diuretics are always involved", "Aldosterone is high"], "Mild expansion turns off sodium retention.", 0),
        q("Which cancers cause paraneoplastic SIADH?", "Lung, pancreas, prostate and renal carcinomas", ["Melanoma only", "Basal cell carcinoma", "Lymphoma only"], "These tumors can secrete ADH.", 1),
        q("What is a reset osmostat?", "The threshold for ADH is lowered so it is released at normal osmolality", ["ADH stops completely", "The kidney ignores ADH", "Thirst is lost"], "The sensor settles on a lower normal.", 1),
        q("Which antiseizure drug causes SIADH?", "Carbamazepine (Tegretol)", ["Levetiracetam (Keppra)", "Lamotrigine", "Gabapentin"], "It both increases and potentiates ADH.", 1),
        q("Which drug class of antidepressants causes SIADH?", "SSRIs", ["MAOIs only", "Bupropion", "Mirtazapine"], "SSRIs increase ADH release.", 1),
        q("Which drugs potentiate ADH action?", "Carbamazepine, cyclophosphamide, NSAIDs, amiodarone", ["Furosemide and HCTZ", "Lithium and demeclocycline", "Insulin and metformin"], "They boost the kidney's response to ADH.", 1),
        q("When does SIADH peak after transsphenoidal pituitary surgery?", "POD 6-7", ["POD 1", "Immediately in the OR", "After 3 months"], "ADH leaks late from the injured posterior pituitary.", 1),
        q("What are the three steps of SIADH treatment?", "Fix the cause, fluid restrict, then salt tablets", ["NS, 3% saline, dialysis", "Loop diuretic, vaptan, NS", "D5W, insulin, potassium"], "Remove the stimulus, limit water, add solute.", 1),
        q("What causes cerebral salt wasting?", "Poor proximal tubule sodium reabsorption after a CNS event", ["Too much ADH", "Too much aldosterone", "Low cortisol"], "The kidney wastes sodium after brain injury.", 2),
        q("Which CNS event is classically linked to cerebral salt wasting?", "Subarachnoid hemorrhage", ["Migraine", "Bell's palsy", "Multiple sclerosis"], "SAH is the textbook trigger.", 2),
        q("What is the volume status in cerebral salt wasting?", "Hypovolemic", ["Euvolemic", "Hypervolemic", "Normal with edema"], "Sodium loss drains volume.", 2),
        q("What is the treatment of choice for cerebral salt wasting?", "Isotonic saline", ["Water restriction", "Tolvaptan", "Loop diuretics"], "They need salt and volume back, the opposite of SIADH.", 2)
      ],
      apply: [
        q("A 64-year-old smoker with a lung mass has Na 122, is euvolemic and has concentrated urine with Na 70. What is the diagnosis?", "SIADH from paraneoplastic ADH", ["Cerebral salt wasting", "Psychogenic polydipsia", "Hypovolemia"], "Euvolemic, concentrated salty urine plus lung cancer.", 1),
        q("Five days after a subarachnoid hemorrhage, a patient has Na 126, low BP, poor skin turgor and high urine Na. What is the diagnosis and treatment?", "Cerebral salt wasting; isotonic saline", ["SIADH; fluid restriction", "DI; desmopressin", "Hypervolemia; furosemide"], "Hypovolemia with salt wasting after SAH points to CSW.", 2),
        q("A woman started on sertraline 2 weeks ago has Na 127 and is euvolemic. What is the first step?", "Stop or change the SSRI", ["Start tolvaptan", "Give NS", "Give 3% saline"], "Removing the drug is step one in SIADH.", 1),
        q("Six days after transsphenoidal surgery a man's sodium falls to 126. What is the likely cause?", "Late SIADH from ADH leaking from the injured pituitary", ["Central DI", "Cerebral salt wasting", "Hypothyroidism"], "SIADH after pituitary surgery peaks on POD 6-7.", 1),
        q("A neurosurgical patient with hyponatremia is being fluid restricted, but she is orthostatic and her urine Na is high. What mistake might be happening?", "She may have cerebral salt wasting, which restriction worsens", ["Nothing, restriction is right", "She needs a vaptan", "She needs furosemide"], "Volume depletion points to CSW, which needs saline not restriction.", 2),
        q("A 75-year-old man with TB has stable Na 129 that never changes despite treatment. Which SIADH cause fits?", "Reset osmostat", ["Paraneoplastic", "Ecstasy", "DDAVP"], "His osmostat has settled at a new lower normal.", 1)
      ]
    }
  ];
})();
