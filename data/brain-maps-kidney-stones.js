/* Brain maps: Kidney Stones (Raaf), 86 slides. Facts are from the deck; anything else is marked (standard teaching).
   No doses or statistics; size cutoffs are tested. Drugs by brand AND generic. Map ids and box positions are
   progress keys: add boxes at the END of a kids list. */
(function () {
  "use strict";
  var N = BrainMaps.N;

  BrainMaps.lecture("gu-nephrology", {
    id: "kidney-stones",
    title: "Kidney Stones",
    short: "Kidney Stones",
    by: "Raaf",
    slides: 86,
    maps: [

      /* ------------------------------------------------------------ whole lecture */
      {
        id: "big", title: "The whole lecture on one page", icon: "🧠", lo: ["All outline parts"], layout: "spine",
        ask: "Too much solute, too little water: how does that become a stone, and what happens next?",
        center: "Too much solute + too little water", centerI: "🪨", centerS: "4-6",
        centerD: "Urine is solutes in water. Concentrate it (more calcium/oxalate/uric acid, or dehydration) and it supersaturates, crystallizes and grows into a stone.",
        branches: [
          N("How a stone forms", { i: "⚗️", col: "teal", go: "form", s: "4-14" }),
          N("Four stone types", { i: "🧩", col: "gold", go: "types", l: ["calcium", "struvite", "uric acid", "cystine"], s: "9-20" }),
          N("Why it hurts + will it pass?", { i: "😣", col: "red", go: "pain", s: "21-28" }),
          N("Presentation + mimics", { i: "🩺", col: "pink", go: "present", s: "30-40" }),
          N("Workup + imaging", { i: "🖥️", col: "blue", go: "workup", s: "42-50" }),
          N("Medical treatment + who's admitted", { i: "💊", col: "green", go: "medical", s: "52-60, 78-81" }),
          N("Procedures by size", { i: "🔧", col: "orange", go: "surgery", s: "61-71" }),
          N("Prevent the next one", { i: "🚰", col: "teal", go: "prevent", s: "72-77" }),
          N("Pregnant patient", { i: "🤰", col: "violet", go: "pregnancy", s: "83-84" })
        ]
      },

      /* ------------------------------------------------------------ formation */
      {
        id: "form", title: "How a stone forms, and the calcium paradox", icon: "⚗️", lo: ["Outline 1"], layout: "tree",
        ask: "Why does cutting dietary calcium make calcium oxalate stones WORSE?",
        tree: N("Urine: solutes in water", { i: "⚗️", l: ["calcium", "oxalate", "uric acid", "phosphate", "sodium", "potassium"], s: "4-5" }, [
          N("More solute OR less water", { a: "if", col: "red", d: "A metabolic imbalance plus dehydration.", s: "6" }, [
            N("Supersaturation → crystals → stone", { a: "so", k: "bad", s: "4-5" })
          ]),
          N("Calcium oxalate: two routes, one endpoint", { a: "most stones", col: "gold", s: "11-12" }, [
            N("Direct: high calcium floods the urine", { a: "1", d: "Hyperparathyroidism, immobilization, absorptive or renal hypercalciuria.", s: "10, 12" }),
            N("Indirect: low dietary calcium", { a: "2", k: "key", d: "Gut calcium normally binds oxalate (the 'sponge') so it leaves in stool. Remove it and oxalate is absorbed and reaches the urine.", s: "12-14" }),
            N("Randall's plaque anchors it", { a: "starts on", d: "A calcification on injured papillary tissue where calcium oxalate stones grow.", s: "11" })
          ]),
          N("So: keep NORMAL calcium, cut sodium + animal protein", { a: "lesson", col: "green", k: "good", d: "A normal-calcium, low-sodium, low-animal-protein diet beat a low-calcium diet.", s: "13-14" })
        ])
      },

      /* ------------------------------------------------------------ types */
      {
        id: "types", title: "Four stone types and their clues", icon: "🧩", lo: ["Outline 1"], layout: "spine",
        ask: "For each stone: what causes it, what does the urine/x-ray show, and what prevents it?",
        center: "Know the type → choose prevention", centerI: "🧩", centerS: "9",
        centerD: "Stone type informs prognosis and the best prevention; stones can be mixed.",
        branches: [
          N("Calcium (most common)", { i: "🦴", col: "gold", d: "Calcium oxalate (most) or phosphate. High urine calcium from hyperparathyroidism, immobilization, gut or renal hypercalciuria. Radiopaque. Prevent: thiazide (high urine Ca), potassium citrate (low citrate), allopurinol (high urine uric acid).", l: ["radiopaque", "thiazide / K citrate"], s: "10-14, 50, 77" }),
          N("Struvite (infection stone)", { i: "🦠", col: "red", d: "Mg-ammonium-phosphate. Women with recurrent UTIs; urea-splitting bugs (Proteus, Providencia, Klebsiella, Staph) make ammonia and alkaline urine (pH > 7). Coffin-lid crystals. Forms STAGHORN calculi: antibiotics can't penetrate → urosepsis, kidney loss; most need surgery (PCNL).", l: ["alkaline urine", "coffin lids", "staghorn"], s: "15-18, 67" }),
          N("Uric acid", { i: "🍖", col: "orange", d: "Gout patients; acidic urine. Radiolucent: invisible on x-ray (no calcium). Prevent: potassium citrate (raise pH), limit purines (beer, shellfish, red meat); check serum uric acid.", l: ["radiolucent", "acidic urine", "K citrate"], s: "19, 50, 73, 76-77" }),
          N("Cystine", { i: "🧬", col: "violet", d: "Cystinuria: autosomal recessive defect in proximal tubule cystine reabsorption. Rare in adults, more in kids. Hexagonal crystals. Prevent: potassium citrate first line.", l: ["genetic", "hexagons", "kids"], s: "20, 77" })
        ]
      },

      /* ------------------------------------------------------------ pain + passage */
      {
        id: "pain", title: "Why it hurts, and will it pass?", icon: "😣", lo: ["Outline 1"], layout: "tree",
        ask: "Why does a stone in the ureter hurt but one sitting in the kidney doesn't, and what predicts passage?",
        tree: N("Stone moves into the ureter", { i: "🪨", s: "21" }, [
          N("Obstruction → hydronephrosis → stretches Gerota's fascia", { a: "so", col: "red", k: "bad", d: "Flank pain. A migrating stone hurts too; a stone sitting in the kidney doesn't.", s: "21-22, 33" }),
          N("Creatinine usually stays normal", { a: "because", col: "blue", k: "key", d: "The other kidney compensates. A rising Cr → solitary kidney or prior kidney disease. Complete obstruction is rare; observing up to 4 weeks is reasonable.", s: "23" }),
          N("Where it sticks", { a: "3 narrow spots", col: "gold", rail: true, s: "26-27" }, [
            N("UPJ (pelvis narrows into ureter)", { s: "26" }),
            N("Pelvic brim (crosses iliac vessels)", { s: "26" }),
            N("UVJ: the MOST common", { k: "key", d: "Narrowest, squeezed by bladder muscle.", s: "26" })
          ]),
          N("Will it pass?", { a: "predict", col: "green", d: "Size and location are the strongest predictors; smaller and more distal pass more easily. Most that pass do so within 4 weeks.", s: "24-25, 28" }, [
            N("≤ 4 mm: likely passes", { a: "yes", k: "good", s: "25" }),
            N("> 10 mm, jagged, proximal: unlikely", { a: "no", k: "bad", s: "25" })
          ])
        ])
      },

      /* ------------------------------------------------------------ presentation */
      {
        id: "present", title: "Presentation, mimics and red flags", icon: "🩺", lo: ["Outline 2"], layout: "tree",
        ask: "Writhing flank pain with blood in the urine: what else could it be, and what makes it dangerous?",
        tree: N("Renal colic", { i: "😣", d: "Crampy flank pain radiating to the groin, never fully gone; writhing, can't get comfortable; N/V; hematuria in most. History: prior or family stones, low fluids, animal protein, gout, hyperparathyroidism.", s: "30, 34" }, [
          N("By location", { a: "varies", col: "blue", l: ["upper ureter: flank/CVA, to the abdomen", "mid ureter: lower quadrant + urgency, dysuria (mimics cystitis)", "non-obstructing: painless gross hematuria (think cancer)"], s: "32-33" }),
          N("Exam: restless, moving", { a: "contrast", col: "gray", d: "An acute abdomen lies still with a rigid belly. Unilateral CVA pain + abrupt onset + hematuria strongly suggests a stone.", s: "35" }),
          N("Don't miss the mimics", { a: "danger", col: "red", s: "36-39" }, [
            N("Ruptured AAA", { a: "#1 misdiagnosis", k: "bad", d: "Stones don't cause hypotension. Get a CT.", s: "36" }),
            N("Renal artery infarct", { a: "also", d: "Sudden flank pain, hematuria, ↓ function; non-contrast CT can look normal early.", s: "37" }),
            N("Others", { a: "ddx", l: ["dissection", "pyelo, RCC", "biliary colic, appendicitis, diverticulitis", "ectopic, ovarian torsion", "testicular torsion, epididymitis"], s: "38-39" })
          ]),
          N("Infection = emergency", { a: "watch", col: "orange", k: "key", d: "Fever, chills, sepsis, + nitrites/LE/WBCs → culture. Also poor-outcome risks: DM, HTN, CKD, single/horseshoe/transplant kidney, bilateral obstruction, hard prior stones.", s: "31, 40" })
        ])
      },

      /* ------------------------------------------------------------ workup */
      {
        id: "workup", title: "Workup: labs and which image", icon: "🖥️", lo: ["Outline 3"], layout: "tree",
        ask: "Which labs matter, and why is non-contrast CT the gold standard but not always the right first test?",
        tree: N("Suspected stone", { i: "🔎", s: "42-44" }, [
          N("Labs", { a: "order", col: "gold", d: "UA + culture (infection), CBC, BMP (kidney function), urine hCG in EVERY woman who could be pregnant (ectopic!). Hematuria helps but some stone patients have none.", s: "42-43" }),
          N("Image first-time stones", { a: "then", col: "blue", d: "Confirms the stone, size, location, hydronephrosis; guides management if it won't pass.", s: "44" }, [
            N("Non-contrast CT: gold standard", { a: "best", k: "key", d: "Fast, no contrast, finds other disease; shows ureteral dilation, fat stranding. But no contrast = no kidney function and weaker for AAA, infarct, abscess.", s: "45-47" }),
            N("Ultrasound", { a: "pregnancy, kids, no CT", d: "Shows hydronephrosis and kidney size; misses small stones; operator-dependent; obesity limits it.", s: "48-49" }),
            N("KUB x-ray", { a: "follow-up only", d: "Can't rule in/out. Most stones radiopaque (calcium); uric acid radiolucent; struvite and cystine hard to see. Use it to track a known visible stone.", s: "50" })
          ])
        ])
      },

      /* ------------------------------------------------------------ medical */
      {
        id: "medical", title: "Medical treatment, disposition and follow-up", icon: "💊", lo: ["Outline 4"], layout: "tree",
        ask: "Pain, nausea, passage, home or admit: what do you give, and when does a stone patient stay?",
        tree: N("Goals: relieve pain, protect the kidney, help it pass", { i: "🎯", d: "IV fluids only to replace losses; extra fluid doesn't speed passage or ease pain.", s: "52-53" }, [
          N("Pain: NSAIDs first", { a: "1", col: "green", d: "Block prostaglandins acting on the ureter; work fast, fewer rescue doses and less vomiting than opioids. IV ketorolac (Toradol) when kidney function allows; avoid in older patients, pregnancy, CKD, GI bleed.", s: "54-55" }, [
            N("Opioids only if", { a: "else", l: ["NSAID contraindicated", "GFR < 30", "NSAIDs not enough"], d: "Morphine, hydromorphone (Dilaudid), oxycodone (Percocet), hydrocodone (Vicodin).", s: "56" })
          ]),
          N("Nausea", { a: "2", col: "blue", d: "Ondansetron (Zofran) common; metoclopramide (Reglan) is the one studied in colic, a dopamine blocker that also eases pain. Both prolong QT.", s: "57" }),
          N("Help it pass: tamsulosin (Flomax)", { a: "3", col: "teal", k: "key", d: "α-blocker relaxes the ureter: faster passage, less pain. Strongly for distal stones ≤ 10 mm (best > 5 mm); up to 4 weeks. Possible orthostasis.", s: "59-60" }),
          N("Admit", { a: "if", col: "red", l: ["fever / infection", "renal insufficiency, worsening", "intractable pain", "irregular or proximal stone", "repeat ED visits"], d: "Infected: IV cefepime, piperacillin-tazobactam (Zosyn) or ciprofloxacin.", s: "58, 78" }),
          N("Home", { a: "most", col: "green", k: "good", d: "Stone < 6 mm, no infection or kidney impairment. Strainer to catch the stone; return for fever, vomiting, uncontrolled pain; NSAID ± short opioid; urology within 7 days (also for hematuria with no stone).", s: "78-81" })
        ])
      },

      /* ------------------------------------------------------------ surgery */
      {
        id: "surgery", title: "Procedures: pick by size and place", icon: "🔧", lo: ["Outline 4"], layout: "tree",
        ask: "Small, medium, huge or lower pole: which procedure, and when must you drain first?",
        tree: N("Medical management failed or stone too big", { i: "🔧", d: "For pain, infection or obstruction; asymptomatic stones < 5 mm generally don't need surgery.", s: "61-62" }, [
          N("Emergent", { a: "first", col: "red", k: "bad", d: "Obstructing stone + UTI/sepsis → urgent DRAINAGE (stent or nephrostomy), remove stone later. Bilateral obstruction + AKI. Treat a concurrent UTI first.", s: "62, 68" }),
          N("< 1 cm", { a: "size", col: "green", d: "Tamsulosin trial (≤ 10 mm, 4 weeks), or SWL / URS if pain or infection.", s: "68, 70" }),
          N("1-2 cm", { a: "size", col: "gold", d: "Lower pole (harder to clear, must travel up): URS or PCNL. Elsewhere: SWL or URS.", s: "68, 70" }),
          N("> 2 cm or staghorn: PCNL", { a: "size", col: "orange", k: "key", s: "67, 70" }),
          N("The procedures", { a: "how", col: "blue", rail: true, s: "63-67, 71" }, [
            N("SWL: shock waves from outside", { d: "Least invasive; fragments pass. Not in pregnancy or coagulopathy; worse in obesity.", s: "63-64" }),
            N("URS: scope + laser + basket", { d: "Up the urethra to the ureter; often a stent after (anatomy issues, solitary kidney, injury, edema).", s: "65-66" }),
            N("PCNL: through the flank", { d: "Nephroscope into the kidney; for > 2 cm and staghorn.", s: "67" }),
            N("Open surgery: rare", { d: "Failed endoscopy, complex staghorn or anatomy, BMI > 40.", s: "71" })
          ])
        ])
      },

      /* ------------------------------------------------------------ prevention */
      {
        id: "prevent", title: "Preventing the next stone", icon: "🚰", lo: ["Outline 5"], layout: "tree",
        ask: "Stones come back. What does everyone do, and how does the 24-hour urine pick the drug?",
        tree: N("Stones recur often", { i: "🔁", s: "7, 76" }, [
          N("Everyone", { a: "diet", col: "teal", k: "good", l: ["water for 2 L of urine/day", "low sodium", "NORMAL calcium", "less non-dairy animal protein", "less soda (fructose)", "less oxalate: spinach, beets, nuts, chocolate"], s: "73-75" }),
          N("Recurrent → metabolic workup", { a: "then", col: "blue", d: "Stone analysis, 24-h urine, Ca, phosphorus, BUN/Cr, albumin; PTH + vitamin D if Ca abnormal; serum uric acid for uric acid stones.", s: "76" }, [
            N("Match drug to the 24-h urine", { a: "treat", k: "key", rail: true, s: "77" }, [
              N("High urine Ca → thiazide", { s: "77" }),
              N("Low urine citrate → potassium citrate", { s: "77" }),
              N("Uric acid or cystine → potassium citrate (raise pH)", { s: "77" }),
              N("Ca oxalate + high urine uric acid → allopurinol", { s: "77" })
            ])
          ])
        ])
      },

      /* ------------------------------------------------------------ pregnancy */
      {
        id: "pregnancy", title: "Stones in pregnancy", icon: "🤰", lo: ["Outline 6"], layout: "tree",
        ask: "Same pain, different rules: what changes in imaging and drugs when she's pregnant?",
        tree: N("Pregnant with flank pain + hematuria", { i: "🤰", d: "Mostly 2nd-3rd trimester; same presentation.", s: "83" }, [
          N("Ultrasound first", { a: "image", col: "blue", d: "But most pregnant women have physiologic hydronephrosis, so it can mislead. Not enough? Low-dose CT or MRI with urology + OB; CT is acceptable in emergencies.", s: "83-84" }),
          N("Drugs", { a: "treat", col: "violet", s: "84" }, [
            N("NO NSAIDs", { a: "avoid", k: "bad", s: "84" }),
            N("Opioids for pain", { a: "use", s: "84" }),
            N("α-blockers are OK", { a: "use", k: "good", s: "84" })
          ]),
          N("No SWL", { a: "procedures", col: "red", k: "bad", d: "Shock wave lithotripsy is contraindicated in pregnancy.", s: "63" })
        ])
      }
    ]
  });
})();
