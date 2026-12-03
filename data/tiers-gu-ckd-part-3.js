/* GU Tiers: AKI & CKD Part III (Gulczinski: CKD, dialysis, access, transplant, costs, no treatment; 86 slides), all three tiers, story format.
   Facts follow source-material/text/ckd-part-3.md and the class-blank answers in data/slides-ckd-part-3.js;
   anything not on the slides is marked "(standard teaching)". The LOs ask for CKD epidemiology and the cost ranking, so those appear.
   Chunk ids are progress keys and question order is too: never rename a chunk, only append pages and questions. */
(function () {
  "use strict";
  var T = window.GU_TIERS;
  if (!T) return;
  function Q(prompt, answer, wrong, why) { return { prompt: prompt, answer: answer, wrong: wrong, why: why }; }
  function hy(x) { return '<div class="box-hy"><span class="lbl">Key idea</span>' + x + "</div>"; }
  function mn(x) { return '<div class="box-mnemonic"><span class="lbl">Memory hook</span>' + x + "</div>"; }
  function std(x) { return '<div class="box-fix"><span class="lbl">Standard teaching</span>' + x + "</div>"; }
  var D = "ckd3";

  /* =============================== TIER 1 · FOUNDATIONS =============================== */
  T.units["t1|ckd-part-3"] = { chunks: [
    { id: "what-ckd", title: "When AKI becomes CKD", goal: "Kidney damage or low GFR for more than 3 months = CKD: progressive, usually irreversible, often silent until stage 3b-4. Stages G1 (≥ 90) to G5 (< 15 or dialysis) by eGFR, plus A1-A3 by albumin-to-creatinine ratio; stage 3 or higher is clinically significant.",
      pages: [
        { title: "The 3-month line", fig: { type: "flow", steps: ["GFR falls", "Still low after 3 MONTHS?", "Chronic kidney disease", "Progressive, rarely reversible"], hi: 1 },
          html: "<p>A drop in GFR becomes <strong>CKD</strong> once it has lasted <strong>3 months</strong>. Unlike AKI, CKD almost always progresses, sometimes all the way to <strong>end-stage renal disease (ESRD)</strong>.</p>" },
        { title: "The stages on one map", fig: { type: "kdigo", g: "G3a", a: "A1" },
          html: "<p>CKD is staged two ways: <strong>G1-G5 by eGFR</strong> and <strong>A1-A3 by albuminuria</strong> (spot albumin-to-creatinine ratio). A GFR of 55 with an ACR of 20 mg/g is <strong>G3aA1</strong>. Only <strong>stage 3 or higher</strong> is considered clinically significant.</p>" },
        { title: "The G numbers", fig: { type: "grid", cols: ["Stage", "eGFR (mL/min/1.73 m²)", "Meaning"], rows: [["G1", "≥ 90", "damage, normal GFR"], ["G2", "60-89", "mildly reduced"], ["G3a", "45-59", "moderately reduced"], ["G3b", "30-44", "moderately reduced"], ["G4", "15-29", "severely reduced"], ["G5", "< 15 or dialysis", "kidney failure"]], hiCol: 1 },
          html: "<p>CKD is a <strong>silent</strong> disease: most people don't know they have it, and symptoms usually wait until stage 3b or 4.</p>" + mn("90, 60, 45, 30, 15: each stage steps down by about 15 below 60.") }
      ],
      remember: ["CKD = kidney damage or low GFR > 3 months.", "G1 ≥ 90, G2 60-89, G3a 45-59, G3b 30-44, G4 15-29, G5 < 15 or dialysis.", "Also staged A1-A3 by ACR; stage 3+ is clinically significant."],
      check: [
        Q("After how long does a decrease in GFR become CKD?", "3 months", ["48 hours", "2 weeks", "1 year"], "The deck sets the line at 3 months."),
        Q("A patient has eGFR 38. Which stage?", "G3b", ["G2", "G3a", "G4"], "G3b covers 30-44."),
        Q("A patient has eGFR 55 and ACR 20 mg/g. How is this classified?", "G3aA1", ["G2A2", "G3bA3", "G4A1"], "GFR 45-59 is G3a and ACR < 30 is A1.")
      ],
      bank: [Q("eGFR 12 mL/min/1.73 m². Which stage?", "G5", ["G4", "G3b", "G2"], "Below 15 (or on dialysis) is G5, kidney failure.")] },

    { id: "causes", title: "What causes CKD", goal: "Adults: diabetes and hypertension are the two leading causes. Under 18: polycystic kidney disease and glomerulonephritis. Others: glomerular disease, ADPKD, tubulointerstitial disease, vascular disease, infections (hepatitis, HIV, syphilis), drugs, obstruction. Biopsy only when the cause is unclear.",
      pages: [
        { title: "Adults vs children", fig: { type: "vs", a: ["Adults", "bad", ["Diabetes", "Hypertension"]], b: ["Under 18", "blue", ["Polycystic kidney disease", "Glomerulonephritis"]] },
          html: "<p>The two leading causes of CKD and ESRD in adults are <strong>diabetes and hypertension</strong>. In people <strong>under 18</strong> they are <strong>polycystic kidney disease and glomerulonephritis</strong>.</p>" + mn("Grown-ups: DM + HTN (the lifestyle pair). Kids: cysts + GN (the born-with or immune pair).") },
        { title: "The rest of the list", fig: { type: "tiles", items: [["🧫", "Glomerular disease", ""], ["🫧", "ADPKD", "autosomal dominant PKD"], ["🧱", "Tubulointerstitial disease", ""], ["🩸", "Vascular", "emboli, renal artery stenosis, vasculitis"], ["🦠", "Infections", "chronic viral hepatitis, HIV, syphilis"], ["💉", "Drugs", "heroin, contrast, anti-rejection drugs"], ["🚧", "Obstruction", "prostate, tumor, neurogenic bladder"]] },
          html: "<p>A <strong>renal biopsy</strong> is the most definitive test of the cause, but it is done only when the cause is unclear; otherwise CKD is pinned on the likely disease in the history. CKD is also an independent risk factor for cardiovascular disease.</p>" }
      ],
      remember: ["Adults: diabetes and hypertension.", "Under 18: polycystic kidney disease and glomerulonephritis.", "Biopsy only if the cause is unclear."],
      check: [
        Q("What are the two most common causes of CKD in adults?", "Diabetes and hypertension", ["Glomerulonephritis and PKD", "Kidney stones and UTIs", "Lupus and amyloidosis"], "DM and HTN lead in adults."),
        Q("What are the two most common causes of CKD in people under 18?", "Polycystic kidney disease and glomerulonephritis", ["Diabetes and hypertension", "Obstruction and stones", "Heroin and contrast"], "Children's CKD is mostly PKD and GN."),
        Q("When is a renal biopsy done to find the cause of CKD?", "Only when the cause is unclear", ["In every patient", "Never", "Only after dialysis starts"], "Otherwise the history explains it.")
      ],
      bank: [Q("Which infection is on the deck's list of CKD causes?", "Chronic viral hepatitis", ["Influenza", "Strep throat", "Lyme disease"], "Hepatitis, HIV and syphilis are listed.")] },

    { id: "why-overload", title: "Why CKD patients swell and spike potassium", goal: "Fewer nephrons → the survivors hyperfilter and their capillaries sclerose. As CKD becomes severe the kidney can't make enough bicarbonate, excrete organic acids or excrete potassium → metabolic acidosis, hyperkalemia, volume overload, and dilutional hyponatremia from hypervolemia.",
      pages: [
        { title: "Fewer nephrons doing more", fig: { type: "flow", steps: ["Nephrons die", "Survivors filter harder", "Glomerular pressure rises + oxidative stress", "Capillary tufts scar (sclerosis)", "More nephrons die"], hi: 3 },
          html: "<p>Each kidney starts with about a million nephrons. As they die, the rest work harder, the pressure in their capillaries rises, and they scar too. That is why CKD keeps progressing.</p>" },
        { title: "What the failing kidney can't do", fig: { type: "grid", cols: ["Can't...", "So the patient gets..."], rows: [["make enough bicarbonate / excrete organic acids", "metabolic acidosis"], ["excrete enough potassium", "hyperkalemia"], ["excrete enough salt and water", "volume overload, edema"], ["get rid of free water", "hyponatremia (dilution from hypervolemia)"]], hiCol: 1 },
          html: "<p>This is why late CKD patients are on <strong>fluid, sodium and potassium restrictions</strong>. The sodium is low because there is <strong>too much water</strong>, not too little sodium.</p>" }
      ],
      remember: ["Surviving nephrons hyperfilter → sclerosis → progression.", "Severe CKD: acidosis, hyperkalemia, volume overload.", "Hyponatremia is dilutional (too much water)."],
      check: [
        Q("Why are patients with severe CKD prone to hyperkalemia?", "The kidneys can't excrete enough potassium", ["They eat no potassium", "Potassium is made by the kidney", "Dialysis adds potassium"], "Potassium excretion falls with nephron loss."),
        Q("Why do CKD patients develop hyponatremia?", "Volume overload dilutes the sodium", ["They lose all sodium in urine", "The kidney destroys sodium", "Sodium binds phosphate"], "Too much water, not too little sodium."),
        Q("Why does CKD keep progressing once established?", "Surviving nephrons hyperfilter and scar", ["New nephrons replace them", "Blood pressure always falls", "Urine flow stops"], "Overworked nephrons develop sclerosis.")
      ],
      bank: [Q("Why do patients with severe CKD develop metabolic acidosis?", "They can't make enough bicarbonate or excrete organic acids", ["They hyperventilate", "They lose too much potassium", "They drink too much water"], "The kidney can't clear the daily acid load.")] },

    { id: "slow-it", title: "Slowing CKD down", goal: "Goals: slow progression, find reversible causes, treat complications, prepare for RRT. BP ≤ 130/80 (usually 2-3 drugs; ACE inhibitors and ARBs are nephroprotective, possibly CCBs). A1c goal 7%. Restrict sodium, potassium, phosphorus; fluid 1.2-1.5 L/day if overloaded. Albuminuria: RAAS inhibitor and/or SGLT-2 inhibitor.",
      pages: [
        { title: "The four goals", fig: { type: "ladder", steps: [["Slow progression", "BP, sugar, diet, nephroprotective drugs", "good"], ["Fix reversible causes", "low perfusion, obstruction, infection, nephrotoxins", "ok"], ["Treat complications", "K⁺, phosphorus, acidosis, anemia, PTH", "ok"], ["Prepare for RRT", "dialysis or transplant", "blue"]] },
          html: "<p>Each goal belongs to a different stage of the disease.</p>" },
        { title: "Blood pressure and sugar", fig: { type: "tiles", items: [["🩺", "BP ≤ 130/80", "usually needs 2-3 drugs"], ["🛡️", "ACE inhibitor or ARB", "nephroprotective (± CCB)"], ["🍬", "A1c goal 7%", "if diabetic"], ["🧂", "Restrict Na⁺, K⁺, phosphorus", "drugs if diet isn't enough"], ["🥤", "Fluid 1.2-1.5 L/day", "if overloaded"]] },
          html: "<p>Controlling blood pressure aggressively is critical.</p>" + std("Example ACE inhibitor: lisinopril (Zestril); ARB: losartan (Cozaar).") },
        { title: "Treat the albuminuria", fig: { type: "grid", cols: ["Albuminuria", "Start"], rows: [["A1 + hypertension", "RAAS inhibitor"], ["A1 + diabetes", "SGLT-2 inhibitor"], ["A2 or A3 (anyone)", "BOTH a RAAS inhibitor AND an SGLT-2 inhibitor"]], hiCol: 1 },
          html: "<p><strong>Proteinuria is the strongest predictor of CKD progression</strong>, so cutting it protects the kidney. First control what causes it (DM, HTN, lupus, amyloidosis).</p>" + std("SGLT-2 inhibitor examples: empagliflozin (Jardiance), dapagliflozin (Farxiga).") }
      ],
      remember: ["BP ≤ 130/80 with ACEi/ARB; A1c 7%.", "Restrict Na⁺, K⁺, phosphorus; fluid 1.2-1.5 L if overloaded.", "A2/A3 albuminuria → RAAS inhibitor + SGLT-2 inhibitor."],
      check: [
        Q("What is the blood pressure goal in CKD?", "130/80 or less", ["160/100 or less", "140/90 or less only in diabetics", "No BP goal"], "Aggressive BP control slows progression."),
        Q("Which antihypertensive classes are nephroprotective in CKD?", "ACE inhibitors and ARBs", ["Loop diuretics", "Alpha blockers", "Nitrates"], "They lower glomerular pressure."),
        Q("A patient with A3 albuminuria and no DM or HTN. What should be started?", "A RAAS inhibitor and an SGLT-2 inhibitor", ["Nothing; no DM or HTN", "Only a statin", "Only a loop diuretic"], "A2 and A3 get both regardless of DM or HTN.")
      ],
      bank: [Q("What is the strongest predictor of CKD progression?", "Proteinuria", ["Hematuria", "Age alone", "Urine color"], "The deck names proteinuria.")] },

    { id: "plan-ahead", title: "Referral and starting replacement therapy", goal: "Refer to nephrology as GFR approaches 40 (stage 3b). Stage 4: discuss RRT, refer for HD/PD access, refer for transplant (GFR < 30). Start RRT at GFR 10-15 or higher GFR with ESRD manifestations: acidosis pH < 7.1, overload resistant to diuresis, hyperkalemia > 5.5 resistant to treatment, encephalopathy/uremic pericarditis, intractable GI symptoms.",
      pages: [
        { title: "Meet Mrs. Ortiz", fig: { type: "patient", icon: "👩‍🦳", name: "Mrs. Ortiz, 64", line: "Diabetes and hypertension. eGFR has slid from 52 to 41 over two years.", chips: [["eGFR", "41", "bad"], ["Stage", "G3b", "ok"]] },
          html: "<p>Her GFR is approaching <strong>40</strong>: time to refer to a <strong>nephrologist</strong>. In stage 3b, protect what's left: DM and HTN to goal and nephroprotective drugs.</p>" },
        { title: "The timeline", fig: { type: "ladder", steps: [["G3b (~40)", "refer to nephrology", "ok"], ["G4 (< 30)", "discuss RRT; refer for access; refer for transplant", "bad"], ["GFR 10-15 or ESRD signs", "start RRT", "bad"]], hi: 1 },
          html: "<p>In stage 4 the nephrologist and patient choose HD, PD or transplant together. If progression continues, the patient sees <strong>vascular surgery</strong> for access before it's urgently needed.</p>" },
        { title: "When to start dialysis", fig: { type: "tiles", items: [["🧪", "Acidosis", "pH < 7.1"], ["🌊", "Volume overload", "resistant to diuresis"], ["⚡", "Hyperkalemia", "> 5.5 despite treatment"], ["🧠", "Encephalopathy / pericarditis", "uremic"], ["🤢", "Severe GI symptoms", "intractable"]] },
          html: "<p>Start RRT at a <strong>GFR of 10-15</strong>, or at a higher GFR when these ESRD manifestations recur. It is often a shared decision.</p>" }
      ],
      remember: ["GFR ~40 (G3b) → nephrology.", "G4 → RRT discussion, access, transplant referral.", "Start RRT at GFR 10-15 or with acidosis, overload, hyperkalemia, uremia, GI symptoms."],
      check: [
        Q("At about what GFR should a CKD patient be referred to nephrology?", "About 40 (stage 3b)", ["About 90", "About 5", "Only once on dialysis"], "Referral comes while still in stage 3b."),
        Q("At what GFR is renal replacement therapy usually started?", "10-15 mL/min", ["60 mL/min", "45 mL/min", "Only at 0"], "Or higher when ESRD manifestations appear."),
        Q("Which is a manifestation of ESRD that prompts RRT?", "Uremic pericarditis", ["Mild fatigue alone", "A single UTI", "Hematuria from a stone"], "Uremic pericarditis is on the list.")
      ],
      bank: [Q("When does the RRT discussion begin?", "When the patient enters stage 4", ["At stage 1", "Only after a hospitalization", "When the patient asks"], "Stage 4 is when the nephrologist discusses options.")] },

    { id: "access", title: "Three ways into the blood for hemodialysis", goal: "Catheter (tunneled or not): usable within hours, major complication infection, short-term only. AV graft (synthetic PTFE): usable within weeks, more failures (thrombosis, infection, steal, aneurysm). AV fistula (native vein to artery): must mature ~100 days, high primary failure, but lowest infection, cheapest long-term, least secondary failure, lowest morbidity and mortality.",
      pages: [
        { title: "Speed vs durability", fig: { type: "grid", cols: ["Access", "Ready in", "Big problem", "Long-term"], rows: [["Catheter", "hours", "INFECTION", "short-term only"], ["AV graft (PTFE)", "weeks", "thrombosis, infection, steal, aneurysm", "fails more than fistulas"], ["AV fistula (own vein)", "~100 days to mature", "primary failure (never matures)", "BEST: lowest infection, cost, M&M"]], hiCol: 3 },
          html: "<p>The faster an access is ready, the worse it does long-term. A fistula is the goal for anyone who can plan ahead.</p>" + mn("Catheter = Can use now. Graft = Get it in weeks. Fistula = Finest, but Forever to mature.") },
        { title: "The fistula", fig: { type: "slide", deck: D, n: 42 },
          html: "<p>A vascular surgeon joins a <strong>native vein</strong> to an artery. Arterial flow runs through the vein and it must <strong>mature (~100 days)</strong> to handle it. Once working, fistulas keep working: <strong>less secondary failure</strong>, fewest infections, lowest cost and best survival.</p>" },
        { title: "Protect the arm", fig: { type: "tiles", items: [["🚫", "No blood draws", "in that arm"], ["🚫", "No IVs or PICC lines", ""], ["🚫", "No blood pressures", ""], ["✊", "Squeeze a stress ball", "builds the vessels"]] },
          html: "<p>When dialysis is anticipated in stage 4, the nephrologist <strong>protects the likely arm</strong> so the patient may never need a catheter. Then a vascular surgeon maps the arm with ultrasound and creates the fistula, as far <strong>distal</strong> as the vessels allow (later ones can only go more proximal).</p>" }
      ],
      remember: ["Catheter: hours; infection; short-term.", "Graft: weeks; thrombosis, infection, steal, aneurysm.", "Fistula: ~100 days to mature; lowest infection, cost, M&M; protect the arm."],
      check: [
        Q("Which hemodialysis access has the lowest infection rate and best long-term outcomes?", "AV fistula", ["Tunneled catheter", "Non-tunneled catheter", "AV graft"], "Native vein fistulas do best once mature."),
        Q("A patient needs dialysis tonight. Which access?", "A hemodialysis catheter", ["AV fistula", "AV graft", "Peritoneal catheter used tomorrow"], "Catheters can be placed within hours."),
        Q("What is the major complication of HD catheters?", "Infection", ["Vascular steal", "Aneurysm", "Hernia"], "Catheters are only for short-term use because of infection.")
      ],
      bank: [Q("Why is a stage 4 CKD patient told not to have blood drawn from one arm?", "To protect veins for a future fistula", ["That arm has no veins", "To prevent lymphedema from cancer", "Blood from that arm is inaccurate"], "Damaged veins can't be used for access.")] },

    { id: "hd-pd", title: "Hemodialysis vs peritoneal dialysis", goal: "HD: blood pulled out the arterial side, cleaned through a filter against dialysate, returned on the venous side; does 48-72 h of kidney work in ~4 h, 3x a week in center. PD: dialysate fills the peritoneal cavity, wastes diffuse in during the dwell, then drain; done daily at home; gentle, no needles, keeps residual function longer.",
      pages: [
        { title: "How HD works", fig: { type: "slide", deck: D, n: 48 },
          html: "<p>Blood is pulled from the <strong>arterial</strong> side of the fistula, graft or catheter, cleaned in the machine, and returned through the <strong>venous</strong> side. HD tries to do <strong>48-72 hours</strong> of kidney work in about <strong>4 hours</strong>, usually <strong>3 times a week</strong>.</p>" },
        { title: "How PD works", fig: { type: "slide", deck: D, n: 63 },
          html: "<p>About 2 quarts of dialysate are run into the <strong>peritoneal cavity</strong> through a surgically placed catheter. Wastes diffuse in from the peritoneal capillaries during the <strong>dwell</strong>, then the fluid is drained and replaced. The patient does it at home every day.</p>" },
        { title: "Side by side", fig: { type: "vs", a: ["Hemodialysis", "blue", ["Big fluid + electrolyte shifts", "Cramps, hypotension; 'wiped out' after", "Two needle sticks each time", "Strict diet and fluid limits"]], b: ["Peritoneal dialysis", "good", ["Gentle; good for frail patients", "No needles", "Keeps residual urine longer", "Main risks: peritonitis, hernia"]] },
          html: "<p>Because PD happens every day, diet and fluid limits are looser.</p>" }
      ],
      remember: ["HD: arterial out, venous back; ~4 h, 3x/week.", "PD: dialysate dwells in the peritoneum, then drains; daily at home.", "PD: gentle, needle-free, preserves residual function; risks peritonitis, hernia."],
      check: [
        Q("Through which side of the access is blood removed for HD?", "The arterial side", ["The venous side", "Either at random", "Through the peritoneum"], "Blood leaves from the arterial side and returns venous."),
        Q("Which dialysis type keeps residual kidney function longer?", "Peritoneal dialysis", ["In-center hemodialysis", "Home hemodialysis", "Neither does"], "PD's gentle daily exchanges preserve urine output."),
        Q("Which patient is best suited to PD?", "A frail patient who can't tolerate HD's shifts", ["A patient who can't keep a clean home", "A patient with repeated peritonitis", "A patient who wants no daily treatments"], "PD is gentle.")
      ],
      bank: [Q("How long does a typical in-center HD session last?", "About 4 hours", ["15 minutes", "24 hours", "1 week"], "HD does 2-3 days of kidney work in about 4 hours.")] },

    { id: "transplant", title: "Transplant: the best replacement", goal: "Transplant (living or deceased donor) is by far the best RRT. Refer at GFR < 30; wait time accrues at GFR < 20 or on dialysis. Contraindications: active infection, active malignancy or short life expectancy, active substance abuse. Needs lifelong anti-rejection drugs (cyclosporine, mycophenolate/CellCept) → infection and cancer risk; grafts last 5-20 years.",
      pages: [
        { title: "Getting on the list", fig: { type: "ladder", steps: [["GFR < 30", "refer for transplant evaluation", "ok"], ["GFR < 20 or on dialysis", "start accruing deceased-donor wait time", "bad"], ["Living donor", "any ABO-compatible donor", "good"]] },
          html: "<p>Transplant is <strong>by far the best</strong> renal replacement therapy. The new kidney is placed in the <strong>lower pelvis</strong>, where it is easy to biopsy. Black patients wait even longer than average: a real disparity.</p>" },
        { title: "Who can't get one (yet)", fig: { type: "tiles", items: [["🦠", "Active infection", ""], ["🎗️", "Active cancer", "or short life expectancy"], ["🍺", "Active substance abuse", ""]] },
          html: "<p>Each of these makes surgery and immunosuppression too dangerous.</p>" },
        { title: "Life after transplant", fig: { type: "vs", a: ["Advantages", "good", ["Closest to your own kidney", "No dialysis once it works", "More energy, feel healthier"]], b: ["Disadvantages", "bad", ["Screening + waiting for a match", "Major surgery", "Lifelong anti-rejection drugs (cyclosporine, CellCept)", "More infections and cancers"]] },
          html: "<p>A transplant lasts about <strong>5-20 years</strong>, depending on how well it's cared for; then the patient returns to dialysis.</p>" }
      ],
      remember: ["Transplant = best RRT; kidney goes in the lower pelvis.", "Refer GFR < 30; wait time accrues at < 20 or on dialysis.", "Contraindications: active infection, cancer/short life expectancy, substance abuse."],
      check: [
        Q("At what GFR should a patient be referred for transplant evaluation?", "Below 30", ["Below 90", "Below 60", "Only after 5 years of dialysis"], "Referral comes in stage 4."),
        Q("Which is a contraindication to kidney transplant?", "Active malignancy", ["Age over 50", "Diabetes", "Being on dialysis"], "Immunosuppression would feed an active cancer."),
        Q("Why do transplant patients have a higher cancer risk?", "They are immunosuppressed", ["The new kidney is cancerous", "Dialysis causes cancer", "They take ESAs"], "Anti-rejection drugs lower immune surveillance.")
      ],
      bank: [Q("Where is a transplanted kidney placed?", "In the lower pelvis", ["Behind the old kidney", "In the chest", "Under the liver"], "The pelvis makes it easy to reach for biopsy.")] },

    { id: "no-treatment", title: "Choosing no dialysis", goal: "A patient may decline RRT after a discussion of options, benefits and drawbacks; if they can appreciate the consequences, the choice must be respected. Then: comfort care (stop some meds and lab draws; hydration is fine), hospice for patient and family, medicines to ease pain and dying; death within days.",
      pages: [
        { title: "Meet Mr. Bell", fig: { type: "patient", icon: "👴", name: "Mr. Bell, 88", line: "ESRD, severe heart failure, dementia that is mild. Says he doesn't want 'to live hooked to a machine.'", chips: [["GFR", "9", "bad"], ["Understands consequences?", "assess", "ok"]] },
          html: "<p>Declining dialysis is an option. First, discuss the RRT options, benefits and drawbacks with the patient or their medical decision maker. The clinician must make sure he <strong>can appreciate the consequences</strong> of the choice; if he can, it must be respected.</p>" },
        { title: "What comfort care looks like", fig: { type: "tiles", items: [["💊", "Stop some medications", ""], ["🩸", "Stop lab draws", ""], ["💧", "Hydration is okay", ""], ["🏠", "Hospice", "supports patient and family"], ["🕊️", "Medicines for pain and dying", ""]] },
          html: "<p>Without dialysis, patients with ESRD <strong>die within days</strong>. Hospice protocols ease pain and the dying process.</p>" }
      ],
      remember: ["Declining RRT is a valid choice.", "Clinician confirms the patient can appreciate the consequences.", "Comfort care + hospice; death within days."],
      check: [
        Q("A patient with ESRD declines dialysis. What must the clinician confirm?", "That the patient can appreciate the consequences of the decision", ["That the family agrees", "That insurance won't pay", "That the patient is under 65"], "If the patient understands, the choice is respected."),
        Q("Which is part of comfort care when a patient declines dialysis?", "Stopping some medications and lab draws", ["Daily labs", "Starting dialysis anyway", "Withholding all fluids by rule"], "Hydration is okay; burdensome tests stop."),
        Q("After choosing no dialysis, how long does a patient with ESRD usually live?", "Days", ["Decades", "About 10 years", "It doesn't change survival"], "The deck says they die within days.")
      ],
      bank: [Q("Who should be referred to hospice after declining RRT?", "The patient, with support for the family", ["No one; hospice is only for cancer", "Only the family", "Only patients under 50"], "Hospice supports patients and families.")] }
  ] };

  /* =============================== TIER 2 · STANDARD DETAILS =============================== */
  T.units["t2|ckd-part-3"] = { chunks: [
    { id: "albuminuria", title: "Albuminuria and its edema", goal: "ACR (mg albumin / g creatinine): A1 < 30, A2 30-300, A3 > 300. Persistent albuminuria (two positives over 3+ months) is the main marker of kidney damage; screen every CKD patient. A2/A3 often cause edema: 2 g sodium diet, compression hose, elevate feet, consider diuretics, watch for venous stasis ulcers.",
      pages: [
        { title: "The A stages", fig: { type: "grid", cols: ["Stage", "ACR (mg/g)", "Term"], rows: [["A1", "< 30", "normal to mildly increased"], ["A2", "30-300", "moderately increased"], ["A3", "> 300", "severely increased"]], hiCol: 1 },
          html: "<p>Albumin is the most common urine protein. <strong>Persistent</strong> albuminuria (two positive tests over 3 or more months) is the principal marker of kidney damage, so <strong>screen every CKD patient</strong>.</p>" },
        { title: "The heat map", fig: { type: "kdigo", g: "G3b", a: "A3" },
          html: "<p>Risk climbs with both lower GFR and more albumin. G3bA3 is deep red: very high risk.</p>" },
        { title: "Managing the edema", fig: { type: "tiles", items: [["🧂", "Low sodium", "2 g/day"], ["🧦", "Compression hose", "during the day"], ["🦶", "Elevate the feet", "frequent breaks"], ["💦", "Consider a diuretic", ""], ["👀", "Watch for ulcers", "venous stasis"]] },
          html: "<p>A2 and especially A3 albuminuria often cause peripheral edema.</p>" }
      ],
      remember: ["A1 < 30, A2 30-300, A3 > 300 mg/g.", "Persistent = 2 positives over 3+ months; screen all CKD.", "Edema: 2 g Na⁺, compression, elevation, diuretic, watch ulcers."],
      check: [
        Q("An ACR of 150 mg/g is which albuminuria stage?", "A2", ["A1", "A3", "A4"], "A2 is 30-300."),
        Q("What defines persistent albuminuria?", "Two positive tests over 3 or more months", ["One positive dipstick", "Any foamy urine", "A single high creatinine"], "Persistence over months confirms kidney damage."),
        Q("Which sodium limit does the deck give for albuminuria edema?", "2 grams a day", ["10 grams a day", "No limit", "Zero sodium"], "A low-sodium diet of 2 g/day.")
      ],
      bank: [Q("How is the ACR calculated?", "Urine albumin (mg) divided by urine creatinine (g)", ["Serum albumin divided by serum creatinine", "Urine creatinine divided by BUN", "Serum creatinine times age"], "It's a spot urine ratio.")] },

    { id: "symptoms", title: "How CKD shows up", goal: "Usually silent until 3b-4; early symptoms mild and vague. Stage 3b: weakness/fatigue (anemia), anorexia and nausea, declining cognition. General: chronically ill, malaise. GI: anorexia, N/V, metallic taste, hiccups. Skin: carotenemic discoloration, bruising, severe itching. Neuro: cognitive deficits, restless legs, clonus, asterixis, rarely coma. CV: overload (rales, cardiomegaly, edema), uremic pericarditis with friction rub.",
      pages: [
        { title: "Head to toe", fig: { type: "body", pins: [["brain", "confusion, asterixis", "bad"], ["mouth", "metallic taste, hiccups", "ok"], ["heart", "pericardial rub", "bad"], ["lungs", "rales", "blue"], ["stomach", "anorexia, nausea", "ok"], ["skin", "itching, bruising", "ok"], ["legs", "edema, restless legs", "blue"]] },
          html: "<p>The patient looks <strong>chronically ill</strong>, with malaise, fatigue and weakness.</p>" },
        { title: "The skin and hands", fig: { type: "slide", deck: D, n: 15 },
          html: "<p>A yellowish <strong>carotenemic</strong> discoloration, easy bruising and <strong>severe itching</strong>. Asterixis (a flapping tremor of outstretched hands) points to uremic encephalopathy.</p>" },
        { title: "When symptoms start", fig: { type: "kdigo", g: "G3b", a: "A2" },
          html: "<p>Most patients are <strong>asymptomatic until stage 3b or 4</strong>, and even then the first symptoms are mild: <strong>weakness</strong> (anemia), <strong>anorexia and nausea</strong>, and not feeling mentally sharp.</p>" }
      ],
      remember: ["Silent until 3b-4.", "GI: anorexia, N/V, metallic taste, hiccups. Skin: itching, bruising, carotenemia.", "Neuro: cognition, restless legs, asterixis. CV: overload, pericardial rub."],
      check: [
        Q("At what stage do most CKD patients begin to have symptoms?", "Stage 3b or 4", ["Stage 1", "Stage 2", "Only after dialysis"], "CKD is silent for a long time."),
        Q("A CKD patient has a pericardial friction rub. What does it suggest?", "Uremic pericarditis", ["Normal CKD finding", "Kidney stone", "Hyponatremia"], "Uncontrolled uremia inflames the pericardium."),
        Q("Which taste complaint is typical of uremia?", "Metallic taste", ["Sweet taste", "No taste change ever", "Salty craving only"], "A metallic taste is a GI symptom of CKD.")
      ],
      bank: [Q("Which neuro finding is listed for advanced CKD?", "Asterixis", ["Bell palsy", "Optic neuritis", "Ptosis"], "Asterixis, clonus and restless legs are on the list.")] },

    { id: "reversible", title: "When CKD suddenly gets worse", goal: "Reversible causes of acute worsening: decreased renal perfusion (hypotension or severe hypertension), obstruction or infection, nephrotoxins, including diuretics and ACEi/ARBs that are normally nephroprotective. Common lab problems managed by nephrology: hyperkalemia, hyperphosphatemia, hypocalcemia, high PTH, metabolic acidosis, anemia.",
      pages: [
        { title: "Look for the fixable cause", fig: { type: "tiles", items: [["📉", "Low perfusion", "hypotension OR severe hypertension"], ["🚧", "Obstruction", ""], ["🦠", "Infection", ""], ["💊", "Nephrotoxins", "even diuretics, ACEi/ARBs"]] },
          html: "<p>A stable CKD patient whose creatinine jumps has an acute problem on top. Diuretics and ACE inhibitors are usually protective but can turn <strong>nephrotoxic</strong> when the patient is dry.</p>" },
        { title: "The CKD lab panel", fig: { type: "labs", title: "What the nephrologist watches", rows: [["Potassium", "high", "hi", ""], ["Phosphorus", "high", "hi", ""], ["Calcium", "low", "lo", ""], ["PTH", "high", "hi", "secondary hyperparathyroidism"], ["Bicarbonate", "low", "lo", "acidosis"], ["Hemoglobin", "low", "lo", "anemia"]] },
          html: "<p>These are aggressively managed by the nephrologist as CKD advances.</p>" }
      ],
      remember: ["Acute-on-chronic: perfusion, obstruction, infection, nephrotoxins.", "Diuretics and ACEi/ARBs can become nephrotoxic.", "CKD labs: ↑K⁺, ↑phos, ↓Ca²⁺, ↑PTH, acidosis, anemia."],
      check: [
        Q("A stable CKD patient's creatinine jumps after a week of vomiting while on lisinopril and furosemide. Why?", "Low perfusion made the usually protective drugs nephrotoxic", ["Lisinopril cures CKD", "Vomiting raises GFR", "Furosemide causes stones"], "Dry patients lose glomerular pressure on these drugs."),
        Q("Which calcium change is common in CKD?", "Low calcium", ["High calcium always", "No change", "Calcium becomes unmeasurable"], "Low active vitamin D and high phosphate lower calcium."),
        Q("Can severe hypertension acutely worsen CKD?", "Yes, it can reduce renal perfusion", ["No, only hypotension can", "No, BP doesn't affect kidneys", "Only in children"], "The deck lists both hypotension and severe hypertension.")
      ],
      bank: [Q("Which hormone is high in CKD because of low calcium and high phosphate?", "PTH", ["Erythropoietin", "Insulin", "Aldosterone"], "Secondary hyperparathyroidism develops.")] },

    { id: "catheters-grafts", title: "Catheters and grafts in detail", goal: "Tunneled HD catheter: large double-lumen, tunneled under the skin into the IJ or subclavian; a Dacron cuff blocks skin organisms; placed by IR under ultrasound. Non-tunneled: easy, any central-line operator, for a few treatments (overdose, emergency, bacteremia bridge), higher infection. Femoral tunneled: last resort; can fall out → exsanguination. AV graft: PTFE artery-to-vein; usable in weeks; steal = distal ischemia; aneurysm at the anastomosis.",
      pages: [
        { title: "The tunneled catheter", fig: { type: "slide", deck: D, n: 32 },
          html: "<p>A large double-lumen catheter runs <strong>under the skin</strong> before entering the internal jugular or subclavian vein. The <strong>Dacron cuff</strong> is a mechanical barrier against skin organisms climbing up. An interventional radiologist places it under ultrasound.</p>" },
        { title: "Other catheters", fig: { type: "vs", a: ["Non-tunneled", "ok", ["Any clinician who places central lines", "A few treatments: overdose, emergency", "Bridge in bacteremia", "Higher infection risk"]], b: ["Tunneled femoral", "bad", ["Last resort: arms used up", "Long; threaded up to the right atrium", "Can fall out → exsanguination"]] },
          html: "<p>Every catheter is meant to be temporary.</p>" },
        { title: "The AV graft", fig: { type: "slide", deck: D, n: 37 },
          html: "<p>A synthetic <strong>PTFE</strong> tube connects an artery to a vein. Blood shunts through it back to the heart, skipping the capillaries, which takes flow away from the hand: <strong>vascular steal</strong> (distal ischemia). It can be used within <strong>weeks</strong>, but fails more than fistulas: thrombosis, infection, steal, <strong>aneurysm</strong> at the anastomosis.</p>" }
      ],
      remember: ["Tunneled catheter: Dacron cuff; IR under ultrasound.", "Non-tunneled: quick, few treatments, more infection. Femoral: last resort, can fall out.", "Graft: PTFE, weeks; steal and aneurysm."],
      check: [
        Q("What does the Dacron cuff on a tunneled HD catheter do?", "Blocks skin organisms from climbing up", ["Holds the dialysate", "Measures blood flow", "Prevents clotting in the graft"], "It is a mechanical infection barrier."),
        Q("A dialysis patient's hand is cold and painful on the side of his graft. What is it?", "Vascular steal", ["Aneurysm", "Peritonitis", "Hernia"], "Blood is diverted away from the hand."),
        Q("Why is a tunneled femoral catheter a last resort?", "It can fall out and cause exsanguination", ["It works too well", "It can't be used for dialysis", "It needs 100 days to mature"], "The deck warns of dislodgement and bleeding.")
      ],
      bank: [Q("What are AV grafts made of?", "Synthetic PTFE", ["The patient's own vein", "Dacron cuffs only", "Titanium"], "Polytetrafluoroethylene connects artery to vein.")] },

    { id: "hd-session", title: "A day at in-center hemodialysis", goal: "Weigh in: weight gained since last exit = water to remove to reach dry weight (1 kg = 1 L); fluid limit ~1.2 L/day, gain only 2-3 kg between sessions. 16G needles in the access (or catheter), 3x/week (M-W-F or T-Th-S) for 4-5 h. Dialyzer: capillary tubes the size of an RBC, pores smaller than albumin; blood and dialysate run countercurrent; new filter each time; bath K⁺ and bicarbonate adjustable. Side effects: leg cramps, hypotension; patients are wiped out after.",
      pages: [
        { title: "Step on the scale", fig: { type: "eq", terms: [["Weight today − last exit weight", "", "kg"], "=", ["Water to remove", "", "1 kg = 1 L", true]] },
          html: "<p>HD patients are on a strict <strong>fluid restriction (~1,200 mL/day)</strong> and should gain only about <strong>2-3 kg</strong> between treatments. The goal is to return to their <strong>dry weight</strong>.</p>" },
        { title: "Inside the filter", fig: { type: "slide", deck: D, n: 49 },
          html: "<p>The dialyzer is packed with thin capillary tubes about the size of a red cell, with pores <strong>smaller than albumin</strong>. Blood runs inside; <strong>dialysate</strong> washes the outside in the <strong>opposite direction</strong> (countercurrent), so the cleanest blood meets the cleanest dialysate and toxins diffuse the whole way. A new filter is used every session; the bath's potassium and bicarbonate can be adjusted.</p>" },
        { title: "The schedule and the toll", fig: { type: "vs", a: ["In-center HD", "blue", ["3x/week (M-W-F or T-Th-S), 4-5 h", "Two 16G needle sticks", "Nurses do everything; help is close"]], b: ["Side effects", "bad", ["Leg cramps", "Hypotension: dizzy, nausea, chest pain", "'Wiped out' afterward"]] },
          html: "<p>Massive fluid and electrolyte shifts make in-center HD hard to tolerate. Transportation to every session is a real barrier.</p>" }
      ],
      remember: ["Weight gain = fluid to remove (1 kg = 1 L); limit 1.2 L/day; gain 2-3 kg.", "Countercurrent dialysate; pores smaller than albumin; new filter each time.", "3x/week 4-5 h; cramps and hypotension."],
      check: [
        Q("An HD patient weighs 3 kg more than his last exit weight. How much fluid should be removed?", "About 3 liters", ["About 300 mL", "About 30 liters", "None"], "1 kg equals about 1 liter of water."),
        Q("Why do blood and dialysate flow in opposite directions?", "To keep a concentration gradient along the whole filter", ["To warm the blood", "To save dialysate", "To prevent clotting"], "Countercurrent flow keeps diffusion going."),
        Q("What are the most common side effects of HD?", "Leg cramps and hypotension", ["Hypertension and fever", "Rash and hives", "Hearing loss"], "Big fluid shifts cause both.")
      ],
      bank: [Q("Why does albumin stay in the blood during HD?", "The filter's pores are smaller than albumin", ["Albumin is added back", "Albumin is too light", "The dialysate is full of albumin"], "Pore size keeps albumin in.")] },

    { id: "pd-detail", title: "Peritoneal dialysis in detail", goal: "CAPD: manual exchanges 4-6x/day. CCPD: a machine cycles overnight (more common). ~2 quarts in; dwell; drain. Dialysate has physiologic Na⁺, Cl⁻, Mg²⁺, Ca²⁺, bicarbonate; glucose 1.5-4.25% (higher pulls more water; some glucose absorbed). Advantages: 4-5 days training, work full-time, fewer limits, no needles, keeps residual function. Disadvantages: hypertonic glucose wears out the membrane, overload over time, albumin loss, clean home and technique needed.",
      pages: [
        { title: "Two ways to do PD", fig: { type: "vs", a: ["CAPD (continuous ambulatory)", "ok", ["Manual exchanges", "4-6 times a day"]], b: ["CCPD (continuous cyclic)", "good", ["A machine cycles fluid overnight", "While the patient sleeps", "More common"]] },
          html: "<p>Both need a surgically implanted PD catheter and self-management with support from the dialysis center.</p>" },
        { title: "Sugar pulls water", fig: { type: "bars", items: [["1.5% glucose", 35, "less water pulled", "ok"], ["2.5% glucose", 60, "", "ok"], ["4.25% glucose", 100, "most water pulled", "bad"]], note: "Higher glucose = higher osmolality = more fluid removed." },
          html: "<p>The fluid has physiologic sodium, chloride, magnesium, calcium and bicarbonate. Glucose sets how much water is removed; some glucose is absorbed into the blood.</p>" + std("The 2.5% strength is a standard middle concentration.") },
        { title: "The trade-offs", fig: { type: "vs", a: ["Advantages", "good", ["Trained in 4-5 days", "Can work full-time", "Looser diet + fluid limits", "No needles; very gentle"]], b: ["Disadvantages", "bad", ["Hypertonic glucose wears out the membrane over years", "Volume overload as residual function fades", "Big albumin losses: watch nutrition", "Needs a clean home, good technique, storage space"]] },
          html: "<p>PD fits people who don't need much dialysis or are too frail for HD.</p>" }
      ],
      remember: ["CAPD 4-6 manual exchanges/day; CCPD overnight machine (more common).", "Glucose 1.5-4.25%: higher = more water off.", "PD loses albumin; glucose wears the membrane; needs clean technique."],
      check: [
        Q("Which PD type uses a machine overnight?", "Continuous cyclic peritoneal dialysis (CCPD)", ["CAPD", "In-center hemodialysis", "Home hemodialysis"], "CCPD cycles fluid while the patient sleeps."),
        Q("Why use a 4.25% glucose PD solution?", "To pull off more water", ["To feed the patient", "To prevent peritonitis", "To lower potassium only"], "Higher osmolality removes more fluid."),
        Q("Why must PD patients' nutrition be watched?", "PD removes a lot of albumin", ["PD adds too much protein", "PD stops digestion", "PD patients can't eat"], "Protein loss can cause malnutrition.")
      ],
      bank: [Q("How long does PD training usually take?", "About 4-5 days", ["4-6 months", "1 hour", "No training is needed"], "The deck says patients start after 4-5 days of training.")] },

    { id: "choose-modality", title: "Choosing a modality with the patient", goal: "In-center HD: nurses do it, no home supplies, help close; but fixed schedule, transport, needles, strict limits. Home HD: 1-2 h 5-7 days a week on own schedule, fewer diet limits and BP/phosphorus meds; needs a trained partner, 4-6 weeks training, storage, needles. PD: independent, work, no needles. Plan around social determinants: transport, support, home space, literacy, and include the people the patient chooses.",
      pages: [
        { title: "Three options", fig: { type: "grid", cols: ["", "In-center HD", "Home HD", "PD"], rows: [["Who does it", "nurses", "patient + trained partner", "patient"], ["Schedule", "fixed 3x/week", "own: 1-2 h, 5-7 days", "daily / nightly"], ["Diet + fluid", "strictest", "looser", "looser"], ["Needles", "yes", "yes", "no"], ["Barrier", "transportation", "partner, 4-6 wk training, storage", "clean home, storage"]], hiCol: 2 },
          html: "<p>More frequent home HD gives better blood pressure and secondary hyperparathyroidism control, with fewer medicines.</p>" },
        { title: "Meet Armando", fig: { type: "patient", icon: "👴", name: "Armando, 70", line: "Limited health literacy; comes with his wife and his daughter (a nurse who lives 2 hours away). Leaning toward in-center or home HD.", chips: [["Literacy", "limited", "bad"], ["Partner at home", "wife", "ok"]] },
          html: "<p>Home HD needs a <strong>trained partner present for every treatment</strong>. Can his wife do that? His daughter lives 2 hours away. Use plain language, teach-back, and an interpreter if needed (standard teaching).</p>" },
        { title: "Meet Dana", fig: { type: "patient", icon: "👩", name: "Dana, stage 4 CKD", line: "Wants her wife in the discussion (staff once called her wife a 'friend'). Works from home as a medical coder; her wife teaches full time.", chips: [["Work", "from home", "good"], ["Partner", "wife, works days", "ok"]] },
          html: "<p>Respect and include her wife as her spouse. Nightly <strong>CCPD</strong> lets Dana keep working and doesn't need a daytime partner; home HD would need her wife present for each session.</p>" + std("Fitting the modality to work and family is standard shared decision making.") }
      ],
      remember: ["In-center: easiest, but transport + strict schedule.", "Home HD: needs trained partner every session; best BP/PTH control.", "PD: independent, no needles; good for working patients. Plan around SDOH."],
      check: [
        Q("What must a home hemodialysis patient have for every treatment?", "A trained partner present", ["A nurse at home", "A transplant", "A femoral catheter"], "Someone must be able to help in an emergency."),
        Q("A patient wants to keep working days and has no daytime helper. Which modality fits best?", "Overnight peritoneal dialysis (CCPD)", ["In-center HD at midday", "Home HD with no partner", "Daily in-center HD"], "CCPD runs while she sleeps and needs no partner."),
        Q("What is the biggest practical barrier of in-center HD?", "Getting to the center three times a week", ["Needing a home partner", "Glucose absorption", "Peritonitis"], "Transportation is a common barrier.")
      ],
      bank: [Q("Why do home HD patients often need fewer blood pressure and phosphorus medicines?", "They dialyze more often", ["They don't dialyze", "They eat no food", "They take ESAs"], "More frequent dialysis controls BP and phosphorus better.")] }
  ] };

  /* =============================== TIER 3 · THE WEEDS =============================== */
  T.units["t3|ckd-part-3"] = { chunks: [
    { id: "convection", title: "Diffusion and convection in the filter", goal: "Hydrostatic pressure is highest at the arterial end, lower at the venous end, and negative on the dialysate side. That transmembrane pressure (TMP) drives water across, dragging solutes with it (convection). Wastes leave by diffusion AND convection.",
      pages: [
        { title: "Pressure across the membrane", fig: { type: "bars", items: [["Arterial end (blood)", 100, "highest", "bad"], ["Venous end (blood)", 60, "lower", "ok"], ["Dialysate side", 5, "negative", "blue"]], note: "The difference is the transmembrane pressure." },
          html: "<p>The pressure difference between blood and dialysate is the <strong>transmembrane pressure (TMP)</strong>.</p>" + std("Bar heights are illustrative.") },
        { title: "Two ways out", fig: { type: "vs", a: ["Diffusion", "blue", ["Toxins move down their concentration gradient", "Countercurrent flow keeps the gradient"]], b: ["Convection", "good", ["Water pushed by TMP into the dialysate", "Drags solutes along ('solvent drag')"]] },
          html: "<p>During HD, wastes leave the blood by <strong>both</strong> diffusion and convection.</p>" }
      ],
      remember: ["Pressure: arterial end > venous end > dialysate (negative).", "TMP drives convection (solvent drag).", "HD clears by diffusion + convection."],
      check: [
        Q("Where is hydrostatic pressure highest in the dialysis filter?", "The arterial end of the blood side", ["The venous end", "The dialysate side", "It is equal everywhere"], "Blood enters under the most pressure."),
        Q("What is convection in hemodialysis?", "Water pushed across the membrane drags solutes with it", ["Toxins moving down a concentration gradient only", "Heating the blood", "Adding albumin back"], "Solvent drag is convection."),
        Q("What creates the transmembrane pressure?", "Differences in hydrostatic pressure across the filter", ["Glucose in the dialysate", "The patient's heartbeat alone", "Gravity"], "High blood-side and negative dialysate-side pressure.")
      ],
      bank: [Q("By which two processes do wastes leave the blood during HD?", "Diffusion and convection", ["Filtration and secretion", "Osmosis and active transport", "Absorption and excretion"], "The deck names both.")] },

    { id: "peritonitis", title: "PD peritonitis", goal: "Most common PD infection (with hernia, the two most common adverse events); can contribute to death and is the most common reason for switching to HD. Suspect with systemic infection signs, especially abdominal pain: dialysis nurse samples the effluent for cell count, diff, Gram stain, culture. Diagnosis: effluent WBC > 100/µL with > 50% neutrophils or positive culture. Start broad IV antibiotics incl. Pseudomonas, then intraperitoneal antibiotics 2-3 weeks + fluconazole or nystatin. Prevent: clean technique, home visits, daily mupirocin (Bactroban) at the exit site, antibiotics before colonoscopy/GYN endoscopy.",
      pages: [
        { title: "Meet Mrs. Grant", fig: { type: "labs", title: "PD patient with fever and belly pain", rows: [["Effluent appearance", "cloudy", "hi", ""], ["Effluent WBC", "640/µL", "crit", "> 100"], ["Neutrophils", "82%", "hi", "> 50%"], ["Gram stain", "gram-positive cocci", "hi", ""]] },
          html: "<p>Suspect peritonitis in any PD patient with systemic infection symptoms, especially <strong>abdominal pain</strong>. A dialysis nurse accesses the catheter and sends the fluid for cell count, differential, Gram stain and culture. <strong>WBC &gt; 100/µL with &gt; 50% neutrophils</strong> (or a positive culture) makes the diagnosis.</p>" },
        { title: "Treat it", fig: { type: "ladder", steps: [["Start broad IV antibiotics", "gram-positive + gram-negative incl. Pseudomonas", "bad"], ["Confirmed: intraperitoneal antibiotics", "2-3 weeks by organism", "ok"], ["Add fluconazole or nystatin", "prevents secondary fungal peritonitis", "ok"], ["Repeated episodes", "may need catheter removal; root cause analysis", "blue"]] },
          html: "<p>Severe or repeated peritonitis damages the membrane's ability to ultrafilter and is the <strong>most common reason to switch to long-term HD</strong>.</p>" },
        { title: "Prevent it", fig: { type: "tiles", items: [["🧤", "No touch contamination", "train handling of tubing"], ["🏠", "Home visits", "check cleanliness"], ["🧴", "Mupirocin (Bactroban)", "daily at the exit site, not on the catheter"], ["💊", "Prophylactic antibiotics", "before colonoscopy or GYN endoscopy"]] },
          html: "<p>Prevention is mostly technique.</p>" }
      ],
      remember: ["Effluent WBC > 100 with > 50% PMNs (or + culture) = peritonitis.", "Broad IV (incl. Pseudomonas) → intraperitoneal 2-3 weeks + antifungal.", "Prevent: technique, home visits, mupirocin (Bactroban) at exit site."],
      check: [
        Q("Which effluent result diagnoses PD peritonitis?", "WBC > 100/µL with > 50% neutrophils", ["WBC 10/µL with lymphocytes", "Clear fluid with no cells", "Glucose > 200"], "That is the deck's diagnostic threshold."),
        Q("Once PD peritonitis is confirmed, which route of antibiotics is preferred?", "Intraperitoneal", ["Oral only", "Topical only", "Inhaled"], "Antibiotics go straight into the dialysate."),
        Q("Which cream prevents PD exit-site infection?", "Mupirocin (Bactroban)", ["Hydrocortisone", "Nystatin powder on the catheter", "Silver sulfadiazine on the tubing"], "Applied daily around the exit site, not on the catheter.")
      ],
      bank: [Q("Why are PD peritonitis patients given fluconazole or nystatin?", "To prevent a secondary fungal peritonitis", ["To treat Pseudomonas", "To lower potassium", "To build the membrane"], "Antibiotics raise the risk of fungal overgrowth.")] },

    { id: "pd-hernia", title: "Other PD problems", goal: "Raised intra-abdominal pressure → hernias at the umbilicus, inguinal canal and catheter site (watch for incarceration). A congenital diaphragm defect lets PD fluid cross → pleural effusion. Hypertonic glucose exposure slowly reduces dialysis capacity; with fading residual function and dietary indiscretion, volume overload appears.",
      pages: [
        { title: "Where hernias appear", fig: { type: "body", pins: [["stomach", "umbilical hernia", "bad"], ["groinR", "inguinal hernia", "bad"], ["groinL", "catheter-site hernia", "bad"], ["lungs", "pleural effusion", "blue"]] },
          html: "<p>The fluid in the belly raises the pressure, so hernias show up at the <strong>umbilicus, inguinal canal and catheter site</strong>. Watch them for incarceration. If the diaphragm has a congenital hole, PD fluid can leak into the chest as a <strong>pleural effusion</strong>.</p>" },
        { title: "PD wears out", fig: { type: "flow", steps: ["Years of hypertonic glucose", "Membrane dialyzes less well", "Residual urine fades", "Volume overload"], hi: 3 },
          html: "<p>Dietary indiscretion speeds the overload.</p>" }
      ],
      remember: ["PD hernias: umbilical, inguinal, catheter site; watch incarceration.", "Diaphragm defect → pleural effusion.", "Glucose exposure + fading residual function → overload."],
      check: [
        Q("Why are PD patients prone to hernias?", "Dialysate raises intra-abdominal pressure", ["Glucose weakens bone", "They do heavy lifting", "PD removes muscle"], "The fluid pushes on weak spots."),
        Q("A PD patient develops a right pleural effusion. What may explain it?", "A congenital diaphragm defect letting PD fluid cross", ["Peritonitis always", "A kidney stone", "Low potassium"], "The fluid moves through the hole into the chest."),
        Q("Which is NOT a common PD hernia site?", "The neck", ["The umbilicus", "The inguinal canal", "The catheter site"], "Hernias form in the abdominal wall.")
      ],
      bank: [Q("What are the two most common PD adverse events?", "Catheter-associated peritonitis and hernia", ["Cramps and hypotension", "Steal and aneurysm", "Hyperkalemia and seizures"], "The deck names peritonitis and hernia.")] },

    { id: "costs", title: "Who pays and what it costs", goal: "Most ESRD patients qualify for Medicare regardless of age; it pays 80% of covered dialysis or transplant costs, and Medicaid or supplemental coverage often covers the rest. Hemodialysis is the most expensive RRT (about $90,000/year); transplant is the least (about $32,000 once, then about $25,000/year). ESRD patients are under 1% of Medicare members but use about 7% of its budget.",
      pages: [
        { title: "Medicare covers ESRD", fig: { type: "eq", terms: [["Medicare", "", "80% of covered costs", true], "+", ["Medicaid / supplemental", "", "the other 20%"]] },
          html: "<p>Most people with ESRD qualify for <strong>Medicare regardless of age</strong>. ESRD patients are under 1% of Medicare members but use about 7% of its budget.</p>" },
        { title: "Most to least expensive", fig: { type: "bars", items: [["Hemodialysis", 100, "≈ $90,000 / year", "bad"], ["Transplant, first year", 63, "≈ $32,000 + $25,000", "ok"], ["Transplant, later years", 28, "≈ $25,000 / year", "good"]], note: "Hemodialysis costs the most; transplant the least." },
          html: "<p>Know the order: <strong>HD is the most expensive</strong> form of RRT and <strong>transplant the least</strong> over time. (An uninsured patient pays $500-1,500 per HD treatment, 3 a week.)</p>" + std("PD generally costs less than HD.") }
      ],
      remember: ["Medicare covers most ESRD regardless of age; pays 80%.", "HD = most expensive RRT (~$90,000/yr).", "Transplant = least expensive over time."],
      check: [
        Q("Which form of renal replacement therapy is the most expensive?", "Hemodialysis", ["Kidney transplant", "Peritoneal dialysis", "Comfort care"], "HD costs about $90,000 a year."),
        Q("Which is the least expensive RRT over time?", "Kidney transplant", ["In-center hemodialysis", "Home hemodialysis", "Femoral catheter dialysis"], "After the first year, a transplant costs much less."),
        Q("What share of covered dialysis costs does Medicare pay?", "80%", ["20%", "50%", "100%"], "Supplemental coverage handles the rest.")
      ],
      bank: [Q("Who qualifies for Medicare with ESRD?", "Most patients, regardless of age", ["Only people over 65", "Only veterans", "Only transplant recipients"], "ESRD is its own Medicare entitlement.")] },

    { id: "epidemiology", title: "CKD in the United States", goal: "About 37 million Americans (more than 1 in 7 adults) have CKD; most don't know it. CKD affects 30-40% of diabetics and 20-25% of adults with HTN; highest incidence over 65; Black Americans 3-4× (more hypertension); women have more CKD, men more ESRD. ESRD: cardiovascular disease is the most common cause of death; hyperkalemia (missed dialysis, diet) is the most common cause of sudden death. CKD is the 9th leading cause of death.",
      pages: [
        { title: "Who has CKD", fig: { type: "slide", deck: D, n: 5 },
          html: "<p>CKD affects about <strong>37 million Americans, more than 1 in 7 adults</strong>, and up to 9 in 10 don't know it. It hits <strong>30-40% of people with diabetes</strong> and <strong>20-25% with hypertension</strong>. Incidence is highest <strong>over 65</strong>. <strong>Black Americans</strong> are affected 3-4 times as often, driven by more hypertension. <strong>Women</strong> have more CKD; <strong>men</strong> more ESRD.</p>" },
        { title: "What kills ESRD patients", fig: { type: "vs", a: ["Most common cause of death", "bad", ["Cardiovascular disease"]], b: ["Most common cause of SUDDEN death", "bad", ["Hyperkalemia", "missed dialysis or diet non-adherence"]] },
          html: "<p>Life expectancy on dialysis is markedly shortened, most of all on HD. CKD is the <strong>9th leading cause of death</strong> in the US.</p>" }
      ],
      remember: ["~37 million (> 1 in 7 adults); most unaware.", "Highest over 65; Black Americans 3-4×; women more CKD, men more ESRD.", "ESRD death: CV disease overall; hyperkalemia for sudden death."],
      check: [
        Q("About how many US adults have CKD?", "More than 1 in 7", ["1 in 1,000", "1 in 100", "Half of all adults"], "About 37 million Americans."),
        Q("What is the most common cause of death in ESRD?", "Cardiovascular disease", ["Infection of the fistula", "Kidney cancer", "Dehydration"], "CV disease leads overall."),
        Q("What is the most common cause of sudden death in ESRD?", "Hyperkalemia", ["Hypoglycemia", "Hypernatremia", "Stroke"], "Usually from missed dialysis or diet.")
      ],
      bank: [Q("Which group has the highest incidence of CKD?", "People older than 65", ["Children under 10", "Adults 18-44", "Pregnant women"], "Incidence rises with age.")] },

    { id: "transplant-detail", title: "Transplant: the fine print", goal: "Living donors can donate to an ABO-compatible patient; most transplants come from deceased donors. Median wait > 4 years (Black patients ~5). Lowest mortality of any RRT. Anti-rejection drugs (cyclosporine, mycophenolate/CellCept) have significant side effects; cyclosporine nephrotoxicity vs rejection may need biopsy. Graft lasts 5-20 years, then back to dialysis.",
      pages: [
        { title: "The waiting list", fig: { type: "bars", items: [["Median wait, all adults", 80, "≈ 4 years", "ok"], ["Median wait, Black patients", 100, "≈ 5 years", "bad"]], note: "A significant disparity." },
          html: "<p>Most kidneys come from <strong>deceased donors</strong>. A <strong>living</strong> donor can give to any <strong>ABO-compatible</strong> patient, which shortens the wait.</p>" },
        { title: "The drugs that keep it", fig: { type: "tiles", items: [["🛡️", "Cyclosporine", "(Neoral, Sandimmune)"], ["🛡️", "Mycophenolate", "(CellCept)"], ["⚠️", "Side effects", "infection, cancer, drug toxicity"]] },
          html: "<p>Success depends on <strong>preventing rejection</strong>. A rising creatinine on cyclosporine can be drug toxicity or rejection; a biopsy (easy, since the kidney is in the pelvis) tells them apart.</p>" + std("Cyclosporine's brand names are standard teaching.") }
      ],
      remember: ["Living donor: any ABO-compatible patient.", "Wait > 4 years; longer for Black patients.", "Cyclosporine, mycophenolate (CellCept): infection + cancer risk; graft 5-20 years."],
      check: [
        Q("To whom can a living donor give a kidney?", "An ABO-compatible patient", ["Only an identical twin", "Anyone, regardless of blood type", "Only a child"], "Blood group compatibility is required."),
        Q("What is CellCept's generic name?", "Mycophenolate", ["Cyclosporine", "Tacrolimus", "Prednisone"], "CellCept is mycophenolate mofetil."),
        Q("How long does a kidney transplant typically last?", "5-20 years", ["1 year", "Forever", "6 months"], "Then the patient returns to dialysis.")
      ],
      bank: [Q("Which RRT has the lowest mortality?", "Kidney transplant", ["In-center hemodialysis", "Peritoneal dialysis", "No treatment"], "Transplant is by far the best form of RRT.")] }
  ] };
}());
