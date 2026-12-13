/* Exam review · Acid-Base (Lark) · LO 7 (working blood gases) + sections. All arithmetic checked:
   Winters pCO2 = 1.5 × HCO3 + 8 ± 2; met alk pCO2 = 40 + 0.7 × (HCO3 − 24) ± 2; resp acid HCO3 +1 (acute) / +4 (chronic) per 10;
   resp alk HCO3 −2 (acute) / −4 (chronic) per 10; AG = Na − (Cl + HCO3); delta/delta = (AG − 12)/(24 − HCO3). */
(function () {
  "use strict";
  var Q = Review.Q, S = Review.S, P = Review.P, A = "acid-base";

  Review.lo(A, 7, [
    Q("Which two tests do you need to work an acid-base problem?", "A blood gas (pH, pCO2) and a BMP (HCO3, anion gap)", ["A CBC and a urinalysis with microscopy", "A lipid panel and a liver panel", "A chest x-ray and a 12-lead ECG"], "The gas gives pH and pCO2; the BMP gives bicarbonate and the gap."),
    Q("What is the 'CO2' on a BMP?", "Total CO2, essentially bicarbonate", ["Dissolved pCO2 in mmHg", "Carbon monoxide level", "Carbonic acid only"], "Use the BMP value as HCO3; it's more accurate than the gas's calculated HCO3."),
    Q("VBG vs ABG: which differences matter?", "VBG pH slightly lower and pCO2 slightly higher; VBG PaO2 unreliable", ["VBG pH higher and pCO2 lower; PaO2 accurate", "They are identical in every value", "VBG can't measure pH"], "VBG is fine for acid-base, not oxygenation."),
    Q("Normal pCO2?", "35-45 mmHg", ["22-26 mmHg", "45-55 mmHg", "80-100 mmHg"], "Panic <20 or >70."),
    Q("Normal HCO3?", "22-26 mEq/L", ["35-45 mEq/L", "8-12 mEq/L", "135-145 mEq/L"], "Panic <10 or >40."),
    Q("Panic pH values?", "Below 7.2 or above 7.6", ["Below 7.35 or above 7.45", "Below 7.0 or above 8.0", "Below 7.3 or above 7.5"], "Life-threatening range."),
    Q("Step 1 in reading a gas?", "Look at the pH: acidemia or alkalemia", ["Calculate the anion gap", "Check the osmolar gap", "Look at oxygen first"], "Then find which value moved."),
    Q("Step 2: how do you know it's metabolic?", "HCO3 moved in the same direction as pH", ["pCO2 moved in the same direction as pH", "Chloride moved opposite to pH", "Sodium moved"], "Respiratory: pCO2 moves opposite to pH."),
    Q("Step 2: how do you know it's respiratory?", "pCO2 moved opposite to pH", ["pCO2 moved with pH", "HCO3 moved with pH", "Potassium moved"], "High CO2 = low pH."),
    Q("pH 7.28, pCO2 30, HCO3 14. Primary disorder?", "Metabolic acidosis", ["Respiratory acidosis", "Metabolic alkalosis", "Respiratory alkalosis"], "Low pH with low HCO3."),
    Q("pH 7.30, pCO2 60, HCO3 28. Primary disorder?", "Respiratory acidosis", ["Metabolic acidosis", "Respiratory alkalosis", "Metabolic alkalosis"], "Low pH with high pCO2."),
    Q("pH 7.52, pCO2 48, HCO3 36. Primary disorder?", "Metabolic alkalosis", ["Respiratory alkalosis", "Metabolic acidosis", "Respiratory acidosis"], "High pH with high HCO3."),
    Q("pH 7.52, pCO2 28, HCO3 22. Primary disorder?", "Respiratory alkalosis", ["Metabolic alkalosis", "Respiratory acidosis", "Metabolic acidosis"], "High pH with low pCO2."),
    Q("Winters formula?", "Expected pCO2 = 1.5 × HCO3 + 8 ± 2", ["Expected pCO2 = 40 + 0.7 × (HCO3 − 24)", "Expected HCO3 = 1.5 × pCO2 + 8", "Expected pCO2 = HCO3 + 15"], "Used only for metabolic acidosis."),
    Q("HCO3 12. Expected pCO2 by Winters?", "24-28", ["18-22", "30-34", "36-40"], "1.5 × 12 + 8 = 26 ± 2."),
    Q("HCO3 16. Expected pCO2 by Winters?", "30-34", ["24-28", "36-40", "20-24"], "1.5 × 16 + 8 = 32 ± 2."),
    Q("HCO3 8. Expected pCO2 by Winters?", "18-22", ["24-28", "12-16", "28-32"], "1.5 × 8 + 8 = 20 ± 2."),
    Q("pH 7.27, pCO2 27, HCO3 12. Is the respiratory compensation appropriate?", "Yes: expected 24-28", ["No: concurrent respiratory acidosis", "No: concurrent respiratory alkalosis", "Can't be judged"], "Winters 26 ± 2."),
    Q("pH 7.19, pCO2 38, HCO3 14. Compensation?", "Inadequate: concurrent respiratory acidosis", ["Appropriate compensation", "Concurrent respiratory alkalosis", "Overcompensation is normal"], "Expected 29 ± 2; 38 is too high (tiring patient, sedation)."),
    Q("pH 7.37, pCO2 18, HCO3 10. Compensation?", "Concurrent respiratory alkalosis", ["Appropriate compensation", "Concurrent respiratory acidosis", "Pure metabolic alkalosis"], "Expected 23 ± 2; 18 is lower: think salicylates or sepsis."),
    Q("Metabolic alkalosis compensation formula?", "Expected pCO2 = 40 + 0.7 × (HCO3 − 24) ± 2", ["Expected pCO2 = 1.5 × HCO3 + 8", "Expected HCO3 = 24 + pCO2/10", "Expected pCO2 = HCO3 − 15"], "Limited by hypoxic drive."),
    Q("HCO3 34 in metabolic alkalosis. Expected pCO2?", "45-49", ["38-42", "50-54", "30-34"], "40 + 0.7 × 10 = 47 ± 2."),
    Q("Why is respiratory compensation for metabolic alkalosis limited?", "Hypoventilating drops O2, triggering the hypoxic drive", ["The kidneys block it", "CO2 can't rise above 40", "Bicarbonate blocks the lungs"], "Hypoxemia stops further hypoventilation."),
    Q("Acute respiratory acidosis: HCO3 rises how much per 10 pCO2?", "About 1", ["About 4", "About 2", "About 10"], "Chronic: about 4."),
    Q("Chronic respiratory acidosis: HCO3 rises how much per 10 pCO2?", "About 4", ["About 1", "About 2", "About 0.5"], "Kidneys have had days."),
    Q("pCO2 60. Expected HCO3 if acute?", "About 26", ["About 32", "About 20", "About 36"], "24 + 2 × 1."),
    Q("pCO2 60. Expected HCO3 if chronic?", "About 32", ["About 26", "About 28", "About 40"], "24 + 2 × 4."),
    Q("pH 7.26, pCO2 60, HCO3 26 after an opioid overdose. Diagnosis?", "Acute respiratory acidosis", ["Chronic respiratory acidosis", "Metabolic acidosis", "Mixed alkalosis"], "Bicarb barely moved: acute."),
    Q("pH 7.36, pCO2 60, HCO3 32 in a COPD patient. Diagnosis?", "Chronic compensated respiratory acidosis", ["Acute respiratory acidosis", "Metabolic alkalosis primary", "Respiratory alkalosis"], "HCO3 up 8 for 20: chronic."),
    Q("Why does a COPD patient's BMP show high bicarbonate at baseline?", "Renal compensation for chronic CO2 retention", ["Overuse of calcium carbonate antacids", "Ongoing vomiting from medications", "A lab error from a delayed sample"], "Expected in chronic retainers."),
    Q("Acute respiratory alkalosis: HCO3 falls how much per 10 pCO2?", "About 2", ["About 4", "About 1", "About 8"], "Chronic: about 4."),
    Q("Chronic respiratory alkalosis: HCO3 falls how much per 10 pCO2?", "About 4", ["About 2", "About 1", "About 10"], "E.g., pregnancy, altitude."),
    Q("pCO2 30. Expected HCO3 if acute respiratory alkalosis?", "About 22", ["About 20", "About 24", "About 18"], "24 − 2."),
    Q("pCO2 30. Expected HCO3 if chronic respiratory alkalosis?", "About 20", ["About 22", "About 24", "About 16"], "24 − 4."),
    Q("pH 7.49, pCO2 30, HCO3 22 in a panicking patient. Diagnosis?", "Acute respiratory alkalosis", ["Chronic respiratory alkalosis", "Metabolic alkalosis", "Mixed acidosis"], "Small HCO3 drop: acute (check O2 first)."),
    Q("pH 7.44, pCO2 30, HCO3 20 at 32 weeks pregnant. Diagnosis?", "Chronic compensated respiratory alkalosis", ["Acute respiratory alkalosis", "Metabolic acidosis", "Normal gas"], "Pregnancy drives chronic hyperventilation."),
    Q("Add-on tests in an unexplained metabolic acidosis?", "Lactate, ketones, ethanol and salicylate levels, CK, UA, LFTs", ["TSH, cortisol, ACTH and a morning aldosterone", "Lipid panel, A1c, uric acid and a ferritin", "Urine culture, blood cultures and a chest x-ray"], "Find the anion."),
    Q("Full metabolic acidosis sequence?", "AG → delta/delta → osmolar gap if toxic alcohol suspected → Winters → work-up", ["Winters → AG → treat with bicarbonate → recheck in the morning", "Osmolar gap first in every patient → then decide on the AG", "Treat with bicarbonate first → then calculate the gaps later"], "Then treat the cause."),
    Q("Na 135, Cl 100, HCO3 10, pCO2 23, pH 7.26. Full read?", "AGMA (gap 25), compensated; delta/delta about 0.9 suggests added NAGMA", ["NAGMA with respiratory acidosis", "Pure AGMA with metabolic alkalosis", "Respiratory acidosis"], "Gap 25; (25−12)/(24−10) = 13/14 ≈ 0.93; Winters 23 ± 2: compensated."),
    Q("Diarrhea patient: Na 136, Cl 114, HCO3 14, pCO2 29, pH 7.30. Read?", "NAGMA with appropriate compensation", ["AGMA with respiratory alkalosis", "Respiratory acidosis", "Metabolic alkalosis"], "Gap 8; Winters 29 ± 2."),
    Q("Vomiting patient: pH 7.50, HCO3 34, pCO2 46, urine Cl 6. Read?", "Saline-responsive metabolic alkalosis, appropriately compensated", ["Saline-unresponsive alkalosis", "Respiratory alkalosis", "Metabolic acidosis"], "Expected pCO2 47 ± 2; urine Cl <10."),
    Q("Na 140, Cl 98, HCO3 24, pH 7.40, but the patient drank antifreeze. What gap might still be abnormal?", "Osmolar gap (and AG may rise as metabolites form)", ["None; the gas is normal", "Urine anion gap only", "Delta/delta only"], "Early toxic alcohol may show only an osmolar gap.")
  ]);

  Review.add(A, "tx", [
    Q("DKA patient after fluids and insulin. What else is needed for potassium?", "Replace K as it falls with insulin; check Mg", ["Restrict potassium", "Give bicarbonate first", "Nothing; K stays high"], "Insulin and correcting acidosis shift K into cells.", 2),
    Q("Salicylate overdose with AMS and normal glucose. Treatment?", "Charcoal if early, IV bicarbonate to alkalinize urine, dextrose, dialysis if worsening", ["Fomepizole and observation, then dialysis if vision changes", "Hydroxocobalamin IV, then sodium thiosulfate if needed", "Hyperbaric oxygen, then 100% oxygen by mask for 6 hours"], "Alkaline urine traps salicylate.", 6),
    Q("Ethylene glycol ingestion with high osmolar gap. Treatment?", "Fomepizole; dialysis if severe", ["Hydroxocobalamin", "N-acetylcysteine", "Activated charcoal alone"], "Blocks alcohol dehydrogenase.", 6),
    Q("Methanol ingestion with blurry vision. Treatment?", "Fomepizole (or ethanol) and dialysis", ["Hyperbaric oxygen", "Sodium bicarbonate alone", "Observation"], "Vision is at risk.", 6),
    Q("House-fire victim, lactate 12, smells of almonds. Antidote?", "Hydroxocobalamin", ["Fomepizole", "Naloxone", "Flumazenil"], "Cyanide.", 6),
    Q("Space-heater exposure, headache, normal pulse ox. Treatment?", "100% oxygen (hyperbaric if severe)", ["Hydroxocobalamin", "Fomepizole", "Bicarbonate"], "CO; pulse ox misleads.", 6),
    Q("Opioid overdose with pCO2 70, pH 7.20. Priority?", "Support ventilation (naloxone, BiPAP or intubation)", ["Sodium bicarbonate drip to correct the pH", "Acetazolamide to lower bicarbonate", "Normal saline bolus to restore perfusion"], "Treat the hypoventilation.", 3),
    Q("COPD exacerbation with acute-on-chronic respiratory acidosis. Treatment?", "Treat the cause and BiPAP; repeat the gas", ["Sodium bicarbonate drip", "Sedation", "Acetazolamide"], "Ventilatory support.", 3),
    Q("Vomiting with metabolic alkalosis and urine Cl 5. Treatment?", "0.9% saline plus K, Mg, phosphate", ["Acetazolamide", "Spironolactone", "Fluid restriction"], "Saline responsive.", 4),
    Q("Primary hyperaldosteronism with alkalosis and hypokalemia. Treatment?", "Treat the cause and replace K and Mg; saline won't fix it", ["Large saline boluses until urine chloride rises", "Sodium bicarbonate to balance the potassium", "Calcium carbonate to bind excess bicarbonate"], "Saline unresponsive.", 4),
    Q("Heart failure patient, volume overloaded, metabolic alkalosis on diuretics. Drug?", "Acetazolamide", ["Normal saline", "More furosemide only", "Calcium carbonate"], "Wastes bicarbonate.", 4),
    Q("Milk-alkali syndrome. Treatment?", "Stop calcium, give saline, treat the hypercalcemia and AKI", ["Add more calcium carbonate to protect the bones", "Acetazolamide alone, continuing the calcium", "Sodium bicarbonate to correct the kidney injury"], "Remove the alkali source.", 4),
    Q("Lactic acidosis from septic shock. Treatment?", "Fluids, antibiotics, source control, pressors as needed", ["Bicarbonate as main treatment", "Fomepizole", "Thiamine only"], "Fix perfusion.", 5),
    Q("Malnourished alcoholic with lactic acidosis. What first before glucose?", "Thiamine", ["Insulin", "Bicarbonate", "Potassium"], "Thiamine deficiency blocks pyruvate dehydrogenase.", 5),
    Q("Large-volume resuscitation causing hyperchloremic acidosis. Prevention?", "Use balanced fluids (LR or Plasma-Lyte)", ["Use more normal saline", "Add acetazolamide", "Use D5W only"], "NS chloride 154.", 5),
    Q("Anxious hyperventilating patient, normal O2, PE excluded. Treatment?", "Treat the underlying anxiety or pain", ["Sodium bicarbonate", "Intubation", "Acetazolamide"], "Treat the driver.", 3)
  ]);

  Review.add(A, "wu", [
    Q("Metabolic acidosis on the BMP. First calculation?", "Anion gap", ["Osmolar gap", "Urine anion gap", "A-a gradient"], "Splits AG vs NAG.", 5),
    Q("High-gap acidosis with suspected toxic alcohol. Next calculation?", "Osmolar gap", ["Urine anion gap", "Corrected calcium", "FENa"], "Over 10 suggests alcohols.", 5),
    Q("NAGMA, cause unclear. Next test?", "Urine anion gap", ["Osmolar gap", "Serum ketones", "Lactate"], "Negative = GI; positive = renal.", 5),
    Q("AGMA: how do you check for a hidden second metabolic disorder?", "Delta/delta", ["Winters formula", "Urine chloride", "A-a gradient"], "<1 add NAGMA; >2 add alkalosis.", 5),
    Q("Metabolic acidosis: how do you check the respiratory response?", "Winters formula", ["Delta/delta", "Urine anion gap", "Osmolar gap"], "Expected pCO2.", 7),
    Q("Metabolic alkalosis: first test to classify it?", "Urine chloride", ["Urine anion gap", "Osmolar gap", "Lactate"], "<10 responsive; >30 unresponsive.", 4),
    Q("Saline-unresponsive alkalosis with hypertension. Next test?", "Aldosterone/renin ratio", ["Lactate", "Salicylate level", "Urine culture"], "Mineralocorticoid excess.", 4),
    Q("Suspected CO poisoning. Diagnostic test?", "CO-oximetry (carboxyhemoglobin)", ["Pulse oximetry", "Chest x-ray", "Lactate alone"], "Pulse ox reads falsely normal.", 6),
    Q("Respiratory alkalosis. First thing to check?", "Oxygenation", ["Anion gap", "Urine chloride", "Osmolar gap"], "Hypoxia means a chest cause.", 3),
    Q("Low albumin and a 'normal' gap. What next?", "Correct the gap: add 2.5 per g/dL below 4", ["Accept it as normal", "Calculate osmolar gap", "Ignore albumin"], "Unmasks AGMA.", 5),
    Q("Ethylene glycol suspected. Urine finding?", "Calcium oxalate crystals", ["Uric acid crystals", "Struvite crystals", "Cystine crystals"], "Plus hypocalcemia.", 6),
    Q("Type 1 RTA suspected. Urine pH?", "Above 5.5 despite acidemia", ["Below 5.0, appropriately acidic", "Always exactly 7.0", "Not useful in RTA"], "Can't acidify urine.", 5)
  ]);

  Review.add(A, "lhf", [
    Q("Normal pH?", "7.35-7.45", ["7.30-7.40", "7.40-7.50", "7.25-7.35"], "Midpoint 7.40.", 1),
    Q("pCO2 normal range, in mmHg?", "35-45", ["22-26", "45-55", "25-35"], "Panic <20 or >70.", 7),
    Q("Bicarbonate normal range, in mEq/L?", "22-26", ["35-45", "18-22", "26-30"], "Panic <10 or >40.", 7),
    Q("Anion gap normal range?", "8-12", ["14-18", "2-6", "20-24"], "Na − (Cl + HCO3).", 5),
    Q("Albumin correction for gap?", "+2.5 per 1 g/dL below 4", ["+1 per 1 g/dL below 4", "+5 per 1 g/dL below 4", "None"], "Low albumin hides a gap.", 5),
    Q("Winters: expected pCO2 equals?", "1.5 × HCO3 + 8 ± 2", ["0.7 × HCO3 + 20", "HCO3 + 15", "2 × HCO3 − 8"], "Metabolic acidosis only.", 7),
    Q("Osmolar gap suggests toxic alcohol when over?", "10", ["2", "30", "50"], "Measured minus calculated.", 5),
    Q("Negative urine anion gap?", "GI loss (diarrhea)", ["RTA", "DKA", "Lactic acidosis"], "'neGUTive'.", 5),
    Q("Delta/delta >2?", "AGMA + metabolic alkalosis", ["AGMA + NAGMA", "Pure AGMA", "Pure NAGMA"], "Bicarb too high.", 5),
    Q("Delta/delta <1?", "AGMA + NAGMA", ["AGMA + alkalosis", "Pure AGMA", "Respiratory acidosis"], "Bicarb too low.", 5),
    Q("Lactate concerning above?", "4", ["1", "10", "0.5"], ">2 is high.", 5),
    Q("Methanol metabolite?", "Formic acid", ["Oxalic acid", "Glycolic acid", "Acetone"], "Blindness.", 6),
    Q("Ethylene glycol metabolite?", "Oxalic acid", ["Formic acid", "Lactic acid", "Acetaldehyde"], "Crystals and AKI.", 6),
    Q("Fire victim with cyanide: antidote?", "Hydroxocobalamin", ["Fomepizole", "Naloxone", "Atropine"], "Fire victims.", 6),
    Q("Antifreeze or methanol: antidote?", "Fomepizole", ["Hydroxocobalamin", "NAC", "Flumazenil"], "Blocks ADH enzyme.", 6),
    Q("Salicylate early gas?", "Respiratory alkalosis", ["Respiratory acidosis", "Metabolic alkalosis", "Normal"], "Then AGMA.", 6),
    Q("Saline-responsive urine Cl?", "<10", [">30", ">100", "Exactly 20"], "Chloride-depleted.", 4),
    Q("Milk-alkali triad?", "Hypercalcemia, alkalosis, AKI", ["Hypocalcemia, acidosis, AKI", "Hyperkalemia, acidosis, AKI", "Hypernatremia, alkalosis, polyuria"], "Calcium carbonate.", 4),
    Q("Type 4 RTA potassium?", "High", ["Low", "Normal", "Variable"], "Low aldosterone effect.", 5),
    Q("NS chloride content?", "154 mEq/L", ["110 mEq/L", "100 mEq/L", "77 mEq/L"], "Hyperchloremic NAGMA.", 5)
  ]);

  Review.patient(A, P("Type 1 diabetic, vomiting", "A 22-year-old with type 1 diabetes has 2 days of vomiting and abdominal pain and is breathing deeply and fast.", [
    S("Results", "pH 7.22, pCO2 20, HCO3 8. Na 136, Cl 100. Glucose 520. Serum ketones high.", "Primary disorder?", "Metabolic acidosis", ["Respiratory acidosis", "Metabolic alkalosis", "Respiratory alkalosis"], "Low pH, low HCO3."),
    S("Anion gap", "", "Anion gap?", "28 (high)", ["12 (normal)", "8 (low)", "36 (very high)"], "136 − 108 = 28."),
    S("Compensation", "", "Is respiratory compensation appropriate?", "Yes: Winters 20 ± 2", ["No: respiratory acidosis too", "No: respiratory alkalosis too", "Can't tell"], "1.5 × 8 + 8 = 20."),
    S("Delta/delta", "", "Delta/delta?", "1.0: pure AGMA", ["0.5: plus NAGMA", "2.5: plus alkalosis", "3.0: triple disorder"], "(28 − 12)/(24 − 8) = 16/16."),
    S("Diagnosis", "", "Which anion?", "β-hydroxybutyrate (DKA)", ["Lactate from shock", "Formate from methanol", "Oxalate from antifreeze"], "The 'K' in MUDPILES."),
    S("Treatment", "", "What must you watch as you give insulin?", "Potassium falling as it shifts into cells", ["Sodium rising dangerously", "Chloride falling", "Calcium rising"], "Replace K.")
  ], 7));

  Review.patient(A, P("Young man found down after a party", "A 30-year-old man was found confused. Friends say he drank 'something blue' from the garage. He appears drunk.", [
    S("Results", "Na 140, Cl 102, HCO3 12, pH 7.28, pCO2 26. Measured osm 330; calculated 290.", "Anion gap?", "26", ["14", "10", "38"], "140 − 114."),
    S("Osmolar gap", "", "Osmolar gap and meaning?", "40: toxic alcohol", ["0: normal", "10: borderline", "40: lab error only"], "330 − 290."),
    S("Diagnosis", "UA shows envelope-shaped crystals; calcium is low.", "Which toxin?", "Ethylene glycol (antifreeze)", ["Methanol (windshield fluid)", "Salicylate", "Cyanide"], "Calcium oxalate crystals and hypocalcemia."),
    S("Compensation", "", "Winters expected pCO2?", "24-28: compensated", ["18-22: respiratory acidosis", "30-34: respiratory alkalosis", "40: no compensation"], "1.5 × 12 + 8 = 26."),
    S("Treatment", "", "Treatment?", "Fomepizole and hemodialysis", ["Hydroxocobalamin", "Hyperbaric oxygen", "Charcoal alone"], "Block metabolism, remove toxin.")
  ], 6));

  Review.patient(A, P("Older woman with ringing ears", "A 74-year-old with arthritis has nausea, ringing ears and fast breathing. She takes 'a lot of aspirin'.", [
    S("Results", "pH 7.44, pCO2 24, HCO3 16. Na 140, Cl 104.", "Anion gap?", "20 (high)", ["12 (normal)", "8 (low)", "28 (very high)"], "140 − 120."),
    S("Read", "", "Winters expected pCO2 for HCO3 16 is 30-34; hers is 24. What does that mean?", "Concurrent respiratory alkalosis with AGMA", ["Appropriate compensation", "Concurrent respiratory acidosis", "Pure metabolic alkalosis"], "Classic salicylate mixed picture."),
    S("Diagnosis", "", "Diagnosis?", "Salicylate toxicity", ["Methanol poisoning", "DKA", "Anxiety"], "Tinnitus plus mixed disorder."),
    S("Treatment", "", "Key treatment?", "IV sodium bicarbonate to alkalinize urine, watch K; dextrose for AMS", ["Fomepizole to block alcohol dehydrogenase; dialysis if severe", "Hydroxocobalamin IV; sodium thiosulfate if lactate stays high", "Acetazolamide to alkalinize the urine; fluid restriction"], "Dialysis if not improving.")
  ], 6));

  Review.patient(A, P("Vomiting for a week", "A 40-year-old with gastric outlet obstruction has vomited for a week. She is dizzy on standing.", [
    S("Results", "pH 7.51, pCO2 49, HCO3 38, K 2.9, Cl 84.", "Primary disorder?", "Metabolic alkalosis", ["Respiratory alkalosis", "Metabolic acidosis", "Respiratory acidosis"], "High pH, high HCO3."),
    S("Compensation", "", "Expected pCO2?", "About 50 (48-52): compensated", ["About 40: no compensation", "About 58: too little", "About 36: overcompensated"], "40 + 0.7 × 14 = 49.8; her 49 is in range."),
    S("Work-up", "Urine chloride 6.", "Classification?", "Saline-responsive", ["Saline-unresponsive", "Mineralocorticoid excess", "Exogenous alkali"], "Urine Cl <10."),
    S("Treatment", "", "Treatment?", "0.9% saline with K and Mg replacement", ["Acetazolamide", "Fluid restriction", "Spironolactone"], "Restore chloride and volume.")
  ], 4));

  Review.patient(A, P("Overdose, slow breathing", "A 25-year-old is found with pinpoint pupils and respirations of 6.", [
    S("Results", "pH 7.24, pCO2 65, HCO3 27.", "Diagnosis?", "Acute respiratory acidosis", ["Chronic respiratory acidosis", "Metabolic acidosis", "Metabolic alkalosis"], "HCO3 up ~1 per 10: acute."),
    S("Cause", "", "Cause?", "Opioid CNS depression", ["COPD", "Salicylates", "Vomiting"], "Pinpoint pupils, hypoventilation."),
    S("Treatment", "", "Treatment?", "Naloxone and ventilatory support", ["Sodium bicarbonate", "Acetazolamide", "Normal saline"], "Fix the ventilation.")
  ], 3));
})();
