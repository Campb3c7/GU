/* Brain maps: AKI & CKD Part III (Gulczinski), CKD, dialysis, access, transplant, 86 slides. Facts are from the deck;
   blank class slides are answered with standard teaching. Map ids and box positions are progress keys: add at the END. */
(function () {
  "use strict";
  var N = BrainMaps.N;

  BrainMaps.lecture("gu-nephrology", {
    id: "ckd-part-3",
    title: "CKD Part III: CKD, dialysis and transplant",
    short: "CKD Part III",
    by: "Gulczinski",
    slides: 86,
    maps: [

      /* ------------------------------------------------------------ whole lecture */
      {
        id: "big", title: "The whole lecture on one page", icon: "🧠", lo: ["All LOs"], layout: "tree",
        ask: "From diabetes and hypertension to dialysis or transplant: what happens at each step, and what can you do?",
        tree: N("CKD: kidney damage > 3 months", { i: "🫘", d: "Progressive and irreversible, often ending in ESRD. Usually silent for years.", s: "2, 6" }, [
          N("Causes: DM + HTN (adults)", { i: "⚠️", a: "starts with", go: "causes", d: "In children: polycystic kidney disease and glomerulonephritis.", s: "12-13" }, [
            N("Nephrons die → survivors hyperfilter", { i: "🔥", a: "so", go: "causes", d: "Higher pressure in the remaining glomeruli → sclerosis → more nephrons lost: a vicious cycle.", s: "17" }, [
              N("Stage it: G (eGFR) + A (albuminuria)", { i: "📊", a: "measure", go: "stage", d: "Only G3+ is clinically significant; albuminuria is the strongest predictor of progression.", s: "3, 7-8, 11" }, [
                N("Slow it", { i: "🐢", a: "then", go: "slow", l: ["RAAS inhibitor", "SGLT-2 inhibitor", "BP ≤ 130/80", "A1c 7%", "low Na/K/PO₄ diet"], s: "9-10, 19-21" }, [
                  N("Refer to nephrology near GFR 40 (G3b)", { a: "and", k: "key", s: "23" }, [
                    N("G4: plan RRT, access, transplant referral", { a: "at", go: "rrt", s: "23-25, 77" }, [
                      N("Choose RRT at GFR 10-15 or ESRD signs", { a: "finally", vs: true, go: "rrt", s: "26-27" }, [
                        N("Dialysis", { col: "blue", l: ["in-center HD", "home HD", "PD"], go: "hd", s: "27, 30-74" }),
                        N("Transplant: best outcome", { col: "green", go: "transplant", s: "77-82" })
                      ])
                    ])
                  ])
                ])
              ])
            ])
          ]),
          N("Symptoms appear late (G3b-G4)", { i: "🤒", a: "meanwhile", go: "symptoms", d: "Fatigue, nausea, itching, cognitive slowing; then overload, hyperkalemia, acidosis.", s: "14-18" }),
          N("Or no treatment: comfort care + hospice", { i: "🕊️", a: "always an option", go: "no-rrt", s: "85-86" })
        ])
      },

      /* ------------------------------------------------------------ LO 1 stage */
      {
        id: "stage", title: "Staging CKD: G and A", icon: "📊", lo: ["LO 1", "LO 4"], layout: "tree",
        ask: "A patient has eGFR 55 and ACR 20: what stage, and why does the A number matter so much?",
        tree: [
          N("G stage: eGFR (mL/min/1.73 m²)", { i: "📉", col: "blue", d: "Only stage G3 or higher is clinically significant.", s: "7" }, [
            N("Stages", { a: "know", rail: true, s: "7" }, [
              N("G1 ≥ 90: damage, normal GFR", { s: "7" }),
              N("G2 60-89: damage, mildly ↓", { s: "7" }),
              N("G3a 45-59 · G3b 30-44: moderately ↓", { k: "key", s: "7" }),
              N("G4 15-29: severely ↓", { s: "7" }),
              N("G5 < 15 or dialysis: kidney failure", { s: "7" })
            ])
          ]),
          N("A stage: spot urine albumin:creatinine ratio", { i: "🧪", col: "orange", s: "8" }, [
            N("Stages", { a: "know", rail: true, s: "8" }, [
              N("A1 < 30 mg/g: normal-mild", { s: "8" }),
              N("A2 30-300: moderate", { s: "8" }),
              N("A3 > 300: severe (includes nephrotic)", { s: "8" })
            ])
          ]),
          N("Put them together", { i: "🧩", col: "violet", d: "eGFR 55 + ACR 20 = G3aA1.", s: "8, 11" }, [
            N("Risk climbs with BOTH", { a: "on the heat map", k: "key", d: "Moving down (lower GFR) or right (more albumin) moves from green to red: higher risk of progression, CV events and death.", s: "11" }, [
              N("Proteinuria = strongest predictor of progression", { k: "bad", a: "remember", s: "3" })
            ])
          ]),
          N("Who's affected", { i: "👥", col: "gray", rail: true, d: "Epidemiology is in LO 1.", s: "2-6" }, [
            N("~1 in 7 US adults; most don't know", { s: "2-3, 6" }),
            N("Highest incidence > 65", { s: "4" }),
            N("Black Americans 3-4× (more HTN)", { s: "4" }),
            N("Women more CKD; men more ESRD", { s: "4" }),
            N("30-40% of diabetics, 20-25% of hypertensives", { s: "3" }),
            N("CKD is an independent CV risk factor", { k: "key", s: "14" })
          ])
        ]
      },

      /* ------------------------------------------------------------ LO 1-3 causes + natural history */
      {
        id: "causes", title: "Why CKD keeps progressing", icon: "🔥", lo: ["LO 1", "LO 2", "LO 3"], layout: "tree",
        ask: "Why does losing some nephrons make the rest fail faster, and why do CKD patients get overloaded, hyperkalemic and hyponatremic?",
        tree: [
          N("Causes", { i: "⚠️", col: "red", vs: true, d: "Biopsy is the definitive test but only done when the cause is unclear; otherwise the cause is assumed from the history.", s: "12-14" }, [
            N("Adults: diabetes + hypertension", { k: "key", l: ["also: GN", "ADPKD", "tubulointerstitial", "vascular", "infections (hepatitis, HIV)", "drugs", "obstruction"], s: "12" }),
            N("Under 18: PCKD + glomerulonephritis", { k: "key", s: "13" })
          ]),
          N("Nephrons are lost", { i: "💀", col: "orange", d: "Each kidney starts with about a million.", s: "17" }, [
            N("Survivors filter harder (hyperfiltration)", { a: "so", d: "More reactive oxygen species as they try to do the same work.", s: "17" }, [
              N("Glomerular capillary pressure ↑", { a: "so", s: "17" }, [
                N("Capillary tufts sclerose → more nephrons die", { k: "bad", a: "so", d: "The loop feeds itself, which is why established CKD almost always progresses.", s: "6, 17" })
              ])
            ])
          ]),
          N("Late CKD: can't keep up", { i: "⚖️", col: "violet", s: "18" }, [
            N("What fails", { a: "eventually", rail: true, s: "18" }, [
              N("Not enough HCO₃⁻ made / acids excreted → metabolic acidosis", { s: "18" }),
              N("Not enough K⁺ excreted → hyperkalemia", { s: "18" }),
              N("Not enough Na + water excreted → volume overload, edema", { s: "18" }),
              N("Water overload dilutes Na → hyponatremia", { k: "key", d: "The sodium isn't lost; it's diluted by retained water.", s: "18" })
            ])
          ])
        ]
      },

      /* ------------------------------------------------------------ LO 2 symptoms */
      {
        id: "symptoms", title: "Symptoms and signs of CKD", icon: "🤒", lo: ["LO 2"], layout: "spine",
        ask: "Which system does each CKD symptom come from, and when do they start?",
        center: "Uremia shows up late", centerI: "🤒", centerS: "14-16, 24",
        centerD: "Silent until about G3b-G4, and even then mild and nonspecific: weakness from anemia, poor appetite, nausea, foggy thinking.",
        branches: [
          N("General", { i: "😩", col: "gray", l: ["looks chronically ill", "malaise, fatigue, weakness"], s: "15, 17" }),
          N("GI", { i: "🤢", col: "orange", l: ["anorexia", "N/V", "metallic taste", "hiccups"], s: "15" }),
          N("Skin", { i: "🖐️", col: "gold", l: ["carotenemic (yellow) tint", "easy bruising", "severe itching"], s: "15" }),
          N("Neuro", { i: "🧠", col: "violet", l: ["cognitive deficits", "irritability", "restless legs", "clonus, asterixis", "rarely coma"], s: "16" }),
          N("Cardiovascular", { i: "🫀", col: "red", s: "16" }, [
            N("Volume overload: rales, cardiomegaly, edema", { s: "16" }),
            N("Uncontrolled uremia → pericarditis with a friction rub", { k: "bad", d: "A reason for urgent dialysis.", s: "16, 26" })
          ]),
          N("Labs the nephrologist manages", { i: "🧪", col: "blue", l: ["K⁺ ↑", "PO₄ ↑", "Ca²⁺ ↓", "PTH ↑", "acidosis", "anemia"], d: "Part IV explains each one.", s: "25" })
        ]
      },

      /* ------------------------------------------------------------ LO 4 slow */
      {
        id: "slow", title: "Slowing CKD", icon: "🐢", lo: ["LO 4"], layout: "spine",
        ask: "Which drug for which albuminuria stage, what are the BP and A1c goals, and what can suddenly make CKD worse?",
        center: "Goals of CKD care", centerI: "🐢", centerS: "19",
        centerD: "Slow progression, fix reversible causes, treat complications, and prepare for renal replacement therapy.",
        branches: [
          N("Treat albuminuria", { i: "🧪", col: "orange", d: "First control what causes it: DM, HTN, lupus, amyloidosis.", s: "9-10" }, [
            N("By A stage", { a: "drug choice", rail: true, s: "9-10" }, [
              N("A1 + HTN → RAAS inhibitor (ACEi or ARB)", { s: "9" }),
              N("A1 + DM → SGLT-2 inhibitor", { s: "9" }),
              N("A2 or A3 → BOTH, regardless of DM/HTN", { k: "key", s: "10" })
            ]),
            N("Heavy albuminuria → edema", { a: "and", d: "2 g/day sodium, compression hose, elevate feet, consider a diuretic, watch for venous stasis ulcers.", s: "10" })
          ]),
          N("Blood pressure ≤ 130/80", { i: "🩺", col: "red", d: "Usually needs 2-3 drugs.", s: "21" }, [
            N("Nephroprotective: ACEi, ARB, maybe CCB", { k: "key", a: "favor", d: "ACEi/ARBs dilate the efferent arteriole and lower intraglomerular pressure, so less hyperfiltration and less albumin leak (standard teaching).", s: "21" })
          ]),
          N("Diet + diabetes", { i: "🥗", col: "green", rail: true, s: "20" }, [
            N("Restrict Na, K, PO₄ (meds if not enough)", { s: "20" }),
            N("Fluid restriction 1200-1500 mL/day if overloaded", { s: "20" }),
            N("A1c goal 7%", { s: "20" })
          ]),
          N("Reversible causes of a sudden drop", { i: "↩️", col: "blue", rail: true, d: "Look for these before calling it progression.", s: "22" }, [
            N("Low perfusion: hypotension (or severe HTN)", { s: "22" }),
            N("Obstruction or infection", { s: "22" }),
            N("Nephrotoxins: even diuretics + ACEi/ARB can turn nephrotoxic", { k: "key", s: "22" })
          ]),
          N("Referral timeline", { i: "📅", col: "violet", s: "23-25, 77" }, [
            N("GFR ~40 (G3b) → nephrology", { k: "key", s: "23" }, [
              N("GFR < 30 → transplant referral", { s: "77" }, [
                N("G4 → discuss RRT; vascular surgery for access", { s: "23, 25" }, [
                  N("GFR < 20 or on dialysis → wait-listed", { s: "77" })
                ])
              ])
            ])
          ])
        ]
      },

      /* ------------------------------------------------------------ LO 7,10 RRT */
      {
        id: "rrt", title: "Renal replacement therapy: when and which", icon: "🔁", lo: ["LO 7", "LO 10"], layout: "tree",
        ask: "When do you start RRT, what are the three choices, and how do they compare for survival and cost?",
        tree: N("Start RRT", { i: "🔁", d: "GFR 10-15, or higher with ESRD manifestations; often shared decision-making.", s: "26" }, [
          N("ESRD manifestations", { a: "start earlier if recurrent", rail: true, s: "26" }, [
            N("Acidosis pH < 7.1", { s: "26" }),
            N("Volume overload resistant to diuresis", { s: "26" }),
            N("K⁺ > 5.5 despite medical therapy", { s: "26" }),
            N("Encephalopathy or uremic pericarditis", { s: "26" }),
            N("Intractable severe GI symptoms", { s: "26" })
          ]),
          N("Three choices", { a: "pick one of", k: "key", s: "27" }, [
            N("Hemodialysis", { col: "blue", go: "hd", d: "In-center (most patients) or at home.", s: "27" }, [
              N("Shortest survival: 20-25% die in year 1", { k: "bad", d: "Only ~35% alive at 5 years.", s: "29" })
            ]),
            N("Peritoneal dialysis", { col: "teal", go: "pd", d: "At home.", s: "27" }),
            N("Transplant", { col: "green", go: "transplant", d: "Living or deceased donor.", s: "27" }, [
              N("Best: ~3% 5-year mortality; cheapest long-term", { k: "good", s: "79, 84" })
            ])
          ]),
          N("Death in ESRD", { a: "remember", col: "red", rail: true, s: "29" }, [
            N("Most common cause: cardiovascular disease", { k: "key", s: "29" }),
            N("Most common SUDDEN death: hyperkalemia (missed dialysis, diet)", { k: "key", s: "29" })
          ]),
          N("Cost", { a: "and", col: "gray", d: "Medicare covers most ESRD patients regardless of age (80%; Medicaid/supplement covers the rest). HD ≈ $90,000/yr is the most expensive; transplant ≈ $32,000 + $25,000/yr after.", s: "83-84" })
        ])
      },

      /* ------------------------------------------------------------ LO 5 access */
      {
        id: "access", title: "HD access: catheter vs graft vs fistula", icon: "🩹", lo: ["LO 5"], layout: "spine",
        ask: "Which access is fastest, which lasts best, which gets infected, and why plan the arm early?",
        center: "Hemodialysis needs an access", centerI: "🩹", centerS: "31",
        centerD: "A temporary central venous catheter, a permanent AV graft, or a permanent AV fistula. The choice depends on how soon HD is needed.",
        branches: [
          N("Catheters: FAST", { i: "⏱️", col: "red", d: "Placed within hours.", s: "31-35, 44" }, [
            N("Kinds", { a: "know", rail: true, s: "31-35" }, [
              N("Non-tunneled: any line-placer; a few sessions or emergencies; highest infection", { s: "34, 44" }),
              N("Tunneled IJ (by IR): Dacron cuff blocks skin bugs; still short-term", { s: "31-33, 44" }),
              N("Tunneled femoral: last resort; can fall out → bleed", { s: "35" })
            ]),
            N("Main complication: INFECTION", { k: "bad", a: "but", s: "31" })
          ]),
          N("AV graft: weeks", { i: "🧵", col: "orange", d: "Synthetic PTFE tube from artery to vein; blood skips the capillaries.", s: "36-39" }, [
            N("Usable within weeks", { k: "good", a: "pro", s: "39" }),
            N("More failure than fistulas", { k: "bad", a: "con", l: ["thrombosis", "infection", "steal", "aneurysm"], d: "Steal = distal tissue ischemia from diverted flow.", s: "39" })
          ]),
          N("AV fistula: BEST, but slow", { i: "🏆", col: "green", d: "Native vein sewn to an artery by a vascular surgeon; arterial flow enters the vein.", s: "40-43" }, [
            N("Lowest infection, cheapest long-term, lowest M&M, least secondary failure", { k: "good", a: "pro", s: "43" }),
            N("Must mature ~100 days; high PRIMARY failure; aneurysm, bleeding, steal", { k: "bad", a: "con", s: "43" })
          ]),
          N("Plan ahead in G4: protect the arm", { i: "💪", col: "blue", d: "So the patient may never need a catheter.", s: "45-46" }, [
            N("No draws, IVs, PICCs or BPs in that arm; squeeze a ball", { a: "do", s: "45" }, [
              N("Vein + artery mapping by US → build the fistula", { a: "then", s: "45" }, [
                N("Go as DISTAL as possible first", { k: "key", a: "rule", d: "Later accesses can move proximal, never distal.", s: "46" })
              ])
            ])
          ])
        ]
      },

      /* ------------------------------------------------------------ LO 6-7 HD */
      {
        id: "hd", title: "Hemodialysis: how it works and what it's like", icon: "🩸", lo: ["LO 6", "LO 7"], layout: "tree",
        ask: "How does the filter clean the blood (two ways), and how do in-center and home HD differ for the patient?",
        tree: [
          N("Blood out of the arterial side", { i: "➡️", col: "red", d: "HD tries to do 48-72 h of kidney work in ~4 h.", s: "30, 48" }, [
            N("Through the dialyzer", { a: "pumped", d: "Thin porous capillary tubes ~ the size of an RBC, pores smaller than albumin; a new filter each session.", s: "47, 49" }, [
              N("Two ways wastes leave", { a: "inside", vs: true, s: "50-53" }, [
                N("Diffusion", { col: "blue", d: "Dialysate (adjustable K and HCO₃) flows OPPOSITE to blood (countercurrent), so the cleanest blood meets the cleanest dialysate and the gradient lasts the whole way.", s: "50" }),
                N("Convection", { col: "orange", d: "High pressure on the arterial end, negative on the dialysate side = transmembrane pressure: water rushes out and drags solutes with it.", s: "52-53" })
              ]),
              N("Back through the venous side", { a: "returned", s: "48" })
            ])
          ]),
          N("The patient experience", { i: "🪑", col: "violet", vs: true, s: "54-61" }, [
            N("In-center", { col: "blue", d: "3×/week (MWF or TTS), 4-5 h; weigh in: weight gained = water to remove (1 kg = 1 L); fluid limit 1200 mL/day, gain only 2-3 kg.", s: "54-55" }, [
              N("Pros / cons", { a: "weigh", rail: true, s: "57" }, [
                N("+ Nurses do it; nothing at home; help nearby", { k: "good", s: "57" }),
                N("− Fixed schedule, transport, 2 needle sticks, strict diet + fluids", { k: "bad", s: "57" })
              ])
            ]),
            N("Home HD", { col: "green", d: "1-2 h, 5-7 days a week on their schedule; needs a trained partner present and weeks of training.", s: "58-60" }, [
              N("Pros / cons", { a: "weigh", rail: true, s: "60" }, [
                N("+ No travel, control, fewer diet limits, better BP + SHPT", { k: "good", s: "59-60" }),
                N("− 4-6 weeks training, partner + storage, 2 needle sticks", { k: "bad", s: "60" })
              ])
            ])
          ]),
          N("Side effects", { i: "😵", col: "red", d: "Big fluid and electrolyte shifts.", l: ["leg cramps", "hypotension: dizzy, nausea, chest pain", "'wiped out' after"], s: "61" })
        ]
      },

      /* ------------------------------------------------------------ PD */
      {
        id: "pd", title: "Peritoneal dialysis", icon: "🌀", lo: ["LO 6", "LO 7"], layout: "tree",
        ask: "How does the peritoneum act as the filter, who is PD best for, and how do you diagnose PD peritonitis?",
        tree: [
          N("Fill → dwell → drain", { i: "🌀", col: "teal", d: "~2 quarts of dialysate into the peritoneal cavity through a surgical catheter; wastes diffuse from peritoneal capillaries during the dwell; drain and refill.", s: "62-64" }, [
            N("Glucose pulls water", { a: "and", k: "key", d: "1.5-4.25% glucose: higher = more osmolality = more water removed; some glucose is absorbed.", s: "65" }),
            N("Two schedules", { a: "done as", vs: true, s: "62" }, [
              N("CAPD: manual, 4-6 exchanges/day", { s: "62" }),
              N("CCPD: a cycler overnight (more common)", { s: "62" })
            ])
          ]),
          N("Pros", { i: "👍", col: "green", rail: true, s: "66-67" }, [
            N("Independent; many keep working; trained in 4-5 days", { s: "66" }),
            N("Daily dialysis → looser diet and fluids", { s: "66" }),
            N("Keeps residual kidney function longer → better M&M", { k: "key", s: "67" }),
            N("No needles; GENTLE → best for frail patients or those needing little dialysis", { s: "67" })
          ]),
          N("Cons", { i: "👎", col: "orange", rail: true, s: "68-69" }, [
            N("Glucose exposure slowly wears out the membrane", { s: "68" }),
            N("Volume overload as residual function falls", { s: "68" }),
            N("Large albumin loss → watch nutrition", { s: "68" }),
            N("Needs training, clean home, supplies, good technique", { s: "69" })
          ]),
          N("PD peritonitis", { i: "🦠", col: "red", k: "bad", d: "Most common infection; a major cause of death and the most common reason to switch to HD.", s: "69-70" }, [
            N("Fever ± abdominal pain → nurse samples the effluent", { a: "suspect", s: "71" }, [
              N("WBC > 100/µL with > 50% neutrophils, or + culture", { a: "diagnose", k: "key", s: "71" }, [
                N("IV broad-spectrum (incl. Pseudomonas) → intraperitoneal ABX 2-3 wk + antifungal (fluconazole/nystatin)", { a: "treat", s: "71-72" })
              ])
            ]),
            N("Prevent: technique, home visits, mupirocin (Bactroban) at the exit site, ABX before colonoscopy/GYN scopes", { k: "good", a: "prevent", s: "73" })
          ]),
          N("Hernia", { i: "🫸", col: "violet", d: "From raised abdominal pressure: umbilical, inguinal, catheter site; watch for incarceration. Diaphragm defect → pleural effusion.", s: "70, 74" })
        ]
      },

      /* ------------------------------------------------------------ transplant + no treatment */
      {
        id: "transplant", title: "Kidney transplant", icon: "🎁", lo: ["LO 9"], layout: "spine",
        ask: "When do you refer, who can't get one, and what are the long-term trade-offs?",
        center: "Renal transplant", centerI: "🎁", centerS: "77-82",
        centerD: "By far the best RRT, but kidneys don't last forever (5-20 years), and patients go back to dialysis when it fails.",
        branches: [
          N("Getting one", { i: "📋", col: "blue", rail: true, s: "77-78" }, [
            N("Living (ABO-compatible) or deceased donor", { s: "77" }),
            N("Refer at GFR < 30", { k: "key", s: "77" }),
            N("Wait time starts at GFR < 20 or on dialysis", { k: "key", s: "77" }),
            N("Median wait > 4 years; Black patients wait longer (disparity)", { s: "78" })
          ]),
          N("Contraindications", { i: "🚫", col: "red", l: ["active infection", "active malignancy", "short life expectancy", "active substance abuse"], s: "80" }),
          N("The surgery", { i: "🔪", col: "gray", d: "New kidney in the lower pelvis on the iliac vessels (easy to biopsy); native kidneys usually stay.", s: "81" }),
          N("Life after", { i: "💊", col: "violet", s: "80, 82" }, [
            N("Anti-rejection drugs for life (cyclosporine, mycophenolate/CellCept)", { a: "needs", s: "80" }, [
              N("Immunosuppressed → infection + malignancy risk", { k: "bad", a: "so", s: "80, 82" })
            ]),
            N("No dialysis, more energy, closest to own kidney", { k: "good", a: "but", s: "82" })
          ]),
          N("Plan around the person", { i: "🤝", col: "teal", go: "no-rrt", d: "Armando (limited health literacy, family support) and Dana (wants her wife included, works from home) show matching the modality to the patient's life and support.", s: "75-76" })
        ]
      },
      {
        id: "no-rrt", title: "Choosing no dialysis", icon: "🕊️", lo: ["LO 8", "LO 11", "LO 12"], layout: "tree",
        ask: "Can a patient refuse dialysis, what must you do first, and what happens next?",
        tree: N("Patient needing RRT opts out", { i: "🕊️", s: "85" }, [
          N("Discuss every option, benefits + drawbacks, with the patient or decision maker", { a: "first", k: "key", s: "85" }, [
            N("Can they appreciate the consequences?", { a: "then ask", s: "85" }, [
              N("Yes → respect the decision", { k: "good", a: "if", s: "85" }, [
                N("Comfort care", { a: "then", d: "Stop some meds and lab draws; hydration is fine.", s: "86" }, [
                  N("Hospice for patient + family", { a: "and", d: "Medications ease the dying process and pain. Death comes within days.", s: "86" })
                ])
              ])
            ])
          ]),
          N("Shared decision-making for every RRT choice", { a: "same principle", col: "teal", d: "Health literacy, family, work, travel distance and who is included all shape the right plan (Armando, Dana).", s: "75-76" })
        ])
      }
    ]
  });
}());
