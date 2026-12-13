/* Exam review · Sodium Disorders (Gulczinski) · LOs 1-10. Correction-rate numbers (LO 13) are tested; no other doses. */
(function () {
  "use strict";
  var Q = Review.Q, N = "sodium-disorders";

  Review.lo(N, 1, [
    Q("Total body water is about what share of body weight?", "50-60%", ["20-30%", "70-80%", "35-40%"], "Roughly 60% in men and 50% in women; less with age and fat."),
    Q("How is total body water divided?", "2/3 intracellular, 1/3 extracellular", ["1/3 intracellular, 2/3 extracellular", "Half and half", "3/4 intracellular, 1/4 extracellular"], "ECF is the smaller compartment."),
    Q("How is the ECF divided in this lecture?", "75% interstitial, 25% vascular", ["25% interstitial, 75% vascular", "50% interstitial, 50% vascular", "90% interstitial, 10% vascular"], "Most ECF is between the cells, not in the vessels."),
    Q("Why does ECF osmolality determine cell volume?", "Sodium stays outside cells, but water crosses membranes freely", ["Sodium moves freely into cells with water", "Cell membranes block water movement", "Proteins pump water out of cells"], "Water follows osmolality across cell membranes; sodium can't follow, so it sets the gradient."),
    Q("Which force wins when osmotic and hydrostatic pressures disagree?", "Osmotic pressure", ["Hydrostatic pressure", "They always cancel out", "Atmospheric pressure"], "Osmotic pressure trumps hydrostatic in moving water."),
    Q("What keeps water inside blood vessels?", "Oncotic pressure from plasma proteins that can't cross capillary pores", ["Sodium trapped in red blood cells", "ADH acting on the capillary wall", "Hydrostatic pressure from the heart alone"], "Albumin holds water in; low albumin lets it leak out."),
    Q("Where are the volume (pressure) sensors?", "Atria, pulmonary vessels, carotid sinus, aortic arch, juxtaglomerular apparatus", ["Third ventricle osmoreceptors and the supraoptic nucleus only", "Collecting duct, loop of Henle and proximal tubule cells", "Liver, spleen, pancreas and the mesenteric circulation"], "Baroreceptors sense stretch; osmoreceptors are separate."),
    Q("Where does aldosterone act and what does it do?", "Distal tubule: Na reabsorbed, water follows, K and H lost", ["Collecting duct: free water only", "Proximal tubule: glucose reabsorbed", "Loop of Henle: Mg reabsorbed"], "Aldosterone changes volume because water follows the sodium."),
    Q("Where does ADH act and what does it do?", "Collecting duct: retains free water only", ["Distal tubule: retains sodium and water", "Proximal tubule: retains bicarbonate", "Glomerulus: lowers filtration"], "ADH concentrates urine and dilutes plasma; it doesn't move sodium."),
    Q("Where is ADH released from?", "Posterior pituitary", ["Anterior pituitary", "Adrenal cortex", "Juxtaglomerular cells"], "Made in the hypothalamus, released from the posterior pituitary."),
    Q("Which effects does ADH produce?", "Concentrated urine, diluted plasma, thirst", ["Dilute urine, concentrated plasma, no thirst", "Sodium retention and potassium loss", "Lower blood glucose"], "Free water retention dilutes plasma."),
    Q("Where are osmoreceptors?", "Near the third ventricle", ["In the carotid sinus", "In the atria", "In the collecting duct"], "They sense rising osmolality and trigger thirst and ADH."),
    Q("What happens to ADH when ECF volume falls about 10%?", "ADH is released regardless of osmolality", ["ADH stops completely", "ADH is released only if osmolality is high", "ADH falls by 10%"], "Volume defense overrides osmolality: the basis of hypovolemic hyponatremia."),
    Q("Calculated serum osmolality formula?", "2 x Na + BUN/2.8 + glucose/18", ["Na + K + Cl + HCO3", "2 x Na + glucose/2.8 + BUN/18", "Na x 2 + creatinine"], "Sodium dominates."),
    Q("Na 140, BUN 14, glucose 90. Calculated osmolality?", "About 290", ["About 280", "About 300", "About 145"], "280 + 5 + 5 = 290."),
    Q("What does an osmolar gap suggest?", "An unmeasured osmole such as methanol or ethylene glycol", ["Pseudohyponatremia from high lipids only", "Normal kidney function", "SIADH"], "Measured osmolality higher than calculated means something extra is there."),
    Q("A change in water alone changes what?", "Sodium concentration (tonicity)", ["Volume only, not sodium", "Total body sodium", "Potassium concentration only"], "Water changes concentration; salt with water changes volume."),
    Q("A change in salt and water together changes what?", "Volume", ["Sodium concentration only", "Osmolality only", "Nothing measurable"], "Isotonic gains or losses change volume, not concentration.")
  ]);

  Review.lo(N, 2, [
    Q("What is effective circulating volume (ECV)?", "The volume the arterial sensors actually feel", ["Total body water", "The intracellular volume", "The volume in the bladder"], "It usually tracks ECF but can fall below it."),
    Q("When does ECV fall below ECF?", "Low cardiac output or low oncotic pressure", ["High salt intake", "Dehydration from sweating", "Excess ADH"], "Fluid is in the body but not in the arteries."),
    Q("What is third spacing?", "Fluid hidden in pleural, peritoneal or interstitial spaces", ["Fluid trapped inside cells after hyponatremia", "Fluid retained in the bladder from obstruction", "Fluid lost through the urine from diuretics"], "Effusions, ascites, edema, anasarca."),
    Q("How does the kidney respond to hypoperfusion from any cause?", "It reads it as volume loss and retains salt and water", ["It excretes more sodium to lower blood pressure", "It stops making renin until perfusion returns", "It makes maximally dilute urine to clear water"], "Which worsens third spacing in HF and cirrhosis."),
    Q("What are cardiorenal and hepatorenal syndromes, in this lecture's frame?", "Kidneys retaining salt and water because they sense low perfusion", ["Kidney stones from heart drugs", "Kidney infection spreading to the heart or liver", "Kidneys losing sodium into the urine"], "Poor perfusion drives retention despite total-body overload."),
    Q("How do healthy people handle extra volume?", "Vasodilate and make more urine", ["Store it in cells", "Retain it as edema", "Raise ADH"], "Normal kidneys clear the excess."),
    Q("Who is harmed by hypervolemia?", "HFrEF, nephrotic syndrome, cirrhosis, oliguric AKI, late CKD", ["Healthy marathon runners", "Young adults after a meal", "People with mild dehydration"], "Plus hyperaldosteronism and Cushing's."),
    Q("Why are HF and cirrhosis patients 'hypervolemic but intravascularly dry'?", "Low ECV turns on RAAS, more retention, more third spacing", ["They have too little total body water", "Their ADH is completely suppressed", "Their kidneys waste sodium"], "A vicious cycle."),
    Q("Hypervolemia treatment?", "2 g/day sodium restriction, diuretics, 1200-1800 mL/day fluid restriction", ["High-salt diet and IV saline to support the blood pressure", "Free water flushes every 4 hours plus salt tablets", "Normal saline boluses until the edema starts to clear"], "Remove salt and limit fluid.")
  ]);

  Review.lo(N, 3, [
    Q("Who is most vulnerable to hypovolemia?", "Infants and the very elderly", ["Healthy young adults", "Teenage athletes", "Middle-aged office workers"], "Plus anyone with a volume-losing condition."),
    Q("Which history items matter in suspected hypovolemia?", "Intake, urine output, stools, emesis, fever, weight change, sick contacts", ["Family cancer history, prior surgeries and medication allergies", "Vaccination record, travel immunizations and growth chart", "Shoe size, height, school grades and sleep schedule"], "Also last wet diaper and formula mixing in infants."),
    Q("Why ask how infant formula is mixed?", "Wrong mixing changes water and solute delivery", ["Formula causes allergies", "To check the brand", "It doesn't matter"], "Overdiluted or concentrated formula causes fluid problems."),
    Q("Capillary refill in severe hypovolemia?", "Over 4 seconds", ["Under 2 seconds", "Exactly 2 seconds", "Under 1 second"], "Mild is under 2 s."),
    Q("Mental status progression with worsening hypovolemia?", "Alert, then lethargic, then obtunded", ["Obtunded, then alert", "Always alert", "Agitated, then normal"], "Worse perfusion, worse mental status."),
    Q("Blood pressure progression with worsening hypovolemia?", "Normal, then orthostatic, then low", ["Low, then normal", "High, then higher", "Never changes"], "Orthostatics appear before frank hypotension."),
    Q("Signs of severe hypovolemia?", "Thready pulse, hyperpnea, skin tenting, anuria", ["Bounding pulse and edema", "Crackles and JVD", "Normal exam"], "Late findings."),
    Q("Infant-specific dehydration signs?", "Absent tears, sunken eyes, sunken fontanel", ["Bulging fontanel and fever", "Drooling and cough", "Rash and swelling"], "Fontanel depresses as volume falls."),
    Q("Labs in hypovolemia?", "Hemoconcentration (high H&H, BUN), possible AKI and lactic acidosis", ["Low hemoglobin and low BUN", "High albumin from liver disease", "Low lactate always"], "Concentrated blood and poor perfusion.")
  ]);

  Review.lo(N, 4, [
    Q("Which are renal causes of hypovolemia?", "Osmotic diuresis, aggressive diuretics, adrenal insufficiency, nephrogenic DI", ["Vomiting, diarrhea, ileostomy output and NG suction", "Burns, pancreatitis, sepsis and bowel obstruction", "Fever, sweating, tachypnea and heat exposure"], "The kidney loses the volume."),
    Q("Uncontrolled diabetes causes hypovolemia how?", "Osmotic diuresis from glucose in the urine", ["Vomiting from diabetic gastroparesis", "Heavy sweating from hypoglycemia", "Third spacing into the interstitium"], "Glucose drags water out."),
    Q("Which are extra-renal causes of hypovolemia?", "Insensible losses and GI losses", ["Diuretics and adrenal insufficiency", "Nephrogenic DI", "Osmotic diuresis"], "Fever, tachypnea, heat; vomiting, diarrhea, ileostomy."),
    Q("Which are decreased-intake causes?", "Nausea, painful swallowing, can't sense thirst, can't reach fluids", ["Burns, sepsis, pancreatitis and capillary leak", "Diuretic overuse and uncontrolled diabetes", "Bowel obstruction, ascites and pleural effusions"], "Common in the elderly and disabled."),
    Q("Which are fluid-shift causes?", "Ascites, effusions, capillary leak (burns, sepsis, pancreatitis), bowel obstruction", ["Diarrhea, vomiting, ileostomy output and nasogastric suction losses", "Loop and thiazide diuretics, osmotic diuresis and adrenal insufficiency", "Poor intake from nausea, painful swallowing or no access to water"], "Fluid moves out of the vessels."),
    Q("A burn patient is hypotensive despite no external losses. Mechanism?", "Capillary leak shifting fluid out of vessels", ["Renal salt wasting from the burn", "Excess ADH from pain after the burn", "Poor oral intake during the admission"], "Third-spacing from capillary leak.")
  ]);

  Review.lo(N, 5, [
    Q("What is the mainstay of hypovolemia treatment?", "Fluid replacement", ["Diuretics", "Fluid restriction", "Vaptans"], "Replace what was lost."),
    Q("Best first oral fluid for a dehydrated child?", "Oral rehydration solution (Pedialyte)", ["Apple juice diluted with water", "Flat ginger ale in small sips", "Homemade chicken broth"], "Juice and soda have too much sugar and too little sodium."),
    Q("Why not ginger ale or juice for rehydration?", "Too much sugar, too little sodium", ["Too much sodium", "Too cold", "Too acidic only"], "Sugar loads can worsen diarrhea."),
    Q("Hospitalized hypotensive patient: which IV fluid?", "Isotonic: 0.9% NS or lactated Ringer's", ["Hypotonic: D5W or free water", "Hypotonic: 0.45% saline alone", "Hypertonic: 3% saline boluses"], "Isotonic fluids stay extracellular."),
    Q("Why doesn't D5W fix hypotension?", "Dextrose is metabolized, leaving free water that spreads everywhere", ["It contains too much sodium, which pulls water into cells", "It stays entirely in the vessels and overloads the heart", "It causes vasoconstriction that worsens perfusion"], "Only about 8% stays intravascular."),
    Q("About what share of D5W stays in the vessels?", "About 8%", ["About 75%", "About 25%", "About 50%"], "Free water distributes across all compartments."),
    Q("Normal sodium and normal or high BP but volume down. Fluid choice?", "A more hypotonic fluid, avoiding an osmotic load", ["3% saline to raise the sodium further", "Large normal saline boluses for volume", "No fluid at all; let thirst correct it"], "Don't add solute when Na and BP are fine.")
  ]);

  Review.lo(N, 6, [
    Q("What defines hyponatremia?", "Na below 135", ["Na below 145", "Na below 125", "Na below 130 only with symptoms"], "Most cases are a water problem."),
    Q("Most hyponatremia is a problem of what?", "Too much water, not too little sodium", ["Too little sodium intake", "Too much potassium", "Too much chloride"], "Water excess dilutes sodium."),
    Q("Why do neurons swell in hyponatremia?", "Low plasma osmolality pulls water into them", ["Sodium enters them", "They make extra protein", "Blood pressure rises"], "Neurons are the most volume-sensitive cells."),
    Q("Acute symptoms at Na 125-130?", "Nausea and malaise", ["Seizures and respiratory arrest", "Obtundation", "No symptoms ever"], "Mild."),
    Q("Acute symptoms at Na 115-125?", "Headache, lethargy, confusion", ["Nausea only", "Seizures and arrest", "None"], "Moderate."),
    Q("Acute symptoms below 115?", "Obtundation, seizures, respiratory arrest", ["Mild nausea and generalized malaise", "Headache with mild lethargy only", "Muscle cramps and unsteady gait"], "Severe."),
    Q("Why does speed of the fall matter so much?", "The skull limits swelling, so fast falls risk herniation", ["Fast falls are always asymptomatic", "Slow falls cause herniation", "Speed doesn't matter"], "Cerebral edema and herniation."),
    Q("How does the brain adapt over about 48 hours?", "It extrudes osmolytes to shrink back", ["It takes up more sodium", "It makes more ADH", "It swells more"], "Adaptation makes chronic hyponatremia milder."),
    Q("Chronic hyponatremia symptoms?", "Mild and vague: gait problems, falls, fatigue", ["Sudden seizures always", "Respiratory arrest", "None ever"], "Subtle but real (falls in the elderly).")
  ]);

  Review.lo(N, 7, [
    Q("Which labs start the hyponatremia work-up?", "Serum Na, serum osmolality, urine Na, urine osmolality", ["CBC, lipase, LFTs and an abdominal ultrasound", "Troponin, BNP, D-dimer and a chest x-ray", "Urine culture, blood cultures and a lactate"], "Four key labs."),
    Q("Normal serum osmolality?", "280-295", ["135-145", "50-1200", "250-260"], "Na is 135-145; urine osm 50-1200."),
    Q("Step 1, 2 and 3 of the hyponatremia work-up?", "Confirm low Na, check serum osmolality, then volume status if hypotonic", ["Check volume status, start normal saline, then recheck the sodium", "Order a CT head first, then check the sodium and glucose", "Give 3% saline first, then draw labs once the patient is stable"], "Volume status only matters for hypotonic hyponatremia."),
    Q("Serum osm over 295 with low Na means?", "Hypertonic hyponatremia from glucose or mannitol", ["SIADH", "Psychogenic polydipsia", "Hypovolemia from vomiting"], "Water pulled out of cells dilutes Na."),
    Q("Serum osm 280-295 with low Na means?", "Isotonic hyponatremia from sodium-free irrigation fluid", ["Hypotonic euvolemic hyponatremia from SIADH", "Hypertonic hyponatremia from severe hyperglycemia", "Hypotonic hypervolemic hyponatremia from cirrhosis"], "TURP and similar procedures."),
    Q("Serum osm under 280 with low Na means?", "Hypotonic hyponatremia; now assess volume", ["Hypertonic hyponatremia", "Normal finding", "Lab error always"], "The true hyponatremias."),
    Q("Hypovolemic hypotonic hyponatremia: total body Na and ECF?", "Low total body Na, low ECF", ["High total body Na, high ECF", "Normal total body Na, normal ECF", "High Na, low ECF"], "Lost salt and water."),
    Q("Hypervolemic hypotonic hyponatremia: total body Na, ECF and ECV?", "High total body Na, high ECF, low ECV", ["Low total body Na, low ECF, low ECV", "Normal everything", "High Na, high ECF, high ECV"], "HF, cirrhosis, nephrotic."),
    Q("Euvolemic hypotonic hyponatremia: ECF?", "Normal ECF", ["High ECF with edema", "Low ECF with orthostasis", "Unmeasurable"], "SIADH, hypothyroidism, polydipsia."),
    Q("How is volume status determined?", "Clinical exam: JVD, edema, crackles, orthostatics, mucous membranes", ["A single lab value such as the serum sodium or BUN alone", "Urine color and specific gravity on the dipstick alone", "A chest x-ray only, looking for cardiomegaly or effusions"], "It's a bedside judgment."),
    Q("Which history items matter in hyponatremia?", "Weight now vs baseline, fluid intake, urine output, thirst", ["Family history of cancer and prior surgeries", "Vaccination status and travel history", "Diet preferences and exercise habits only"], "Track water in and out.")
  ]);

  Review.lo(N, 8, [
    Q("In euvolemic hypotonic hyponatremia, which two urine tests sort the cause?", "Urine Na and urine osmolality", ["Urine culture and protein", "Urine glucose and ketones", "Urine K and Cl"], "They separate SIADH from dilute-urine causes."),
    Q("SIADH urine findings?", "Urine Na and urine osmolality inappropriately high", ["Urine Na and urine osmolality both very low", "Urine Na low but urine osmolality high", "Both normal, with maximally dilute urine"], "Concentrated urine despite low serum osm."),
    Q("Psychogenic polydipsia urine findings?", "Low urine Na and low urine osmolality (maximally dilute)", ["High urine Na and high osmolality", "High urine Na, low osmolality", "Low urine Na, high osmolality"], "The kidney is trying to dump water."),
    Q("Beer potomania urine findings?", "Low urine Na and low urine osmolality", ["High urine Na and high osmolality", "High urine osmolality only", "Normal urine"], "Maximally dilute but not enough solute."),
    Q("Reduced ECV vs SIADH: both have concentrated urine. What separates them?", "Reduced ECV: low urine Na, high BUN and uric acid; SIADH: high urine Na, low BUN and uric acid", ["Reduced ECV: high urine Na; SIADH: low urine Na", "Both have identical labs", "SIADH has high BUN"], "Volume-depleted kidneys hold sodium; SIADH dilutes BUN and urate."),
    Q("Euvolemic patient, Na 126, urine osm 520, urine Na 60, low BUN and uric acid. Diagnosis?", "SIADH", ["Psychogenic polydipsia", "Beer potomania", "Hypovolemia"], "Concentrated, sodium-containing urine with dilutional labs.")
  ]);

  Review.lo(N, 9, [
    Q("How does hyperglycemia lower sodium?", "Glucose draws water out of cells and dilutes a normal sodium", ["Glucose binds sodium in plasma so the lab reads it low", "Insulin deficiency makes the kidney waste sodium", "Glucose blocks ADH so free water is retained"], "Hypertonic, dilutional."),
    Q("Corrected sodium formula in hyperglycemia?", "Measured Na + 2 x (glucose - 100)/100", ["Measured Na - glucose/18", "Measured Na x 2", "Measured Na + glucose/2.8"], "Add 2 for every 100 over 100."),
    Q("Na 128, glucose 600. Corrected Na?", "138", ["128", "148", "118"], "2 x (500/100) = 10, so 138."),
    Q("How is hyperglycemic hyponatremia treated?", "Treat the glucose, not the sodium", ["3% saline", "Fluid restriction", "Vaptans"], "Na corrects as glucose falls."),
    Q("Which procedures cause isotonic hyponatremia?", "TURP, bladder surgery, hysteroscopy, laparoscopy with glycine or sorbitol irrigation", ["Appendectomy, cholecystectomy and hernia repair with saline irrigation", "Cataract surgery, tonsillectomy and dental extraction under local", "Colonoscopy prep, upper endoscopy and capsule endoscopy"], "Sodium-free non-conducting irrigation."),
    Q("Why is glycine or sorbitol used for irrigation?", "It's non-conducting for electrocautery", ["It contains sodium", "It prevents infection", "It's cheaper than water"], "But it's sodium-free, so absorption dilutes Na."),
    Q("How is irrigation-fluid hyponatremia treated?", "0.9% normal saline to flush out the extra water", ["Fluid restriction to about 1200 mL per day", "D5W to replace the free water deficit", "A vaptan to cause a free-water diuresis"], "Per the lecture.")
  ]);

  Review.lo(N, 10, [
    Q("Why does a hypovolemic patient keep water despite low osmolality?", "Low ECV triggers baroreceptor ADH and thirst", ["Aldosterone retains free water", "The kidney can't make dilute urine ever", "Sodium intake is too high"], "Volume defense beats osmolality."),
    Q("Hypovolemic hyponatremia from GI loss: urine Na?", "Low", ["High", "Normal", "Unmeasurable"], "Kidneys hold onto sodium."),
    Q("Hypovolemic hyponatremia with inappropriately HIGH urine Na suggests?", "Renal salt loss: diuretics, ACE inhibitors, mineralocorticoid deficiency, cerebral salt wasting", ["GI salt loss: vomiting, diarrhea, ileostomy output and NG suction", "Skin loss: burns, heavy sweating, fever and exfoliative rashes", "Poor intake: anorexia, nausea, dementia and limited access to food"], "The kidney is the leak."),
    Q("Which diuretic class most often causes hyponatremia?", "Thiazides", ["Loop diuretics", "Spironolactone", "Mannitol"], "Thiazides impair dilution; stop them."),
    Q("Hypervolemic hyponatremia causes?", "HFrEF, cirrhosis, nephrotic syndrome, advanced kidney disease", ["SIADH, hypothyroidism, adrenal insufficiency, ecstasy", "Vomiting, diarrhea, diuretics, cerebral salt wasting", "Beer potomania, tea-and-toast, psychogenic polydipsia"], "Low ECV releases ADH and aldosterone."),
    Q("Most common euvolemic cause in hospitalized patients?", "Hypotonic IV fluids, worsened by pain-driven ADH", ["Psychogenic polydipsia", "Beer potomania", "Hypothyroidism"], "Iatrogenic."),
    Q("Endocrine euvolemic causes?", "Severe hypothyroidism and adrenal insufficiency", ["Hyperthyroidism and Cushing's", "Diabetes and gout", "Acromegaly"], "Low cortisol raises ADH."),
    Q("Which recreational drug causes euvolemic hyponatremia?", "Ecstasy (MDMA)", ["Cannabis", "Alcohol in small amounts", "Caffeine"], "ADH release plus water drinking."),
    Q("Psychogenic polydipsia: who and why?", "Psychiatric patients; water intake overwhelms the kidney", ["Athletes with low intake", "Elderly with low thirst", "Diabetics with glucosuria"], "Anticholinergic dry mouth or the illness itself."),
    Q("Beer potomania mechanism?", "Too little solute to excrete the free water", ["Alcohol causes SIADH", "Beer contains too much sodium", "Alcohol blocks aldosterone"], "Can't make enough urine without solute."),
    Q("Tea-and-toast hyponatremia occurs in whom?", "Elderly people eating very little protein and salt", ["Young athletes", "Patients on dialysis", "People with high-salt diets"], "Low solute intake."),
    Q("Exercise-associated hyponatremia mechanism?", "Large low-solute intake plus high ADH from pain, nausea, NSAIDs", ["Sodium lost in sweat with no water intake at all", "Hyperglycemia drawing water out of the cells", "Acute kidney failure from rhabdomyolysis"], "Confirm low Na before giving more fluid.")
  ]);
})();
