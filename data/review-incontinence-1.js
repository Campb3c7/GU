/* Exam review · Urology Disorders part 1 (Palmer): Incontinence (10 LOs) and Neurogenic Bladder (1 LO). No doses or statistics; PVR cutoffs tested. */
(function () {
  "use strict";
  var Q = Review.Q, S = Review.S, P = Review.P, I = "incontinence", N = "neurogenic-bladder";

  Review.lo(I, 1, [
    Q("Female risk factors for incontinence?", "Vaginal delivery, obesity, age, family history", ["Cesarean birth, low BMI, young age", "Regular exercise and high-fiber diet", "Nulliparity and normal weight"], "Vaginal birth stretches the pelvic floor and obesity raises abdominal pressure on the bladder. Family history matters most for urgency incontinence."),
    Q("Male risk factors for incontinence?", "Prostatectomy, pelvic radiation, BPH, sleep apnea, age", ["Vasectomy and circumcision", "Young age and normal prostate", "Testicular cancer only"], "Prostatectomy and radiation damage the sphincter, BPH causes overflow and urgency, and sleep apnea increases nighttime urine. Vasectomy doesn't affect continence."),
    Q("Two things needed for continence?", "Bladder storage and urethral closure", ["High fluid intake and diuretics", "Strong detrusor contraction at all times", "An open bladder neck"], "The bladder must hold urine at low pressure and the urethra must stay closed. Failure of either causes leakage."),
    Q("Four types of incontinence?", "Stress, urgency, overflow, mixed", ["Acute, chronic, functional, total", "Nocturnal, diurnal, overflow, reflex", "Stress, reflex, total, transient"], "These four are the lecture's framework, and each has a different mechanism and treatment."),
    Q("Stress incontinence is?", "Leakage with abdominal pressure (cough, sneeze, lift)", ["A sudden urge followed by leakage", "Constant dribbling from a full bladder", "Leakage only during sleep"], "Pressure on the bladder overcomes a weak outlet. Urgency is a sudden need to void, and dribbling suggests overflow."),
    Q("Two causes of stress incontinence in women?", "Urethral hypermobility and intrinsic sphincter deficiency", ["Detrusor overactivity and UTI", "BPH and urethral stricture", "Diabetic neuropathy and opioids"], "Weak support lets the urethra drop with strain, or the sphincter itself is weak. Detrusor overactivity causes urgency instead."),
    Q("Most common cause of stress incontinence in men?", "Radical prostatectomy", ["BPH alone", "Vasectomy", "Testicular torsion"], "Surgery can injure the external sphincter. BPH more often causes overflow or urgency."),
    Q("Urgency incontinence is caused by?", "Detrusor overactivity", ["Weak urethral sphincter", "Bladder outlet obstruction", "Detrusor underactivity"], "The bladder contracts involuntarily, causing a sudden urge and leak. It becomes more common with age."),
    Q("Before diagnosing urgency incontinence, rule out?", "UTI", ["Testicular cancer", "Kidney stones", "Hypothyroidism"], "Infection irritates the bladder and causes urgency that resolves with treatment."),
    Q("Overactive bladder is?", "Urgency, with or without incontinence", ["Leakage with coughing only", "Constant dribbling from retention", "Leakage only at night"], "OAB is defined by urgency; leaking isn't required (\"OAB dry\" vs \"OAB wet\").")
  ]);

  Review.lo(I, 2, [
    Q("Woman with typical stress symptoms. Pelvic exam required before treating?", "No; typical symptoms can be treated first", ["Yes, always before any treatment", "Yes, with urodynamics too", "Only if she is under 30"], "Classic symptoms can be managed with first-line therapy. Pelvic exam is saved for atypical or failed cases."),
    Q("When is a pelvic exam indicated in incontinence?", "Atypical symptoms, uncertain diagnosis, or failed treatment", ["Every visit for every patient", "Only for men", "Never in incontinence"], "The exam looks for prolapse and other causes when the picture doesn't fit or treatment hasn't worked."),
    Q("What is the pelvic exam looking for?", "Prolapse", ["Testicular masses", "Kidney stones", "Inguinal hernia"], "Pelvic organ prolapse can cause stress leaks or obstruction."),
    Q("Sudden-onset incontinence with leg weakness. Exam?", "Detailed neurologic exam", ["Pelvic exam only", "No exam needed", "Skin exam only"], "Sudden onset or neuro symptoms suggest spinal cord or brain disease.")
  ]);

  Review.lo(I, 3, [
    Q("How does pseudoephedrine cause retention?", "Alpha agonism tightens the bladder outlet", ["It relaxes the outlet", "It raises urine volume", "It strengthens detrusor contraction"], "Alpha receptors at the bladder neck and prostate contract the outlet. Men with BPH are at highest risk."),
    Q("Anticholinergic drugs that cause retention?", "Antihistamines, TCAs, antipsychotics", ["Diuretics and caffeine", "Alpha-blockers and PDE-5s", "Statins and ACE inhibitors"], "Blocking muscarinic receptors weakens the detrusor, so the bladder can't empty."),
    Q("Other drug classes that cause retention?", "Opioids and benzodiazepines", ["Loop diuretics", "Thiazides", "Caffeine"], "They blunt bladder sensation and detrusor contraction."),
    Q("Why do diuretics and caffeine worsen incontinence?", "They increase volume and urgency", ["They cause retention", "They tighten the sphincter", "They block M3 receptors"], "More urine faster plus bladder irritation overwhelm storage."),
    Q("Which drug can cause stress leaks in women?", "Alpha-blockers", ["Alpha agonists", "Anticholinergics", "Opioids"], "Relaxing the bladder neck weakens the outlet."),
    Q("First step in managing drug-related incontinence?", "Review and adjust offending drugs", ["Add oxybutynin immediately", "Refer for surgery", "Place a Foley"], "Removing the cause often fixes the problem without adding drugs.")
  ]);

  Review.lo(I, 4, [
    Q("Male incontinence referral reasons?", "Abnormal PSA or DRE, pelvic pain, hematuria", ["Mild urgency only", "Nocturia once", "Caffeine-related frequency"], "These raise concern for cancer or other urologic disease."),
    Q("Female incontinence referral reasons?", "Recurrent UTIs, prolapse past hymen, prior pelvic surgery/radiation", ["Mild stress leaks", "Leakage with coughing once", "Urgency improved with Kegels"], "These complicate diagnosis and treatment."),
    Q("Elevated PVR with suspected overflow. Plan?", "Refer (especially with neuro disease or DM)", ["Start oxybutynin", "Reassure", "Increase fluids"], "Overflow needs specialist evaluation; anticholinergics could worsen it.")
  ]);

  Review.lo(I, 5, [
    Q("Tool that sorts stress from urgency?", "Screening questions and a bladder diary", ["Urine cytology", "CT abdomen", "Serum PSA"], "Timing and triggers of leaks show the type."),
    Q("Exam focus in incontinence?", "Abdomen, neuro, GU; DRE in men", ["Fundoscopic exam only", "Joint exam only", "Skin exam only"], "Looks for distension, neuro deficits, prolapse and prostate size."),
    Q("Lab for every incontinent patient?", "Urinalysis", ["PSA", "Cystoscopy", "Urodynamics"], "UA screens for infection, blood and glucose."),
    Q("Test that confirms stress leaks?", "Bladder stress test", ["PVR", "Urine cytology", "Renal ultrasound"], "Leakage with a cough on exam confirms stress incontinence."),
    Q("When is PVR checked?", "When retention is possible", ["Never", "Only in children", "Only after surgery"], "High PVR suggests overflow."),
    Q("Are urodynamics routine?", "No", ["Yes, for everyone", "Yes, before any drug", "Only for stress"], "Reserved for complex cases."),
    Q("Q-tip test >30 degrees means?", "Urethral hypermobility", ["Detrusor overactivity", "Overflow", "Normal"], "The urethra moves with strain."),
    Q("Nonpharmacologic incontinence care?", "Weight loss, bladder training, treat constipation, vaginal estrogen, Kegels", ["More fluids at bedtime", "Caffeine to improve tone", "Complete bed rest"], "First-line for most."),
    Q("Device for stress leaks and prolapse?", "Pessary", ["Foley catheter", "Condom catheter", "Penile clamp only"], "Supports the urethra and pelvic organs."),
    Q("FDA-approved drug for stress incontinence?", "None", ["Oxybutynin", "Mirabegron", "Tamsulosin"], "Duloxetine is off label."),
    Q("Duloxetine for stress incontinence?", "Off label, useful with coexisting depression", ["FDA-approved first line", "Contraindicated", "Only in men"], "SNRI strengthens sphincter tone."),
    Q("Mild male stress incontinence surgery?", "Bulking agents", ["Artificial urinary sphincter", "Mid-urethral sling", "TURP"], "Least invasive."),
    Q("Moderate male stress incontinence or poor dexterity?", "Perineal sling", ["Artificial sphincter", "Bulking", "Pessary"], "No device to operate."),
    Q("Severe male stress incontinence or after radiation?", "Artificial urinary sphincter", ["Bulking", "Perineal sling", "Kegels only"], "Most effective for severe."),
    Q("Female stress surgery of choice?", "Mid-urethral sling (after childbearing)", ["TURP", "Artificial sphincter", "Bladder augmentation"], "Bladder neck sling is backup.")
  ]);

  Review.lo(I, 6, [
    Q("Urgency incontinence treatment ladder?", "Behavior → antimuscarinic or mirabegron → Botox/PTNS/sacral → catheter", ["Surgery → drugs → behavior", "Catheter first", "Botox first"], "Least invasive first."),
    Q("Oxybutynin brands?", "Ditropan, Oxytrol", ["Detrol, Toviaz", "Vesicare, Enablex", "Myrbetriq, Sanctura"], "Oxytrol is the patch."),
    Q("Tolterodine brand?", "Detrol", ["Ditropan", "Vesicare", "Toviaz"], "Antimuscarinic."),
    Q("Solifenacin brand?", "Vesicare", ["Detrol", "Enablex", "Sanctura"], "Antimuscarinic."),
    Q("Trospium brand?", "Sanctura", ["Toviaz", "Detrol", "Vesicare"], "Antimuscarinic."),
    Q("Fesoterodine brand?", "Toviaz", ["Detrol", "Enablex", "Ditropan"], "Antimuscarinic."),
    Q("Darifenacin brand?", "Enablex", ["Vesicare", "Toviaz", "Sanctura"], "Antimuscarinic."),
    Q("Antimuscarinic mechanism?", "Block M3 receptors to relax the detrusor", ["Stimulate beta-3 receptors", "Block alpha-1 receptors", "Inhibit 5-alpha reductase"], "Reduces involuntary contractions."),
    Q("Antimuscarinic side effects?", "Dry mouth, constipation, blurred vision, confusion", ["Hypertension only", "Diarrhea and salivation", "Bradycardia and wheezing"], "Anticholinergic effects."),
    Q("Antimuscarinic contraindications?", "Narrow-angle glaucoma, myasthenia, gastric retention, tachyarrhythmia", ["Hypertension", "Asthma", "Diabetes"], "Plus dementia risk."),
    Q("Advantage of the oxybutynin patch?", "Less dry mouth; OTC (but itching)", ["No side effects", "Prescription only", "Raises BP"], "Bypasses first-pass metabolism."),
    Q("Antimuscarinics that prolong QT?", "Solifenacin and tolterodine", ["Trospium and oxybutynin", "Darifenacin only", "None"], "Check ECG risks."),
    Q("Antimuscarinic needing only renal adjustment?", "Trospium", ["Oxybutynin", "Solifenacin", "Tolterodine"], "Renally cleared."),
    Q("Mirabegron mechanism?", "Beta-3 agonist relaxes the detrusor", ["M3 blocker", "Alpha-1 blocker", "5-ARI"], "No anticholinergic effects."),
    Q("Mirabegron side effect to watch?", "Raises blood pressure", ["Dry mouth", "Confusion", "Constipation"], "Check BP."),
    Q("Mirabegron follow-up timing?", "4-6 weeks; full effect 4-12 weeks", ["1 day", "1 year", "Never"], "Takes time."),
    Q("Elderly patient with dementia and urgency. Drug choice?", "Mirabegron (avoid antimuscarinic)", ["Oxybutynin", "Tolterodine", "Darifenacin"], "Avoid anticholinergic confusion."),
    Q("Requirement before bladder Botox?", "Willingness to self-catheterize", ["Prior TURP", "Normal PSA", "No diabetes"], "Botox can cause retention.")
  ]);

  Review.lo(I, 7, [
    Q("Overflow incontinence presentation?", "Dribbling, weak stream, incomplete emptying", ["Leak only with coughing", "Sudden urge then large leak", "Leak only at night in children"], "The overfull bladder spills over. It can mimic stress or urgency."),
    Q("Key test for overflow?", "PVR (and renal function)", ["Q-tip test", "Bladder stress test", "Urine cytology"], "High residual confirms retention.")
  ]);

  Review.lo(I, 8, [
    Q("Causes of detrusor underactivity?", "Diabetic and other neuropathies, spinal disease, drugs", ["Urethral hypermobility", "Vaginal delivery alone", "Caffeine"], "The bladder can't contract well."),
    Q("Male outlet obstruction causes?", "BPH and stricture", ["Prolapse", "Fibroids", "Pessary"], "Block outflow."),
    Q("Female outlet obstruction causes?", "Prolapse and prior incontinence surgery", ["BPH", "Stricture only", "Prostatitis"], "Kinks or compresses the urethra."),
    Q("Overflow treatment?", "Relieve obstruction or stop drugs and catheterize", ["Oxybutynin", "Mirabegron", "More fluids"], "Anticholinergics would worsen it.")
  ]);

  Review.lo(I, 9, [
    Q("Mixed incontinence is?", "Stress plus urgency leaks", ["Overflow plus stress", "Nocturnal plus overflow", "Functional plus overflow"], "Both mechanisms present."),
    Q("Treating mixed incontinence?", "Treat the most bothersome component first", ["Always do surgery first", "Treat neither", "Use only catheters"], "Target the dominant symptom."),
    Q("Slings in mixed incontinence?", "Work less well", ["Work better", "Cure urgency", "Are first line"], "The urgency component persists.")
  ]);

  Review.lo(I, 10, [
    Q("Antihistamines affect the bladder how?", "Retention (anticholinergic)", ["Urgency", "Stress leaks", "Polyuria"], "Weaken detrusor."),
    Q("Tamsulosin effect in women?", "Stress leaks (relaxes outlet)", ["Retention", "Urgency", "None"], "Alpha-blocker."),
    Q("Duloxetine bladder effect?", "Increases outlet tone (can cause retention)", ["Polyuria", "Detrusor overactivity", "Stress leaks"], "SNRI."),
    Q("Oral estrogen bladder effect?", "Worsens continence", ["Improves continence", "Causes retention", "No effect"], "Unlike vaginal estrogen."),
    Q("Caffeine bladder effect?", "Increases detrusor activity", ["Causes retention", "Tightens sphincter", "Reduces urine"], "Urgency."),
    Q("Antiparkinson anticholinergics bladder effect?", "Retention", ["Urgency", "Polyuria", "Stress leaks"], "Anticholinergic.")
  ]);

  Review.add(I, "tx", [
    Q("Young woman with stress leaks, wants to avoid surgery?", "Kegels, weight loss, pessary", ["Oxybutynin", "Mirabegron", "TURP"], "First-line conservative care.", 5),
    Q("Stress leaks after childbearing, failed conservative care?", "Mid-urethral sling", ["Artificial sphincter", "Oxybutynin", "Botox"], "Surgery of choice.", 5),
    Q("Urgency incontinence, failed behavior therapy, glaucoma?", "Mirabegron", ["Oxybutynin", "Tolterodine", "Solifenacin"], "Antimuscarinics contraindicated.", 6),
    Q("Urgency incontinence, uncontrolled hypertension?", "Antimuscarinic (avoid mirabegron)", ["Mirabegron", "Pseudoephedrine", "Nothing"], "Mirabegron raises BP.", 6),
    Q("Refractory urgency, willing to self-cath?", "Bladder Botox", ["Sling", "TURP", "Pessary"], "Third-line.", 6),
    Q("Severe stress after prostatectomy and radiation?", "Artificial urinary sphincter", ["Bulking", "Kegels only", "Oxybutynin"], "Most effective.", 5),
    Q("Overflow from diabetic neuropathy?", "Catheterization, stop anticholinergics", ["Oxybutynin", "Mirabegron", "Sling"], "Detrusor can't contract.", 8),
    Q("Mixed, urgency dominant?", "Treat urgency first", ["Sling first", "AUS", "Catheter"], "Most bothersome first.", 9),
    Q("Postmenopausal with urge symptoms and atrophy?", "Vaginal estrogen", ["Oral estrogen", "Testosterone", "Pseudoephedrine"], "Oral worsens continence.", 5)
  ]);

  Review.add(I, "wu", [
    Q("Every incontinent patient?", "Urinalysis", ["PSA", "Urodynamics", "CT"], "Infection, blood, glucose.", 5),
    Q("Suspected overflow?", "PVR and renal function", ["Q-tip", "Stress test", "Cytology"], "High residual.", 7),
    Q("Stress vs urgency?", "Bladder diary", ["CT", "PSA", "MRI"], "Triggers and timing.", 5),
    Q("Confirm stress incontinence?", "Bladder stress test", ["PVR", "UA", "Cystoscopy"], "Leak with cough.", 5),
    Q("Man with incontinence and abnormal DRE?", "Refer to urology", ["Oxybutynin", "Kegels", "Reassure"], "Cancer concern.", 4),
    Q("Woman with prolapse past hymen?", "Refer", ["Oxybutynin", "Reassure", "Kegels only"], "Specialist care.", 4),
    Q("Urodynamics?", "Not routine; complex cases", ["Everyone", "Before Kegels", "Never"], "Selective.", 5)
  ]);

  Review.add(I, "lhf", [
    Q("Stress = ?", "Leak with pressure", ["Sudden urge", "Dribbling", "Night only"], "Cough, sneeze.", 1),
    Q("Urgency = ?", "Detrusor overactivity", ["Weak sphincter", "Obstruction", "Underactivity"], "Sudden urge.", 1),
    Q("Overflow = ?", "High PVR, dribbling", ["Leak with cough", "Sudden urge", "Normal PVR"], "Retention.", 7),
    Q("Stress in men = ?", "Post-prostatectomy", ["BPH", "Vasectomy", "Torsion"], "Sphincter injury.", 1),
    Q("Q-tip >30°?", "Hypermobility", ["Overactivity", "Overflow", "Normal"], "Urethra moves.", 5),
    Q("FDA stress drug?", "None", ["Oxybutynin", "Mirabegron", "Duloxetine"], "Duloxetine off label.", 5),
    Q("Ditropan = ?", "Oxybutynin", ["Tolterodine", "Solifenacin", "Mirabegron"], "Patch = Oxytrol.", 6),
    Q("Detrol = ?", "Tolterodine", ["Oxybutynin", "Trospium", "Darifenacin"], "QT risk.", 6),
    Q("Vesicare = ?", "Solifenacin", ["Fesoterodine", "Tolterodine", "Trospium"], "QT risk.", 6),
    Q("Mirabegron class?", "Beta-3 agonist", ["M3 blocker", "Alpha blocker", "5-ARI"], "Raises BP.", 6),
    Q("Botox requires?", "Self-cath willingness", ["Normal PSA", "Prior sling", "No DM"], "Retention risk.", 6),
    Q("Pseudoephedrine causes?", "Retention", ["Urgency", "Stress", "Polyuria"], "Alpha agonist.", 3),
    Q("Male severe stress surgery?", "Artificial sphincter", ["Bulking", "Sling", "TURP"], "Or after radiation.", 5),
    Q("Female stress surgery?", "Mid-urethral sling", ["AUS", "TURP", "Augmentation"], "After childbearing.", 5)
  ]);

  Review.patient(I, P("Leaks when she laughs", "A 48-year-old woman with 3 vaginal deliveries and BMI 33 leaks urine when she coughs, laughs or lifts. No urgency.", [
    S("Type", "", "Type?", "Stress incontinence", ["Urgency incontinence", "Overflow incontinence", "Mixed incontinence"], "Leaks with abdominal pressure, no urge."),
    S("Work-up", "", "Lab?", "Urinalysis", ["PSA", "CT", "Urodynamics"], "Screen for infection and blood."),
    S("Confirm", "UA normal.", "Office test?", "Bladder stress test", ["PVR only", "Cystoscopy", "MRI"], "Leak with cough confirms."),
    S("Treatment", "", "First-line?", "Kegels, weight loss, ± pessary", ["Oxybutynin", "Mirabegron", "TURP"], "No FDA drug for stress."),
    S("Failure", "Done having children; failed 6 months of conservative care.", "Next?", "Mid-urethral sling", ["Artificial sphincter", "Botox", "Oxybutynin"], "Surgery of choice.")
  ], 5));

  Review.patient(I, P("Can't make it to the bathroom", "A 72-year-old woman has sudden urges and leaks before reaching the toilet several times a day. She has glaucoma (narrow-angle) and mild memory problems.", [
    S("Type", "", "Type?", "Urgency incontinence", ["Stress", "Overflow", "Functional"], "Sudden urge then leak."),
    S("Rule out", "", "Rule out first?", "UTI", ["Kidney stone", "Cancer", "Hernia"], "Infection causes urgency."),
    S("First line", "UA normal.", "First treatment?", "Bladder training, limit caffeine", ["Botox", "Sling", "Catheter"], "Behavior first."),
    S("Drug", "Behavior helps partially.", "Drug?", "Mirabegron", ["Oxybutynin", "Tolterodine", "Solifenacin"], "Glaucoma and memory problems rule out antimuscarinics."),
    S("Monitor", "", "Monitor?", "Blood pressure; follow up 4-6 weeks", ["Glucose", "Potassium", "PSA"], "Mirabegron raises BP.")
  ], 6));

  Review.lo(N, 1, [
    Q("Two types of neurogenic bladder?", "Flaccid (high volume, low pressure) and spastic (low volume, high pressure)", ["Stress and urgency", "Acute and chronic", "Primary and secondary"], "Lesion location determines the type."),
    Q("Flaccid neurogenic bladder features?", "High volume, low pressure, retention", ["Low volume, high pressure", "Involuntary contractions", "Frequent small voids"], "Peripheral or sacral lesions."),
    Q("Spastic neurogenic bladder features?", "Low volume, high pressure, involuntary contractions", ["High volume, low pressure", "No contractions", "Normal capacity"], "Upper motor neuron lesions."),
    Q("Neurogenic bladder history clues?", "Neuro disorder, recurrent UTIs, leakage, retention, lost fullness sense", ["Painful testicular swelling", "Kidney stones only", "Hematuria only"], "Neurologic cause."),
    Q("Detrusor sphincter dyssynergia is?", "Bladder contracts against a closed sphincter", ["Sphincter too weak", "Bladder doesn't contract", "Normal coordination"], "Raises bladder pressure."),
    Q("Danger of detrusor sphincter dyssynergia?", "High pressure damages the upper tracts", ["Stress leaks only", "No danger", "Prostate cancer"], "Hydronephrosis and kidney injury."),
    Q("Exam in spinal cord injury?", "Rectal sensation, tone, bulbocavernosus reflex", ["Fundoscopy", "Thyroid exam", "Joint exam"], "Sacral reflex arc."),
    Q("Neurogenic bladder work-up?", "UA, culture, cytology, BUN/Cr, PVR, cystoscopy", ["PSA only", "Chest x-ray", "Echo"], "Plus neurology if new without cause."),
    Q("New neurogenic bladder with no known cause?", "Refer to neurology", ["Reassure", "Start oxybutynin only", "TURP"], "Find the neurologic cause."),
    Q("First-line neurogenic bladder care?", "Catheters", ["Surgery", "Botox", "TURP"], "Foley mainstay; intermittent for capable young patients."),
    Q("Catheter choice for young, capable patient?", "Clean intermittent catheterization", ["Indwelling Foley", "Suprapubic", "Condom catheter"], "Fewer infections."),
    Q("Catheter choice in spinal cord injury long-term?", "Suprapubic", ["Urethral Foley", "Condom", "None"], "Avoids urethral damage."),
    Q("Drug for hypotonic (flaccid) bladder?", "Bethanechol", ["Oxybutynin", "Mirabegron", "Tamsulosin"], "Muscarinic agonist."),
    Q("Drugs for spastic bladder?", "Anticholinergics", ["Bethanechol", "Alpha agonists", "Diuretics"], "Relax detrusor."),
    Q("Surgery for neurogenic bladder?", "By leak type, including bladder augmentation", ["Always TURP", "Never", "Only nephrectomy"], "Increase capacity, lower pressure.")
  ]);

  Review.add(N, "tx", [
    Q("Spinal cord injury with flaccid bladder?", "Catheterization (intermittent or suprapubic)", ["Oxybutynin", "Mirabegron", "Observation"], "Empty the bladder.", 1),
    Q("MS patient with spastic bladder?", "Anticholinergic ± intermittent cath", ["Bethanechol", "Pseudoephedrine", "Nothing"], "Relax detrusor.", 1),
    Q("Hypotonic bladder drug?", "Bethanechol", ["Oxybutynin", "Mirabegron", "Duloxetine"], "Stimulate contraction.", 1),
    Q("DSD with hydronephrosis?", "Lower bladder pressure (catheterization, refer)", ["Ignore", "Diuretics", "More fluids"], "Protect kidneys.", 1)
  ]);

  Review.add(N, "wu", [
    Q("Neurogenic bladder labs?", "UA, culture, BUN/Cr", ["PSA", "TSH", "Lipids"], "Infection and kidney function.", 1),
    Q("Key bedside test?", "PVR", ["Q-tip", "Stress test", "PSA"], "Retention.", 1),
    Q("New onset, no cause?", "Neurology referral", ["Reassure", "TURP", "Sling"], "Find lesion.", 1)
  ]);

  Review.add(N, "lhf", [
    Q("Flaccid = ?", "High volume, low pressure", ["Low volume, high pressure", "Normal", "Contracting"], "LMN.", 1),
    Q("Spastic = ?", "Low volume, high pressure", ["High volume, low pressure", "Normal", "Flaccid"], "UMN.", 1),
    Q("DSD risk?", "Upper tract damage", ["Stress leaks", "None", "Cancer"], "High pressure.", 1),
    Q("Bethanechol = ?", "Muscarinic agonist", ["Antimuscarinic", "Beta-3 agonist", "Alpha blocker"], "Hypotonic bladder.", 1),
    Q("SCI catheter?", "Suprapubic", ["Condom", "None", "Urethral forever"], "Long-term.", 1)
  ]);

  Review.patient(N, P("Bladder after spinal injury", "A 30-year-old man had a T10 spinal cord injury 6 months ago. He has involuntary leaks, recurrent UTIs and hydronephrosis on ultrasound.", [
    S("Type", "", "Bladder type?", "Spastic (high pressure)", ["Flaccid", "Normal", "Stress"], "Upper motor neuron lesion."),
    S("Mechanism", "Urodynamics: detrusor contracts against a closed sphincter.", "Name?", "Detrusor sphincter dyssynergia", ["Stress incontinence", "Overflow", "Hypermobility"], "Uncoordinated."),
    S("Danger", "", "Why hydronephrosis?", "High bladder pressure backs up to the kidneys", ["Kidney stones", "UTI only", "BPH"], "Upper tract damage."),
    S("Work-up", "", "Labs?", "UA, culture, BUN/Cr", ["PSA", "TSH", "Lipids"], "Infection and kidney function."),
    S("Treatment", "", "First-line?", "Clean intermittent catheterization ± anticholinergic", ["Bethanechol", "Pseudoephedrine", "Observation"], "Lower pressure, empty bladder.")
  ], 1));
})();
