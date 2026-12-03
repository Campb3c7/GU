/* Brain maps: GU Procedures (Gardner), 44 slides. Facts are from the deck; anything else is marked (standard teaching).
   Map ids and box positions are progress keys: add boxes at the END of a kids list. */
(function () {
  "use strict";
  var N = BrainMaps.N;

  BrainMaps.lecture("gu-nephrology", {
    id: "gu-procedures",
    title: "GU Procedures",
    short: "GU Procedures",
    by: "Gardner",
    slides: 44,
    maps: [

      /* ------------------------------------------------------------ whole lecture */
      {
        id: "big", title: "The whole lecture on one page", icon: "🧠", lo: ["All LOs"], layout: "spine",
        ask: "Where along the urinary tract does each procedure work, and what problem does it solve?",
        center: "Urine must get out", centerI: "🚰", centerS: "2",
        centerD: "Almost every procedure here answers one question: where is urine stuck (or where do we need to look), and what is the least risky way to drain it or see it?",
        branches: [
          N("Bladder → out: catheters", { i: "🧷", col: "blue", go: "foley", l: ["Foley (indwelling)", "straight cath", "3-way + CBI", "condom/external"], s: "2-10" }),
          N("When NOT to cath the urethra", { i: "⛔", col: "red", go: "risks", l: ["urethral injury", "blood at meatus", "stricture", "artificial sphincter"], s: "11-15" }),
          N("Bypass the urethra: suprapubic", { i: "🕳️", col: "teal", go: "suprapubic", s: "16-18" }),
          N("Look inside: cystoscopy", { i: "🔭", col: "violet", go: "cysto", s: "19-21" }),
          N("Kidney → bladder blocked", { i: "🫘", col: "orange", go: "upper", l: ["ureteral stent (from below)", "nephrostomy (from the back)"], s: "22-27" }),
          N("Watch it work: VCUG + Lasix scan", { i: "🎞️", col: "gold", go: "imaging", s: "28-30, 34-36" }),
          N("No bladder: ileal conduit", { i: "♻️", col: "green", go: "conduit", s: "31-33" }),
          N("Tissue answer: renal biopsy", { i: "💉", col: "pink", go: "biopsy", s: "37-41" }),
          N("Anatomy vs function", { i: "⚖️", col: "gray", go: "anat-fx", s: "42-44" })
        ]
      },

      /* ------------------------------------------------------------ LO 1, 3 Foley */
      {
        id: "foley", title: "Foley catheters: why, what kind, and how to order", icon: "🧷", lo: ["LO 1", "LO 3"], layout: "tree",
        ask: "Every Foley needs a reason. What are the four reasons, and what makes an order correct?",
        tree: N("Indwelling (Foley) catheter", { i: "🧷", d: "Drains the bladder or tracks urine output. Too often placed without a proper indication or left in too long: check every day whether it is still needed.", s: "2" }, [
          N("Parts", { a: "has", col: "gray", l: ["size in French (Fr) + mm", "drainage port", "balloon port (volume marked)", "balloon", "tip opening"], d: "A 3-way catheter adds a third port for irrigation.", s: "4" }),
          N("4 reasons to place it", { a: "only for", col: "blue", s: "5-9" }, [
            N("Monitoring", { a: "1", d: "Hourly to q-shift urine output in the critically ill; during long surgery, big fluid volumes or laparoscopy.", s: "5" }),
            N("\"I can't pee\"", { a: "2", d: "GU/gyn/colorectal surgery, urinary retention ± outlet obstruction, hematuria with clots, neurogenic bladder.", s: "7" }),
            N("Hygiene", { a: "3", d: "Immobilized (stroke, pelvic fracture), open sacral/perineal wounds with incontinence, end-of-life comfort, incontinence after every other therapy failed.", s: "8" }),
            N("Therapy", { a: "4", d: "Intravesical drug therapy for bladder cancer; irrigation after surgery to clear clots.", s: "9" })
          ]),
          N("Ordering urine output", { a: "write it", col: "gold", k: "key", s: "6" }, [
            N("q1h → q-shift, never q-day/q24h", { a: "rule", k: "key", d: "Frequency must fit the nurse:patient ratio, and a q1h order needs a measuring device: a catheter in the bladder.", s: "6" })
          ]),
          N("Clots + frank hematuria", { a: "special case", col: "red", s: "10" }, [
            N("3-way catheter + saline = CBI", { a: "use", k: "good", d: "Continuous bladder irrigation flushes clots so they can't obstruct outflow. Urine output can't be measured reliably during CBI; clamp the irrigation and it works like a normal Foley. The patient doesn't feel it.", s: "10" })
          ]),
          N("Alternatives first", { a: "consider", col: "green", l: ["external (condom) catheter, peri-wick", "suprapubic catheter", "intermittent straight cath"], s: "2-3" })
        ])
      },

      /* ------------------------------------------------------------ LO 2-3 risks */
      {
        id: "risks", title: "Catheter risks, contraindications and tricks", icon: "⛔", lo: ["LO 2", "LO 3"], layout: "tree",
        ask: "What can go wrong with a Foley, when must you never pass one, and what do you do instead?",
        tree: N("Before and after you cath", { i: "🧷" }, [
          N("Contraindications", { a: "check", col: "red", s: "11" }, [
            N("Absolute: urethral injury", { a: "only one", k: "bad", d: "Usually pelvic trauma. Clues: blood at the meatus or gross hematuria after trauma.", s: "11" }, [
              N("Call urology", { a: "so", k: "good", l: ["suprapubic catheter", "cystoscopy + urethral catheter over a wire"], s: "13" })
            ]),
            N("Relative", { a: "and", l: ["urethral stricture", "recent urethral/bladder surgery", "artificial sphincter"], s: "11" })
          ]),
          N("Complications", { a: "watch for", col: "orange", s: "12" }, [
            N("Infection: most common", { a: "#1", k: "key", s: "12" }),
            N("Mechanical", { a: "also", rail: true, s: "12" }, [
              N("Balloon malfunction", { s: "12" }),
              N("Balloon inflated in the urethra", { s: "12" }),
              N("Obstruction", { s: "12" }),
              N("Bleeding", { s: "12" }),
              N("False passage in the urethra", { s: "12" })
            ])
          ]),
          N("Remove it", { a: "when", col: "green", k: "good", d: "As soon as it is no longer needed: reassess daily in the hospital.", s: "14" }),
          N("Hard to pass?", { a: "try", col: "blue", s: "15" }, [
            N("Coudé tip", { a: "1", d: "Tip angled upward to ride over a bump such as an enlarged prostate (standard teaching).", s: "15" }),
            N("Cystoscopy + guidewire", { a: "2", s: "15" }),
            N("Suprapubic catheter", { a: "3", go: "suprapubic", s: "15" })
          ])
        ])
      },

      /* ------------------------------------------------------------ LO 3 suprapubic */
      {
        id: "suprapubic", title: "Suprapubic catheters", icon: "🕳️", lo: ["LO 3"], layout: "tree",
        ask: "Why go through the belly instead of the urethra, and how is it placed safely?",
        tree: N("Suprapubic catheter", { i: "🕳️", d: "Through the abdominal wall into the bladder: during another surgery or percutaneously.", s: "16" }, [
          N("Why choose it", { a: "because", col: "green", rail: true, s: "16" }, [
            N("No urethral trauma or stricture", { k: "good", s: "16" }),
            N("Less bacteriuria (at least for a while)", { k: "good", s: "16" }),
            N("Can still try to void, no re-cath", { k: "good", s: "16" }),
            N("Less in the way of sex; patients happier", { k: "good", s: "16" })
          ]),
          N("Before you stick", { a: "first", col: "gold", k: "key", d: "Sterile technique, local ± sedation. Ultrasound confirms a FULL bladder and no bowel loops in the path.", s: "18" }),
          N("Seldinger technique", { a: "then", col: "blue", s: "17" }, [
            N("Needle in, aspirate urine", { a: "1", s: "17" }, [
              N("Guidewire through needle", { a: "2", s: "17" }, [
                N("Needle out, dilator over wire", { a: "3", s: "17" }, [
                  N("Catheter in, balloon up, secure", { a: "4", k: "good", s: "17-18" })
                ])
              ])
            ])
          ])
        ])
      },

      /* ------------------------------------------------------------ LO 3 cysto */
      {
        id: "cysto", title: "Cystoscopy", icon: "🔭", lo: ["LO 3", "LO 4"], layout: "tree",
        ask: "What does a cystoscope let you see and do, and how does flexible differ from rigid?",
        tree: N("Cystoscopy", { i: "🔭", d: "Direct look at the urethra and bladder; the classic hematuria workup. Usually outpatient by urology, 5-10 minutes.", s: "19, 21" }, [
          N("Two scopes", { a: "choose", col: "violet", vs: true, s: "19" }, [
            N("Flexible", { d: "Dorsal lithotomy, anesthetic gel in the urethra, awake.", s: "19" }),
            N("Rigid", { d: "General anesthesia; used more often in women.", s: "19" })
          ]),
          N("How", { a: "steps", col: "blue", s: "20" }, [
            N("Scope up the urethra (inspect it)", { a: "1", s: "20" }, [
              N("Saline distends the bladder", { a: "2", s: "20" }, [
                N("Inspect walls on video", { a: "3", s: "20" })
              ])
            ])
          ]),
          N("What it can do", { a: "and", col: "green", l: ["evacuate clots", "remove polyps + stones", "biopsy masses/ulcers/inflammation", "dilate strictures", "place ureteral stents"], s: "21-22" }),
          N("Anatomy test", { a: "tests", col: "gray", go: "anat-fx", s: "43" })
        ])
      },

      /* ------------------------------------------------------------ LO 3 upper tract */
      {
        id: "upper", title: "Blocked ureter: stent or nephrostomy", icon: "🫘", lo: ["LO 3"], layout: "tree",
        ask: "A ureter is blocked and the kidney is swelling. Do you drain it from below or from the back?",
        tree: N("Ureter obstructed", { i: "🪨", l: ["stone", "tumor (inside or pressing in)", "pregnancy", "abscess", "retroperitoneal fibrosis", "clot / ureteral damage"], s: "22, 24" }, [
          N("Hydronephrosis", { a: "so", k: "bad", d: "The kidney above the block dilates massively and starts to lose function.", s: "24" }, [
            N("Ureteral stent: from below", { a: "fix 1", col: "blue", s: "22-23" }, [
              N("How", { a: "placed", d: "Soft double-J (pigtail) tube from renal pelvis to bladder, placed at cystoscopy under general anesthesia over a guidewire, or under fluoroscopy.", s: "22-23" }),
              N("How long", { a: "then", k: "key", d: "Usually ~1 week to heal; longer use needs an exchange every 3 months. Some have a string out the urethra; others need cystoscopy to remove.", s: "23" })
            ]),
            N("Nephrostomy tube (PCN): from the back", { a: "fix 2", col: "orange", s: "24-27" }, [
              N("Does", { a: "so", k: "good", l: ["drains that kidney", "lowers infection risk", "buys time to fix the block"], s: "25" }),
              N("How", { a: "placed", d: "US, fluoro or CT guides a needle through the back to the renal pelvis; urine aspirated + contrast confirms; dilate, Seldinger, suture. Tubes: Malecot or pigtail.", s: "26" }),
              N("Risks", { a: "watch", k: "bad", d: "Bleeding is the biggest. Manipulation can cause bacteremia/urosepsis, so antibiotics before and for 24 h after.", s: "27" })
            ])
          ])
        ])
      },

      /* ------------------------------------------------------------ LO 3-4 imaging */
      {
        id: "imaging", title: "Watching it work: VCUG and Lasix scan", icon: "🎞️", lo: ["LO 3", "LO 4"], layout: "tree",
        ask: "Which test shows reflux, and which one tells you how much work each kidney does?",
        tree: N("Dynamic GU tests", { i: "🎞️" }, [
          N("VCUG (voiding cystourethrogram)", { a: "bladder + urethra", col: "gold", d: "Anatomy = function.", s: "28, 44" }, [
            N("Catheter, contrast in under fluoro", { a: "fill", s: "28" }, [
              N("Contrast up a ureter = vesicoureteral reflux", { a: "look", k: "key", d: "Also shows diverticula, or a filling defect if a mass.", s: "28" })
            ]),
            N("Pull catheter, patient voids on fluoro", { a: "void", s: "29" }, [
              N("Reflux most likely while voiding", { a: "because", k: "key", d: "The bladder is under pressure. Also checks emptying, urethral diverticula, strictures and masses.", s: "29" }),
              N("Severe reflux → hydronephrosis", { a: "can cause", k: "bad", s: "30" })
            ])
          ]),
          N("Renal Lasix scan (scintigraphy, nuclear renogram)", { a: "each kidney", col: "teal", d: "Function > anatomy. Done in a well-hydrated patient: IV tracer is filtered and excreted while a gamma camera records each kidney.", s: "34-35, 44" }, [
            N("3 questions it answers", { a: "asks", rail: true, s: "34" }, [
              N("Perfusion: renal artery stenosis?", { s: "34" }),
              N("Filtration: CKD, scarring, mass?", { s: "34" }),
              N("Drainage: obstruction / hydronephrosis?", { s: "34" })
            ]),
            N("Reading it", { a: "results", k: "key", d: "Poor uptake (esp. after Lasix) = filtration problem; tracer that won't wash out = obstruction. Reported as each kidney's share, e.g. R 82% / L 18%.", s: "36" })
          ])
        ])
      },

      /* ------------------------------------------------------------ LO 3-4 conduit */
      {
        id: "conduit", title: "Ileal conduit", icon: "♻️", lo: ["LO 3", "LO 4"], layout: "tree",
        ask: "The bladder is gone. How does a piece of bowel take its place, and what does that mean for the urine?",
        tree: N("Radical cystectomy (bladder removed)", { i: "🔪", s: "31" }, [
          N("Ileal conduit (urostomy, urinary diversion)", { a: "so build", col: "green", s: "31-32" }, [
            N("Resect a short piece of ileum", { a: "1", d: "Bowel rejoined end-to-end.", s: "31" }, [
              N("Ureters sewn to that piece, below the kidneys", { a: "2", s: "31" }, [
                N("One end closed, other end = stoma", { a: "3", d: "Usually right lower abdomen.", s: "31-32" })
              ])
            ])
          ]),
          N("Living with it", { a: "then", col: "orange", s: "33" }, [
            N("Urine drips into an ostomy bag", { a: "always", s: "33" }),
            N("Urine is always \"dirty\"", { a: "so", k: "key", d: "The stoma means bacteria will always grow in the urine: don't treat bacteriuria alone (standard teaching).", s: "33" })
          ])
        ])
      },

      /* ------------------------------------------------------------ LO 3 biopsy */
      {
        id: "biopsy", title: "Percutaneous renal biopsy", icon: "💉", lo: ["LO 3"], layout: "tree",
        ask: "When is a kidney biopsy worth the bleeding risk, and when must you not do it?",
        tree: N("Renal biopsy", { i: "💉", d: "Usually interventional radiology. Ultrasound finds the best site (lower pole); local anesthetic; 16 G core needle.", s: "37-38" }, [
          N("Why", { a: "gives", col: "blue", k: "good", d: "Shows disease activity and chronicity, guides prognosis and therapy, and proves kidney involvement in systemic disease (SLE, RA, amyloid, myeloma).", s: "41" }),
          N("Indications", { a: "do it for", col: "green", rail: true, s: "39" }, [
            N("Proteinuria 1-2 g/day, unless DM or HTN explains it", { s: "39" }),
            N("New idiopathic nephrotic syndrome", { d: "No DM, HTN, amyloid or overt cancer.", s: "39" }),
            N("Acute nephritic syndrome", { s: "39" }),
            N("AKI with no identifiable cause", { s: "39" })
          ]),
          N("Contraindications", { a: "avoid if", col: "red", rail: true, s: "40" }, [
            N("Bleeding diathesis", { k: "bad", s: "40" }),
            N("Uncontrolled HTN (fix first)", { k: "bad", s: "40" }),
            N("Multiple bilateral cysts / tumor", { s: "40" }),
            N("Horseshoe or solitary kidney", { s: "40" }),
            N("Skin or renal infection", { s: "40" }),
            N("Small hyperechoic kidneys", { k: "key", d: "Irreversible disease: nothing left to treat.", s: "40" })
          ]),
          N("Main complication: bleeding", { a: "risk", col: "orange", k: "bad", d: "Bedrest 6-8 h after. Infection and puncturing other organs are very rare.", s: "38" })
        ])
      },

      /* ------------------------------------------------------------ LO 4 anatomy vs function */
      {
        id: "anat-fx", title: "Anatomy vs function", icon: "⚖️", lo: ["LO 4"], layout: "tree",
        ask: "Does this test show what the GU tract looks like, how well it works, or both?",
        tree: N("GU tests", { i: "⚖️", s: "42-44" }, [
          N("Function", { a: "how well", col: "blue", l: ["BUN / creatinine", "urinalysis", "urine output"], s: "42" }),
          N("Anatomy", { a: "what it looks like", col: "violet", l: ["cystoscopy", "renal biopsy"], s: "43" }),
          N("Both", { a: "and", col: "gold", s: "44" }, [
            N("CT with IV contrast: anatomy > function", { s: "44" }),
            N("VCUG: anatomy = function", { s: "44" }),
            N("Lasix scan: function > anatomy", { s: "44" })
          ])
        ])
      }
    ]
  });
})();
