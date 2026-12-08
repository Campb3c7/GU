/* Coverage map: Sodium Disorders (Gulczinski, "Disorders of Sodium Balance and Volume"). Objectives verbatim;
   sub-objectives = exam-testable points. LO 13 asks for correction rates, so those numbers are testable; no other
   doses or statistics. Only append sub-objectives (ids are progress keys). */
(function () {
  "use strict";
  var O = QuestionsHub.O, U = QuestionsHub.U;
  QuestionsHub.lecture({
    id: "sodium-disorders", title: "Sodium Disorders", short: "Sodium", by: "Gulczinski",
    decks: { "": "sodium-disorders" },
    objectives: [
      O(1, "Describe the mechanisms by which the body maintains normal fluid, osmolality and volume homeostasis.", [
        U(1, "Total body water is 50-60% of body weight: 2/3 intracellular, 1/3 extracellular (ECF 75% interstitial, 25% vascular)", "9-10"),
        U(2, "Sodium stays extracellular and water crosses cell membranes freely, so ECF osmolality sets cell volume; osmotic pressure trumps hydrostatic", "13-14, 26"),
        U(3, "Plasma proteins can't cross capillary pores, so oncotic pressure holds water in the vessels", "11-12"),
        U(4, "Volume is sensed by baroreceptors in the atria, pulmonary vessels, carotid sinus, aortic arch and juxtaglomerular apparatus", "10, 17"),
        U(5, "Aldosterone (end of RAAS) acts at the distal tubule: sodium reabsorbed, water follows, potassium and hydrogen lost", "15"),
        U(6, "ADH from the posterior pituitary acts at the collecting duct to retain free water only: concentrated urine, diluted plasma, thirst", "16"),
        U(7, "Osmoreceptors (third ventricle) sense a rising osmolality and trigger thirst and ADH; a 10% fall in ECF volume releases ADH regardless of osmolality", "28-29"),
        U(8, "Calculated osmolality = 2 x Na + BUN/2.8 + glucose/18; an osmolar gap suggests an unmeasured osmole such as methanol or ethylene glycol", "27"),
        U(9, "Tonicity vs volume: a change in water alone changes sodium concentration, a change in salt and water together changes volume", "4, 6, 8")
      ]),
      O(2, "Describe those situations in which hypovolemia and hypervolemia are likely to occur.", [
        U(1, "ECV (what the arterial sensors feel) usually tracks ECF, but falls below it in low cardiac output or low oncotic pressure", "17-18"),
        U(2, "Third spacing hides fluid in pleural, peritoneal and interstitial spaces (effusions, ascites, edema, anasarca)", "18-20"),
        U(3, "The kidney reads any hypoperfusion as volume loss and retains salt and water, which worsens third spacing (cardiorenal and hepatorenal syndromes)", "14, 21-25"),
        U(4, "Healthy people handle extra volume by vasodilating and making more urine", "43"),
        U(5, "Hypervolemia harms the vulnerable: HFrEF, nephrotic syndrome, cirrhosis, oliguric AKI or GN, late CKD, hyperaldosteronism or Cushing's", "44-45"),
        U(6, "Hypervolemic but intravascularly dry: low ECV turns on RAAS, more retention, more third spacing, a vicious cycle", "46"),
        U(7, "Hypervolemia treatment: 2 g/day sodium restriction, diuretics (natriuresis) and 1200-1800 mL/day volume restriction", "47-48")
      ]),
      O(3, "List the populations most vulnerable to hypovolemia and the signs and symptoms of hypovolemia on exam.", [
        U(1, "Most vulnerable: infants, the very elderly, and people with conditions that cause volume loss", "30, 37"),
        U(2, "History: intake, urine output (last wet diaper), stools, emesis, sick contacts, formula mixing, fever, weight change, travel, antibiotics", "34-35"),
        U(3, "Mild to severe: alert to lethargic to obtunded; cap refill under 2 s to over 4 s; tacky to parched membranes; normal to orthostatic to low BP", "36"),
        U(4, "Severe hypovolemia: thready or barely palpable pulse, hyperpnea, skin tenting, anuria", "36"),
        U(5, "Infant signs: decreased then absent tears, sunken eyes, depressed then sunken fontanel", "38"),
        U(6, "Labs: hemoconcentration (high H&H and BUN), possible AKI (high creatinine) and lactic acidosis", "39")
      ]),
      O(4, "Recall the etiologies of hypovolemia and classify them by pathophysiologic mechanism.", [
        U(1, "Renal loss: osmotic diuresis (uncontrolled DM), aggressive diuretics, tubulointerstitial disease, adrenal insufficiency, nephrogenic DI", "31"),
        U(2, "Extra-renal loss: insensible losses (tachypnea, sweating, fever, heat) and GI losses (vomiting, diarrhea, ileostomy)", "32"),
        U(3, "Decreased intake: nausea, painful swallowing, can't sense thirst, can't reach fluids", "32"),
        U(4, "Fluid shift: ascites, effusions, capillary leak (burns, sepsis, ischemia, pancreatitis), bowel obstruction", "33")
      ]),
      O(5, "Describe the treatment of hypovolemia.", [
        U(1, "Fluid replacement is the mainstay; oral rehydration solutions (Pedialyte) first, not juice, ginger ale or broth (too much sugar, too little sodium)", "40"),
        U(2, "Hospitalized or hypotensive: isotonic IV fluid, 0.9% NS or lactated Ringer's, which stay in the extracellular space", "40-42"),
        U(3, "D5W is free water: the dextrose is metabolized and only about 8% stays intravascular, so it doesn't fix hypotension", "41"),
        U(4, "Normal sodium and normal or high BP: avoid adding an osmotic load; use a more hypotonic fluid", "42")
      ]),
      O(6, "Detail the general signs and symptoms of hyponatremia and discuss the pathophysiology by which they occur.", [
        U(1, "Hyponatremia is Na below 135; most cases are a water problem, not a sodium problem", "49, 56"),
        U(2, "Low plasma osmolality pulls water into neurons, which swell; neurons are the most volume-sensitive cells", "50"),
        U(3, "Acute symptoms by level: 125-130 nausea and malaise; 115-125 headache, lethargy, confusion; under 115 obtundation, seizures, respiratory arrest", "51"),
        U(4, "Speed matters as much as the level: the skull limits swelling, so rapid falls risk cerebral edema and herniation", "53"),
        U(5, "Over about 48 hours the brain extrudes osmolytes to shrink back, so chronic hyponatremia gives milder, vaguer symptoms (gait, falls, fatigue)", "52, 54-55")
      ]),
      O(7, "Review the diagnostic work-up of hyponatremia and describe the sodium level, total body sodium, and effective circulating volume of isotonic, hypotonic, and hypertonic hyponatremia.", [
        U(1, "Order serum Na (135-145), serum osmolality (280-295), urine Na (about 20) and urine osmolality (50-1200)", "56-57"),
        U(2, "History: weight now vs baseline, fluid intake, urine output and thirst", "56"),
        U(3, "Step 1 confirm low Na, step 2 serum osmolality (hyper, iso or hypotonic), step 3 volume status only if hypotonic", "59-60, 67"),
        U(4, "Hypertonic: osm over 295, a dilutional hyponatremia from glucose or mannitol pulling water out of cells", "61"),
        U(5, "Isotonic: osm 280-295, from absorbed sodium-free irrigation fluid", "64"),
        U(6, "Hypotonic: osm under 280; hypovolemic = low total body Na and low ECF; hypervolemic = high total body Na, high ECF, low ECV; euvolemic = normal ECF", "69-70, 74, 78"),
        U(7, "Volume status is a clinical exam: JVD, edema, crackles, orthostatics, mucous membranes", "68")
      ]),
      O(8, "Discuss the work-up and lab findings in euvolemic hypotonic hyponatremia.", [
        U(1, "Urine Na and urine osmolality separate SIADH from polydipsia and beer potomania", "89"),
        U(2, "SIADH: urine Na and urine osmolality are inappropriately high", "89, 137"),
        U(3, "Psychogenic polydipsia and beer potomania: urine Na and urine osmolality are low (maximally dilute urine)", "89"),
        U(4, "Reduced ECV vs SIADH (both concentrated urine): reduced ECV has low urine Na and high BUN and uric acid; SIADH has normal-high urine Na and low BUN and uric acid", "90")
      ]),
      O(9, "Discuss the pathophysiology of the etiologies causing hypertonic and isotonic hyponatremia.", [
        U(1, "Hyperglycemia (or mannitol) draws water out of cells and dilutes a normal amount of sodium", "61-62"),
        U(2, "Corrected Na = measured Na + 2 x (glucose - 100)/100; treat the glucose, not the sodium", "62-63"),
        U(3, "Isotonic: glycine or sorbitol irrigation (TURP, bladder surgery, hysteroscopy, laparoscopy) is non-conducting and sodium-free; absorbed in bulk it dilutes Na", "64-66"),
        U(4, "Isotonic irrigation hyponatremia is treated with 0.9% NS to flush out the excess water", "65")
      ]),
      O(10, "Discuss the pathophysiology of the etiologies causing hypovolemic, hypervolemic and euvolemic hypotonic hyponatremia. Describe the patient population that develops these etiologies.", [
        U(1, "Hypovolemic: low ECV triggers baroreceptor ADH and thirst, so water is kept despite low osmolality", "70"),
        U(2, "Hypovolemic causes: GI salt loss (low urine Na) vs diuretics, ACE inhibitors, mineralocorticoid deficiency, cerebral salt wasting (urine Na inappropriately high)", "71-73"),
        U(3, "Hypervolemic: HFrEF, cirrhosis, nephrotic syndrome, advanced kidney disease; low ECV releases ADH and aldosterone", "74, 77"),
        U(4, "Euvolemic: hypotonic IV fluids in hospitalized patients, worsened by pain-driven ADH", "79"),
        U(5, "Euvolemic: SIADH, severe hypothyroidism, adrenal insufficiency (low cortisol raises ADH), HIV, ecstasy", "80-82, 88"),
        U(6, "Psychogenic polydipsia: water intake overwhelms the kidney; psychiatric patients (anticholinergic dry mouth or part of the illness)", "83"),
        U(7, "Beer potomania and tea-and-toast: too little solute to excrete the free water even with maximally dilute urine", "84-86"),
        U(8, "Exercise-associated: large low-solute intake during endurance events plus high ADH (pain, nausea, NSAIDs); confirm low Na first", "87")
      ]),
      O(11, "Detail the treatment of both symptomatic and asymptomatic hyponatremia with regards to the etiology of the hyponatremia- which etiologies are best treated by fluid restriction, IV hydration, salt tablets, the vaptans, loop diuretics, and urea.", [
        U(1, "Find the cause first: every hyponatremia gives the same symptoms but treatment depends on the etiology", "91, 99"),
        U(2, "Risk stratify: mild 130-134, moderate 121-129, severe 120 or less; hyperacute, acute, subacute, chronic (over 48 h or unknown); symptoms absent, mild-moderate or severe", "92-94"),
        U(3, "Chronic, mild, asymptomatic goes home with follow-up; moderate or severe (under 130) is admitted", "95"),
        U(4, "Severe symptoms (seizures, obtundation, coma, respiratory arrest): 100 mL 3% saline over 10 min, repeat up to twice, goal only +4-6", "96-98, 109, 122"),
        U(5, "Fix the cause: stop thiazides, SSRIs and hypotonic fluids; replace thyroid, glucocorticoid or mineralocorticoid", "99"),
        U(6, "Fluid restriction (1200 mL/day): SIADH, polydipsia, hypervolemic states; 0.9% NS: only hypovolemic (GI or renal salt loss)", "75, 81, 100"),
        U(7, "Salt tablets: SIADH, polydipsia, low-solute diet when restriction fails; contraindicated in HF and cirrhosis", "101, 138"),
        U(8, "Urea: low-solute diet; loop diuretics and vaptans: hypervolemic states; vaptans for hospitalized symptomatic Na under 125 resistant to other methods", "75-76, 102, 104")
      ]),
      O(12, "Recall the mechanism of action for fluid restriction, IV hydration, salt tablets, the vaptans, loop diuretics and urea with regards to the treatment of hyponatremia.", [
        U(1, "Fluid restriction lowers free water intake below what the kidney can clear", "100"),
        U(2, "IV normal saline restores volume, which turns off baroreceptor-driven ADH", "70-71, 100"),
        U(3, "Salt tablets give a solute load without water so more free water is excreted (gentler than hypertonic saline)", "101"),
        U(4, "Urea is a freely filtered osmolyte that pulls free water into the urine (osmotic diuresis); cheap and safe", "102"),
        U(5, "Loop diuretics block sodium reabsorption and impair urine concentration, so more free water leaves", "48, 75"),
        U(6, "Vaptans block vasopressin (ADH) receptors for a selective free-water diuresis; they cause thirst, so no extra drinking", "103"),
        U(7, "Tolvaptan (Samsca): oral, V2-selective, started in hospital, max 30 days, liver injury and many interactions; conivaptan (Vaprisol): IV, V1A and V2, max 4 days", "104-106")
      ]),
      O(13, "Recall the rate of correction within the first 24 and 48 hours and goal serum sodium level.", [
        U(1, "Any method: about 0.5 mEq/L per hour, no more than 8 mEq/L in the first 24 hours", "103, 118"),
        U(2, "Maximum: under 8-10 mEq/L in 24 h and under 18 mEq/L in 48 h", "118"),
        U(3, "Emergency 3% saline goal: 1-2 mEq/L/h for a few hours to a total of 4-6, just out of danger", "98, 109"),
        U(4, "Patients correct faster than expected: low-ball the target and check sodium every 4 hours (every 2-4 h, more often when severe)", "118, 126"),
        U(5, "Why not NS for everyone: in SIADH the salt is excreted and the water kept, which can lower Na further", "119-120"),
        U(6, "Sodium deficit = TBW x desired change in Na (TBW = weight x 0.6 men, 0.5 women; less in the elderly)", "121")
      ]),
      O(14, "Describe the pathophysiology, symptoms, signs, treatment and population most at risk of developing osmotic demyelination syndrome.", [
        U(1, "Chronic hyponatremia brains have shed osmolytes; fast correction shrinks them and demyelinates (central pontine myelinolysis)", "123"),
        U(2, "Symptoms start 2-6 days after correction and are often irreversible: dysarthria, dysphagia, seizures, paralysis, behavior change, coma", "124-125"),
        U(3, "Highest risk: premenopausal women, liver disease, malnutrition, alcohol use disorder, Na under 105", "124"),
        U(4, "Prevention is key (sodium every 2-4 h); MRI may be normal for up to 4 weeks; treatment = re-lower sodium with D5W, only partly effective", "126")
      ]),
      O(15, "Discuss the situations predisposing to the development of hypernatremia, symptoms, signs, and treatment of hypernatremia including the rate of correction of the water deficit and consequences of a correction that is too rapid.", [
        U(1, "Most hypernatremia is water loss, not sodium gain", "127"),
        U(2, "Causes: osmotic diuresis (hyperglycemic hyperosmolar state), insensible losses (fever, tachypnea, sweating), central or nephrogenic diabetes insipidus", "127-128"),
        U(3, "Signs: hypovolemia (tachycardia, low BP, dizziness); severe: delirium, hyperthermia, coma; elderly atypical, any mental status change is ominous", "129, 132"),
        U(4, "Correct over 48 h: no more than 0.5 mEq/L/h and 10-12 mEq/L/day; check Na every 2-3 h then every 4 h", "130"),
        U(5, "Too-fast correction: neurons swell, causing cerebral edema and seizures", "130"),
        U(6, "Hypotensive: 0.9% NS first (BP before sodium); otherwise replace the free water deficit with free water (D5W or tube flushes)", "131-132")
      ]),
      O(16, "Review the pathophysiology of and etiologies of SIADH and contrast SIADH to cerebral salt wasting.", [
        U(1, "SIADH: ADH released without an osmotic or volume stimulus; water kept, urine inappropriately concentrated with sodium in it", "80, 133, 137"),
        U(2, "SIADH labs: Na under 135, serum osm under 280, euvolemic, urine not maximally dilute", "137"),
        U(3, "Causes: pain, paraneoplastic (lung, pancreas, prostate, renal), reset osmostat (elderly, TB, malnutrition), major surgery, pulmonary and CNS disease", "81, 134, 136"),
        U(4, "Drugs: SSRIs, tricyclics, carbamazepine, chemotherapy, ecstasy, neuroleptics, cyclophosphamide, NSAIDs, amiodarone", "135"),
        U(5, "Transsphenoidal pituitary surgery: late SIADH, worst on post-op day 6-7", "136"),
        U(6, "SIADH treatment: fix reversible causes, fluid restriction, then salt tablets with meals", "138"),
        U(7, "Cerebral salt wasting: after a CNS event (especially SAH) the kidney wastes sodium, giving hyponatremia WITH volume depletion", "139-140"),
        U(8, "Key contrast: SIADH is euvolemic (fluid restrict); CSW is hypovolemic (isotonic saline, sometimes hypertonic; salt tablets long term)", "140-142")
      ])
    ]
  });
})();
