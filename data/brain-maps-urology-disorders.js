/* Brain maps: Urology Disorders (Palmer, "Urologic conditions with Pharm"), 136 slides: incontinence, neurogenic
   bladder, BPH, chronic urinary retention. Facts are from the deck (and its notes); anything else is marked
   (standard teaching). No doses or statistics. Map ids and box positions are progress keys: add boxes at the END. */
(function () {
  "use strict";
  var N = BrainMaps.N;
  /* NX: N plus extra options (x exit, j join) given after the kids. */
  function NX(t, o, c, extra) { var n = N(t, o, c); Object.keys(extra).forEach(function (k) { n[k] = extra[k]; }); return n; }

  BrainMaps.lecture("gu-nephrology", {
    id: "urology-disorders",
    title: "Urology Disorders",
    short: "Urology",
    by: "Palmer",
    slides: 136,
    maps: [

      /* ------------------------------------------------------------ whole lecture */
      {
        id: "big", title: "The whole lecture on one page", icon: "🧠", lo: ["All LOs"], layout: "spine",
        ask: "Is the bladder squeezing too much, too little, or pushing against a blocked outlet, and is the sphincter holding?",
        center: "Bladder in, bladder out", centerI: "🫙", centerS: "2, 7",
        centerD: "Continence needs a bladder that stores at low pressure and an outlet that stays closed until you choose to void. Every condition in this deck breaks one of those two jobs.",
        branches: [
          N("Four types of leaking", { i: "💧", col: "blue", go: "types", l: ["stress", "urgency", "overflow", "mixed"], s: "7-17" }),
          N("Work-up and referral", { i: "🔎", col: "gold", go: "workup", s: "18-30" }),
          N("Drugs that hit the bladder", { i: "💊", col: "orange", go: "receptors", s: "20-22, 43, 61" }),
          N("Treating stress leaks", { i: "🏋️", col: "green", go: "stress-tx", s: "31-39" }),
          N("Treating urgency leaks", { i: "🚽", col: "violet", go: "urge-tx", s: "40-48" }),
          N("Neurogenic bladder", { i: "🧠", col: "teal", go: "neuro", l: ["flaccid", "spastic", "DSD"], s: "51-61" }),
          N("BPH: why it happens", { i: "🌰", col: "pink", go: "bph-why", s: "62-72" }),
          N("BPH: diagnose it", { i: "🩺", col: "gold", go: "bph-dx", s: "73-89" }),
          N("BPH: drugs and surgery", { i: "🛠️", col: "red", go: "bph-tx", s: "90-118" }),
          N("Chronic urinary retention", { i: "🚱", col: "blue", go: "cur", s: "119-135" })
        ]
      },

      /* ------------------------------------------------------------ types */
      {
        id: "types", title: "The four types of incontinence", icon: "💧", lo: ["Incontinence LO 1, 7-8"], layout: "tree",
        ask: "What fails in each type, and what does the patient say?",
        tree: NX("Urine leaks", { i: "💧", d: "Continence depends on bladder storage and urethral closure.", s: "7, 16" }, [
          N("Stress", { a: "sphincter fails", col: "green", s: "8" }, [
            N("Cough, sneeze, lift → small spurt", { a: "says", d: "Abdominal pressure beats a weak outlet; the bladder itself is quiet.", s: "8" }, [
              N("Women: hypermobility or ISD; men: after prostatectomy", { a: "why", k: "key", s: "8" })
            ])
          ]),
          N("Urgency", { a: "detrusor overactive", col: "violet", s: "9-11" }, [
            N("Sudden urge → can't make it", { a: "says", d: "Involuntary detrusor contractions; more common in older adults; rule out UTI.", s: "9-10" }, [
              N("OAB = urgency with or without leaking", { a: "label", k: "key", s: "11" })
            ])
          ]),
          N("Overflow", { a: "can't empty", col: "blue", s: "12-14" }, [
            N("Dribbling, weak stream, feels full", { a: "says", s: "12" }, [
              N("Detrusor underactivity or outlet obstruction", { a: "why", k: "bad", d: "Neuropathy, cord problems or drugs weaken the squeeze; BPH, stricture, prolapse or prior slings block the outlet.", s: "13-14" })
            ])
          ]),
          N("Mixed", { a: "both", col: "orange", s: "17" }, [
            N("Stress leaks + urgency leaks", { a: "says", d: "Treat the most bothersome part first.", s: "17, 50" })
          ])
        ], { x: N("Functional: bladder fine, can't reach the toilet", { a: "also", d: "Mobility or cognition is the problem (standard teaching).", s: "7" }) })
      },

      /* ------------------------------------------------------------ work-up */
      {
        id: "workup", title: "Incontinence work-up and when to refer", icon: "🔎", lo: ["Incontinence LO 2-5"], layout: "tree",
        ask: "What does every patient get, what is only sometimes needed, and what sends them to urology early?",
        tree: N("New incontinence", { i: "🔎", s: "18-30" }, [
          N("History", { a: "first", col: "gold", s: "18-22" }, [
            N("Screening questions + bladder diary", { a: "use", d: "Cough leaks point to stress; urge leaks point to urgency; a diary records voids and leaks.", s: "18-19" }, [
              N("Review every drug", { a: "then", k: "key", go: "receptors", s: "20-22" })
            ])
          ]),
          N("Exam", { a: "next", col: "blue", s: "23-24" }, [
            N("Abdomen, neuro, GU; DRE in men", { a: "focus", s: "23" }),
            N("Pelvic exam only if atypical, unsure or failed treatment", { a: "women", k: "key", s: "24" })
          ]),
          N("Tests", { a: "then", col: "green", s: "25-27" }, [
            N("UA for everyone", { a: "always", k: "key", s: "25" }),
            N("Bladder stress test, PVR", { a: "sometimes", d: "A cough leak confirms stress; a PVR checks for retention.", s: "26" }),
            N("Urodynamics: specialist, not routine", { a: "not first", s: "27" })
          ]),
          N("Refer early", { a: "red flags", col: "red", k: "bad", s: "28-30" }, [
            N("Men: abnormal PSA or DRE, pain, hematuria", { a: "men", s: "28" }),
            N("Women: recurrent UTI, prolapse past hymen, high PVR, prior pelvic surgery or radiation", { a: "women", s: "29-30" })
          ])
        ])
      },

      /* ------------------------------------------------------------ receptors */
      {
        id: "receptors", title: "The bladder's receptors and the drugs that hit them", icon: "💊", lo: ["Incontinence LO 3, 6", "Neurogenic bladder LO 1", "BPH LO 5-6"], layout: "spine",
        ask: "Which receptor makes the bladder squeeze, which relaxes it, and which tightens the outlet?",
        center: "Bladder receptors", centerI: "🎛️", centerS: "43, 61",
        centerD: "Parasympathetic (pelvic nerve, M3) squeezes the detrusor. Sympathetic norepinephrine relaxes the detrusor (beta-3) and tightens the bladder neck and prostate (alpha-1).",
        branches: [
          N("M3: detrusor squeezes", { i: "⬇️", col: "violet", s: "42-43, 61" }, [
            N("Block it: antimuscarinics", { a: "less squeeze", k: "good", d: "Oxybutynin, tolterodine, trospium, fesoterodine, darifenacin, solifenacin for urgency.", s: "41-42" }),
            N("Stimulate it: bethanechol", { a: "more squeeze", d: "Helps a hypotonic bladder empty.", s: "60-61" }),
            N("Anticholinergic side drugs → retention", { a: "danger", k: "bad", l: ["antihistamines", "TCAs", "antipsychotics"], s: "20-22" })
          ]),
          N("Beta-3: detrusor relaxes", { i: "😌", col: "teal", s: "43, 46" }, [
            N("Mirabegron (Myrbetriq)", { a: "agonist", k: "good", d: "More storage without anticholinergic effects; watch blood pressure.", s: "46" })
          ]),
          N("Alpha-1: neck and prostate tighten", { i: "🔒", col: "orange", s: "43, 92" }, [
            N("Block it: alpha-1 blockers", { a: "open outlet", k: "good", d: "Tamsulosin and friends relieve BPH obstruction.", s: "92-98" }),
            N("Stimulate it: decongestants", { a: "danger", k: "bad", d: "Pseudoephedrine tightens the outlet and can cause retention in BPH.", s: "20, 91" })
          ]),
          N("Pudendal nerve: external sphincter", { i: "🚪", col: "gray", s: "43" }, [
            N("Duloxetine raises sphincter tone", { a: "SUI", d: "Serotonin and norepinephrine reuptake inhibition boosts pudendal tone.", s: "21, 35" })
          ])
        ]
      },

      /* ------------------------------------------------------------ stress tx */
      {
        id: "stress-tx", title: "Treating stress incontinence", icon: "🏋️", lo: ["Incontinence LO 5"], layout: "tree",
        ask: "What comes before surgery, and which surgery fits which patient?",
        tree: N("Stress incontinence", { i: "🏋️", s: "31-39" }, [
          N("Kegels, weight loss, devices", { a: "first", col: "green", k: "good", d: "Pelvic floor training first; a pessary supports the urethra; vaginal estrogen for atrophy.", s: "31-33" }, [
            N("No FDA-approved drug", { a: "drugs", k: "key", d: "Duloxetine off label if depressed too; alpha agonists no longer recommended.", s: "35" }, [
              N("Surgery if still bothersome", { a: "then", s: "36-39" }, [
                N("Women: mid-urethral sling (TVT, TOT)", { a: "women", k: "key", d: "Wait until childbearing is done; bladder neck sling as backup; bulking for some.", s: "38-39" }),
                N("Men: bulking, perineal sling or AUS", { a: "men", d: "AUS for severe leaks or prior radiation; sling if poor dexterity; bulking for mild leaks.", s: "36-37" })
              ])
            ])
          ])
        ])
      },

      /* ------------------------------------------------------------ urge tx */
      {
        id: "urge-tx", title: "Treating urgency incontinence", icon: "🚽", lo: ["Incontinence LO 6"], layout: "tree",
        ask: "What is the ladder, and who shouldn't get an antimuscarinic?",
        tree: N("Urgency incontinence / OAB", { i: "🚽", s: "40" }, [
          N("Bladder training, Kegels, cut caffeine", { a: "step 1", col: "green", k: "good", s: "31-32, 40" }, [
            N("Antimuscarinic or mirabegron", { a: "step 2", col: "violet", d: "Follow up in 4-6 weeks for effect, side effects and retention; full effect may take up to 12 weeks.", s: "40-46" }, [
              N("Antimuscarinic: avoid if...", { a: "check", k: "bad", l: ["narrow-angle glaucoma", "myasthenia gravis", "gastric retention", "uncontrolled tachyarrhythmia"], d: "Also dementia risk in the elderly; solifenacin and tolterodine prolong QT.", s: "44-45" }),
              N("Mirabegron: avoid if uncontrolled HTN", { a: "check", k: "bad", s: "46" }),
              N("Refer: Botox, PTNS, sacral nerve stimulation", { a: "step 3", k: "key", d: "Botox needs willingness to self-catheterize.", s: "40, 48" }, [
                N("Indwelling catheter last resort", { a: "step 4", s: "40" })
              ])
            ])
          ])
        ])
      },

      /* ------------------------------------------------------------ neurogenic */
      {
        id: "neuro", title: "Neurogenic bladder", icon: "🧠", lo: ["Neurogenic bladder LO 1"], layout: "tree",
        ask: "Where is the lesion, what does the bladder do, and how do you keep the kidneys safe?",
        tree: NX("Nerve damage to the bladder", { i: "🧠", d: "Causes are CNS, peripheral nerve, or both.", s: "52" }, [
          N("Flaccid (hypotonic)", { a: "sacral / peripheral", col: "blue", s: "52, 55" }, [
            N("High volume, low pressure", { a: "so", d: "Overflow leaks, retention and UTIs.", s: "52, 54" }, [
              N("Catheterize; bethanechol may help", { a: "treat", k: "good", s: "58, 60" })
            ])
          ]),
          N("Spastic (hypertonic)", { a: "above the sacrum", col: "red", s: "52, 55" }, [
            N("Small volume, high pressure", { a: "so", k: "bad", d: "Detrusor sphincter dyssynergia pushes pressure up into the kidneys.", s: "55" }, [
              N("Antimuscarinic; alpha-blocker for the outlet", { a: "treat", k: "good", s: "60" })
            ])
          ])
        ], { j: N("Catheter: intermittent if able, Foley mainstay, suprapubic in SCI", { a: "both", k: "key", s: "58" }) })
      },

      /* ------------------------------------------------------------ BPH why */
      {
        id: "bph-why", title: "Why BPH happens and why it blocks", icon: "🌰", lo: ["BPH LO 1-2"], layout: "tree",
        ask: "Which tissue grows, what drives it, and which drug hits which part?",
        tree: N("Aging + testicular androgens", { i: "⏳", d: "Both are essential; testosterone becomes DHT by 5-alpha reductase.", s: "71-72" }, [
          N("DHT drives growth", { a: "so", col: "pink", s: "71-72" }, [
            N("Transitional zone nodules around the urethra", { a: "where", k: "key", d: "Nodules are mostly stroma; growth here squeezes the urethra.", s: "69-70" }, [
              N("Static obstruction (bulk)", { a: "1", d: "Shrink it with a 5-ARI.", s: "64, 100" }),
              N("Dynamic obstruction (smooth muscle tone)", { a: "2", d: "Alpha-1 receptors in the stroma tighten; relax them with an alpha-blocker.", s: "64, 95" })
            ])
          ])
        ])
      },

      /* ------------------------------------------------------------ BPH dx */
      {
        id: "bph-dx", title: "Diagnosing BPH", icon: "🩺", lo: ["BPH LO 3"], layout: "tree",
        ask: "How do you grade it, what do you feel, and what must you not miss?",
        tree: N("Man with LUTS", { i: "🩺", s: "73-74" }, [
          N("Storage vs voiding symptoms", { a: "sort", col: "gold", d: "Frequency, urgency, nocturia store; weak stream, hesitancy, straining void.", s: "74" }, [
            N("IPSS: 0-7 mild, 8-19 moderate, 20-35 severe", { a: "grade", k: "num", s: "75" })
          ]),
          N("DRE", { a: "feel", col: "blue", s: "78-81" }, [
            N("Smooth, rubbery, symmetric = BPH", { a: "typical", k: "good", s: "78" }),
            N("Nodule or asymmetry = cancer; very tender = prostatitis", { a: "not BPH", k: "bad", s: "78, 82" })
          ]),
          N("Tests", { a: "order", col: "green", s: "83-87" }, [
            N("UA; PSA after shared decision; PVR, uroflow", { a: "initial", d: "Creatinine up → renal ultrasound; hematuria or smoking → cytology and cystoscopy.", s: "83-87" })
          ]),
          N("Look-alikes", { a: "rule out", col: "red", k: "bad", l: ["prostate cancer", "stricture", "bladder cancer", "stones", "UTI / prostatitis"], s: "89" })
        ])
      },

      /* ------------------------------------------------------------ BPH tx */
      {
        id: "bph-tx", title: "Treating BPH", icon: "🛠️", lo: ["BPH LO 4-8"], layout: "tree",
        ask: "Which drug for which man, and when does he need surgery?",
        tree: N("Bothersome BPH", { i: "🛠️", s: "90-118" }, [
          N("Lifestyle first", { a: "step 1", col: "green", d: "Evening fluids, caffeine and alcohol down, double voiding, stop offending drugs.", s: "90-91" }, [
            N("Alpha-1 blocker", { a: "most common", col: "orange", d: "Fast relief; floppy iris, orthostasis, ejaculatory problems; 2nd gen at bedtime.", s: "94-98" }),
            N("5-ARI if prostate > 50-60 g", { a: "big gland", col: "pink", d: "Up to 6 months; halves PSA; shrinks gland; slows progression; Category X.", s: "100-104" }),
            N("Tadalafil (Cialis) if ED too", { a: "ED", col: "violet", s: "107" }),
            N("Add anticholinergic if storage symptoms and low PVR", { a: "irritative", col: "teal", s: "108-109" })
          ]),
          N("Surgery", { a: "if", col: "red", d: "Failed 12-24 months of combo, renal insufficiency, refractory retention, median lobe.", s: "112" }, [
            N("TURP gold standard", { a: "best", k: "key", d: "Retrograde ejaculation most common; bipolar avoids TURP syndrome.", s: "113-115" }),
            N("TUIP keeps ejaculation; MIST fewer sexual effects", { a: "gentler", s: "116-117" }),
            N("Open prostatectomy for huge glands", { a: "big", s: "118" })
          ])
        ])
      },

      /* ------------------------------------------------------------ CUR */
      {
        id: "cur", title: "Chronic urinary retention", icon: "🚱", lo: ["Retention LO 1-3"], layout: "tree",
        ask: "How do you prove it, why does it matter, and what do you treat?",
        tree: NX("Bladder doesn't empty, slowly", { i: "🚱", d: "Usually painless, unlike acute retention.", s: "120, 128" }, [
          N("Detrusor underactivity", { a: "weak squeeze", col: "blue", l: ["anticholinergics", "diabetes", "MS", "Parkinson's", "cord injury"], s: "123" }),
          N("Outlet obstruction", { a: "blocked", col: "orange", l: ["BPH", "stricture", "prolapse", "constipation", "diverticulum"], s: "124-127" })
        ], { j: N("PVR > 300 mL twice over 6 months", { a: "diagnose", k: "num", d: "Measure within 10 minutes of voiding and repeat; 100-200 mL needs correlation.", s: "121, 130" }, [
          N("Infection and high pressure → upper tract damage", { a: "why it matters", k: "bad", s: "129" }, [
            N("Treat the retention (CISC) and the cause", { a: "treat", k: "good", d: "Meds are ineffective for detrusor underactivity; fixing an obstruction often ends retention.", s: "132-135" })
          ])
        ]) })
      }
    ]
  });
})();
