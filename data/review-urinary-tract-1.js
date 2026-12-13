/* Exam review · GU Infections / UTI (Raaf) · LOs 1-12. Treatment courses (days) are in LO 12; no mg doses. */
(function () {
  "use strict";
  var Q = Review.Q, U = "urinary-tract";

  Review.lo(U, 1, [
    Q("How do most UTIs start?", "Rectal/perineal flora ascend the urethra", ["Bacteria spread from the bloodstream", "Bacteria enter through the skin of the back", "Bacteria come down from the kidneys first"], "Gut bacteria colonize the perineum and climb the urethra into the bladder. Bloodstream (hematogenous) spread is the uncommon route."),
    Q("Why do young women get far more UTIs than young men?", "Short urethra close to the anus", ["Higher testosterone levels", "Larger bladder capacity", "Lower fluid intake"], "Bacteria have a short trip from the perineum into the bladder. Men have a longer urethra and antibacterial prostatic fluid (standard teaching)."),
    Q("Why does the male-female gap narrow with age?", "Men develop BPH and have more instrumentation", ["Women stop getting UTIs after 50", "Men's urethras shorten with age", "Estrogen rises in older women"], "Prostate enlargement causes incomplete emptying, and catheters and procedures introduce bacteria. Both raise UTI risk in older men."),
    Q("Behavioral risks for UTI?", "Frequent intercourse, a new partner, diaphragm and spermicide", ["Showering daily and drinking water", "Voiding after intercourse", "Wiping front to back"], "Intercourse pushes bacteria toward the urethra, and spermicide disrupts protective vaginal flora. The other habits are protective."),
    Q("Which patient factors raise UTI risk?", "DM, pregnancy, incomplete emptying, obstruction, incontinence", ["Young male sex with normal anatomy", "High fluid intake and frequent voiding", "Recent influenza vaccination"], "Anything that leaves urine sitting (neurogenic bladder, prolapse, BPH, stones) or changes host defense (diabetes, menopause, pregnancy) raises risk."),
    Q("Why do postmenopausal women get more UTIs?", "Low estrogen changes vaginal flora and tissue", ["They drink too much water", "Their urethra lengthens", "They stop voiding regularly"], "Loss of estrogen thins the urogenital tissue and reduces protective lactobacilli, so pathogens colonize more easily. That's why vaginal estrogen helps prevent recurrence."),
    Q("Which are recurrent UTI risks?", "Constipation/diarrhea, low fluids, baths, wiping back to front", ["Frequent voiding and showers", "Drinking 2 L of water daily", "Voiding after intercourse"], "Bowel problems and back-to-front wiping move gut bacteria forward, and low fluids reduce flushing. Diabetes, diverticula and new partners also appear on the list.")
  ]);

  Review.lo(U, 2, [
    Q("Most common cause of UTI?", "Escherichia coli", ["Staphylococcus saprophyticus", "Klebsiella pneumoniae", "Pseudomonas aeruginosa"], "E. coli causes about 75% of UTIs because it's the dominant gut organism with adhesins for urothelium. The others cause the rest."),
    Q("Most common UTI pathogen in pregnancy?", "Escherichia coli", ["Group B Streptococcus", "Proteus mirabilis", "Candida albicans"], "E. coli remains the leader in pregnancy too. Pregnancy changes the risk, not the main bug."),
    Q("Other UTI pathogens besides E. coli?", "Staphylococcus, Klebsiella, Proteus, Enterobacter, Pseudomonas", ["Streptococcus pneumoniae and Haemophilus", "Mycobacterium tuberculosis only", "Influenza and RSV viruses"], "These make up the remaining minority, more often in complicated, catheter or hospital infections.")
  ]);

  Review.lo(U, 3, [
    Q("Definition of asymptomatic bacteriuria?", "≥10^5 CFU/mL with no urinary symptoms", ["Any bacteria with dysuria", "≥10^2 CFU/mL with fever", "Pyuria without any bacteria"], "It's a culture finding without symptoms. With symptoms the same culture would be a UTI."),
    Q("Where is asymptomatic bacteriuria common?", "Elderly, nursing home residents, catheterized patients", ["Healthy young men with normal anatomy", "Children under 2 years of age", "Young athletes and marathon runners"], "Older and catheterized patients are often colonized. Treating them doesn't improve outcomes."),
    Q("Who should be screened and treated for asymptomatic bacteriuria?", "Pregnant women and patients before an invasive urologic procedure", ["All nursing home residents with positive cultures", "All patients with long-term indwelling catheters", "All diabetic women at every annual visit"], "In pregnancy bacteriuria often becomes pyelonephritis, and before urologic procedures it can cause sepsis. Everyone else is left alone."),
    Q("Catheterized patient, culture positive, no symptoms. Treat?", "No", ["Yes, always", "Yes, with IV antibiotics", "Yes, then replace the catheter weekly"], "Treating asymptomatic catheter bacteriuria brings no benefit and breeds resistance."),
    Q("Nursing home resident with a positive culture but no symptoms. Plan?", "Don't treat", ["Treat for 14 days", "Admit for IV antibiotics", "Start prophylaxis"], "Asymptomatic bacteriuria is common and harmless in the elderly; treatment causes C. difficile and resistance.")
  ]);

  Review.lo(U, 4, [
    Q("Uncomplicated UTI is?", "Symptomatic infection confined to the bladder, afebrile, no flank pain", ["Any UTI in a man", "Infection with fever and CVA tenderness", "Infection in a pregnant woman"], "Uncomplicated means simple cystitis in an otherwise normal host. Systemic signs make it complicated."),
    Q("Signs that a UTI has spread beyond the bladder?", "Fever, chills, rigors, flank pain/CVA tenderness, N/V", ["Dysuria and frequency only", "Suprapubic pressure only", "Cloudy urine only"], "Systemic symptoms and flank findings mean the kidney or beyond is involved: a complicated UTI."),
    Q("In men, what UTI symptom suggests complicated infection?", "Pelvic or perineal pain", ["Mild frequency", "Cloudy urine", "Urgency at night"], "Perineal or pelvic pain suggests prostate involvement, which is a complicated UTI."),
    Q("Host factors that make a UTI complicated?", "Pregnancy, abnormal tract, nursing home, immunosuppression, recent instrumentation", ["Young healthy woman with dysuria and no comorbidities", "Normal anatomy, normal kidney function, no recent procedures", "First UTI in a nonpregnant woman tolerating fluids"], "Neonates, resistant organisms and abnormal function also count. These patients need cultures and broader thinking."),
    Q("UTI spectrum from least to most acute?", "Bacteriuria → cystitis → pyelonephritis → urosepsis", ["Urosepsis → pyelo → cystitis → bacteriuria", "Cystitis → urosepsis → bacteriuria → pyelo", "Pyelo → bacteriuria → cystitis → urosepsis"], "Each step adds tissue invasion and systemic illness, and treatment intensity rises with it."),
    Q("Afebrile woman with dysuria and frequency, no flank pain. Classify?", "Uncomplicated cystitis", ["Pyelonephritis", "Urosepsis", "Complicated UTI"], "Confined to the bladder with no systemic signs."),
    Q("Man with dysuria, fever and perineal pain after a prostate biopsy. Classify?", "Complicated UTI", ["Uncomplicated cystitis", "Asymptomatic bacteriuria", "Simple urethritis"], "Fever, prostate involvement and recent instrumentation all make it complicated.")
  ]);

  Review.lo(U, 5, [
    Q("Upper vs lower urinary tract?", "Upper = kidneys/ureters; lower = bladder/urethra", ["Upper = bladder; lower = urethra only", "Upper = urethra; lower = kidneys", "Upper = prostate; lower = bladder"], "Pyelonephritis is upper tract; cystitis and urethritis are lower tract."),
    Q("Classic cystitis symptoms?", "Dysuria, frequency, urgency, suprapubic pain, ± hematuria", ["High fever, rigors and flank pain", "Vaginal discharge and itching", "Testicular swelling"], "Bladder inflammation causes irritative voiding. Fever is uncommon in cystitis."),
    Q("Is fever typical in cystitis?", "No; fever suggests upper tract infection", ["Yes, always high fever", "Yes, in most patients", "Only in children"], "Simple bladder infection rarely causes fever. Fever points toward pyelonephritis."),
    Q("Dysuria with vaginal discharge suggests?", "Vaginitis, cervicitis or PID rather than UTI", ["Classic uncomplicated bacterial cystitis", "Early pyelonephritis of the right kidney", "An obstructing stone in the distal ureter"], "Discharge lowers the chance of UTI. A pelvic exam and STI testing fit better."),
    Q("Single symptom that best predicts a positive culture?", "Dysuria", ["Back pain", "Cloudy urine", "Foul odor"], "Dysuria is the strongest predictor among the symptoms, especially without discharge."),
    Q("Pyelonephritis symptoms?", "Flank pain, fever, chills, N/V, plus cystitis symptoms", ["Dysuria alone without any systemic signs", "Suprapubic pressure alone, afebrile", "Urgency and frequency alone, afebrile"], "Kidney infection adds systemic symptoms to the bladder symptoms."),
    Q("Pyelonephritis exam findings?", "CVA tenderness, fever, tachycardia", ["Suprapubic tenderness only", "Normal vitals and no tenderness", "Testicular tenderness"], "Kidney inflammation causes costovertebral angle tenderness."),
    Q("Why do a pelvic exam in a woman with suspected pyelonephritis?", "To exclude PID", ["To check for prostate disease", "To measure bladder volume", "To check reflexes"], "PID can cause fever and abdominal pain that mimics pyelonephritis."),
    Q("Dysuria in a young man most likely means?", "Urethritis (STI)", ["Postmenopausal syndrome", "BPH", "Interstitial cystitis"], "In young men, dysuria is usually urethritis; in older men, think prostatitis or BPH."),
    Q("Dysuria in an older woman, consider?", "Genitourinary syndrome of menopause", ["Testicular torsion", "Urethritis from gonorrhea only", "Pyloric stenosis"], "Atrophic changes cause dysuria and irritation in older women.")
  ]);

  Review.lo(U, 6, [
    Q("Best urine sample for UTI testing?", "Clean-catch midstream", ["First drops of a void", "Urine from a bag on the floor", "Urine left out overnight"], "Midstream after cleaning reduces contamination from skin and vaginal flora."),
    Q("How fast must urine reach the lab?", "Within 2 hours, or refrigerate", ["Within 24 hours at room temp", "Within a week", "Timing doesn't matter"], "Bacteria multiply at room temperature and inflate colony counts."),
    Q("What do few epithelial cells in a sample mean?", "Good collection (little contamination)", ["Severe bladder infection", "Chronic kidney disease", "Bladder cancer cells"], "Squamous cells come from skin and vagina; few means a clean sample."),
    Q("When should urine be sent before antibiotics?", "Always collect culture before antibiotics", ["Only after 3 days of therapy", "Never", "Only in men"], "Antibiotics sterilize the urine and make a culture useless."),
    Q("When is a catheterized specimen used?", "Can't void, too ill, immobile, very obese, or a small child", ["Every healthy adult woman with dysuria", "Whenever it is quicker than a clean catch", "Only after antibiotics have been started"], "Catheterization adds infection risk, so use it only when a clean catch isn't possible."),
    Q("Leukocyte esterase indicates?", "Pyuria (white cells)", ["Nitrite-producing bacteria", "Glucose in urine", "Blood in urine"], "LE is an enzyme from white cells."),
    Q("Nitrite on dipstick indicates?", "Bacteria that convert nitrate to nitrite", ["White blood cells in the urine", "Red blood cells in the urine", "Protein leaking from the glomerulus"], "Gram-negative rods like E. coli reduce nitrate to nitrite."),
    Q("LE and nitrite both positive?", "Highly predictive of UTI", ["Rules out UTI", "Means kidney stone", "Means contamination only"], "Together they strongly suggest infection."),
    Q("Microscopic WBCs suggesting infection?", ">5 WBC/hpf", [">50 WBC/hpf only", "Any epithelial cells", "0 WBC/hpf"], "Pyuria above 5 per high-power field supports UTI."),
    Q("No pyuria on microscopy suggests?", "Another diagnosis", ["Definite UTI", "Pyelonephritis", "Urosepsis"], "UTI almost always causes pyuria; its absence points elsewhere."),
    Q("Culture threshold for UTI?", "≥10^5 CFU/mL plus symptoms", ["≥10^2 CFU/mL without symptoms", "Any growth at all", "≥10^8 CFU/mL only"], "Colony count plus symptoms makes the diagnosis.")
  ]);

  Review.lo(U, 7, [
    Q("Dipstick advantages?", "Quick, in-office, uses a fresh sample", ["Gives organism sensitivities", "Perfectly specific for blood", "Unaffected by any drug"], "Results in minutes guide empiric treatment."),
    Q("Dipstick blood is?", "Nonspecific", ["Diagnostic of cancer", "Diagnostic of stones", "Always from infection"], "Blood on dipstick has many causes and needs microscopy."),
    Q("Which drug makes the dipstick unreliable?", "Phenazopyridine (Pyridium)", ["Oxybutynin (Ditropan)", "Tamsulosin (Flomax)", "Bethanechol (Urecholine)"], "Its orange dye interferes with color reactions, so collect urine first."),
    Q("Nitrite test characteristics?", "High specificity, low sensitivity", ["High sensitivity, low specificity", "Perfect sensitivity", "No diagnostic value"], "Positive is meaningful; negative doesn't rule out UTI."),
    Q("Why can nitrite be negative in a true UTI?", "Some organisms don't make nitrite, or urine didn't sit long", ["Nitrite is always positive in true infection", "Antibiotics raise nitrite in the urine", "Only viral UTIs are nitrite-negative"], "Enterococcus and Staph don't reduce nitrate, and frequent voiding gives too little time."),
    Q("Microscopic UA drawback?", "Usually sent out; contamination causes false-positive bacteria", ["Can't detect white cells at all in the sample", "Gives organism sensitivities in a few minutes", "Takes five days and needs a catheter sample"], "Vaginal or fecal contamination adds bacteria."),
    Q("Culture advantage and drawback?", "Gives organism and sensitivities but takes time", ["Instant results but no organism", "Free and immediate", "Detects only viruses"], "Culture guides therapy but isn't needed for typical cystitis.")
  ]);

  Review.lo(U, 8, [
    Q("Can one history item rule UTI in or out?", "No; history plus dipstick plus UA is far more accurate", ["Yes, dysuria alone confirms it", "Yes, fever alone confirms it", "Yes, odor alone confirms it"], "Combining findings raises diagnostic accuracy."),
    Q("History that makes UTI more likely?", "Several irritative symptoms, fever or back pain, no vaginal discharge", ["Vaginal discharge, itching and odor with dysuria", "No urinary symptoms but a positive culture", "Only cloudy or foul-smelling urine"], "Multiple urinary symptoms without discharge strongly suggest UTI."),
    Q("Woman with dysuria, frequency, no discharge, LE+ and nitrite+. Diagnosis?", "UTI (cystitis)", ["Vaginitis", "PID", "Stone"], "History and dipstick together make the diagnosis.")
  ]);

  Review.lo(U, 9, [
    Q("Nitrite-positive organisms?", "E. coli, Klebsiella, Enterobacter", ["Enterococcus, Staph, Pseudomonas", "Candida and viruses", "Streptococcus only"], "Gram-negative enteric rods convert nitrate to nitrite."),
    Q("Nitrite-negative organisms?", "Acinetobacter, Enterococcus, Pseudomonas, Staphylococcus", ["E. coli, Klebsiella and Enterobacter", "Proteus, Klebsiella and E. coli", "Enterobacter, Citrobacter and E. coli"], "These lack nitrate reductase, so a UTI with them can be nitrite-negative."),
    Q("UTI with negative nitrite and positive LE. Possible organism?", "Enterococcus", ["E. coli", "Klebsiella", "Enterobacter"], "Enterococcus is nitrite-negative.")
  ]);

  Review.lo(U, 10, [
    Q("Typical uncomplicated cystitis with positive UA. Culture?", "Not needed; treat empirically", ["Always culture", "Culture and wait to treat", "Blood cultures"], "Empiric therapy works for typical cystitis."),
    Q("Indications for urine culture?", "Complicated UTI, pregnancy, men, recurrent UTI, sepsis", ["Every UTI in healthy young women", "Never; empiric treatment always works", "Only children under 2 years of age"], "These need organism and sensitivity data."),
    Q("Should all UTIs in men be cultured?", "Yes", ["No", "Only if febrile", "Only if over 70"], "Male UTIs are considered complicated."),
    Q("MDR organism risk factors?", "Hospital stay, prior MDR isolate, recent FQ/TMP-SMX/broad beta-lactam", ["Young age, first UTI, and no allergies", "Good hygiene and high daily fluid intake", "Female sex and a recent new partner"], "Recent antibiotic use within 3 months raises resistance risk.")
  ]);

  Review.lo(U, 11, [
    Q("Imaging for healthy patient with cystitis or routine pyelo?", "None", ["CT in all", "Ultrasound in all", "MRI in all"], "Imaging doesn't change management."),
    Q("Indications to image at presentation?", "Sepsis, suspected stone/obstruction, GFR ≤40, DM, pregnancy, febrile male", ["A first uncomplicated UTI in a healthy young woman", "Mild dysuria that improves within a day", "Cloudy urine without fever or flank pain"], "Imaging looks for obstruction or abscess."),
    Q("Not improving after 72 hours of appropriate antibiotics. Next?", "Image", ["Repeat the same drug for 2 weeks", "Stop antibiotics", "Discharge"], "Persistent fever suggests abscess or obstruction."),
    Q("Imaging for obstruction or retention?", "Renal/bladder ultrasound", ["Contrast CT", "Non-contrast CT", "MRI"], "Ultrasound shows hydronephrosis."),
    Q("Imaging for abscess or emphysematous pyelo?", "Contrast CT", ["Ultrasound", "Plain film", "Non-contrast CT"], "Contrast shows parenchymal involvement and gas."),
    Q("Imaging for stones?", "Non-contrast CT", ["Contrast CT", "Ultrasound only", "MRI"], "Contrast hides stones.")
  ]);

  Review.lo(U, 12, [
    Q("First-line drugs for uncomplicated cystitis?", "Nitrofurantoin, TMP-SMX or fosfomycin", ["Ciprofloxacin or levofloxacin", "Amoxicillin alone", "Vancomycin"], "These spare fluoroquinolones."),
    Q("Nitrofurantoin (Macrobid) course for women vs men?", "5 days women; 7 days men", ["1 day both", "14 days both", "3 days women; 3 days men"], "Men get longer courses."),
    Q("TMP-SMX (Bactrim DS) course for women vs men?", "3 days women; 7 days men", ["7 days women; 3 days men", "14 days both", "1 day both"], "Shorter course works in women."),
    Q("Fosfomycin course?", "Single dose", ["5 days", "7 days", "14 days"], "One sachet."),
    Q("Second-line cystitis drugs?", "Beta-lactams: amoxicillin-clavulanate (Augmentin), cephalexin (Keflex)", ["Fluoroquinolones: ciprofloxacin (Cipro), levofloxacin (Levaquin)", "Glycopeptides: IV vancomycin (Vancocin) for 7 days", "Nitroimidazoles: metronidazole (Flagyl) for 7 days"], "Less effective but useful."),
    Q("When are fluoroquinolones used for cystitis?", "Third line (second with severe beta-lactam allergy)", ["First line for every uncomplicated cystitis", "Never; they don't treat bladder infection", "Only in pregnancy, as the safest choice"], "Preserve them for complicated infections."),
    Q("Outpatient pyelonephritis/complicated UTI drug?", "Ciprofloxacin or levofloxacin 5-7 days (14 if severe)", ["Nitrofurantoin for 5 days (7 if severe)", "Fosfomycin as a single dose, repeated once", "Amoxicillin for 3 days (5 if severe)"], "Fluoroquinolones reach kidney tissue."),
    Q("Why avoid nitrofurantoin in pyelonephritis?", "It doesn't reach adequate kidney tissue levels", ["It's too strong", "It causes kidney stones", "It's IV only"], "It concentrates in the bladder only."),
    Q("Who can be treated for pyelo as an outpatient?", "Healthy and tolerating oral intake", ["Pregnant women", "Patients vomiting", "Septic patients"], "Most respond within 48 hours; close follow-up."),
    Q("Asymptomatic bacteriuria treatment?", "None, except pregnancy or before urologic procedures", ["Always treat, to prevent pyelonephritis", "Treat all elderly and nursing home patients", "Treat all patients with indwelling catheters"], "No benefit otherwise."),
    Q("Rules of thumb for UTI antibiotics?", "Culture first, de-escalate, check kidney function, review prior cultures", ["Skip cultures; start the broadest drug available", "Use the same drug as last time without checking", "Ignore kidney function when choosing a dose"], "Good stewardship.")
  ]);
})();
