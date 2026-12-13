/* Exam review · Sodium Disorders (Gulczinski) · LOs 11-16 + sections. */
(function () {
  "use strict";
  var Q = Review.Q, S = Review.S, P = Review.P, N = "sodium-disorders";

  Review.lo(N, 11, [
    Q("Why must you find the cause before treating hyponatremia?", "Symptoms look the same, but treatment depends on the etiology", ["All hyponatremia is treated with normal saline", "The cause never changes the treatment plan", "Only the sodium number decides the treatment"], "NS helps hypovolemia but can worsen SIADH."),
    Q("How is hyponatremia graded by level?", "Mild 130-134, moderate 121-129, severe 120 or less", ["Mild 120-134, moderate 110-119, severe <110", "Mild 135-140, moderate 130-134, severe <130", "Mild 125-134, moderate 115-124, severe <115"], "Also classify by timing and symptoms."),
    Q("When is hyponatremia called chronic?", "Over 48 hours, or unknown duration", ["Over 6 hours", "Over 2 weeks only", "Only if asymptomatic"], "Treat unknown duration as chronic."),
    Q("Who can go home with outpatient follow-up?", "Chronic, mild (130-134), asymptomatic", ["Moderate with confusion", "Severe with seizures", "Any Na under 125"], "Under 130 or symptomatic is admitted."),
    Q("Which symptoms count as severe and call for 3% saline?", "Seizures, obtundation, coma, respiratory arrest", ["Mild nausea and generalized malaise", "Fatigue and trouble concentrating", "Leg cramps and mild unsteadiness"], "Life-threatening cerebral edema."),
    Q("Emergency treatment for severe symptomatic hyponatremia?", "100 mL of 3% saline over 10 minutes, repeat up to twice", ["1 L 0.9% NS over 1 hour", "Fluid restriction to 1 L/day", "Oral salt tablets"], "Goal: raise Na only 4-6."),
    Q("What is the goal of emergency 3% saline?", "Raise Na only 4-6 mEq/L, just out of danger", ["Normalize Na to 140 quickly", "Raise Na 20 mEq/L in an hour", "Raise Na 12 in the first hour"], "Small rise stops brain swelling."),
    Q("Which drugs should be stopped as part of fixing the cause?", "Thiazides and SSRIs, and hypotonic IV fluids", ["Loop diuretics and ACE inhibitors", "Statins and aspirin", "Insulin and metformin"], "Common culprits."),
    Q("Which hormones should be replaced if deficient?", "Thyroid, glucocorticoid or mineralocorticoid", ["Insulin and glucagon", "Testosterone and estrogen", "Growth hormone only"], "Hypothyroidism and adrenal insufficiency cause hyponatremia."),
    Q("Which hyponatremias are treated with fluid restriction?", "SIADH, polydipsia, and hypervolemic states", ["Hypovolemic GI or renal salt loss", "Hyperglycemic hyponatremia", "Irrigation-fluid hyponatremia"], "About 1200 mL/day."),
    Q("Which hyponatremia is treated with 0.9% normal saline?", "Hypovolemic (GI or renal salt loss)", ["SIADH", "Heart failure", "Psychogenic polydipsia"], "Restoring volume shuts off baroreceptor ADH."),
    Q("When are salt tablets used?", "SIADH, polydipsia or low-solute diet when restriction fails", ["Heart failure with edema and an S3 gallop", "Cirrhosis with ascites and leg swelling", "Hypovolemic shock from vomiting and diarrhea"], "Contraindicated in HF and cirrhosis."),
    Q("Why are salt tablets contraindicated in heart failure and cirrhosis?", "They add sodium to already salt-overloaded patients", ["They cause hypokalemia", "They don't raise sodium at all", "They cause hypoglycemia"], "Worsens edema and ascites."),
    Q("Which hyponatremia is treated with urea?", "Low-solute diet (beer potomania, tea and toast)", ["Hypovolemic shock", "Cerebral salt wasting first-line", "Heart failure with edema"], "Adds solute to excrete water."),
    Q("Which hyponatremia is treated with loop diuretics?", "Hypervolemic states (HF, cirrhosis)", ["Hypovolemic GI loss", "Hyperglycemia", "Irrigation fluid absorption"], "Removes salt and free water."),
    Q("When are vaptans used?", "Hospitalized, symptomatic Na under 125 resistant to other methods", ["First line for all mild hyponatremia", "Outpatient for years", "Hypovolemic hyponatremia"], "Hypervolemic or euvolemic, resistant cases.")
  ]);

  Review.lo(N, 12, [
    Q("How does fluid restriction work?", "Lowers free water intake below what the kidney can clear", ["Adds solute to the urine so water follows it", "Blocks ADH receptors in the collecting duct", "Raises aldosterone so sodium is reabsorbed"], "Net water loss raises Na."),
    Q("How does IV normal saline fix hypovolemic hyponatremia?", "Restores volume, which turns off baroreceptor-driven ADH", ["Adds so much sodium it overwhelms water", "Blocks ADH receptors directly", "Causes an osmotic diuresis"], "Then the kidney excretes the extra water."),
    Q("How do salt tablets raise sodium?", "Solute load without water, so more free water is excreted", ["Directly blocking ADH", "Shifting sodium out of cells", "Increasing aldosterone"], "Gentler than hypertonic saline."),
    Q("How does urea work?", "Freely filtered osmole pulls free water into the urine", ["Blocks V2 receptors", "Blocks the Na-K-Cl cotransporter", "Adds sodium directly"], "Osmotic diuresis; cheap and safe."),
    Q("How do loop diuretics help hyponatremia?", "Block Na reabsorption and impair urine concentration", ["Block ADH release from the pituitary", "Add solute to plasma", "Increase thirst"], "More free water leaves."),
    Q("How do vaptans work?", "Block vasopressin receptors for a selective free-water diuresis", ["Add sodium to the blood so water follows it out", "Block aldosterone so sodium is lost in the urine", "Block the loop of Henle like a strong diuretic"], "Aquaresis."),
    Q("Which side effect of vaptans should patients be warned about?", "Thirst; they should not drink extra fluid", ["Hypoglycemia; they should eat extra sugar", "Hyperkalemia; they should avoid bananas", "Bradycardia; they should avoid exercise"], "Vaptans cause a free-water diuresis and thirst; extra drinking would blunt the effect."),
    Q("Tolvaptan (Samsca): route and key limits?", "Oral, V2-selective, start in hospital, max 30 days, liver injury", ["IV, V1A and V2, max 4 days", "Oral, start at home, lifelong use", "IV, outpatient infusion weekly"], "Many drug interactions."),
    Q("Conivaptan (Vaprisol): route and limits?", "IV, V1A and V2, max 4 days", ["Oral, V2-selective, max 30 days", "Oral, lifelong", "IV push once only"], "Hospital use only."),
    Q("Tolvaptan's notable toxicity?", "Liver injury", ["Ototoxicity", "Pulmonary fibrosis", "Agranulocytosis"], "Limits duration to 30 days.")
  ]);

  Review.lo(N, 13, [
    Q("Usual safe correction rate with any method?", "About 0.5 mEq/L per hour", ["About 2 mEq/L per hour all day", "About 5 mEq/L per hour", "As fast as possible"], "No more than 8 in the first 24 hours."),
    Q("Usual goal in the first 24 hours?", "No more than 8 mEq/L", ["At least 20 mEq/L", "Exactly 15 mEq/L", "Normalize to 140"], "Avoid osmotic demyelination."),
    Q("Maximum correction limits?", "Under 8-10 in 24 h and under 18 in 48 h", ["Under 20 in 24 h and under 30 in 48 h", "Under 4 in 24 h only", "No limits once symptomatic"], "Absolute ceilings."),
    Q("Emergency 3% saline rate?", "1-2 mEq/L per hour for a few hours, total 4-6", ["10 mEq/L per hour until 140", "0.1 mEq/L per hour", "Raise to 135 in 1 hour"], "Then slow down."),
    Q("Why aim low on the target?", "Patients correct faster than expected", ["Patients always under-correct", "Labs are inaccurate", "Low targets prevent edema"], "Low-ball it and recheck often."),
    Q("How often should sodium be checked during correction?", "About every 4 hours; every 2-4 when severe", ["Once a day, at the morning lab draw", "Once a week, at the outpatient visit", "Only at discharge, to confirm it's normal"], "Catch overcorrection early."),
    Q("Why isn't normal saline right for everyone?", "In SIADH the salt is excreted and the water kept, lowering Na further", ["Normal saline contains no sodium, so it only adds water", "Normal saline always causes dangerous hypernatremia", "Normal saline can't be given IV in an outpatient"], "Urine osm higher than NS's 308 means net water retention."),
    Q("Sodium deficit formula?", "TBW x desired change in Na", ["Weight x Na", "TBW / Na", "Na x 2 + glucose/18"], "TBW = weight x 0.6 men, 0.5 women."),
    Q("TBW for a 70 kg man?", "42 L", ["35 L", "70 L", "28 L"], "70 x 0.6."),
    Q("TBW for a 60 kg woman?", "30 L", ["36 L", "60 L", "24 L"], "60 x 0.5."),
    Q("70 kg man, raise Na by 6. Sodium deficit?", "252 mEq", ["420 mEq", "180 mEq", "42 mEq"], "42 x 6."),
    Q("A patient's Na rose from 112 to 124 in 24 hours. Concern?", "Overcorrection: 12 is above the 8-10 limit", ["Under-correction", "Perfect correction", "Should have been 20"], "Risk of osmotic demyelination.")
  ]);

  Review.lo(N, 14, [
    Q("What causes osmotic demyelination syndrome?", "Correcting chronic hyponatremia too fast after the brain shed osmolytes", ["Correcting acute hyponatremia slowly", "Hypernatremia corrected slowly", "Giving vaptans for one day"], "Brain cells shrink and demyelinate."),
    Q("Another name for osmotic demyelination?", "Central pontine myelinolysis", ["Wernicke encephalopathy", "Guillain-Barré syndrome", "Multiple sclerosis"], "Pons especially affected."),
    Q("When do ODS symptoms appear?", "2-6 days after correction", ["Within minutes", "Months later", "Before treatment starts"], "Delay makes it easy to miss."),
    Q("ODS symptoms?", "Dysarthria, dysphagia, seizures, paralysis, behavior change, coma", ["Fever, rash, arthritis, conjunctivitis and diarrhea", "Polyuria, thirst, weight loss and blurred vision", "Peaked T waves, muscle weakness and paresthesias"], "Often irreversible."),
    Q("Who is at highest risk for ODS?", "Premenopausal women, liver disease, malnutrition, alcohol use, Na under 105", ["Young healthy men with acute hyponatremia from marathon running", "Patients with a sodium of 132 that is corrected slowly", "Children with gastroenteritis given oral rehydration"], "Plus severe chronic cases."),
    Q("Is ODS reversible?", "Often not", ["Always fully", "Yes, within hours", "Yes, with antibiotics"], "Prevention is key."),
    Q("Why might early MRI be normal in ODS?", "MRI changes can lag up to 4 weeks", ["ODS never shows on MRI", "MRI is always positive day 1", "Only CT shows it"], "Clinical diagnosis first."),
    Q("Treatment if overcorrection is caught?", "Re-lower sodium with D5W (only partly effective)", ["Give 3% saline", "Give salt tablets", "Restrict fluid further"], "Prevention matters more.")
  ]);

  Review.lo(N, 15, [
    Q("Most hypernatremia comes from what?", "Water loss, not sodium gain", ["Eating too much salt", "Too much aldosterone", "Too much ADH"], "Usually lost or unreplaced water."),
    Q("Which causes of hypernatremia are listed?", "Osmotic diuresis (HHS), insensible losses, central or nephrogenic DI", ["SIADH, psychogenic polydipsia and hypotonic IV fluids", "Heart failure, cirrhosis and nephrotic syndrome", "Beer potomania, tea-and-toast diet and marathon running"], "Water losses."),
    Q("Who is especially vulnerable to hypernatremia?", "Elderly or impaired people who can't reach water or sense thirst", ["Young athletes who drink freely", "Patients on fluid restriction for SIADH", "People with high-salt diets who drink"], "Access to water protects."),
    Q("Signs of hypernatremia?", "Hypovolemia: tachycardia, low BP; severe: delirium, hyperthermia, coma", ["Volume overload: edema, crackles, JVD and an S3 gallop", "Bradycardia and hypertension with a wide pulse pressure", "Peaked T waves, paresthesias and ascending weakness"], "Cells shrink."),
    Q("Any mental status change in an elderly hypernatremic patient means?", "Ominous; take it seriously", ["Normal aging", "Mild and expected", "Unrelated to sodium"], "Elderly present atypically."),
    Q("Hypernatremia correction rate?", "No more than 0.5 mEq/L/h and 10-12 mEq/L/day, over 48 h", ["About 2 mEq/L/h until the sodium is normal", "As fast as possible to protect the brain", "About 20 mEq/L in the first 24 hours"], "Check Na every 2-3 h, then every 4 h."),
    Q("What happens if hypernatremia is corrected too fast?", "Neurons swell: cerebral edema and seizures", ["Osmotic demyelination", "Hyperkalemia", "Kidney stones"], "The opposite direction of ODS."),
    Q("Hypotensive hypernatremic patient: first fluid?", "0.9% normal saline (BP before sodium)", ["D5W", "3% saline", "Fluid restriction"], "Restore perfusion first."),
    Q("Normotensive hypernatremia: how to replace water?", "Free water (D5W IV or tube flushes)", ["3% saline", "Salt tablets", "Normal saline boluses"], "Replace the free water deficit.")
  ]);

  Review.lo(N, 16, [
    Q("What is SIADH?", "ADH released without an osmotic or volume stimulus", ["ADH deficiency from posterior pituitary injury", "Aldosterone excess from an adrenal adenoma", "Renal sodium wasting after a brain injury"], "Water is kept inappropriately."),
    Q("SIADH lab criteria?", "Na <135, serum osm <280, euvolemic, urine not maximally dilute", ["Na >145, serum osm >295", "Na <135, hypovolemic, low urine Na", "Na <135, edema, high BUN"], "Urine inappropriately concentrated."),
    Q("Which cancers cause paraneoplastic SIADH?", "Lung, pancreas, prostate, renal", ["Melanoma and sarcoma", "Thyroid and breast only", "Skin and bone"], "Small-cell lung is classic (standard teaching)."),
    Q("What is reset osmostat?", "ADH set point lowered; seen in elderly, TB, malnutrition", ["ADH completely absent; seen after pituitary surgery", "Kidneys ignore ADH; seen with lithium therapy", "A pituitary tumor making excess ACTH and cortisol"], "A form of SIADH."),
    Q("Which drugs cause SIADH?", "SSRIs, tricyclics, carbamazepine, chemo, ecstasy, NSAIDs, amiodarone", ["Loop diuretics and ACE inhibitors", "Insulin and metformin", "Statins and aspirin"], "Plus neuroleptics and cyclophosphamide."),
    Q("Which non-drug triggers cause SIADH?", "Pain, major surgery, pulmonary and CNS disease", ["Vomiting and diarrhea", "Heart failure", "Cirrhosis"], "Also cancer."),
    Q("When does SIADH after transsphenoidal pituitary surgery peak?", "Post-op day 6-7", ["Day 1", "Day 30", "Within 1 hour"], "A late complication."),
    Q("SIADH treatment sequence?", "Fix reversible causes, fluid restriction, then salt tablets with meals", ["Normal saline boluses first, then free water if needed", "Vaptans first for every patient, then fluid restriction", "Loop diuretic alone, with no fluid or salt changes"], "Restriction first."),
    Q("What is cerebral salt wasting?", "After a CNS event (esp. SAH) the kidney wastes sodium, causing hypovolemia", ["Excess ADH with normal volume after a CNS event or lung cancer", "Too much salt intake causing thirst and then water retention", "A pituitary tumor making excess ADH with edema and weight gain"], "Volume depleted."),
    Q("Key difference between SIADH and cerebral salt wasting?", "SIADH is euvolemic; CSW is hypovolemic", ["SIADH is hypovolemic; CSW is euvolemic", "Both are hypervolemic", "They are identical"], "Volume status decides treatment."),
    Q("Treatment of SIADH vs CSW?", "SIADH: fluid restrict; CSW: isotonic (sometimes hypertonic) saline", ["SIADH: saline; CSW: fluid restriction", "Both: fluid restriction", "Both: vaptans"], "Restricting a CSW patient worsens hypovolemia."),
    Q("Long-term treatment of cerebral salt wasting?", "Salt tablets", ["Fluid restriction", "Vaptans", "Loop diuretics"], "Replace ongoing renal salt loss.")
  ]);

  Review.add(N, "tx", [
    Q("Na 116 with a seizure. First treatment?", "100 mL 3% saline over 10 min, repeat up to twice", ["1 L normal saline over 30 minutes", "Fluid restriction to 800 mL/day", "Tolvaptan 15 mg orally"], "Goal only +4-6.", 11),
    Q("Na 126, euvolemic, SIADH from an SSRI, mild symptoms. Plan?", "Stop or change the SSRI and fluid restrict (~1200 mL/day)", ["Normal saline 2 L", "3% saline bolus", "Loop diuretic and salt load"], "Fix the cause, then restrict.", 11),
    Q("SIADH not responding to fluid restriction. Next?", "Salt tablets with meals", ["Normal saline boluses", "D5W", "Thiazide diuretic"], "Adds solute to excrete water.", 16),
    Q("Na 128 after 3 days of vomiting, dry mucous membranes, orthostatic. Plan?", "Isotonic normal saline", ["Fluid restriction", "Salt tablets alone", "Tolvaptan"], "Hypovolemic: restore volume.", 11),
    Q("Na 127 in decompensated HFrEF with edema. Plan?", "Sodium and fluid restriction plus loop diuretic", ["Normal saline boluses to restore perfusion", "Salt tablets with meals plus free water", "3% saline infusion until sodium normalizes"], "Hypervolemic.", 11),
    Q("Na 124 in cirrhosis with ascites. Which is contraindicated?", "Salt tablets", ["Fluid restriction", "Sodium restriction", "Treating the cause"], "Adds salt to an overloaded patient.", 11),
    Q("Na 122 from beer potomania. Plan?", "Increase solute (urea or food), avoid fast correction; check Na often", ["Large normal saline boluses until sodium reaches 135", "Vaptans for 30 days to produce a free-water diuresis", "Strict 500 mL fluid restriction and discharge home"], "High ODS risk in alcohol use.", 11),
    Q("Na 128 with glucose 700. Plan?", "Treat the hyperglycemia; Na corrects", ["3% saline", "Fluid restriction", "Salt tablets"], "Corrected Na is about 140.", 9),
    Q("Na 125 after TURP with glycine irrigation. Plan?", "0.9% normal saline", ["Fluid restriction", "3% saline routinely", "Vaptans"], "Isotonic irrigation hyponatremia.", 9),
    Q("Hospitalized, symptomatic, Na 123, euvolemic, failed restriction and salt. Option?", "Vaptan (tolvaptan or conivaptan) in hospital", ["Discharge on tolvaptan for 6 months", "Normal saline boluses", "Thiazide"], "Resistant cases.", 11),
    Q("Na 112 rose to 121 in the first 24 h. What now?", "Stop further correction; consider re-lowering with D5W", ["Continue 3% saline until sodium reaches 135", "Add salt tablets to keep the rise going", "Nothing; a 9-point rise is within limits"], "Over 8-10 in 24 h risks ODS.", 14),
    Q("Na 158 in a hypotensive nursing-home patient. First fluid?", "0.9% normal saline", ["D5W", "Fluid restriction", "3% saline"], "BP before sodium.", 15),
    Q("Na 156, stable BP, elderly. Plan?", "Replace free water (D5W or flushes) over 48 h, ≤10-12/day", ["Correct to 140 within 6 hours using D5W", "Continue normal saline only until 145", "Salt tablets with meals to balance the water"], "Slow correction prevents cerebral edema.", 15),
    Q("Na 129 after subarachnoid hemorrhage, orthostatic, high urine Na. Plan?", "Isotonic saline (cerebral salt wasting)", ["Fluid restriction (SIADH)", "Vaptans", "Loop diuretics"], "Restricting CSW worsens volume.", 16),
    Q("Mild dehydration in a toddler, tolerating liquids. First-line?", "Oral rehydration solution (Pedialyte)", ["Apple juice diluted with water", "Flat ginger ale in small sips", "Homemade chicken broth"], "Balanced sugar and sodium.", 5),
    Q("Hypovolemic shock. Which IV fluid?", "0.9% NS or lactated Ringer's", ["D5W at a high rate", "0.45% saline alone", "3% saline boluses"], "Isotonic stays extracellular.", 5)
  ]);

  Review.add(N, "wu", [
    Q("First three steps in hyponatremia?", "Confirm low Na, check serum osmolality, then volume status if hypotonic", ["Check volume status, start normal saline, then recheck the sodium", "Order a CT head first, then check the sodium and glucose", "Give 3% saline first, then draw labs once the patient is stable"], "Classify before treating.", 7),
    Q("Four labs for hyponatremia?", "Serum Na, serum osm, urine Na, urine osm", ["CBC, BMP, LFTs, lipase", "TSH, cortisol, ACTH, renin", "Troponin, BNP, D-dimer, lactate"], "Then TSH/cortisol as needed.", 7),
    Q("Na 129, serum osm 302, glucose 520. Category?", "Hypertonic (dilutional) hyponatremia", ["Hypotonic euvolemic", "Isotonic", "Hypotonic hypovolemic"], "Glucose draws water out of cells.", 7),
    Q("Na 126, serum osm 268, edema, JVD. Category?", "Hypotonic hypervolemic", ["Hypotonic hypovolemic", "Hypertonic", "Isotonic"], "HF picture.", 7),
    Q("Na 126, osm 265, urine osm 60, urine Na 8, drinks 8 L/day. Diagnosis?", "Psychogenic polydipsia", ["SIADH", "Cerebral salt wasting", "Hypovolemia"], "Maximally dilute urine.", 8),
    Q("Na 127, euvolemic, urine osm 480, urine Na 55, low BUN and uric acid. Diagnosis?", "SIADH", ["Polydipsia", "Hypovolemia from vomiting", "Beer potomania"], "Concentrated urine with Na.", 8),
    Q("Concentrated urine, low urine Na, high BUN and uric acid. Diagnosis?", "Reduced effective circulating volume", ["Syndrome of inappropriate ADH", "Psychogenic polydipsia", "Beer potomania"], "Kidneys conserving Na.", 8),
    Q("Euvolemic hyponatremia. Which endocrine tests?", "TSH and cortisol", ["PTH and vitamin D", "Insulin and C-peptide", "Prolactin and LH"], "Hypothyroidism and adrenal insufficiency mimic SIADH.", 10),
    Q("How do you assess volume status?", "JVD, edema, crackles, orthostatics, mucous membranes", ["A single urine sodium value", "A chest x-ray looking for effusions", "Hemoglobin and hematocrit alone"], "Bedside exam.", 7),
    Q("Osmolar gap present. Think?", "Methanol or ethylene glycol", ["SIADH", "Hypothyroidism", "Polydipsia"], "Unmeasured osmole.", 1),
    Q("Hypovolemic hyponatremia with high urine Na. Think?", "Diuretics, ACE inhibitor, mineralocorticoid deficiency, CSW", ["Vomiting, diarrhea, ileostomy and NG suction", "Burns, sweating, fever and tachypnea", "Poor intake, dementia and painful swallowing"], "Renal salt loss.", 10),
    Q("Marathon runner confused at the finish. First step before giving fluid?", "Check the sodium", ["Give 2 L of water", "Give sports drink", "Give normal saline right away"], "Exercise-associated hyponatremia is possible.", 10)
  ]);

  Review.add(N, "lhf", [
    Q("Normal Na?", "135-145", ["130-140", "140-150", "125-135"], "Hyponatremia <135.", 6),
    Q("Normal serum osm?", "280-295", ["135-145", "300-320", "250-270"], "Calculated: 2Na + BUN/2.8 + glu/18.", 7),
    Q("ADH acts where?", "Collecting duct", ["Distal tubule", "PCT", "Glomerulus"], "Free water only.", 1),
    Q("Aldosterone acts where?", "Distal tubule", ["Collecting duct only", "PCT", "Loop"], "Na in, K/H out.", 1),
    Q("Osmoreceptors are near?", "Third ventricle", ["Carotid sinus", "Atria", "Kidney"], "Thirst and ADH.", 1),
    Q("Max correction in 24 h?", "8-10 mEq/L", ["20 mEq/L", "4 mEq/L", "15 mEq/L"], "And <18 in 48 h.", 13),
    Q("3% saline emergency goal?", "+4-6 mEq/L", ["+15 mEq/L", "+1 mEq/L", "Normal Na"], "Out of danger.", 13),
    Q("Hypernatremia max rate?", "0.5 mEq/L/h, 10-12/day", ["2 mEq/L/h, 30/day", "1 mEq/L/h, 20/day", "No limit if stable"], "Over 48 h.", 15),
    Q("Tolvaptan max duration?", "30 days", ["4 days", "1 year", "1 day"], "Liver injury.", 12),
    Q("Conivaptan route?", "IV", ["Oral", "Subcutaneous", "Inhaled"], "Max 4 days.", 12),
    Q("ODS onset after correction?", "2-6 days", ["Minutes", "Months", "Before correction"], "Often irreversible.", 14),
    Q("Corrected Na adds how much per 100 glucose over 100?", "2", ["1.6", "5", "0.5"], "Per the lecture.", 9),
    Q("D5W share staying intravascular?", "About 8%", ["About 75%", "About 50%", "About 25%"], "Free water.", 5),
    Q("SIADH volume status?", "Euvolemic", ["Hypovolemic", "Hypervolemic", "Variable always"], "CSW is hypovolemic.", 16),
    Q("Most hypernatremia is?", "Water loss", ["Salt gain", "Aldosterone excess", "SIADH"], "Elderly without access to water.", 15),
    Q("TBW for women uses?", "0.5 x weight", ["0.6 x weight", "0.4 x weight", "0.7 x weight"], "0.6 for men.", 13),
    Q("Salt tablets contraindicated in?", "HF and cirrhosis", ["SIADH", "Polydipsia", "Low-solute diet"], "Salt overload.", 11),
    Q("Most volume-sensitive cells?", "Neurons", ["Hepatocytes", "Myocytes", "Red cells"], "Cerebral edema.", 6)
  ]);

  Review.patient(N, P("Seizing with low sodium", "A 34-year-old woman ran a marathon, drinking water at every station. At the finish she is confused, then has a seizure.", [
    S("Work-up", "", "What should you check before giving any fluid?", "Serum sodium", ["Blood glucose only", "Troponin", "CK only"], "Exercise-associated hyponatremia."),
    S("Results", "Na 118.", "Treatment now?", "100 mL 3% saline over 10 min, repeat up to twice", ["1 L normal saline", "Fluid restriction alone", "Oral salt tablets"], "Severe symptoms."),
    S("Goal", "", "How far do you raise the Na acutely?", "4-6 mEq/L", ["To 140", "20 mEq/L", "1 mEq/L"], "Just out of danger."),
    S("Monitoring", "Seizure stops; Na 123.", "How fast for the rest of the first 24 h?", "Total no more than 8-10 in 24 h; check Na every 2-4 h", ["Normalize to 140 by tonight with 3% saline", "Stop checking now that the seizure has ended", "Raise it another 20 to be safe from relapse"], "Avoid ODS."),
    S("Mechanism", "", "Why did this happen?", "Large low-solute water intake with high ADH from exertion", ["Salt loss in sweat alone, without water intake", "Hyperglycemia from sports drinks and gels", "Acute renal failure from dehydration"], "Water excess.")
  ], 11));

  Review.patient(N, P("Smoker with low sodium", "A 66-year-old man with a 60 pack-year history has fatigue. Na 124. He looks euvolemic.", [
    S("Work-up", "Serum osm 262.", "Category?", "Hypotonic hyponatremia", ["Hypertonic", "Isotonic", "Pseudohyponatremia"], "Osm under 280."),
    S("Work-up", "Urine osm 510, urine Na 62, BUN and uric acid low. TSH and cortisol normal.", "Diagnosis?", "SIADH", ["Psychogenic polydipsia", "Hypovolemia", "Beer potomania"], "Concentrated urine with Na, euvolemic."),
    S("Work-up", "", "What cause worries you most?", "Paraneoplastic lung cancer", ["Drinking too much water", "Kidney stones", "Heart failure"], "Smoker with SIADH."),
    S("Treatment", "", "First treatment?", "Fluid restriction (~1200 mL/day)", ["Normal saline", "3% saline", "Loop diuretic and salt"], "SIADH first line."),
    S("Treatment", "Two weeks later Na is 125 despite restriction.", "Next?", "Salt tablets with meals", ["Normal saline boluses", "Thiazide", "D5W"], "Solute load."),
    S("Pitfall", "", "Why would normal saline be a mistake here?", "In SIADH the salt is excreted and the water kept", ["NS has no sodium", "NS causes hyperkalemia", "NS is always fine"], "Can lower Na further.")
  ], 16));

  Review.patient(N, P("Confused nursing-home resident", "An 88-year-old woman with dementia has a fever and has barely drunk for 3 days. She is more confused. BP 86/50, HR 118.", [
    S("Results", "Na 162.", "Main mechanism?", "Water loss without replacement", ["Excess salt intake", "SIADH", "Cerebral salt wasting"], "Can't sense thirst or reach water."),
    S("Treatment", "", "First fluid?", "0.9% normal saline", ["D5W", "Fluid restriction", "3% saline"], "BP before sodium."),
    S("Treatment", "BP now 118/70.", "Next?", "Replace free water (D5W) over 48 h", ["Keep NS only", "Salt tablets", "Correct to 140 in 6 h"], "Free water deficit."),
    S("Rate", "", "Correction speed?", "≤0.5 mEq/L/h and 10-12/day", ["2 mEq/L/h", "As fast as possible", "20/day"], "Check Na every 2-3 h."),
    S("Complication", "", "Danger of correcting too fast?", "Cerebral edema and seizures", ["Osmotic demyelination", "Hyperkalemia", "Kidney stones"], "Brain cells swell.")
  ], 15));

  Review.patient(N, P("Alcohol and a low sodium", "A 50-year-old man drinks 18 beers a day and eats little. He is unsteady and confused.", [
    S("Results", "Na 108, urine osm 70, urine Na 10.", "Diagnosis?", "Beer potomania", ["SIADH", "Cerebral salt wasting", "Hyperglycemia"], "Low solute, dilute urine."),
    S("Risk", "", "Why is he high-risk during treatment?", "Alcohol use, malnutrition and Na <105-110 raise ODS risk", ["Alcohol protects the brain", "Men never get ODS", "Low Na corrects slowly in drinkers"], "Classic ODS setup."),
    S("Treatment", "", "Correction plan?", "Gentle correction, ≤8 in 24 h, Na every 2-4 h", ["Normalize to 140 tonight", "Fluid restrict and walk away", "3% saline continuously"], "He'll autocorrect fast once he gets solute."),
    S("Complication", "Day 4: new slurred speech and trouble swallowing after Na rose 14 in a day.", "Diagnosis?", "Osmotic demyelination syndrome", ["Stroke from hypertension", "Wernicke only", "Alcohol withdrawal"], "Delayed after overcorrection."),
    S("Treatment", "", "What can be tried?", "Re-lower Na with D5W; often irreversible", ["3% saline to protect the myelin", "Salt tablets to stabilize the sodium", "Broad antibiotics for presumed infection"], "Prevention is key.")
  ], 14));

  Review.patient(N, P("After a brain bleed", "Day 5 after subarachnoid hemorrhage, a 45-year-old woman's Na falls to 128. She is orthostatic with dry mucous membranes; urine Na is 90.", [
    S("Diagnosis", "", "Diagnosis?", "Cerebral salt wasting", ["SIADH", "Psychogenic polydipsia", "Hyperglycemia"], "Hypovolemic with renal Na loss after a CNS event."),
    S("Compare", "", "What would SIADH look like instead?", "Euvolemic", ["Hypovolemic", "Hypervolemic", "Same volume as CSW"], "Volume decides."),
    S("Treatment", "", "Treatment?", "Isotonic saline (sometimes hypertonic)", ["Fluid restriction", "Vaptans", "Loop diuretic"], "Restricting her would worsen perfusion."),
    S("Long term", "", "Long-term?", "Salt tablets", ["Fluid restriction", "Tolvaptan for a year", "Thiazide"], "Replace ongoing loss.")
  ], 16));
})();
