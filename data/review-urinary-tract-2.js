/* Exam review · GU Infections / UTI (Raaf) · LOs 13-23 + sections and patients. */
(function () {
  "use strict";
  var Q = Review.Q, S = Review.S, P = Review.P, U = "urinary-tract";

  Review.lo(U, 13, [
    Q("SIRS features in urosepsis?", "Temp >100.4 or <96.8 °F, HR >90, RR >20, leukocytosis", ["Temp 98.6 °F, HR 70, RR 14, normal WBC", "Bradycardia under 50 and hypothermia only", "Isolated dysuria with normal vital signs"], "Urosepsis is a UTI that has triggered a systemic inflammatory response. Abnormal temperature, heart rate, breathing and white count are the markers."),
    Q("Features of SEVERE urosepsis?", "Hypotension, organ dysfunction, lactic acidosis, oliguria, AMS", ["Mild fever with normal blood pressure", "Dysuria with normal mental status", "Cloudy urine without systemic signs"], "Severe sepsis means poor perfusion damaging organs. Low blood pressure, rising lactate, low urine output and confusion all show this."),
    Q("First steps in urosepsis?", "Admit, blood and urine cultures, IV broad gram-negative coverage, fluids", ["Oral nitrofurantoin and follow up in a week", "Phenazopyridine and increased oral fluids", "Observation without cultures or antibiotics"], "Cultures go first so they aren't sterilized, then IV antibiotics and fluid resuscitation. Nitrofurantoin doesn't reach the blood or kidney."),
    Q("Empiric IV antibiotic options for urosepsis?", "3rd-gen cephalosporin, fluoroquinolone, or aminoglycoside", ["Nitrofurantoin or fosfomycin", "Vancomycin alone", "Metronidazole alone"], "These cover the gram-negative rods that cause most urosepsis. Vancomycin and metronidazole don't cover them well."),
    Q("Supportive care in urosepsis?", "IV fluids, analgesics and antiemetics", ["Fluid restriction", "Bed rest only", "Phenazopyridine alone"], "Septic patients are volume depleted and often vomiting. Restricting fluid would worsen perfusion.")
  ]);

  Review.lo(U, 14, [
    Q("Indications to admit a UTI patient?", "Intractable vomiting, sepsis, concurrent stone, failed outpatient care, pyelo in pregnancy", ["Mild dysuria in a healthy woman tolerating fluids", "First episode of cystitis with a positive dipstick", "Cloudy urine without symptoms in a nursing home"], "These patients can't take oral drugs, are unstable, have obstruction or are at high risk. Simple cystitis is treated at home."),
    Q("Pyelonephritis in pregnancy. Disposition?", "Admit", ["Outpatient oral antibiotics", "No treatment", "Observation at home"], "Pregnant women with pyelonephritis risk preterm birth and sepsis. They get IV antibiotics in the hospital."),
    Q("Pyelonephritis with an obstructing stone. Disposition?", "Admit (infected obstructed kidney)", ["Outpatient oral antibiotics", "Discharge with tamsulosin", "No treatment"], "An infected kidney behind a stone can't drain and can become septic fast. It needs admission and often urologic drainage."),
    Q("Outpatient return precautions for pyelonephritis?", "Worse pain, fever, vomiting, or symptoms after 72 hours", ["Only if urine color changes", "Return in 6 months", "No need to return"], "Most improve within 48 hours, so persisting or worsening symptoms suggest abscess, obstruction or resistance."),
    Q("Poor-prognosis factors in UTI?", "Advanced age, stones/obstruction, DM, instrumentation, immunocompromise", ["Young age, normal anatomy, and no comorbidities", "A first uncomplicated episode in a healthy woman", "Good oral intake and normal vital signs"], "Sickle cell, cancer and chronic kidney disease are also on the list. These patients need closer care.")
  ]);

  Review.lo(U, 15, [
    Q("When should nitrofurantoin be avoided?", "Possible early pyelo, CrCl <60, chronic lung disease", ["Uncomplicated cystitis in a healthy woman", "Pregnancy in the second trimester", "First UTI in a young woman"], "It only reaches the bladder, needs good kidney function to concentrate in urine, and can cause pulmonary toxicity."),
    Q("Nitrofurantoin brand?", "Macrobid", ["Bactrim DS", "Keflex", "Augmentin"], "Macrobid is nitrofurantoin. Bactrim DS is TMP-SMX, Keflex cephalexin and Augmentin amoxicillin-clavulanate."),
    Q("TMP-SMX brand?", "Bactrim DS", ["Macrobid", "Cipro", "Pyridium"], "Bactrim DS is trimethoprim-sulfamethoxazole."),
    Q("When should TMP-SMX be avoided?", "Hyperkalemia, local resistance >20%, or use in last 3 months", ["Uncomplicated cystitis with low resistance", "Young women with no allergies", "First UTI with normal potassium"], "Trimethoprim blocks potassium excretion, and high resistance or recent use makes failure likely."),
    Q("Why is TMP-SMX risky in the elderly?", "AKI and hyperkalemia", ["Tendon rupture", "Orange urine", "Pulmonary fibrosis"], "Trimethoprim acts like amiloride on the distal tubule, raising potassium, and can raise creatinine (standard teaching)."),
    Q("Fosfomycin features?", "Single-dose powder, costly; reserve for MDR risk", ["Daily pill for 14 days", "IV only", "Cheap first choice for pyelo"], "Convenient but expensive and not for early pyelonephritis."),
    Q("Newer cystitis option mentioned with fosfomycin?", "Pivmecillinam", ["Vancomycin", "Doxycycline", "Metronidazole"], "Pivmecillinam is a newer oral option listed in the lecture."),
    Q("Amoxicillin-clavulanate (Augmentin) role?", "Less effective; for first-line allergy; OK with lower kidney function", ["First line for all cystitis because it is most effective", "Used only for pyelonephritis, never cystitis", "Never used for UTI because of resistance"], "Beta-lactams are second line because they're less effective."),
    Q("Fluoroquinolone adverse effects?", "Tendon rupture, peripheral neuropathy, QT prolongation", ["Orange urine and tears, stained contacts", "Pulmonary fibrosis and chronic cough", "Hyperkalemia and rising creatinine"], "These serious effects plus rising resistance are why FQs are reserved."),
    Q("Fluoroquinolones in pregnancy?", "Avoid", ["Preferred", "Safe in all trimesters", "Only in the first trimester"], "They affect fetal cartilage (standard teaching for the mechanism)."),
    Q("Preferred UTI antibiotics in pregnancy?", "Cephalexin, nitrofurantoin, amoxicillin", ["Ciprofloxacin and doxycycline", "Levofloxacin and tetracycline", "Fosfomycin and TMP-SMX in trimester 1"], "These are safe in pregnancy."),
    Q("TMP-SMX in pregnancy?", "Only if no other option and not in the first trimester", ["First choice in all trimesters", "Never at any time", "Only in the first trimester"], "Trimethoprim is a folate antagonist, risky early in pregnancy."),
    Q("Antibiotics to avoid in pregnancy?", "Fluoroquinolones and tetracyclines", ["Cephalexin and amoxicillin", "Nitrofurantoin and cephalexin", "Amoxicillin and penicillin"], "These harm fetal cartilage and teeth.")
  ]);

  Review.lo(U, 16, [
    Q("Adjunctive UTI measures?", "More fluids and frequent voiding", ["Fluid restriction", "Holding urine", "Bubble baths"], "Flushing the bladder clears bacteria."),
    Q("Bladder analgesic for dysuria?", "Phenazopyridine (Pyridium)", ["Oxybutynin (Ditropan)", "Tamsulosin (Flomax)", "Bethanechol (Urecholine)"], "Pyridium numbs the urinary lining."),
    Q("Inpatient adjunctive care?", "Systemic analgesics, antiemetics, IV fluids", ["Fluid restriction", "Phenazopyridine alone", "No supportive care"], "Supportive care for vomiting and pain.")
  ]);

  Review.lo(U, 17, [
    Q("Recurrent UTI definition?", "≥2 in 6 months or ≥3 in a year", ["1 in a lifetime", "2 in 5 years", "Any UTI after 50"], "Prevention is offered when recurrences disrupt life."),
    Q("Behavioral UTI prevention?", "Wipe front to back, void after sex, 1.5 L water/day", ["Hold urine, use spermicide", "Bubble baths daily", "Restrict fluids"], "These reduce bacterial transfer and stasis."),
    Q("Evidence for cranberry, probiotics, vitamin C?", "Mixed", ["Strong proof they cure UTI", "Proven harmful", "Required for all"], "Not reliably effective."),
    Q("Antibiotic prophylaxis options?", "Low-dose nitrofurantoin, TMP-SMX or cephalexin", ["High-dose ciprofloxacin daily", "Vancomycin weekly", "Metronidazole daily"], "Low-dose agents prevent recurrences."),
    Q("Two prophylaxis schedules?", "Continuous daily or postcoital", ["Monthly IV or weekly injection", "Only during menses", "Only in winter"], "Postcoital when episodes follow sex."),
    Q("Downside of antibiotic prophylaxis?", "Side effects and resistance", ["No effect at all", "Cures all infections permanently", "Causes kidney stones"], "It works but breeds resistance."),
    Q("Methenamine hippurate works how?", "Converted to formaldehyde in urine (antiseptic)", ["Kills bacteria in blood", "Raises urine pH", "Blocks bladder muscle"], "No resistance develops."),
    Q("When to reassess methenamine?", "3-6 months", ["1 day", "10 years", "Never"], "Check effectiveness."),
    Q("Postmenopausal recurrent UTI prevention?", "Topical vaginal estrogen", ["Oral testosterone", "Daily ciprofloxacin", "Spermicide"], "Restores vaginal flora."),
    Q("Woman gets UTIs after intercourse. Prophylaxis?", "Postcoital antibiotic", ["Continuous ciprofloxacin", "Bubble baths", "No prevention"], "Timed to the trigger.")
  ]);

  Review.lo(U, 18, [
    Q("Phenazopyridine (Pyridium) is?", "A local urinary anesthetic for dysuria", ["An antibiotic", "An alpha-blocker", "An anticholinergic"], "It treats pain, not infection."),
    Q("Phenazopyridine course length?", "Short, about 2 days", ["About 14 days", "About 6 months", "Lifelong"], "Only until antibiotics work."),
    Q("Phenazopyridine color effect?", "Orange urine and tears; stains contacts", ["Blue-green urine; stains the teeth", "Dark brown urine; stains the skin", "Red stool; stains clothing"], "Warn patients so they don't think it's blood."),
    Q("Rare serious phenazopyridine reactions?", "Acute renal failure, hemolytic anemia, methemoglobinemia", ["Tendon rupture and peripheral neuropathy", "QT prolongation and torsades", "Pulmonary fibrosis and hepatitis"], "Rare but serious."),
    Q("Why collect urine before starting phenazopyridine?", "It interferes with dipstick results", ["It sterilizes urine", "It raises WBCs", "It changes culture growth"], "The dye alters color reactions."),
    Q("Does phenazopyridine treat infection?", "No", ["Yes", "Only in men", "Only in pregnancy"], "It only relieves symptoms.")
  ]);

  Review.lo(U, 19, [
    Q("Danger of missed pyelonephritis?", "Progression to urosepsis", ["Nothing; it resolves", "Kidney stones", "Prostate cancer"], "Untreated kidney infection can spread to blood."),
    Q("Complications of pyelonephritis?", "Acute bacterial nephritis, renal abscess, emphysematous pyelo", ["Testicular torsion and Fournier gangrene", "BPH and chronic urinary retention", "Bladder cancer and renal cell cancer"], "Severe local complications."),
    Q("Pyelo in pregnancy complications?", "Low birth weight, preterm birth, preeclampsia", ["Twin gestation and polyhydramnios", "Postdates pregnancy and macrosomia", "Placenta previa and breech position"], "Why bacteriuria is screened."),
    Q("Does missed cystitis usually cause harm?", "Rarely", ["Always causes sepsis", "Always causes abscess", "Always causes CKD"], "Unlike pyelonephritis.")
  ]);

  Review.lo(U, 20, [
    Q("How to prevent catheter UTI?", "Avoid unnecessary catheters, sterile placement, early removal", ["Coated catheters for all", "Prophylactic antibiotics for all", "Change catheter daily"], "Coated catheters and prophylaxis don't help."),
    Q("Symptomatic catheter UTI signs?", "Fever, rigors, AMS, malaise, flank pain, hematuria", ["Cloudy urine in the bag only", "Foul-smelling urine only", "A positive culture with no symptoms"], "Systemic signs, not urine appearance."),
    Q("Why does pregnancy raise UTI risk?", "Progesterone dilates ureters; uterus compresses bladder; glycosuria", ["Pregnancy lowers estrogen and thins the urethra", "The bladder shrinks and holds less urine", "The urethra lengthens and narrows in pregnancy"], "Stasis and glucose feed bacteria."),
    Q("Pregnancy bacteriuria screening?", "Culture all pregnant women once early and treat", ["Never screen", "Screen only symptomatic", "Screen at delivery"], "Prevents pyelonephritis."),
    Q("Pyelo in pregnancy treatment?", "Admit, IV 3rd-gen cephalosporin until afebrile 48 h, then oral", ["Outpatient oral ciprofloxacin for 7 days", "No treatment until after delivery", "Oral nitrofurantoin alone for 5 days"], "Plus test-of-cure culture."),
    Q("Test-of-cure in pregnancy?", "Culture 1-2 weeks after treatment", ["No follow-up", "Culture at delivery only", "Dipstick in 6 months"], "Confirms clearance."),
    Q("UTI in the elderly presents how?", "Atypically: confusion, decline; fever uncommon", ["Always with high fever", "Always with dysuria", "Never with confusion"], "Dipstick less reliable."),
    Q("Antibiotic risks in elderly?", "C. difficile, AKI, hyperkalemia", ["Kidney stones and gout", "Weight gain and edema", "Tendon growth and stiffness"], "Choose carefully."),
    Q("UTI in febrile young children?", "Main bacterial infection; nonspecific symptoms", ["Rare; most fevers are from UTIs in teens", "Always presents with dysuria and frequency", "Never causes fever in young children"], "Test febrile infants."),
    Q("Urine sample in young children?", "Catheter or suprapubic, never a bag", ["Bag specimen taped to the perineum", "Urine squeezed from a wet diaper", "Any sample that is easiest to get"], "Bags are contaminated."),
    Q("After first febrile UTI in a child ≤5?", "Renal/bladder ultrasound", ["Nothing", "CT", "MRI"], "Look for anatomic problems; VUR common."),
    Q("Urology referral indications?", "Obstruction, high PVR, recurrent UTI with neuro disease", ["A first episode of simple cystitis", "Mild dysuria that resolved with treatment", "Cloudy urine without any symptoms"], "Send cultures and imaging.")
  ]);

  Review.lo(U, 21, [
    Q("Microscopic hematuria definition?", "≥3 RBC/hpf on centrifuged sediment", ["Any red urine", "Dipstick blood only", "≥50 RBC/hpf"], "Confirm with repeat UA."),
    Q("Most common cause of hematuria?", "UTI", ["Bladder cancer", "Stones", "Trauma"], "Cancer is the biggest concern."),
    Q("Biggest concern with hematuria?", "Malignancy", ["UTI", "Exercise", "Menses"], "Never miss cancer."),
    Q("Hematuria with colicky flank pain?", "Stone", ["Bladder cancer", "GN", "BPH"], "Sudden pain."),
    Q("Hematuria after URI with low GFR and cellular casts?", "Glomerulonephritis", ["Ureteral stone", "Simple cystitis", "Prostatic hyperplasia"], "Glomerular bleeding."),
    Q("Transient hematuria causes?", "Menses, exercise, sex, instrumentation", ["Bladder cancer and renal cell cancer", "Glomerulonephritis and IgA disease", "Obstructing kidney stones"], "Repeat in 2-6 weeks."),
    Q("Hematuria with petechiae/rash?", "Coagulopathy or vasculitis", ["An obstructing stone", "Benign prostatic hyperplasia", "Simple cystitis"], "Systemic bleeding."),
    Q("Red urine from beets?", "Not true bleeding", ["Bladder cancer", "Stone", "GN"], "Food dyes mimic hematuria."),
    Q("Hematuria in man over 40?", "Consider BPH and cancer", ["Only GN", "Only stones", "Ignore"], "Age-based differential.")
  ]);

  Review.lo(U, 22, [
    Q("Urothelial cancer risks?", "Smoking, age, male sex, family history, radiation, chemicals", ["Young age, female sex and no smoking history", "A vegetarian diet and regular exercise", "High fluid intake and frequent voiding"], "Smoking is biggest."),
    Q("Painless hematuria after 50 raises risk of?", "Renal, prostate and bladder cancer", ["Kidney stones only", "Simple cystitis only", "Glomerulonephritis only"], "Cancer work-up needed."),
    Q("Age thresholds for cancer risk?", "Women ≥60, men ≥40", ["Women ≥20, men ≥20", "Women ≥80, men ≥80", "Any age equally"], "Per the lecture.")
  ]);

  Review.lo(U, 23, [
    Q("Confirm a positive dipstick for blood with?", "Microscopic UA", ["CT", "Cystoscopy", "Biopsy"], "Gold standard."),
    Q("Labs in hematuria work-up?", "BMP, CBC, PT/PTT if anticoagulated", ["Lipid panel and A1c", "TSH and free T4", "Troponin and BNP"], "Kidney function and bleeding."),
    Q("Low-risk hematuria?", "Repeat UA in 6 months", ["CT urography", "Cystoscopy", "Nothing"], "Risk-based."),
    Q("Intermediate-risk hematuria?", "Renal/bladder ultrasound + cystoscopy", ["Repeat urinalysis in a year only", "No further evaluation needed", "MRI of the brain and spine"], "Risk-based."),
    Q("High-risk hematuria?", "CT urography + cystoscopy", ["Repeat UA only", "Ultrasound only", "Nothing"], "Full work-up."),
    Q("After a UTI with hematuria?", "Repeat UA to confirm cleared", ["Cystoscopy for all", "Nothing", "CT"], "Persistent = work-up."),
    Q("Gross hematuria in an adult?", "Prompt urology evaluation", ["Reassure", "Repeat in a year", "Ignore"], "High cancer risk."),
    Q("Older smoker with painless hematuria, negative culture. Keep on list?", "Cancer", ["Exercise", "Menses", "Beets"], "Never miss malignancy.")
  ]);

  Review.add(U, "tx", [
    Q("Uncomplicated cystitis, young woman, no allergies?", "Nitrofurantoin (Macrobid) 5 days", ["Ciprofloxacin 7 days", "IV ceftriaxone", "No treatment"], "First line.", 12),
    Q("Cystitis with hyperkalemia?", "Avoid TMP-SMX; use nitrofurantoin", ["TMP-SMX; it treats hyperkalemia too", "Add oral potassium with any antibiotic", "No treatment until potassium normalizes"], "Trimethoprim raises K.", 15),
    Q("Cystitis, CrCl 45?", "Avoid nitrofurantoin", ["Nitrofurantoin", "Double dose", "No treatment"], "Needs CrCl ≥60.", 15),
    Q("Outpatient pyelonephritis?", "Ciprofloxacin/levofloxacin 5-7 days + culture", ["Nitrofurantoin 5 days without culture", "Fosfomycin single dose without culture", "Amoxicillin 3 days without culture"], "Reaches kidney.", 12),
    Q("Urosepsis?", "Admit, cultures, IV 3rd-gen cephalosporin, fluids", ["Oral nitrofurantoin and recheck in a week", "Phenazopyridine and oral fluids at home", "Observation without cultures or antibiotics"], "Broad gram-negative coverage.", 13),
    Q("Pregnant woman with asymptomatic bacteriuria?", "Treat (e.g., cephalexin)", ["Don't treat", "Ciprofloxacin", "Doxycycline"], "Prevents pyelo.", 3),
    Q("Pyelo in pregnancy?", "Admit, IV ceftriaxone, then oral, test-of-cure", ["Outpatient oral ciprofloxacin for 7 days", "Oral nitrofurantoin for 5 days at home", "No treatment; recheck at delivery"], "High risk.", 20),
    Q("Dysuria relief?", "Phenazopyridine 2 days", ["Oxybutynin", "Tamsulosin", "Opioids"], "Local anesthetic.", 18),
    Q("Recurrent postmenopausal UTI?", "Vaginal estrogen", ["Daily cipro", "Testosterone", "Spermicide"], "Restores flora.", 17),
    Q("Catheterized, asymptomatic, positive culture?", "Don't treat", ["Treat", "Replace and treat", "IV antibiotics"], "No benefit.", 3),
    Q("Severe beta-lactam allergy with cystitis, first-line drugs unusable?", "Fluoroquinolone", ["Cephalexin", "Amoxicillin-clavulanate", "Penicillin"], "Second line here.", 12)
  ]);

  Review.add(U, "wu", [
    Q("Simple cystitis in young woman?", "Dipstick/UA; no culture", ["Culture and CT", "Cystoscopy", "Ultrasound"], "Empiric treatment.", 10),
    Q("UTI in a man?", "UA and culture", ["Dipstick only", "Nothing", "CT always"], "Complicated.", 10),
    Q("Pyelo not improving at 72 h?", "Imaging (CT/US)", ["Same drug longer", "Stop antibiotics", "Discharge"], "Abscess/obstruction.", 11),
    Q("Suspected obstruction?", "Renal/bladder ultrasound", ["Contrast CT", "MRI", "Plain film"], "Hydronephrosis.", 11),
    Q("Suspected renal abscess?", "Contrast CT", ["Ultrasound", "Non-contrast CT", "Plain film"], "Parenchyma and gas.", 11),
    Q("Febrile infant UTI sample?", "Catheter or suprapubic", ["Bag on the perineum", "Squeezed from a diaper", "Whatever is easiest"], "Avoid contamination.", 20),
    Q("Child ≤5 after first febrile UTI?", "Renal/bladder ultrasound", ["Nothing", "CT", "Cystoscopy"], "Anatomy/VUR.", 20),
    Q("Positive dipstick blood?", "Microscopic UA", ["CT", "Cystoscopy", "Nothing"], "Confirm.", 23),
    Q("High-risk microscopic hematuria?", "CT urography + cystoscopy", ["Repeat UA", "Ultrasound only", "Nothing"], "Full work-up.", 23),
    Q("Pregnancy screening?", "Urine culture early", ["Dipstick only", "No screening", "At delivery"], "Treat bacteriuria.", 20)
  ]);

  Review.add(U, "lhf", [
    Q("Top UTI bug?", "Escherichia coli", ["Staph", "Klebsiella", "Pseudomonas"], "About 75%.", 2),
    Q("Asymptomatic bacteriuria threshold?", "≥10^5 CFU/mL", ["≥10^2", "Any", "≥10^8"], "No symptoms.", 3),
    Q("Treat ASB in?", "Pregnancy, pre-urologic procedure", ["Elderly, nursing home", "Catheterized patients", "Diabetic women"], "Only these.", 3),
    Q("Nitrite = ?", "Bacteria", ["WBCs", "RBCs", "Protein"], "High specificity.", 6),
    Q("LE = ?", "WBCs", ["Bacteria", "RBCs", "Glucose"], "Pyuria.", 6),
    Q("Nitrite-negative bug?", "Enterococcus", ["E. coli", "Klebsiella", "Enterobacter"], "No reductase.", 9),
    Q("Macrobid = ?", "Nitrofurantoin", ["TMP-SMX", "Cephalexin", "Cipro"], "Bladder only.", 15),
    Q("Bactrim DS = ?", "TMP-SMX", ["Nitrofurantoin", "Cephalexin", "Fosfomycin"], "Hyperkalemia.", 15),
    Q("Keflex = ?", "Cephalexin", ["Nitrofurantoin", "Cipro", "TMP-SMX"], "Safe in pregnancy.", 15),
    Q("Pyridium = ?", "Phenazopyridine", ["Oxybutynin", "Tamsulosin", "Methenamine"], "Orange urine.", 18),
    Q("FQ toxicity?", "Tendon rupture", ["Orange urine", "Hyperkalemia", "Pulmonary fibrosis"], "Also QT, neuropathy.", 15),
    Q("Nitrofurantoin CrCl cutoff?", "<60 avoid", ["<10", "<100", "None"], "Per lecture.", 15),
    Q("Recurrent UTI?", "≥2/6 mo or ≥3/yr", ["1/yr", "2/5 yr", "Any"], "Prophylaxis threshold.", 17),
    Q("Methenamine?", "Formaldehyde in urine", ["Raises pH", "Blocks bladder", "IV antibiotic"], "No resistance.", 17),
    Q("Microscopic hematuria?", "≥3 RBC/hpf", ["≥1", "≥50", "Any"], "Confirm.", 21),
    Q("Most common hematuria cause?", "UTI", ["Cancer", "Stones", "GN"], "Cancer = biggest worry.", 21),
    Q("Pyelo pregnancy drug?", "IV 3rd-gen cephalosporin", ["Oral ciprofloxacin", "Oral doxycycline", "Oral TMP-SMX"], "Then oral.", 20),
    Q("Child urine sample: never?", "Bag", ["Catheter", "Suprapubic", "Clean catch older child"], "Contamination.", 20)
  ]);

  Review.patient(U, P("Burning and frequency", "A 24-year-old woman has 2 days of dysuria, frequency and urgency. No fever, flank pain or vaginal discharge. Not pregnant.", [
    S("Classify", "", "Classification?", "Uncomplicated cystitis", ["Pyelonephritis", "Urosepsis", "Complicated UTI"], "Bladder symptoms only, no systemic signs."),
    S("Work-up", "Dipstick: LE+, nitrite+.", "Culture needed?", "No; treat empirically", ["Yes, always", "Blood cultures", "CT"], "Typical cystitis with positive dipstick."),
    S("Treatment", "No allergies; CrCl normal.", "First-line?", "Nitrofurantoin (Macrobid) 5 days", ["Ciprofloxacin 3 days", "IV ceftriaxone", "Amoxicillin 3 days"], "First line, spares FQs."),
    S("Symptom relief", "", "For dysuria?", "Phenazopyridine for 2 days", ["Oxybutynin for 2 weeks", "Oral opioids for a week", "Nothing; wait it out"], "Warn about orange urine."),
    S("Prevention", "Third UTI this year.", "Counsel?", "Void after sex, front-to-back, fluids; consider prophylaxis", ["Start spermicide and a diaphragm", "Take daily bubble baths to stay clean", "Hold urine to train the bladder"], "Recurrent UTI.")
  ], 12));

  Review.patient(U, P("Fever and flank pain", "A 32-year-old woman has fever 102.5 °F, right flank pain, nausea and dysuria for 1 day. She is tolerating fluids.", [
    S("Diagnosis", "Right CVA tenderness. HR 104.", "Diagnosis?", "Pyelonephritis", ["Cystitis", "Kidney stone", "PID"], "Fever + flank pain + UTI symptoms."),
    S("Exclude", "", "Exam to exclude a mimic?", "Pelvic exam for PID", ["Testicular exam", "DRE", "Fundoscopy"], "PID can mimic."),
    S("Work-up", "UA: pyuria, nitrite+.", "Add?", "Urine culture", ["Nothing", "CT for all", "Cystoscopy"], "Complicated UTI."),
    S("Treatment", "Healthy, not pregnant, tolerating oral.", "Treatment?", "Outpatient ciprofloxacin 5-7 days", ["Nitrofurantoin", "Fosfomycin", "Admit for surgery"], "Reaches kidney."),
    S("Follow-up", "Day 3: still febrile.", "Next?", "Imaging for abscess or obstruction", ["Same drug longer", "Stop antibiotics", "Discharge"], "No improvement at 72 h.")
  ], 12));

  Review.patient(U, P("Pregnant with bacteria", "A 26-year-old woman at 12 weeks' gestation has a routine urine culture with >10^5 CFU/mL E. coli. No symptoms.", [
    S("Diagnosis", "", "Diagnosis?", "Asymptomatic bacteriuria", ["Pyelonephritis", "Cystitis", "Contamination"], "Culture positive, no symptoms."),
    S("Treat?", "", "Treat?", "Yes; pregnancy is an indication", ["No", "Only if febrile", "Only after delivery"], "Prevents pyelonephritis."),
    S("Drug", "", "Drug?", "Cephalexin (Keflex)", ["Ciprofloxacin", "Doxycycline", "TMP-SMX"], "Safe in pregnancy."),
    S("Complication", "At 28 weeks: fever, flank pain.", "Plan?", "Admit, IV 3rd-gen cephalosporin", ["Oral cipro at home", "Outpatient nitrofurantoin", "No treatment until delivery"], "Pyelo in pregnancy."),
    S("Follow-up", "", "After treatment?", "Test-of-cure culture 1-2 weeks later", ["Nothing", "Dipstick at delivery", "CT"], "Confirm clearance.")
  ], 20));

  Review.patient(U, P("Painless red urine", "A 64-year-old man who smokes has painless gross hematuria for a week. No dysuria or fever.", [
    S("Concern", "", "Biggest concern?", "Malignancy", ["UTI", "Exercise", "Beets"], "Painless, older smoker."),
    S("Confirm", "", "First?", "Microscopic UA (and culture)", ["CT abdomen without UA", "Reassure and recheck in a year", "Bladder biopsy right away"], "Confirm and exclude UTI."),
    S("Labs", "UA: >50 RBC/hpf; culture negative.", "Labs?", "BMP, CBC", ["Lipids", "TSH", "A1c"], "Kidney function, anemia."),
    S("Work-up", "", "Work-up?", "CT urography + cystoscopy (urology)", ["Repeat UA in 6 months", "Ultrasound only", "Nothing"], "High risk."),
  ], 23));
})();
