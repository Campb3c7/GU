/* Flashcards: Sodium Disorders (Gulczinski). One set per LO (neighbors grouped). Numbers only where the LOs ask
   (correction rates, sodium bands, osmolality cutoffs, the 3% bolus). Facts from the deck; anything else is marked
   "(standard teaching)". Only append cards. */
(function () {
  "use strict";
  var F = Flashcards.F, CE = Flashcards.CE, VS = Flashcards.VS, S = Flashcards.set;
  Flashcards.lecture({
    id: "sodium-disorders", lecture: "sodium-disorders", title: "Sodium Disorders", short: "Sodium", by: "Gulczinski",
    sets: [
      S("s1", "Water boxes and the rules", "LO 1: compartments, membranes, tonicity and osmolality.", [
        F("number", "Total body water as a share of weight?", "50-60%", "Women at the low end, men at the high end.", ["20-30%", "70-80%", "90%"]),
        F("number", "Intracellular vs extracellular share of body water?", "2/3 inside cells, 1/3 outside", "Picture boxes 1 (vessels) : 3 (interstitium) : 8 (cells).", ["1/3 inside, 2/3 outside", "1/2 and 1/2", "9/10 inside, 1/10 outside"]),
        F("number", "How the ECF splits?", "75% interstitial, 25% intravascular", "Only a quarter of the ECF is plasma.", ["25% interstitial, 75% intravascular", "50% and 50%", "90% interstitial, 10% intravascular"]),
        VS("membrane", "Vessel wall vs cell membrane: what crosses?", "Vessel wall: water and Na. Cell membrane: water only", "That's why salt water stays in the ECF.", ["Vessel wall: water only. Cell: water and Na", "Both let protein through", "Neither lets water through"]),
        F("rule", "Which wins: osmotic or hydrostatic pressure?", "Osmotic pressure", "Water follows solute even against physical pressure.", ["Hydrostatic pressure", "They always cancel", "Atmospheric pressure"]),
        F("rule", "How does the kidney read hypoperfusion?", "As volume depletion: it retains Na and water", "This is why HF patients keep retaining fluid.", ["As overload: it dumps salt", "It ignores it", "As high osmolality"]),
        F("formula", "Calculated serum osmolality?", "2 × Na + BUN/2.8 + glucose/18", "Sodium and its anions are most of the osmoles.", ["Na + K + Cl", "2 × Na + glucose/2.8", "Na/2 + BUN + glucose"]),
        CE("why", "Why is BUN left out of 'tonicity'?", "Urea crosses cell membranes, so it pulls no water", "An osmole that crosses freely is ineffective."),
        F("rule", "Where does free water vs NS go?", "Free water: everywhere (mostly cells). NS: ECF only", "About 1/12 of water but 1/4 of NS stays in the vessels.", ["Both stay in the vessels", "Free water: ECF only. NS: cells", "Both go into cells"]),
        CE("why", "Why does protein keep water in the vessels?", "Protein can't cross vessel pores, so its oncotic pull holds water in", "Lose albumin and water leaks out.")
      ]),
      S("s2", "RAAS, ADH and the sensors", "LO 1: volume vs osmolality homeostasis.", [
        VS("hormone", "Volume dial vs osmolality dial?", "Volume = RAAS; osmolality = ADH", "Two separate thermostats.", ["Volume = ADH; osmolality = RAAS", "Both = aldosterone", "Both = cortisol"]),
        F("site", "Where does aldosterone act and what does it do?", "Distal tubule: keeps Na, loses K⁺ and H⁺", "Water follows the sodium.", ["Collecting duct: keeps free water", "Proximal tubule: keeps glucose", "Loop: keeps calcium"]),
        F("site", "Where does ADH act and what does it keep?", "Collecting duct: free water only", "Urine gets concentrated, plasma diluted.", ["Distal tubule: sodium", "Proximal tubule: bicarbonate", "Glomerulus: protein"]),
        F("site", "Where are the osmoreceptors?", "Third ventricle (hypothalamus)", "They trigger ADH and thirst when osmolality rises.", ["Carotid sinus", "Juxtaglomerular apparatus", "Left atrium"]),
        F("list", "Where are the baroreceptors?", "Atria, pulmonary vessels, carotid sinus, aortic arch, JGA", "They sense the effective circulating volume.", ["Third ventricle only", "Adrenal cortex and liver", "Bladder and ureters"]),
        F("number", "Volume drop that releases ADH regardless of osmolality?", "About 10%", "Volume beats osmolality in an emergency.", ["About 1%", "About 50%", "Any drop at all"]),
        CE("mech", "Response time: hemodynamic vs renal?", "Seconds (tachycardia, vasoconstriction) vs 12-24 h (RAAS)", "Reflexes are fast; the kidney is slow."),
        F("rule", "Which turns on first as osmolality rises?", "ADH, then thirst", "The thirst threshold is a few mOsm higher.", ["Thirst, then ADH", "Both at the same point", "Neither"]),
        CE("why", "What does an osmolar gap mean?", "An unmeasured osmole (methanol, ethylene glycol)", "Measured minus calculated estimates the toxin.")
      ]),
      S("s3", "ECV and third spacing", "LO 1-2: effective circulating volume, cardiorenal and hepatorenal syndromes, hypervolemia.", [
        F("def", "What is the effective circulating volume?", "The arterial fullness the baroreceptors sense", "Usually it tracks the ECF.", ["Total body water", "Intracellular volume", "Daily urine volume"]),
        F("list", "Diseases where ECV is far below ECF?", "HFrEF, cirrhosis, nephrotic syndrome", "Fluid is hidden in the third space.", ["Dehydration, diarrhea, burns", "SIADH, polydipsia, potomania", "Hyperthyroidism, fever, sweating"]),
        CE("mech", "Cirrhosis: why fluid leaves the vessels?", "Low albumin (oncotic) + portal congestion (hydrostatic)", "Both forces push fluid out."),
        CE("mech", "Nephrotic syndrome: why fluid leaves the vessels?", "Protein lost in urine lowers oncotic pressure", "Albumin can't hold the water in."),
        CE("mech", "HFrEF: why fluid leaves the vessels?", "Congestion raises hydrostatic pressure", "A weak pump backs blood up."),
        CE("mech", "Cardiorenal syndrome in one line?", "Low output → kidney retains Na/water → more congestion → weaker heart", "The kidney's fix worsens the disease."),
        F("buzz", "'Hypervolemic but intravascularly dry' means?", "High ECF with a low ECV that keeps RAAS on", "Edema fluid doesn't fill the arteries.", ["Low total body water", "Normal ECV with edema", "High ECV with no edema"]),
        F("list", "Who is vulnerable to hypervolemia?", "HFrEF, nephrotic, cirrhosis, oliguric AKI/GN, late CKD, hyperaldo, Cushing's", "Each can't excrete or hold a volume load.", ["Infants with diarrhea", "Marathon runners", "Patients with DI"]),
        F("tx", "Hypervolemia treatment mainstays?", "2 g Na diet, diuretics, 1200-1800 mL/day fluid", "Remove and limit salt and water.", ["IV NS and salt tabs", "D5W and urea", "Fludrocortisone"])
      ]),
      S("s4", "Hypovolemia: who, why, how it looks", "LO 3-4: vulnerable populations, signs, causes by mechanism.", [
        F("list", "Who is most vulnerable to hypovolemia?", "Infants, the very elderly, conditions that lose volume", "They can't keep up or reach water.", ["Teenagers and athletes", "Pregnant women only", "Patients with HFrEF"]),
        F("list", "Renal causes of hypovolemia?", "Osmotic diuresis, diuretics, tubular disease, adrenal insufficiency, nephrogenic DI", "The kidney keeps losing water.", ["Vomiting, diarrhea, ileostomy", "Burns, sepsis, pancreatitis", "Nausea, odynophagia, dementia"]),
        F("list", "Extra-renal causes of hypovolemia?", "Insensible losses (fever, sweat, tachypnea) and GI losses", "Water leaves through skin, lungs or gut.", ["Diuretics and DI", "Ascites and effusions", "Can't reach fluids"]),
        F("list", "Fluid-shift causes of hypovolemia?", "Ascites, effusions, capillary leak (burns, sepsis, pancreatitis), bowel obstruction", "The fluid is in the body, not in the vessels.", ["Diuretics and glucosuria", "Fever and sweating", "Poor thirst"]),
        F("list", "Decreased-intake causes of hypovolemia?", "Nausea, painful swallowing, no thirst, no access to fluids", "Common in elders and the bedbound.", ["Diuretics, DI, glucosuria", "Burns and sepsis", "Diarrhea and ileostomy"]),
        VS("sev", "Hypovolemia LOC: mild → moderate → severe?", "Alert → lethargic → obtunded", "Mental status tracks brain perfusion.", ["Lethargic → alert → obtunded", "Obtunded → lethargic → alert", "Agitated → alert → normal"]),
        VS("sev", "Hypovolemia BP: mild → moderate → severe?", "Normal → orthostatic → low", "Compensation hides the deficit early.", ["Low → orthostatic → normal", "High → normal → low", "Normal → high → low"]),
        VS("sev", "Infant severe dehydration: tears, eyes, fontanel?", "Absent tears, very sunken eyes, sunken fontanel", "Moderate is decreased, sunken, depressed.", ["Normal tears, normal eyes, bulging fontanel", "Decreased tears, sunken eyes, depressed fontanel", "Excess tears, normal eyes, flat fontanel"]),
        F("labs", "Hypovolemia labs?", "↑ H&H and BUN (hemoconcentration), ± ↑ Cr, lactate", "Water loss concentrates blood.", ["↓ H&H and BUN", "Low creatinine", "High albumin only"])
      ]),
      S("s5", "Treating hypovolemia: the fluids", "LO 5: ORS and IV fluid choice.", [
        F("tx", "Best rehydration fluid by mouth?", "Oral rehydration solution (Pedialyte, Infalyte, Rehydralyte)", "Right sodium and sugar balance.", ["Apple juice", "Ginger ale", "Chicken broth"]),
        CE("why", "Why not apple juice or ginger ale?", "Too much carbohydrate, too little sodium", "They don't restore volume well."),
        F("fluid", "0.9% NS contents and intravascular share?", "Na 154, Cl 154, osm 310; 25% stays in vessels", "It fills the whole ECF.", ["Na 130, K 4; 100% stays", "No sodium; 8% stays", "Na 513; 50% stays"]),
        F("fluid", "Lactated Ringer's contents?", "Na 130, Cl 109, K 4, osm 275", "Closer to plasma; contains potassium.", ["Na 154, Cl 154, osm 310", "Dextrose only", "Na 513, osm 1,025"]),
        F("fluid", "D5W: what stays in the vessels?", "About 8%: it acts as free water", "The dextrose is metabolized at once.", ["About 25%", "100%", "About 50%"]),
        F("fluid", "3% saline contents?", "513 mmol/L Na, osm 1,025", "A small volume raises sodium a lot.", ["154 mmol/L Na, osm 310", "130 mmol/L Na, osm 275", "77 mmol/L Na, osm 154"]),
        VS("choice", "Hypotensive vs normotensive with normal Na: which fluid?", "Hypotensive: NS or LR. Normotensive: hypotonic fluid", "Fill the vessels only when perfusion is failing.", ["Both: D5W", "Hypotensive: D5W. Normotensive: NS", "Both: 3% saline"])
      ]),
      S("s6", "Hyponatremia: symptoms and the brain", "LO 6: signs, symptoms and why.", [
        F("number", "Hyponatremia definition?", "Serum Na < 135", "Normal is 135-145.", ["Serum Na < 145", "Serum Na < 130", "Serum Na < 120"]),
        CE("mech", "Why are hyponatremia symptoms neurologic?", "Water moves into neurons and the brain swells", "Neurons are the most osmotically sensitive cells."),
        VS("acute", "Acute Na 125-130 vs 115-125 vs < 115?", "Nausea, malaise → headache, confusion → seizures, arrest", "Symptoms scale with the level when acute.", ["Seizures → confusion → nausea", "None → none → nausea", "Confusion → nausea → none"]),
        F("rule", "Besides the level, what drives symptoms?", "How fast the sodium fell", "Fast drops give no time to adapt.", ["The potassium level", "Height and weight", "Blood type"]),
        F("list", "Who herniates from hyponatremia?", "Women and children post-op, hyperacute water intake, intracranial pathology", "Acute swelling with no room to spare.", ["Elders with chronic SIADH", "Beer potomania", "Hyperglycemic patients"]),
        CE("mech", "How does the brain adapt to chronic hyponatremia?", "ECF pushed to CSF, then neurons extrude osmolytes", "Cells shrink back toward normal size."),
        F("sx", "Chronic hyponatremia symptoms?", "Gait disturbance, forgetfulness, dizziness, cramps", "Often 'asymptomatic' even at 115-120.", ["Seizures at 130", "Fever and rash", "Polyuria and thirst"])
      ]),
      S("s7", "Work-up: tonicity, then volume", "LO 7, 9: labs, the algorithm, hypertonic and isotonic hyponatremia.", [
        F("labs", "Four labs in every hyponatremia?", "Serum Na, serum osm, urine Na, urine osm", "Serum sorts tonicity; urine shows the kidney's response.", ["CBC, TSH, cortisol, glucose", "ABG, lactate, ammonia, lipase", "K, Mg, phos, Ca"]),
        VS("normal", "Normal serum osm vs urine osm?", "Serum 280-295; urine 50-1200", "The kidney can dilute to 50 or concentrate to 1200.", ["Serum 50-1200; urine 280-295", "Both 135-145", "Serum 300-350; urine 0-50"]),
        F("rule", "What should a hyponatremic kidney make?", "Maximally dilute urine with little sodium", "Shedding free water raises the sodium.", ["Concentrated urine", "No urine", "Salty urine"]),
        VS("tonicity", "Hypertonic vs isotonic vs hypotonic hyponatremia osm?", "> 295 vs 280-295 vs < 280", "Volume status is only assessed when < 280.", ["< 280 vs 280-295 vs > 295", "> 320 vs 300 vs 290", "All the same"]),
        F("cause", "Causes of hypertonic hyponatremia?", "Hyperglycemia, mannitol (also sorbitol, glycerol, maltose, contrast)", "Extra osmoles pull water out of cells.", ["SIADH and polydipsia", "TURP irrigation fluid", "Diuretics and vomiting"]),
        F("formula", "Corrected sodium for hyperglycemia?", "Na + 2 × (glucose − 100)/100", "Glucose 400 adds about 6.", ["Na − glucose/18", "Na × 2 + BUN/2.8", "Na + glucose/100"]),
        F("cause", "Main cause of isotonic hyponatremia?", "Absorbed glycine/sorbitol irrigation (TURP, hysteroscopy, laparoscopy)", "Sodium-free but iso-osmolar.", ["Hyperglycemia", "Beer potomania", "Heart failure"]),
        F("tx", "Treatment of irrigation-fluid hyponatremia?", "0.9% normal saline", "It restores sodium and flushes the water.", ["Fluid restriction", "Tolvaptan", "D5W"]),
        CE("why", "Why glycine or sorbitol irrigation?", "Non-conducting, so electrocautery is safe", "Saline would conduct the current.")
      ]),
      S("s8", "Hypotonic: hypovolemic and hypervolemic", "LO 7, 10: total body sodium, ECV, causes and populations.", [
        VS("uNa", "Hypovolemic: urine Na < 10 vs > 20?", "< 10 = gut loss; > 20 = renal loss", "A dry kidney holds salt unless the kidney is the leak.", ["< 10 = renal; > 20 = gut", "Both mean SIADH", "Both mean heart failure"]),
        F("cause", "Renal salt losers with high urine Na?", "Diuretics, ACEI, mineralocorticoid deficiency, cerebral salt wasting", "The kidney itself is losing salt.", ["Vomiting and diarrhea", "HF and cirrhosis", "Polydipsia and potomania"]),
        CE("mech", "Why does a dry patient keep diluting his sodium?", "Low ECV drives ADH and thirst despite low osmolality", "Volume defense overrides osmolality."),
        VS("tbna", "Total body Na: hypovolemic vs hypervolemic hyponatremia?", "Hypovolemic: low. Hypervolemic: high", "Hypervolemic patients keep salt and even more water.", ["Hypovolemic: high. Hypervolemic: low", "Both normal", "Both low"]),
        F("list", "Who gets hypervolemic hyponatremia?", "HFrEF, cirrhosis, nephrotic syndrome, advanced kidney disease", "Edematous states with a low ECV.", ["Psychiatric patients", "TURP patients", "Marathon runners"]),
        F("tx", "Hypovolemic hyponatremia treatment?", "0.9% NS", "Restoring volume turns off ADH.", ["Fluid restriction", "Tolvaptan", "Furosemide"]),
        F("tx", "Hypervolemic hyponatremia treatment?", "Fluid ≤ 1200 mL, 2 g Na, loop diuretic; vaptan if refractory", "Salt tablets are contraindicated.", ["NS bolus", "Salt tablets", "3% saline first"])
      ]),
      S("s9", "Euvolemic hyponatremia and the urine", "LO 8, 10: euvolemic causes and how the urine sorts them.", [
        F("cause", "Euvolemic causes of hyponatremia?", "SIADH, post-op hypotonic fluids, hypothyroid, polydipsia, potomania, exercise, adrenal, MDMA", "One patient can have several.", ["Vomiting and diuretics", "HF and cirrhosis", "Glucose and mannitol"]),
        VS("urine", "SIADH vs polydipsia/potomania urine?", "SIADH: Na and osm high. Polydipsia/potomania: both low", "The kidney is wrong in SIADH and right in polydipsia.", ["SIADH low; polydipsia high", "Both high", "Both low"]),
        VS("ecv", "Reduced ECV vs SIADH: urine Na, BUN, uric acid?", "Low ECV: urine Na low, BUN/uric acid high. SIADH: the reverse", "Both have concentrated urine.", ["Both have low urine Na", "Both have high BUN", "SIADH: high BUN; low ECV: low BUN"]),
        CE("mech", "Beer potomania: why can't he clear water?", "Too little solute; carbs suppress protein breakdown", "Urine needs solute to carry water."),
        F("who", "Who gets psychogenic polydipsia?", "Psychiatric patients (anticholinergic dry mouth or the illness)", "Huge intake overwhelms a normal kidney.", ["Marathoners", "Heavy beer drinkers", "Post-op TURP patients"]),
        F("who", "Who gets 'tea and toast' hyponatremia?", "Frail, poorly nourished people drinking lots of water", "Low solute, high water.", ["Psychiatric patients", "Post-op children", "SAH patients"]),
        F("who", "Who gets exercise-associated hyponatremia?", "Endurance athletes drinking low-solute fluid with ADH up", "Confirm it: hypernatremia is more common there.", ["Frail elders", "Patients with lung cancer", "Patients with SAH"]),
        F("tx", "Post-op hypotonic-fluid hyponatremia fix?", "Stop the hypotonic fluid and treat the pain", "Remove the water and the ADH trigger.", ["Start a vaptan", "Give more D5W", "Furosemide"])
      ]),
      S("s10", "Treatment: danger first, then by cause", "LO 11: risk stratification, 3% saline, matching treatment to cause.", [
        VS("band", "Mild vs moderate vs severe hyponatremia?", "130-134 vs 121-129 vs ≤ 120", "Severity is one of three risk factors.", ["125-134 vs 115-124 vs < 115", "< 135 vs < 130 vs < 125", "130-145 vs 120-130 vs < 120"]),
        VS("onset", "Hyperacute vs acute vs subacute vs chronic?", "Hours vs < 24 h vs 24-48 h vs > 48 h or unknown", "Unknown duration = chronic.", ["< 24 h vs 24-48 h vs > 48 h vs a week", "All under 24 h", "Days vs weeks vs months vs years"]),
        F("rule", "Who can be followed as an outpatient?", "Chronic, mild (130-134) and asymptomatic", "Everyone else is admitted.", ["Any chronic case", "Anyone with Na > 120", "Anyone without seizures"]),
        F("rule", "When to give 3% saline now?", "Severe symptoms or a rapidly falling sodium", "Only danger justifies rapid correction.", ["Any Na < 130", "Any SIADH", "Any hypervolemic patient"]),
        F("dose", "How is 3% saline given urgently?", "100 mL over 10 min; recheck 1-2 h; up to 2 more", "Small bolus, frequent checks.", ["1 L over 1 hour", "500 mL push", "10 mL/h for 2 days"]),
        F("tx", "SIADH treatment steps?", "Fix cause → restrict water → salt tablets", "Then urea or a vaptan if needed.", ["NS → 3% → dialysis", "Loop → vaptan → NS", "D5W → insulin → K"]),
        F("tx", "Low-solute diet treatment?", "Restrict water, add salt tablets and/or urea", "Give the kidney solute to excrete water.", ["NS bolus", "Loop diuretic alone", "Vaptan first"]),
        CE("why", "Why can NS worsen SIADH?", "The sodium is excreted while ADH keeps the water", "Net free water is retained."),
        CE("mech", "Why can hypovolemic hyponatremia overcorrect on NS?", "Volume repletion turns off ADH → water diuresis", "Check Na every 4 h.")
      ]),
      S("s11", "How each treatment works and the vaptans", "LO 12: mechanisms; tolvaptan vs conivaptan.", [
        F("moa", "Fluid restriction mechanism?", "Less free water in, so ongoing losses concentrate Na", "Patients often won't adhere.", ["Blocks ADH", "Adds sodium", "Osmotic diuresis"]),
        F("moa", "Salt tablet mechanism?", "Adds solute without water so more water is excreted", "Gentler than 3% saline.", ["Blocks V2 receptors", "Pulls water into cells", "Blocks the loop"]),
        F("moa", "Urea mechanism?", "Filtered osmolyte that pulls free water into urine", "An osmotic diuresis; cheap and safe.", ["Blocks ADH", "Adds sodium", "Suppresses thirst"]),
        F("moa", "Vaptan mechanism?", "Blocks vasopressin receptors → free-water diuresis", "Water leaves; salt stays.", ["Adds sodium", "Blocks Na-K-2Cl", "Raises aldosterone"]),
        F("moa", "Loop diuretic mechanism in hyponatremia?", "Blocks Na-K-2Cl → salt and water diuresis", "Free water intake must stay low.", ["Blocks ADH", "Adds urea", "Holds sodium"]),
        VS("vaptan", "Tolvaptan vs conivaptan?", "Tolvaptan (Samsca): oral V2, ≤ 30 days. Conivaptan (Vaprisol): IV V1A+V2, ≤ 4 days", "Conivaptan is mainly used in HF.", ["Tolvaptan IV V1A; conivaptan oral V2", "Both oral V2", "Both IV for 30 days"]),
        F("avoid", "Where is tolvaptan contraindicated?", "Liver disease", "Liver injury and GI bleed risk; monitor AST/ALT.", ["Heart failure", "SIADH", "Hypothyroidism"]),
        F("avoid", "Vaptan side effects and rule?", "Thirst, dry mouth, polyuria, nausea; do NOT drink more", "Extra water cancels the effect.", ["Edema; drink more", "Bradycardia; restrict salt", "Rash; stop eating"]),
        F("brand", "Brand names of the vaptans?", "Samsca = tolvaptan; Vaprisol = conivaptan", "Know both names.", ["Samsca = conivaptan; Vaprisol = tolvaptan", "Lasix = tolvaptan", "Aldactone = conivaptan"])
      ]),
      S("s12", "Speed limits and ODS", "LO 13-14: correction rates and osmotic demyelination.", [
        F("rate", "Routine hyponatremia correction rate?", "0.5 mEq/L/h; max 8 in the first 24 h", "Slow protects the adapted brain.", ["2 mEq/L/h", "5 mEq/L/h", "Fix to 135 today"]),
        F("rate", "Absolute limits at 24 and 48 hours?", "< 8-10 mEq/L in 24 h; < 18 in 48 h", "Low-ball your numbers.", ["< 18 in 24 h; < 30 in 48 h", "< 4 in 24 h; < 8 in 48 h", "No limits"]),
        F("rate", "Urgent 3% goal?", "Raise 4-6 mEq/L (1-2/h for a few hours)", "Just out of danger, then slow.", ["Raise to 135", "Raise 10-12", "Raise 1 total"]),
        F("rate", "How often to check Na during correction?", "About every 4 h (hourly on 3%; q2-4 h if severe)", "Patients overcorrect easily.", ["Daily", "Weekly", "Only at discharge"]),
        CE("mech", "Why does fast correction cause ODS?", "Neurons low on osmolytes shrink when Na rises fast", "Osmolyte reuptake takes time."),
        F("timing", "When does ODS appear?", "2-6 days after correction", "Often after the patient seemed to recover.", ["Within minutes", "After 6 months", "Before correction"]),
        F("sx", "ODS symptoms?", "Dysarthria, dysphagia, paralysis, seizures, coma", "The pons is classically hit.", ["Polyuria and thirst", "Rash and fever", "Edema and ascites"]),
        F("who", "Highest ODS risk?", "Pre-menopausal women, liver disease, malnourished, alcoholics, Na < 105", "Least brain reserve.", ["Young men with acute drops", "Marathoners", "Hyperglycemic patients"]),
        F("tx", "ODS treatment?", "Re-lower Na with D5W; prevention is key", "MRI may be normal for up to 4 weeks.", ["More 3% saline", "Plasma exchange", "High-dose steroids"])
      ]),
      S("s13", "Hypernatremia", "LO 15: causes, signs, treatment and correction rate.", [
        F("cause", "Three causes of hypernatremia?", "Osmotic diuresis (HHS), insensible losses, diabetes insipidus", "Mostly water loss, not salt gain.", ["SIADH, polydipsia, potomania", "Vomiting, diuretics, adrenal", "HF, cirrhosis, nephrotic"]),
        VS("di", "Central vs nephrogenic DI?", "Central: no ADH. Nephrogenic: kidney ignores ADH", "Either way the collecting duct can't keep water.", ["Central: too much ADH. Nephrogenic: none", "Both: too much ADH", "Both: salt wasting"]),
        F("sx", "Severe hypernatremia signs?", "Delirium, hyperthermia → coma (plus tachycardia, low BP)", "In elders any mental change is ominous.", ["Edema and JVD", "Bradycardia and hypertension", "Polyphagia"]),
        F("tx", "Hypotensive hypernatremic patient: first step?", "0.9% NS to restore BP", "BP before sodium.", ["D5W wide open", "Free water by mouth", "3% saline"]),
        F("tx", "Non-hypotensive hypernatremia treatment?", "Replace free water (hypotonic fluid such as D5W)", "Slowly, over about 48 h.", ["NS bolus", "Fluid restriction", "Salt tablets"]),
        F("rate", "Hypernatremia correction limits?", "≤ 0.5 mEq/L/h and ≤ 10-12 per day, over 48 h", "Check Na every 2-3 h at first.", ["≤ 2/h and ≤ 24/day", "Fix within 6 h", "≤ 0.1/h"]),
        CE("mech", "Too-fast hypernatremia correction causes?", "Cerebral edema and seizures", "Water rushes into adapted neurons.")
      ]),
      S("s14", "SIADH vs cerebral salt wasting", "LO 16: pathophysiology, causes and the contrast.", [
        CE("mech", "SIADH: why salty urine if hyponatremic?", "ECF expands, so the kidney stops reabsorbing Na", "That keeps the patient euvolemic."),
        F("cause", "Paraneoplastic SIADH cancers?", "Lung, pancreas, prostate, renal carcinomas", "Tumors secrete ADH.", ["Skin, thyroid, breast", "Lymphoma only", "Brain and bone"]),
        F("cause", "Drugs that increase ADH?", "SSRIs, TCAs, carbamazepine, chemo, MDMA, neuroleptics", "Stop the drug first.", ["Loops and thiazides", "Lithium and demeclocycline", "Insulin and metformin"]),
        F("cause", "Drugs that potentiate ADH?", "Carbamazepine, cyclophosphamide, NSAIDs, amiodarone", "They boost the kidney's ADH response.", ["SSRIs and TCAs", "Furosemide and HCTZ", "Statins and ACEI"]),
        F("timing", "SIADH after pituitary surgery peaks when?", "Post-op day 6-7", "ADH leaks late from the injured gland.", ["Post-op day 1", "During surgery", "After 1 year"]),
        F("who", "Who gets a reset osmostat?", "The elderly and patients with TB or malnutrition", "ADH flows at a lower normal.", ["Young athletes", "Patients with DI", "Children with asthma"]),
        VS("csw", "SIADH vs CSW volume and treatment?", "SIADH: euvolemic, restrict water. CSW: hypovolemic, isotonic saline", "Both have high urine Na; volume decides.", ["SIADH: hypovolemic, saline. CSW: euvolemic, restrict", "Both: restrict water", "Both: saline"]),
        F("cause", "Classic trigger and defect in CSW?", "Subarachnoid hemorrhage; proximal tubule Na wasting", "Also called renal salt wasting.", ["Lung cancer; ADH excess", "Lithium; collecting duct", "Pituitary surgery; ADH leak"])
      ])
    ]
  });
})();
