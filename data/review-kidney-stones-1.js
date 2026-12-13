/* Exam review · Kidney Stones (Raaf) · LOs 1-7 (deck-outline objectives). No doses or statistics; size cutoffs tested. */
(function () {
  "use strict";
  var Q = Review.Q, K = "kidney-stones";

  Review.lo(K, 1, [
    Q("What is the basic reason a kidney stone forms?", "Urine becomes supersaturated, so crystals precipitate and grow", ["Bacteria in the bladder clump together into a solid mass", "The glomerulus leaks calcium-rich protein into the urine", "Blood clots in the renal pelvis harden over time"], "More solute (Ca, oxalate, uric acid) or less water supersaturates urine; crystals fall out and grow."),
    Q("Which two changes in urine raise stone risk?", "More solute or less water", ["More water or less solute", "Lower pH or more citrate", "More citrate or more magnesium"], "Concentrated urine favors precipitation; citrate is protective."),
    Q("Which groups have higher stone risk?", "Men, obesity and diabetes", ["Women, low BMI and asthma", "Children, anemia and thyroid disease", "Vegetarians, athletes and smokers"], "Men, obese and diabetic patients form more stones; recurrence is common, so prevention matters."),
    Q("Why does stone prevention matter after a first stone?", "Stones recur often", ["Stones never recur", "The first stone is always the largest", "Recurrence only happens in children"], "Recurrence is common, which is why diet and drug prevention are taught."),
    Q("What is the most common stone type?", "Calcium stones, mostly calcium oxalate", ["Struvite stones from infection", "Uric acid stones from gout", "Cystine stones from cystinuria"], "Calcium (mostly oxalate) stones are by far the most common."),
    Q("Which conditions cause high urine calcium and calcium stones?", "Primary hyperparathyroidism, immobilization, absorptive or renal hypercalciuria", ["Hypoparathyroidism, vitamin D deficiency and a low-calcium diet", "Recurrent UTIs with Proteus and an alkaline urine", "Gout, chemotherapy and acidic urine"], "These raise urinary calcium. Proteus points to struvite, and gout to uric acid."),
    Q("What is Randall's plaque?", "The anchoring surface for calcium oxalate stones on the papilla", ["A crystal seen only in cystinuria", "A scar left after lithotripsy", "A bacterial biofilm on struvite stones"], "Calcium oxalate stones grow anchored on Randall's plaque."),
    Q("Why does a LOW-calcium diet increase calcium oxalate stones?", "Less gut calcium to bind oxalate, so more oxalate is absorbed", ["Low calcium raises PTH, which makes stones", "Low calcium makes urine too acidic", "Low calcium lowers urine volume"], "Dietary calcium binds oxalate in the gut so it leaves in stool; without it, more oxalate reaches the urine."),
    Q("A patient with calcium oxalate stones asks if she should cut out dairy. Best answer?", "No: keep normal dietary calcium", ["Yes: avoid all calcium", "Yes: but take calcium pills instead", "Only cut dairy on weekdays"], "Normal calcium intake is protective; restriction raises oxalate absorption."),
    Q("What are struvite stones made of?", "Magnesium ammonium phosphate", ["Calcium oxalate monohydrate", "Uric acid crystals", "Cystine amino acid"], "Struvite = Mg-ammonium-phosphate, the 'infection stone'."),
    Q("Which bacteria cause struvite stones?", "Urea-splitting organisms: Proteus, Providencia, Klebsiella, Staph", ["Lactose fermenters: E. coli, Enterobacter, Citrobacter", "Anaerobes: Bacteroides, Clostridium, Fusobacterium", "Atypicals: Chlamydia, Mycoplasma, Ureaplasma"], "Urease splits urea into ammonia, alkalinizing urine and precipitating struvite."),
    Q("What urine pH favors struvite stones?", "Alkaline, above 7", ["Acidic, below 5.5", "Neutral, exactly 7", "pH doesn't matter"], "Urease raises pH; uric acid stones form in acidic urine."),
    Q("Who typically gets struvite stones?", "Women with recurrent UTIs", ["Men with gout", "Children with a family history", "Athletes who sweat a lot"], "Infection stones follow recurrent urease-positive UTIs."),
    Q("What crystal shape points to struvite?", "Coffin-lid crystals", ["Hexagonal crystals", "Envelope-shaped crystals", "Needle-shaped crystals"], "Coffin-lid = struvite; hexagonal = cystine."),
    Q("What is the most common cause of staghorn calculi?", "Struvite (infection) stones", ["Uric acid stones", "Calcium phosphate stones", "Cystine stones"], "Staghorns fill the collecting system and need surgery (PCNL)."),
    Q("Which clues fit struvite stones?", "UTI, mild flank pain, hematuria, alkaline urine", ["Gout, acidic urine, radiolucent on x-ray", "Child, hexagonal crystals, family history", "Hyperparathyroidism and high urine calcium"], "Infection symptoms plus alkaline urine point to struvite."),
    Q("Which condition is linked to uric acid stones?", "Gout", ["Recurrent UTI", "Cystinuria", "Hypoparathyroidism"], "Gout, acidic urine and high purine intake favor uric acid stones."),
    Q("What urine pH favors uric acid stones?", "Acidic", ["Alkaline above 7", "Neutral", "Any pH equally"], "Acidic urine keeps uric acid insoluble; alkalinizing with potassium citrate prevents them."),
    Q("Why might a uric acid stone be missed on plain x-ray?", "It is radiolucent", ["It is too large to see", "It sits outside the kidney", "It dissolves during imaging"], "Uric acid is invisible on KUB but shows on CT."),
    Q("What causes cystine stones?", "Autosomal recessive cystinuria, a PCT reabsorption defect", ["Autosomal dominant PKD with cysts", "Urease-producing bacterial infection", "Excess vitamin D intake"], "The proximal tubule fails to reabsorb cystine, which precipitates."),
    Q("Who typically gets cystine stones?", "Children with a family history", ["Older men with gout", "Women with recurrent UTIs", "Immobilized patients"], "Cystinuria is inherited and presents more often in children."),
    Q("What crystal shape points to cystine stones?", "Hexagonal crystals", ["Coffin-lid crystals", "Envelope crystals", "Rhomboid crystals"], "Hexagonal = cystine.")
  ]);

  Review.lo(K, 2, [
    Q("What actually causes renal colic?", "Ureteral obstruction and hydronephrosis stretching the capsule", ["The stone scraping the bladder lining", "Infection of the renal cortex", "Crystals irritating the glomerulus"], "Obstruction distends the collecting system and Gerota's fascia; that stretch hurts."),
    Q("Does a stone sitting in the kidney (not obstructing) cause colic?", "No, isolated intrarenal stones usually don't hurt", ["Yes, they always cause severe pain", "Yes, but only at night when supine", "Only if they are larger than 2 mm"], "Pain needs obstruction; many intrarenal stones are found incidentally."),
    Q("A healthy patient with a unilateral obstructing stone has a normal creatinine. Why?", "The other kidney compensates", ["Stones never affect the kidney", "Creatinine rises only after weeks", "Obstruction lowers creatinine"], "One working kidney maintains clearance."),
    Q("A unilateral obstructing stone raises creatinine. What does that suggest?", "Solitary kidney or underlying renal disease", ["Normal, expected finding", "Dehydration only", "A lab error"], "A rise implies there is no healthy kidney to compensate."),
    Q("What are the strongest predictors of spontaneous passage?", "Stone size and location", ["Patient age and sex", "Stone color and density", "Urine pH and volume"], "Size and location matter most; shape and degree of obstruction also count."),
    Q("Which stones usually pass on their own?", "Stones ≤4-5 mm", ["Stones over 10 mm", "Staghorn calculi", "Irregular proximal stones"], "Small stones usually pass; >10 mm, irregular or proximal stones are less likely to."),
    Q("Which stone is least likely to pass?", "A 12 mm irregular proximal ureteral stone", ["A 3 mm smooth distal ureteral stone", "A 4 mm stone at the UVJ", "A 5 mm round mid-ureteral stone"], "Large, irregular and proximal all lower the chance of passage."),
    Q("Most stones that pass do so within how long?", "4 weeks", ["24 hours", "6 months", "1 year"], "That is why MET is given for up to 4 weeks and urology follow-up is arranged."),
    Q("Where are the three common points of ureteral obstruction?", "UPJ, pelvic brim, UVJ", ["Glomerulus, loop of Henle, collecting duct", "Bladder neck, prostate, urethra", "Renal artery, renal vein, IVC"], "The ureter narrows at these three spots."),
    Q("Where do stones most commonly lodge?", "Ureterovesical junction (UVJ)", ["Ureteropelvic junction (UPJ)", "Pelvic brim", "Mid-ureter"], "The UVJ is the narrowest point."),
    Q("Why does a stone at the UVJ cause urgency and frequency?", "It irritates the bladder at the ureter's entry", ["It blocks the urethra", "It causes a UTI every time", "It raises bladder pressure from above"], "Distal stones produce bladder irritation symptoms.")
  ]);

  Review.lo(K, 3, [
    Q("Classic renal colic presentation?", "Crampy flank pain to the groin, writhing, nausea, hematuria", ["Constant epigastric pain, lying still, fever", "Painless gross hematuria with clots", "Dull suprapubic pain with fever only"], "Colicky pain radiating to the groin in a restless patient."),
    Q("How do stone patients typically behave?", "Restless and writhing, can't get comfortable", ["Lying perfectly still", "Asleep and comfortable", "Bent forward relieving pain"], "Peritonitis patients lie still; colic patients writhe."),
    Q("Which findings suggest an infected obstructed stone?", "Fever, chills, infected UA, or sepsis", ["Hematuria alone", "Pain radiating to the groin", "Nausea and vomiting"], "Infection plus obstruction is an emergency needing drainage."),
    Q("Proximal ureteral stone pain location?", "Flank or CVA pain", ["Lower quadrant pain with urgency", "Penile tip pain only", "Epigastric pain"], "Proximal stones hurt in the flank; distal stones in the lower quadrant with bladder symptoms."),
    Q("Distal ureteral stone symptoms?", "Lower quadrant pain with urgency, frequency, dysuria", ["Flank pain only, with no bladder symptoms", "Painless gross hematuria with clots", "Back pain with fever and no urinary symptoms"], "Distal stones irritate the bladder."),
    Q("Painless gross hematuria points more to what than a stone?", "Malignancy", ["Struvite stone", "Renal colic", "Ureteral spasm"], "Stones usually hurt; painless gross hematuria needs a cancer work-up."),
    Q("Which history raises stone risk?", "Prior or family stones, low fluids, high animal protein, gout, hyperparathyroidism", ["Vegetarian diet, high fluid intake, regular exercise", "Recent strep throat and impetigo", "Long-term PPI use and diarrhea"], "These are the history risk factors."),
    Q("What exam finding is typical in renal colic?", "CVA tenderness in a restless patient", ["Rebound and guarding in a still patient", "Pulsatile abdominal mass", "Absent bowel sounds"], "CVA tenderness, writhing."),
    Q("What is the classic deadly mimic of a kidney stone?", "Ruptured abdominal aortic aneurysm", ["Acute uncomplicated cystitis", "Lumbar muscle strain", "Herpes zoster (shingles)"], "AAA rupture can present as flank pain and hematuria."),
    Q("A 70-year-old with 'renal colic' is hypotensive. What must you suspect?", "Ruptured AAA; stones don't cause hypotension", ["Dehydration from vomiting only", "Opioid side effect", "Vasovagal reaction to pain"], "Get a CT; hypotension isn't from a stone."),
    Q("Which mimic can be missed on noncontrast CT?", "Renal artery infarction", ["Ureteral stone", "Hydronephrosis", "Bladder stone"], "Flank pain and hematuria with an infarct need contrast imaging."),
    Q("Which GYN diagnoses must you consider with flank/lower quadrant pain in a woman?", "Ectopic pregnancy and ovarian torsion", ["Endometriosis and fibroids only", "Menopause and vaginitis", "Breast abscess and mastitis"], "Also check urine hCG in women of childbearing age."),
    Q("Which GU diagnoses can mimic a stone in a man?", "Testicular torsion and epididymitis", ["BPH and prostatitis only", "Phimosis and balanitis", "Varicocele and hydrocele"], "Always examine the testicles."),
    Q("Which GI conditions are in the stone differential?", "Appendicitis and biliary disease", ["GERD and peptic ulcer only", "Hemorrhoids and fissure", "Celiac disease and IBS"], "Right-sided pain overlaps with appendicitis and gallbladder."),
    Q("Which patients have higher risk of a poor stone outcome?", "Single, horseshoe or transplant kidney; CKD; bilateral obstruction; fever", ["Young healthy adults with a 3 mm stone", "Patients with prior easy stone passage", "Patients with normal kidney function"], "These are poor-outcome risks needing closer attention."),
    Q("Which comorbidities raise risk of a poor stone outcome?", "Diabetes, hypertension and CKD", ["Asthma, eczema and allergies", "Migraine, anxiety and insomnia", "Hypothyroidism and anemia"], "Plus anatomic and infection risks.")
  ]);

  Review.lo(K, 4, [
    Q("Which labs belong in a stone work-up?", "UA with culture, CBC, BMP, urine hCG in women", ["Lipase, LFTs and troponin", "PTH and vitamin D only", "Blood cultures and lactate in everyone"], "UA/culture for infection, CBC, BMP for kidney function, hCG to rule out ectopic."),
    Q("Why check urine hCG in every woman of childbearing age with flank pain?", "To rule out ectopic pregnancy and guide imaging", ["To diagnose struvite stones", "To check kidney function", "To decide on NSAIDs only"], "Ectopic is in the differential and pregnancy changes imaging and drugs."),
    Q("Why check a BMP?", "To assess kidney function", ["To measure stone size", "To detect infection", "To find the stone type"], "Rising creatinine changes management and drug choice."),
    Q("What does hematuria tell you in suspected renal colic?", "Supports a stone, but can't confirm or exclude one", ["Confirms a stone", "Excludes a stone if absent", "Means there is infection"], "Some stones have no hematuria; other diseases cause it."),
    Q("What is the gold-standard imaging for kidney stones?", "Noncontrast CT abdomen and pelvis", ["Contrast CT with delayed images", "Renal ultrasound", "KUB x-ray"], "It shows size, location, hydronephrosis and stranding."),
    Q("What can't noncontrast CT tell you?", "Renal function; and it's weaker for other diagnoses", ["Stone size, which it can't measure well", "Stone location along the ureter", "Whether there is hydronephrosis"], "It doesn't measure function and can miss vascular causes."),
    Q("When is ultrasound preferred for suspected stones?", "Pregnancy, children, or when CT isn't available", ["Every adult first", "Only obese patients", "Only when fever is present"], "Ultrasound avoids radiation."),
    Q("What are ultrasound's limits for stones?", "Misses small stones and is operator dependent", ["Can't see hydronephrosis", "Uses high radiation", "Can't be used in pregnancy"], "It shows hydronephrosis well but small stones poorly."),
    Q("Can a KUB rule a stone in or out?", "No; uric acid stones are invisible on it", ["Yes; it sees every stone", "Yes; but only in children", "Only uric acid stones show"], "KUB is used to follow a visible stone already seen on CT."),
    Q("When is a KUB useful?", "Following a radiopaque stone already seen on CT", ["Initial diagnosis in pregnancy", "Ruling out AAA", "Diagnosing uric acid stones"], "It tracks passage cheaply."),
    Q("Which CT finding supports a recently passed or obstructing stone?", "Hydronephrosis and perinephric fat stranding", ["A normal-sized kidney with no fluid", "A renal cyst", "Gallbladder wall thickening"], "These are signs of obstruction.")
  ]);

  Review.lo(K, 5, [
    Q("What are the three goals of acute stone management?", "Relieve pain, assess kidney function, judge chance of passage", ["Dissolve the stone, give fluids, start antibiotics", "Admit everyone, give opioids, operate", "Restrict fluids, give calcium, discharge"], "These guide every decision."),
    Q("Do IV fluids help a stone pass?", "No; give them only for a fluid deficit", ["Yes; always give 2-3 L", "Yes; they double passage rate", "Only with diuretics"], "Aggressive hydration doesn't speed passage."),
    Q("What is first-line pain control for renal colic?", "NSAIDs", ["Opioids", "Acetaminophen alone", "Muscle relaxants"], "NSAIDs block prostaglandins that drive ureteral pain and spasm."),
    Q("Why do NSAIDs work so well for renal colic?", "They block prostaglandins acting on the ureter", ["They relax the bladder neck", "They dissolve calcium stones", "They increase urine output"], "Prostaglandins mediate ureteral smooth muscle and pain."),
    Q("Which IV NSAID is commonly used?", "Ketorolac (Toradol)", ["Ibuprofen (Motrin)", "Naproxen (Naprosyn)", "Meloxicam (Mobic)"], "IV ketorolac is the usual ED choice."),
    Q("Who should not get ketorolac?", "Elderly, pregnant, CKD, or GI bleed patients", ["Young healthy adults", "Patients with a UTI", "Patients with a 3 mm stone"], "These raise kidney or bleeding risk."),
    Q("When are opioids used for renal colic?", "NSAID contraindication, GFR <30, or uncontrolled pain", ["First line for every patient with colic", "Never; opioids are banned in colic", "Only in children under 12 years old"], "Opioids are second line."),
    Q("Which antiemetic is commonly used for stones?", "Ondansetron (Zofran)", ["Promethazine (Phenergan)", "Scopolamine patch", "Meclizine (Antivert)"], "Ondansetron is common; metoclopramide is also studied."),
    Q("Which antiemetic has been studied in renal colic and also eases pain?", "Metoclopramide (Reglan)", ["Ondansetron (Zofran)", "Prochlorperazine (Compazine)", "Dimenhydrinate (Dramamine)"], "Reglan has data in renal colic; both it and Zofran prolong QT."),
    Q("Shared side effect of ondansetron and metoclopramide?", "QT prolongation", ["Hyperkalemia", "Urinary retention", "Hypoglycemia"], "Watch the QT."),
    Q("Which stone patient must be admitted?", "Fever or infection with obstruction, or renal insufficiency", ["4 mm distal stone with controlled pain", "First stone in a healthy adult", "Stone found incidentally"], "Infected obstructed stones need IV antibiotics and drainage."),
    Q("Besides infection and renal insufficiency, which reasons support admission?", "Intractable pain, worsening function, proximal or irregular stones, return visits", ["Any stone in a woman, whatever the size, location or kidney function", "Any amount of hematuria on the urinalysis, even with controlled pain", "Any stone over 2 mm seen on CT, even if pain is controlled"], "These lower chance of safe outpatient care."),
    Q("What is medical expulsive therapy (MET)?", "Tamsulosin (Flomax) to help a distal stone pass", ["Potassium citrate to dissolve stones", "Allopurinol to break up stones", "Furosemide to flush the ureter"], "An alpha-blocker relaxes ureteral smooth muscle."),
    Q("Which stones are best for MET?", "Distal ureteral stones ≤10 mm, best >5 mm", ["Proximal stones over 2 cm", "Staghorn calculi", "Intrarenal stones of any size"], "Tamsulosin helps distal stones in that range, for up to 4 weeks."),
    Q("Main side effect of tamsulosin?", "Orthostatic hypotension", ["Hyperkalemia", "Constipation", "Bradycardia"], "Alpha blockade drops BP on standing."),
    Q("How long is MET usually given?", "Up to 4 weeks", ["1 day", "6 months", "Lifelong"], "Most stones pass within 4 weeks."),
    Q("When is emergent surgical intervention needed?", "Obstructing stone with UTI, or bilateral obstruction with AKI", ["Any stone over 3 mm seen on CT", "Any stone causing severe colic", "Any stone found incidentally on imaging"], "Infected obstruction is drained first, stone removed later."),
    Q("Infected obstructed stone: what comes first?", "Drain the kidney (stent or nephrostomy), then remove the stone later", ["Lithotripsy right away", "Ureteroscopy to remove the stone now", "Discharge on oral antibiotics"], "Decompression first; definitive stone treatment after infection clears."),
    Q("Do small asymptomatic stones need surgery?", "No", ["Yes, always", "Only in men", "Only if seen on KUB"], "Small asymptomatic stones can be watched."),
    Q("What is shock wave lithotripsy (SWL)?", "The least invasive option: external shock waves break the stone", ["A scope with a laser passed up the ureter", "A tube through the flank into the kidney", "Open surgery through the abdomen"], "SWL fragments stones from outside the body."),
    Q("When is SWL contraindicated?", "Pregnancy or coagulopathy", ["Any stone under 1 cm", "Patients over 40", "Patients on tamsulosin"], "And it works less well with obesity."),
    Q("Why is SWL less effective in obese patients?", "Distance from skin to stone weakens targeting", ["Fat dissolves the waves", "Obese patients form harder stones", "They can't lie still"], "Body habitus reduces effectiveness."),
    Q("What is ureteroscopy?", "A scope with laser and basket passed up the ureter", ["External shock waves", "A tube placed through the flank", "Open surgery"], "Stones are lasered and basketed; a stent may be left."),
    Q("When is a ureteral stent left after ureteroscopy?", "Solitary kidney, ureteral injury or edema", ["Every patient for life", "Only for uric acid stones", "Never"], "To keep urine draining."),
    Q("What is PCNL used for?", "Stones over 2 cm and staghorn calculi", ["All stones under 5 mm", "Only distal ureteral stones", "Only in pregnancy"], "Percutaneous access through the flank is first line for large stones."),
    Q("Treatment by size: stone under 1 cm?", "Tamsulosin, SWL or ureteroscopy", ["PCNL through the flank", "Open surgical removal", "Nephrectomy of that kidney"], "Small stones: MET or minimally invasive options."),
    Q("Treatment by size: 1-2 cm lower pole stone?", "Ureteroscopy or PCNL", ["Tamsulosin alone", "Observation", "Open surgery first"], "Lower pole stones clear poorly after SWL."),
    Q("Treatment by size: stone over 2 cm?", "PCNL", ["Tamsulosin", "SWL alone", "Observation"], "PCNL is first line; open surgery is rare."),
    Q("Who can be discharged home?", "Most stones <6 mm without infection or renal impairment", ["Any patient with fever and a stone", "Bilateral obstruction with rising creatinine", "Solitary kidney with an obstructing stone"], "With pain control, strainer and follow-up."),
    Q("What discharge instructions matter most?", "Strain urine, return for fever/vomiting/intractable pain, urology within 7 days", ["No follow-up needed if the pain improves at home", "Stop all fluids until the stone passes on its own", "Avoid any pain medicine so you notice the stone pass"], "Straining lets the stone be analyzed.")
  ]);

  Review.lo(K, 6, [
    Q("Which dietary habits raise stone risk?", "Nondairy animal protein, fructose/soda, high sodium, low fluid", ["High fluid, low sodium, normal calcium", "Vegetarian diet with plenty of water", "High dairy intake with low salt"], "These concentrate urine and raise calcium and uric acid excretion."),
    Q("Which foods should uric acid stone formers limit?", "Purines: beer, shellfish, red meat", ["Dairy and leafy greens", "Citrus fruits", "Whole grains"], "Purines raise uric acid."),
    Q("What is the stone-prevention diet?", "Water for 2 L urine/day, low sodium, normal calcium, less animal protein", ["Low calcium, high protein, normal salt", "Fluid restriction and low calcium", "High sodium and high protein"], "Normal calcium, not low."),
    Q("What urine volume goal prevents stones?", "About 2 liters per day", ["About 500 mL per day", "About 5 liters per day", "As little as possible"], "Enough fluid to make 2 L of urine."),
    Q("What is the work-up for recurrent stones?", "Stone analysis, 24-h urine, Ca, phos, BUN/Cr", ["Renal biopsy", "Cystoscopy only", "Nothing; recurrence is expected"], "Add PTH and vitamin D if Ca is abnormal; uric acid for urate stones."),
    Q("When do you check PTH and vitamin D in a stone former?", "When serum calcium is abnormal", ["In every first-time stone", "Never", "Only for uric acid stones"], "Hypercalcemia suggests hyperparathyroidism."),
    Q("Which drug prevents calcium stones with high urine calcium?", "Thiazide diuretic", ["Loop diuretic", "Allopurinol", "Calcium supplement"], "Thiazides lower urinary calcium; loops raise it."),
    Q("Which drug prevents calcium stones with LOW urine citrate?", "Potassium citrate", ["Thiazide", "Allopurinol", "Tamsulosin"], "Citrate inhibits stone formation."),
    Q("First-line prevention for uric acid stones?", "Potassium citrate to alkalinize urine", ["Thiazide to lower urine calcium", "Low-calcium diet", "Tamsulosin daily"], "Uric acid dissolves better in alkaline urine."),
    Q("First-line prevention for cystine stones?", "Potassium citrate", ["Allopurinol", "Thiazide", "Calcium restriction"], "Alkalinizing urine helps cystine stay dissolved."),
    Q("Which drug prevents calcium oxalate stones with high urine uric acid?", "Allopurinol", ["Thiazide", "Potassium citrate", "Tamsulosin"], "High urate seeds calcium oxalate; allopurinol lowers it."),
    Q("Why is a loop diuretic a bad choice for calcium stone prevention?", "Loops increase urine calcium", ["Loops cause hyperkalemia", "Loops acidify urine", "Loops are nephrotoxic"], "Thiazides do the opposite and are preferred.")
  ]);

  Review.lo(K, 7, [
    Q("When in pregnancy do stones usually present?", "2nd or 3rd trimester", ["First week", "First trimester only", "Only postpartum"], "With the usual flank pain and hematuria."),
    Q("First imaging for suspected stone in pregnancy?", "Ultrasound", ["Standard noncontrast CT", "KUB x-ray", "IV pyelogram"], "Avoids radiation."),
    Q("Why can ultrasound mislead in pregnancy?", "Physiologic hydronephrosis is common", ["Stones dissolve in pregnancy", "The uterus blocks all views", "It always shows a stone"], "Hydronephrosis alone doesn't prove a stone."),
    Q("If ultrasound is unclear in pregnancy, what next?", "Low-dose CT or MRI with urology and OB involved", ["Standard CT without discussion", "Discharge without imaging", "SWL to be safe"], "Shared decision with specialists."),
    Q("Which pain medicine is avoided in pregnancy?", "NSAIDs", ["Opioids", "Acetaminophen", "Local anesthetics"], "Opioids are used instead."),
    Q("Which stone treatment is contraindicated in pregnancy?", "Shock wave lithotripsy", ["Ureteral stent", "Ureteroscopy", "Opioid analgesia"], "No SWL in pregnancy."),
    Q("Can tamsulosin be used in pregnancy for a stone?", "Yes, alpha-blockers are acceptable", ["No, never", "Only in the first trimester", "Only with NSAIDs"], "Per the lecture, alpha-blockers are acceptable.")
  ]);
})();
