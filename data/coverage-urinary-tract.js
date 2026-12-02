/* Coverage map: GU Infections / Urinary Tract (Raaf, UTI & Pyelonephritis deck). Objectives verbatim; sub-objectives =
   exam-testable points. Antibiotic durations are part of "recommended treatment" (LO 12) and prevention dosing
   schedules are in LO 17; no mg doses. Only append sub-objectives (ids are progress keys). */
(function () {
  "use strict";
  var O = QuestionsHub.O, U = QuestionsHub.U;
  QuestionsHub.lecture({
    id: "urinary-tract", title: "GU Infections (Urinary Tract)", short: "UTI", by: "Raaf",
    decks: { "": "urinary-tract" },
    objectives: [
      O(1, "Recall risk factors known to increase the likelihood of developing a UTI.", [
        U(1, "Most UTIs come from rectal/perineal flora ascending the urethra", "4"),
        U(2, "Women far more than men when young (short urethra); the gap narrows with age (BPH, instrumentation)", "5"),
        U(3, "Behavioral risks: frequent intercourse or a new partner, diaphragm and spermicide", "5"),
        U(4, "Patient risks: female sex, DM, postmenopausal changes, impaired emptying (neurogenic bladder, prolapse, BPH), incontinence, obstruction (stone, prostate), pregnancy", "6"),
        U(5, "Recurrent UTI risks: chronic diarrhea/constipation, frequent sex, new partners, low fluids, DM, diverticula, baths, wiping back to front", "63")
      ]),
      O(2, "Name the most common pathogen that has been found to cause UTIs.", [
        U(1, "E. coli is the most common cause (about 75%), including in pregnancy", "7, 78"),
        U(2, "Other pathogens: Staphylococcus, Klebsiella, Proteus, Enterobacter, Pseudomonas", "7")
      ]),
      O(3, "Recognize the definition of asymptomatic bacteriuria, and the populations who require screening and treatment for it.", [
        U(1, "Asymptomatic bacteriuria: ≥10^5 CFU/mL with no symptoms; common in elderly, nursing home residents and catheterized patients", "8"),
        U(2, "Screen and treat only pregnant women and patients about to have an invasive urologic procedure", "3, 9"),
        U(3, "Don't screen or treat catheterized patients without symptoms (no outcome benefit)", "73")
      ]),
      O(4, "Describe the differences between uncomplicated and complicated adult UTI.", [
        U(1, "Uncomplicated: symptomatic infection confined to the bladder, afebrile, no flank pain/CVA tenderness", "11, 23"),
        U(2, "Complicated: extends beyond the bladder: fever, chills, rigors, marked fatigue, flank pain/CVA tenderness, N/V, pelvic or perineal pain in men", "15-16, 23"),
        U(3, "Risk factors for complicated UTI: neonate, pregnancy, abnormal tract or function, nursing home, resistant organisms, immunosuppression, recent instrumentation", "17"),
        U(4, "The UTI spectrum: asymptomatic bacteriuria → cystitis → complicated UTI/pyelonephritis → urosepsis, with rising acuity", "3, 71"),
        U(5, "Classifying cases as simple vs complicated (e.g. diabetic without fever, prostate spread, catheterized man after a procedure)", "24-25")
      ]),
      O(5, "Describe the different signs and symptoms associated with upper tract and lower tract adult UTIs.", [
        U(1, "Upper tract = kidneys and ureters (pyelonephritis); lower = bladder and urethra (cystitis, urethritis)", "2"),
        U(2, "Cystitis: dysuria, frequency, urgency, hesitancy, suprapubic pain, ± gross hematuria; fever uncommon", "12"),
        U(3, "Vaginal discharge or irritation points to vaginitis, cervicitis or PID instead; dysuria best predicts a positive culture", "12-13"),
        U(4, "Pyelonephritis: flank pain, fever, chills, rigors, tachycardia, N/V plus cystitis symptoms; ascending (most) or hematogenous", "18"),
        U(5, "Pyelonephritis exam: CVA tenderness, fever, tachycardia; pelvic exam in women to exclude PID", "19"),
        U(6, "Dysuria differential: vaginitis, STI, interstitial cystitis (young women); GU syndrome of menopause (older women); urethritis (young men), prostatitis/BPH (older men)", "47")
      ]),
      O(6, "Review the combination diagnostic tests (urine dipstick, microscopic urinalysis, urine culture) used to evaluate and diagnose a patient with a UTI.", [
        U(1, "Clean-catch midstream specimen to the lab within 2 hours or refrigerate; few epithelial cells means good collection; culture before antibiotics", "28, 60"),
        U(2, "Catheterized specimen when the patient can't void, is too ill or immobile, very obese, or a small child; avoid unnecessary catheterization (infection)", "29"),
        U(3, "Dipstick: leukocyte esterase (pyuria) and nitrite (bacteria); both together highly predictive", "30"),
        U(4, "Normal vs UTI dipstick values (cloudy, LE+, nitrite+, blood ±)", "33-34"),
        U(5, "Microscopic UA: >5 WBC/hpf suggests infection, no pyuria suggests another diagnosis; any bacteria correlates with culture", "35-36"),
        U(6, "Culture diagnosis: ≥10^5 CFU/mL plus symptoms", "38")
      ]),
      O(7, "Consider the pros and cons of each of these diagnostic tests used for UTI.", [
        U(1, "Dipstick: quick, in-office, fresh sample; hematuria nonspecific; phenazopyridine makes it unreliable", "28, 30, 53"),
        U(2, "Nitrite: high specificity, low sensitivity (negative doesn't rule out)", "31"),
        U(3, "Microscopic UA: sent out; false positive bacteria from vaginal or fecal contamination", "36"),
        U(4, "Culture: gives organism and sensitivities but takes time; not needed for typical cystitis", "39")
      ]),
      O(8, "Recognize how patient history and a combination of diagnostic tests are utilized to make a clinical diagnosis of the various types of UTIs.", [
        U(1, "No single history item rules UTI in or out; history plus dipstick plus UA is far more accurate", "37"),
        U(2, "More likely UTI with several irritative symptoms, fever or back pain, and no vaginal discharge", "13")
      ]),
      O(9, "Recall which pathogens cause a nitrite reaction in the urine.", [
        U(1, "Nitrite-positive organisms (convert nitrate to nitrite): E. coli, Klebsiella, Enterobacter", "31"),
        U(2, "Nitrite-negative organisms: Acinetobacter, Enterococcus, Pseudomonas, Staphylococcus", "32")
      ]),
      O(10, "Recognize the indications for ordering a urine culture and sensitivity.", [
        U(1, "No culture needed for typical uncomplicated cystitis with a positive UA (empiric therapy works)", "39"),
        U(2, "Culture for complicated UTI, all pregnant women, adult men, relapse or reinfection (recurrent UTI), sepsis", "40"),
        U(3, "Suspect multidrug resistance with a hospital stay, MDR isolate or fluoroquinolone/TMP-SMX/broad beta-lactam use in the last 3 months", "42")
      ]),
      O(11, "List indications and use of imaging modalities in the diagnosis of urinary tract infection.", [
        U(1, "No imaging for otherwise healthy patients with cystitis or routine pyelonephritis", "20, 43"),
        U(2, "Image at presentation for sepsis, suspected stone or obstruction, GFR ≤40, complicating host factors (DM, pregnancy, immunocompromise, febrile male)", "43"),
        U(3, "Image anyone not improving after 72 h of appropriate antibiotics (persistent fever or leukocytosis)", "44, 56"),
        U(4, "Renal/bladder ultrasound for obstruction, retention, hydronephrosis; contrast CT for abscess, gas, parenchymal involvement; non-contrast CT for stones", "45-46")
      ]),
      O(12, "Recall the recommended treatment and disposition of cystitis, asymptomatic bacteriuria, complicated UTI, and pyelonephritis.", [
        U(1, "Uncomplicated cystitis first line: nitrofurantoin (Macrobid) 5 days women/7 days men; TMP-SMX (Bactrim DS) 3 days women/7 days men; fosfomycin single dose", "50"),
        U(2, "Second line beta-lactams: amoxicillin-clavulanate (Augmentin), cefadroxil, cephalexin (Keflex), 3-7 days", "51"),
        U(3, "Third line (or second with severe beta-lactam allergy): ciprofloxacin or levofloxacin for 3 days", "52"),
        U(4, "Complicated UTI/pyelonephritis outpatient: ciprofloxacin or levofloxacin 5-7 days (14 if severe), culture all", "55, 61"),
        U(5, "Outpatient pyelonephritis is fine if healthy and tolerating oral intake; most respond within 48 h; close follow-up", "20, 56"),
        U(6, "Asymptomatic bacteriuria: no treatment except in pregnancy or before urologic procedures", "3, 9, 71"),
        U(7, "Rules of thumb: culture before antibiotics, de-escalate to the culture result, check kidney function, review prior cultures, obese patients may need higher doses", "60-61")
      ]),
      O(13, "Recognize the clinical features and treatment of urosepsis.", [
        U(1, "Urosepsis SIRS features: temp >100.4 or <96.8 °F, HR >90, RR >20, leukocytosis", "22"),
        U(2, "Severe urosepsis: hypotension, organ dysfunction, lactic acidosis, oliguria, altered mental status", "22"),
        U(3, "Treatment: admit, blood and urine cultures, empiric IV broad gram-negative coverage (3rd-gen cephalosporin, fluoroquinolone, aminoglycoside), fluids, analgesics, antiemetics", "57-58")
      ]),
      O(14, "Recall the indications for hospitalization of patients diagnosed with cystitis, complicated UTI, pyelonephritis, and urosepsis.", [
        U(1, "Admit for intractable vomiting, urosepsis or sepsis, a concurrent kidney stone, failed outpatient therapy, pyelonephritis in pregnancy", "57"),
        U(2, "Return precautions for outpatients: more pain, fever, vomiting, symptoms after 72 h", "56"),
        U(3, "Poor-prognosis factors: advanced age, stones/obstruction, recent instrumentation, DM, chronic nephropathy, sickle cell, cancer, immunocompromise", "59")
      ]),
      O(15, "Recall the generic names, indications, contraindications and any special consideration of the various antibiotics used to treat patients with UTIs.", [
        U(1, "Nitrofurantoin: avoid with possible early pyelonephritis, CrCl <60, chronic lung disease", "50, 60-61"),
        U(2, "TMP-SMX: avoid with hyperkalemia, local resistance >20%, use in the last 3 months; AKI and hyperkalemia risk in the elderly", "50, 82"),
        U(3, "Fosfomycin: single-dose powder, costly; avoid with early pyelonephritis; reserve for MDR risk; pivmecillinam is a newer option", "50"),
        U(4, "Amoxicillin-clavulanate: less effective, for first-line allergy; usable with lower kidney function", "51"),
        U(5, "Fluoroquinolones: effective but rising resistance; tendon rupture, peripheral neuropathy, QT prolongation; avoid in pregnancy", "52, 79"),
        U(6, "Pregnancy: avoid fluoroquinolones and tetracyclines; prefer cephalexin, nitrofurantoin, amoxicillin; TMP-SMX only if no other option and not in the 1st trimester", "79")
      ]),
      O(16, "Review the adjunctive treatments available to patients diagnosed with UTI.", [
        U(1, "More fluids and frequent voiding", "53"),
        U(2, "Phenazopyridine (Pyridium) as a bladder analgesic", "53"),
        U(3, "Systemic analgesics, antiemetics and IV fluids for inpatients", "58")
      ]),
      O(17, "Recall the names, indications, and dosing schedules of medicines used for prevention of UTI.", [
        U(1, "Recurrent UTI = ≥2 in 6 months or ≥3 in a year; prevent when it disrupts life", "65"),
        U(2, "Behavioral prevention: wipe front to back, void after sex, no bubble baths for children, 1.5 L water a day; cranberry/probiotics/vitamin C mixed evidence", "64"),
        U(3, "Antibiotic prophylaxis: low-dose nitrofurantoin, TMP-SMX or cephalexin, continuous or postcoital (if episodes follow sex); works but risks side effects and resistance", "65-66"),
        U(4, "Methenamine hippurate: urinary antiseptic converted to formaldehyde in urine; no resistance; reassess at 3-6 months", "67"),
        U(5, "Postmenopausal: topical vaginal estrogen for atrophic vaginitis reduces recurrent UTI", "68")
      ]),
      O(18, "Recall the generic name, indication, adverse effects, contraindications, and special considerations for the adjunctive analgesic agents prescribed to treat dysuria.", [
        U(1, "Phenazopyridine (Pyridium): local urinary tract anesthetic for dysuria, short (2-day) course", "53"),
        U(2, "Turns urine and tears orange (not blood); stains contacts", "53-54"),
        U(3, "Rare serious reactions: acute renal failure, hemolytic anemia, methemoglobinemia", "53"),
        U(4, "It interferes with dipstick results, so collect urine before starting it", "53")
      ]),
      O(19, "Review the complications associated with pyelonephritis.", [
        U(1, "Missed pyelonephritis can progress to urosepsis (missed cystitis rarely harms)", "21"),
        U(2, "Acute bacterial nephritis, renal abscess, emphysematous pyelonephritis", "21"),
        U(3, "Pyelonephritis in pregnancy: low birth weight, preterm birth, preeclampsia", "77")
      ]),
      O(20, "Review how to diagnose and treat UTIs in populations with special health care needs, including patients with a chronic catheter and pregnant patients.", [
        U(1, "Catheter UTI prevention: avoid unnecessary catheters, sterile placement, early removal; coated catheters and prophylactic antibiotics don't help", "74"),
        U(2, "Symptomatic catheter-associated UTI criteria: fever, rigors, AMS, unexplained malaise, flank pain, hematuria, pelvic discomfort, or urinary symptoms after removal", "75"),
        U(3, "Pregnancy raises risk: progesterone dilates ureters, uterus compresses bladder, glycosuria", "76"),
        U(4, "Untreated bacteriuria in pregnancy often becomes symptomatic UTI and pyelonephritis; screen all pregnant women once early with culture and treat", "77-78"),
        U(5, "Pyelonephritis in pregnancy: admit, IV 3rd-gen cephalosporin until afebrile 48 h, then oral; test-of-cure culture 1-2 weeks after", "80"),
        U(6, "Geriatric UTI: atypical (confusion, decline), fever uncommon, dipstick less reliable; C. difficile, AKI and hyperkalemia risks", "81-82"),
        U(7, "Children: UTI is the main bacterial infection in febrile young children; nonspecific symptoms; catheter or suprapubic sample, never a bag", "83-84"),
        U(8, "Children ≤5: renal/bladder ultrasound after the first febrile UTI, treat bowel/bladder dysfunction, refer abnormalities; VUR is common", "85-86"),
        U(9, "Urology referral: obstruction, high post-void residual, painful bladder syndrome, recurrent UTI with neurologic disease; send cultures, antibiotic history, imaging", "69-70")
      ]),
      O(21, "Consider the differential diagnoses of hematuria and recall the clinical features of the most common clinical presentations of hematuria.", [
        U(1, "Gross vs microscopic hematuria (≥3 RBC/hpf on centrifuged sediment, confirm with a repeat UA)", "88"),
        U(2, "UTI is the most common cause; stones give sudden flank pain with hematuria; malignancy is the biggest concern", "89"),
        U(3, "Major causes: cancer, infection, stones, BPH, renal parenchymal disease, trauma, benign idiopathic", "90"),
        U(4, "History clues: colicky flank pain → stone; dysuria ± fever → culture; recent URI + low GFR, proteinuria or cellular casts → GN; B symptoms → malignancy", "92"),
        U(5, "Transient causes (menses, exercise, sex, instrumentation): repeat microscopic UA in 2-6 weeks", "93"),
        U(6, "Exam clues: HTN + edema → nephrotic; fever → infection; palpable kidney, bladder or AAA; petechiae/rash → coagulopathy or vasculitis", "94"),
        U(7, "Differential by age: stones >20, BPH men >40, cancer F >60 / M >40, GN in childhood, anticoagulants, exercise, beets/rhubarb/food dyes (not true bleeding)", "98")
      ]),
      O(22, "Recall the risk factors of hematuria in bladder cancer.", [
        U(1, "Urothelial cancer risks: smoking, age (≥60 F, ≥40 M), male sex, family history, pelvic radiation, chemical/dye exposure", "91"),
        U(2, "Painless hematuria after 50 raises the risk of renal, prostate and bladder cancer", "91, 100")
      ]),
      O(23, "Describe the process of work-up for hematuria and the proper treatment and follow-up indicated.", [
        U(1, "Confirm a positive dipstick with microscopic UA (gold standard); BMP, CBC, PT/PTT if anticoagulated", "95"),
        U(2, "Risk-based workup: low risk → repeat UA in 6 months; intermediate → renal/bladder ultrasound + cystoscopy; high → CT urography + cystoscopy", "96-97"),
        U(3, "Treat the cause; after a UTI, repeat UA to confirm the hematuria cleared", "99"),
        U(4, "Any gross hematuria in an adult needs prompt urology evaluation", "99"),
        U(5, "Rules: always confirm with microscopic UA, culture if UTI signs, keep cancer on the list for painless hematuria in older smokers", "100")
      ])
    ]
  });
})();
