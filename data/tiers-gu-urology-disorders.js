/* GU Tiers: Urology Disorders (Palmer, "Urologic conditions with Pharm", 136 slides: incontinence, neurogenic bladder,
   BPH, chronic urinary retention), all three tiers, story format. Facts follow source-material/text/urology-disorders.md
   (slides and notes); anything else is marked "(standard teaching)". No doses or statistics; IPSS and PVR cutoffs are
   taught because the LOs ask for diagnosis. Drugs named brand + generic.
   Chunk ids are progress keys and question order is too: never rename a chunk, only append pages and questions. */
(function () {
  "use strict";
  var T = window.GU_TIERS;
  if (!T) return;
  function Q(prompt, answer, wrong, why) { return { prompt: prompt, answer: answer, wrong: wrong, why: why }; }
  function hy(x) { return '<div class="box-hy"><span class="lbl">Key idea</span>' + x + "</div>"; }
  function mn(x) { return '<div class="box-mnemonic"><span class="lbl">Memory hook</span>' + x + "</div>"; }
  function std(x) { return '<div class="box-fix"><span class="lbl">Standard teaching</span>' + x + "</div>"; }
  var D = "uro";

  /* =============================== TIER 1 · FOUNDATIONS =============================== */
  T.units["t1|urology-disorders"] = { chunks: [
    { id: "two-jobs", title: "The bladder's two jobs", goal: "Continence needs two things: a bladder that stores urine quietly at low pressure, and an outlet (bladder neck, sphincter, pelvic floor) that stays shut until you choose to void. The detrusor squeezes through parasympathetic M3 receptors; beta-3 receptors relax it; alpha-1 receptors tighten the bladder neck and prostate.",
      pages: [
        { title: "A bag and a valve", fig: { type: "slide", deck: D, n: 2, alt: "Normal bladder anatomy with detrusor, bladder neck and urethra" },
          html: "<p>The bladder is a muscle bag (the <strong>detrusor</strong>) with a valve at the bottom (bladder neck and urethral sphincter). In a man the <strong>prostate</strong> wraps the urethra just below the bladder.</p>" },
        { title: "Store, then empty", fig: { type: "vs", a: ["Storing", "good", ["Detrusor relaxed", "Outlet closed", "Low pressure"]], b: ["Voiding", "mid", ["Detrusor squeezes", "Outlet opens", "Bladder empties"]] },
          html: "<p>Every disorder in this lecture breaks one of these: the bag squeezes when it shouldn't, can't squeeze when it should, or the valve leaks or won't open." + hy("Continence depends on <strong>bladder storage</strong> and <strong>urethral closure</strong>.") + "</p>" },
        { title: "Three receptors run it", fig: { type: "slide", deck: D, n: 43, alt: "Bladder receptors: muscarinic on the detrusor, beta-3 on the detrusor, alpha-1 at the bladder neck" },
          html: "<p><strong>M3</strong> (parasympathetic, pelvic nerve) makes the detrusor squeeze. <strong>Beta-3</strong> (sympathetic) relaxes it. <strong>Alpha-1</strong> (sympathetic) tightens the bladder neck and prostate. The pudendal nerve runs the external sphincter." + mn("Para = Pee: parasympathetic squeezes the bladder to pee.") + "</p>" }
      ],
      remember: ["Continence = bladder storage + urethral closure.", "M3 squeezes the detrusor; beta-3 relaxes it.", "Alpha-1 tightens the bladder neck and prostate."],
      check: [
        Q("Which receptor makes the detrusor contract to empty the bladder?", "Muscarinic M3", ["Beta-3", "Alpha-1", "Nicotinic"], "Parasympathetic signals act on M3 receptors to squeeze the detrusor."),
        Q("Which receptor tightens the bladder neck and prostate?", "Alpha-1", ["Beta-3", "Muscarinic M3", "H1"], "Sympathetic alpha-1 stimulation closes the outlet."),
        Q("Continence depends on which two things?", "Bladder storage and urethral closure", ["Kidney filtration and ureter peristalsis", "Fluid intake and diet", "Prostate size and PSA"], "A quiet bladder plus a closed outlet keeps urine in.")
      ],
      bank: [Q("Stimulating beta-3 receptors on the detrusor does what?", "Relaxes the bladder so it stores more", ["Makes the bladder squeeze", "Tightens the sphincter", "Shrinks the prostate"], "Beta-3 stimulation relaxes the detrusor.")] },

    { id: "four-types", title: "Four ways to leak", goal: "Stress incontinence is a weak outlet (leaks with cough, sneeze, lifting). Urgency incontinence is an overactive detrusor (sudden urge, can't make it). Overflow is a bladder that can't empty, from detrusor underactivity or outlet obstruction (constant dribbling). Mixed is stress plus urgency.",
      pages: [
        { title: "Meet four patients", fig: { type: "tiles", items: [["🤧", "Dana, 45", "leaks when she sneezes"], ["🚪", "Ruth, 74", "leaks with her key in the door"], ["💧", "Walt, 71", "dribbles all day"], ["🔀", "Gina, 58", "both cough and urge leaks"]] },
          html: "<p>Four women and men, four different broken parts. The story tells you which part.</p>" },
        { title: "What fails in each", fig: { type: "grid", cols: ["Type", "What fails", "Story"], rows: [["Stress", "Outlet / sphincter", "Cough, sneeze, lift"], ["Urgency", "Detrusor overactive", "Sudden urge, can't make it"], ["Overflow", "Can't empty", "Dribbling, weak stream"], ["Mixed", "Both stress + urgency", "Both stories"]] },
          html: "<p>Stress: the bladder is quiet, but pressure from above beats the valve. Urgency: the bag squeezes on its own. Overflow: the bag is overfull and spills." + hy("Overflow comes from <strong>detrusor underactivity</strong> or <strong>bladder outlet obstruction</strong>.") + "</p>" },
        { title: "The picture", fig: { type: "slide", deck: D, n: 15, alt: "Diagram of the types of incontinence in men and women" },
          html: "<p>OAB (overactive bladder) is <strong>urgency with or without leaking</strong>. If the bladder works but the person can't get to the toilet, that's <strong>functional</strong> incontinence (standard teaching term the notes use).</p>" }
      ],
      remember: ["Stress = outlet fails: cough, sneeze, lift.", "Urgency = detrusor overactivity: sudden urge.", "Overflow = can't empty; mixed = stress + urgency."],
      check: [
        Q("A woman leaks a little when she laughs but never feels urgency. Which type?", "Stress", ["Urgency", "Overflow", "Functional"], "Leaking with abdominal pressure and no urge is stress incontinence."),
        Q("A man with a weak stream dribbles constantly and never feels empty. Which type?", "Overflow", ["Stress", "Urgency", "Mixed"], "An overfull bladder that can't empty spills over."),
        Q("Which detrusor problem underlies urgency incontinence?", "Overactivity", ["Underactivity", "Fibrosis", "Normal function"], "Involuntary detrusor contractions cause urgency leaks.")
      ],
      bank: [Q("What is overactive bladder (OAB)?", "Urgency, with or without incontinence", ["Leaking only with coughing", "A bladder that never empties", "Leaking only at night"], "OAB is defined by urgency.")] },

    { id: "first-look", title: "The first look: history, exam, UA", goal: "Ask the screening questions (cough leaks vs urge leaks), keep a bladder diary, and review every drug. Examine the abdomen, neuro and GU systems (DRE in men). Every patient gets a urinalysis. A woman with typical symptoms can start treatment without a pelvic exam.",
      pages: [
        { title: "Two questions sort most", fig: { type: "vs", a: ["Leak with cough, laugh, lift?", "mid", ["Points to stress"]], b: ["Leak on the way with a strong urge?", "mid", ["Points to urgency"]] },
          html: "<p>Then a <strong>bladder diary</strong>: when, how much, and what triggered each void and leak.</p>" },
        { title: "Every drug counts", fig: { type: "tiles", items: [["🤧", "Decongestants", "tighten the outlet"], ["😴", "Antihistamines, TCAs", "weaken the squeeze"], ["💦", "Diuretics", "flood the bladder"], ["☕", "Caffeine", "irritates"]] },
          html: "<p>Many leaks are side effects. Stopping one pill can cure the problem.</p>" },
        { title: "Exam and the one test everyone gets", fig: { type: "labs", title: "Urinalysis", rows: [["Leukocyte esterase", "negative", "ok", "no UTI"], ["Blood", "negative", "ok", "no hematuria"], ["Glucose", "negative", "ok", "no glycosuria"]] },
          html: "<p>Focus on abdomen, neuro and GU (DRE in men). A <strong>UA for everyone</strong> looks for infection, blood and sugar. A pelvic exam is only needed if symptoms are atypical, the diagnosis is uncertain, or treatment failed.</p>" }
      ],
      remember: ["Screening questions + bladder diary.", "Review every medication.", "UA for every patient; pelvic exam only when atypical, unsure or failed."],
      check: [
        Q("Which test does every incontinent patient need?", "Urinalysis", ["Urodynamics", "Cystoscopy", "Pelvic CT"], "A UA screens for infection, hematuria and glycosuria."),
        Q("Which tool records the timing and volume of voids and leaks?", "Bladder diary", ["IPSS", "Uroflowmetry", "Q-tip test"], "A diary captures the pattern over days."),
        Q("A 50-year-old woman has classic stress leaks and no other problems. Must she have a pelvic exam first?", "No, she can start treatment", ["Yes, always", "Yes, plus urodynamics", "Only after cystoscopy"], "A pelvic exam is reserved for atypical, uncertain or failed cases.")
      ],
      bank: [Q("Why ask about every medication in a new incontinence patient?", "Many drugs cause or worsen leaking", ["To pick a dose", "To check insurance", "Drugs never affect the bladder"], "Decongestants, anticholinergics and diuretics all change bladder function.")] },

    { id: "stress-basics", title: "Treating stress leaks", goal: "Start with pelvic floor (Kegel) exercises, weight loss and devices like a pessary. No drug is FDA approved for stress incontinence. If leaks still bother her, women get a mid-urethral sling (after childbearing is done); men get bulking, a perineal sling or an artificial urinary sphincter.",
      pages: [
        { title: "Dana tries Kegels", fig: { type: "patient", icon: "👩", name: "Dana, 45", line: "Leaks when she sneezes or lifts. Three vaginal deliveries.", chips: [["Type", "stress", "mid"], ["Urge", "none", "good"]] },
          html: "<p>Pelvic floor training is <strong>first line</strong>. She needs to keep at it for months before judging it.</p>" },
        { title: "No pill for this", fig: { type: "ladder", steps: [["Kegels, weight loss", "first", "good"], ["Pessary", "supports the urethra", "good"], ["No FDA-approved drug", "duloxetine off label", "mid"], ["Surgery", "if still bothersome", "bad"]] },
          html: "<p>Duloxetine (Cymbalta) can help if she is also depressed. Alpha agonists are <strong>no longer recommended</strong>.</p>" },
        { title: "Surgery when needed", fig: { type: "slide", deck: D, n: 39, alt: "Mid-urethral slings (TVT and TOT) and urethral bulking" },
          html: "<p>Women: the <strong>mid-urethral sling</strong> is the standard minimally invasive surgery. Men: the <strong>artificial urinary sphincter</strong> for severe leaks, a perineal sling for moderate leaks." + hy("Delay a sling until she has finished having children.") + "</p>" }
      ],
      remember: ["Kegels first.", "No FDA-approved stress incontinence drug.", "Women: mid-urethral sling; men: AUS or perineal sling."],
      check: [
        Q("What is first-line treatment for stress incontinence?", "Pelvic floor (Kegel) exercises", ["Oxybutynin", "A mid-urethral sling", "Tamsulosin"], "Strengthening the pelvic floor improves urethral closure."),
        Q("Which surgery is standard for female stress incontinence?", "Mid-urethral sling", ["TURP", "Artificial urinary sphincter", "Bladder augmentation"], "The mid-urethral sling is the standard minimally invasive option."),
        Q("Which drug class is no longer recommended for stress incontinence?", "Alpha-adrenergic agonists", ["SNRIs", "Vaginal estrogen", "Antimuscarinics for urgency"], "Alpha agonists have poor benefit and cardiovascular risk.")
      ],
      bank: [Q("How many drugs are FDA approved for stress incontinence?", "None", ["One", "Two", "Five"], "Drug options for stress leaks are all off label.")] },

    { id: "urge-basics", title: "Treating urgency leaks", goal: "Behavior first (bladder training, Kegels, less caffeine). Second line is a drug: an antimuscarinic (blocks M3) or mirabegron (Myrbetriq, a beta-3 agonist). Refractory cases go to urology for Botox, tibial or sacral nerve stimulation. Follow up in 4-6 weeks; full effect can take up to 12 weeks.",
      pages: [
        { title: "Ruth can't make it", fig: { type: "patient", icon: "👵", name: "Ruth, 74", line: "Strong urge, leaks on the way. Up three times a night.", chips: [["Type", "urgency", "mid"], ["UA", "negative", "good"]] },
          html: "<p>Her UA is clean, so this isn't a UTI. Start with <strong>bladder training</strong>: void on a schedule and stretch the time between voids.</p>" },
        { title: "Two ways to calm the detrusor", fig: { type: "slide", deck: D, n: 47, alt: "Where antimuscarinics and mirabegron act on the bladder" },
          html: "<p><strong>Block the squeeze</strong>: antimuscarinics such as oxybutynin (Ditropan) or solifenacin (Vesicare). <strong>Boost the relax</strong>: mirabegron (Myrbetriq) stimulates beta-3." + mn("Antimuscarinic = dry as a bone, blind as a bat, red as a beet, mad as a hatter.") + "</p>" },
        { title: "The ladder", fig: { type: "ladder", steps: [["Behavior", "bladder training, Kegels", "good"], ["Drug", "antimuscarinic or mirabegron", "mid"], ["Urology", "Botox, PTNS, sacral nerve stimulation", "bad"], ["Last resort", "indwelling catheter", "bad"]] },
          html: "<p>See her back in <strong>4-6 weeks</strong> for effect, side effects and retention. Full effect can take <strong>up to 12 weeks</strong>.</p>" }
      ],
      remember: ["Behavior first.", "Antimuscarinic or mirabegron second.", "Refer for Botox or nerve stimulation if refractory."],
      check: [
        Q("What is first-line treatment for urgency incontinence?", "Behavioral therapy such as bladder training", ["Oxybutynin", "Botox", "A sling"], "Behavior comes before drugs."),
        Q("How does mirabegron (Myrbetriq) work?", "Beta-3 agonist that relaxes the detrusor", ["Blocks M3 receptors", "Blocks alpha-1 receptors", "Shrinks the prostate"], "Beta-3 stimulation relaxes the bladder to store more."),
        Q("When should a patient starting an OAB drug be seen again?", "In 4-6 weeks", ["In 1 year", "The next day", "Only if she calls"], "Follow-up checks effect, side effects and retention.")
      ],
      bank: [Q("Which group of side effects goes with antimuscarinics?", "Dry mouth, constipation, blurry vision, confusion", ["Cough, angioedema, high potassium", "Hypertension and headache only", "Gynecomastia and low libido"], "Muscarinic blockade causes classic anticholinergic effects.")] },

    { id: "neuro-basics", title: "Neurogenic bladder: floppy or tight", goal: "Nerve damage makes the bladder either flaccid (high volume, low pressure, barely contracts: sacral or peripheral injury) or spastic (low volume, high pressure, involuntary contractions: injury above the sacrum). Catheterization is first-line care; the danger is high pressure and infection reaching the kidneys.",
      pages: [
        { title: "Two kinds of broken wiring", fig: { type: "vs", a: ["Flaccid (hypotonic)", "mid", ["High volume", "Low pressure", "Minimal contractions"]], b: ["Spastic (hypertonic)", "bad", ["Normal or low volume", "High pressure", "Involuntary contractions"]] },
          html: "<p>Causes are central (brain, cord), peripheral nerve, or both. Where the lesion sits decides which bladder you get.</p>" },
        { title: "Why it's dangerous", fig: { type: "flow", steps: ["Retained urine", "Bacteria grow", "Recurrent UTIs"], hi: 2 },
          html: "<p>A bladder that doesn't empty gets infected; a bladder that squeezes against a closed sphincter (<strong>detrusor sphincter dyssynergia</strong>) builds pressure that backs up into the kidneys.</p>" },
        { title: "First-line care", fig: { type: "tiles", items: [["🔁", "Intermittent catheter", "young, capable"], ["🟡", "Indwelling Foley", "the mainstay"], ["⬆️", "Suprapubic", "spinal cord injury"]] },
          html: "<p>Drugs help too: <strong>bethanechol</strong> (Urecholine) helps a floppy bladder squeeze; <strong>antimuscarinics</strong> calm a spastic one." + hy("New neurogenic bladder symptoms without a known cause → neurology work-up.") + "</p>" }
      ],
      remember: ["Flaccid = high volume, low pressure.", "Spastic = low volume, high pressure.", "Catheterization is first line; protect the kidneys."],
      check: [
        Q("Which neurogenic bladder is high volume and low pressure?", "Flaccid (hypotonic)", ["Spastic (hypertonic)", "Overactive bladder", "Stress incontinence"], "A bladder without nerve drive fills but barely squeezes."),
        Q("Why are recurrent UTIs common in neurogenic bladder?", "Retained urine lets bacteria grow", ["High fluid intake", "Too much voiding", "Antibiotic overuse only"], "Stasis breeds infection."),
        Q("Which catheter is preferred for a young, capable patient?", "Clean intermittent catheterization", ["Indwelling Foley", "Suprapubic catheter", "Condom catheter"], "Intermittent catheterization keeps the bladder empty with fewer infections.")
      ],
      bank: [Q("Which drug can help a flaccid neurogenic bladder empty?", "Bethanechol (Urecholine)", ["Oxybutynin (Ditropan)", "Mirabegron (Myrbetriq)", "Finasteride (Proscar)"], "Bethanechol stimulates muscarinic receptors to help the detrusor squeeze.")] },

    { id: "bph-basics", title: "BPH: what it is and how it feels", goal: "BPH is nonmalignant growth of the prostate's transitional zone around the urethra, driven by age and DHT. It causes storage symptoms (frequency, urgency, nocturia) and voiding symptoms (weak stream, hesitancy, straining). The IPSS grades it: 0-7 mild, 8-19 moderate, 20-35 severe. On DRE the prostate is smooth, rubbery and symmetric.",
      pages: [
        { title: "Meet Walt", fig: { type: "patient", icon: "👴", name: "Walt, 68", line: "Weak stream, has to wait to start, up 3 times a night.", chips: [["IPSS", "16", "mid"], ["DRE", "smooth, rubbery", "good"]] },
          html: "<p>The prostate starts growing again after middle age. Growth <strong>around the urethra</strong> is what squeezes it.</p>" },
        { title: "Where it grows", fig: { type: "slide", deck: D, n: 69, alt: "Prostate zones with BPH growing in the transitional zone around the urethra" },
          html: "<p>BPH grows in the <strong>transitional zone</strong>, which hugs the urethra. That's why a small prostate can block badly and a big one may not." + hy("Size doesn't match symptoms: location matters.") + "</p>" },
        { title: "Storage vs voiding", fig: { type: "vs", a: ["Storage (irritative)", "mid", ["Frequency", "Urgency", "Nocturia"]], b: ["Voiding (obstructive)", "bad", ["Weak stream", "Hesitancy", "Straining, incomplete emptying"]] },
          html: "<p>Sorting them guides treatment: alpha-blockers open the outlet; storage symptoms may need more.</p>" },
        { title: "Score it", fig: { type: "meter", label: "IPSS", value: 16, max: 35, bands: [[7, "Mild", "good"], [19, "Moderate", "mid"], [35, "Severe", "bad"]] },
          html: "<p>Seven questions, total 0-35. Walt's 16 is <strong>moderate</strong>.</p>" }
      ],
      remember: ["BPH grows in the transitional zone around the urethra.", "Storage vs voiding symptoms.", "IPSS 0-7 mild, 8-19 moderate, 20-35 severe."],
      check: [
        Q("In which prostate zone does BPH mainly grow?", "Transitional zone", ["Peripheral zone", "Central zone", "Anterior fibromuscular stroma"], "The transitional zone wraps the urethra."),
        Q("An IPSS of 12 means what?", "Moderate symptoms", ["Mild symptoms", "Severe symptoms", "No BPH"], "An IPSS of 8 to 19 is moderate."),
        Q("Which is a voiding (obstructive) symptom?", "Hesitancy", ["Nocturia", "Urgency", "Frequency"], "Hesitancy comes from a narrowed outlet.")
      ],
      bank: [Q("What does a BPH prostate feel like on DRE?", "Smooth, rubbery and symmetric", ["Rock hard and nodular", "Exquisitely tender and boggy", "Absent"], "Benign growth enlarges the gland evenly.")] },

    { id: "bph-drugs-basics", title: "BPH drugs: relax it or shrink it", goal: "Lifestyle changes first. Alpha-1 blockers (tamsulosin/Flomax and friends) relax smooth muscle for quick relief and are the most prescribed. 5-alpha reductase inhibitors (finasteride/Proscar, dutasteride/Avodart) shrink a large gland over months. Tadalafil (Cialis) is FDA approved for BPH and also treats ED.",
      pages: [
        { title: "Two kinds of blockage", fig: { type: "slide", deck: D, n: 92, alt: "Where BPH drugs act: alpha-1 receptors at the bladder neck and prostate" },
          html: "<p><strong>Dynamic</strong>: smooth muscle tone in the prostate squeezes the urethra (alpha-1). <strong>Static</strong>: the bulk of the gland. Each has its drug.</p>" },
        { title: "Relax vs shrink", fig: { type: "vs", a: ["Alpha-1 blocker", "good", ["Tamsulosin (Flomax)", "Works in days", "Dizziness, floppy iris"]], b: ["5-ARI", "mid", ["Finasteride (Proscar)", "Up to 6 months", "Best if > 50-60 g; halves PSA"]] },
          html: "<p>Alpha-blockers are <strong>faster and relieve symptoms better</strong>; 5-ARIs <strong>slow progression</strong> in big glands." + mn("Alpha = Acts fast. 5-ARI = Five months to work (about).") + "</p>" },
        { title: "When to combine", fig: { type: "tiles", items: [["➕", "Alpha + 5-ARI", "severe, big gland"], ["💙", "Tadalafil + 5-ARI", "BPH + ED"], ["🚽", "Alpha + anticholinergic", "storage symptoms, low PVR"]] },
          html: "<p>Walt starts with fewer evening fluids and less caffeine, then tamsulosin.</p>" }
      ],
      remember: ["Lifestyle first.", "Alpha-1 blocker = fast relief, most prescribed.", "5-ARI = shrinks big glands over months; combine when severe."],
      check: [
        Q("Which BPH drug class is most commonly prescribed?", "Alpha-1 blockers", ["5-ARIs", "Anticholinergics", "PDE-5 inhibitors"], "Alpha-1 blockers give fast symptom relief."),
        Q("Which BPH drug shrinks the prostate?", "Finasteride (Proscar)", ["Tamsulosin (Flomax)", "Oxybutynin (Ditropan)", "Bethanechol (Urecholine)"], "5-ARIs block DHT production so the gland shrinks."),
        Q("Which PDE-5 inhibitor is FDA approved for BPH?", "Tadalafil (Cialis)", ["Sildenafil (Viagra)", "Vardenafil (Levitra)", "Avanafil (Stendra)"], "Tadalafil carries the BPH approval.")
      ],
      bank: [Q("What is first-line treatment for BPH?", "Behavioral and lifestyle changes", ["TURP", "Finasteride", "Antibiotics"], "Fluid timing, less caffeine and alcohol and double voiding come first.")] },

    { id: "cur-basics", title: "Chronic urinary retention", goal: "A bladder that slowly stops emptying, usually without pain. Causes are detrusor underactivity or outlet obstruction. The AUA definition is a PVR over 300 mL on two occasions for at least 6 months. It matters because infection and high pressure can damage the kidneys. Treat the retention (usually clean intermittent self-catheterization) and the cause.",
      pages: [
        { title: "Meet June", fig: { type: "patient", icon: "👩‍🦳", name: "June, 69", line: "Diabetic for 25 years. Slow stream, never feels empty. No pain.", chips: [["PVR", "380 mL", "bad"], ["Repeat", "360 mL", "bad"]] },
          html: "<p>Painless and slow, unlike acute retention. Women with prolapse may need to <strong>splint</strong> (push the vaginal bulge back) to start the stream.</p>" },
        { title: "Read the PVR", fig: { type: "meter", label: "Post-void residual", value: 380, unit: "mL", max: 500, bands: [[100, "Normal (50-100)", "good"], [200, "Correlate", "mid"], [300, "Abnormal", "bad"], [500, "CUR range (twice, 6 mo)", "bad"]] },
          html: "<p>Measure <strong>within 10 minutes</strong> of voiding and repeat it. Over 300 mL twice over 6 months = chronic urinary retention.</p>" },
        { title: "Why it matters, what to do", fig: { type: "flow", steps: ["Retained urine", "Infection + high pressure", "Upper tract damage"], hi: 2 },
          html: "<p>Treat <strong>two things</strong>: the retention (clean intermittent self-catheterization) and its cause. Medications don't work well for a weak detrusor.</p>" }
      ],
      remember: ["Usually painless, slow and incomplete.", "PVR > 300 mL twice over 6 months.", "Treat the retention and the cause."],
      check: [
        Q("What is the AUA definition of chronic urinary retention?", "PVR over 300 mL on 2 occasions for at least 6 months", ["Any PVR over 50 mL", "PVR over 100 mL once", "Inability to void for 1 day"], "This is the AUA's definition."),
        Q("What is a normal PVR?", "50-100 mL", ["300-400 mL", "0 mL only", "Over 200 mL"], "Small residuals are normal."),
        Q("Is chronic urinary retention usually painful?", "No", ["Yes, always", "Only in women", "Only at night"], "The slow onset avoids pain.")
      ],
      bank: [Q("Which two problems cause chronic urinary retention?", "Detrusor underactivity and outlet obstruction", ["Stress and urgency incontinence", "Kidney stones and cysts", "Diuretics and caffeine"], "The bladder either can't squeeze or can't get urine out.")] }
  ] };

  /* =============================== TIER 2 · STANDARD DETAILS =============================== */
  T.units["t2|urology-disorders"] = { chunks: [
    { id: "who-leaks", title: "Who leaks, and why", goal: "Women: vaginal delivery, obesity, age and family history raise the risk; stress leaks come from urethral hypermobility or intrinsic sphincter deficiency. Men: prostatectomy is the most common cause of stress leaks; urgency incontinence rises with age; overflow comes from detrusor underactivity (neuropathy, cord problems) or outlet obstruction (BPH, stricture, prolapse, prior slings).",
      pages: [
        { title: "Women's risks", fig: { type: "tiles", items: [["🤰", "Vaginal delivery", "stress leaks"], ["⚖️", "Obesity", "more pressure"], ["👪", "Family history", "urgency leaks"], ["⏳", "Age", "both"]] },
          html: "<p>Pregnancy and delivery stretch the pelvic floor; extra weight pushes down on it.</p>" },
        { title: "Men's risks", fig: { type: "tiles", items: [["✂️", "Prostatectomy", "stress leaks"], ["☢️", "Pelvic radiation", "stress leaks"], ["🌰", "BPH", "overflow / urgency"], ["😴", "Sleep apnea", "nocturia"]] },
          html: "<p>In men, stress incontinence is usually <strong>after prostate surgery</strong>.</p>" },
        { title: "Overflow's two roads", fig: { type: "vs", a: ["Detrusor underactivity", "mid", ["Diabetic neuropathy", "Cord injury, MS", "Anticholinergic drugs"]], b: ["Outlet obstruction", "bad", ["BPH, stricture (men)", "Prolapse, prior sling (women)"]] },
          html: "<p>Women with obstruction often have to <strong>strain or change position</strong> to void." + hy("Overflow can mimic stress or urgency leaks: check a PVR when the story doesn't fit.") + "</p>" }
      ],
      remember: ["Women: vaginal delivery, obesity, age, family history.", "Men: prostatectomy is the top stress cause.", "Overflow = weak detrusor or blocked outlet."],
      check: [
        Q("What is the most common cause of stress incontinence in men?", "Radical prostatectomy", ["BPH", "Diabetes", "UTI"], "Prostate removal can damage the sphincter."),
        Q("Which two mechanisms cause female stress incontinence?", "Urethral hypermobility and intrinsic sphincter deficiency", ["Detrusor overactivity and UTI", "Neuropathy and BPH", "Diuretics and caffeine"], "Either the urethra moves too much or the sphincter is weak."),
        Q("A woman with a prior sling strains to void and dribbles. Why?", "The sling is obstructing the outlet", ["Detrusor overactivity", "New stress incontinence", "Overactive bladder"], "Prior anti-incontinence surgery can obstruct the outlet.")
      ],
      bank: [Q("Which mode of delivery raises the risk of stress incontinence?", "Vaginal delivery", ["Cesarean delivery", "Twin pregnancy only", "Preterm delivery only"], "Vaginal birth stretches and injures the pelvic floor.")] },

    { id: "drug-bladder", title: "Drugs that change the bladder", goal: "Alpha agonists (pseudoephedrine) tighten the outlet and cause retention. Anticholinergics (antihistamines, TCAs, antipsychotics, antiparkinson drugs) weaken the detrusor. Opioids and benzodiazepines cause retention. Diuretics and caffeine flood or irritate the bladder. Alpha-blockers relax the outlet and can cause stress leaks in women. Oral estrogen worsens continence; vaginal estrogen helps.",
      pages: [
        { title: "Tight outlet", fig: { type: "tract", sex: "m", hi: ["prostate", "bladder"] },
          html: "<p><strong>Pseudoephedrine and phenylephrine</strong> stimulate alpha-1, tightening the bladder neck and prostate. In a man with BPH that can mean retention.</p>" },
        { title: "Weak squeeze", fig: { type: "tiles", items: [["💊", "Antihistamines", "diphenhydramine"], ["🧠", "TCAs, antipsychotics", "anticholinergic"], ["😴", "Opioids, benzos", "retention"], ["🫨", "Antiparkinson drugs", "less contractility"]] },
          html: "<p>Anything anticholinergic blocks M3 and the detrusor can't empty: <strong>overflow</strong>.</p>" },
        { title: "Too much, too fast", fig: { type: "slide", deck: D, n: 22, alt: "UpToDate chart of drugs and their effects on bladder function" },
          html: "<p>Diuretics and caffeine raise volume and urgency. Alpha-blockers like tamsulosin (Flomax) relax the outlet, which can cause stress leaks in women. Duloxetine (Cymbalta) raises sphincter tone." + hy("Oral estrogen (HRT) worsens continence; <strong>vaginal</strong> estrogen helps.") + "</p>" }
      ],
      remember: ["Alpha agonists → retention.", "Anticholinergics, opioids, benzos → retention / overflow.", "Diuretics, caffeine → urgency; oral estrogen worsens leaks."],
      check: [
        Q("How do decongestants like pseudoephedrine affect the bladder?", "They tighten the outlet and can cause retention", ["They relax the detrusor only", "They cause diuresis", "They have no effect"], "Alpha-1 stimulation closes the bladder neck."),
        Q("An older man on diphenhydramine has new overflow dribbling. Why?", "Anticholinergic effect weakens the detrusor", ["Alpha blockade", "Diuretic effect", "Direct bladder irritation"], "Blocking M3 stops the bladder emptying."),
        Q("How does oral estrogen (HRT) affect continence?", "Worsens it", ["Improves it", "No effect", "Cures stress leaks"], "Oral estrogen is linked to worse incontinence.")
      ],
      bank: [Q("How can tamsulosin (Flomax) cause leaking in a woman?", "It relaxes the bladder outlet", ["It causes detrusor overactivity", "It causes diuresis", "It tightens the sphincter"], "Alpha-1 blockade lowers outlet resistance.")] },

    { id: "workup-refer", title: "Tests and when to refer", goal: "UA for everyone; renal function if retention or obstruction is suspected; urine cytology with bladder cancer risk. Bladder stress test confirms stress leaks; PVR when retention is possible. Urodynamics are not routine. Refer men with abnormal PSA or DRE, pain or hematuria; refer women with recurrent UTIs, prolapse past the hymen, a high PVR, or prior pelvic surgery or radiation.",
      pages: [
        { title: "The cough test", fig: { type: "flow", steps: ["Full bladder", "Cough", "Leak at the same moment?", "Stress confirmed"], hi: 3 },
          html: "<p>The <strong>bladder stress test</strong>: with a full bladder she coughs; a leak at the moment of the cough confirms stress incontinence.</p>" },
        { title: "PVR and the specialist tests", fig: { type: "tiles", items: [["📏", "PVR", "possible retention"], ["📈", "Urodynamics", "not routine"], ["🧷", "Q-tip > 30°", "hypermobility"], ["🌊", "Flow rate", "voiding symptoms"]] },
          html: "<p>Check a PVR before an antimuscarinic when emptying is in doubt (diabetes, neuropathy, prolapse, prior surgery).</p>" },
        { title: "Refer early", fig: { type: "vs", a: ["Men", "bad", ["Abnormal PSA or DRE", "Pelvic pain", "Hematuria"]], b: ["Women", "bad", ["Recurrent UTIs", "Prolapse past hymen", "High PVR", "Prior pelvic surgery or radiation"]] },
          html: "<p>These are reasons to send to urology or urogynecology before starting empiric treatment.</p>" }
      ],
      remember: ["UA for all; cytology with cancer risk.", "Bladder stress test confirms stress leaks; PVR for retention.", "Know the referral red flags for men and women."],
      check: [
        Q("Which bedside test confirms stress incontinence?", "Bladder stress (cough) test", ["PVR", "Urine cytology", "Q-tip test"], "A leak at the moment of a cough confirms it."),
        Q("Is urodynamic testing routine at the first visit?", "No", ["Yes, always", "Only in men", "Only in young women"], "Urodynamics are a specialist test."),
        Q("A man with incontinence has a hard prostate nodule. What do you do?", "Refer early to urology", ["Start oxybutynin", "Kegels", "Repeat in a year"], "An abnormal DRE is an early referral reason.")
      ],
      bank: [Q("Which urine test is added for a patient with bladder cancer risk?", "Urine cytology", ["Urine culture", "Urine osmolality", "Urine sodium"], "Cytology looks for malignant cells.")] },

    { id: "antimuscarinics", title: "Antimuscarinics: names, bans and cautions", goal: "Oxybutynin (Ditropan; Oxytrol patch, also gel), tolterodine (Detrol), trospium (Sanctura), fesoterodine (Toviaz), darifenacin (Enablex), solifenacin (Vesicare). Contraindicated in uncontrolled tachyarrhythmia, myasthenia gravis, gastric retention and narrow-angle glaucoma. Solifenacin and tolterodine modestly prolong QT; potent antimuscarinics raise dementia risk; the oxybutynin patch causes less dry mouth and is available OTC.",
      pages: [
        { title: "Six names to know", fig: { type: "grid", cols: ["Generic", "Brand"], rows: [["Oxybutynin", "Ditropan, Oxytrol (patch)"], ["Tolterodine", "Detrol"], ["Trospium", "Sanctura"], ["Fesoterodine", "Toviaz"], ["Darifenacin", "Enablex"], ["Solifenacin", "Vesicare"]] },
          html: "<p>All block muscarinic receptors on the detrusor.</p>" },
        { title: "Four contraindications", fig: { type: "tiles", items: [["💓", "Uncontrolled tachyarrhythmia", "more tachycardia"], ["💪", "Myasthenia gravis", "less acetylcholine effect"], ["🫃", "Gastric retention", "slower gut"], ["👁️", "Narrow-angle glaucoma", "pupil dilation"]] },
          html: "<p>Each one gets worse when acetylcholine is blocked." + mn("Tachy, MG, Gut, Glaucoma: 'Too Many Gut Gripes.'") + "</p>" },
        { title: "Cautions", fig: { type: "vs", a: ["QT", "bad", ["Solifenacin (Vesicare)", "Tolterodine (Detrol)"]], b: ["Brain", "bad", ["Dementia risk", "Elderly", "Other anticholinergics add up"]] },
          html: "<p>The <strong>oxybutynin patch</strong> skips first-pass metabolism, so much less dry mouth; it can itch. Trospium is adjusted only for kidney function.</p>" }
      ],
      remember: ["Six antimuscarinics, brand + generic.", "No: tachyarrhythmia, myasthenia, gastric retention, narrow-angle glaucoma.", "QT: solifenacin, tolterodine; dementia risk in elders."],
      check: [
        Q("What is the generic name of Vesicare?", "Solifenacin", ["Tolterodine", "Darifenacin", "Trospium"], "Vesicare is solifenacin."),
        Q("Which condition contraindicates antimuscarinics?", "Narrow-angle glaucoma", ["Open-angle glaucoma on drops", "Hypertension", "Osteoarthritis"], "Pupil dilation can trigger angle closure."),
        Q("Which antimuscarinic form causes much less dry mouth?", "Oxybutynin transdermal patch", ["Oral immediate-release oxybutynin", "Oral tolterodine", "Oral darifenacin"], "The patch avoids first-pass metabolism.")
      ],
      bank: [Q("Why avoid potent antimuscarinics in a frail 85-year-old?", "They raise dementia and confusion risk", ["They raise blood pressure", "They cause diarrhea", "They lower PSA"], "Central anticholinergic effects affect memory.")] },

    { id: "mirabegron-refractory", title: "Mirabegron and refractory urgency", goal: "Mirabegron (Myrbetriq) is a beta-3 agonist: relaxes the detrusor without anticholinergic effects, so it suits patients with memory problems or antimuscarinic contraindications, but it can raise blood pressure. Refractory urgency goes to urology: intradetrusor Botox (must accept self-catheterization), percutaneous tibial nerve stimulation, or sacral nerve stimulation.",
      pages: [
        { title: "Ruth has glaucoma", fig: { type: "patient", icon: "👵", name: "Ruth, 74", line: "Urgency leaks. Narrow-angle glaucoma. Mild memory problems.", chips: [["Antimuscarinic", "avoid", "bad"], ["BP", "128/76", "good"]] },
          html: "<p>Antimuscarinics are out. <strong>Mirabegron</strong> relaxes the bladder another way.</p>" },
        { title: "The trade-off", fig: { type: "vs", a: ["Antimuscarinic", "mid", ["Blocks M3", "Dry mouth, constipation", "Dementia risk"]], b: ["Mirabegron (Myrbetriq)", "mid", ["Beta-3 agonist", "No anticholinergic effects", "Can raise BP"]] },
          html: "<p>Avoid mirabegron with <strong>uncontrolled hypertension</strong>.</p>" },
        { title: "When drugs fail", fig: { type: "slide", deck: D, n: 48, alt: "Procedures for refractory urgency incontinence" },
          html: "<p><strong>Botox</strong> is injected into the detrusor through a cystoscope; it can cause retention, so the patient must be willing to self-catheterize. <strong>PTNS</strong> stimulates the tibial nerve at the ankle. <strong>Sacral neuromodulation</strong> is an implanted stimulator.</p>" }
      ],
      remember: ["Mirabegron = beta-3 agonist; watch BP.", "Good when antimuscarinics are contraindicated or memory is a concern.", "Botox needs willingness to self-cath; PTNS and SNM are options."],
      check: [
        Q("What is mirabegron's key adverse effect?", "Raised blood pressure", ["Dry mouth", "Floppy iris", "Gynecomastia"], "Beta-3 stimulation can raise blood pressure."),
        Q("Why must a patient getting Botox for urgency be willing to self-catheterize?", "Botox can cause urinary retention", ["Botox causes stress leaks", "Botox needs a catheter to work", "Botox causes UTI in everyone"], "A weakened detrusor may not empty."),
        Q("Which nerve is stimulated in PTNS?", "Tibial nerve", ["Pudendal nerve", "Femoral nerve", "Vagus nerve"], "Percutaneous tibial nerve stimulation reaches the sacral roots.")
      ],
      bank: [Q("An older patient with memory problems needs an OAB drug. Which fits best?", "Mirabegron (Myrbetriq)", ["Oxybutynin (Ditropan)", "Tolterodine (Detrol)", "Darifenacin (Enablex)"], "Mirabegron avoids anticholinergic effects on the brain.")] },

    { id: "sui-surgery", title: "Stress surgery for women and men", goal: "Women: the mid-urethral sling (retropubic TVT or transobturator TOT) works by the hammock theory; delay until childbearing is done; bladder neck sling is the backup; bulking for some. Men: bulking for mild leaks, perineal sling for moderate leaks or poor dexterity, artificial urinary sphincter (cuff, pump in the scrotum, reservoir) for severe leaks or prior radiation.",
      pages: [
        { title: "The hammock", fig: { type: "slide", deck: D, n: 39, alt: "TVT and TOT sling paths and urethral bulking" },
          html: "<p>A mid-urethral sling gives the urethra a <strong>backboard</strong> to close against when pressure rises (hammock theory). Routes: retropubic (TVT) or transobturator (TOT).</p>" },
        { title: "Men's three options", fig: { type: "ladder", steps: [["Bulking", "mild leaks, avoid surgery", "good"], ["Perineal sling", "moderate, poor dexterity", "mid"], ["Artificial urinary sphincter", "severe or prior radiation", "bad"]] },
          html: "<p>The man's hands decide a lot: the AUS needs a pump squeezed in the scrotum.</p>" },
        { title: "How the AUS works", fig: { type: "slide", deck: D, n: 37, alt: "Artificial urinary sphincter with cuff, pump and reservoir, and a perineal sling" },
          html: "<p>Three parts: <strong>cuff</strong> around the urethra, <strong>pump</strong> in the scrotum, <strong>reservoir</strong> in the abdomen. Squeeze the pump, the cuff opens, he voids, and the cuff closes again on its own in a few minutes.</p>" }
      ],
      remember: ["Women: mid-urethral sling after childbearing.", "Men: bulking → perineal sling → AUS.", "AUS = cuff, scrotal pump, reservoir."],
      check: [
        Q("Which male option suits severe leaks after radiation?", "Artificial urinary sphincter", ["Perineal sling", "Bulking", "Kegels only"], "The AUS handles severe leaks and radiated tissue."),
        Q("Where is the AUS pump?", "In the scrotum", ["In the abdomen", "In the bladder", "In the thigh"], "The man squeezes the scrotal pump to open the cuff."),
        Q("What theory explains how a mid-urethral sling works?", "Hammock theory", ["Starling theory", "Gate theory", "Pressure-flow theory"], "The sling acts as a backboard under the urethra.")
      ],
      bank: [Q("When is a bladder neck sling used in women?", "As a backup when a mid-urethral sling isn't suitable or failed", ["As first-line for all", "Only in men", "For urgency incontinence"], "The deck lists it as the alternative to the mid-urethral sling.")] },

    { id: "bph-workup", title: "BPH work-up and look-alikes", goal: "UA for all (culture if infected); PSA after shared decision-making (and before a 5-ARI); creatinine high → renal ultrasound. PVR and uroflowmetry are the initial bladder tests; cytology for smokers or hematuria; cystoscopy finds stricture, stones and bladder cancer. Look-alikes: prostate cancer (nodule, rising PSA), prostatitis (tender), stricture (prior trauma), bladder neck contracture (prior surgery or radiation), bladder cancer (painless hematuria).",
      pages: [
        { title: "Labs and the PSA", fig: { type: "labs", title: "Walt's labs", rows: [["UA", "no blood, no leukocytes", "ok", "no infection"], ["Creatinine", "1.0", "ok", "kidneys fine"], ["PSA", "2.8 ng/mL", "ok", "baseline before a 5-ARI"]] },
          html: "<p>PSA is a <strong>shared decision</strong>. Draw it before a 5-ARI, which roughly halves it.</p>" },
        { title: "Bladder tests", fig: { type: "tiles", items: [["📏", "PVR", "residual urine"], ["🌊", "Uroflowmetry", "stream speed"], ["🔬", "Cytology", "smoker, hematuria"], ["🔭", "Cystoscopy", "stricture, stones, tumor"]] },
          html: "<p>PVR and uroflow look for obstruction and retention. Renal ultrasound if creatinine is up.</p>" },
        { title: "Don't miss these", fig: { type: "slide", deck: D, n: 82, alt: "Prostatitis, BPH and prostate cancer compared" },
          html: "<p>A nodule or fast PSA rise = cancer work-up; tender gland = prostatitis; prior trauma or catheter = stricture; painless hematuria in a smoker = bladder cancer.</p>" }
      ],
      remember: ["UA for all; PSA after shared decision, before 5-ARI.", "PVR + uroflow initially; cystoscopy for stricture, stones, tumor.", "Nodule, tender gland, prior trauma, hematuria = look-alikes."],
      check: [
        Q("A BPH patient's creatinine is elevated. What test is next?", "Renal ultrasound", ["Urine cytology", "Uroflowmetry", "Prostate biopsy"], "Imaging looks for hydronephrosis from obstruction."),
        Q("Which test directly finds a urethral stricture or bladder stones?", "Cystoscopy", ["Serum PSA", "PVR", "Uroflowmetry"], "Cystoscopy views the urethra and bladder."),
        Q("A smoker with LUTS has painless gross hematuria. Which diagnosis must be excluded?", "Bladder cancer", ["BPH alone", "Overactive bladder", "Prostatitis"], "Painless hematuria in a smoker is cancer until proven otherwise.")
      ],
      bank: [Q("What does uroflowmetry measure?", "The speed of the urine stream", ["Urine left after voiding", "Prostate size", "Bladder pressure"], "A slow peak flow suggests obstruction.")] },

    { id: "alpha-blockers", title: "Alpha-1 blockers in detail", goal: "1st generation (alpha-2 too) isn't used. 2nd generation (terazosin/Hytrin, doxazosin/Cardura) is non-uroselective: first-dose syncope and orthostasis, so start low at bedtime and titrate. 3rd generation is uroselective alpha-1A (tamsulosin/Flomax, alfuzosin/Uroxatral, silodosin/Rapaflo). All work about equally; side effects include floppy iris syndrome, ejaculatory problems and added hypotension with PDE-5 inhibitors. Don't rely on one to treat both hypertension and BPH.",
      pages: [
        { title: "Three generations", fig: { type: "grid", cols: ["Generation", "Drugs", "Key point"], rows: [["1st", "phenoxybenzamine", "alpha-2 too: not used"], ["2nd", "terazosin (Hytrin), doxazosin (Cardura)", "first-dose syncope"], ["3rd", "tamsulosin (Flomax), alfuzosin (Uroxatral), silodosin (Rapaflo)", "uroselective alpha-1A"]] },
          html: "<p>Prazosin (Minipress) has a short half-life and needs multiple daily doses, so it isn't a good BPH choice.</p>" },
        { title: "Why they drop BP", fig: { type: "slide", deck: D, n: 95, alt: "Prostate and blood vessels with and without an alpha-1 blocker" },
          html: "<p>Alpha-1 receptors also tighten blood vessels. Block them and vessels relax: <strong>orthostatic hypotension</strong>, worst after the first dose of terazosin or doxazosin." + hy("Start 2nd-generation drugs at <strong>bedtime</strong> and titrate.") + "</p>" },
        { title: "Side effects to warn about", fig: { type: "tiles", items: [["👁️", "Floppy iris syndrome", "tell the eye surgeon"], ["💙", "PDE-5 inhibitors", "added hypotension"], ["💧", "Ejaculatory problems", "retrograde, less volume"], ["😵", "Dizziness", "orthostasis"]] },
          html: "<p>All alpha-blockers are about equally effective. Treat hypertension with its own drug.</p>" }
      ],
      remember: ["2nd gen: terazosin, doxazosin; bedtime, titrate.", "3rd gen: tamsulosin, alfuzosin, silodosin (alpha-1A).", "Floppy iris, PDE-5 interaction, ejaculatory effects."],
      check: [
        Q("What is the brand name of silodosin?", "Rapaflo", ["Uroxatral", "Cardura", "Hytrin"], "Silodosin is sold as Rapaflo."),
        Q("Which side effect is classic after the first dose of terazosin?", "Syncope from orthostatic hypotension", ["Floppy iris", "Gynecomastia", "Hyperkalemia"], "Non-selective alpha blockade drops blood pressure."),
        Q("Which receptor subtype do uroselective alpha-blockers favor?", "Alpha-1A", ["Alpha-2", "Beta-1", "M3"], "Alpha-1A receptors dominate in the prostate.")
      ],
      bank: [Q("How do the alpha-blockers compare in BPH efficacy?", "About the same", ["Tamsulosin is far stronger", "Terazosin is useless", "Silodosin works only in women"], "Efficacy is similar; side effects differ.")] },

    { id: "five-ari-combos", title: "5-ARIs and combinations", goal: "Finasteride (Proscar; type II only) and dutasteride (Avodart; types I and II) shrink glands over 50-60 g, take up to 6 months, lower PSA about 50%, slow progression, and are continued indefinitely; no titration. Category X, caution in liver disease, linked to high-grade prostate cancer (finasteride) and mood effects. Combos: alpha + 5-ARI for severe symptoms; tadalafil + 5-ARI for BPH with ED; alpha + anticholinergic for storage symptoms with a low PVR.",
      pages: [
        { title: "How they work", fig: { type: "flow", steps: ["Testosterone", "5-alpha reductase", "DHT", "Prostate growth"], hi: 1 },
          html: "<p>Block the enzyme, less DHT, the gland shrinks about a quarter. Finasteride blocks <strong>type II</strong>; dutasteride blocks <strong>I and II</strong> and lowers DHT faster. Effectiveness is similar.</p>" },
        { title: "Pearls and warnings", fig: { type: "tiles", items: [["🤰", "Category X", "pregnant women don't handle"], ["📉", "PSA about halved", "double it to read"], ["🫀", "Liver", "use with caution"], ["⚠️", "High-grade cancer", "finasteride signal"]] },
          html: "<p>Finasteride is also <strong>Propecia</strong> for hair loss. It can suppress hematuria from BPH.</p>" },
        { title: "Combinations", fig: { type: "grid", cols: ["Situation", "Combo"], rows: [["Severe (IPSS 20+), big gland", "Alpha-blocker + 5-ARI"], ["BPH + ED", "Tadalafil (Cialis) + 5-ARI"], ["Storage symptoms, low PVR on alpha", "Alpha-blocker + anticholinergic"]] },
          html: "<p>Only use an anticholinergic if the PVR is low; otherwise it can push the bladder into retention.</p>" }
      ],
      remember: ["5-ARI: > 50-60 g, up to 6 months, halves PSA, Category X.", "Finasteride type II; dutasteride I + II.", "Combos: alpha + 5-ARI; tadalafil + 5-ARI; alpha + anticholinergic if PVR low."],
      check: [
        Q("Which 5-ARI blocks only type II 5-alpha reductase?", "Finasteride (Proscar)", ["Dutasteride (Avodart)", "Tamsulosin (Flomax)", "Tadalafil (Cialis)"], "Finasteride is type II selective."),
        Q("How long can a 5-ARI take to improve symptoms?", "Up to 6 months", ["1 day", "1 week", "Never"], "Shrinking the gland takes months."),
        Q("Which combo suits BPH with ED?", "Tadalafil plus a 5-ARI", ["Oxybutynin plus tamsulosin", "Two alpha-blockers", "Bethanechol plus finasteride"], "Tadalafil treats both, and the 5-ARI shrinks the gland.")
      ],
      bank: [Q("Why can't a pregnant woman handle crushed finasteride tablets?", "It is Category X and can harm a male fetus", ["It causes preterm labor", "It causes maternal hypertension", "It is safe in pregnancy"], "Blocking DHT disrupts male genital development.")] },

    { id: "bph-surgery", title: "BPH surgery", goal: "Surgery for symptoms after 12-24 months of combination therapy, renal insufficiency from BPH (treatment of choice), refractory retention, or a median lobe. TURP is the gold standard (bipolar avoids TURP syndrome); retrograde ejaculation is the most common complication; strictures can follow. TUMT and TUNA are no longer recommended. TUIP preserves ejaculation. MIST (urethral lift, water vapor, stents, PAE) has fewer sexual side effects but early retention. Open prostatectomy for very large glands.",
      pages: [
        { title: "When to operate", fig: { type: "tiles", items: [["⏳", "Failed combo", "12-24 months"], ["🫘", "Renal insufficiency", "treatment of choice"], ["🚱", "Refractory retention", "keeps coming back"], ["🔺", "Median lobe", "treat surgically"]] },
          html: "<p>Refer: men under 45 with LUTS, IPSS over 20, abnormal DRE, recurrent hematuria, upper or lower tract injury.</p>" },
        { title: "TURP", fig: { type: "vs", a: ["Monopolar TURP", "mid", ["Gold standard", "TURP syndrome risk"]], b: ["Bipolar TURP", "good", ["Saline irrigation", "Avoids TURP syndrome"]] },
          html: "<p>Most common complication: <strong>retrograde ejaculation</strong>. Late: urethral stricture. Catheter for a few days, no sex for several weeks, antibiotic prophylaxis.</p>" },
        { title: "Gentler options", fig: { type: "ladder", steps: [["TUIP", "cuts the bladder neck, keeps ejaculation", "good"], ["MIST", "UroLift, water vapor, stent, PAE", "good"], ["Laser vaporization", "ablative", "mid"], ["Open prostatectomy", "huge glands", "bad"]] },
          html: "<p>TUMT and TUNA are <strong>no longer recommended</strong>. MIST trades fewer sexual side effects for early retention.</p>" }
      ],
      remember: ["Surgery: failed combo, renal insufficiency, refractory retention, median lobe.", "TURP gold standard; retrograde ejaculation most common.", "TUIP and MIST protect sexual function."],
      check: [
        Q("What is the gold standard BPH surgery?", "TURP", ["Open prostatectomy", "TUMT", "Radical prostatectomy"], "Transurethral resection is the reference procedure."),
        Q("What is the most common complication of TURP?", "Retrograde ejaculation", ["TURP syndrome", "Death", "Erectile dysfunction in everyone"], "Resecting the bladder neck leaves it open."),
        Q("Which two ablative therapies are no longer recommended?", "TUMT and TUNA", ["TURP and TUIP", "UroLift and Rezum", "Laser and open surgery"], "Microwave and needle ablation fell out of favor.")
      ],
      bank: [Q("Which TURP complication does bipolar TURP avoid?", "TURP syndrome", ["Retrograde ejaculation", "Urethral stricture", "Bleeding entirely"], "Saline irrigation prevents dilutional hyponatremia.")] },

    { id: "cur-details", title: "Chronic retention: causes, diagnosis, treatment", goal: "Detrusor underactivity: anticholinergic drugs, diabetes, MS, Parkinson's, cord injury. Anatomic obstruction: BPH, stricture, prolapse, constipation, urethral diverticulum. Functional obstruction (e.g. DSD, primary bladder neck obstruction) needs urodynamics. Measure PVR within 10 minutes and repeat; scans are less accurate in obese patients; renal ultrasound if kidney damage is suspected. Treat with CISC (or an indwelling catheter if unable), fix obstructions; meds are ineffective for detrusor underactivity.",
      pages: [
        { title: "Two roads in", fig: { type: "vs", a: ["Weak squeeze", "mid", ["Anticholinergics", "Diabetes, MS, Parkinson's", "Cord injury"]], b: ["Blocked outlet", "bad", ["BPH, stricture", "Prolapse, constipation", "Urethral diverticulum"]] },
          html: "<p><strong>Functional</strong> obstruction (the outlet doesn't relax) needs <strong>urodynamics</strong> to diagnose.</p>" },
        { title: "Getting the PVR right", fig: { type: "flow", steps: ["Void", "Scan within 10 min", "Repeat if abnormal", "Renal US if kidneys at risk"], hi: 1 },
          html: "<p>Bladder scans are less accurate in <strong>obese</strong> patients. One high reading may be a fluke, so repeat it.</p>" },
        { title: "Treat two things", fig: { type: "tiles", items: [["🔁", "CISC", "if able"], ["🟡", "Indwelling catheter", "if unable to void or cath"], ["🔧", "Fix obstruction", "often cures it"], ["🚫", "Meds", "ineffective for weak detrusor"]] },
          html: "<p>Patients with low filling pressures and no upper tract injury on imaging can be observed. Urology may try sacral neuromodulation or an intraurethral valve-pump for detrusor underactivity.</p>" }
      ],
      remember: ["Weak squeeze vs blocked outlet; functional needs urodynamics.", "PVR within 10 minutes, repeat, renal US if needed.", "CISC + fix the cause; meds don't help a weak detrusor."],
      check: [
        Q("Which test is required to diagnose functional outlet obstruction?", "Urodynamics", ["Renal ultrasound", "PSA", "Urine culture"], "Pressure-flow studies show the outlet failing to relax."),
        Q("Within how long after voiding should a PVR be measured?", "10 minutes", ["2 hours", "24 hours", "Before voiding"], "The bladder refills, so measure promptly."),
        Q("What does clean intermittent self-catheterization require?", "Dexterity and willingness", ["A suprapubic tube", "General anesthesia", "Daily clinic visits"], "The patient must be able and willing to do it.")
      ],
      bank: [Q("In which patients is a bladder scan less accurate?", "Obese patients", ["Thin patients", "Young patients", "Patients who just drank coffee"], "Extra tissue makes the scanner less reliable.")] }
  ] };

  /* =============================== TIER 3 · THE WEEDS =============================== */
  T.units["t3|urology-disorders"] = { chunks: [
    { id: "screen-history", title: "Screening, history and the neuro clue", goal: "Many patients never bring up leaking, so ask. The history covers type, timing, triggers, fluids, bowel habits, drugs, past pelvic surgery, radiation and childbirth. New neurologic symptoms with incontinence (weakness, numbness, back pain, gait change) point to a neurologic cause. A detailed neurologic exam is needed in women with sudden onset or neurologic symptoms.",
      pages: [
        { title: "Why ask", fig: { type: "patient", icon: "🙊", name: "Carol, 61", line: "Here for blood pressure. Wears pads 'just in case' but never mentioned it.", chips: [["Pads", "daily", "mid"], ["Asked?", "no", "bad"]] },
          html: "<p>Incontinence is <strong>undertreated</strong> because patients are embarrassed or think it's normal aging. Men seek help even less than women.</p>" },
        { title: "A neuro cause hiding", fig: { type: "body", pins: [["legs", "Weakness", "bad"], ["groinL", "Saddle numbness", "bad"], ["bones", "Back pain", "mid"], ["bladder", "New leaks", "mid"]] },
          html: "<p>New leaks plus <strong>neurologic symptoms</strong> mean look for a neurologic cause before blaming the bladder.</p>" },
        { title: "When to do a full neuro exam", fig: { type: "tiles", items: [["⚡", "Sudden onset", "no clear trigger"], ["🧠", "Neuro symptoms", "weakness, numbness"], ["❓", "Atypical story", "doesn't fit a type"]] },
          html: "<p>Otherwise the exam focuses on abdomen, neuro and GU; in uncircumcised men check for phimosis and the meatus.</p>" }
      ],
      remember: ["Ask: incontinence is undertreated.", "New neuro symptoms = look for a neurologic cause.", "Detailed neuro exam with sudden onset or neuro symptoms."],
      check: [
        Q("Why is incontinence undertreated?", "Patients often don't bring it up", ["It is rare", "There is no treatment", "It always resolves on its own"], "Embarrassment and the belief that it is normal keep patients quiet."),
        Q("A man with new leaks has leg weakness and saddle numbness. What is the concern?", "A neurologic cause such as cord compression", ["Simple OAB", "BPH", "Caffeine excess"], "Neurologic symptoms with incontinence suggest a neurologic cause."),
        Q("What should be checked in an uncircumcised man with incontinence?", "The foreskin and meatus for phimosis", ["The testes for torsion", "The thyroid", "The feet for edema"], "A tight foreskin can affect the stream and hygiene.")
      ],
      bank: [Q("How do men compare with women in seeking help for leaks?", "Men seek help even less", ["Men seek help more", "They are identical", "Men never leak"], "The deck notes men are less likely to seek care.")] },

    { id: "nb-weeds", title: "Neurogenic bladder: history, exam, surgery, drugs", goal: "History adds the neurologic disorder, prior GU problems, surgeries, voiding history and drugs. Symptoms include loss of the feeling of fullness. In spinal cord injury check rectal sensation, rectal tone and the bulbocavernosus reflex. Work-up: UA, culture, cytology, BUN/creatinine, PVR and cystoscopy. Surgery depends on stress vs urge leaks (bulking, sling, AUS, sacral neuromodulation, Botox, bladder augmentation). Drugs: anticholinergics, alpha agonists (for a lax sphincter), bethanechol, alpha-blockers, off-label TCAs.",
      pages: [
        { title: "History and symptoms", fig: { type: "tiles", items: [["🧠", "Neuro disorder", "MS, SCI, stroke, diabetes"], ["🩺", "Prior GU, surgery", "drugs too"], ["🫙", "Can't feel full", "lost sensation"], ["🔁", "Recurrent UTIs", "retained urine"]] },
          html: "<p>The neurologic diagnosis is the piece that sets this history apart.</p>" },
        { title: "Exam and work-up", fig: { type: "labs", title: "Neurogenic bladder work-up", rows: [["UA + culture", "look for UTI", "ok", ""], ["Cytology", "lining", "ok", ""], ["BUN / creatinine", "kidney function", "ok", "high pressure hurts kidneys"], ["PVR + cystoscopy", "emptying + lining", "ok", ""]] },
          html: "<p>In spinal cord injury: <strong>rectal sensation, rectal tone, bulbocavernosus reflex</strong>. Urodynamics if a urologist is already involved.</p>" },
        { title: "Surgery and drugs", fig: { type: "slide", deck: D, n: 61, alt: "Receptor map for neurogenic bladder drugs" },
          html: "<p>Surgery follows the leak type: bulking, slings or an AUS for stress; Botox or sacral neuromodulation for urge; <strong>bladder augmentation</strong> enlarges a small, high-pressure bladder. Drugs: <strong>anticholinergics</strong> calm contractions, <strong>alpha agonists</strong> help a lax sphincter store, <strong>bethanechol</strong> helps emptying, <strong>alpha-blockers</strong> relax the sphincter, <strong>TCAs</strong> off label.</p>" }
      ],
      remember: ["SCI exam: rectal tone, sensation, bulbocavernosus reflex.", "Work-up: UA, culture, cytology, BUN/Cr, PVR, cystoscopy.", "Augmentation for small high-pressure bladders; TCAs off label."],
      check: [
        Q("Which reflex is tested in a spinal cord injury patient with neurogenic bladder?", "Bulbocavernosus reflex", ["Cremasteric reflex", "Patellar reflex only", "Gag reflex"], "It tests the sacral reflex arc."),
        Q("Which surgery enlarges a small, high-pressure neurogenic bladder?", "Bladder augmentation", ["TURP", "Mid-urethral sling", "Orchiopexy"], "Augmentation adds capacity and lowers pressure."),
        Q("Which drug class helps storage when the sphincter is pathologically relaxed?", "Alpha agonists", ["Alpha-blockers", "Cholinergics", "5-ARIs"], "Alpha stimulation tightens the outlet.")
      ],
      bank: [Q("Why are alpha-blockers used in some neurogenic bladders?", "They relax the sphincter and lower bladder pressure", ["They shrink the prostate", "They make the detrusor squeeze", "They treat infection"], "Lower outlet resistance means lower pressure during contraction.")] },

    { id: "prostate-weeds", title: "Prostate up close: tissues and pathogenesis", goal: "The prostate secretes and propels ejaculate and protects it (protein, enzymes, zinc). Three tissues: epithelium (androgen-driven, targeted by 5-ARIs), stroma (smooth muscle full of alpha-1 receptors; NE squeezes it) and capsule. In BPH the stroma to epithelium ratio is about 5:1 and nodules are mostly stromal. Age and Leydig cells (testicular androgens) are essential; 5-alpha reductase type II in stromal cells turns testosterone into DHT, which drives growth.",
      pages: [
        { title: "Three tissues", fig: { type: "grid", cols: ["Tissue", "What it is", "Drug target"], rows: [["Epithelium", "makes secretions; androgen-driven", "5-ARIs (and alpha-1 blockers)"], ["Stroma", "smooth muscle full of alpha-1", "alpha-1 blockers"], ["Capsule", "thin connective tissue", "alpha-1 blockers"]] },
          html: "<p>Norepinephrine squeezes the stroma and slows emptying. In BPH the <strong>stroma outnumbers epithelium about 5:1</strong>.</p>" },
        { title: "From hormone to nodule", fig: { type: "slide", deck: D, n: 72, alt: "BPH pathogenesis pathway from testosterone to DHT in the stromal cell" },
          html: "<p>Testosterone enters the stromal cell, <strong>type II 5-alpha reductase</strong> makes DHT, DHT binds the androgen receptor and growth factors follow." + hy("<strong>Age</strong> and <strong>Leydig cells</strong> are essential; hormones alone aren't enough.") + "</p>" },
        { title: "Risks you can and can't change", fig: { type: "vs", a: ["Can't change", "mid", ["Age", "Race (Asian men less)", "Family history of bladder cancer", "Prostatitis"]], b: ["Can change", "mid", ["Obesity, metabolic syndrome", "Caffeine, alcohol", "Beta-blockers, heavy smoking", "Exercise lowers risk"]] },
          html: "<p>Alcohol also <strong>interferes with BPH drugs</strong>. Diabetes worsens LUTS by lowering bladder sensation and contractility and by osmotic diuresis.</p>" }
      ],
      remember: ["Epithelium → 5-ARI; stroma and capsule → alpha-1 blockers.", "Stroma:epithelium about 5:1; nodules mostly stroma.", "Age + Leydig cells essential; type II 5-AR makes DHT in stroma."],
      check: [
        Q("Which mineral in prostatic fluid helps protect sperm?", "Zinc", ["Iron", "Calcium", "Magnesium"], "Zinc contributes to the antibacterial effect."),
        Q("What is the stromal to epithelial ratio in BPH?", "About 5:1", ["About 1:5", "About 1:1", "About 20:1"], "BPH tissue is mostly stroma."),
        Q("Which 5-alpha reductase type works in the prostatic stromal cell?", "Type II", ["Type I", "Type III", "None"], "Type II converts testosterone to DHT in stroma.")
      ],
      bank: [Q("Which family history is linked to BPH?", "Bladder cancer", ["Prostate cancer", "Breast cancer", "Colon cancer"], "The deck notes increased BPH risk with a family history of bladder cancer.")] },

    { id: "dre-psa", title: "DRE grades and reading a PSA", goal: "On DRE the normal prostate is two firm lobes with a median sulcus; grade I is about 20 g, grade III loses the sulcus (about 60 g), grade IV is 80 g or more and you can't reach the top. Biopsy isn't needed to diagnose BPH. PSA is offered after shared decision-making; a fast rise (or an abnormal DRE) means referral, while slow drift and one spike that falls on repeat fit BPH. Free PSA correlates better with prostate volume.",
      pages: [
        { title: "Feel the sulcus", fig: { type: "slide", deck: D, n: 79, alt: "Male rectal anatomy and the digital rectal exam" },
          html: "<p>You feel the <strong>posterior</strong> prostate. Sweep both lobes for nodules, softness, induration or tenderness. The groove between them is the <strong>median sulcus</strong>.</p>" },
        { title: "Size by grade", fig: { type: "ladder", steps: [["Grade I", "about 20 g, normal", "good"], ["Grade II", "about 40 g", "mid"], ["Grade III", "about 60 g, sulcus lost", "bad"], ["Grade IV", "80 g or more, can't reach the top", "bad"]] },
          html: "<p>Grade III or more is where a 5-ARI earns its keep (over 50-60 g).</p>" },
        { title: "A PSA story", fig: { type: "line", points: [["Year 1", 3.0], ["Year 4", 3.6], ["Year 6", 6.2, "spike"], ["Year 6 repeat", 4.0], ["Year 10", 4.9]], max: 8, unit: "ng/mL", xlabel: "time", ylabel: "PSA", note: "Slow drift with one spike that fell on repeat" },
          html: "<p>A slow drift fits BPH. A <strong>fast jump</strong> (like 7.1 to 16.4 in a year) with an asymmetric, nodular gland means <strong>urology now</strong>, even if a work-up years ago was normal.</p>" }
      ],
      remember: ["Grade III = sulcus lost; grade IV = can't reach the top.", "No biopsy needed for BPH.", "Fast PSA rise or abnormal DRE = refer."],
      check: [
        Q("At which DRE grade is the median sulcus lost?", "Grade III", ["Grade I", "Grade II", "Never"], "Grade III glands (about 60 g) lose the sulcus."),
        Q("Is a prostate biopsy needed to diagnose BPH?", "No", ["Yes, always", "Only in men over 50", "Only with nocturia"], "BPH is a clinical diagnosis."),
        Q("A man's PSA jumps from 7 to 16 in a year with a nodular prostate. What now?", "Refer to urology", ["Start finasteride", "Repeat in 2 years", "Reassure"], "A rapid rise with an abnormal DRE suggests cancer.")
      ],
      bank: [Q("Which PSA measure correlates better with prostate volume?", "Free PSA", ["Total PSA only", "PSA density in the urine", "Serum testosterone"], "The deck notes free PSA tracks volume better.")] },

    { id: "turp-care", title: "Around TURP: education and complications", goal: "TURP prophylaxis is an antibiotic (fluoroquinolone or TMP-SMX); the catheter stays a few days; avoid sex and strenuous activity for several weeks. Complications: retrograde ejaculation (most common, about three in four men after TURP or open surgery), bleeding, TURP syndrome with monopolar resection, urethral stricture and bladder neck contracture later, and erectile or continence problems. Follow patients for a year after a procedure.",
      pages: [
        { title: "Before he goes home", fig: { type: "tiles", items: [["💊", "Antibiotic prophylaxis", "ciprofloxacin (Cipro) or TMP-SMX (Bactrim)"], ["🟡", "Catheter", "a few days"], ["🚫", "No sex", "4-6 weeks"], ["🏋️", "No straining", "up to 6 weeks"]] },
          html: "<p>Explaining these up front prevents frightened phone calls.</p>" },
        { title: "Early and late problems", fig: { type: "vs", a: ["Early", "bad", ["Bleeding", "TURP syndrome (monopolar)", "Infection"]], b: ["Late", "mid", ["Retrograde ejaculation", "Urethral stricture", "Bladder neck contracture"]] },
          html: "<p>Retrograde ejaculation is the <strong>most common</strong>; warn every man before surgery.</p>" },
        { title: "Follow-up", fig: { type: "flow", steps: ["Start BPH drug", "Recheck within 6 months", "Procedure if needed", "Follow 1 year after"], hi: 3 },
          html: "<p>Recheck symptoms (IPSS), side effects and PVR after starting a drug; follow for a year after any procedure.</p>" }
      ],
      remember: ["Antibiotic prophylaxis, catheter a few days, no sex 4-6 weeks.", "Retrograde ejaculation most common; strictures later.", "Follow a year after a procedure."],
      check: [
        Q("Which antibiotics are used as TURP prophylaxis?", "A fluoroquinolone or TMP-SMX", ["Vancomycin only", "Doxycycline only", "None are used"], "Urinary-tract coverage is given around the procedure."),
        Q("Which late TURP complication narrows the urethra?", "Urethral stricture", ["TURP syndrome", "Retrograde ejaculation", "Floppy iris"], "Instrumentation can scar the urethra."),
        Q("How long should a man avoid sex after TURP?", "4-6 weeks", ["1 day", "1 year", "No restriction"], "The resected area needs time to heal.")
      ],
      bank: [Q("How long should patients be followed after a BPH procedure?", "About a year", ["One week", "Ten years", "No follow-up"], "Late complications and symptom return show up over the first year.")] },

    { id: "mist-weeds", title: "MIST and ablation, one by one", goal: "TUMT (microwave) and TUNA (needle ablation) are no longer recommended. Laser vaporization ablates tissue. TUIP cuts through the bladder neck and adenoma without removing tissue and preserves antegrade ejaculation. MIST options: prostatic urethral lift (UroLift implants pull the lobes apart), temporary implanted device, water vapor thermal therapy, prostatic artery embolization, drug-coated balloon. MIST spares sexual function but can cause early retention.",
      pages: [
        { title: "Out of favor", fig: { type: "tiles", items: [["📡", "TUMT", "microwave: no longer recommended"], ["📍", "TUNA", "needle ablation: no longer recommended"], ["🔆", "Laser vaporization", "still used"]] },
          html: "<p>Older heat-based treatments were dropped for weaker, less durable results.</p>" },
        { title: "Cut, don't remove", fig: { type: "vs", a: ["TUIP", "good", ["Incision through bladder neck", "No tissue removed", "Keeps antegrade ejaculation"]], b: ["TURP", "mid", ["Tissue resected", "Gold standard", "Retrograde ejaculation common"]] },
          html: "<p>TUIP suits smaller glands in men who want to keep ejaculation (standard teaching for the size limit).</p>" },
        { title: "MIST menu", fig: { type: "grid", cols: ["Procedure", "How it works"], rows: [["Prostatic urethral lift", "implants pull lobes apart"], ["Water vapor thermal therapy", "steam ablates tissue, in the office"], ["Temporary implanted device", "reshapes the urethra, then removed"], ["Prostatic artery embolization", "less blood → gland shrinks"], ["Drug-coated balloon", "dilates and delivers drug"]] },
          html: "<p>All spare sexual function better than TURP; <strong>early retention</strong> is common, so a catheter may be needed briefly.</p>" }
      ],
      remember: ["TUMT, TUNA no longer recommended.", "TUIP keeps antegrade ejaculation.", "MIST: urethral lift, water vapor, temporary device, PAE, balloon; early retention."],
      check: [
        Q("How does a prostatic urethral lift work?", "Implants pull the prostate lobes apart", ["It removes tissue with a loop", "It freezes the prostate", "It cuts the bladder neck"], "The implants hold the urethra open."),
        Q("Which ablative therapy uses a laser?", "Laser vaporization", ["TUNA", "TUMT", "TUIP"], "Laser energy vaporizes the obstructing tissue."),
        Q("What is a common early problem after MIST?", "Temporary urinary retention", ["TURP syndrome", "Permanent incontinence", "Retrograde ejaculation in all"], "Swelling right after treatment can block flow.")
      ],
      bank: [Q("Which procedure shrinks the prostate by cutting its blood supply?", "Prostatic artery embolization", ["TUIP", "Urethral lift", "Drug-coated balloon"], "Less blood flow lets the gland shrink.")] },

    { id: "cur-weeds", title: "Chronic retention in the weeds", goal: "Main drug cause is anticholinergic properties: antihistamines, TCAs, antispasmodics, antiparkinson drugs, antipsychotics, vertigo drugs, bronchodilators and OAB drugs. Anatomic obstruction can be distortion (prolapse, BPH), external compression (fibroids, constipation, malignancy) or intrinsic lesions (stricture, diverticulum, caruncle). Functional obstruction (dysfunctional voiding, DSD, Fowler's syndrome, bladder neck obstruction) needs urodynamics. Women may need to splint (reduce a vaginal bulge) to void. Office: treat what you find (UTI, pessary for prolapse), then refer.",
      pages: [
        { title: "The drug list", fig: { type: "tiles", items: [["🤧", "Antihistamines", ""], ["🌀", "Vertigo drugs", "meclizine type"], ["🫁", "Bronchodilators", "anticholinergic inhalers"], ["🧠", "TCAs, antipsychotics", ""]] },
          html: "<p>Anything with <strong>anticholinergic properties</strong>, including OAB drugs themselves, can tip a weak bladder into retention.</p>" },
        { title: "Three ways to block", fig: { type: "slide", deck: D, n: 126, alt: "Chronic urinary retention from a urethral diverticulum" },
          html: "<p><strong>Distortion</strong>: prolapse kinks the urethra. <strong>External compression</strong>: fibroids, constipation, tumors. <strong>Intrinsic</strong>: stricture, diverticulum, caruncle. Men have more outlet obstruction than women.</p>" },
        { title: "June's plan", fig: { type: "ladder", steps: [["Treat what you find", "UTI, pessary for prolapse", "good"], ["Refer to urology", "urodynamics, cystoscopy", "mid"], ["CISC", "if able", "mid"], ["Indwelling or suprapubic", "if unable", "bad"]] },
          html: "<p>Women with prolapse may need to <strong>splint</strong> (push the bulge back) to start the stream. Increasing abdominal pressure is listed as an <strong>ineffective</strong> treatment for detrusor underactivity.</p>" }
      ],
      remember: ["Anticholinergic drugs (incl. vertigo drugs, bronchodilators) cause retention.", "Obstruction: distortion, compression, intrinsic; functional needs urodynamics.", "Office: treat UTI or prolapse, then refer."],
      check: [
        Q("Which vertigo and breathing drugs are linked to retention?", "Vertigo drugs and anticholinergic bronchodilators", ["Beta-blockers and statins", "Insulin and metformin", "Thiazides and ACE inhibitors"], "Their anticholinergic properties weaken the detrusor."),
        Q("A urethral caruncle causing retention is which kind of obstruction?", "Intrinsic anatomic", ["Functional", "External compression", "Detrusor underactivity"], "It is a lesion within the urethra."),
        Q("What can the office provider try for CUR caused by prolapse before referral?", "A pessary", ["An antimuscarinic", "Bethanechol", "A 5-ARI"], "Supporting the prolapse can unkink the urethra.")
      ],
      bank: [Q("Which treatment does the deck call ineffective for detrusor underactivity?", "Increasing abdominal pressure to void", ["Clean intermittent self-catheterization", "Sacral neuromodulation", "Treating a UTI"], "Straining doesn't replace a working detrusor.")] }
  ] };
}());
