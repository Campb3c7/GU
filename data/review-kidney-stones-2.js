/* Exam review · Kidney Stones (Raaf) · Sections. */
(function () {
  "use strict";
  var Q = Review.Q, S = Review.S, P = Review.P, K = "kidney-stones";

  Review.add(K, "tx", [
    Q("4 mm distal ureteral stone, pain controlled, afebrile, normal creatinine. Plan?", "NSAID, strain urine, urology within 7 days; MET optional", ["Admit for IV antibiotics and emergent ureteroscopy", "PCNL through the flank within 24 hours", "IV fluids at 250 mL/h to flush the stone"], "Small uncomplicated stones go home with pain control and follow-up.", 5),
    Q("7 mm distal ureteral stone, afebrile, normal creatinine. Which drug helps it pass?", "Tamsulosin (Flomax) for up to 4 weeks", ["Potassium citrate (Urocit-K) daily", "Allopurinol (Zyloprim) daily", "Hydrochlorothiazide daily"], "MET is for distal stones ≤10 mm, best for >5 mm.", 5),
    Q("Obstructing stone with fever and pyuria. Plan?", "Admit, IV antibiotics, urgent drainage (stent or nephrostomy)", ["Discharge on oral antibiotics and tamsulosin", "Lithotripsy today to break up the infected stone", "NSAIDs and fluids; recheck in a week"], "Infected obstruction is a urologic emergency.", 5),
    Q("Renal colic in a 78-year-old with CKD stage 4. Pain medicine?", "Opioid analgesia, avoiding ketorolac", ["Ketorolac 30 mg IV every 6 hours", "High-dose ibuprofen around the clock", "Naproxen twice daily for a week"], "NSAIDs are avoided in the elderly and in CKD.", 5),
    Q("Renal colic, healthy 30-year-old. First-line pain control?", "Ketorolac (Toradol) IV", ["Morphine IV first", "Acetaminophen alone", "Muscle relaxant IV"], "NSAIDs first; opioids if contraindicated or uncontrolled.", 5),
    Q("Renal colic with vomiting. Antiemetic choice and caution?", "Ondansetron or metoclopramide; watch QT", ["Promethazine; watch hyperkalemia", "Meclizine; watch hypoglycemia", "Scopolamine; watch urinary retention"], "Both prolong QT; Reglan also eases pain.", 5),
    Q("Bilateral obstructing stones with rising creatinine. Plan?", "Emergent decompression by urology", ["Tamsulosin and discharge", "Oral fluids and recheck tomorrow", "Lithotripsy as an outpatient next month"], "Bilateral obstruction with AKI needs emergent intervention.", 5),
    Q("8 mm renal pelvis stone in an obese man. Best option?", "Ureteroscopy (SWL works less well with obesity)", ["Shock wave lithotripsy is ideal for obesity", "PCNL is required for all stones under 1 cm", "Tamsulosin works for kidney stones"], "SWL loses effectiveness with body habitus.", 5),
    Q("1.5 cm lower-pole kidney stone. Options?", "Ureteroscopy or PCNL", ["Tamsulosin alone", "Observation forever", "Shock wave lithotripsy only"], "Lower-pole fragments clear poorly after SWL.", 5),
    Q("3 cm staghorn calculus. Treatment?", "PCNL", ["Tamsulosin", "Observation", "Potassium citrate alone"], "Stones >2 cm and staghorns: PCNL first line.", 5),
    Q("Pregnant patient at 28 weeks with an obstructing stone and controlled pain. Which is off limits?", "Shock wave lithotripsy and NSAIDs", ["Ureteral stent and opioids", "Ureteroscopy and acetaminophen", "Tamsulosin and fluids"], "No SWL and no NSAIDs in pregnancy.", 7),
    Q("Recurrent calcium stones with high 24-h urine calcium. Prevention drug?", "Thiazide diuretic", ["Loop diuretic", "Calcium restriction", "Tamsulosin"], "Thiazides lower urinary calcium.", 6),
    Q("Recurrent uric acid stones. Prevention drug?", "Potassium citrate to alkalinize urine", ["Thiazide to lower calcium", "Calcium supplement with meals", "Loop diuretic nightly"], "Uric acid dissolves in alkaline urine; limit purines too.", 6),
    Q("Calcium oxalate stones with high urine uric acid. Add?", "Allopurinol", ["Thiazide", "Potassium bicarbonate", "Calcium restriction"], "Lowering urate reduces calcium oxalate nucleation.", 6),
    Q("Cystine stones in a teenager. Prevention drug?", "Potassium citrate", ["Allopurinol", "Thiazide", "Tamsulosin"], "Alkaline urine keeps cystine dissolved.", 6),
    Q("General prevention advice for any stone former?", "Fluids for 2 L urine, low sodium, normal calcium, less animal protein", ["Fluid restriction, low calcium, more animal protein", "High salt and high sugar to stay hydrated", "No dairy at all and less water"], "Normal calcium, not low.", 6)
  ]);

  Review.add(K, "wu", [
    Q("Suspected renal colic in a 26-year-old woman. Which test first, before imaging?", "Urine hCG", ["Serum lipase", "Serum PTH", "Blood cultures"], "Ectopic pregnancy is in the differential and pregnancy changes imaging.", 4),
    Q("Standard labs for suspected stone?", "UA with culture, CBC, BMP (and hCG in women)", ["Troponin, BNP, D-dimer", "PTH and vitamin D first", "Lipase and LFTs only"], "Infection, blood count and kidney function.", 4),
    Q("Gold-standard imaging for a stone in a non-pregnant adult?", "Noncontrast CT abdomen/pelvis", ["KUB plain x-ray alone", "Contrast CT with delays", "MRI of the abdomen"], "Shows size, location, hydronephrosis.", 4),
    Q("Pregnant woman with flank pain. First imaging?", "Renal ultrasound", ["Standard noncontrast CT", "KUB", "IV pyelogram"], "Avoid radiation; know physiologic hydronephrosis exists.", 7),
    Q("Child with suspected stone. First imaging?", "Ultrasound", ["Noncontrast CT", "KUB", "MRI with contrast"], "Limit radiation in children.", 4),
    Q("Stone seen on CT; how do you follow passage cheaply?", "KUB, if the stone was radiopaque", ["Repeat CT every week until it passes", "MRI every 3 days until it passes", "Ultrasound daily until it passes"], "KUB tracks a visible stone; uric acid won't show.", 4),
    Q("70-year-old with flank pain, hematuria and BP 82/50. Imaging?", "CT to look for a ruptured AAA", ["KUB for a stone", "Ultrasound of the bladder only", "Discharge with tamsulosin"], "Stones don't cause hypotension.", 3),
    Q("Flank pain, hematuria, AFib, normal noncontrast CT. Concern?", "Renal artery infarction; needs contrast imaging", ["Passed stone; reassure", "Simple UTI; give antibiotics", "Musculoskeletal pain; NSAIDs"], "Infarction can be missed on noncontrast CT.", 3),
    Q("Painless gross hematuria in a 65-year-old smoker. Most important concern?", "Urinary tract malignancy", ["Kidney stone", "Uric acid crystals", "Struvite infection"], "Painless gross hematuria needs a cancer work-up.", 3),
    Q("Recurrent stones. Work-up?", "Stone analysis, 24-h urine, Ca, phos, BUN/Cr", ["Renal biopsy and cystoscopy", "Nothing; recurrence is expected", "Only a repeat CT every year"], "PTH and vitamin D if calcium is abnormal; uric acid for urate stones.", 6),
    Q("Stone former with high serum calcium. Next labs?", "PTH and vitamin D", ["Anti-GBM and ANCA", "Urine culture only", "TSH and cortisol"], "Primary hyperparathyroidism causes calcium stones.", 6),
    Q("Why ask every stone patient to strain the urine?", "To send the stone for analysis and guide prevention", ["To measure total urine output each day", "To check for blood clots in the urine", "To find bacteria for a urine culture"], "Stone type determines diet and drug prevention.", 5)
  ]);

  Review.add(K, "lhf", [
    Q("Most common stone type?", "Calcium oxalate", ["Struvite", "Uric acid", "Cystine"], "Calcium stones dominate.", 1),
    Q("Radiolucent stone?", "Uric acid", ["Calcium oxalate", "Struvite", "Calcium phosphate"], "Invisible on KUB.", 1),
    Q("Coffin-lid crystals?", "Struvite", ["Cystine", "Uric acid", "Calcium oxalate"], "Infection stones.", 1),
    Q("Hexagonal crystals?", "Cystine", ["Struvite", "Uric acid", "Calcium oxalate"], "Cystinuria.", 1),
    Q("Staghorn calculi are usually?", "Struvite", ["Cystine", "Uric acid", "Calcium oxalate"], "Need PCNL.", 1),
    Q("Urine pH for struvite?", "Alkaline (>7)", ["Acidic (<5.5)", "Neutral (7.0)", "Any pH"], "Urease makes ammonia.", 1),
    Q("Urine pH for uric acid stones?", "Acidic", ["Alkaline", "Neutral", "Any"], "Alkalinize to prevent.", 1),
    Q("Most common lodging site?", "UVJ", ["UPJ", "Pelvic brim", "Renal pelvis"], "Narrowest point.", 2),
    Q("Size that usually passes?", "≤4-5 mm", ["10-15 mm", "Over 2 cm", "Any size"], "Size and location predict passage.", 2),
    Q("Most stones that pass do so within?", "4 weeks", ["24 hours", "6 months", "1 year"], "MET up to 4 weeks.", 2),
    Q("First-line analgesic?", "NSAIDs", ["Opioids", "Acetaminophen", "Benzodiazepines"], "Block ureteral prostaglandins.", 5),
    Q("MET drug?", "Tamsulosin (Flomax)", ["Terazosin (Hytrin)", "Finasteride (Proscar)", "Oxybutynin (Ditropan)"], "Alpha-blocker for distal stones.", 5),
    Q("Tamsulosin's main side effect?", "Orthostatic hypotension", ["Hyperkalemia", "QT prolongation", "Diarrhea"], "Alpha blockade.", 5),
    Q("PCNL is first line for stones larger than?", "2 cm", ["5 mm", "1 cm", "10 cm"], "And staghorns.", 5),
    Q("SWL contraindications?", "Pregnancy and coagulopathy", ["Age over 40 and male sex", "Any distal stone", "Diabetes and HTN"], "Less effective with obesity.", 5),
    Q("Low dietary calcium does what to calcium oxalate stones?", "Increases them", ["Decreases them", "No effect", "Dissolves them"], "Less gut oxalate binding.", 1),
    Q("Pain med avoided in pregnancy?", "NSAIDs", ["Opioids", "Acetaminophen", "Lidocaine"], "Use opioids.", 7),
    Q("Discharge follow-up?", "Urology within 7 days", ["No follow-up", "Urology in 6 months", "Only if pain returns"], "Plus return precautions.", 5)
  ]);

  Review.patient(K, P("Writhing on the stretcher", "A 38-year-old man has sudden right flank pain radiating to the groin with vomiting. He can't sit still. Temp 98.6, BP 148/90.", [
    S("Diagnosis", "", "Most likely diagnosis?", "Renal colic from a ureteral stone", ["Acute appendicitis", "Ruptured AAA", "Acute pyelonephritis"], "Colicky flank-to-groin pain in a restless patient."),
    S("Work-up", "UA: 20 RBCs, no nitrite or leukocyte esterase. BMP normal.", "Imaging?", "Noncontrast CT abdomen/pelvis", ["KUB plain x-ray alone", "Contrast CT with delays", "MRI of the abdomen"], "Gold standard."),
    S("Results", "CT: 5 mm stone at the right UVJ with mild hydronephrosis.", "Chance of passage?", "Good: small and distal", ["Poor: needs PCNL", "None: needs open surgery", "Can't be judged"], "Small distal stones usually pass."),
    S("Treatment", "", "Pain control?", "Ketorolac IV, then oral NSAID", ["Morphine first-line", "Acetaminophen only", "Nothing; it will pass"], "NSAIDs first line."),
    S("Treatment", "", "To help it pass?", "Tamsulosin for up to 4 weeks", ["Allopurinol", "Potassium citrate", "Thiazide"], "MET for distal stones."),
    S("Disposition", "", "Discharge plan?", "Strain urine, return for fever or intractable pain, urology within 7 days", ["No follow-up needed once the pain is gone", "Admit for observation until the stone passes", "Recheck with primary care in about 6 months"], "Analyze the stone and watch for complications.")
  ], 5));

  Review.patient(K, P("Stone with a fever", "A 52-year-old woman with diabetes has left flank pain for 2 days, chills, and a temperature of 102.4. HR 112, BP 104/66.", [
    S("Work-up", "UA: positive nitrite and leukocyte esterase, many WBCs and bacteria.", "What does this combination mean?", "Possible infected obstructed stone, a urologic emergency", ["Simple cystitis; oral antibiotics", "Musculoskeletal pain", "Renal colic without infection"], "Fever plus infected UA plus colic."),
    S("Results", "CT: 8 mm proximal left ureteral stone with moderate hydronephrosis. Creatinine 1.8.", "Disposition?", "Admit", ["Discharge home", "Observation in urgent care", "Outpatient urology tomorrow"], "Infection and renal impairment mandate admission."),
    S("Treatment", "", "Immediate treatment?", "IV antibiotics and urgent drainage (stent or nephrostomy)", ["Tamsulosin and oral antibiotics", "Shock wave lithotripsy today", "Ureteroscopy to remove the stone now"], "Decompress first; remove the stone later."),
    S("Follow-up", "Fever resolves after drainage.", "When is the stone removed?", "Later, after the infection clears", ["Never", "During the infection", "Only if it grows"], "Definitive treatment after infection is controlled.")
  ], 5));

  Review.patient(K, P("Recurrent stones and gout", "A 55-year-old man with gout has his third stone this year. He drinks beer daily and eats a lot of red meat.", [
    S("Work-up", "His last stone was not seen on a KUB but was seen on CT.", "Stone type?", "Uric acid", ["Calcium oxalate", "Struvite", "Cystine"], "Radiolucent plus gout."),
    S("Work-up", "", "What evaluation for recurrence?", "Stone analysis, 24-h urine, Ca, phos, BUN/Cr, uric acid", ["Renal biopsy and a nuclear medicine renal scan", "Cystoscopy with retrograde ureteral washings", "No work-up; recurrent stones are expected"], "Recurrent stones get a metabolic evaluation."),
    S("Treatment", "", "Which drug prevents his stones?", "Potassium citrate to alkalinize urine", ["Thiazide", "Calcium supplements", "Tamsulosin daily"], "First line for uric acid stones."),
    S("Treatment", "", "Diet advice?", "More water, limit purines (beer, shellfish, red meat), low sodium", ["Fluid restriction to concentrate the urine", "Low-calcium diet with no dairy at all", "High-protein diet with extra red meat"], "Purines raise uric acid.")
  ], 6));

  Review.patient(K, P("Pregnant with flank pain", "A 29-year-old at 26 weeks has right flank pain and hematuria.", [
    S("Work-up", "", "First imaging?", "Renal ultrasound", ["Noncontrast CT", "KUB", "IV pyelogram"], "Avoid radiation first."),
    S("Results", "Ultrasound: mild right hydronephrosis, no stone seen.", "Interpretation?", "Could be physiologic hydronephrosis of pregnancy; may need low-dose CT or MRI with urology and OB", ["Confirms an obstructing stone, so she goes straight to lithotripsy this week", "Rules out a stone completely, so she can be discharged with no follow-up", "Means she has pyelonephritis and needs IV antibiotics regardless of the urine"], "Hydronephrosis is common in pregnancy."),
    S("Treatment", "", "Pain control?", "Opioids (no NSAIDs)", ["Ketorolac IV", "Ibuprofen around the clock", "Naproxen"], "NSAIDs are avoided in pregnancy."),
    S("Treatment", "", "Which procedure is off limits?", "Shock wave lithotripsy", ["Ureteral stent", "Ureteroscopy", "Nephrostomy"], "No SWL in pregnancy.")
  ], 7));

  Review.patient(K, P("Not a stone", "A 72-year-old man who smokes presents with sudden left flank pain and hematuria. He looks pale; BP 84/52, HR 118.", [
    S("Diagnosis", "", "What do you worry about most?", "Ruptured abdominal aortic aneurysm", ["Renal colic from a ureteral stone", "Acute pyelonephritis", "Lumbar muscle strain"], "Stones don't cause hypotension."),
    S("Work-up", "", "Next step?", "CT (and emergent surgical consult)", ["KUB", "Urinalysis and discharge", "Ultrasound next week"], "Don't anchor on stone."),
    S("Teaching", "", "Why is this the classic misdiagnosis?", "AAA rupture mimics colic with flank pain and hematuria", ["AAAs only cause chest pain, never flank pain", "Stones commonly cause shock, just like AAAs", "AAAs never cause hematuria, so the clue is absent"], "Hypotension is the red flag.")
  ], 3));
})();
