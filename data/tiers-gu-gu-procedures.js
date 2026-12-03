/* GU Tiers: GU Procedures (Gardner: catheters, CBI, suprapubic catheters, cystoscopy, ureteral stents, nephrostomy tubes, VCUG,
   ileal conduit, renal Lasix scan, renal biopsy, anatomy vs function; 44 slides), all three tiers, story format.
   Facts follow source-material/text/gu-procedures.md; anything not on the slides is marked "(standard teaching)".
   No statistics are tested. Chunk ids are progress keys and question order is too: never rename a chunk, only append pages and questions. */
(function () {
  "use strict";
  var T = window.GU_TIERS;
  if (!T) return;
  function Q(prompt, answer, wrong, why) { return { prompt: prompt, answer: answer, wrong: wrong, why: why }; }
  function hy(x) { return '<div class="box-hy"><span class="lbl">Key idea</span>' + x + "</div>"; }
  function mn(x) { return '<div class="box-mnemonic"><span class="lbl">Memory hook</span>' + x + "</div>"; }
  function std(x) { return '<div class="box-fix"><span class="lbl">Standard teaching</span>' + x + "</div>"; }
  var D = "proc";

  /* =============================== TIER 1 · FOUNDATIONS =============================== */
  T.units["t1|gu-procedures"] = { chunks: [
    { id: "foley-why", title: "Why place a Foley?", goal: "Indwelling (Foley) catheters drain the bladder or track urine output. Four groups of indications: monitoring (critically ill UOP, during surgery), 'I can't pee' (GU/adjacent surgery, retention, clot hematuria, neurogenic bladder), hygiene (immobilized, sacral/perineal wounds with incontinence, end-of-life comfort, refractory incontinence), therapy (intravesical chemo for bladder cancer, post-op clot irrigation). They're overused: review the need daily and consider alternatives (condom catheter, peri-wick, suprapubic, intermittent cath).",
      pages: [
        { title: "Meet Mr. Grant", fig: { type: "patient", icon: "👴", name: "Mr. Grant, 79", line: "Admitted for pneumonia. A Foley was placed in the ED 'for convenience'. Now day 4; he can walk to the bathroom.", chips: [["Day", "4", "bad"], ["Walking", "yes", "good"]] },
          html: "<p>Catheters are useful, but <strong>too often placed without a real indication</strong> or left in longer than needed. Mr. Grant's has no reason to stay.</p>" },
        { title: "Four reasons", fig: { type: "tiles", items: [["📊", "Monitoring", "hourly UOP in ICU; during surgery"], ["🚫", "\"I can't pee\"", "retention, clots, neurogenic bladder, GU surgery"], ["🧼", "Hygiene", "immobile, perineal wounds, end of life"], ["💧", "Therapy", "intravesical chemo; clot irrigation"]] },
          html: "<p>Each indication fits one of these four buckets." + mn("<strong>M</strong>onitor, <strong>C</strong>an't pee, <strong>H</strong>ygiene, <strong>T</strong>herapy.") + "</p>" },
        { title: "The parts", fig: { type: "slide", deck: D, n: 4 },
          html: "<p>A Foley has a <strong>drainage port</strong>, a <strong>balloon port</strong> (the balloon holds it in the bladder) and its size in <strong>French</strong>. A 3-way catheter adds an irrigation channel.</p>" },
        { title: "Alternatives", fig: { type: "slide", deck: D, n: 3 },
          html: "<p>Before (and every day after) placing a Foley, consider an <strong>external (condom) catheter or peri-wick</strong>, <strong>intermittent straight cath</strong>, or a <strong>suprapubic catheter</strong>.</p>" }
      ],
      remember: ["Indications: monitoring, can't pee, hygiene, therapy.", "Overused: reassess the need every day.", "Alternatives: condom catheter/peri-wick, intermittent cath, suprapubic."],
      check: [
        Q("Which is an appropriate indication for an indwelling urinary catheter?", "Urinary retention", ["Patient convenience", "Routine admission for pneumonia", "Mild stress incontinence on day 1"], "Retention is in the 'I can't pee' group."),
        Q("How often should the need for an inpatient Foley be reassessed?", "Every day", ["Every week", "Only at discharge", "Never once placed"], "Daily review reduces complications."),
        Q("Which is an alternative to an indwelling urethral catheter?", "An external (condom) catheter", ["A nephrostomy tube", "An ileal conduit", "A ureteral stent"], "External catheters, intermittent cath and suprapubic tubes are alternatives.")
      ],
      bank: [Q("A hospice patient is incontinent and uncomfortable with frequent changes. Is a Foley reasonable?", "Yes, for comfort at end of life", ["No, never in hospice", "Only with a nephrostomy", "Only if retention is proven"], "End-of-life comfort is a listed hygiene indication.")] },

    { id: "foley-risks", title: "When a Foley goes wrong", goal: "The only absolute contraindication to a urethral catheter is urethral injury (usually pelvic trauma); blood at the meatus or gross hematuria after trauma are clues. Relative: urethral stricture, recent urethral or bladder surgery, artificial sphincter. Complications: infection (most common), balloon malfunction or inflation in the urethra, obstruction, bleeding, false passages. If urethral injury: consult urology; suprapubic catheter or cystoscopic placement. Remove it when no longer needed.",
      pages: [
        { title: "A trauma patient", fig: { type: "body", pins: [["genitals", "blood at the meatus", "bad"], ["bones", "pelvic fracture", "bad"]] },
          html: "<p>A motorcyclist has a <strong>pelvic fracture</strong> and <strong>blood at the urethral meatus</strong>. Don't pass a urethral catheter: suspect <strong>urethral injury</strong>, the only absolute contraindication.</p>" },
        { title: "What can go wrong", fig: { type: "ladder", steps: [["Infection", "MOST COMMON", "bad"], ["Balloon problems", "won't deflate; inflated in the urethra", "mid"], ["Obstruction", "", "ok"], ["Bleeding, false passage", "", "ok"]] },
          html: "<p>Every catheter-day adds infection risk, which is why the first rule is <strong>remove it when it's no longer needed</strong>." + std("Inflating the balloon in the urethra injures it; confirm urine flow before inflating.") + "</p>" },
        { title: "If the urethra is hurt", fig: { type: "flow", steps: ["Suspected urethral injury", "Consult urology", "Suprapubic catheter", "OR cystoscopic placement"], hi: 1 },
          html: "<p>Urology can place a catheter <strong>under direct vision</strong> or bypass the urethra with a suprapubic tube.</p>" }
      ],
      remember: ["Only absolute contraindication: urethral injury (blood at meatus after pelvic trauma).", "Most common complication: infection.", "Injury → urology: suprapubic or cystoscopic placement; remove catheters ASAP."],
      check: [
        Q("What is the only absolute contraindication to urethral catheterization?", "Urethral injury", ["Urinary retention", "Bladder cancer", "Obesity"], "Passing a catheter can worsen the tear."),
        Q("What is the most common complication of an indwelling catheter?", "Infection", ["Bladder perforation", "Kidney stones", "Hyperkalemia"], "Catheters give bacteria a path into the bladder."),
        Q("A patient with a pelvic fracture has blood at the meatus. What should you do instead of placing a Foley?", "Consult urology", ["Force a larger catheter", "Use a Coudé tip blindly", "Place a nephrostomy tube"], "Urology can place a suprapubic or cystoscopic catheter.")
      ],
      bank: [Q("Which is a RELATIVE contraindication to a urethral catheter?", "Urethral stricture", ["Urinary retention", "Need for UOP monitoring", "Clot hematuria"], "Strictures, recent surgery and artificial sphincters are relative.")] },

    { id: "uo-orders", title: "Writing the urine output order", goal: "In critically ill patients, order urine output from hourly up to every shift; NEVER order q day or q 24 h urine output. The order must fit the nurse-to-patient ratio, and hourly UOP requires a catheter in the bladder (a measuring device).",
      pages: [
        { title: "A septic patient", fig: { type: "monitor", bp: "86/50", hr: 118, uo: "?", extra: [["Lactate", "4.1", "mmol/L"]] },
          html: "<p>You need to know <strong>every hour</strong> whether fluids are restoring her kidney perfusion. That means an <strong>hourly UOP order</strong> and a <strong>catheter</strong> to measure it.</p>" },
        { title: "Good and bad orders", fig: { type: "vs", a: ["Good orders", "good", ["Urine output q1h (Foley in place)", "Urine output q4h", "Urine output q shift"]], b: ["Bad orders", "bad", ["Urine output q day", "Urine output q24h", "q1h UOP with no catheter"]], mid: "vs" },
          html: "<p>A once-a-day total hides a crisis for 23 hours. Match the frequency to the <strong>nurse:patient ratio</strong> (hourly works in the ICU, not on a busy floor).</p>" + hy("If you order hourly UOP, you must have a <strong>catheter in the bladder</strong>.") }
      ],
      remember: ["UOP orders: from q1h to q shift.", "Never q day or q24h.", "Match nurse ratio; q1h requires a catheter."],
      check: [
        Q("Which urine output order should NEVER be written?", "Urine output every 24 hours", ["Urine output every hour", "Urine output every 4 hours", "Urine output every shift"], "A daily total hides problems for too long."),
        Q("What is required to order hourly urine output?", "A catheter in the bladder", ["A nephrostomy tube", "A daily weight", "A 24-hour urine jug only"], "Hourly measurement needs a measuring device."),
        Q("Why must the UOP order fit the nurse-to-patient ratio?", "Nurses must be able to actually measure it", ["It changes the urine color", "It lowers infection risk", "It is a billing rule"], "An hourly order on a busy floor won't be done.")
      ],
      bank: [Q("Why do surgeons place a Foley for long or laparoscopic procedures?", "To assess fluid status and prevent bladder overdistention", ["To prevent kidney stones", "To treat bladder cancer", "To measure PSA"], "Both are monitoring indications.")] },

    { id: "suprapubic", title: "Suprapubic catheters", goal: "Placed through the abdominal wall into the bladder, during another surgery or percutaneously. Advantages over a chronic urethral catheter: no urethral trauma or stricture, less catheter-associated bacteriuria (at least temporarily), often higher satisfaction, allows attempts at normal voiding without recatheterization, interferes less with sexual activity.",
      pages: [
        { title: "Meet Mr. Ellis", fig: { type: "patient", icon: "👨‍🦽", name: "Mr. Ellis, 45", line: "Spinal cord injury with a neurogenic bladder. Chronic urethral Foley; repeated urethral irritation.", chips: [["Catheter", "long-term", "bad"]] },
          html: "<p>For a <strong>long-term</strong> catheter, a suprapubic tube spares the urethra.</p>" },
        { title: "Through the belly wall", fig: { type: "slide", deck: D, n: 18 },
          html: "<p>Ultrasound confirms a <strong>full bladder</strong> and <strong>no bowel</strong> in the path; then a trocar passes just above the pubic symphysis into the bladder.</p>" },
        { title: "Why it's better long-term", fig: { type: "tiles", items: [["🛡️", "Spares the urethra", "no trauma or stricture"], ["🦠", "Less bacteriuria", "at least for a while"], ["🚽", "Can try to void", "no recatheterizing"], ["❤️", "Less in the way", "sexual activity, comfort"]] },
          html: "<p>Patients are often <strong>more satisfied</strong> than with a chronic urethral catheter.</p>" }
      ],
      remember: ["SP catheter: through the abdominal wall into the bladder.", "No urethral trauma/stricture; less bacteriuria.", "Allows voiding trials; less interference with sex."],
      check: [
        Q("What is an advantage of a suprapubic catheter over a chronic urethral catheter?", "It avoids urethral trauma and stricture", ["It never gets infected", "It measures GFR", "It removes kidney stones"], "It bypasses the urethra entirely."),
        Q("Before percutaneous suprapubic placement, what does ultrasound confirm?", "A full bladder and no overlying bowel", ["Normal kidney size", "Prostate volume", "Ureteral reflux"], "This prevents bowel injury."),
        Q("Why does a suprapubic catheter allow voiding trials?", "The urethra stays free, so no recatheterization is needed", ["It is removed each time", "It blocks the urethra", "It drains the kidney directly"], "The patient can attempt to void around it.")
      ],
      bank: [Q("Where does a suprapubic catheter enter the bladder?", "Through the abdominal wall above the pubic symphysis", ["Through the back into the renal pelvis", "Through the urethra", "Through the rectum"], "It's placed suprapubically.")] },

    { id: "cystoscopy", title: "Cystoscopy: looking inside", goal: "Direct visualization of the urethra and bladder, often to work up hematuria; usually an outpatient procedure by the urologist with a flexible or rigid scope. Saline distends the bladder and the walls are inspected on a screen. It can evacuate clots, remove polyps and bladder stones, biopsy lesions and dilate strictures. Typically 5-10 minutes.",
      pages: [
        { title: "Meet Ms. Ruiz", fig: { type: "patient", icon: "👩", name: "Ms. Ruiz, 63", line: "Painless gross hematuria twice, negative culture, former smoker.", chips: [["Hematuria", "gross", "bad"], ["Culture", "negative", "ok"]] },
          html: "<p>Hematuria work-up means <strong>looking inside</strong>: cystoscopy.</p>" },
        { title: "How it's done", fig: { type: "slide", deck: D, n: 20 },
          html: "<p>The scope passes through the urethra (examining it) into the bladder. <strong>Sterile saline</strong> distends the bladder so every wall can be inspected; images show on a <strong>video screen</strong>.</p>" },
        { title: "What it can do", fig: { type: "tiles", items: [["👀", "See", "urethra + bladder walls"], ["🧽", "Evacuate clots", ""], ["✂️", "Remove", "polyps, bladder stones"], ["🔬", "Biopsy", "masses, ulcers"], ["↔️", "Dilate", "urethral strictures"]] },
          html: "<p>A typical procedure takes <strong>5-10 minutes</strong>.</p>" }
      ],
      remember: ["Directly visualizes urethra + bladder; key for hematuria.", "Saline distends the bladder; image on screen.", "Can evacuate clots, remove polyps/stones, biopsy, dilate strictures."],
      check: [
        Q("What is a common reason to perform cystoscopy?", "Work-up of hematuria", ["Measuring GFR", "Checking kidney blood flow", "Treating hyperkalemia"], "It directly visualizes the source in the bladder."),
        Q("What is instilled into the bladder during cystoscopy?", "Sterile saline", ["Contrast dye only", "Air", "Lidocaine solution"], "Saline distends the bladder to inspect the walls."),
        Q("Which can be done during cystoscopy?", "Biopsy of a bladder mass", ["Removal of a kidney", "Kidney transplant", "Renal artery stenting"], "Lesions can be biopsied through the scope.")
      ],
      bank: [Q("Who usually performs cystoscopy, and where?", "A urologist, often as an outpatient", ["A nephrologist, always in the ICU", "A radiologist under CT only", "A cardiologist in the cath lab"], "It's a common outpatient urology procedure.")] },

    { id: "stent-vs-pcn", title: "Relieving a blocked ureter", goal: "A blocked ureter (stone, tumor, pregnancy, abscess, fibrosis, clots) dilates the kidney above it (hydronephrosis) and the kidney starts to lose function. Two fixes: a ureteral stent placed from below at cystoscopy (soft tube from renal pelvis to bladder), or a percutaneous nephrostomy (PCN) tube placed through the back into the renal pelvis to drain the kidney, lower infection risk, and allow a later procedure to relieve the obstruction.",
      pages: [
        { title: "The blocked kidney", fig: { type: "tract", sex: "f", block: "left", stone: ["left"] },
          html: "<p>A stone blocks the left ureter. Urine backs up, the kidney swells (<strong>hydronephrosis</strong>) and begins to <strong>lose function</strong>.</p>" },
        { title: "From below: the stent", fig: { type: "slide", deck: D, n: 22 },
          html: "<p>A <strong>ureteral stent</strong> is a soft tube placed at <strong>cystoscopy</strong> (general anesthesia) over a guidewire up to the renal pelvis, letting urine reach the bladder <strong>despite a partial obstruction</strong>.</p>" },
        { title: "From the back: the PCN", fig: { type: "slide", deck: D, n: 25 },
          html: "<p>A <strong>percutaneous nephrostomy tube</strong> goes through the back into the renal pelvis and drains urine to a bag. It <strong>decompresses</strong> the kidney, lowers infection risk, and buys time for a procedure to fix the obstruction.</p>" + std("A PCN is preferred when the patient is septic or the ureter can't be passed from below.") }
      ],
      remember: ["Obstruction → hydronephrosis → loss of function.", "Ureteral stent: from below at cystoscopy, pelvis to bladder.", "PCN: through the back into the renal pelvis; drains, lowers infection, bridges to a fix."],
      check: [
        Q("What is the main use of a percutaneous nephrostomy tube?", "Decompressing an obstructed kidney", ["Measuring urine output in the ICU", "Treating bladder cancer", "Diagnosing reflux"], "It drains urine above the blockage."),
        Q("How is a ureteral stent usually placed?", "At cystoscopy, over a guidewire to the renal pelvis", ["Through the back into the kidney", "Through the abdominal wall into the bladder", "By swallowing it"], "It's placed from below."),
        Q("What happens to a kidney above an untreated ureteral obstruction?", "It dilates and loses function", ["It shrinks immediately", "It makes more urine", "Nothing changes"], "Hydronephrosis damages the kidney.")
      ],
      bank: [Q("A pregnant woman has a severely obstructed ureter and fever. Which procedure drains the kidney through the back?", "Percutaneous nephrostomy", ["Ileal conduit", "Cystoscopy alone", "VCUG"], "Pregnancy is a listed cause of obstruction treated with PCN.")] },

    { id: "renal-biopsy", title: "Renal biopsy: a core of kidney", goal: "Done by interventional radiology: ultrasound localizes the kidney and a core of tissue is taken under local anesthesia. Major complication: bleeding, so bedrest for 6-8 hours afterward. Indications: proteinuria 1-2 g/day (unless DM or HTN), new idiopathic nephrotic syndrome, acute nephritic syndrome, AKI without an identifiable cause.",
      pages: [
        { title: "Under ultrasound", fig: { type: "slide", deck: D, n: 37 },
          html: "<p>The patient lies prone; <strong>ultrasound</strong> finds the best site and a needle takes a <strong>core of tissue</strong> after local anesthesia.</p>" },
        { title: "Who needs one", fig: { type: "tiles", items: [["🫧", "Proteinuria 1-2 g/day", "unless DM or HTN explains it"], ["💧", "New nephrotic syndrome", "idiopathic"], ["🩸", "Acute nephritic syndrome", ""], ["❓", "Unexplained AKI", ""]] },
          html: "<p>Biopsy is for when the <strong>cause is unknown</strong> and knowing it changes treatment.</p>" },
        { title: "The big risk", fig: { type: "slide", deck: D, n: 38 },
          html: "<p><strong>Bleeding</strong> is the major complication (a perinephric hematoma on CT). Patients stay on <strong>bedrest for 6-8 hours</strong>. Infection and other-organ injury are very rare.</p>" }
      ],
      remember: ["IR, ultrasound-guided core under local anesthesia.", "Major risk: bleeding → bedrest 6-8 hours.", "Indications: proteinuria 1-2 g/d (no DM/HTN), new nephrotic, acute nephritic, unexplained AKI."],
      check: [
        Q("What is the major complication of a percutaneous renal biopsy?", "Bleeding", ["Kidney stones", "Hyperkalemia", "Urethral stricture"], "The kidney is very vascular."),
        Q("How long should a patient stay on bedrest after renal biopsy?", "6-8 hours", ["10 minutes", "1 week", "No bedrest is needed"], "Bedrest minimizes bleeding."),
        Q("Which patient is an indication for renal biopsy?", "New idiopathic nephrotic syndrome", ["Known diabetic nephropathy", "A simple kidney stone", "Uncomplicated cystitis"], "Biopsy finds the cause when it's unclear.")
      ],
      bank: [Q("A patient has AKI with no identifiable cause after work-up. What test can establish the diagnosis?", "Renal biopsy", ["VCUG", "Cystoscopy", "Ileal conduit"], "Unexplained AKI is a listed indication.")] }
  ] };

  /* =============================== TIER 2 · STANDARD DETAILS =============================== */
  T.units["t2|gu-procedures"] = { chunks: [
    { id: "cbi", title: "Continuous bladder irrigation", goal: "CBI uses a 3-way catheter and sterile saline to flush the bladder so clots don't obstruct outflow in a patient with frank hematuria (e.g., after surgery). Urine output can't be measured reliably during CBI. The irrigation can be clamped so the catheter works like a normal Foley. The patient can't feel it.",
      pages: [
        { title: "After a prostate surgery", fig: { type: "patient", icon: "👨‍🦳", name: "Mr. Lee, 70", line: "Day 1 after a transurethral prostate resection. Red urine with clots.", chips: [["Urine", "frank blood", "bad"], ["Clots", "yes", "bad"]] },
          html: "<p>Clots can <strong>block the catheter</strong> and the bladder outlet. The fix is to keep washing them out.</p>" },
        { title: "Three ways in and out", fig: { type: "slide", deck: D, n: 10 },
          html: "<p>A <strong>3-way catheter</strong>: one port for the balloon, one to bring <strong>sterile saline in</strong>, one to drain it out with the blood.</p>" },
        { title: "The rules", fig: { type: "tiles", items: [["📏", "No reliable UOP", "saline mixes with urine"], ["🔒", "Can be clamped", "then works like a Foley"], ["😌", "Painless", "looks worse than it feels"]] },
          html: "<p>Because irrigant and urine drain together, <strong>urine output can't be measured reliably</strong>." + std("UOP can be estimated as drained volume minus irrigant infused.") + "</p>" }
      ],
      remember: ["CBI: 3-way catheter + sterile saline flushes clots.", "For frank hematuria with clots.", "UOP unreliable; can clamp; patient can't feel it."],
      check: [
        Q("What kind of catheter is used for continuous bladder irrigation?", "A 3-way catheter", ["A straight catheter", "A condom catheter", "A nephrostomy tube"], "The third channel carries the irrigation fluid."),
        Q("Why is CBI used?", "To keep clots from obstructing outflow in frank hematuria", ["To measure hourly urine output", "To treat UTI", "To dissolve kidney stones"], "Flushing prevents clot retention."),
        Q("What can't be measured reliably during CBI?", "Urine output", ["Heart rate", "Blood pressure", "Temperature"], "Irrigant mixes with urine in the bag.")
      ],
      bank: [Q("What fluid is used for continuous bladder irrigation?", "Sterile saline", ["Dextrose 50%", "Contrast dye", "Tap water"], "Sterile saline flushes the bladder.")] },

    { id: "tricks", title: "When the catheter won't pass", goal: "Tricks: a Coudé-tip catheter (angled tip that follows the curve of the male urethra past an enlarged prostate), cystoscopy with placement over a guidewire, or a suprapubic catheter. Relative contraindications: urethral stricture, recent urethral/bladder surgery, artificial sphincter. Remove any catheter as soon as it's no longer needed.",
      pages: [
        { title: "Stuck at the prostate", fig: { type: "tract", sex: "m", hi: ["prostate", "urethra"] },
          html: "<p>Mr. Grant's nurse can't pass a straight Foley: it catches at his <strong>enlarged prostate</strong>.</p>" },
        { title: "The Coudé tip", fig: { type: "slide", deck: D, n: 15 },
          html: "<p>A <strong>Coudé</strong> catheter has an <strong>angled tip</strong> that rides up and over the prostate." + std("Why the bend helps, and that the tip points up (12 o'clock) on insertion.") + "</p>" },
        { title: "Escalate", fig: { type: "ladder", steps: [["1", "Coudé-tip catheter", "ok"], ["2", "Cystoscopy + placement over a guidewire", "mid"], ["3", "Suprapubic catheter", "bad"]] },
          html: "<p>Each step brings in more help (usually urology). And remember: <strong>remove it when it's no longer needed</strong>, reviewed daily.</p>" }
      ],
      remember: ["Coudé tip: angled to pass an enlarged prostate.", "Then cystoscopy over a guidewire, or suprapubic.", "Relative CI: stricture, recent urethral/bladder surgery, artificial sphincter."],
      check: [
        Q("A Foley won't pass in an older man with BPH. Which catheter is designed for this?", "A Coudé-tip catheter", ["A smaller straight catheter forced harder", "A nephrostomy tube", "A condom catheter"], "The angled tip follows the urethra over the prostate."),
        Q("Which is a relative contraindication to urethral catheterization?", "An artificial urinary sphincter", ["Retention", "Need for UOP", "End-of-life care"], "Strictures, recent surgery and sphincters are relative."),
        Q("If a Coudé fails, how can urology place a urethral catheter?", "Cystoscopy and placement over a guidewire", ["Through the back", "Through the rectum", "By VCUG"], "The scope lets them see the path.")
      ],
      bank: [Q("When should an indwelling catheter be removed?", "As soon as it's no longer needed", ["After exactly 30 days", "Only at discharge", "Never in older adults"], "Daily review drives early removal.")] },

    { id: "sp-technique", title: "Placing a suprapubic catheter", goal: "Percutaneous placement: sterile technique, local anesthesia (± sedation), ultrasound to confirm a distended bladder and no overlying bowel. Seldinger technique: needle into the bladder with urine aspirated, guidewire through the needle, needle out, dilator over the wire, catheter in. Or placed intraoperatively with another surgery.",
      pages: [
        { title: "Seldinger, step by step", fig: { type: "slide", deck: D, n: 17 },
          html: "<p>Needle in (urine confirms the bladder), <strong>guidewire</strong> through it, needle out, <strong>dilator</strong> to widen the track, then the catheter over the wire.</p>" },
        { title: "The same idea everywhere", fig: { type: "flow", steps: ["Needle + confirm (urine)", "Guidewire through needle", "Remove needle, dilate", "Tube over the wire"], hi: 1 },
          html: "<p>The <strong>Seldinger technique</strong> is used for suprapubic catheters and nephrostomy tubes alike (and central lines)." + std("Central lines use it too.") + "</p>" },
        { title: "Before the needle", fig: { type: "tiles", items: [["🧤", "Sterile technique", ""], ["💉", "Local anesthesia", "± sedation"], ["🔊", "Ultrasound", "bladder full, bowel clear"]] },
          html: "<p>A <strong>full</strong> bladder pushes bowel out of the way; an empty one invites bowel injury.</p>" }
      ],
      remember: ["Sterile, local ± sedation, ultrasound first.", "US: bladder distended, no bowel in the path.", "Seldinger: needle → wire → dilate → catheter."],
      check: [
        Q("In the Seldinger technique, what passes through the needle before it's removed?", "A guidewire", ["The catheter balloon", "Contrast only", "A scalpel"], "The wire holds the track."),
        Q("Why must the bladder be full before percutaneous suprapubic placement?", "It lifts the bladder up and pushes bowel away", ["It makes the urine sterile", "It lowers blood pressure", "It shrinks the prostate"], "A distended bladder is a safe target."),
        Q("What confirms the needle is in the bladder during SP placement?", "Aspiration of urine", ["Aspiration of blood", "Patient feels pain", "A drop in heart rate"], "Urine return confirms position.")
      ],
      bank: [Q("Besides percutaneously, when else can a suprapubic catheter be placed?", "Intraoperatively during another surgery", ["During a VCUG", "During a Lasix scan", "Only at autopsy"], "It can be placed in the OR with another procedure.")] },

    { id: "cysto-detail", title: "Flexible vs rigid cystoscopy", goal: "Flexible cystoscopy: dorsal lithotomy position, anesthetic gel to numb the urethra, outpatient. Rigid cystoscopy: requires general anesthesia; more often used in women. Either way the scope examines the urethra, saline distends the bladder, the walls are inspected on screen, and the scope is withdrawn; 5-10 minutes.",
      pages: [
        { title: "Two scopes", fig: { type: "vs", a: ["Flexible", "good", ["Dorsal lithotomy", "Anesthetic gel in the urethra", "Office/outpatient"]], b: ["Rigid", "blue", ["General anesthesia", "More often in women"]], mid: "or" },
          html: "<p>Ms. Ruiz has an office <strong>flexible</strong> cystoscopy with numbing gel.</p>" + std("A woman's short, straight urethra tolerates a rigid scope well.") },
        { title: "The view", fig: { type: "slide", deck: D, n: 21 },
          html: "<p>Here's what the urologist sees: the bladder wall and any lesion, which can be <strong>biopsied</strong> through the scope.</p>" }
      ],
      remember: ["Flexible: lithotomy + anesthetic gel, outpatient.", "Rigid: general anesthesia, more often in women.", "Urethra examined, saline distends bladder, 5-10 min."],
      check: [
        Q("Which cystoscopy needs general anesthesia?", "Rigid cystoscopy", ["Flexible cystoscopy", "Neither ever", "Both always"], "Flexible uses anesthetic gel instead."),
        Q("What position is used for flexible cystoscopy?", "Dorsal lithotomy", ["Prone", "Left lateral decubitus", "Trendelenburg only"], "Legs in stirrups, like a pelvic exam."),
        Q("In which patients is rigid cystoscopy more often used?", "Women", ["Children only", "Men with BPH", "Dialysis patients"], "The deck says rigid is used more in women.")
      ],
      bank: [Q("How does a flexible cystoscopy numb the urethra?", "Anesthetic gel", ["Spinal anesthesia", "Ice packs", "IV opioids only"], "Lidocaine gel is instilled.")] },

    { id: "stent-detail", title: "Living with a ureteral stent", goal: "Causes of partial obstruction treated with stents: stones, tumors (intrinsic and extrinsic), retroperitoneal fibrosis, ureteral damage, clots. Placed at cystoscopy under general anesthesia or under fluoroscopy. Usually left about a week to allow healing; longer-term stents must be exchanged every 3 months. Some have strings out of the urethra for removal; others need cystoscopy to retrieve.",
      pages: [
        { title: "Why stent?", fig: { type: "tiles", items: [["🪨", "Stones", ""], ["🎗️", "Tumors", "inside or pressing from outside"], ["🕸️", "Retroperitoneal fibrosis", ""], ["🩹", "Ureteral damage", ""], ["🩸", "Clots", ""]] },
          html: "<p>Any <strong>partial obstruction</strong> of the ureter can be bypassed with a stent.</p>" },
        { title: "On x-ray", fig: { type: "slide", deck: D, n: 23 },
          html: "<p>The stent curls in the <strong>renal pelvis</strong> at the top and in the <strong>bladder</strong> at the bottom (a double-J or pigtail).</p>" + std("The curled ends keep it from migrating.") },
        { title: "How long?", fig: { type: "ladder", steps: [["Usually", "about 1 week, to allow healing", "good"], ["Needed longer", "exchange every 3 months", "mid"], ["Removal", "string out the urethra, or cystoscopy", "blue"]] },
          html: "<p>A forgotten stent can crust and block, which is why long-term stents are <strong>exchanged every 3 months</strong>." + std("Encrustation of retained stents.") + "</p>" }
      ],
      remember: ["Stents bypass partial obstruction: stones, tumors, RP fibrosis, damage, clots.", "Cystoscopy (general anesthesia) or fluoroscopy.", "About 1 week; long-term exchange every 3 months; string or cystoscopy to remove."],
      check: [
        Q("How often must a long-term ureteral stent be exchanged?", "Every 3 months", ["Every week", "Every 5 years", "Never"], "The deck says exchange every 3 months."),
        Q("How long is a ureteral stent usually left after placement?", "About a week", ["About an hour", "About 2 years", "Permanently"], "It stays to allow healing."),
        Q("How can a stent with a string be removed?", "By pulling the string out through the urethra", ["Only by open surgery", "Through the back", "It dissolves"], "No second procedure is needed.")
      ],
      bank: [Q("Which condition outside the ureter can obstruct it and need a stent?", "Retroperitoneal fibrosis", ["Cystitis", "Prostatitis", "Urethritis"], "Fibrosis squeezes the ureter from outside.")] },

    { id: "pcn-detail", title: "Placing a nephrostomy tube", goal: "Under ultrasound, fluoroscopic or CT guidance, a needle passes through the back toward the renal pelvis; position is confirmed by aspirating urine (if obstructed) and injecting contrast; after dilation the tube is placed with the Seldinger technique and sutured. Tubes: Malecot and pigtail. Most significant risk: bleeding. Manipulation can cause bacteremia/urosepsis, so antibiotics are given before and for 24 hours after.",
      pages: [
        { title: "Through the back", fig: { type: "flow", steps: ["US / fluoro / CT guidance", "Needle toward renal pelvis", "Aspirate urine + inject contrast", "Dilate, Seldinger, suture"], hi: 2 },
          html: "<p>Urine and contrast confirm the needle is in the collecting system.</p>" },
        { title: "Two tube tips", fig: { type: "slide", deck: D, n: 26 },
          html: "<p><strong>Malecot</strong> (flared tip) and <strong>pigtail</strong> (coiled tip) tubes both anchor in the renal pelvis.</p>" },
        { title: "Risks", fig: { type: "vs", a: ["Bleeding", "bad", ["The most significant risk"]], b: ["Bacteremia / urosepsis", "mid", ["From manipulating infected urine", "Antibiotics before + 24 h after"]], mid: "watch" },
          html: "<p>Obstructed urine is often infected; stirring it up can seed the blood.</p>" }
      ],
      remember: ["Guided needle through the back; urine + contrast confirm; Seldinger; sutured.", "Malecot and pigtail tubes.", "Bleeding = biggest risk; urosepsis → antibiotics before and 24 h after."],
      check: [
        Q("What is the most significant risk of nephrostomy tube placement?", "Bleeding", ["Urethral stricture", "Hypokalemia", "Bladder perforation"], "The kidney is highly vascular."),
        Q("How long are antibiotics continued after PCN placement?", "24 hours", ["2 weeks", "Never given", "1 hour"], "Given before and for 24 hours after."),
        Q("How is the needle's position in the collecting system confirmed during PCN?", "Aspirating urine and injecting contrast", ["Checking blood pressure", "Feeling a pop only", "Measuring PSA"], "Urine and contrast show it's in the pelvis.")
      ],
      bank: [Q("Which two nephrostomy tube types are named on the slide?", "Malecot and pigtail", ["Foley and Coudé", "Swan and Ganz", "Double-lumen and triple-lumen"], "Both anchor in the renal pelvis.")] },

    { id: "vcug", title: "VCUG: watching the bladder void", goal: "Voiding cystourethrography evaluates the dynamic action of the bladder and urethra while voiding. Catheterize, fill the bladder with contrast under fluoroscopy; contrast going up the ureters = vesicoureteral reflux; also shows diverticula and filling defects (masses). Then remove the catheter and image voiding: reflux is most likely during voiding because the bladder is under pressure; also assess emptying, urethral diverticula, strictures, masses.",
      pages: [
        { title: "Meet Mia", fig: { type: "patient", icon: "👧", name: "Mia, 4", line: "Second febrile UTI with pyelonephritis this year.", chips: [["UTIs", "recurrent", "bad"]] },
          html: "<p>Could urine be flowing <strong>backward</strong> from her bladder to her kidneys? A VCUG shows it.</p>" + std("Recurrent febrile UTI in a child is the classic reason for a VCUG.") },
        { title: "Two phases", fig: { type: "flow", steps: ["Catheter: fill bladder with contrast", "Look for reflux, diverticula, masses", "Remove catheter, patient voids", "Look again: reflux most likely now"], hi: 3 },
          html: "<p>During voiding the bladder is <strong>under pressure</strong>, so reflux shows best then. The radiologist also checks emptying and the <strong>urethra</strong> (diverticula, strictures, masses).</p>" },
        { title: "What reflux looks like", fig: { type: "slide", deck: D, n: 30 },
          html: "<p>Normal: contrast stays in the bladder. Reflux: contrast climbs a ureter. Severe reflux can cause <strong>hydronephrosis</strong>.</p>" }
      ],
      remember: ["VCUG: contrast-filled bladder under fluoroscopy, then voiding.", "Contrast up the ureters = vesicoureteral reflux; most likely during voiding.", "Also shows diverticula, masses, strictures, emptying."],
      check: [
        Q("What does contrast flowing up into the ureters on VCUG mean?", "Vesicoureteral reflux", ["Normal bladder", "Kidney stone", "Urethral stricture"], "Contrast should stay in the bladder."),
        Q("When is reflux most likely to show during VCUG?", "During voiding", ["Before the catheter is placed", "When the bladder is empty", "Only under general anesthesia"], "Voiding pressure pushes urine up."),
        Q("A child has recurrent febrile UTIs. Which study looks for reflux?", "VCUG", ["Renal biopsy", "Cystoscopy alone", "PSA"], "VCUG shows urine flowing backward.")
      ],
      bank: [Q("Besides reflux, what can VCUG show in the urethra?", "Diverticula, strictures or masses", ["GFR", "Renal artery stenosis", "Glomerular disease"], "The voiding phase images the urethra.")] },

    { id: "lasix-scan", title: "The renal Lasix scan", goal: "Renal scintigraphy (nuclear renogram) in a well-hydrated patient: a radiopharmaceutical is injected IV, filtered and excreted while a gamma camera records each kidney. Shows perfusion (renal artery stenosis), filtration (CKD, scarring, mass) and drainage (obstruction/hydronephrosis). Poor filtration, especially after Lasix (furosemide) = filtration problem; no excretion/washout = obstruction. Results are the split of work between kidneys (e.g., right 82%, left 18%).",
      pages: [
        { title: "Three questions", fig: { type: "tiles", items: [["🩸", "Perfusion", "renal artery stenosis?"], ["🧪", "Filtration", "CKD, scarring, mass?"], ["🚰", "Drainage", "obstruction?"]] },
          html: "<p>A tracer goes in a vein, the kidneys filter and excrete it, and a <strong>gamma camera</strong> watches each kidney.</p>" },
        { title: "Reading it", fig: { type: "vs", a: ["Tracer poorly filtered", "mid", ["Especially after Lasix", "= filtration problem"]], b: ["Tracer doesn't wash out", "bad", ["Even after Lasix", "= obstruction"]], mid: "vs" },
          html: "<p>Lasix (furosemide) pushes urine through. A truly <strong>obstructed</strong> kidney still holds on to the tracer." + std("Lasix is the brand of furosemide.") + "</p>" },
        { title: "The split", fig: { type: "bars", items: [["Right kidney", 82, "82%", "good"], ["Left kidney", 18, "18%", "bad"]], note: "Each kidney's share of total function." },
          html: "<p>Results are given as the <strong>share of work</strong> each kidney does. This patient's left kidney is doing very little.</p>" }
      ],
      remember: ["Nuclear tracer + gamma camera, well-hydrated patient.", "Perfusion (RAS), filtration (CKD/scarring/mass), drainage (obstruction).", "Result = split function, e.g., R 82% / L 18%."],
      check: [
        Q("On a renal Lasix scan, the tracer fills a kidney but doesn't wash out even after Lasix. What does it suggest?", "Obstruction", ["Normal function", "Renal artery stenosis", "Vesicoureteral reflux"], "Lack of washout points to blocked drainage."),
        Q("How are renal Lasix scan results reported?", "As each kidney's share of function", ["As a GFR in one number", "As a PSA value", "As a Gleason score"], "For example right 82%, left 18%."),
        Q("Which problem of perfusion can a Lasix scan reveal?", "Renal artery stenosis", ["Urethral stricture", "Bladder diverticulum", "Prostate cancer"], "Low tracer arrival suggests poor blood flow.")
      ],
      bank: [Q("What other names does the renal Lasix scan go by?", "Renal scintigraphy or nuclear renogram", ["VCUG or cystogram", "IVP or KUB", "Renal biopsy"], "It's a nuclear medicine study.")] }
  ] };

  /* =============================== TIER 3 · THE WEEDS =============================== */
  T.units["t3|gu-procedures"] = { chunks: [
    { id: "ileal-conduit", title: "The ileal conduit", goal: "Urostomy / urinary diversion created when the bladder is removed (radical cystectomy). A segment of ileum is resected and the bowel rejoined end to end; the ureters are connected to the segment, one end closed and the other brought out as a stoma. Urine drips continuously into an ostomy appliance; because of the stoma, the urine always has bacteria.",
      pages: [
        { title: "No bladder", fig: { type: "patient", icon: "👨", name: "Mr. Novak, 68", line: "Muscle-invasive bladder cancer. After chemotherapy, a radical cystectomy.", chips: [["Bladder", "removed", "bad"]] },
          html: "<p>Without a bladder, the urine needs a new way out: an <strong>ileal conduit</strong>.</p>" },
        { title: "How it's built", fig: { type: "slide", deck: D, n: 32 },
          html: "<p>A short piece of <strong>ileum</strong> is taken out and the bowel is reconnected. The <strong>ureters</strong> are sewn into the piece; one end is closed, the other becomes a <strong>stoma</strong> on the abdomen.</p>" },
        { title: "Living with it", fig: { type: "slide", deck: D, n: 33 },
          html: "<p>Urine drips constantly into an <strong>ostomy bag</strong>. The urine will <strong>always grow bacteria</strong>." + std("So don't treat asymptomatic bacteriuria in a conduit; culture only with symptoms.") + "</p>" }
      ],
      remember: ["Ileal conduit = urostomy after radical cystectomy.", "Ileum segment: ureters in, one end closed, other end = stoma.", "Ostomy bag; urine always colonized."],
      check: [
        Q("When is an ileal conduit created?", "After the bladder is removed (radical cystectomy)", ["After a kidney biopsy", "For a kidney stone", "After a vasectomy"], "It diverts urine when there's no bladder."),
        Q("Which bowel segment forms an ileal conduit?", "Ileum", ["Stomach", "Sigmoid colon only", "Duodenum"], "A short piece of ileum is used."),
        Q("A patient with an ileal conduit has bacteria in the urine but no symptoms. Why?", "Urine from a stoma always has bacterial growth", ["It always means sepsis", "The kidney is failing", "The stent is blocked"], "Colonization is expected with a stoma.")
      ],
      bank: [Q("Where do the ureters drain in an ileal conduit?", "Into the isolated ileal segment", ["Into the rectum", "Into the bladder", "Directly to the skin"], "The segment carries urine to the stoma.")] },

    { id: "biopsy-contra", title: "Renal biopsy: when NOT to", goal: "Contraindications: bleeding diathesis, uncontrolled hypertension (until corrected), multiple bilateral cysts, a tumor (?), congenital anomalies like a horseshoe kidney (?), skin or renal infection, a solitary kidney (?), small hyperechoic kidneys (a sign of irreversible disease).",
      pages: [
        { title: "Don't biopsy if...", fig: { type: "grid", cols: ["Contraindication", "Why"], rows: [["Bleeding diathesis", "bleeding is the main risk"], ["Uncontrolled HTN", "raises bleeding; correct first"], ["Multiple bilateral cysts", ""], ["Skin or renal infection", "seeding infection"], ["Small hyperechoic kidneys", "irreversible disease: nothing to gain"], ["Solitary kidney, tumor, horseshoe kidney", "relative (question marks on the slide)"]], hiCol: 0 },
          html: "<p>Several items carry a <strong>question mark</strong> on the slide: they're relative, case-by-case." + std("The reasons are standard teaching.") + "</p>" },
        { title: "Small and bright", fig: { type: "vs", a: ["Worth a biopsy", "good", ["Normal-sized kidneys", "Normal cortex", "Disease may be treatable"]], b: ["Not worth it", "bad", ["Small kidneys", "Bright (hyperechoic) cortex", "Scarred, irreversible"]], mid: "ultrasound" },
          html: "<p>Small kidneys with a <strong>bright (hyperechoic)</strong> cortex are scarred end-stage kidneys. A biopsy wouldn't change anything, so it isn't worth the bleeding risk.</p>" }
      ],
      remember: ["Bleeding diathesis; uncontrolled HTN (correct first).", "Multiple bilateral cysts; skin/renal infection.", "Small hyperechoic kidneys = irreversible; solitary, tumor, horseshoe = relative."],
      check: [
        Q("Which finding argues against renal biopsy because the disease is irreversible?", "Small hyperechoic kidneys", ["Normal-sized kidneys", "New nephrotic syndrome", "Acute nephritic syndrome"], "Scarred kidneys won't benefit."),
        Q("A patient needing a renal biopsy has a BP of 190/110. What should happen first?", "Control the blood pressure", ["Biopsy immediately", "Give a blood thinner", "Do a VCUG"], "Uncontrolled HTN must be corrected first."),
        Q("Which is a contraindication to percutaneous renal biopsy?", "Bleeding diathesis", ["Proteinuria of 1.5 g/day", "Unexplained AKI", "Acute nephritic syndrome"], "Bleeding is the major complication.")
      ],
      bank: [Q("Why is an active skin or kidney infection a contraindication to renal biopsy?", "The needle could spread the infection", ["It lowers GFR", "It causes stones", "It blocks the ureter"], "Passing a needle through infection seeds it.")] },

    { id: "biopsy-why", title: "What the biopsy tells you", goal: "The kidney biopsy assesses disease activity and chronicity, guides prognosis and therapy, and establishes renal involvement of systemic diseases: autoimmune (SLE, RA) and paraprotein disorders (amyloidosis, multiple myeloma). Proteinuria 1-2 g/day is an indication unless explained by DM or HTN; nephrotic syndrome is 'idiopathic' only when DM, HTN, amyloidosis and overt cancer are absent.",
      pages: [
        { title: "Meet Ms. Owens", fig: { type: "labs", title: "Ms. Owens, 31, lupus", rows: [["Creatinine", "1.9", "hi", "rising"], ["Urine protein", "2.4 g/day", "hi", ""], ["Urine RBCs", "many, casts", "hi", ""], ["Complement", "low", "lo", ""]] },
          html: "<p>Lupus may be attacking her kidneys. A biopsy shows <strong>how active</strong> and <strong>how chronic</strong> the damage is, which decides treatment.</p>" },
        { title: "Activity vs chronicity", fig: { type: "vs", a: ["Activity", "good", ["Inflammation now", "Treatable"]], b: ["Chronicity", "bad", ["Scarring", "Won't reverse"]], mid: "biopsy" },
          html: "<p>Active disease gets aggressive treatment; scarred kidneys predict a worse prognosis.</p>" },
        { title: "Systemic diseases it reveals", fig: { type: "tiles", items: [["🦋", "SLE", "autoimmune"], ["🖐️", "Rheumatoid arthritis", "autoimmune"], ["🧱", "Amyloidosis", "paraprotein"], ["🦴", "Multiple myeloma", "paraprotein"]] },
          html: "<p>The biopsy establishes <strong>renal involvement</strong> of these systemic diseases.</p>" }
      ],
      remember: ["Biopsy shows activity and chronicity → prognosis and therapy.", "Reveals kidney involvement of SLE, RA, amyloidosis, myeloma.", "Proteinuria 1-2 g/d only if not explained by DM/HTN."],
      check: [
        Q("A patient with lupus develops proteinuria and a rising creatinine. Why biopsy?", "To assess activity and chronicity and guide therapy", ["To remove the kidney", "To place a stent", "To measure PSA"], "Biopsy findings guide prognosis and treatment."),
        Q("Which paraprotein disorder can be established in the kidney by biopsy?", "Multiple myeloma", ["Hypothyroidism", "Asthma", "Osteoarthritis"], "Amyloidosis and myeloma are listed."),
        Q("A diabetic with long-standing HTN has 1.5 g/day of proteinuria. Is a biopsy indicated by that alone?", "No, DM and HTN explain it", ["Yes, always", "Only with a VCUG", "Only if under 20"], "The indication excludes DM or HTN.")
      ],
      bank: [Q("What does 'chronicity' on a renal biopsy mean?", "Irreversible scarring", ["Active inflammation", "A new infection", "Normal tissue"], "Chronic damage won't respond to treatment.")] },

    { id: "anatomy-function", title: "Anatomy vs function", goal: "Function tests: BUN/creatinine, urinalysis, urine output. Anatomy tests: cystoscopy, renal biopsy. Both: CT with IV contrast (anatomy > function), VCUG (anatomy = function), renal Lasix scan (function > anatomy).",
      pages: [
        { title: "Sort the tests", fig: { type: "grid", cols: ["Test", "Anatomy", "Function"], rows: [["BUN / creatinine", "", "✓"], ["Urinalysis", "", "✓"], ["Urine output", "", "✓"], ["Cystoscopy", "✓", ""], ["Renal biopsy", "✓", ""], ["CT with IV contrast", "✓✓", "✓"], ["VCUG", "✓", "✓"], ["Renal Lasix scan", "✓", "✓✓"]], hiCol: 0 },
          html: "<p>Every GU test answers one of two questions: <strong>what does it look like?</strong> or <strong>how well does it work?</strong></p>" },
        { title: "The 'both' tests", fig: { type: "ladder", steps: [["CT with IV contrast", "anatomy > function", "blue"], ["VCUG", "anatomy = function", "good"], ["Renal Lasix scan", "function > anatomy", "ok"]] },
          html: "<p>VCUG shows the shape of the bladder <strong>and</strong> how it behaves while voiding, so it sits in the middle." + mn("Slide from <strong>picture</strong> (CT) to <strong>performance</strong> (Lasix scan), with VCUG balanced in between.") + "</p>" }
      ],
      remember: ["Function: BUN/Cr, UA, urine output.", "Anatomy: cystoscopy, renal biopsy.", "Both: CT contrast (A > F), VCUG (A = F), Lasix scan (F > A)."],
      check: [
        Q("Which test assesses function more than anatomy?", "Renal Lasix scan", ["CT with IV contrast", "Cystoscopy", "Renal biopsy"], "It measures each kidney's share of function."),
        Q("Which test assesses anatomy and function about equally?", "VCUG", ["BUN/creatinine", "Renal biopsy", "Urine output"], "It shows structure and voiding dynamics."),
        Q("Which is a pure test of kidney function?", "BUN and creatinine", ["Cystoscopy", "Renal biopsy", "Ileal conduit"], "Blood tests show function, not structure.")
      ],
      bank: [Q("Where does CT with IV contrast fall on the anatomy-function scale?", "Anatomy more than function", ["Function more than anatomy", "Equal", "Neither"], "It mainly shows structure.")] },

    { id: "which-procedure", title: "Which procedure fits?", goal: "Pattern recognition: ICU patient needing hourly UOP → Foley; frank hematuria with clots → 3-way catheter + CBI; long-term catheter / urethral injury → suprapubic; hematuria work-up → cystoscopy; partially obstructed ureter → stent; obstructed infected kidney → PCN; recurrent pediatric UTI → VCUG; bladder removed → ileal conduit; split function / obstruction vs filtration → Lasix scan; unexplained nephrotic/nephritic/AKI → renal biopsy.",
      pages: [
        { title: "Match them", fig: { type: "grid", cols: ["Situation", "Procedure"], rows: [["ICU, needs hourly urine output", "Foley catheter"], ["Frank hematuria with clots", "3-way catheter + CBI"], ["Pelvic fracture, blood at meatus", "urology: suprapubic or cystoscopic"], ["Painless hematuria work-up", "cystoscopy"], ["Stone partially blocking a ureter", "ureteral stent"], ["Obstructed, infected kidney", "percutaneous nephrostomy"], ["Child with recurrent febrile UTIs", "VCUG"], ["Bladder removed", "ileal conduit"], ["Obstruction or filtration problem?", "renal Lasix scan"], ["Unexplained AKI or nephrotic syndrome", "renal biopsy"]], hiCol: 1 },
          html: "<p>The exam gives you the patient; you pick the procedure.</p>" },
        { title: "Two that get mixed up", fig: { type: "vs", a: ["Ureteral stent", "blue", ["From below (cystoscopy)", "Internal: pelvis to bladder", "Partial obstruction"]], b: ["Nephrostomy tube", "ok", ["From the back", "External: drains to a bag", "Decompress, lower infection risk"]], mid: "vs" },
          html: "<p>Both relieve a blocked ureter. The stent stays <strong>inside</strong>; the nephrostomy drains <strong>outside</strong>.</p>" }
      ],
      remember: ["Hourly UOP → Foley; clots → CBI; urethral injury → SP/cysto.", "Hematuria → cystoscopy; blocked ureter → stent or PCN.", "Reflux → VCUG; no bladder → ileal conduit; split function → Lasix scan; unexplained → biopsy."],
      check: [
        Q("A patient has gross hematuria with clots after prostate surgery. Which setup prevents clot retention?", "A 3-way catheter with continuous bladder irrigation", ["A condom catheter", "A nephrostomy tube", "A VCUG"], "CBI flushes clots out."),
        Q("Which procedure drains the kidney to an external bag through the back?", "Percutaneous nephrostomy", ["Ureteral stent", "Suprapubic catheter", "Cystoscopy"], "The stent drains internally to the bladder."),
        Q("A surgeon wants to know if a dilated kidney is truly obstructed. Which test?", "Renal Lasix scan", ["Renal biopsy", "Cystoscopy", "Urinalysis"], "No washout after Lasix means obstruction.")
      ],
      bank: [Q("Which procedure is used to work up hematuria by direct vision?", "Cystoscopy", ["Lasix scan", "Ileal conduit", "Nephrostomy"], "It shows the bladder and urethra directly.")] }
  ] };
}());
