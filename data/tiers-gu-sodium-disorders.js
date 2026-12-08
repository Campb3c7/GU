/* GU Tiers: Sodium Disorders (Gulczinski, 145 slides), all three tiers, story format.
   Facts follow source-material/text/sodium-disorders.md; anything not in the deck is marked "(standard teaching)".
   Patients are the deck's own (Hugh, Ivan, Cleo, Connie, Jerry, Anne, Joe, Tina, Yousef, Sally). Numbers are tested only
   where the LOs ask (correction rates, sodium bands, osmolality cutoffs, the 3% bolus). Drugs by generic AND brand.
   Chunk ids are progress keys and question order is too: never rename a chunk, only append pages and questions. */
(function () {
  "use strict";
  var T = window.GU_TIERS;
  if (!T) return;
  var D = "na";
  function Q(prompt, answer, wrong, why) { return { prompt: prompt, answer: answer, wrong: wrong, why: why }; }
  function mn(x) { return '<div class="box-mnemonic"><span class="lbl">Memory hook</span>' + x + "</div>"; }
  function std(x) { return '<div class="box-fix"><span class="lbl">Standard teaching</span>' + x + "</div>"; }

  /* =============================== TIER 1 · FOUNDATIONS =============================== */
  T.units["t1|sodium-disorders"] = { chunks: [
    { id: "na-boxes", title: "Three boxes of water", goal: "Body water is 50-60% of weight: 2/3 inside cells, 1/3 outside. Outside splits 75% interstitial, 25% in vessels (boxes 1 : 3 : 8). The vessel wall passes water and sodium; the cell membrane passes only water. So salt water stays outside cells, and free water goes everywhere.",
      pages: [
        { title: "1 : 3 : 8", fig: { type: "slide", deck: D, n: 2 },
          html: "<p>Picture three boxes: <strong>1</strong> the blood vessels, <strong>3</strong> the interstitium, <strong>8</strong> the cells. Everything you add or remove goes through box 1, and all three sit at the same osmolality (about 300).</p>" },
        { title: "Two different walls", fig: { type: "vs", a: ["Vessel wall", "good", ["Water crosses", "Sodium crosses", "Protein stays in"]], b: ["Cell membrane", "warn", ["Water crosses", "Sodium stays out", "Only water moves"]] },
          html: "<p>That one difference decides where every IV fluid goes.</p>" },
        { title: "Water vs salt water", fig: { type: "bars", items: [["Free water (D5W) left in vessels", 8, "~8%", "bad"], ["NS or LR left in vessels", 25, "25%", "good"]], note: "Isotonic fluid fills the ECF; free water spreads into cells" },
          html: "<p>Drink 1200 mL of water and only about 1/12 stays in the blood; most goes into cells. A liter of NS stays outside cells, so a quarter stays in the vessels.</p>" }
      ],
      remember: ["Water 50-60% of weight; ICF 2/3, ECF 1/3; ECF = 75% interstitial, 25% vascular.", "Vessel wall: water + Na. Cell membrane: water only.", "Free water goes everywhere; isotonic saline stays in the ECF."],
      check: [
        Q("What share of the extracellular fluid is inside blood vessels?", "About a quarter", ["About three quarters", "About half", "Almost all of it"], "The ECF is 75% interstitial and 25% intravascular."),
        Q("Which membrane does sodium NOT cross freely?", "The cell membrane", ["The capillary wall", "Both cross freely", "Neither: sodium crosses nothing"], "Sodium is confined to the extracellular space."),
        Q("Where does most of a liter of drunk water end up?", "Inside cells", ["In the vessels", "In the urine immediately", "In the interstitium only"], "Free water spreads by compartment size and cells are the biggest box.")
      ],
      bank: [Q("Why does isotonic saline stay outside the cells?", "Its sodium can't cross the cell membrane, so its water stays with it", ["It is hypotonic", "Cells pump water out", "Protein holds it in cells"], "Water follows the sodium that has to stay extracellular.")] },

    { id: "na-dials", title: "Two dials: RAAS for volume, ADH for water", goal: "Volume is defended by RAAS: aldosterone at the distal tubule keeps sodium (water follows) and loses K and H. Osmolality is defended by ADH from the posterior pituitary: it keeps free water only at the collecting duct. Baroreceptors sense volume; osmoreceptors in the third ventricle sense osmolality. A 10% volume loss releases ADH no matter what the osmolality is.",
      pages: [
        { title: "Two thermostats", fig: { type: "slide", deck: D, n: 4 },
          html: "<p><strong>Volume</strong> → RAAS. <strong>Osmolality</strong> → ADH. ADH can also defend volume in extreme situations, and that is where hyponatremia starts.</p>" },
        { title: "Who keeps what", fig: { type: "grid", cols: ["", "Aldosterone", "ADH"], rows: [["Sensor", "Baroreceptors", "Osmoreceptors (3rd ventricle)"], ["Acts at", "Distal tubule", "Collecting duct"], ["Keeps", "Sodium (water follows)", "Free water only"], ["Loses", "K⁺ and H⁺", "Nothing"]], hiCol: 2 },
          html: "<p>ADH makes the urine concentrated and the plasma dilute. Both hormones also stimulate thirst.</p>" },
        { title: "Volume beats osmolality", fig: { type: "flow", steps: ["Volume falls ≥ 10%", "Baroreceptors fire", "ADH released", "Water kept even if Na is low"], hi: 2 },
          html: "<p>That's how a vomiting patient ends up <strong>hyponatremic</strong>: ADH keeps every sip of water to protect volume.</p>" }
      ],
      remember: ["RAAS = volume (sodium); ADH = osmolality (free water).", "Aldosterone: distal tubule. ADH: collecting duct.", "≥ 10% volume loss → ADH regardless of osmolality."],
      check: [
        Q("Which hormone keeps free water only?", "ADH", ["Aldosterone", "Renin", "ANP"], "ADH opens water channels in the collecting duct without moving salt."),
        Q("Which hormone keeps sodium and loses potassium?", "Aldosterone", ["ADH", "Cortisol", "Insulin"], "Aldosterone trades K⁺ and H⁺ for Na⁺ at the distal tubule."),
        Q("Why does a patient who loses a lot of volume keep water despite a low sodium?", "Big volume loss triggers ADH regardless of osmolality", ["Aldosterone blocks ADH", "Osmoreceptors sense high osmolality", "The kidney stops working"], "Perfusion is protected before osmolality.")
      ],
      bank: [Q("Where are the osmoreceptors that trigger ADH?", "The third ventricle of the brain", ["The carotid sinus", "The juxtaglomerular apparatus", "The adrenal cortex"], "Hypothalamic osmoreceptors sense blood osmolality.")] },

    { id: "na-ecv", title: "Swollen but dry: the low ECV trap", goal: "The effective circulating volume is what the baroreceptors feel. In HFrEF, cirrhosis and nephrotic syndrome, fluid hides in the third space (edema, ascites, effusions), so ECF is high but ECV is low. The kidney reads that as hypovolemia, turns on RAAS and ADH, retains more, and the disease worsens: cardiorenal and hepatorenal syndromes.",
      pages: [
        { title: "Where the fluid hides", fig: { type: "body", pins: [["lungs", "Pleural effusion", "bad"], ["liver", "Ascites", "bad"], ["legs", "Edema", "bad"]] },
          html: "<p>Third-spaced fluid is in the body but not in the arteries. <strong>HFrEF</strong> pushes it out with high hydrostatic pressure; <strong>cirrhosis</strong> and <strong>nephrotic syndrome</strong> lose the albumin that holds it in.</p>" },
        { title: "The vicious cycle", fig: { type: "cycle", nodes: ["Weak heart or low albumin", "Fluid to third space", "Low ECV", "RAAS + ADH", "Retain Na and water"], center: "worse each lap" },
          html: "<p>The kidney sees any hypoperfusion as volume depletion. Its fix makes the patient wetter: <strong>hypervolemic but intravascularly dry</strong>.</p>" }
      ],
      remember: ["ECV = what the arteries feel; usually tracks ECF.", "HFrEF, cirrhosis, nephrotic: high ECF, low ECV.", "Kidney retains → more third spacing → cardiorenal/hepatorenal."],
      check: [
        Q("In cirrhosis with ascites, what do the kidneys sense?", "A low effective circulating volume", ["Volume overload", "High osmolality", "Normal perfusion"], "Belly fluid doesn't fill the arteries."),
        Q("How does nephrotic syndrome push fluid out of the vessels?", "Lost albumin lowers oncotic pressure", ["Congestion raises venous pressure", "Too much sodium enters cells", "ADH is suppressed"], "Without protein, water leaks into tissues."),
        Q("What does the kidney's response do in cardiorenal syndrome?", "Worsens the heart failure", ["Cures the heart failure", "Has no effect", "Causes hypernatremia"], "Retained fluid loads the failing heart.")
      ],
      bank: [Q("Which three diseases have a high ECF with a low ECV?", "HFrEF, cirrhosis and nephrotic syndrome", ["Dehydration, diarrhea and burns", "SIADH, polydipsia and potomania", "DI, HHS and fever"], "All three hide fluid in the third space.")] },

    { id: "na-hypovol", title: "Hypovolemia: spot it and fill it", goal: "Hypovolemia = negative fluid balance. Most vulnerable: infants, the very elderly, people with volume-losing conditions. Exam goes alert → lethargic → obtunded, BP normal → orthostatic → low, urine decreased → oliguria → anuria. Fix with oral rehydration solution; if hypotensive, NS or LR.",
      pages: [
        { title: "Who gets dry", fig: { type: "tiles", items: [["👶", "Infants", "fast losses, can't ask"], ["👴", "Very elderly", "less thirst, less access"], ["🩺", "Volume-losing disease", "DM, CF, CKD, hyperthyroid"]] },
          html: "<p>Anyone can become hypovolemic, but these groups get there faster and get sicker.</p>" },
        { title: "Mild to severe", fig: { type: "ladder", steps: [["Mild", "Alert, tacky membranes, normal BP, less urine", "ok"], ["Moderate", "Lethargic, dry, orthostatic, thready pulse, oliguria", "warn"], ["Severe", "Obtunded, parched, low BP, refill > 4 s, anuria", "bad"]], hi: 1 },
          html: "<p>Infants add <strong>tears</strong> (decreased → absent), <strong>eyes</strong> (sunken → very sunken) and <strong>fontanel</strong> (depressed → sunken).</p>" },
        { title: "What to give", fig: { type: "vs", a: ["Mild, drinking", "good", ["Oral rehydration solution", "Pedialyte, Infalyte", "Not juice or soda"]], b: ["Hypotensive", "bad", ["0.9% NS or LR", "Stays in the ECF", "Restores perfusion"]] },
          html: "<p>Juice, ginger ale and broth have too much sugar and too little sodium. A dry patient with a normal sodium and normal BP can get a <strong>hypotonic</strong> fluid instead.</p>" }
      ],
      remember: ["Infants, elders, volume-losing diseases.", "Moderate = lethargic + orthostatic; severe = obtunded + hypotensive + anuric.", "ORS first; hypotensive → NS or LR."],
      check: [
        Q("Which blood pressure finding marks moderate (not mild) hypovolemia?", "Orthostatic changes", ["Normal lying and standing", "Low BP lying down", "Hypertension"], "Moderate hypovolemia unmasks itself on standing."),
        Q("A dry toddler can drink. Which fluid is best?", "An oral rehydration solution", ["Apple juice", "Ginger ale", "Plain broth"], "ORS has the right sodium and sugar."),
        Q("Which IV fluid fits a hypotensive dehydrated patient?", "0.9% NS or lactated Ringer's", ["D5W", "Half normal saline", "3% saline"], "Isotonic fluid stays in the ECF.")
      ],
      bank: [Q("Which infant sign marks severe (not moderate) dehydration?", "Absent tears", ["Decreased tears", "Normal fontanel", "Slightly sunken eyes"], "Tears are decreased in moderate and absent in severe dehydration.")] },

    { id: "na-hypona-brain", title: "Low sodium swells the brain", goal: "Hyponatremia = Na < 135. Whatever the cause, symptoms are neurologic: water moves into neurons. Acute: 125-130 nausea, 115-125 headache and confusion, < 115 seizures and arrest. Speed matters as much as level. Over about 48 h the brain adapts by extruding osmolytes, so chronic hyponatremia can look 'asymptomatic'.",
      pages: [
        { title: "Water rushes in", fig: { type: "flow", steps: ["Serum Na falls", "Water moves into neurons", "Cerebral edema", "Symptoms"], hi: 2 },
          html: "<p>Neurons are the cells most sensitive to volume and osmolality change, inside a skull with no room to swell.</p>" },
        { title: "Acute symptoms by level", fig: { type: "meter", label: "Acute serum sodium", value: 118, unit: "mEq/L", min: 105, max: 140, bands: [[115, "Seizures, arrest", "bad"], [125, "Headache, confusion", "warn"], [130, "Nausea, malaise", "warn"], [140, "Fine", "ok"]] },
          html: "<p>The same number is far more dangerous if it fell in hours than over weeks.</p>" },
        { title: "Chronic: the brain adapts", fig: { type: "slide", deck: D, n: 54 },
          html: "<p>Swelling pushes ECF into the CSF; then neurons dump osmolytes (amino acids, carbohydrates) and shrink back. Chronic hyponatremia gives <strong>gait problems, forgetfulness, cramps</strong>, even at 115-120.</p>" }
      ],
      remember: ["Na < 135; symptoms are neurologic (cerebral edema).", "Acute: 125-130 nausea · 115-125 confusion · < 115 seizures.", "Chronic (> 48 h): osmolytes out, vague symptoms."],
      check: [
        Q("Why are hyponatremia symptoms neurologic?", "Water moves into neurons and the brain swells", ["Sodium poisons nerves", "The spinal cord shrinks", "ADH damages the brain"], "Neurons are the most osmotically sensitive cells."),
        Q("What acute sodium range brings seizures and respiratory arrest?", "Below 115", ["125-130", "130-135", "135-145"], "The lowest band brings the worst symptoms."),
        Q("Why can chronic hyponatremia look asymptomatic?", "Neurons extrude osmolytes and shrink back", ["The brain stops needing sodium", "The lab is falsely low", "ADH protects the brain"], "Adaptation limits brain swelling.")
      ],
      bank: [Q("Besides the sodium level, what most shapes hyponatremia symptoms?", "How fast the sodium fell", ["The patient's height", "The potassium level", "The time of day"], "Fast drops give no time to adapt.")] },

    { id: "na-three-steps", title: "Three steps to any hyponatremia", goal: "Order serum Na, serum osm, urine Na and urine osm. Step 1: Na < 135. Step 2: serum osm > 295 hypertonic, 280-295 isotonic, < 280 hypotonic. Step 3 (hypotonic only): volume status, hypovolemic, euvolemic or hypervolemic. Most hyponatremia is a water problem, not a sodium problem.",
      pages: [
        { title: "Four labs", fig: { type: "labs", title: "Hyponatremia work-up", rows: [["Serum Na", "135-145", "ok", "diagnoses it"], ["Serum osm", "280-295", "ok", "sorts the type"], ["Urine Na", "about 20", "ok", "salt kept or lost?"], ["Urine osm", "50-1200", "ok", "dilute or concentrated?"]] },
          html: "<p>What should a hyponatremic kidney do? Make <strong>maximally dilute urine</strong> with little sodium. If it doesn't, ADH is on.</p>" },
        { title: "The tree", fig: { type: "slide", deck: D, n: 60 },
          html: "<p><strong>Osmolality first</strong>, then <strong>volume</strong> for the hypotonic branch, then <strong>urine Na</strong> for the hypovolemic branch (&lt; 10 gut, &gt; 20 kidney).</p>" }
      ],
      remember: ["Labs: serum Na, serum osm, urine Na, urine osm.", "Osm > 295 hypertonic · 280-295 isotonic · < 280 hypotonic.", "Hypotonic → volume status: hypo, eu, hyper."],
      check: [
        Q("A patient has Na 127. Which lab do you need next to sort the type?", "Serum osmolality", ["Serum potassium", "Brain CT", "Hemoglobin"], "Tonicity is step two."),
        Q("Serum osm 286 with Na 126 is which type?", "Isotonic hyponatremia", ["Hypertonic hyponatremia", "Hypotonic hyponatremia", "Hypernatremia"], "280-295 is the isotonic band."),
        Q("When is volume status the deciding step?", "In hypotonic hyponatremia", ["In hypertonic hyponatremia", "In isotonic hyponatremia", "Never"], "Only the hypotonic branch splits by volume.")
      ],
      bank: [Q("Most hyponatremia is an imbalance of what?", "Water", ["Sodium", "Potassium", "Glucose"], "Retained or excess water dilutes the sodium.")] },

    { id: "na-danger", title: "Danger first: who needs 3% saline", goal: "Severe symptoms (seizures, obtundation, respiratory arrest) or a rapidly falling sodium → 100 mL of 3% saline over 10 minutes, recheck in 1-2 h, up to two more boluses. Goal: raise Na 4-6 mEq/L, never more than 8 in 24 h. Everyone else gets slow, cause-based treatment.",
      pages: [
        { title: "Jerry", fig: { type: "patient", icon: "🧑", name: "Jerry, 18", line: "Frat retreat, 'on something', drinking water nonstop, now barely responsive", chips: [["Na", "118", "bad"], ["Pupils", "dilated", "warn"], ["CT head", "non-acute", "ok"]] },
          html: "<p>Ecstasy drives thirst and ADH. Severe symptoms + low sodium = <strong>3% saline now</strong>.</p>" },
        { title: "The bolus", fig: { type: "flow", steps: ["100 mL 3% over 10 min", "Recheck Na in 1-2 h", "Repeat up to 2 more", "Stop at +4-6"], hi: 0 },
          html: "<p>3% saline is 513 mmol/L of sodium: a small squirt lifts sodium a lot. It's for getting out of danger, not for fixing the number.</p>" }
      ],
      remember: ["3% only for severe symptoms or a falling sodium.", "100 mL over 10 min; up to 2 more; check hourly.", "Goal +4-6 mEq/L, then slow."],
      check: [
        Q("Which patient needs 3% saline now?", "A seizing patient with Na 116", ["A chronic asymptomatic Na of 128", "Hypervolemic Na 131", "Hyperglycemia with Na 129"], "Severe symptoms need urgent partial correction."),
        Q("How is the urgent 3% dose given?", "100 mL over 10 minutes", ["1 L over 1 hour", "500 mL IV push", "Slow drip over 2 days"], "A small bolus gives a quick, controlled rise."),
        Q("How far should urgent therapy raise the sodium?", "4-6 mEq/L", ["To 140", "10-15 mEq/L", "1 mEq/L"], "Just enough to get out of danger.")
      ],
      bank: [Q("Besides severe symptoms, what else is an indication for 3% saline?", "A rapidly falling sodium", ["Any sodium below 135", "Hypervolemia", "Hyperglycemia"], "A falling sodium is about to cause symptoms.")] },

    { id: "na-speed", title: "Slow down: correction limits and ODS", goal: "Correct at about 0.5 mEq/L/h: max 8 (to 10) in the first 24 h and < 18 in 48 h. Check sodium about every 4 h. Too fast in chronic hyponatremia → osmotic demyelination syndrome (central pontine myelinolysis) 2-6 days later: dysarthria, dysphagia, paralysis, coma. Treat by re-lowering with D5W; prevention is everything.",
      pages: [
        { title: "Speed limits", fig: { type: "bars", items: [["Max in 24 h", 44, "8-10", "warn"], ["Max in 48 h", 100, "< 18", "warn"], ["Urgent 3% goal", 28, "+4-6", "good"]], note: "mEq/L rise in serum sodium" },
          html: "<p>Patients correct faster than you expect: <strong>low-ball</strong> the target and check often.</p>" },
        { title: "Awake, then gone", fig: { type: "slide", deck: D, n: 125 },
          html: "<p>Women with post-op seizures were corrected fast, woke up, then slid into coma days later. That delay is the trap of <strong>ODS</strong>.</p>" },
        { title: "Who is at risk", fig: { type: "tiles", items: [["♀", "Pre-menopausal women", ""], ["🍺", "Alcoholic, malnourished", ""], ["🫁", "Liver disease", ""], ["⬇", "Na < 105", ""]] },
          html: "<p>Treatment: <strong>re-lower the sodium with D5W</strong>; MRI can stay normal for up to 4 weeks.</p>" }
      ],
      remember: ["0.5/h; ≤ 8-10 in 24 h; < 18 in 48 h.", "ODS 2-6 days later: dysarthria, dysphagia, paralysis.", "Risk: young women, alcohol, malnutrition, liver, Na < 105."],
      check: [
        Q("A sodium of 114 at noon should be no higher than what the next noon?", "About 122", ["135", "128", "114"], "The 24-hour limit is about 8 mEq/L."),
        Q("When do ODS symptoms appear?", "2-6 days after correction", ["Within minutes", "Before correction", "After a year"], "The delay makes it easy to miss."),
        Q("How is ODS treated?", "Re-lower the sodium with D5W", ["Give more 3% saline", "Start a vaptan", "Restrict fluid further"], "Bringing sodium back down may limit the damage.")
      ],
      bank: [Q("What is another name for osmotic demyelination syndrome?", "Central pontine myelinolysis", ["Cerebral salt wasting", "Reset osmostat", "Wernicke encephalopathy"], "The pons is the classic site.")] },

    { id: "na-hyperna", title: "Hypernatremia: lost water", goal: "Hypernatremia is usually water loss: osmotic diuresis (HHS), insensible losses, diabetes insipidus, or someone who can't reach water. Signs: tachycardia, low BP, delirium, hyperthermia, coma. Hypotensive? NS first. Then free water slowly: ≤ 0.5 mEq/L/h and ≤ 10-12 per day over about 48 h, or cerebral edema and seizures follow.",
      pages: [
        { title: "Yousef", fig: { type: "monitor", bp: "88/40", hr: "112", uo: "low", extra: [["Na", "153", "mEq/L"], ["T", "99.7", "°F"]] },
          html: "<p>Yousef, 92, alone for 3 days, dry cracked lips, a little confused, pyuria. No access to water plus illness = <strong>hypernatremia</strong>.</p>" },
        { title: "BP first, then water", fig: { type: "flow", steps: ["Hypotensive?", "0.9% NS", "Then free water (D5W)", "≤ 10-12 per day"], hi: 1 },
          html: "<p>It's more important to raise the blood pressure than to correct the sodium. Then go slowly: rushing water into adapted neurons causes <strong>cerebral edema and seizures</strong>.</p>" }
      ],
      remember: ["Causes: osmotic diuresis, insensible losses, DI, no access to water.", "Hypotensive → NS first; then free water.", "≤ 0.5/h, ≤ 10-12 per day; too fast → cerebral edema."],
      check: [
        Q("What usually causes hypernatremia?", "Water loss", ["Salt gain", "Too much ADH", "Too much aldosterone"], "Most patients have lost free water."),
        Q("Yousef has BP 88/40 and Na 153. What comes first?", "0.9% NS for his blood pressure", ["D5W wide open", "Fluid restriction", "3% saline"], "BP comes before the sodium."),
        Q("What does too-rapid correction of hypernatremia cause?", "Cerebral edema and seizures", ["Osmotic demyelination", "Hyperkalemia", "Diabetes insipidus"], "Water rushes into adapted neurons.")
      ],
      bank: [Q("What is the daily limit for lowering a high sodium?", "10-12 mEq/L", ["8 mEq/L in 6 h", "20 mEq/L", "No limit"], "Slow correction over about 48 h protects the brain.")] }
  ] };

  /* =============================== TIER 2 · STANDARD DETAILS =============================== */
  T.units["t2|sodium-disorders"] = { chunks: [
    { id: "na-hypovol-causes", title: "Four ways to lose volume", goal: "Renal loss (osmotic diuresis, diuretics, tubular disease, adrenal insufficiency, nephrogenic DI), extra-renal loss (insensible, GI), decreased intake (nausea, odynophagia, no thirst, no access) and fluid shift (ascites, effusions, capillary leak from burns, sepsis, pancreatitis, bowel obstruction). Labs: hemoconcentration, ↑ BUN, ± ↑ Cr, lactate.",
      pages: [
        { title: "Sort by mechanism", fig: { type: "quad", x: ["Lost", "Not taken in / moved"], y: ["Kidney", "Elsewhere"], cells: [["Renal loss", "DM, diuretics, ATN, adrenal, DI", "bad"], ["Fluid shift", "ascites, burns, sepsis, SBO", "warn"], ["Extra-renal loss", "fever, sweat, vomiting, diarrhea", "bad"], ["Low intake", "nausea, odynophagia, no thirst", "warn"]] },
          html: "<p>The shift group is the tricky one: the patient can be swollen yet <strong>intravascularly dry</strong>.</p>" },
        { title: "The history that finds it", fig: { type: "tiles", items: [["🍼", "Formula mixing", "wrong water-to-powder"], ["✈️", "Travel", "traveler's diarrhea"], ["💊", "Recent antibiotics", "C. difficile"], ["⚖️", "Weight now vs before", "size of the loss"]] },
          html: "<p>Also intake, urine (last wet diaper), stools, emesis, sick contacts and daycare, and comorbidities like CF, DM, hyperthyroidism and CKD.</p>" }
      ],
      remember: ["Renal · extra-renal · low intake · fluid shift.", "Capillary leak: burns, sepsis, ischemia, pancreatitis.", "Labs: ↑ H&H, ↑ BUN, ± ↑ Cr, lactate."],
      check: [
        Q("Adrenal insufficiency causes hypovolemia by which mechanism?", "Renal loss", ["Insensible loss", "Fluid shift", "Decreased intake"], "Without aldosterone the kidney wastes salt and water."),
        Q("A small bowel obstruction drains the circulation by which mechanism?", "Fluid shift into the gut", ["Renal loss", "Insensible loss", "Osmotic diuresis"], "Fluid pools in the obstructed bowel."),
        Q("Which history clue points to C. difficile as the cause of dehydration?", "Recent antibiotics", ["Recent travel", "Daycare attendance", "Formula mixing"], "Antibiotics set up C. difficile colitis.")
      ],
      bank: [Q("Fever and fast breathing cause which kind of fluid loss?", "Insensible losses", ["Renal losses", "Fluid shift", "Osmotic diuresis"], "Water evaporates from skin and lungs.")] },

    { id: "na-fluids", title: "The IV fluids, side by side", goal: "NS: Na 154, Cl 154, osm 310. LR: Na 130, Cl 109, K 4, osm 275. Both stay in the ECF (25% intravascular). D5W: dextrose is metabolized at once, so it is free water (8.3% stays). Hypotensive → NS or LR; normal Na and BP → hypotonic fluid. Hypervolemia: 2 g Na, diuretics, 1200-1800 mL/day.",
      pages: [
        { title: "What's in the bag", fig: { type: "grid", cols: ["Fluid", "Na", "Other", "Stays in vessels"], rows: [["0.9% NS", "154", "Cl 154, osm 310", "25%"], ["LR", "130", "Cl 109, K 4, osm 275", "25%"], ["D5W", "0", "free water", "8.3%"], ["3% saline", "513", "osm 1,025", "a small squirt"]], hiCol: 3 },
          html: "<p>The slide calls LR a colloid; it's a crystalloid.</p>" + std("Lactated Ringer's is a balanced crystalloid.") },
        { title: "Too much: hypervolemia", fig: { type: "tiles", items: [["🧂", "2 g sodium/day", "less salt in"], ["💧", "1200-1800 mL/day", "all sources"], ["💊", "Diuretics", "block Na reabsorption"]] },
          html: "<p>Every diuretic blocks tubular sodium reabsorption; water follows. Loops (thick ascending limb) are the strongest; thiazides (DCT) the most used; spironolactone, amiloride and triamterene spare potassium.</p>" }
      ],
      remember: ["NS 154/154/310; LR 130/109/K 4/275; both 25% intravascular.", "D5W = free water, 8.3% stays.", "Hypervolemia: 2 g Na, 1200-1800 mL, diuretics."],
      check: [
        Q("Which IV fluid contains potassium?", "Lactated Ringer's", ["0.9% NS", "D5W", "3% saline"], "LR has 4 mEq/L of potassium."),
        Q("Why does D5W act like free water?", "The dextrose is metabolized right away", ["It contains 154 of sodium", "It is a colloid", "It stays in the vessels"], "Only water is left once the sugar is used."),
        Q("Which diuretics are the strongest?", "Loop diuretics", ["Thiazides", "Spironolactone", "Acetazolamide"], "They block Na-K-2Cl in the thick ascending limb.")
      ],
      bank: [Q("What daily fluid limit does the deck use for hypervolemia?", "1200-1800 mL from all sources", ["3-4 L", "500 mL", "No limit"], "The limit counts every liquid taken in.")] },

    { id: "na-hypertonic-iso", title: "Hugh and Ivan: hypertonic and isotonic", goal: "Hypertonic (osm > 295): an extra osmole (glucose, mannitol) pulls water out of cells and dilutes sodium. Corrected Na = Na + 2 × (glucose − 100)/100; treat the glucose. Isotonic (osm 280-295): absorbed sodium-free glycine/sorbitol irrigation during TURP, hysteroscopy or laparoscopy; treat with 0.9% NS.",
      pages: [
        { title: "Hugh", fig: { type: "patient", icon: "🍦", name: "Hugh Chocosundae", line: "Type 2 diabetic, rarely on his diet", chips: [["Glucose", "400", "bad"], ["Na", "130", "warn"], ["β-OHB", "negative", "ok"]] },
          html: "<p>Corrected Na = 130 + 2 × (400 − 100)/100 = <strong>136</strong>. His sodium is fine; his glucose isn't. Treat the hyperglycemia.</p>" },
        { title: "Glucose pulls water out", fig: { type: "flow", steps: ["Glucose high in blood", "Water leaves cells", "Sodium diluted", "Osm > 295"], hi: 1 },
          html: "<p>Mannitol, sorbitol, glycerol, maltose and radiocontrast do the same thing.</p>" },
        { title: "Ivan", fig: { type: "patient", icon: "👴", name: "Ivan Straintopee, 70", line: "BPH on Flomax (tamsulosin) and Avodart (dutasteride); TURP prolonged by a urethral repair", chips: [["Na POD 1", "123", "bad"], ["Serum osm", "normal", "ok"]] },
          html: "<p>The longer the resection, the more <strong>glycine or sorbitol</strong> irrigation is absorbed: sodium-free, iso-osmolar, non-conducting (safe with cautery). Treatment: <strong>0.9% NS</strong> to flush out the water.</p>" }
      ],
      remember: ["Hypertonic: glucose/mannitol; corrected Na = Na + 2 × (glu − 100)/100.", "Isotonic: TURP, hysteroscopy, laparoscopy irrigation.", "Isotonic → 0.9% NS."],
      check: [
        Q("Glucose 600, Na 128: what is the corrected sodium?", "138", ["128", "118", "148"], "128 + 2 × 5 = 138."),
        Q("Why are glycine and sorbitol used for surgical irrigation?", "They don't conduct electricity", ["They contain sodium", "They are antibiotics", "They stop bleeding"], "Non-conducting fluid is safe with electrocautery."),
        Q("What treats hyponatremia from absorbed irrigation fluid?", "0.9% normal saline", ["Fluid restriction", "Tolvaptan (Samsca)", "D5W"], "Isotonic saline restores sodium and flushes the water.")
      ],
      bank: [Q("Which drug given for raised intracranial pressure can cause hypertonic hyponatremia?", "Mannitol", ["Dexamethasone", "Phenytoin", "Nimodipine"], "Mannitol is an extra osmole that pulls water out of cells.")] },

    { id: "na-hypo-hyper-hypona", title: "Cleo and Connie: dry vs wet hyponatremia", goal: "Hypovolemic hypotonic: low total body Na, low ECF and ECV, ADH and thirst keep water. Urine Na < 10 = gut loss; > 20 = kidney loss (diuretics, ACEI, mineralocorticoid deficiency, CSW). Treat with NS. Hypervolemic hypotonic: high total body Na, high ECF, low ECV (HFrEF, cirrhosis, nephrotic, advanced CKD). Treat: fluid ≤ 1200 mL, loop diuretic, vaptan sparingly, 3% only if severe.",
      pages: [
        { title: "Cleo", fig: { type: "labs", title: "Cleo, 46, POD 4 after brain surgery, ileus, ice chips only", rows: [["Na", "127", "lo", "low"], ["BUN", "58", "hi", "dry"], ["Cr", "2.3", "hi", "prerenal"], ["Exam", "dry membranes, rapid breathing", "hi", ""]] },
          html: "<p>Dry exam + high BUN = <strong>hypovolemic hyponatremia</strong>. Give <strong>0.9% NS</strong>, which also switches off the ADH.</p>" },
        { title: "Connie", fig: { type: "patient", icon: "🫀", name: "Connie Gestive-Failure, 56", line: "HFrEF, EF 10%; new drug dried her mouth, she broke her 1 L/day restriction", chips: [["Na", "125", "bad"], ["Exam", "HF decompensation", "bad"]] },
          html: "<p><strong>Hypervolemic hyponatremia</strong>: high ECF, low ECV, ADH and aldosterone on. Treat: <strong>fluid restriction</strong>, <strong>2 g Na</strong>, <strong>loop diuretic</strong> (keeping free water low), a vaptan sparingly.</p>" },
        { title: "Side by side", fig: { type: "vs", a: ["Hypovolemic", "warn", ["Total body Na low", "Urine Na < 10 gut, > 20 kidney", "Give 0.9% NS"]], b: ["Hypervolemic", "bad", ["Total body Na high", "ECF high, ECV low", "Restrict, loop, ± vaptan"]] },
          html: "<p>Same low sodium, opposite treatments. Salt tablets are <strong>contraindicated</strong> in the wet patient.</p>" }
      ],
      remember: ["Dry: urine Na < 10 gut, > 20 kidney; NS.", "Wet: HF, cirrhosis, nephrotic, CKD; restrict + loop.", "No salt tablets when hypervolemic."],
      check: [
        Q("A dry patient on a thiazide has urine Na 50. Where is the salt being lost?", "Through the kidney", ["Through the gut", "Through the skin", "Into the third space"], "High urine sodium in a dry patient means renal loss."),
        Q("What is total body sodium in hypervolemic hyponatremia?", "High", ["Low", "Normal", "Zero"], "They hold salt plus even more water."),
        Q("Which fluid fixes Cleo's hyponatremia?", "0.9% NS", ["D5W", "Fluid restriction", "3% saline"], "She is volume depleted.")
      ],
      bank: [Q("Why can a loop diuretic worsen hyponatremia in heart failure?", "It loses sodium, so free water intake must not rise", ["It adds free water", "It blocks aldosterone", "It raises ADH directly"], "Loops are safe only with free water kept low.")] },

    { id: "na-euvol", title: "Euvolemic: read the urine", goal: "Euvolemic hypotonic hyponatremia: normal volume, osm < 280. Causes: SIADH, hypotonic IV fluids with post-op pain, severe hypothyroidism, psychogenic polydipsia, beer potomania/tea and toast, exercise, adrenal insufficiency, HIV, ecstasy. Urine sorts them: SIADH has high urine Na and osm; polydipsia and potomania have low urine Na and osm. SIADH vs low ECV: both concentrate urine, but low ECV has low urine Na and high BUN/uric acid.",
      pages: [
        { title: "Kidney wrong vs kidney right", fig: { type: "vs", a: ["SIADH", "bad", ["Urine osm HIGH", "Urine Na HIGH", "The kidney is wrong"]], b: ["Polydipsia / potomania", "good", ["Urine osm LOW", "Urine Na LOW", "The kidney is right"]] },
          html: "<p>When the urine is maximally dilute, ADH is off and the problem is intake (too much water or too little solute).</p>" },
        { title: "Anne", fig: { type: "labs", title: "Anne, 58, a 24-pack a day, BMI 16", rows: [["Na", "125 (baseline 132-134)", "lo", ""], ["Urine Na", "very low", "lo", ""], ["Urine osm", "very low", "lo", "dilute"], ["CIWA", "4", "ok", ""]] },
          html: "<p><strong>Beer potomania</strong>: beer has little sodium, potassium or protein, and its carbs stop protein breakdown, so there is no urea. Too little solute to clear the water. Start with water restriction (&lt; 1200 mL); add salt tablets or urea.</p>" },
        { title: "SIADH or just dry?", fig: { type: "grid", cols: ["", "Urine Na", "BUN, uric acid"], rows: [["Reduced ECV", "Low", "High"], ["SIADH", "Normal-high", "Low"]], hiCol: 1 },
          html: "<p>The hardest call in the lecture: both have concentrated urine.</p>" }
      ],
      remember: ["SIADH: urine Na and osm high. Polydipsia/potomania: both low.", "Low ECV: urine Na low, BUN high. SIADH: the reverse.", "Post-op hypotonic fluid + pain = stop fluid, treat pain."],
      check: [
        Q("A euvolemic hyponatremic man has urine osm 60. Which diagnosis fits?", "Psychogenic polydipsia", ["SIADH", "Cerebral salt wasting", "Diuretic use"], "Maximally dilute urine means ADH is off."),
        Q("Why does beer potomania cause hyponatremia?", "Too little solute to excrete the water", ["Beer contains ADH", "Alcohol wastes salt", "Beer is hypertonic"], "Urine needs solute to carry water out."),
        Q("Which labs separate SIADH from low ECV when both concentrate urine?", "Urine sodium, BUN and uric acid", ["Serum potassium", "Hemoglobin", "Urine osmolality alone"], "A dry kidney holds sodium and urea; SIADH lets them go.")
      ],
      bank: [Q("Why must you confirm the sodium in a collapsed marathoner?", "Hypernatremia is more common in that setting", ["The test fails outdoors", "Runners never get hyponatremia", "It changes nothing"], "Water would harm a hypernatremic runner.")] },

    { id: "na-treat-cause", title: "Match the tool to the cause", goal: "Outpatient only if chronic, mild (130-134) and asymptomatic; otherwise admit. First fix the cause (stop thiazides, SSRIs, hypotonic fluids; replace thyroid or steroids). NS only for hypovolemia. Restriction ≤ 1200 mL for SIADH, polydipsia, low solute, hypervolemia. Salt tablets for SIADH, polydipsia, low solute (not hypervolemia). Urea for low solute. Loop for hypervolemia. Vaptans for refractory inpatients with symptomatic Na < 125.",
      pages: [
        { title: "Admit or not", fig: { type: "ladder", steps: [["Mild 130-134", "Chronic and asymptomatic → outpatient", "ok"], ["Moderate 121-129", "Admit", "warn"], ["Severe ≤ 120", "Admit", "bad"]], hi: 1 },
          html: "<p>Also admit any <strong>acute (&lt; 24 h) or subacute (24-48 h)</strong> onset and anyone with <strong>symptoms</strong>. Unknown duration counts as chronic.</p>" },
        { title: "The tool for the job", fig: { type: "grid", cols: ["Cause", "Use", "Avoid"], rows: [["Hypovolemic", "0.9% NS", "restriction"], ["SIADH", "restrict → salt tabs → urea/vaptan", "NS"], ["Low solute", "restrict + salt tabs/urea", "hypotonic fluids"], ["Hypervolemic", "restrict, 2 g Na, loop, ± vaptan", "salt tabs"]], hiCol: 1 },
          html: "<p>Why not NS for everyone? In SIADH, the sodium is excreted (aldosterone works) while ADH keeps some water, so the sodium <strong>drops</strong>.</p>" },
        { title: "Joe and Tina", fig: { type: "vs", a: ["Joe: HFrEF + liver disease, Na 123", "bad", ["Pulmonary edema, +16 lb", "IV furosemide (Lasix)", "2 g Na, 1200-1500 mL"]], b: ["Tina: vomiting and diarrhea, Na 128", "warn", ["BP 85/66, urine Na low", "0.9% NS", "Check Na q4h; give K⁺"]] },
          html: "<p>Tina's ADH switches off once she is refilled, and a big water diuresis can overcorrect her. Check sodium every 4 hours.</p>" }
      ],
      remember: ["Outpatient only if chronic + mild + asymptomatic.", "NS for hypovolemia only; never for SIADH.", "Salt tabs: SIADH, polydipsia, low solute; not hypervolemia."],
      check: [
        Q("Which hyponatremic patient can be managed as an outpatient?", "Chronic, Na 133, no symptoms", ["Acute, Na 133", "Chronic, Na 126, no symptoms", "Any patient with a headache"], "Only chronic, mild and asymptomatic cases go home."),
        Q("Why can NS lower the sodium in SIADH?", "The sodium is excreted and some water is kept", ["NS is hypotonic", "NS increases ADH", "NS contains no sodium"], "Net free water is retained."),
        Q("Which plan fits Joe (HFrEF, pulmonary edema, Na 123)?", "IV furosemide, 2 g Na diet, fluid restriction", ["NS and salt tablets", "3% saline and free water", "Urea and D5W"], "Hypervolemic hyponatremia needs salt and water removed.")
      ],
      bank: [Q("What should you watch for when NS refills a hypovolemic hyponatremic patient?", "Overcorrection from a sudden water diuresis", ["Worsening hyponatremia", "Hyperkalemia", "Pulmonary edema in a healthy heart"], "Volume repletion switches off ADH.")] },

    { id: "na-siadh-csw", title: "SIADH vs cerebral salt wasting", goal: "SIADH: ADH without a stimulus; euvolemic; urine concentrated with sodium; low BUN and uric acid. Causes: cancer (lung, pancreas, prostate, renal), reset osmostat, surgery/pain, drugs, pituitary surgery (POD 6-7), lung disease, HIV, DDAVP. Treat: fix cause → restrict → salt tablets. CSW: after SAH, the proximal tubule wastes sodium; hypovolemic; treat with isotonic saline, not restriction.",
      pages: [
        { title: "Same salty urine, opposite volume", fig: { type: "vs", a: ["SIADH", "warn", ["Euvolemic", "Low BUN, uric acid", "Restrict water, salt tabs"]], b: ["Cerebral salt wasting", "bad", ["Hypovolemic: low BP, poor turgor", "After SAH", "Isotonic saline"]] },
          html: "<p>Both have <strong>high urine sodium</strong>. <strong>Volume status</strong> is what tells them apart, and the treatments are opposite.</p>" },
        { title: "SIADH causes", fig: { type: "tiles", items: [["🫁", "Cancer, lung disease", "lung, pancreas, prostate, renal; pneumonia"], ["💊", "Drugs", "SSRIs, TCAs, carbamazepine, chemo, MDMA"], ["🧠", "Pituitary surgery", "worst POD 6-7"], ["👴", "Reset osmostat", "elderly, TB, malnutrition"]] },
          html: "<p>Potentiators of ADH: carbamazepine (Tegretol), cyclophosphamide, NSAIDs, amiodarone. Also pain, HIV, hypothyroidism, adrenal insufficiency and exogenous DDAVP.</p>" }
      ],
      remember: ["SIADH: euvolemic → fix cause, restrict, salt tabs.", "CSW: after SAH, hypovolemic → isotonic saline.", "Both have high urine Na; volume decides."],
      check: [
        Q("Five days after an SAH, a woman is hypotensive with Na 127 and high urine Na. What do you give?", "Isotonic saline", ["Fluid restriction", "Tolvaptan (Samsca)", "Furosemide (Lasix)"], "Cerebral salt wasting needs salt and volume back."),
        Q("When does SIADH peak after transsphenoidal surgery?", "Around post-op day 6-7", ["During surgery", "Post-op day 1", "After 6 months"], "ADH leaks late from the injured gland."),
        Q("What separates SIADH from cerebral salt wasting?", "Volume status", ["Urine sodium", "Serum sodium", "Serum osmolality"], "Both have high urine sodium; only CSW is volume depleted.")
      ],
      bank: [Q("Which antiseizure drug both increases and potentiates ADH?", "Carbamazepine (Tegretol)", ["Levetiracetam (Keppra)", "Valproate (Depakote)", "Gabapentin (Neurontin)"], "It sits in both of the deck's drug columns.")] },

    { id: "na-vaptans", title: "Salt tablets, urea and the vaptans", goal: "Salt tablets (1 g) add solute without water; gentler than 3%; not in hypervolemia. Urea is a filtered osmolyte that causes an osmotic diuresis; cheap and safe; for low-solute diets. Vaptans block vasopressin receptors for a free-water diuresis; cause thirst, and patients may not drink more. Tolvaptan (Samsca): oral V2, start in hospital, ≤ 30 days, not in liver disease, monitor AST/ALT. Conivaptan (Vaprisol): IV V1A + V2, ≤ 4 days, mainly HF.",
      pages: [
        { title: "How each one raises sodium", fig: { type: "grid", cols: ["Tool", "How it works"], rows: [["Fluid restriction", "less water in"], ["Salt tablets", "solute without water"], ["Urea", "osmotic diuresis"], ["Loop diuretic", "salt and water out"], ["Vaptan", "blocks ADH → water out"]], hiCol: 1 },
          html: "<p>Salt tablets and urea both give the kidney <strong>solute</strong> to carry water out.</p>" },
        { title: "Two vaptans", fig: { type: "vs", a: ["Tolvaptan (Samsca)", "warn", ["Oral, V2 only", "Start in hospital, ≤ 30 days", "Not in liver disease"]], b: ["Conivaptan (Vaprisol)", "warn", ["IV, V1A + V2", "≤ 4 days", "Mainly heart failure"]] },
          html: "<p>For hospitalized, symptomatic Na &lt; 125 that failed other methods. Side effects: thirst, dry mouth, polyuria, nausea; tolvaptan can injure the liver. Very expensive.</p>" }
      ],
      remember: ["Salt tabs: solute, no water; not in HF/cirrhosis.", "Urea: osmotic diuresis, cheap, low-solute diets.", "Samsca oral V2 ≤ 30 d; Vaprisol IV V1A+V2 ≤ 4 d."],
      check: [
        Q("Which vaptan is oral and V2-selective?", "Tolvaptan (Samsca)", ["Conivaptan (Vaprisol)", "Desmopressin (DDAVP)", "Spironolactone (Aldactone)"], "Tolvaptan is the oral selective V2 blocker."),
        Q("How does urea raise the serum sodium?", "It pulls free water into the urine", ["It blocks V2 receptors", "It adds sodium", "It suppresses thirst"], "Urea causes an osmotic diuresis."),
        Q("A patient on a vaptan is thirsty. What is the rule?", "Do not drink more", ["Drink freely", "Drink only juice", "Stop the drug"], "Extra water cancels the free-water diuresis.")
      ],
      bank: [Q("Which labs must be followed on tolvaptan (Samsca)?", "AST/ALT and sodium", ["Platelets and INR", "TSH and T4", "Lipase and amylase"], "It can injure the liver and overcorrect sodium.")] },

    { id: "na-hyperna-detail", title: "Sally: hypernatremia in the patient who can't drink", goal: "Three causes: osmotic diuresis (HHS), high insensible losses, diabetes insipidus (central or nephrogenic). Elders may be atypical; any mental status change is ominous. Correct over 48 h at ≤ 0.5/h and ≤ 10-12 per day; check Na every 2-3 h, then every 4 h. Hypotensive: NS first. Otherwise free water.",
      pages: [
        { title: "Sally", fig: { type: "patient", icon: "🛏️", name: "Sally, 67", line: "Metastatic cancer, big pelvic surgery, aspiration pneumonia; tube feeds at 90 mL/h; responds only to pain", chips: [["IV", "out for a day", "bad"], ["Na", "162", "bad"]] },
          html: "<p>She can't ask for water, her IV fell out, and her tube feeds carry solute but little free water. Replace <strong>free water</strong> (flushes or D5W) slowly.</p>" },
        { title: "Central vs nephrogenic DI", fig: { type: "vs", a: ["Central DI", "warn", ["No ADH made", "e.g. after pituitary surgery", "Dilute urine"]], b: ["Nephrogenic DI", "warn", ["Kidney ignores ADH", "Collecting duct can't respond", "Dilute urine"]] },
          html: "<p>Either way the collecting tubule can't reabsorb water.</p>" }
      ],
      remember: ["HHS, insensible losses, DI; or no access to water.", "Na every 2-3 h, then every 4 h.", "≤ 0.5/h, ≤ 10-12 per day, over 48 h."],
      check: [
        Q("Sally is normotensive with Na 162. What fluid does she need?", "Free water, slowly", ["NS bolus", "3% saline", "Fluid restriction"], "Her problem is a free water deficit."),
        Q("What is the defect in nephrogenic DI?", "The kidney can't respond to ADH", ["No ADH is made", "Too much ADH", "Salt wasting"], "The collecting duct ignores ADH."),
        Q("How often should sodium be checked early in hypernatremia treatment?", "Every 2-3 hours", ["Daily", "Every 12 hours", "Weekly"], "Frequent checks prevent overcorrection.")
      ],
      bank: [Q("Which diabetic emergency causes hypernatremia through osmotic diuresis?", "Hyperglycemic hyperosmolar state", ["Hypoglycemia", "Insulinoma", "Diabetic neuropathy"], "Glucose drags free water into the urine.")] }
  ] };

  /* =============================== TIER 3 · THE WEEDS =============================== */
  T.units["t3|sodium-disorders"] = { chunks: [
    { id: "na-weeds-osm", title: "Formulas and the osmolar gap", goal: "Osm = 2 × Na + BUN/2.8 + glucose/18; tonicity leaves out BUN (urea crosses membranes). The osmolar gap (measured − calculated) estimates an unmeasured osmole such as methanol or ethylene glycol. ADH turns on a few mOsm before thirst.",
      pages: [
        { title: "The formula", fig: { type: "eq", terms: [["Osm", "", "", true], "=", ["2 × Na", "", ""], "+", ["BUN/2.8", "", ""], "+", ["glucose/18", "", ""]] },
          html: "<p><strong>Tonicity</strong> = 2 × Na + glucose/18. BUN is dropped because urea moves freely into cells and pulls no water.</p>" },
        { title: "ADH before thirst", fig: { type: "slide", deck: D, n: 28 },
          html: "<p>As osmolality rises, ADH climbs first; thirst kicks in a few mOsm/kg higher.</p>" }
      ],
      remember: ["2 × Na + BUN/2.8 + glu/18.", "Tonicity drops BUN.", "Osmolar gap = unmeasured toxin."],
      check: [
        Q("Which term does the tonicity formula drop?", "BUN", ["Sodium", "Glucose", "None of them"], "Urea crosses cell membranes and pulls no water."),
        Q("A big osmolar gap with normal glucose suggests what?", "A toxic alcohol such as ethylene glycol", ["SIADH", "Pseudohyponatremia", "Dehydration only"], "The gap is osmoles the formula missed."),
        Q("As osmolality rises, which response turns on first?", "ADH release", ["Thirst", "Aldosterone", "Renin"], "The thirst threshold is slightly higher.")
      ],
      bank: [Q("In the osmolality formula, what is BUN divided by?", "2.8", ["18", "2", "100"], "BUN/2.8 converts mg/dL to mOsm.")] },

    { id: "na-weeds-herniation", title: "Herniation risk and the acute/chronic line", goal: "Herniation happens almost only in: women and children with acute post-op hyponatremia; hyperacute water intake (psychosis, marathons, ecstasy); intracranial pathology. Duration bands: hyperacute (hours, water intoxication), acute < 24 h, subacute 24-48 h, chronic > 48 h or unknown. In acute hyponatremia even mild symptoms are ominous.",
      pages: [
        { title: "Who herniates", fig: { type: "tiles", items: [["👩‍👧", "Women and children post-op", "acute drops"], ["🏃", "Hyperacute water intake", "psychosis, marathons, ecstasy"], ["🧠", "Intracranial pathology", "e.g. brain tumor"]] },
          html: "<p>These brains have no time or no room to adapt.</p>" },
        { title: "How fast did it fall?", fig: { type: "ladder", steps: [["Hyperacute", "hours: always water intoxication", "bad"], ["Acute", "< 24 h", "bad"], ["Subacute", "24-48 h", "warn"], ["Chronic", "> 48 h or unknown", "ok"]], hi: 0 },
          html: "<p>Notes from the deck: headache and vomiting in <strong>acute</strong> hyponatremia can jump to seizures and herniation without warning; in <strong>chronic</strong> cases they don't signal herniation.</p>" }
      ],
      remember: ["Herniation: post-op women/children, hyperacute intake, brain lesions.", "Hyperacute = hours; acute < 24 h; subacute 24-48 h; chronic > 48 h/unknown.", "Mild symptoms are ominous when acute."],
      check: [
        Q("Which onset band is always water intoxication?", "Hyperacute", ["Acute", "Subacute", "Chronic"], "Only massive drinking drops sodium in hours."),
        Q("Hyponatremia of unknown duration is treated as what?", "Chronic", ["Acute", "Hyperacute", "Subacute"], "Unknown duration is assumed to be chronic."),
        Q("Why is a brain tumor patient at higher herniation risk?", "Intracranial pathology leaves less room to swell", ["Tumors raise sodium", "Tumors block ADH", "Tumors protect the brain"], "A crowded skull tolerates swelling poorly.")
      ],
      bank: [Q("How long does subacute hyponatremia take to develop?", "24-48 hours", ["A few hours", "Under 24 hours", "Over a week"], "Subacute sits between acute and chronic.")] },

    { id: "na-weeds-deficit", title: "The sodium deficit and the 3% numbers", goal: "Sodium deficit = TBW × desired change. TBW = lean weight × 0.5 (women; 0.45 elderly) or 0.6 (men; 0.5 elderly). 3% saline: 513 mmol/L (about 1 mEq per 2 mL), osm 1,025. Urgent: 1-2 mEq/L/h for a few hours to +4-6, up to three boluses, Na hourly. Salt tablets: 9 g ≈ the sodium in 1 L NS; 1 g ≈ 35 mL of 3% saline.",
      pages: [
        { title: "Deficit", fig: { type: "eq", terms: [["Na deficit", "", "", true], "=", ["TBW", "", "0.5 women · 0.6 men"], "×", ["desired Δ Na", "", ""]] },
          html: "<p>A 60-kg young woman needing +5: TBW 30 L × 5 = <strong>150 mEq</strong>. In practice most clinicians just give the 100 mL bolus and recheck.</p>" },
        { title: "Salt by mouth", fig: { type: "bars", items: [["9 g salt tablets", 100, "≈ 154 mEq, no water", "good"], ["1 L 0.9% NS", 100, "154 mEq + 1 L water", "warn"]], note: "Same sodium; only one brings water" },
          html: "<p>That's why salt tablets help SIADH when saline doesn't. Typical use: 1-2 g with 2-3 meals a day (SIADH: 1 g three times daily).</p>" }
      ],
      remember: ["Deficit = TBW × Δ Na; TBW 0.5 women, 0.6 men.", "3%: 513 mmol/L, ~1 mEq per 2 mL.", "9 g salt ≈ 1 L NS of sodium without water."],
      check: [
        Q("A 70-kg young man needs his sodium raised 4 mEq/L. What is his sodium deficit?", "168 mEq", ["280 mEq", "140 mEq", "40 mEq"], "TBW 42 L × 4 = 168."),
        Q("About how much sodium is in 2 mL of 3% saline?", "1 mEq", ["10 mEq", "0.1 mEq", "5 mEq"], "3% saline is about 500 mEq per liter."),
        Q("Nine grams of salt tablets give about the same sodium as what?", "1 L of normal saline", ["100 mL of 3% saline", "1 L of D5W", "A can of soda"], "Both carry about 154 mEq.")
      ],
      bank: [Q("What fraction of lean weight is TBW in an elderly woman?", "45%", ["60%", "50%", "70%"], "The deck lowers TBW in the elderly.")] },

    { id: "na-weeds-siadh-drugs", title: "SIADH drug columns and odd causes", goal: "Increase ADH production: SSRIs, TCAs, chemo, carbamazepine (Tegretol), MDMA, neuroleptics. Potentiate ADH: carbamazepine, cyclophosphamide, NSAIDs, amiodarone. Reset osmostat: elderly, TB, malnutrition. Also major abdominal surgery or cardiac cath (pain), pneumonia (rare in asthma), HIV, hypothyroidism, adrenal insufficiency, exogenous DDAVP, genetic defects. Paraneoplastic: lung, pancreas, prostate, renal carcinoma.",
      pages: [
        { title: "Two drug columns", fig: { type: "vs", a: ["↑ ADH production", "warn", ["SSRIs, TCAs", "Chemotherapy", "Carbamazepine, MDMA, neuroleptics"]], b: ["Potentiate ADH", "warn", ["Carbamazepine", "Cyclophosphamide", "NSAIDs, amiodarone"]] },
          html: "<p>Carbamazepine (Tegretol) is in both columns.</p>" + mn("<strong>Carbamazepine Can Never Act</strong> alone: Carbamazepine, Cyclophosphamide, NSAIDs, Amiodarone potentiate ADH.") },
        { title: "Odd causes", fig: { type: "slide", deck: D, n: 136 },
          html: "<p>Transsphenoidal surgery (late, POD 6-7), pulmonary disease, HIV, hypothyroidism, adrenal insufficiency, DDAVP and genetic defects.</p>" }
      ],
      remember: ["↑ ADH: SSRIs, TCAs, chemo, carbamazepine, MDMA, neuroleptics.", "Potentiate: carbamazepine, cyclophosphamide, NSAIDs, amiodarone.", "Reset osmostat: elderly, TB, malnutrition."],
      check: [
        Q("Which drug potentiates ADH but isn't listed as raising its production?", "Amiodarone", ["Sertraline", "Haloperidol", "Ecstasy"], "Amiodarone, NSAIDs and cyclophosphamide boost ADH's effect."),
        Q("Which groups get a reset osmostat?", "Elderly, TB, malnutrition", ["Athletes, teens, pregnancy", "Asthma, eczema, migraine", "HF, cirrhosis, nephrosis"], "These are the deck's three groups."),
        Q("Which cancers cause paraneoplastic SIADH on the slide?", "Lung, pancreas, prostate, renal", ["Skin, breast, thyroid", "Colon, rectum, anus", "Bone and brain"], "These carcinomas can secrete ADH.")
      ],
      bank: [Q("Which synthetic hormone causes SIADH when given exogenously?", "Desmopressin (DDAVP)", ["Levothyroxine", "Hydrocortisone", "Insulin"], "DDAVP acts like ADH.")] },

    { id: "na-weeds-vaptan-fine", title: "Vaptan fine print", goal: "Tolvaptan (Samsca): hepatic metabolism, many DDIs, grapefruit interaction; may cause liver injury (monitor AST/ALT and Na); avoid if CrCl < 10 (no effect) or significant liver disease (GI bleed risk); must start in hospital; max 30 days; very expensive. Conivaptan (Vaprisol): V1A (vasoconstrictive) and V2; max 4 days; many DDIs; not recommended in liver or renal disease.",
      pages: [
        { title: "Tolvaptan cautions", fig: { type: "tiles", items: [["🍊", "Grapefruit and DDIs", "hepatic metabolism"], ["🧪", "AST/ALT", "liver injury"], ["🚫", "CrCl < 10", "no effect"], ["🏥", "Start inpatient", "≤ 30 days"]] },
          html: "<p>Adverse effects: nausea, thirst, increased voiding, dry mouth.</p>" },
        { title: "Conivaptan", fig: { type: "slide", deck: D, n: 104 },
          html: "<p>Conivaptan also hits the vasoconstrictive <strong>V1A</strong> receptor; used up to 4 days, mainly in HF with hyponatremia.</p>" }
      ],
      remember: ["Tolvaptan: grapefruit, DDIs, liver injury, CrCl < 10 useless.", "Inpatient start, ≤ 30 days.", "Conivaptan: V1A + V2, ≤ 4 days."],
      check: [
        Q("Why is tolvaptan (Samsca) useless when CrCl is under 10?", "The kidney can't produce the water diuresis", ["It causes hyperkalemia", "It is dialyzed out", "It becomes toxic"], "A failed kidney can't respond."),
        Q("Which food interacts with tolvaptan (Samsca)?", "Grapefruit", ["Bananas", "Spinach", "Dairy"], "Grapefruit alters its hepatic metabolism."),
        Q("Which extra receptor does conivaptan (Vaprisol) reach?", "V1A", ["Beta-1", "Alpha-1", "Mineralocorticoid"], "V1A is the vasoconstrictive vasopressin receptor.")
      ],
      bank: [Q("What is the maximum course of tolvaptan (Samsca)?", "30 days", ["4 days", "1 year", "1 dose"], "Liver risk limits its use.")] },

    { id: "na-weeds-cases", title: "The last three cases", goal: "Sally (tube feeds, IV out, Na 162): free water slowly. Cherry (DM, dexamethasone, D5 ½NS, morphine PCA, nausea; lethargic on POD 3): check Na and glucose (correct Na for glucose), stop hypotonic fluid, treat pain and nausea; 3% if she worsens. Jane Doe (young woman, unresponsive, Na 110): 3% bolus now, then ≤ 8 in 24 h, work-up for water intake and toxins; high ODS risk. These answers are our read from the deck's rules.",
      pages: [
        { title: "Cherry", fig: { type: "patient", icon: "🦴", name: "Cherry, 44", line: "DM2; cervical fusion; dexamethasone; morphine PCA with D5 ½NS; nausea and vomiting; lethargic on POD 3", chips: [["Fluid", "hypotonic", "bad"], ["ADH", "pain, nausea, opioids", "bad"], ["Glucose", "check (steroids)", "warn"]] },
          html: "<p>Every arrow points to <strong>post-op hyponatremia</strong>: free water in, ADH on. Stop the hypotonic fluid, treat pain and nausea, check glucose.</p>" },
        { title: "Jane Doe", fig: { type: "meter", label: "Jane Doe's sodium", value: 110, unit: "mEq/L", min: 100, max: 140, bands: [[115, "Severe: 3% now", "bad"], [130, "Admit", "warn"], [140, "OK", "ok"]] },
          html: "<p>Unresponsive with Na 110: <strong>100 mL 3% over 10 min</strong>, recheck hourly, stop at +4-6. A young woman with a very low sodium is high risk for both herniation and ODS.</p>" }
      ],
      remember: ["Sally: free water, slowly.", "Cherry: stop hypotonic fluid, treat pain/nausea, check glucose.", "Jane: 3% now, then ≤ 8 in 24 h."],
      check: [
        Q("Why check Cherry's glucose before treating her sodium?", "Steroid hyperglycemia can lower the measured sodium", ["Glucose causes SIADH", "Glucose raises ADH", "It is routine only"], "A high glucose means correcting the sodium first."),
        Q("What is the first fix for Cherry's likely hyponatremia if she isn't seizing?", "Stop the D5 ½NS and treat pain and nausea", ["Increase the D5 ½NS", "Give 2 L NS", "Start tolvaptan (Samsca)"], "Remove the free water and the ADH triggers."),
        Q("Jane Doe has Na 110 and is unresponsive. How far should the first hours raise her sodium?", "4-6 mEq/L", ["To 135", "15 mEq/L", "Not at all"], "Get her out of danger, then go slow.")
      ],
      bank: [Q("What do Sally's tube feeds lack that led to her hypernatremia?", "Free water", ["Sodium", "Protein", "Calories"], "Feeds carry solute; without flushes she can't get water.")] }
  ] };
})();
