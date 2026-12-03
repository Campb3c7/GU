/* GU Tiers: GU Infections (Raaf, "UTI and Pyelonephritis", 102 slides; lecture id urinary-tract), all three tiers, story format.
   Facts follow source-material/text/urinary-tract.md and source-material/docs/uti-pharmacology.docx (the class drug chart);
   the class-exercise slides (24, 25, 28, 29, 88) use the slide-by-slide answers. Anything not in the deck is marked "(standard teaching)".
   Drugs are named by generic AND brand (brands not on the slides are standard teaching). Treatment durations are shown because the
   chart lists them, but questions test drug choice, contraindications and special considerations, not doses or statistics.
   Chunk ids are progress keys and question order is too: never rename a chunk, only append pages and questions. */
(function () {
  "use strict";
  var T = window.GU_TIERS;
  if (!T) return;
  var D = "uti";
  function Q(prompt, answer, wrong, why) { return { prompt: prompt, answer: answer, wrong: wrong, why: why }; }
  function hy(x) { return '<div class="box-hy"><span class="lbl">Key idea</span>' + x + "</div>"; }
  function mn(x) { return '<div class="box-mnemonic"><span class="lbl">Memory hook</span>' + x + "</div>"; }
  function std(x) { return '<div class="box-fix"><span class="lbl">Standard teaching</span>' + x + "</div>"; }

  /* =============================== TIER 1 · FOUNDATIONS =============================== */
  T.units["t1|urinary-tract"] = { chunks: [
    { id: "where-infected", title: "Where the infection lives", goal: "Upper tract = kidneys and ureters (pyelonephritis). Lower tract = bladder and urethra (cystitis; urethritis is usually an STI). UTI is a spectrum: asymptomatic bacteriuria → uncomplicated UTI → complicated UTI/pyelonephritis → urosepsis, from low to high acuity. A UTI is an infection along the urinary tract that produces symptoms.",
      pages: [
        { title: "Upper and lower", fig: { type: "slide", deck: D, n: 2 },
          html: "<p><strong>Upper tract</strong>: kidneys and ureters, where <strong>pyelonephritis</strong> happens. <strong>Lower tract</strong>: bladder and urethra, where <strong>cystitis</strong> (and STI urethritis) happens.</p>" },
        { title: "A spectrum of sickness", fig: { type: "ladder", steps: [["Asymptomatic bacteriuria", "bacteria, no symptoms: most need no treatment", "good"], ["Simple (uncomplicated) UTI", "bladder only: treat, culture not required", "ok"], ["Complicated UTI / pyelonephritis", "beyond the bladder: broader coverage, culture required", "mid"], ["Urosepsis", "very ill: hospitalize", "bad"]], hi: 3 },
          html: "<p>The deck's spectrum runs from <strong>low acuity</strong> to <strong>high acuity</strong>. Where a patient sits decides whether you treat, culture, broaden coverage or admit.</p>" },
        { title: "Climbing up", fig: { type: "tract", sex: "f", hi: ["urethra", "bladder", "kidney"], ascend: true },
          html: "<p>A UTI is an infection along the urinary tract <strong>that produces symptoms</strong>. Bacteria that climb from the bladder to the kidney turn cystitis into pyelonephritis.</p>" }
      ],
      remember: ["Upper tract: kidneys, ureters (pyelonephritis). Lower: bladder, urethra (cystitis).", "Spectrum: asymptomatic bacteriuria → simple UTI → complicated/pyelo → urosepsis.", "A UTI, by definition, produces symptoms."],
      check: [
        Q("Pyelonephritis is an infection of which part of the urinary tract?", "Upper tract (kidney)", ["Lower tract (bladder)", "Urethra only", "Prostate only"], "The kidneys and ureters are the upper tract."),
        Q("Which end of the UTI spectrum usually needs no treatment?", "Asymptomatic bacteriuria", ["Uncomplicated UTI", "Pyelonephritis", "Urosepsis"], "Bacteria without symptoms is usually left alone."),
        Q("Which spectrum stage needs hospitalization?", "Urosepsis", ["Asymptomatic bacteriuria", "Simple cystitis", "Uncomplicated UTI"], "Urosepsis patients are very ill.")
      ],
      bank: [Q("Infection of the bladder is called what?", "Cystitis", ["Pyelonephritis", "Urethritis", "Prostatitis"], "Cyst- refers to the bladder.")] },

    { id: "who-and-what", title: "Who gets UTIs, and from what", goal: "Most UTIs come from rectal or perineal flora that colonize and enter through the urethra. Young women are far more affected than men (short urethra), with behavioral risks: frequent intercourse, a new partner, diaphragm and spermicide. The gap narrows with age as men get BPH and instrumentation. Risk factors: female sex, diabetes, postmenopausal changes, impaired emptying (neurogenic bladder, prolapse, BPH), incontinence, obstruction (stone, big prostate), pregnancy. E. coli is the most common pathogen; also Staph, Klebsiella, Proteus, Enterobacter, Pseudomonas.",
      pages: [
        { title: "From the gut to the bladder", fig: { type: "flow", steps: ["Rectal and perineal flora", "Colonize the urogenital area", "Enter through the urethra", "Infection with symptoms"], hi: 2 },
          html: "<p>Most UTIs start as <strong>the patient's own gut bacteria</strong> moving a short distance.</p>" },
        { title: "Why women", fig: { type: "vs", a: ["Young women", "bad", ["Short urethra close to the anus (std)", "Frequent sex, new partner", "Diaphragm, spermicide"]], b: ["Older men", "mid", ["Prostatic hypertrophy", "Instrumentation", "Gap narrows with age"]] },
          html: "<p>Young women get far more UTIs than young men. Later in life the gap closes because men develop <strong>BPH</strong> and need <strong>instrumentation</strong>.</p>" + std("The short female urethra near the perineum is the standard anatomic reason.") },
        { title: "Risk factors", fig: { type: "tiles", items: [["♀️", "Female sex", "and postmenopausal changes"], ["🍬", "Diabetes", "glucose feeds bacteria (std)"], ["🚰", "Poor emptying", "neurogenic bladder, prolapse, BPH"], ["🪨", "Obstruction", "stone, enlarged prostate"], ["🤰", "Pregnancy", "stasis"], ["💧", "Incontinence", "urinary or fecal"]] },
          html: "<p>Anything that leaves urine sitting still, or brings bacteria close, raises risk.</p>" },
        { title: "The usual bug", fig: { type: "slide", deck: D, n: 7 },
          html: "<p><strong>E. coli is the most common cause of UTI.</strong> Others: Staphylococcus, Klebsiella, Proteus, Enterobacter, Pseudomonas.</p>" }
      ],
      remember: ["Most UTIs: perineal/rectal flora ascending through the urethra.", "Risks: female sex, sex/diaphragm/spermicide, diabetes, poor emptying, obstruction, pregnancy.", "E. coli is the most common pathogen."],
      check: [
        Q("What is the most common cause of UTI?", "E. coli", ["Staphylococcus aureus", "Pseudomonas", "Proteus"], "Gut E. coli is the usual ascending pathogen."),
        Q("Where do most UTI bacteria come from?", "Rectal and perineal flora entering the urethra", ["The bloodstream", "Contaminated food", "The skin of the back"], "Most UTIs ascend from the perineum."),
        Q("Why does the UTI gap between men and women narrow with age?", "Men develop BPH and need instrumentation", ["Women stop making estrogen only", "Men drink less water", "E. coli disappears in women"], "Prostate enlargement and catheters raise men's risk.")
      ],
      bank: [Q("Which contraceptive method raises UTI risk?", "Diaphragm and spermicide", ["Oral contraceptive pills", "Vasectomy", "Copper IUD"], "The deck lists diaphragm and spermicide use.")] },

    { id: "asymptomatic", title: "Bacteria without symptoms", goal: "Asymptomatic bacteriuria = > 10⁵ CFU/mL on culture in a patient with NO symptoms. It is common (nursing homes, men, almost all long-term catheters). Screen and treat in only two groups: pregnant women and patients about to have an invasive urologic procedure. Do not screen or treat catheter patients without symptoms.",
      pages: [
        { title: "A number without a story", fig: { type: "labs", title: "Urine culture, no symptoms", rows: [["Colony count", "> 100,000 CFU/mL", "hi"], ["Dysuria, fever, pain", "none", "ok"], ["Diagnosis", "asymptomatic bacteriuria", "ok"]] },
          html: "<p>A big colony count alone is <strong>not</strong> a UTI. A UTI needs symptoms.</p>" },
        { title: "Only two groups", fig: { type: "tiles", items: [["🤰", "Pregnant women", "screen once early, treat if positive"], ["🔬", "Before an invasive urologic procedure", "screen and treat"]] },
          html: "<p>Everyone else with asymptomatic bacteriuria usually needs <strong>no treatment</strong>.</p>" + mn("<strong>Pregnant or Procedure</strong>: the two P's that get treated.") },
        { title: "Mr. Ward's catheter", fig: { type: "patient", icon: "👴", name: "Mr. Ward, 80", line: "Long-term Foley. No fever, no pain, eating well. Routine urine sent by the night shift.", chips: [["Culture", "> 10⁵ CFU/mL", "bad"], ["Symptoms", "none", "good"]] },
          html: "<p>Almost everyone with a long-term catheter grows bacteria. <strong>Don't screen or treat</strong> it without symptoms: antibiotics don't change outcomes.</p>" }
      ],
      remember: ["Asymptomatic bacteriuria: > 10⁵ CFU/mL, no symptoms.", "Screen and treat only pregnant women and pre-urologic-procedure patients.", "Don't screen or treat asymptomatic catheter patients."],
      check: [
        Q("A nursing-home resident without symptoms grows > 10⁵ CFU/mL. What do you do?", "No treatment: it's asymptomatic bacteriuria", ["Treat with a fluoroquinolone", "Admit for IV antibiotics", "Order a CT scan"], "Without symptoms, it isn't a UTI."),
        Q("Which patient should be screened and treated for asymptomatic bacteriuria?", "A woman in early pregnancy", ["A healthy 30-year-old man", "A patient with a long-term catheter", "A nursing-home resident"], "Pregnancy is one of the two groups."),
        Q("Which other group gets screened and treated?", "Patients before an invasive urologic procedure", ["All women over 65", "Diabetics", "Anyone with a urinary catheter"], "Instrumentation can seed bacteria into the blood.")
      ],
      bank: [Q("What defines asymptomatic bacteriuria?", "> 10⁵ CFU/mL on culture with no symptoms", ["Any bacteria on a dipstick", "Pyuria with dysuria", "Fever with flank pain"], "It is a culture count in someone without symptoms.")] },

    { id: "simple-cystitis", title: "Simple cystitis", goal: "Uncomplicated UTI: a symptomatic bacterial infection confined to the bladder in an afebrile patient, with no systemic symptoms and no flank pain or CVA tenderness. Symptoms: dysuria, frequency, urgency, hesitancy, suprapubic pain, ± gross hematuria; fever is uncommon. Dysuria most reliably predicts a positive culture. Vaginal discharge or irritation points instead to vaginitis, cervicitis or PID.",
      pages: [
        { title: "Burning and running", fig: { type: "patient", icon: "👩", name: "Kayla, 24", line: "Two days of burning with urination, going every hour, suprapubic ache. No fever, no back pain, no discharge.", chips: [["Temp", "98.6 °F", "good"], ["CVA tenderness", "none", "good"]] },
          html: "<p>Symptoms, but no fever and no flank pain: <strong>simple (uncomplicated) cystitis</strong>, confined to the bladder.</p>" },
        { title: "Bladder symptoms", fig: { type: "body", pins: [["bladder", "suprapubic pain", "bad"], ["genitals", "dysuria", "bad"]] },
          html: "<p>Dysuria, frequency, urgency, hesitancy, suprapubic pain, sometimes gross hematuria. <strong>Dysuria</strong> best predicts a positive culture.</p>" },
        { title: "What makes it a UTI", fig: { type: "vs", a: ["More likely UTI", "bad", ["Several voiding symptoms", "Dysuria", "No vaginal discharge"]], b: ["Think vaginitis, STI, PID", "blue", ["Vaginal discharge", "Vaginal irritation"]] },
          html: "<p>Discharge or irritation shifts the diagnosis toward the vagina or cervix.</p>" }
      ],
      remember: ["Uncomplicated UTI: bladder only, afebrile, no flank pain or CVA tenderness.", "Dysuria, frequency, urgency, suprapubic pain; dysuria best predicts culture.", "Vaginal discharge → think vaginitis, cervicitis, PID."],
      check: [
        Q("Dysuria and frequency, no fever, no flank pain. Classify it.", "Uncomplicated UTI (simple cystitis)", ["Complicated UTI", "Pyelonephritis", "Urosepsis"], "Bladder symptoms without systemic signs are simple cystitis."),
        Q("Which symptom most reliably predicts a positive urine culture?", "Dysuria", ["Fever", "Back pain", "Fatigue"], "The deck names dysuria as the best predictor."),
        Q("Dysuria with vaginal discharge suggests what first?", "Vaginitis, cervicitis or PID", ["Pyelonephritis", "Kidney stone", "Bladder cancer"], "Discharge points away from a simple UTI.")
      ],
      bank: [Q("Is fever common in simple cystitis?", "No; it suggests spread beyond the bladder", ["Yes, always present", "Only in men", "Only with E. coli"], "Fever is a complicated-UTI sign.")] },

    { id: "complicated-pyelo", title: "Complicated UTI and pyelonephritis", goal: "Complicated UTI extends beyond the bladder: UTI symptoms plus systemic signs (fever, chills, rigors, new fatigue or malaise), flank pain or CVA tenderness, nausea and vomiting, or pelvic/perineal pain in men. Higher risk of treatment failure and recurrence. Pyelonephritis is a complicated UTI of the renal parenchyma or pelvis, usually from upward spread of cystitis: flank pain, fever, chills, tachycardia, N/V, voiding symptoms, CVA tenderness. Do a pelvic exam in women to rule out PID; labs: UA, culture, CBC, BUN/Cr, pregnancy test.",
      pages: [
        { title: "Beyond the bladder", fig: { type: "vs", a: ["Simple cystitis", "ok", ["Dysuria, frequency, urgency", "Suprapubic pain", "No fever"]], b: ["Complicated UTI", "bad", ["Fever, chills, rigors, malaise", "Flank pain, CVA tenderness", "Nausea, vomiting", "Pelvic/perineal pain in men"]] },
          html: "<p>Any one of the right-hand signs makes it <strong>complicated</strong>. Cystitis symptoms may or may not be present.</p>" },
        { title: "Fever and a sore flank", fig: { type: "patient", icon: "👩", name: "Ms. Patel, 31", line: "Three days of dysuria, now fever 102 °F, chills, right back pain and vomiting.", chips: [["Temp", "102 °F", "bad"], ["HR", "112", "bad"], ["CVA tenderness", "right", "bad"]] },
          html: "<p><strong>Pyelonephritis</strong>: the infection has climbed into the kidney (usually by upward spread from the bladder).</p>" },
        { title: "Where it hurts", fig: { type: "body", pins: [["flankR", "CVA tenderness", "bad"], ["brain", "fever, chills", "bad"], ["stomach", "nausea, vomiting", "bad"], ["bladder", "dysuria", "mid"]] },
          html: "<p>On exam: CVA tenderness, fever, tachycardia, abdominal tenderness beyond the suprapubic area. A <strong>pelvic exam</strong> in women rules out PID.</p>" },
        { title: "The tests", fig: { type: "labs", title: "Pyelonephritis work-up", rows: [["UA", "positive", "hi"], ["Culture", "≥ 10⁵ CFU/mL", "hi"], ["CBC", "WBC up?", "hi"], ["BUN / Cr / GFR", "kidney function", "ok"], ["Pregnancy test", "if indicated", "ok"]] },
          html: "<p>Every complicated UTI gets a <strong>urine culture</strong>.</p>" }
      ],
      remember: ["Complicated: beyond the bladder: systemic signs, flank pain/CVA tenderness, N/V, male pelvic pain.", "Pyelonephritis: upward spread; fever, flank pain, CVA tenderness, tachycardia.", "Pelvic exam to rule out PID; UA, culture, CBC, BUN/Cr, pregnancy test."],
      check: [
        Q("Dysuria plus fever 101.5 °F and CVA tenderness. Classify it.", "Complicated UTI (pyelonephritis)", ["Simple cystitis", "Asymptomatic bacteriuria", "Urethritis"], "Fever and CVA tenderness mean spread beyond the bladder."),
        Q("How does pyelonephritis usually start?", "Upward spread of cystitis", ["Spread from the bloodstream", "Kidney stones alone", "Sexual transmission"], "Most pyelonephritis is ascending infection."),
        Q("Why do a pelvic exam in a woman with suspected pyelonephritis?", "To rule out pelvic inflammatory disease", ["To measure the bladder", "To collect a urine sample", "To check for kidney stones"], "PID can mimic upper tract infection.")
      ],
      bank: [Q("A man with dysuria has perineal pain. Simple or complicated?", "Complicated", ["Simple", "Asymptomatic", "Not a UTI"], "Pelvic or perineal pain in males suggests prostate spread.")] },

    { id: "dipstick", title: "The dipstick", goal: "A dipstick is quick, done in the office on fresh urine. Leukocyte esterase (an enzyme from white cells) = pyuria. Nitrite = bacteria that convert nitrate to nitrite. Either supports a UTI; both together are highly predictive. Nitrite is specific but not sensitive: positive strongly supports UTI, negative doesn't rule it out. Blood may be present but is less specific.",
      pages: [
        { title: "Two key pads", fig: { type: "labs", title: "Dipstick in a UTI", rows: [["Leukocyte esterase", "positive", "hi", "white cells (pyuria)"], ["Nitrite", "positive", "hi", "bacteria"], ["Blood", "+/−", "ok", "less specific"], ["Appearance", "cloudy", "hi"]] },
          html: "<p><strong>LE = white cells. Nitrite = bacteria.</strong> Together they are highly predictive of UTI.</p>" },
        { title: "Nitrite: trust a yes, not a no", fig: { type: "vs", a: ["Nitrite positive", "good", ["Strongly supports UTI", "Highly specific"]], b: ["Nitrite negative", "mid", ["Doesn't rule out UTI", "Low sensitivity", "Some bugs don't make nitrite"]] },
          html: "<p>A negative nitrite can still be a UTI, because not every bacterium converts nitrate.</p>" + mn("<strong>Nitrite is a Narrow gate</strong>: it lets few false positives through, but misses many true UTIs.") },
        { title: "A dipstick isn't proof", fig: { type: "slide", deck: D, n: 27 },
          html: "<p>The office dipstick gives a quick read but <strong>no confirmation</strong> of UTI or bacterial count. Microscopic UA and culture are sent out; the <strong>culture is the gold standard</strong>.</p>" }
      ],
      remember: ["LE = pyuria; nitrite = bacteria; both together are highly predictive.", "Nitrite: specific, not sensitive; negative doesn't rule out UTI.", "Dipstick is quick but doesn't confirm; culture is the gold standard."],
      check: [
        Q("What does leukocyte esterase on a dipstick reflect?", "White cells in the urine (pyuria)", ["Red cells", "Bacteria converting nitrate", "Protein loss"], "LE is an enzyme released by leukocytes."),
        Q("Dysuria, LE positive, nitrite negative. Is UTI ruled out?", "No; nitrite has low sensitivity", ["Yes; nitrite must be positive", "Yes; LE alone means vaginitis", "No, but only if blood is positive"], "Some bacteria don't make nitrite."),
        Q("Which dipstick combination is highly predictive of UTI?", "Positive leukocyte esterase and positive nitrite", ["Positive glucose and protein", "Positive blood only", "High specific gravity"], "White cells plus bacteria together point strongly to infection.")
      ],
      bank: [Q("Which test is the gold standard for diagnosing UTI?", "Urine culture", ["Dipstick", "Bladder ultrasound", "CBC"], "Culture identifies and counts the organism.")] },

    { id: "culture", title: "When to culture", goal: "UTI diagnosis = ≥ 10⁵ CFU/mL with symptoms. Typical cystitis with a positive dipstick (LE, nitrite) needs no culture: most respond to empiric therapy. Culture and sensitivity are indicated for complicated UTI, all pregnant women, adult males, relapse or reinfection (always in recurrent UTI), and septic patients. Collect the culture before antibiotics whenever possible.",
      pages: [
        { title: "Skip it or send it", fig: { type: "vs", a: ["No culture needed", "good", ["Typical cystitis", "Positive LE and nitrite", "Responds to empiric therapy"]], b: ["Send culture + sensitivity", "bad", ["Complicated UTI", "Pregnant women", "Adult males", "Recurrent UTI, sepsis"]] },
          html: "<p>Kayla's simple cystitis with a positive dipstick can be treated empirically. Ms. Patel's pyelonephritis needs a culture.</p>" + mn("Culture the <strong>PRMCS</strong>: <strong>P</strong>regnant, <strong>R</strong>ecurrent, <strong>M</strong>ale, <strong>C</strong>omplicated, <strong>S</strong>eptic.") },
        { title: "Relapse or reinfection?", fig: { type: "vs", a: ["Relapse", "mid", ["Same bacteria returns", "Incomplete treatment"]], b: ["Reinfection", "blue", ["New bacteria", "A fresh infection"]] },
          html: "<p>Always culture a <strong>recurrent UTI</strong>: the result tells you which it is.</p>" },
        { title: "Culture first", fig: { type: "flow", steps: ["Collect clean-catch urine", "Send culture", "Then start antibiotics", "Adjust to sensitivities"], hi: 1 },
          html: "<p>Whenever possible, obtain the urine culture <strong>before</strong> starting antibiotics for an accurate result.</p>" }
      ],
      remember: ["UTI = ≥ 10⁵ CFU/mL plus symptoms.", "Simple cystitis with a positive dipstick: no culture needed.", "Culture: complicated, pregnant, male, recurrent, septic; before antibiotics."],
      check: [
        Q("Which patient needs a urine culture and sensitivity?", "A 45-year-old man with dysuria", ["A 25-year-old woman with typical cystitis and positive dipstick", "An asymptomatic nursing-home resident", "A woman with vaginal discharge only"], "Adult males always get a culture."),
        Q("Why culture a recurrent UTI?", "To tell relapse from reinfection", ["To check kidney function", "To find kidney stones", "To measure protein"], "Same bug means relapse; new bug means reinfection."),
        Q("When should the urine culture be collected?", "Before antibiotics are started", ["After 3 days of antibiotics", "Only after symptoms resolve", "Timing doesn't matter"], "Antibiotics can sterilize the sample.")
      ],
      bank: [Q("What colony count with symptoms defines a UTI?", "≥ 10⁵ CFU/mL", ["≥ 10² CFU/mL", "Any growth at all", "≥ 10⁸ CFU/mL only"], "The deck's diagnostic criterion is 10⁵ with symptoms.")] },

    { id: "first-line", title: "First-line antibiotics for cystitis", goal: "Uncomplicated UTI in nonpregnant adults, first line: nitrofurantoin (Macrobid), TMP-SMX (Bactrim DS) and fosfomycin (Monurol, single dose). Nitrofurantoin: avoid if early pyelonephritis is a concern, CrCl < 60, or chronic lung disease. TMP-SMX: avoid in hyperkalemia, local resistance > 20%, or use in the last 3 months. Fosfomycin: avoid in early pyelonephritis; costly; reserve for MDR risk. Pivmecillinam is a newer oral option helpful for MDR.",
      pages: [
        { title: "Three first-line drugs", fig: { type: "tiles", items: [["💊", "Nitrofurantoin (Macrobid)", "avoid: early pyelo, CrCl < 60, chronic lung disease"], ["💊", "TMP-SMX (Bactrim DS)", "avoid: high K⁺, resistance > 20%, used in last 3 months"], ["💊", "Fosfomycin (Monurol)", "single dose; avoid early pyelo; save for MDR"]] },
          html: "<p>These treat a <strong>bladder</strong> infection. The comments column is what the exam asks.</p>" + std("Monurol is the standard brand name for fosfomycin.") },
        { title: "Why not for pyelonephritis?", fig: { type: "vs", a: ["Bladder (cystitis)", "good", ["Nitrofurantoin and fosfomycin concentrate in urine (std)", "Work well here"]], b: ["Kidney (pyelonephritis)", "bad", ["Too little drug in the tissue (std)", "Don't use them"]] },
          html: "<p>The deck's rule: if you're concerned about <strong>early pyelonephritis</strong>, don't use nitrofurantoin or fosfomycin.</p>" + std("They reach high levels in urine but poor levels in kidney tissue and blood, which is why they fail for pyelonephritis.") },
        { title: "Pick for the patient", fig: { type: "patient", icon: "👵", name: "Mrs. Graham, 74", line: "Simple cystitis. CKD with CrCl 42. Potassium 5.4 on lisinopril.", chips: [["CrCl", "42", "bad"], ["K⁺", "5.4", "bad"]] },
          html: "<p>Low CrCl rules out <strong>nitrofurantoin</strong>; high potassium rules out <strong>TMP-SMX</strong>. Fosfomycin or a second-line beta-lactam fits better.</p>" }
      ],
      remember: ["First line: nitrofurantoin (Macrobid), TMP-SMX (Bactrim DS), fosfomycin (Monurol).", "Nitrofurantoin: not with early pyelo, CrCl < 60, chronic lung disease.", "TMP-SMX: not with hyperkalemia, resistance > 20%, recent use; fosfomycin: not for pyelo, save for MDR."],
      check: [
        Q("Simple cystitis in a patient with CrCl 45. Which first-line drug should be avoided?", "Nitrofurantoin (Macrobid)", ["Fosfomycin (Monurol)", "Cephalexin (Keflex)", "Amoxicillin-clavulanate (Augmentin)"], "Nitrofurantoin is avoided when CrCl is under 60."),
        Q("Which first-line UTI drug is avoided in hyperkalemia?", "TMP-SMX (Bactrim DS)", ["Nitrofurantoin (Macrobid)", "Fosfomycin (Monurol)", "Cephalexin (Keflex)"], "Trimethoprim raises potassium."),
        Q("A woman with dysuria has a low fever and mild flank ache. Which drug is wrong?", "Nitrofurantoin (Macrobid)", ["Ciprofloxacin (Cipro)", "Levofloxacin (Levaquin)", "Ceftriaxone (Rocephin) IV"], "Nitrofurantoin can't treat early pyelonephritis.")
      ],
      bank: [Q("Which first-line UTI drug is given as a single dose?", "Fosfomycin (Monurol)", ["Nitrofurantoin (Macrobid)", "TMP-SMX (Bactrim DS)", "Cephalexin (Keflex)"], "It's a one-time powder dose.")] },

    { id: "pyelo-treat", title: "Treating pyelonephritis", goal: "Complicated UTI and pyelonephritis use the same drugs: fluoroquinolones, ciprofloxacin (Cipro) or levofloxacin (Levaquin), started while the culture is pending (longer courses if severe). Healthy patients who tolerate oral intake can be treated as outpatients without routine imaging, with close follow-up; most respond within 48 hours. Return if pain, fever or vomiting worsens or symptoms persist past 72 hours. Admit for intractable vomiting, urosepsis/sepsis, a kidney stone, failed outpatient therapy, or pyelonephritis in pregnancy: IV broad gram-negative coverage (3rd-generation cephalosporin, fluoroquinolone, aminoglycoside) plus fluids, analgesics and antiemetics.",
      pages: [
        { title: "Home or hospital?", fig: { type: "vs", a: ["Outpatient", "good", ["Healthy, tolerating oral intake", "Oral cipro or levofloxacin", "Close follow-up, no routine imaging"]], b: ["Admit", "bad", ["Intractable vomiting", "Sepsis / urosepsis", "Kidney stone", "Failed outpatient therapy", "Pregnant with pyelo"]] },
          html: "<p>The decision rests on age, host factors and response to initial antibiotics.</p>" },
        { title: "The outpatient drugs", fig: { type: "tiles", items: [["💊", "Ciprofloxacin (Cipro)", "fluoroquinolone"], ["💊", "Levofloxacin (Levaquin)", "fluoroquinolone"]] },
          html: "<p>Start one of these <strong>while waiting for the culture</strong>. Complicated UTI and pyelonephritis get the same antimicrobials.</p>" + std("Cipro is the standard brand for ciprofloxacin.") },
        { title: "When to come back", fig: { type: "flow", steps: ["Start oral antibiotic", "Most better within 48 h", "Still sick after 72 h?", "Another diagnosis? Image."], hi: 2 },
          html: "<p>Tell patients to return for more pain, fever, vomiting, or symptoms past <strong>72 hours</strong> of antibiotics.</p>" },
        { title: "Inpatient", fig: { type: "monitor", bp: "92/58", hr: 124, uo: "low", extra: [["Temp", "103.1", "°F"]] },
          html: "<p>Urosepsis: <strong>IV broad-spectrum gram-negative coverage</strong> (a third-generation cephalosporin such as ceftriaxone (Rocephin), a fluoroquinolone, or an aminoglycoside) after blood and urine cultures, plus IV fluids, analgesics and antiemetics.</p>" + std("Ceftriaxone (Rocephin) is the usual third-generation cephalosporin example.") }
      ],
      remember: ["Outpatient pyelo: cipro (Cipro) or levofloxacin (Levaquin) while culture pending.", "Admit: vomiting, sepsis, stone, failed outpatient therapy, pregnant pyelo.", "Inpatient: IV 3rd-gen cephalosporin, FQ or aminoglycoside; fluids, analgesics, antiemetics."],
      check: [
        Q("A healthy 28-year-old with pyelonephritis keeps fluids down. Best plan?", "Outpatient oral fluoroquinolone with close follow-up", ["Admit for IV antibiotics", "Nitrofurantoin for 5 days", "CT scan before any treatment"], "Healthy patients tolerating oral intake can go home."),
        Q("Which pyelonephritis patient must be admitted?", "A pregnant woman", ["A healthy young man tolerating fluids", "A woman with mild flank pain and no vomiting", "Anyone with a positive nitrite"], "Pyelonephritis in pregnancy is an admission criterion."),
        Q("Which class covers outpatient complicated UTI while the culture is pending?", "Fluoroquinolones (ciprofloxacin, levofloxacin)", ["Nitrofurantoin", "Fosfomycin", "Phenazopyridine"], "The deck's complicated UTI table lists cipro and levofloxacin.")
      ],
      bank: [Q("Pyelonephritis is no better after 72 hours of the right antibiotic. What next?", "Consider another diagnosis and get imaging", ["Add phenazopyridine", "Switch to nitrofurantoin", "Stop all antibiotics"], "Failure at 72 hours suggests a complication.")] },

    { id: "pregnancy-core", title: "UTI in pregnancy", goal: "Screen every pregnant woman once in early pregnancy with a urine culture; treat asymptomatic bacteriuria (≥ 10⁵ CFU/mL without symptoms), because untreated it can become symptomatic UTI and pyelonephritis, which risks preterm birth, low birth weight and preeclampsia. Preferred: cephalexin (Keflex), nitrofurantoin (Macrobid), amoxicillin. TMP-SMX only if no other option, and not in the first trimester. Avoid fluoroquinolones and tetracyclines. Pyelonephritis in pregnancy = admit for IV antibiotics.",
      pages: [
        { title: "Screen once, treat it", fig: { type: "flow", steps: ["Early pregnancy: urine culture", "≥ 10⁵ CFU/mL, no symptoms", "Treat with a safe antibiotic", "Prevent pyelonephritis"], hi: 2 },
          html: "<p>In pregnancy, asymptomatic bacteriuria <strong>must be treated</strong>. Left alone it can climb to pyelonephritis, which threatens the baby.</p>" },
        { title: "Safe and unsafe", fig: { type: "slide", deck: D, n: 79 },
          html: "<p><strong>Preferred</strong>: cephalexin (Keflex), nitrofurantoin (Macrobid), amoxicillin. <strong>TMP-SMX</strong> only if nothing else works, and not in the first trimester. <strong>Avoid</strong> fluoroquinolones and tetracyclines.</p>" + mn("<strong>Pregnant? Keep it Kind: Keflex, maKrobid, amoxicillin.</strong> Stop sign on the FQs and tetracyclines.") },
        { title: "Pyelonephritis while pregnant", fig: { type: "patient", icon: "🤰", name: "Mrs. Silva, 26 weeks", line: "Fever, chills, right flank pain, vomiting.", chips: [["Temp", "102.4 °F", "bad"], ["CVA tenderness", "right", "bad"]] },
          html: "<p>Admit for <strong>IV antibiotics</strong>; a third-generation cephalosporin is preferred.</p>" }
      ],
      remember: ["Screen all pregnant women once early; treat asymptomatic bacteriuria.", "Preferred: cephalexin (Keflex), nitrofurantoin (Macrobid), amoxicillin.", "Avoid FQs and tetracyclines; TMP-SMX last resort, not 1st trimester; pyelo = admit."],
      check: [
        Q("A pregnant woman's screening culture grows 10⁵ E. coli; she feels fine. What now?", "Treat with a pregnancy-safe antibiotic", ["No treatment: she has no symptoms", "Repeat the culture after delivery", "Start ciprofloxacin"], "Pregnancy is one of the groups where bacteriuria is treated."),
        Q("Which antibiotic class should be avoided in pregnancy?", "Fluoroquinolones", ["Cephalosporins", "Penicillins", "Nitrofurans"], "The deck lists FQs and tetracyclines to avoid."),
        Q("Which is a preferred UTI antibiotic in pregnancy?", "Cephalexin (Keflex)", ["Levofloxacin (Levaquin)", "Doxycycline", "Ciprofloxacin (Cipro)"], "Cephalexin is on the deck's preferred list.")
      ],
      bank: [Q("When should TMP-SMX be avoided in pregnancy?", "In the first trimester", ["In the third trimester only", "Never; it's preferred", "Only if allergic to sulfa"], "The deck allows it only as a last resort outside the first trimester.")] },

    { id: "hematuria-core", title: "Blood in the urine", goal: "Gross hematuria is visible; microscopic hematuria is ≥ 3 RBCs/HPF on a centrifuged sample, usually incidental, and needs a repeat UA to confirm. A dipstick positive for blood must be confirmed by microscopic UA (the gold standard). UTI is the most common cause; stones cause sudden flank pain with hematuria; the biggest worry is cancer. Painless hematuria over 50, especially in a smoker, suggests renal, prostate or bladder cancer; any gross hematuria in an adult needs prompt urology evaluation.",
      pages: [
        { title: "Seen or measured", fig: { type: "vs", a: ["Gross hematuria", "bad", ["Visible to the eye"]], b: ["Microscopic hematuria", "mid", ["≥ 3 RBCs/HPF on microscopy", "Usually found incidentally", "Repeat UA to confirm"]] },
          html: "<p>A dipstick says 'blood' but can't count cells; only a <strong>microscopic UA</strong> confirms hematuria.</p>" },
        { title: "Causes, most worrying last", fig: { type: "ladder", steps: [["Most common", "UTI", "ok"], ["Sudden flank pain", "Kidney stone", "mid"], ["Older men", "BPH", "mid"], ["Biggest concern", "Cancer: kidney, bladder, prostate", "bad"]], hi: 3 },
          html: "<p>Other groups: renal parenchymal disease, trauma, benign idiopathic hematuria.</p>" },
        { title: "Painless red urine", fig: { type: "patient", icon: "👴", name: "Mr. Brennan, 64", line: "Two episodes of painless red urine. 40 pack-years of smoking. No dysuria, no flank pain.", chips: [["UA", "many RBCs", "bad"], ["Pain", "none", "bad"]] },
          html: "<p><strong>Painless gross hematuria in an older smoker</strong> is cancer until proven otherwise: refer promptly to urology.</p>" }
      ],
      remember: ["Microscopic hematuria: ≥ 3 RBCs/HPF; confirm dipstick blood with microscopic UA.", "UTI is the most common cause; cancer is the biggest concern.", "Gross hematuria in an adult → prompt urology evaluation."],
      check: [
        Q("How many RBCs per high-power field define microscopic hematuria?", "3 or more", ["1 or more", "10 or more", "50 or more"], "The deck sets the cutoff at ≥ 3 RBCs/HPF."),
        Q("A dipstick shows 2+ blood. What confirms hematuria?", "Microscopic urinalysis", ["A second dipstick", "A urine culture", "A CBC"], "Microscopy is the gold standard for RBCs."),
        Q("A 66-year-old smoker has painless gross hematuria. Next step?", "Prompt urology referral for evaluation", ["Reassure and recheck in a year", "Treat empirically for UTI only", "Increase fluids"], "Painless hematuria in an older smoker suggests cancer.")
      ],
      bank: [Q("What is the most common cause of hematuria?", "UTI", ["Bladder cancer", "Kidney stone", "Exercise"], "The deck names UTI as the most common cause.")] }
  ] };

  /* =============================== TIER 2 · STANDARD DETAILS =============================== */
  T.units["t2|urinary-tract"] = { chunks: [
    { id: "complicated-risk", title: "Who's at risk of complicated UTI", goal: "Risk factors for complicated UTI: neonatal age, pregnancy, abnormal urinary anatomy (prolapsed bladder) or function (spinal cord injury), nursing-home residence, resistant or atypical pathogens, immunosuppression, recent GU instrumentation. Class exercise: diabetes without fever = simple; CVA tenderness, prostate spread, fever and chills = complicated; a man or older adult without systemic symptoms = simple. Missed cystitis rarely causes harm; missed pyelonephritis can become urosepsis, acute bacterial nephritis, renal abscess or emphysematous pyelonephritis.",
      pages: [
        { title: "Risk factors", fig: { type: "tiles", items: [["👶", "Neonates", ""], ["🤰", "Pregnancy", ""], ["🦴", "Abnormal tract", "prolapse, spinal cord injury"], ["🏥", "Nursing home", ""], ["🦠", "Resistant or atypical bugs", ""], ["🔧", "Recent instrumentation", "catheter, procedure"]] },
          html: "<p>Immunosuppression belongs on the list too. These patients are more likely to fail treatment or recur.</p>" },
        { title: "Simple or complicated?", fig: { type: "grid", cols: ["Feature", "Simple or complicated?"], rows: [["Diabetic, no fever", "simple"], ["CVA tenderness", "complicated"], ["Spread to the prostate", "complicated"], ["Fever and chills", "complicated"], ["Man, no systemic symptoms", "simple"], ["Older adult, no systemic symptoms", "simple"]], hiCol: 1 },
          html: "<p>The deck's class exercise. The rule: <strong>complicated = spread beyond the bladder</strong>, not who the patient is.</p>" },
        { title: "Which patient is higher risk?", fig: { type: "patient", icon: "👨", name: "Mr. Hughes, 61", line: "Prostate cancer, recent urologic procedure, indwelling catheter, new dysuria.", chips: [["Catheter", "indwelling", "bad"], ["Instrumentation", "recent", "bad"]] },
          html: "<p>The deck's answer: the man with a <strong>recent procedure and an indwelling catheter</strong> is at higher risk than a young woman with past chlamydia or a perimenopausal woman with a resolved UTI.</p>" },
        { title: "Why missing pyelonephritis matters", fig: { type: "flow", steps: ["Missed pyelonephritis", "Acute bacterial nephritis, renal abscess", "Emphysematous pyelonephritis", "Urosepsis"], hi: 3 },
          html: "<p>A missed cystitis rarely makes a patient worse; a <strong>missed pyelonephritis</strong> can kill.</p>" }
      ],
      remember: ["Complicated risk: neonate, pregnancy, abnormal tract, nursing home, resistant bugs, immunosuppression, instrumentation.", "Complicated = spread beyond the bladder, not the patient type.", "Missed pyelo → abscess, emphysematous pyelo, urosepsis."],
      check: [
        Q("A diabetic woman has dysuria and frequency with no fever. Simple or complicated?", "Simple", ["Complicated", "Asymptomatic bacteriuria", "Urosepsis"], "Diabetes alone doesn't mean spread beyond the bladder."),
        Q("Which patient is at highest risk of a complicated UTI?", "A man with an indwelling catheter after a recent urologic procedure", ["A 22-year-old woman with chlamydia last month", "A perimenopausal woman whose last UTI resolved", "A healthy college athlete"], "Catheters and instrumentation are major risks."),
        Q("Which complication can follow missed pyelonephritis?", "Renal abscess", ["Kidney stone", "Bladder cancer", "Vaginitis"], "Upper tract infection can progress to abscess.")
      ],
      bank: [Q("Which neurologic condition is a complicated-UTI risk factor?", "Spinal cord injury", ["Migraine", "Bell's palsy", "Essential tremor"], "It causes abnormal bladder function and retention.")] },

    { id: "urosepsis", title: "Urosepsis", goal: "Urosepsis: fever or hypothermia (> 100.4 °F or < 96.8 °F), heart rate > 90, respiratory rate > 20, leukocytosis. Severe urosepsis adds hypotension, organ dysfunction, hypoperfusion (lactic acidosis), oliguria and altered mental status. Culture blood and urine, give IV broad gram-negative antibiotics, fluids; hospitalize. Poor-prognosis factors: advanced age or disability, stones or obstruction, recent instrumentation, diabetes, chronic nephropathy, sickle cell, cancer, immunocompromise.",
      pages: [
        { title: "The sepsis signs", fig: { type: "grid", cols: ["Sign", "Urosepsis"], rows: [["Temperature", "> 100.4 °F or < 96.8 °F"], ["Heart rate", "> 90"], ["Respiratory rate", "> 20"], ["WBC", "leukocytosis"]], hiCol: 1 },
          html: "<p>A UTI plus these signs means the infection has gone systemic.</p>" },
        { title: "Severe urosepsis", fig: { type: "monitor", bp: "84/50", hr: 128, uo: "↓↓", extra: [["Lactate", "4.2", "mmol/L"], ["Mental status", "confused", ""]] },
          html: "<p><strong>Hypotension, organ dysfunction, lactic acidosis, oliguria, altered mental status</strong>: severe urosepsis. Cultures, IV antibiotics, fluids, admit.</p>" },
        { title: "Who does worse", fig: { type: "tiles", items: [["👴", "Advanced age", "or disability"], ["🪨", "Stones or obstruction", ""], ["🔧", "Recent instrumentation", ""], ["🍬", "Diabetes", ""], ["🩸", "Sickle cell", ""], ["🎗️", "Cancer, immunocompromise", "chemo, HIV/AIDS"]] },
          html: "<p>Chronic kidney disease (nephropathy) is on the list too.</p>" }
      ],
      remember: ["Urosepsis: T > 100.4 or < 96.8 °F, HR > 90, RR > 20, leukocytosis.", "Severe: hypotension, organ dysfunction, lactic acidosis, oliguria, AMS.", "Poor prognosis: age, obstruction, instrumentation, diabetes, CKD, sickle cell, cancer, immunocompromise."],
      check: [
        Q("A patient with pyelonephritis has T 96.2 °F, HR 104, RR 24. What is it?", "Urosepsis", ["Simple cystitis", "Asymptomatic bacteriuria", "Normal recovery"], "Hypothermia, tachycardia and tachypnea meet the criteria."),
        Q("Which finding makes urosepsis severe?", "Hypotension with lactic acidosis", ["Dysuria", "Positive nitrite", "Mild leukocytosis"], "Hypoperfusion and organ dysfunction define severe urosepsis."),
        Q("Which factor predicts a poor prognosis in a hospitalized UTI patient?", "Renal calculi or obstruction", ["Young age", "Female sex", "First UTI ever"], "Obstruction traps infected urine.")
      ],
      bank: [Q("Which mental status change can signal severe urosepsis?", "Acute altered mental status", ["Improved alertness", "Insomnia only", "Mild anxiety"], "The deck lists acute AMS as a severe sign.")] },

    { id: "microscopy", title: "Collecting and reading urine", goal: "Clean-catch midstream urine; send within 2 hours or refrigerate; a good sample has few or no epithelial cells. Catheterize only if the patient can't void, is too ill, immobilized, extremely obese, or an infant/young child; unnecessary catheterization risks infection. Microscopic UA counts cells, crystals, bacteria and casts: pyuria > 5 WBC/HPF in a symptomatic patient suggests infection; no pyuria strongly suggests another diagnosis. Any bacteria correlate well with culture; contamination gives false positives. No single history item rules UTI in or out; combine history, dipstick and UA.",
      pages: [
        { title: "A clean sample", fig: { type: "flow", steps: ["Clean catch", "Midstream", "Lab within 2 h (or refrigerate)", "Few or no epithelial cells"], hi: 3 },
          html: "<p>Lots of <strong>epithelial cells</strong> means skin or vaginal contamination, and a less reliable result.</p>" },
        { title: "When to catheterize", fig: { type: "tiles", items: [["🚫", "Can't void", ""], ["🛏️", "Too ill or immobilized", ""], ["⚖️", "Extremely obese", ""], ["👶", "Infants, young kids", ""]] },
          html: "<p>Otherwise avoid it: every unnecessary catheter is an <strong>infection risk</strong>.</p>" },
        { title: "Microscopy", fig: { type: "labs", title: "Microscopic UA", rows: [["WBC", "> 5 /HPF", "hi", "suggests infection"], ["WBC", "0-5 /HPF", "ok", "think of another diagnosis"], ["Bacteria", "moderate", "hi", "correlates with culture"], ["Epithelial cells", "many", "hi", "contaminated sample"]] },
          html: "<p>Absent pyuria <strong>strongly suggests an alternative diagnosis</strong>.</p>" },
        { title: "Put it together", fig: { type: "eq", terms: [["History", "", "symptoms"], "+", ["Dipstick", "", "LE, nitrite"], "+", ["Microscopic UA", "", "WBC, bacteria"], "=", ["Diagnosis", "", "", true]] },
          html: "<p>No single historical feature rules UTI in or out; accuracy rises sharply when you <strong>combine</strong> history, dipstick and UA.</p>" }
      ],
      remember: ["Clean-catch midstream; lab within 2 h or refrigerate; few epithelial cells.", "Catheterize only if can't void, too ill, immobile, obese, or a young child.", "Pyuria > 5 WBC/HPF suggests infection; none suggests another diagnosis."],
      check: [
        Q("A urine sample shows many squamous epithelial cells. What does it mean?", "The sample is likely contaminated", ["Severe pyelonephritis", "Kidney stone", "Nephrotic syndrome"], "A clean catch should have few or none."),
        Q("A symptomatic patient has 0-2 WBC/HPF. What does that suggest?", "Another diagnosis is likely", ["Definite UTI", "Pyelonephritis", "Urosepsis"], "Absent pyuria strongly suggests an alternative."),
        Q("When is a catheterized specimen indicated?", "When the patient can't void spontaneously", ["For every woman with dysuria", "To save time in clinic", "For all men"], "Catheterization adds infection risk, so use it only when needed.")
      ],
      bank: [Q("A urine sample can't reach the lab for 4 hours. What should happen?", "Refrigerate it", ["Freeze it", "Leave it at room temperature", "Add saline"], "After 2 hours, urine needs refrigeration.")] },

    { id: "nitrite-bugs", title: "Which bugs make nitrite", goal: "Nitrite-positive bacteria convert nitrate to nitrite: E. coli, Klebsiella, Enterobacter. Nitrite-negative bacteria: Acinetobacter, Enterococcus, Pseudomonas, Staphylococcus. So a negative nitrite with symptoms and pyuria can still be a UTI from one of those.",
      pages: [
        { title: "Converters vs non-converters", fig: { type: "vs", a: ["Nitrite POSITIVE", "good", ["E. coli", "Klebsiella", "Enterobacter"]], b: ["Nitrite NEGATIVE", "mid", ["Acinetobacter", "Enterococcus", "Pseudomonas", "Staphylococcus"]] },
          html: "<p>The gram-negative gut rods on the left convert nitrate; the bugs on the right don't.</p>" + mn("Nitrite-negative = <strong>A PES</strong>t: <strong>A</strong>cinetobacter, <strong>P</strong>seudomonas, <strong>E</strong>nterococcus, <strong>S</strong>taph.") },
        { title: "A negative nitrite", fig: { type: "labs", title: "Catheterized man, dysuria", rows: [["Leukocyte esterase", "positive", "hi"], ["Nitrite", "negative", "ok"], ["Culture", "Enterococcus", "crit"]] },
          html: "<p>LE positive, nitrite negative, culture grows <strong>Enterococcus</strong>: a nitrite-negative organism. Trust the symptoms and the LE.</p>" }
      ],
      remember: ["Nitrite positive: E. coli, Klebsiella, Enterobacter.", "Nitrite negative: Acinetobacter, Enterococcus, Pseudomonas, Staphylococcus.", "Negative nitrite doesn't rule out UTI."],
      check: [
        Q("Which organism gives a positive nitrite?", "Klebsiella", ["Enterococcus", "Staphylococcus", "Pseudomonas"], "Klebsiella converts nitrate to nitrite."),
        Q("Which organism causes a nitrite-NEGATIVE UTI?", "Enterococcus", ["E. coli", "Klebsiella", "Enterobacter"], "Enterococcus doesn't convert nitrate."),
        Q("Dysuria, LE positive, nitrite negative. Which explanation fits?", "A UTI from a non-nitrite-producing organism", ["No infection is possible", "The dipstick proves E. coli", "It must be a kidney stone"], "Some bacteria don't make nitrite.")
      ],
      bank: [Q("Which of these is nitrite-negative?", "Pseudomonas", ["E. coli", "Enterobacter", "Klebsiella"], "Pseudomonas doesn't convert nitrate.")] },

    { id: "other-lines", title: "Second and third line", goal: "Second line (beta-lactams): amoxicillin-clavulanate (Augmentin; for allergy to first line, generally less effective, usable with lower kidney function), cefadroxil (Duricef), cephalexin (Keflex). Third line (second if severe beta-lactam allergy): fluoroquinolones ciprofloxacin (Cipro) and levofloxacin (Levaquin): very effective, rising resistance, serious adverse effects (tendon rupture, peripheral neuropathy, QT prolongation). Pivmecillinam is a newer oral option for MDR concern. Obese patients may need higher doses of cipro, Bactrim or Keflex.",
      pages: [
        { title: "Three lines", fig: { type: "ladder", steps: [["1st", "Nitrofurantoin (Macrobid), TMP-SMX (Bactrim DS), fosfomycin (Monurol)", "good"], ["2nd", "Beta-lactams: amoxicillin-clavulanate (Augmentin), cefadroxil (Duricef), cephalexin (Keflex)", "ok"], ["3rd", "Fluoroquinolones: ciprofloxacin (Cipro), levofloxacin (Levaquin)", "mid"]] },
          html: "<p>Fluoroquinolones move up to <strong>second line</strong> if the patient has a <strong>severe beta-lactam allergy</strong>.</p>" + std("Duricef and Cipro are standard brand names; the deck names Augmentin, Keflex and Levaquin.") },
        { title: "Augmentin's niche", fig: { type: "tiles", items: [["🤧", "Allergy to first-line drugs", "use it"], ["📉", "Generally less effective", "not first choice"], ["🫘", "Lower kidney function", "usable (dose-adjust if GFR < 30)"]] },
          html: "<p>Unlike nitrofurantoin, amoxicillin-clavulanate can be used in patients with <strong>reduced kidney function</strong>.</p>" },
        { title: "Fluoroquinolone harms", fig: { type: "body", pins: [["legs", "tendon rupture", "bad"], ["feet", "peripheral neuropathy", "bad"], ["heart", "QT prolongation", "bad"]] },
          html: "<p>Very effective for cystitis, but <strong>resistance is rising</strong> and the side effects are serious, so they're held to third line.</p>" }
      ],
      remember: ["2nd line: Augmentin, cefadroxil (Duricef), cephalexin (Keflex).", "3rd line: cipro (Cipro), levofloxacin (Levaquin); 2nd if severe beta-lactam allergy.", "FQ harms: tendon rupture, neuropathy, QT prolongation."],
      check: [
        Q("Which fluoroquinolone adverse effect is classic?", "Tendon rupture", ["Orange urine", "Pulmonary fibrosis", "Hyperkalemia"], "FQs weaken tendons, especially the Achilles."),
        Q("A woman with cystitis has a severe beta-lactam allergy and can't take first-line drugs. Choice?", "Ciprofloxacin (Cipro)", ["Cephalexin (Keflex)", "Amoxicillin-clavulanate (Augmentin)", "Cefadroxil (Duricef)"], "FQs become second line with severe beta-lactam allergy."),
        Q("Why is amoxicillin-clavulanate useful in some UTI patients?", "It can be used with lower kidney function", ["It is the most effective agent", "It treats pyelonephritis in pregnancy best", "It has no allergy risk"], "Nitrofurantoin can't be used with low CrCl; Augmentin can.")
      ],
      bank: [Q("What is the brand name of cephalexin?", "Keflex", ["Augmentin", "Levaquin", "Macrobid"], "Keflex is cephalexin.")] },

    { id: "phenazopyridine", title: "Phenazopyridine for the burn", goal: "Adjunctive care: more fluids and frequent voiding to reduce bacterial contact. Phenazopyridine (Pyridium, AZO) is a local bladder anesthetic that reduces dysuria, used for 2 days. It turns urine and tears orange; rare adverse effects are acute renal failure, hemolytic anemia and methemoglobinemia. It makes dipstick results unreliable, and orange urine is not blood.",
      pages: [
        { title: "Numbs the bladder", fig: { type: "flow", steps: ["Phenazopyridine (Pyridium, AZO)", "Local anesthetic in the urinary tract", "Less dysuria", "Short course (2 days)"], hi: 1 },
          html: "<p>It treats the <strong>symptom</strong>, not the infection. Always pair it with an antibiotic when there's a UTI.</p>" + std("It has no antibacterial effect, so it never replaces an antibiotic.") },
        { title: "This is not bloody urine", fig: { type: "slide", deck: D, n: 54 },
          html: "<p>Bright orange urine (and tears, which can stain contact lenses (std)) is expected. Warn the patient.</p>" },
        { title: "The rare dangers", fig: { type: "tiles", items: [["🫘", "Acute renal failure", "rare"], ["🩸", "Hemolytic anemia", "rare"], ["💙", "Methemoglobinemia", "rare"], ["🧪", "Unreliable dipstick", "the orange color interferes"]] },
          html: "<p>Get the urine test <strong>before</strong> the first dose if you can.</p>" }
      ],
      remember: ["Phenazopyridine (Pyridium, AZO): local bladder anesthetic for dysuria, 2-day course.", "Orange urine and tears; makes dipstick unreliable.", "Rare: acute renal failure, hemolytic anemia, methemoglobinemia."],
      check: [
        Q("A patient on Pyridium calls about orange urine. What do you tell her?", "It's an expected effect of the drug", ["Go to the ER for hematuria", "Stop all antibiotics", "It means kidney failure"], "Phenazopyridine colors urine orange."),
        Q("What does phenazopyridine do?", "Numbs the urinary tract to relieve dysuria", ["Kills E. coli", "Acidifies the urine to prevent stones", "Shrinks the prostate"], "It is a local anesthetic, not an antibiotic."),
        Q("Which test does phenazopyridine make unreliable?", "The urine dipstick", ["The CBC", "The basic metabolic panel", "A CT scan"], "Its color interferes with dipstick pads.")
      ],
      bank: [Q("Which rare blood effect can phenazopyridine cause?", "Methemoglobinemia", ["Thrombocytosis", "Polycythemia", "Hyperkalemia"], "The deck lists methemoglobinemia and hemolytic anemia.")] },

    { id: "imaging", title: "When to image", goal: "Healthy patients with cystitis or pyelonephritis need no imaging. Image at presentation for sepsis, suspected stone or obstruction, GFR ≤ 40, or complicating host factors (diabetes, pregnancy, immunocompromise, febrile male). Image anyone not responding to appropriate antibiotics within 72 hours (persistent fever or leukocytosis). Ultrasound: obstruction, retention, hydronephrosis; bladder ultrasound for post-void residual. CT abdomen/pelvis: stones, masses, infection; contrast CT for abscess, gas, parenchyma; non-contrast CT best for stones.",
      pages: [
        { title: "Image or not", fig: { type: "vs", a: ["No imaging", "good", ["Healthy patient", "Cystitis or routine pyelo"]], b: ["Image now", "bad", ["Sepsis", "Stone or obstruction suspected", "GFR ≤ 40", "Diabetes, pregnancy, immunocompromise, febrile male"]] },
          html: "<p>And image anyone <strong>still febrile or with a high WBC after 72 hours</strong> of appropriate antibiotics.</p>" },
        { title: "Which scan", fig: { type: "grid", cols: ["Study", "Best for"], rows: [["Kidney/bladder ultrasound", "obstruction, retention, hydronephrosis"], ["Bladder ultrasound", "post-void residual (retention)"], ["Contrast CT", "abscess, gas, parenchymal infection"], ["Non-contrast CT", "kidney stones"]], hiCol: 1 },
          html: "<p>CT of the abdomen and pelvis is preferred for stones, masses and infection.</p>" },
        { title: "Swollen with back-up", fig: { type: "slide", deck: D, n: 46 },
          html: "<p><strong>Hydronephrosis</strong>: a kidney swollen because urine can't drain. An infected, obstructed kidney is an emergency (std).</p>" },
        { title: "Not better at 72 hours", fig: { type: "slide", deck: D, n: 44 },
          html: "<p>This CT found a <strong>stone</strong> in the left kidney of a patient who wasn't improving on antibiotics.</p>" }
      ],
      remember: ["No imaging for healthy cystitis or routine pyelo.", "Image: sepsis, stone/obstruction, GFR ≤ 40, high-risk host, or no response at 72 h.", "US for obstruction/retention; contrast CT for abscess/gas; non-contrast CT for stones."],
      check: [
        Q("A healthy woman with pyelonephritis is improving on oral antibiotics. Imaging?", "Not needed", ["CT with contrast", "Renal ultrasound", "MRI"], "Routine cases don't need imaging."),
        Q("Still febrile with leukocytosis after 72 hours of the right antibiotic. Next?", "Imaging to look for a complication", ["Add phenazopyridine", "Discharge home", "Switch to nitrofurantoin"], "Failure at 72 hours suggests abscess or obstruction."),
        Q("Which study is best for suspected renal abscess or gas?", "Contrast CT", ["Non-contrast CT", "Bladder scan", "Plain X-ray"], "Contrast shows abscess and parenchyma.")
      ],
      bank: [Q("Which study best detects kidney stones?", "Non-contrast CT", ["Contrast CT", "Bladder ultrasound", "Urine culture"], "The deck names non-contrast CT for nephrolithiasis.")] },

    { id: "resistance", title: "Resistance and rules of thumb", goal: "Multidrug resistance = nonsusceptible to at least one agent in ≥ 3 antibiotic classes. Suspect MDR if, in the last 3 months: inpatient stay, an MDR gram-negative or fluoroquinolone-resistant Pseudomonas isolate, or use of a fluoroquinolone, TMP-SMX or broad-spectrum beta-lactam. Rules: de-escalate to a narrower drug when the culture allows; culture before antibiotics; check kidney function (low → avoid Macrobid); look at the last culture, especially in recurrent UTI; no nitrofurantoin or fosfomycin if early pyelo is a concern.",
      pages: [
        { title: "Reading a culture", fig: { type: "slide", deck: D, n: 41 },
          html: "<p>Result 1: <strong>E. coli > 100,000 CFU/mL</strong>, with a susceptibility panel (S = susceptible, R = resistant). Pick a drug the bug is susceptible to, as narrow as possible.</p>" },
        { title: "Suspect MDR", fig: { type: "tiles", items: [["🏥", "Inpatient stay", "last 3 months"], ["🦠", "MDR gram-negative isolate", "or FQ-resistant Pseudomonas"], ["💊", "Recent FQ, TMP-SMX or 3rd-gen cephalosporin", "last 3 months"]] },
          html: "<p>MDR = not susceptible to at least one drug in <strong>3 or more classes</strong>. Fosfomycin and pivmecillinam are options when MDR is a concern.</p>" },
        { title: "Rules of thumb", fig: { type: "flow", steps: ["Look at the last culture", "Culture before antibiotics", "Check kidney function", "Narrow when sensitivities return"], vertical: true },
          html: "<p>If the culture shows sensitivity to a <strong>narrower</strong> drug than the one you started, <strong>de-escalate</strong>.</p>" }
      ],
      remember: ["MDR: nonsusceptible to ≥ 1 drug in ≥ 3 classes.", "MDR risk (3 months): admission, MDR isolate, recent FQ/TMP-SMX/broad beta-lactam.", "De-escalate to the narrowest effective drug; check the last culture and kidney function."],
      check: [
        Q("A patient on ceftriaxone has E. coli sensitive to cephalexin. What now?", "De-escalate to the narrower drug", ["Add a second broad drug", "Continue ceftriaxone for 3 weeks", "Stop antibiotics"], "Narrowing limits resistance and side effects."),
        Q("Which history raises concern for an MDR UTI?", "Fluoroquinolone use in the last 3 months", ["A UTI 5 years ago", "Drinking cranberry juice", "Female sex"], "Recent broad antibiotics select resistant bacteria."),
        Q("Before prescribing for a recurrent UTI, what should you review first?", "The last culture and sensitivity", ["The patient's cholesterol", "A chest X-ray", "The ECG"], "Past cultures predict what will work.")
      ],
      bank: [Q("How is multidrug resistance defined?", "Nonsusceptible to at least one agent in 3 or more classes", ["Resistant to one drug", "Any Pseudomonas infection", "Allergy to penicillin"], "That is the deck's MDR definition.")] },

    { id: "recurrent", title: "Recurrent UTI", goal: "Recurrent UTI = ≥ 2 infections in 6 months or ≥ 3 in a year. Risks: chronic diarrhea or constipation, frequent sex, new or multiple partners, low fluid intake, diabetes, urethral or bladder diverticula, baths, wiping back to front. Habits: wipe front to back, void after sex, no bubble baths for children, 1.5 L water daily; cranberry, probiotics and vitamin C have mixed evidence. Prevent when it disrupts life: antibiotic prophylaxis (continuous or postcoital nitrofurantoin, TMP-SMX or cephalexin at low doses) or antibiotic-sparing methenamine hippurate (urinary antiseptic, turns to formaldehyde, no resistance) or vaginal estrogen for postmenopausal atrophic vaginitis. Reassess at 3-6 months. Refer to urology for anatomic abnormality, high post-void residual, painful bladder syndrome or neurologic cause.",
      pages: [
        { title: "How many is recurrent?", fig: { type: "vs", a: ["2 or more", "mid", ["in 6 months"]], b: ["3 or more", "mid", ["in 1 year"]], mid: "or" },
          html: "<p>Prevention is indicated when recurrent UTIs are <strong>interfering with the patient's life</strong>.</p>" },
        { title: "Everyday habits", fig: { type: "tiles", items: [["🧻", "Wipe front to back", "women"], ["🚽", "Void after sex", ""], ["🫧", "No bubble baths", "children"], ["💧", "1.5 L water a day", "everyone"]] },
          html: "<p>Cranberry, probiotics and vitamin C: <strong>mixed evidence</strong>.</p>" },
        { title: "Two kinds of prevention", fig: { type: "vs", a: ["Antibiotic prophylaxis", "mid", ["Nitrofurantoin (Macrobid), TMP-SMX (Bactrim), cephalexin (Keflex), low dose", "Continuous, or postcoital if UTIs follow sex", "Risk: side effects, resistance"]], b: ["Antibiotic-sparing", "good", ["Methenamine hippurate (Hiprex): urinary antiseptic", "Vaginal estrogen (Premarin cream) after menopause"]] },
          html: "<p>Methenamine becomes <strong>formaldehyde in the urine</strong> and doesn't breed resistance. Reassess either strategy at <strong>3-6 months</strong>.</p>" + std("Hiprex is the standard brand name for methenamine hippurate.") },
        { title: "After menopause", fig: { type: "slide", deck: D, n: 68 },
          html: "<p>Examine for <strong>atrophic vaginitis</strong> (dryness, pain with intercourse). Topical vaginal estrogen eases urgency and frequency and reduces recurrent UTIs from GU syndrome of menopause.</p>" }
      ],
      remember: ["Recurrent: ≥ 2 in 6 months or ≥ 3 in a year.", "Prophylaxis: low-dose nitrofurantoin, TMP-SMX or cephalexin, continuous or postcoital; reassess 3-6 months.", "Antibiotic-sparing: methenamine hippurate (Hiprex), vaginal estrogen after menopause."],
      check: [
        Q("A woman's UTIs only follow intercourse. Which prophylaxis fits?", "Postcoital antibiotic dosing", ["Continuous daily IV antibiotics", "Phenazopyridine daily", "No prevention is possible"], "Postcoital dosing targets the trigger."),
        Q("Which preventive drug doesn't contribute to antibiotic resistance?", "Methenamine hippurate (Hiprex)", ["Nitrofurantoin (Macrobid)", "TMP-SMX (Bactrim)", "Cephalexin (Keflex)"], "It's a urinary antiseptic, not an antibiotic."),
        Q("A 68-year-old with recurrent UTIs has vaginal dryness and dyspareunia. Prevention?", "Topical vaginal estrogen", ["Oral ciprofloxacin daily", "Bubble baths", "Phenazopyridine"], "Estrogen treats the atrophic vaginitis driving the UTIs.")
      ],
      bank: [Q("Which finding should prompt a urology referral in recurrent UTI?", "Elevated post-void residual", ["A single E. coli UTI", "Positive nitrite", "Dysuria"], "Retention is an anatomic or functional problem to evaluate.")] },

    { id: "not-uti", title: "When dysuria isn't a UTI", goal: "Dysuria differential: young women → vaginitis, STI, interstitial cystitis/painful bladder syndrome; older women → recurrent culture-negative dysuria may be GU syndrome of menopause; younger men → urethritis (STI); older men → prostatitis, BPH; less common: bladder stones, foreign bodies, pelvic floor pain, pelvic congestion, medication side effects. Urogynecology ('pelvic floor doctor') sees women only; urology sees both.",
      pages: [
        { title: "By who's in front of you", fig: { type: "grid", cols: ["Patient", "Think about"], rows: [["Young woman", "vaginitis, STI, interstitial cystitis"], ["Older woman", "GU syndrome of menopause"], ["Young man", "urethritis (STI)"], ["Older man", "prostatitis, BPH"], ["Anyone", "stones, foreign body, pelvic floor pain, drugs"]], hiCol: 1 },
          html: "<p>Culture-negative or recurrent dysuria is the cue to widen the differential.</p>" },
        { title: "A young man with burning", fig: { type: "patient", icon: "🧑", name: "Jordan, 22", line: "Dysuria and a clear urethral discharge a week after a new partner. No fever.", chips: [["Discharge", "yes", "bad"], ["Fever", "none", "good"]] },
          html: "<p>In a young man, dysuria is usually <strong>urethritis from an STI</strong>, not a bladder UTI.</p>" },
        { title: "Who to send her to", fig: { type: "slide", deck: D, n: 70 },
          html: "<p>Urogynecology, the 'pelvic floor doctor', sees <strong>women only</strong> (incontinence, prolapse, pelvic pain); urology sees <strong>men and women</strong>.</p>" }
      ],
      remember: ["Young women: vaginitis, STI, interstitial cystitis; older women: GU syndrome of menopause.", "Young men: urethritis (STI); older men: prostatitis, BPH.", "Urogynecology = women only; urology = both."],
      check: [
        Q("A 21-year-old man has dysuria and urethral discharge. Most likely cause?", "Urethritis from an STI", ["Simple cystitis", "BPH", "Pyelonephritis"], "Young men with dysuria usually have urethritis."),
        Q("A 70-year-old man has dysuria, weak stream and nocturia. Which diagnoses top the list?", "Prostatitis or BPH", ["Vaginitis", "Interstitial cystitis only", "Urethritis from an STI"], "Older men's dysuria often comes from the prostate."),
        Q("A 66-year-old woman has recurrent culture-negative dysuria. Consider what?", "GU syndrome of menopause", ["Acute pyelonephritis", "Gonorrhea in every case", "Kidney stone"], "Estrogen loss causes urinary symptoms without infection.")
      ],
      bank: [Q("Which specialty sees only female patients for pelvic floor problems?", "Urogynecology", ["Urology", "Nephrology", "General surgery"], "The deck calls urogynecology the pelvic floor doctor, women only.")] }
  ] };

  /* =============================== TIER 3 · THE WEEDS =============================== */
  T.units["t3|urinary-tract"] = { chunks: [
    { id: "catheter", title: "Catheters", goal: "Asymptomatic bacteriuria is very common with catheters; don't screen or treat it (no outcome benefit). Prevent CAUTI by avoiding unnecessary catheters, sterile placement and early removal; antibiotic-coated catheters and prophylactic antibiotics have no clear benefit. Symptomatic CAUTI: new or worse fever, rigors, altered mental status, unexplained malaise or lethargy, flank pain or CVA tenderness, acute hematuria, pelvic discomfort; or dysuria, frequency or suprapubic pain after the catheter is removed.",
      pages: [
        { title: "Three ways to prevent it", fig: { type: "flow", steps: ["Avoid unnecessary catheters", "Sterile technique to place", "Remove as soon as possible"], hi: 0 },
          html: "<p>No clear benefit from <strong>antibiotic-coated catheters</strong> or <strong>prophylactic antibiotics</strong>.</p>" },
        { title: "When a catheter patient is sick", fig: { type: "tiles", items: [["🌡️", "New or worse fever, rigors", ""], ["🧠", "Altered mental status", "or malaise with no other cause"], ["🫘", "Flank pain, CVA tenderness", ""], ["🩸", "Acute hematuria", "or pelvic discomfort"]] },
          html: "<p>After the catheter comes out, <strong>dysuria, frequency or suprapubic pain</strong> count too.</p>" },
        { title: "Bacteria alone isn't enough", fig: { type: "vs", a: ["Catheter + bacteria, no symptoms", "good", ["Don't screen", "Don't treat"]], b: ["Catheter + new fever, confusion", "bad", ["Symptomatic CAUTI", "Culture and treat"]] },
          html: "<p>Treating asymptomatic bacteriuria in catheter patients <strong>doesn't change outcomes</strong>.</p>" }
      ],
      remember: ["Don't screen or treat asymptomatic bacteriuria with a catheter.", "Prevent: avoid, sterile placement, remove early; no coated catheters or prophylaxis.", "Symptomatic CAUTI: fever, rigors, AMS, flank pain, hematuria, pelvic discomfort."],
      check: [
        Q("Which measure best prevents catheter-associated UTI?", "Removing the catheter as soon as possible", ["Antibiotic-coated catheters", "Daily prophylactic antibiotics", "Weekly urine cultures"], "Less catheter time means less infection."),
        Q("A catheterized patient develops new fever and confusion with no other source. What is it?", "Symptomatic catheter-associated UTI", ["Asymptomatic bacteriuria", "Normal for catheters", "Phenazopyridine reaction"], "New fever and AMS are CAUTI criteria."),
        Q("A long-term catheter patient's routine culture grows bacteria; no symptoms. Treat?", "No", ["Yes, with a fluoroquinolone", "Yes, IV antibiotics", "Replace the catheter and treat"], "Treatment doesn't change outcomes without symptoms.")
      ],
      bank: [Q("After catheter removal, which symptom suggests CAUTI?", "Suprapubic pain", ["Leg cramps", "Headache only", "Dry cough"], "Post-removal dysuria, frequency or suprapubic pain count.")] },

    { id: "pregnancy-why", title: "Why pregnancy invites UTIs", goal: "Progesterone relaxes urinary smooth muscle → ureteral dilation and stasis. The growing uterus compresses the bladder → less capacity, incomplete emptying. Normal pregnancy glycosuria feeds bacteria. Asymptomatic bacteriuria occurs at the usual rate, but untreated it often becomes symptomatic UTI and then pyelonephritis, risking low birth weight, preterm birth, preeclampsia and infant death. E. coli is still most common. Pyelonephritis: admit, IV 3rd-generation cephalosporin until afebrile ≥ 48 h and CVA tenderness resolves, then oral and home; test-of-cure culture 1-2 weeks after therapy.",
      pages: [
        { title: "Three changes", fig: { type: "flow", steps: ["Progesterone relaxes ureters", "Uterus squeezes the bladder", "Glycosuria feeds bacteria", "Stasis + infection"], hi: 3 },
          html: "<p>Hormonal and mechanical changes both cause <strong>stasis</strong>, and still urine grows bacteria.</p>" },
        { title: "Why we chase it", fig: { type: "flow", steps: ["Untreated asymptomatic bacteriuria", "Symptomatic UTI", "Pyelonephritis", "Preterm birth, low birth weight, preeclampsia"], hi: 2 },
          html: "<p>That chain is why every pregnant woman is screened and treated.</p>" },
        { title: "Mrs. Silva in hospital", fig: { type: "ladder", steps: [["Admit", "IV third-generation cephalosporin", "bad"], ["Afebrile ≥ 48 h, CVA tenderness gone", "switch to oral, discharge", "ok"], ["1-2 weeks after therapy", "test-of-cure urine culture", "good"]] },
          html: "<p>The <strong>test of cure</strong> is unique to pregnancy: prove the bacteria are gone.</p>" }
      ],
      remember: ["Pregnancy: progesterone dilates ureters, uterus compresses bladder, glycosuria.", "Untreated bacteriuria → UTI → pyelo → preterm birth, low birth weight, preeclampsia.", "Pyelo: IV 3rd-gen ceph until afebrile 48 h; test-of-cure culture 1-2 weeks after."],
      check: [
        Q("How does progesterone raise UTI risk in pregnancy?", "It relaxes ureteral smooth muscle, causing stasis", ["It kills vaginal flora", "It raises blood glucose", "It shrinks the bladder"], "Dilated ureters drain slowly."),
        Q("When can a pregnant woman with pyelonephritis switch to oral antibiotics?", "After 48 hours afebrile with resolved CVA tenderness", ["After the first IV dose", "Only after delivery", "When the culture first returns"], "The deck sets 48 hours afebrile as the switch point."),
        Q("What follow-up is done after treating pyelonephritis in pregnancy?", "A test-of-cure urine culture 1-2 weeks later", ["A renal biopsy", "A CT scan of the abdomen", "No follow-up is needed"], "It proves the infection is cleared.")
      ],
      bank: [Q("Which pregnancy complication can follow untreated pyelonephritis?", "Preterm birth", ["Gestational diabetes", "Placenta previa", "Hyperemesis"], "The deck lists preterm birth, low birth weight and preeclampsia.")] },

    { id: "older-adults", title: "UTI in older adults", goal: "Common in frail elders and dementia. Presentations are atypical (confusion, functional decline); fever is uncommon. Asymptomatic bacteriuria is so common that a dipstick alone is unreliable. Antibiotic choice is limited by kidney function; elders have more adverse effects: C. difficile, and AKI and hyperkalemia with TMP-SMX.",
      pages: [
        { title: "Confusion, not burning", fig: { type: "patient", icon: "👵", name: "Mrs. Okoye, 88", line: "Dementia. Two days of new confusion and not eating. No fever.", chips: [["Temp", "98.4 °F", "good"], ["Function", "declining", "bad"]] },
          html: "<p>In older adults, UTI may show up as <strong>confusion or functional decline</strong>, often without fever.</p>" },
        { title: "Why the dipstick misleads", fig: { type: "vs", a: ["Common finding", "mid", ["Asymptomatic bacteriuria is very common in elders"]], b: ["So", "bad", ["A positive dipstick alone proves little", "Look for real symptoms"]] },
          html: "<p>Treat a <strong>clinical</strong> UTI, not a lab value.</p>" },
        { title: "Drug cautions", fig: { type: "tiles", items: [["🫘", "Lower kidney function", "limits choices (e.g. no Macrobid if CrCl < 60)"], ["🦠", "C. difficile", "higher risk"], ["⚡", "TMP-SMX (Bactrim)", "AKI and hyperkalemia"]] },
          html: "<p>Elders are at greater risk of <strong>adverse effects</strong> from antibiotics.</p>" }
      ],
      remember: ["Elders: confusion or functional decline; fever uncommon.", "Asymptomatic bacteriuria is common, so the dipstick alone is unreliable.", "Kidney function limits drugs; C. diff risk; TMP-SMX → AKI, hyperkalemia."],
      check: [
        Q("How does a UTI often present in an 85-year-old with dementia?", "New confusion or functional decline", ["High fever with rigors", "Severe dysuria always", "Vaginal discharge"], "Atypical signs are common in elders."),
        Q("Why is a dipstick alone unreliable in older adults?", "Asymptomatic bacteriuria is very common", ["Their urine is too dilute", "Dipsticks don't work after 65", "Nitrite is always negative"], "Positive tests often reflect harmless colonization."),
        Q("Which risk of TMP-SMX is greater in older adults?", "AKI and hyperkalemia", ["Tendon rupture", "Orange urine", "Pulmonary fibrosis"], "Trimethoprim raises potassium and creatinine.")
      ],
      bank: [Q("Which GI infection risk rises with antibiotics in elders?", "C. difficile", ["H. pylori", "Hepatitis A", "Giardia"], "Antibiotics disrupt gut flora, letting C. diff grow.")] },

    { id: "children", title: "UTI in children", goal: "UTI is the most common bacterial infection in young children since vaccines; in a febrile young child with no other source, think UTI first (AAP). Infants: fever, irritability, poor feeding, failure to thrive; older children: fever, vomiting, flank pain. Collect by suprapubic aspiration (infants) or catheterization until a clean catch is possible; never a bag. Kids ≤ 5: evaluate within 72 h, shorter antibiotic courses, kidney/bladder ultrasound after the first febrile UTI, refer abnormalities, treat bowel and bladder dysfunction (constipation). Many children with UTI have vesicoureteral reflux, so image with a lower threshold.",
      pages: [
        { title: "Fever with no source", fig: { type: "patient", icon: "👶", name: "Baby Leo, 9 months", line: "Fever 102.8 °F for 2 days, fussy, feeding poorly. Ears, throat and lungs are clear.", chips: [["Temp", "102.8 °F", "bad"], ["Source", "none found", "bad"]] },
          html: "<p>In a febrile young child with <strong>no other focus</strong>, UTI is the first bacterial infection to consider.</p>" },
        { title: "How to get the urine", fig: { type: "ladder", steps: [["Infants", "suprapubic aspiration", "ok"], ["Until toilet-trained", "catheterization", "ok"], ["Older child", "midstream clean catch", "good"], ["Never", "bag collection", "bad"]] },
          html: "<p>Bag specimens are contaminated too often to trust.</p>" },
        { title: "Five and under", fig: { type: "tiles", items: [["⏱️", "Evaluate within 72 h", "of symptoms"], ["💊", "Shorter antibiotic courses", "for most"], ["🔊", "Kidney/bladder ultrasound", "after the first febrile UTI"], ["💩", "Treat constipation", "bowel and bladder dysfunction"]] },
          html: "<p>Refer to urology or nephrology for any urinary tract abnormality.</p>" },
        { title: "Look for reflux", fig: { type: "slide", deck: D, n: 86 },
          html: "<p>Many children with a UTI also have <strong>vesicoureteral reflux</strong>, a congenital backflow from bladder to kidney. Keep a <strong>lower threshold for imaging</strong>.</p>" }
      ],
      remember: ["Febrile young child, no source: think UTI.", "Collect by suprapubic aspiration or catheter; never a bag.", "≤ 5 years: ultrasound after first febrile UTI; treat constipation; watch for VUR."],
      check: [
        Q("How should urine be collected from a 10-month-old with suspected UTI?", "Catheterization or suprapubic aspiration", ["A urine bag", "A midstream clean catch", "Squeezing a wet diaper"], "Bag samples are too often contaminated."),
        Q("A 2-year-old has her first febrile UTI. Which imaging is recommended?", "Kidney and bladder ultrasound", ["CT with contrast", "No imaging ever", "MRI of the spine"], "Ultrasound after the first febrile UTI finds anatomic problems."),
        Q("Which bowel problem should be treated in children with UTIs?", "Constipation", ["Diarrhea only", "Hemorrhoids", "Lactose intolerance"], "Bowel and bladder dysfunction drives recurrence.")
      ],
      bank: [Q("Which congenital condition is common in children with UTI?", "Vesicoureteral reflux", ["Polycystic kidney disease", "Horseshoe kidney", "Hypospadias"], "Backflow carries bacteria to the kidney.")] },

    { id: "hematuria-history", title: "Hematuria: history and exam", goal: "Ask about color, past episodes and clots. Clues: colicky flank pain → stone; dysuria ± fever → culture; recent URI with low GFR, protein or casts → glomerulonephritis; B symptoms → cancer. Transient causes: menstruation, vigorous exercise, sex, recent instrumentation; repeat microscopic UA in 2-6 weeks. Exam: HTN + edema → nephrotic/renal disease; fever > 101 °F → pyelo or prostatitis; palpable kidney → tumor or hydronephrosis; palpable bladder → retention; abdominal mass → AAA; petechiae or rash → coagulopathy or vasculitis. Beets, rhubarb and food dyes color urine without RBCs.",
      pages: [
        { title: "The story points the way", fig: { type: "grid", cols: ["Symptom", "Think"], rows: [["Acute colicky flank pain", "kidney stone"], ["Dysuria ± fever", "UTI: send a culture"], ["Recent URI + low GFR, protein, casts", "glomerulonephritis"], ["B symptoms (weight loss, sweats)", "malignancy"]], hiCol: 1 },
          html: "<p>Also ask about the color, how often it has happened, and whether there are <strong>clots</strong>.</p>" },
        { title: "Maybe it's temporary", fig: { type: "tiles", items: [["🩸", "Menstruation", ""], ["🏃", "Vigorous exercise", "clears within days"], ["❤️", "Sexual activity", ""], ["🔧", "Recent instrumentation", "Foley"]] },
          html: "<p>If one fits, <strong>repeat the microscopic UA in 2-6 weeks</strong> to make sure the blood is gone.</p>" },
        { title: "Exam clues", fig: { type: "body", pins: [["skin", "petechiae, rash", "bad"], ["feet", "edema", "mid"], ["kidneyR", "palpable kidney", "bad"], ["bladder", "palpable bladder", "mid"]] },
          html: "<p>Petechiae or rash: coagulopathy or vasculitis. HTN with edema: renal disease. A palpable kidney: tumor or hydronephrosis. A palpable bladder: retention. Fever over 101 °F: pyelonephritis or prostatitis. An abdominal mass: AAA.</p>" },
        { title: "Red, but not blood", fig: { type: "vs", a: ["Red urine, RBCs on microscopy", "bad", ["True hematuria"]], b: ["Red urine, no RBCs", "good", ["Beets, rhubarb, food dyes", "Phenazopyridine (orange)"]] },
          html: "<p>That's why microscopic UA, not color, defines hematuria.</p>" }
      ],
      remember: ["History clues: colic = stone, dysuria = culture, URI + casts = GN, B symptoms = cancer.", "Transient causes: menses, exercise, sex, instrumentation: repeat UA in 2-6 weeks.", "Exam: edema/HTN, fever, palpable kidney/bladder, AAA, petechiae."],
      check: [
        Q("A runner has microscopic hematuria the day after a marathon. Next step?", "Repeat microscopic UA in a few weeks", ["Immediate cystoscopy", "CT urogram today", "Start antibiotics"], "Vigorous exercise is a transient cause."),
        Q("Hematuria with a recent URI, rising creatinine and RBC casts. Think?", "Glomerulonephritis", ["Kidney stone", "Bladder cancer", "Cystitis"], "URI with casts and low GFR points to the glomerulus."),
        Q("Red urine after eating beets; microscopy shows no RBCs. What is it?", "Food pigment, not hematuria", ["Gross hematuria", "Bladder cancer", "Rhabdomyolysis"], "No RBCs means no hematuria.")
      ],
      bank: [Q("Hematuria with petechiae on exam suggests what?", "Coagulopathy or vasculitis", ["Kidney stone", "Cystitis", "BPH"], "Skin bleeding points to a systemic cause.")] },

    { id: "hematuria-workup", title: "Hematuria: work-up by risk", goal: "Labs: confirm dipstick blood (≥ 1+) with microscopic UA (gold standard); BMP for kidney function; PT/PTT if on anticoagulants; CBC for anemia or infection. Urothelial cancer risk: smoking, older age (women ≥ 60, men ≥ 40), male sex, family history of bladder cancer, pelvic radiation, chemical or dye exposure. Upper tract by imaging, lower tract by cystoscopy: low risk → repeat UA in 6 months; intermediate → kidney/bladder ultrasound + cystoscopy; high → CT urography + cystoscopy. If UTI, repeat UA after treatment. Treat the cause.",
      pages: [
        { title: "Labs", fig: { type: "labs", title: "Hematuria labs", rows: [["Microscopic UA", "RBCs/HPF", "crit", "gold standard"], ["BMP", "creatinine", "ok", "kidney function"], ["PT / PTT", "if anticoagulated", "ok"], ["CBC", "anemia? infection?", "ok"]] },
          html: "<p>Anticoagulants don't explain hematuria away: the work-up still applies.</p>" + std("Bleeding on anticoagulants often unmasks an underlying lesion, so it still gets evaluated.") },
        { title: "Cancer risk factors", fig: { type: "tiles", items: [["🚬", "Smoking", "past or current"], ["🎂", "Age", "women ≥ 60, men ≥ 40"], ["♂️", "Male sex", ""], ["👪", "Family history", "bladder cancer"], ["☢️", "Pelvic radiation", ""], ["🎨", "Chemicals or dyes", "at work"]] },
          html: "<p>These decide how deep the work-up goes.</p>" },
        { title: "Work-up by risk", fig: { type: "ladder", steps: [["Low risk", "repeat UA in 6 months", "good"], ["Intermediate risk", "kidney/bladder ultrasound + cystoscopy", "ok"], ["High risk", "CT urography + cystoscopy", "bad"]] },
          html: "<p><strong>Imaging</strong> looks at the upper tract; <strong>cystoscopy</strong> looks at the bladder and urethra.</p>" },
        { title: "Looking inside", fig: { type: "slide", deck: D, n: 97 },
          html: "<p>A urologist passes a cystoscope through the urethra to see the bladder and rule out cancer in intermediate- and high-risk patients.</p>" }
      ],
      remember: ["Labs: microscopic UA, BMP, PT/PTT if anticoagulated, CBC.", "Risk: smoking, age (F ≥ 60, M ≥ 40), male, family history, pelvic radiation, dyes.", "Low: repeat UA 6 months; intermediate: US + cystoscopy; high: CT urography + cystoscopy."],
      check: [
        Q("A 68-year-old male smoker has microscopic hematuria. Work-up?", "CT urography plus cystoscopy", ["Repeat UA in 6 months only", "Reassurance", "Urine culture only"], "High risk needs upper and lower tract evaluation."),
        Q("Which test evaluates the bladder lining for cancer?", "Cystoscopy", ["Renal ultrasound", "BMP", "Urine culture"], "Cystoscopy directly sees the bladder and urethra."),
        Q("Which exposure raises urothelial cancer risk?", "Occupational dyes and chemicals", ["Cranberry juice", "High-fiber diet", "Swimming"], "Aromatic amines in dyes are bladder carcinogens.")
      ],
      bank: [Q("A patient's hematuria came with a UTI that was treated. What follow-up is needed?", "Repeat microscopic UA after the infection resolves", ["None", "Immediate cystoscopy", "Lifelong antibiotics"], "Persistent blood after cure needs work-up.")] },

    { id: "put-together", title: "Put it together", goal: "Place the patient on the spectrum (asymptomatic → simple → complicated/pyelo → urosepsis), then decide: treat or not, culture or not, which drug (first line for cystitis; FQ for complicated; safe list in pregnancy), outpatient or admit, image or not. Special groups: pregnancy (screen, treat, safe drugs), catheters (don't treat colonization), elders (atypical), children (catheter sample, ultrasound). Hematuria: confirm with microscopy, find the cause, evaluate cancer risk.",
      pages: [
        { title: "Four quick cases", fig: { type: "grid", cols: ["Patient", "Plan"], rows: [["25 F, dysuria, + dipstick, no fever", "first-line oral drug, no culture"], ["35 F, fever, CVA tenderness, tolerating PO", "culture, oral FQ, follow-up"], ["Pregnant, bacteriuria, no symptoms", "treat: cephalexin, nitrofurantoin, amoxicillin"], ["80 M, Foley, bacteria, no symptoms", "no treatment"]], hiCol: 1 },
          html: "<p>Each step comes from one rule you've learned.</p>" },
        { title: "Admit or not", fig: { type: "tiles", items: [["🤮", "Intractable vomiting", "admit"], ["🔥", "Sepsis or urosepsis", "admit"], ["🪨", "Kidney stone", "admit"], ["🤰", "Pregnant with pyelo", "admit"], ["↩️", "Failed outpatient therapy", "admit"]] },
          html: "<p>Everyone else who is healthy and tolerating oral intake can go home with close follow-up.</p>" },
        { title: "Drug picker", fig: { type: "grid", cols: ["Situation", "Avoid"], rows: [["CrCl < 60", "nitrofurantoin"], ["Hyperkalemia", "TMP-SMX"], ["Early pyelonephritis", "nitrofurantoin, fosfomycin"], ["Pregnancy", "fluoroquinolones, tetracyclines"], ["Tendon problems, long QT", "fluoroquinolones"]], hiCol: 1 },
          html: "<p>Contraindications drive most UTI drug questions.</p>" }
      ],
      remember: ["Place on the spectrum, then decide treatment, culture, drug, setting, imaging.", "Avoid: Macrobid with CrCl < 60 or early pyelo; Bactrim with high K⁺; FQs in pregnancy.", "Special groups: pregnancy, catheters, elders, children each have their own rules."],
      check: [
        Q("A 30-year-old woman: dysuria, positive LE and nitrite, no fever, CrCl normal, K⁺ normal. Best treatment?", "Nitrofurantoin (Macrobid)", ["IV ceftriaxone", "Levofloxacin for 14 days", "No treatment"], "Simple cystitis takes a first-line oral drug."),
        Q("A patient with pyelonephritis is vomiting everything. Plan?", "Admit for IV antibiotics", ["Oral ciprofloxacin at home", "Fosfomycin single dose", "Phenazopyridine only"], "Intractable vomiting is an admission criterion."),
        Q("A man, 58, with simple cystitis and K⁺ 5.6. Which drug should be avoided?", "TMP-SMX (Bactrim DS)", ["Nitrofurantoin (Macrobid)", "Cephalexin (Keflex)", "Fosfomycin (Monurol)"], "TMP-SMX worsens hyperkalemia.")
      ],
      bank: [Q("Which UTI patients get a culture even with typical cystitis?", "Pregnant women and adult men", ["Young women with a positive dipstick", "Nobody", "Only children under 1"], "Pregnancy and male sex are culture indications.")] }
  ] };
}());
