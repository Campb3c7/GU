/* Brain maps: AKI & CKD Part II (Gulczinski), acute kidney injury, 75 slides, LOs 8-14. Facts are from the deck;
   blank class slides are answered with standard teaching (as in Slide by slide). Map ids and box positions are progress
   keys: add boxes at the END of a kids list. */
(function () {
  "use strict";
  var N = BrainMaps.N;

  BrainMaps.lecture("gu-nephrology", {
    id: "aki-part-2",
    title: "AKI Part II: Acute kidney injury",
    short: "AKI Part II",
    by: "Gulczinski",
    slides: 75,
    maps: [

      /* ------------------------------------------------------------ whole lecture */
      {
        id: "big", title: "The whole lecture on one page", icon: "🧠", lo: ["All LOs"], layout: "tree",
        ask: "Creatinine jumped: how do you decide where the problem is, and what do you do about it?",
        tree: N("Creatinine rises abruptly", { i: "📈", d: "Most AKI patients have no symptoms: it's found on routine labs. Common (10-20% of admissions, 40-60% of ICU) and serious.", s: "3-4" }, [
          N("Is it AKI? KDIGO", { i: "📋", a: "first", go: "define", l: ["Cr ↑ ≥ 0.3 in 48 h", "Cr ≥ 1.5× baseline in 7 d", "UOP < 0.5 mL/kg/h × 6 h"], s: "5" }, [
            N("Where is the problem?", { i: "🧭", a: "then ask", k: "key", d: "Before the kidney, in the kidney, or after it. H&P + BUN:Cr + UA + FeNa + imaging answer it.", s: "6-9, 18-29" }, [
              N("Pre-renal", { i: "🚱", col: "blue", go: "prerenal", d: "Too little blood reaches the kidney to be cleaned. Tubules are fine, so they hold on to Na and urea.", s: "6, 37" }, [
                N("Fix perfusion: fluids, pressors", { k: "good", s: "36" })
              ]),
              N("Intrinsic (ATN 85%)", { i: "💥", col: "red", go: "atn", d: "The tubule cells are hurt by ischemia or toxins (also GN, AIN), so they can't reabsorb.", s: "8, 43" }, [
                N("Support until it recovers", { k: "good", go: "atn-care", s: "70-73" })
              ]),
              N("Post-renal", { i: "🚧", col: "violet", go: "postrenal", d: "Something blocks urine leaving; back-pressure damages the tubules.", s: "9, 40" }, [
                N("Restore urine flow ASAP", { k: "good", s: "41" })
              ])
            ])
          ]),
          N("Watch for the killers", { i: "🚨", a: "meanwhile", go: "dialysis", k: "bad", l: ["hyperkalemia", "acidosis", "volume overload", "uremia"], d: "If medical treatment fails → urgent hemodialysis.", s: "30-33" })
        ])
      },

      /* ------------------------------------------------------------ LO 8 define */
      {
        id: "define", title: "What AKI is: KDIGO and the three types", icon: "📋", lo: ["LO 8"], layout: "spine",
        ask: "What numbers define AKI, and what is the one idea behind each of the three types?",
        center: "Renal failure", centerI: "📋", centerS: "2",
        centerD: "The kidney fails to remove the end products of metabolism AND to regulate fluid, electrolytes and pH. Acute = often reversible; chronic = slowly progressive over years and rarely reversible.",
        branches: [
          N("KDIGO 2012: abrupt (≤ 48 h) loss of function", { i: "📏", col: "gold", rail: true, d: "One or more of:", s: "5" }, [
            N("Creatinine ↑ ≥ 0.3 mg/dL within 48 h", { k: "num", s: "5" }),
            N("Creatinine ≥ 1.5× baseline within 7 days", { k: "num", s: "5" }),
            N("Urine output < 0.5 mL/kg/h for > 6 h", { k: "num", d: "≈ < 35 mL/h in a 150-lb adult (controversial criterion).", s: "5" })
          ]),
          N("Why it matters", { i: "⚠️", col: "red", rail: true, s: "4" }, [
            N("Independent risk factor for death in the hospital", { s: "4" }),
            N("~15% progress to ESRD within 3 years", { s: "4" })
          ]),
          N("Pre-renal azotemia", { i: "🚱", col: "blue", go: "prerenal", d: "Less blood is sent to the kidney to be CLEANED (the 15%), but the kidney's own perfusion (the 5%) is intact.", s: "6-7" }),
          N("Intrinsic (renal) azotemia", { i: "💥", col: "red", go: "atn", d: "Direct injury to tubular cells so they can't reabsorb/secrete. 85% is ATN (ischemia or nephrotoxins); the rest GN and AIN.", s: "8" }),
          N("Post-renal azotemia", { i: "🚧", col: "violet", go: "postrenal", d: "Obstruction beyond the kidney; urine backing up into the tubules is toxic.", s: "9" }),
          N("How it presents", { i: "🩺", col: "green", rail: true, d: "Usually asymptomatic or hidden behind the underlying illness.", s: "3, 15" }, [
            N("Low or no urine output", { s: "15" }),
            N("Flank pain (usually one side), discolored urine", { s: "15" }),
            N("Edema, dyspnea, hypertension from volume overload", { s: "15" })
          ])
        ]
      },

      /* ------------------------------------------------------------ pre-renal */
      {
        id: "prerenal", title: "Pre-renal AKI: not enough blood to clean", icon: "🚱", lo: ["LO 8", "LO 10"], layout: "tree",
        ask: "Why does BUN rise faster than creatinine in pre-renal AKI, and why is the FeNa low?",
        tree: [
          N("Three ways perfusion falls", { i: "🩸", col: "blue", s: "37" }, [
            N("True volume loss", { l: ["hemorrhage", "vomiting, diarrhea", "burns", "over-diuresis", "poor intake"], s: "37" }),
            N("Low effective circulating volume", { l: ["heart failure", "cirrhosis", "nephrotic syndrome", "sepsis / vasodilation"], d: "Total body water may be high, but the arteries 'feel' empty.", s: "37" }),
            N("Renal vessel changes", { l: ["NSAIDs: afferent constriction", "ACEi/ARB: efferent dilation", "renal artery stenosis"], d: "Same GFR taps as Part I: close the inflow or open the outflow and glomerular pressure falls.", s: "37" })
          ]),
          N("GFR ↓ but tubules healthy", { i: "🧠", a: "result", k: "key", s: "6, 19" }, [
            N("Tubules hold on to Na + water + urea", { a: "so", d: "Slow flow through the tubule lets more urea be reabsorbed; healthy cells grab sodium.", s: "19" }, [
              N("Lab fingerprint", { a: "you see", rail: true, s: "19-20, 23-24" }, [
                N("BUN:Cr > 20:1", { d: "BUN rises by 2 mechanisms (less filtered + more reabsorbed), creatinine by 1.", s: "19-20" }),
                N("Urine Na < 20, FeNa < 1%", { s: "24" }),
                N("Urine osm > 500 (concentrated)", { s: "24" }),
                N("Bland sediment: hyaline / fine granular casts", { s: "23" })
              ])
            ])
          ]),
          N("Case: Aleesha", { i: "👵", col: "orange", k: "case", d: "67 y, T2DM + HFrEF, days of vomiting/diarrhea; BP 109/62, dry mucosa, dark urine. BUN 65 (23), Cr 1.7 (1.2) → ratio ~38: pre-renal.", s: "35" }, [
            N("Treat: restore perfusion", { a: "so", k: "good", l: ["IV fluids", "pressors if needed", "dose meds for GFR"], d: "Often already improving by the time labs show it.", s: "36" }),
            N("Left untreated → ischemic ATN", { a: "but", k: "bad", go: "atn", d: "Pre-renal comes first and can progress to ATN if severe enough.", s: "47" })
          ])
        ]
      },

      /* ------------------------------------------------------------ post-renal */
      {
        id: "postrenal", title: "Post-renal AKI: the blocked drain", icon: "🚧", lo: ["LO 8", "LO 10"], layout: "tree",
        ask: "Where can urine get blocked, what does imaging show, and how do you unblock it?",
        tree: N("Obstruction to urine flow", { i: "🚧", d: "Urine backs up into the tubules and becomes toxic to them.", s: "9, 40" }, [
          N("Where?", { a: "find the level", vs: true, s: "40" }, [
            N("Bladder outlet / urethra", { col: "violet", l: ["BPH", "prostate cancer", "urethral stricture", "kinked or clogged Foley", "neurogenic bladder", "anticholinergics"], s: "40" }),
            N("Ureters (both, or one in a solitary kidney)", { col: "blue", l: ["stones", "pelvic tumors", "retroperitoneal fibrosis", "external compression"], d: "One blocked ureter usually won't cause AKI because the other kidney compensates (standard teaching).", s: "40" })
          ]),
          N("Clues", { a: "suspect it when", rail: true, s: "11, 14, 23" }, [
            N("Hesitancy, retention, frequency (incomplete emptying)", { s: "11" }),
            N("Palpable bladder; restless or agitated patient; overflow incontinence", { s: "14" }),
            N("Enlarged prostate on rectal exam", { s: "14" }),
            N("Post-void residual > 200-250 mL", { k: "key", s: "14" }),
            N("Anuria", { d: "Total absence of urine suggests obstruction.", s: "23" })
          ]),
          N("Image it", { a: "confirm with", k: "key", d: "Hydronephrosis / hydroureter above the block.", s: "25-28" }, [
            N("Restore flow ASAP", { a: "then", rail: true, k: "good", s: "41-42" }, [
              N("Bladder outlet → Foley catheter", { s: "41-42" }),
              N("Ureter → ureteral stent (± stone removal)", { s: "41-42" }),
              N("Can't stent → percutaneous nephrostomy tube", { s: "41-42" })
            ])
          ]),
          N("Case: Ray", { i: "👴", col: "orange", k: "case", d: "79 y, muscle-invasive bladder cancer, prior pelvic radiation; 2 weeks right flank pain, then lethargy. CT: right hydronephrosis + hydroureter (tumor blocking the ureter).", s: "38-39" })
        ])
      },

      /* ------------------------------------------------------------ ATN pathophys */
      {
        id: "atn", title: "ATN: how the tubule fails", icon: "💥", lo: ["LO 11", "LO 12"], layout: "tree",
        ask: "What actually happens inside the tubule cells in ATN, and why do you see muddy brown casts?",
        tree: N("Ischemia or toxin hits the tubule", { i: "💥", d: "ATN = 85% of intrinsic AKI. True necrosis is rare; it's mostly cell DYSFUNCTION with a big GFR drop. Toxins can be exogenous (drugs) or endogenous (myoglobin).", s: "43" }, [
          N("Initiation phase", { a: "1", col: "red", d: "Worst in the straight proximal tubule and the medullary thick ascending limb.", s: "44-45" }, [
            N("Four things go wrong", { a: "inside", rail: true, s: "44-45" }, [
              N("Leaky epithelium → filtrate back-leaks", { s: "44" }),
              N("Na⁺/K⁺-ATPase damaged → Na + Ca build up → cells swell", { s: "44" }),
              N("Cells slough → clog the lumen → MUDDY BROWN granular casts", { k: "key", s: "45" }),
              N("Less NO + prostacyclin → more vasoconstriction; free radicals (worst on reperfusion)", { s: "45" })
            ]),
            N("Maintenance phase", { a: "2", col: "orange", d: "GFR stabilizes at a very low level for ~1-2 weeks; oliguria; uremic complications happen now.", s: "46, 73" }, [
              N("Recovery phase", { a: "3", col: "green", d: "Tubular cells regenerate; heavy diuresis can cause salt/water loss and hypovolemia (worse if diuretics were given).", s: "46, 73" }, [
                N("Outcome", { a: "then", k: "key", d: "Prognosis depends most on the underlying disease; mortality can approach 50%. Survivors often keep a modestly lower GFR and can't maximally concentrate urine.", s: "73" })
              ])
            ])
          ]),
          N("Lab fingerprint (vs pre-renal)", { a: "on labs", col: "violet", rail: true, d: "Damaged tubules can't reabsorb, so sodium and urea pour out.", s: "20, 23-24" }, [
            N("BUN:Cr stays ~15:1", { s: "20" }),
            N("Urine Na > 40, FeNa > 2%", { k: "key", s: "24" }),
            N("Urine osm < 350 (can't concentrate)", { s: "24" }),
            N("Muddy brown casts + renal tubular epithelial cells", { s: "23" })
          ]),
          N("Causes", { a: "comes from", go: "toxins", vs: true, s: "47, 69" }, [
            N("Ischemic", { col: "blue", d: "Anything causing hypotension or hypoxemia: shock, sepsis, dehydration, major surgery (vasodilating anesthetics + narcotics).", s: "47" }, [
              N("Prevent: spot the setting + the patient", { k: "good", d: "Risky settings: cardiac/vascular surgery, shock, sepsis. Risky patients: older, CKD, DM, HF, liver disease, volume depleted, on nephrotoxins. Fix electrolytes, hydrate, avoid nephrotoxins.", s: "48" })
            ]),
            N("Toxic", { col: "red", go: "toxins", l: ["aminoglycosides", "NSAIDs", "contrast", "myoglobin", "uric acid", "light chains"], s: "69" })
          ])
        ])
      },

      /* ------------------------------------------------------------ toxins */
      {
        id: "toxins", title: "Nephrotoxins: drugs, contrast and AIN", icon: "💊", lo: ["LO 11"], layout: "spine",
        ask: "For each drug, who is at risk, when does AKI appear, and what do you do?",
        center: "Exogenous nephrotoxins", centerI: "💊", centerS: "49-59, 69",
        centerD: "Drugs that poison the tubule directly, take away its blood flow, or trigger an allergic reaction (AIN).",
        branches: [
          N("Aminoglycosides", { i: "💉", col: "red", l: ["gentamicin", "tobramycin", "amikacin", "streptomycin", "neomycin"], d: "Some ATN in 10-25% of treated inpatients, even at therapeutic levels; keeping levels therapeutic reduces but doesn't abolish risk.", s: "50" }, [
            N("Old + CKD most vulnerable; ATN day 5-10, mild, NON-oliguric", { k: "key", a: "pattern", s: "51" }, [
              N("Stop the drug, hydrate gently, monitor", { k: "good", a: "treat", s: "51" })
            ])
          ]),
          N("NSAIDs / COX-2 inhibitors", { i: "💊", col: "orange", d: "Block prostaglandins. Healthy kidneys don't need them, but some patients depend on constant prostaglandin vasodilation.", s: "52-54" }, [
            N("Who depends on prostaglandins", { a: "risk in", l: ["CKD stage 3+", "volume depletion (diuresis, N/V)", "severe hypercalcemia", "HFrEF, nephrotic, ESLD"], s: "53" }, [
              N("Ischemic ATN", { k: "bad", a: "blocked →", d: "Improves 3-7 days after stopping; resolves in 1-3 weeks.", s: "53-54" })
            ]),
            N("Rarely: AIN with nephrotic-range proteinuria", { a: "also", d: "Idiosyncratic: ibuprofen, naproxen, fenoprofen.", s: "54" })
          ]),
          N("Iodinated contrast", { i: "🩻", col: "blue", d: "CT, cardiac cath, angiography. Toxicity 24-96 h after; recovery in 7-10 days. Mechanism unknown, NO effective treatment.", s: "56" }, [
            N("Risk factors", { a: "rare unless", l: ["CKD 3+", "diabetes", "age > 65", "volume depletion / low ECV", "big or repeated doses"], s: "57" }, [
              N("Prevent", { a: "so", k: "good", l: ["lowest contrast dose", "IV fluids before + after (care in HF)", "hold nephrotoxins 24-48 h", "N-acetylcysteine: inconsistent"], s: "58" })
            ])
          ]),
          N("Acute interstitial nephritis", { i: "🔥", col: "violet", d: "Allergic inflammation of the tubules and interstitium, usually to a drug (also connective tissue or infectious disease).", s: "49, 55" }, [
            N("Usual suspects", { a: "caused by", l: ["antibiotics: PCN, cephalosporins, sulfa, FQs, rifampin", "NSAIDs", "allopurinol", "phenytoin", "diuretics", "PPIs"], s: "55, 69" })
          ]),
          N("Others", { i: "☣️", col: "gray", rail: true, s: "59" }, [
            N("Cyclosporine: dose dependent; biopsy to tell toxicity from transplant rejection", { s: "59" }),
            N("Cisplatin, organic solvents, heavy metals (mercury, cadmium, arsenic)", { s: "59" })
          ]),
          N("Endogenous toxins", { i: "🧬", col: "pink", go: "endogenous", l: ["myoglobin", "hemoglobin", "uric acid", "light chains"], s: "60-68" })
        ]
      },

      /* ------------------------------------------------------------ endogenous */
      {
        id: "endogenous", title: "Endogenous toxins: myoglobin, hemoglobin, uric acid, light chains", icon: "🧬", lo: ["LO 11"], layout: "spine",
        ask: "What does the body release that poisons its own tubules, and how do you spot and treat each?",
        center: "The body poisons its own tubules", centerI: "🧬", centerS: "60-68",
        centerD: "Big molecules or crystals released in large amounts clog or injure the tubules.",
        branches: [
          N("Myoglobin (rhabdomyolysis)", { i: "💪", col: "red", d: "Muscle breakdown releases myoglobin that injures the tubules directly.", s: "60" }, [
            N("Causes", { a: "after", l: ["crush, trauma", "found down / immobilized", "extreme exertion", "seizures", "heat stroke, burns", "compartment syndrome", "statins, cocaine, alcohol"], s: "61" }),
            N("Clues", { a: "spot it", rail: true, s: "60, 62" }, [
              N("Muscle pain + dark brown urine", { s: "60" }),
              N("Dipstick + for blood but NO RBCs", { k: "key", d: "The dipstick reads myoglobin as hemoglobin.", s: "62" }),
              N("CPK very high (20,000-50,000+)", { s: "62" }),
              N("K⁺, PO₄, uric acid ↑ from lysed cells", { s: "62" })
            ]),
            N("Treat: IV fluids at a high rate ± bicarbonate", { k: "good", a: "so", d: "Alkaline fluid protects against K⁺ and prevents myoglobin and urate injury. Follow UOP, CK and creatinine daily.", s: "63" })
          ]),
          N("Hemoglobin (massive hemolysis)", { i: "🩸", col: "pink", d: "Transfusion reaction or severe hemolytic anemia overwhelms haptoglobin; free Hgb injures tubules.", s: "64" }, [
            N("Treat the cause + vigorous hydration", { k: "good", s: "64" })
          ]),
          N("Uric acid (tumor lysis)", { i: "💎", col: "violet", d: "Rapid cell turnover in lymphoma/ALL, especially after chemo. Crystals precipitate and obstruct the tubules; high PO₄ and K⁺ make it worse.", s: "65" }, [
            N("Tumor lysis syndrome", { a: "can become", k: "bad", l: ["K⁺ ↑", "PO₄ ↑", "uric acid ↑", "Ca²⁺ ↓"], d: "Oncologic emergency: AKI, seizures, arrhythmias.", s: "66" }, [
              N("Prevent: hydrate to ~3 L/day UOP + allopurinol or rasburicase", { k: "good", s: "66" })
            ])
          ]),
          N("Light chains (multiple myeloma)", { i: "🧫", col: "blue", d: "Filtered light chains plug the tubules; 25% of myeloma patients. Think CRAB: calcium ↑, renal dysfunction, anemia, bone lesions.", s: "67" }, [
            N("UA misses them (it detects albumin)", { a: "but", k: "key", s: "68" }, [
              N("Order SPEP/UPEP with immunofixation + serum free light chains", { k: "good", a: "so", d: "Treat with hydration + myeloma therapy.", s: "68" })
            ])
          ])
        ]
      },

      /* ------------------------------------------------------------ workup */
      {
        id: "workup", title: "Working up AKI: history, exam, labs, imaging, biopsy", icon: "🔎", lo: ["LO 9", "LO 10"], layout: "spine",
        ask: "Which question or test points to pre-renal, intrinsic or post-renal?",
        center: "Find the type", centerI: "🔎", centerS: "10-29",
        centerD: "Usually a good H&P plus simple labs make the diagnosis.",
        branches: [
          N("History", { i: "🗣️", col: "blue", rail: true, s: "10-12" }, [
            N("Old creatinine/GFR: new or chronic?", { s: "10" }),
            N("Urine output vs intake; response to diuretics", { s: "10" }),
            N("Volume loss, low BP, surgical blood loss, anesthesia/narcotics → pre-renal / ischemic", { s: "11" }),
            N("Hesitancy, retention → post-renal", { s: "11" }),
            N("Every med: diuretics, ACEi/ARB, contrast, NSAIDs, metformin, vancomycin, aminoglycosides", { k: "key", s: "12" })
          ]),
          N("Exam", { i: "🩺", col: "green", rail: true, s: "13-14" }, [
            N("Orthostasis: SBP ↓ > 20, DBP ↓ > 10, HR ↑ ≥ 30 → volume depleted", { s: "13" }),
            N("JVD, rales, edema; rapid weight gain → fluid overload", { s: "13" }),
            N("Palpable bladder, big prostate, PVR > 200-250 → retention", { s: "14" })
          ]),
          N("Not to miss", { i: "🚩", col: "red", rail: true, s: "16" }, [
            N("Fever + arthralgias + lung lesions → vasculitis → urgent biopsy", { s: "16" }),
            N("Recent aortic cath + livedo reticularis → cholesterol emboli", { s: "16" })
          ]),
          N("Labs", { i: "🧪", col: "orange", d: "Creatinine (0.8-1.1), BUN (8-25), K⁺ (treat ≥ 5.5), phosphorus (2.5-4.5), bicarbonate for acidosis.", s: "18" }, [
            N("Pre-renal vs ATN", { a: "compare", vs: true, s: "19-24" }, [
              N("Pre-renal", { col: "blue", l: ["BUN:Cr > 20", "UNa < 20", "FeNa < 1%", "Uosm > 500", "hyaline casts"], s: "19-24" }),
              N("ATN", { col: "red", l: ["BUN:Cr ~15", "UNa > 40", "FeNa > 2%", "Uosm < 350", "muddy brown casts"], s: "20-24" })
            ]),
            N("FeNa = (UNa × PCr) / (PNa × UCr) × 100", { k: "key", s: "24" })
          ]),
          N("Imaging", { i: "🩻", col: "violet", d: "When obstruction is suspected, or to see if it's chronic when there are no old labs.", s: "25-28" }, [
            N("US vs CT", { vs: true, a: "pick", s: "25-27" }, [
              N("Renal ultrasound", { d: "Default when no abdominal pain and low suspicion of obstruction: no radiation or contrast, bedside, cheap; shows hydronephrosis + kidney size (small = chronic).", s: "25-27" }),
              N("Non-contrast CT", { d: "When obstruction suspected or imaging the abdomen anyway: shows the cause and level (stone, mass, prostate).", s: "26-28" })
            ])
          ]),
          N("Biopsy (few patients)", { i: "🔬", col: "gray", rail: true, s: "29" }, [
            N("Suspected glomerular vasculitis", { s: "29" }),
            N("Not pre-renal/ATN and not improving with care", { s: "29" }),
            N("Oliguria > 4 weeks", { s: "29" })
          ])
        ]
      },

      /* ------------------------------------------------------------ dialysis */
      {
        id: "dialysis", title: "Deadly labs and urgent dialysis", icon: "🚨", lo: ["LO 14"], layout: "tree",
        ask: "Which problems kill AKI patients, and when does each one become a reason to dialyze?",
        tree: N("Uremia's emergencies", { i: "🚨", d: "The deadly three: volume overload, metabolic acidosis, hyperkalemia. Others: coagulopathy, seizures, pericarditis, drug toxicity, N/V, itching, encephalopathy → coma.", s: "32" }, [
          N("Each one: try medicine first", { a: "for", rail: false, k: "key", d: "Dialysis is urgent when the medical fix fails.", s: "33" }, [
            N("Hyperkalemia", { col: "red", d: "The electrolyte most likely to kill; dangerous > 5.5 mEq/L.", s: "30" }, [
              N("Unresponsive to multiple meds → HD", { k: "bad", s: "33" })
            ]),
            N("Metabolic acidosis", { col: "orange", d: "HCO₃ falls from 22-26 to ~17-18; tolerated if > 15.", s: "31" }, [
              N("Unresponsive to bicarbonate → HD", { k: "bad", s: "33" })
            ]),
            N("Volume overload", { col: "blue", s: "32" }, [
              N("Unresponsive to furosemide (Lasix) drip → HD", { k: "bad", s: "33" })
            ]),
            N("Uremia", { col: "violet", d: "BUN rises 10-20 mg/dL/day; symptoms usually when BUN > 80.", s: "30" }, [
              N("Pericarditis, confusion, coma, seizures, bleeding, N/V, GIB → HD", { k: "bad", d: "Dialyze as often as needed to keep BUN < 80.", s: "33, 71" })
            ])
          ]),
          N("Hyperphosphatemia: treat when > 5.5", { a: "also", s: "31" })
        ])
      },

      /* ------------------------------------------------------------ ATN care + discharge */
      {
        id: "atn-care", title: "Caring for ATN, and going home", icon: "🛏️", lo: ["LO 12", "LO 13"], layout: "spine",
        ask: "How do you hasten recovery and avoid the complications, and what is the most common cause of death?",
        center: "Support the kidney while it heals", centerI: "🛏️", centerS: "70-75",
        centerD: "There is no drug that reverses ATN: the goal is to hasten recovery and avoid complications.",
        branches: [
          N("Do", { i: "✅", col: "green", rail: true, s: "70" }, [
            N("Hydrate gently; avoid nephrotoxins", { s: "70" }),
            N("Nutrition: ATN is catabolic (~½ lb/day lost)", { s: "70" }),
            N("Volume restriction + loop diuretics to avoid overload", { s: "70" }),
            N("Dose every drug for the GFR", { s: "72" })
          ]),
          N("Anemia", { i: "🩸", col: "pink", d: "Common.", s: "72" }, [
            N("Transfuse only if symptomatic", { a: "so", k: "key", d: "An oliguric patient can't excrete the extra volume → heart failure.", s: "72" })
          ]),
          N("Infection = #1 cause of death in ATN", { i: "🦠", col: "red", k: "bad", s: "72" }, [
            N("Remove Foleys + lines early, hand hygiene, sterile technique, skip unneeded procedures", { k: "good", a: "prevent", s: "72" })
          ]),
          N("Temporary hemodialysis if severe", { i: "🔁", col: "orange", go: "dialysis", s: "70-71" }),
          N("Discharge", { i: "🏠", col: "blue", d: "eGFR must improve substantially, though maybe not to baseline.", s: "74" }, [
            N("Chem panel 3-5 days after discharge → result to the PCP", { k: "key", s: "74" }),
            N("Teach to the patient's needs", { a: "and", k: "case", d: "Marisol (low vision from diabetic retinopathy) can't read the handout: adapt the teaching (large print, audio, teach-back, involve a support person: standard teaching).", s: "75" })
          ])
        ]
      }
    ]
  });
}());
