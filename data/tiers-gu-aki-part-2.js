/* GU Tiers: AKI & CKD Part II (Gulczinski, acute kidney injury, 75 slides), all three tiers, story format.
   Facts follow source-material/text/aki-part-2.md and the class-blank answers in data/slides-aki-part-2.js;
   anything not on the slides is marked "(standard teaching)". No statistics are tested.
   Chunk ids are progress keys and question order is too: never rename a chunk, only append pages and questions. */
(function () {
  "use strict";
  var T = window.GU_TIERS;
  if (!T) return;
  function Q(prompt, answer, wrong, why) { return { prompt: prompt, answer: answer, wrong: wrong, why: why }; }
  function hy(x) { return '<div class="box-hy"><span class="lbl">Key idea</span>' + x + "</div>"; }
  function mn(x) { return '<div class="box-mnemonic"><span class="lbl">Memory hook</span>' + x + "</div>"; }
  function std(x) { return '<div class="box-fix"><span class="lbl">Standard teaching</span>' + x + "</div>"; }
  var D = "aki2";

  /* =============================== TIER 1 · FOUNDATIONS =============================== */
  T.units["t1|aki-part-2"] = { chunks: [
    { id: "what-aki", title: "What counts as AKI", goal: "KDIGO (2012): an abrupt drop in kidney function with creatinine up ≥ 0.3 mg/dL within 48 h, OR ≥ 1.5× baseline within 7 days, OR urine output < 0.5 mL/kg/h for > 6 h. Most patients have no symptoms; it is found on labs.",
      pages: [
        { title: "Meet Aleesha", fig: { type: "patient", icon: "👵", name: "Aleesha, 67", line: "Type 2 diabetes, HFrEF. Vomiting and watery diarrhea for 5 days; only ice chips for a day.", chips: [["BP", "109/62", "ok"], ["BUN", "65 (was 23)", "bad"], ["Creatinine", "1.7 (was 1.2)", "bad"]] },
          html: "<p>Renal failure means the kidney can't clear the end products of metabolism or keep fluid, electrolytes and pH in balance. When it happens suddenly, and often reversibly, it is <strong>acute kidney injury</strong>. Most patients feel nothing from the kidney itself; it shows up as a rising creatinine or an abnormal UA.</p>" },
        { title: "The KDIGO definition", fig: { type: "tiles", items: [["⏱️", "Creatinine ↑ ≥ 0.3 mg/dL", "within 48 hours"], ["✖️", "Creatinine ≥ 1.5× baseline", "within 7 days"], ["💧", "Urine < 0.5 mL/kg/h", "for more than 6 hours (controversial)"]] },
          html: "<p>Any <strong>one</strong> of the three makes it AKI. Aleesha's creatinine went from 1.2 to 1.7, a rise of 0.5 mg/dL: she meets it.</p>" + mn("0.3 in 2 days, 1.5× in a week, 0.5 for 6 hours.") }
      ],
      remember: ["AKI: creatinine ↑ ≥ 0.3 in 48 h, or ≥ 1.5× baseline in 7 days, or UOP < 0.5 mL/kg/h > 6 h.", "Most AKI is found on labs, not symptoms.", "AKI is pre-renal, intrinsic or post-renal."],
      check: [
        Q("A creatinine rise of how much within 48 hours meets the KDIGO definition of AKI?", "0.3 mg/dL or more", ["0.1 mg/dL or more", "1.0 mg/dL or more", "3.0 mg/dL or more"], "KDIGO uses a 0.3 mg/dL rise in 48 hours."),
        Q("Which urine output meets the KDIGO criteria for AKI?", "Less than 0.5 mL/kg/h for more than 6 hours", ["Less than 2 mL/kg/h for 1 hour", "More than 3 L a day", "Any dark urine"], "That is the oliguria criterion."),
        Q("How is most AKI first noticed?", "A rising creatinine or abnormal UA on routine labs", ["Severe flank pain in every case", "Gross hematuria in every case", "Seizures"], "Most patients are asymptomatic.")
      ],
      bank: [Q("A creatinine rises from 1.0 to 1.6 mg/dL over 5 days. Is this AKI?", "Yes, it is at least 1.5× baseline within 7 days", ["No, it must rise in 24 hours", "No, creatinine must exceed 4", "Only if urine output is zero"], "1.6 is 1.6 times the baseline within a week.")] },

    { id: "three-types", title: "Before, inside, or after the kidney", goal: "Pre-renal: less blood sent to the kidney to be cleaned (but kidney tissue still perfused). Intrinsic: direct damage to the tubule cells (ATN is the big one), or GN, AIN. Post-renal: obstruction beyond the kidney backs urine up.",
      pages: [
        { title: "Three places it can go wrong", fig: { type: "flow", steps: ["PRE-renal: not enough blood arrives to be filtered", "INTRINSIC: the kidney tissue itself is hurt", "POST-renal: urine can't get out"], hi: 1 },
          html: "<p>Of the 20-25% of cardiac output that reaches the kidneys, most is sent there to be <strong>cleaned</strong> and only a little feeds the kidney tissue. <strong>Pre-renal</strong> AKI cuts the blood sent for cleaning without starving the tissue. <strong>Intrinsic</strong> AKI damages the tubule cells. <strong>Post-renal</strong> AKI is an obstruction downstream.</p>" },
        { title: "Post-renal: a blocked drain", fig: { type: "tract", sex: "m", block: "outlet", hi: ["bladder", "prostate"] },
          html: "<p>Urine backing up into the tubules is toxic to them. A big prostate, a clot, a clogged Foley or a pelvic tumor can all do it.</p>" + hy("A one-sided ureter block won't cause AKI unless the other kidney is already gone. It takes both sides, or the bladder outlet (standard teaching).") }
      ],
      remember: ["Pre-renal: less blood to clean; tissue still perfused.", "Intrinsic: tubule cells hurt (mostly ATN).", "Post-renal: obstruction backs urine up."],
      check: [
        Q("Which type of AKI is caused by an enlarged prostate blocking the bladder outlet?", "Post-renal", ["Pre-renal", "Intrinsic", "It doesn't cause AKI"], "The blockage is downstream of the kidney."),
        Q("Which type of AKI involves direct damage to the tubule cells?", "Intrinsic (renal)", ["Pre-renal", "Post-renal", "Extra-renal"], "The kidney tissue itself is injured."),
        Q("Severe vomiting and diarrhea with low BP causes which type of AKI first?", "Pre-renal", ["Post-renal", "Intrinsic from crystals", "Acute interstitial nephritis"], "Less blood reaches the kidney to be filtered.")
      ],
      bank: [Q("What is the most common cause of intrinsic AKI?", "Acute tubular necrosis", ["Glomerulonephritis", "Acute interstitial nephritis", "Polycystic kidney disease"], "ATN accounts for most intrinsic AKI.")] },

    { id: "prerenal", title: "Pre-renal AKI: not enough flow", goal: "Causes: true volume loss (bleeding, vomiting, diarrhea, burns, over-diuresis, poor intake), low effective circulating volume (HF, cirrhosis, nephrotic syndrome, sepsis), or renal vessel changes (NSAIDs, ACEi/ARBs, renal artery stenosis). Fix the perfusion (fluids, pressors) and watch for further injury.",
      pages: [
        { title: "Three ways to starve the filter", fig: { type: "grid", cols: ["Group", "Examples"], rows: [["True volume loss", "hemorrhage, vomiting, diarrhea, burns, over-diuresis, poor intake"], ["Low effective circulating volume", "heart failure, cirrhosis, nephrotic syndrome, sepsis / vasodilation"], ["Renal vessel changes", "NSAIDs (afferent constriction), ACEi/ARBs (efferent dilation), renal artery stenosis"]], hiCol: 1 },
          html: "<p>Aleesha has all three: she is <strong>dehydrated</strong> from vomiting and diarrhea, has <strong>HFrEF</strong>, and diabetics are often on ACE inhibitors.</p>" },
        { title: "Treatment: restore the flow", fig: { type: "flow", steps: ["Low perfusion pressure", "Fluids (± pressors)", "Kidney perfusion restored", "Recheck doses for the new GFR"], hi: 1 },
          html: "<p>By the time pre-renal AKI shows on labs, the low pressure has often already been treated. The job is to keep the kidneys perfused and prevent a second hit, such as drugs not adjusted for GFR/CrCl. If perfusion stays low long enough, pre-renal AKI can turn into <strong>ischemic ATN</strong>.</p>" }
      ],
      remember: ["Pre-renal: volume loss, low effective circulating volume, or vessel changes (NSAIDs, ACEi/ARBs, RAS).", "Treat: fluids, pressors; adjust drug doses.", "Untreated pre-renal can progress to ischemic ATN."],
      check: [
        Q("Which is a low effective circulating volume cause of pre-renal AKI?", "Heart failure", ["Kidney stone in a solitary kidney", "Aminoglycoside toxicity", "BPH"], "The heart can't push enough blood forward."),
        Q("How do ACE inhibitors contribute to pre-renal AKI?", "They dilate the efferent arteriole, lowering glomerular pressure", ["They constrict the efferent arteriole", "They block the ureters", "They form crystals"], "Less efferent squeeze means lower filtration pressure."),
        Q("What is the main treatment for pre-renal AKI from dehydration?", "Restore perfusion with fluids", ["Start furosemide", "Place a nephrostomy tube", "Start hemodialysis right away"], "The kidney recovers when flow returns.")
      ],
      bank: [Q("What can prolonged pre-renal AKI turn into?", "Ischemic acute tubular necrosis", ["Polycystic kidney disease", "Kidney stones", "Bladder cancer"], "Ongoing low flow injures the tubule cells.")] },

    { id: "postrenal", title: "Post-renal AKI: open the drain", goal: "Obstruction anywhere downstream: bladder outlet/urethra (BPH, prostate cancer, stricture, clogged Foley, neurogenic bladder, anticholinergics) or both ureters / a solitary kidney's ureter (stones, pelvic tumors, retroperitoneal fibrosis). Image, then restore flow ASAP: Foley, ureteral stent, nephrostomy.",
      pages: [
        { title: "Meet Ray", fig: { type: "slide", deck: D, n: 39 },
          html: "<p>Ray, 79, has muscle-invasive <strong>bladder cancer</strong> and old pelvic radiation. He has 2 weeks of vague right flank pain and now sleeps 20 hours a day. His CT shows right <strong>hydronephrosis and hydroureter</strong>: an obstruction.</p>" },
        { title: "Where the block can be", fig: { type: "tract", sex: "m", block: "both", hi: ["ureter"] },
          html: "<p><strong>Bladder outlet or urethra</strong>: BPH, prostate cancer, stricture, clogged or kinked Foley, neurogenic bladder, anticholinergic drugs. <strong>Ureters</strong> (both, or one in a solitary kidney): stones, pelvic tumors (bladder, cervix, colon), retroperitoneal fibrosis, outside compression.</p>" },
        { title: "Restore the flow", fig: { type: "slide", deck: D, n: 42 },
          html: "<p>Get imaging to find the block, then open it as fast as possible: <strong>Foley catheter</strong>, <strong>ureteral stent</strong> (and remove any stone), or <strong>nephrostomy tube</strong>. Kidney function improves once the obstruction is relieved, with good supportive care.</p>" }
      ],
      remember: ["Post-renal: outlet (BPH, Foley, neurogenic bladder, anticholinergics) or ureters (stones, tumors).", "CT/US shows hydronephrosis.", "Relieve it: Foley, stent, nephrostomy."],
      check: [
        Q("What is the first priority in post-renal AKI?", "Find the obstruction and restore urine flow", ["Start an aminoglycoside", "Give IV contrast", "Restrict all fluids"], "Kidney function recovers once the block is relieved."),
        Q("Which drug class can cause post-renal AKI through urinary retention?", "Anticholinergics", ["Loop diuretics", "Statins", "Proton pump inhibitors"], "They weaken bladder contraction."),
        Q("Which imaging finding suggests post-renal AKI?", "Hydronephrosis", ["Small shrunken kidneys", "A normal bladder", "Renal cysts only"], "Urine backed up above the block dilates the collecting system.")
      ],
      bank: [Q("A hospitalized man on a Foley suddenly stops making urine. What do you check first?", "Whether the Foley is clogged or kinked", ["His aminoglycoside level", "A kidney biopsy", "His serum lipase"], "A blocked catheter is an easy post-renal cause to fix.")] },

    { id: "atn-basics", title: "ATN: when the tubule cells fail", goal: "ATN is most of intrinsic AKI. Two big causes: ischemia (shock, sepsis, dehydration, big surgery) and toxins, exogenous (aminoglycosides, NSAIDs, contrast, cyclosporine) or endogenous (myoglobin, hemoglobin, uric acid, light chains). True necrosis is rare; the cells stop working.",
      pages: [
        { title: "Two roads to ATN", fig: { type: "vs", a: ["Ischemia", "bad", ["Shock, sepsis", "Dehydration, hypovolemia", "Major surgery + vasodilating anesthesia/opioids"]], b: ["Toxins", "ok", ["Exogenous: aminoglycosides, NSAIDs, iodinated contrast, cyclosporine", "Endogenous: myoglobin, hemoglobin, uric acid, light chains"]] },
          html: "<p>In ATN the tubule cells become <strong>dysfunctional</strong> (true necrosis is rare) and GFR falls a lot. The rest of intrinsic AKI is glomerulonephritis, interstitial nephritis and rare causes.</p>" },
        { title: "The summary table", fig: { type: "slide", deck: D, n: 69 },
          html: "<p>Learn this slide: <strong>exogenous</strong> toxins, <strong>endogenous</strong> toxins, and the drugs behind <strong>acute interstitial nephritis</strong>.</p>" }
      ],
      remember: ["ATN = most intrinsic AKI.", "Ischemic: shock, sepsis, dehydration, surgery.", "Toxic: aminoglycosides, NSAIDs, contrast, cyclosporine; myoglobin, hemoglobin, uric acid, light chains."],
      check: [
        Q("Which is an ENDOGENOUS cause of ATN?", "Myoglobin from rhabdomyolysis", ["Gentamicin", "Iodinated contrast", "Cyclosporine"], "Myoglobin comes from the patient's own muscle."),
        Q("Which is an EXOGENOUS cause of ATN?", "Aminoglycosides", ["Uric acid", "Hemoglobin", "Light chains"], "Exogenous means a drug or chemical from outside."),
        Q("What actually happens to tubule cells in most ATN?", "They become dysfunctional; true necrosis is rare", ["They all die at once", "They turn into stones", "They become cancer"], "Despite the name, the cells mostly stop working.")
      ],
      bank: [Q("A patient becomes hypotensive for hours during cardiac surgery and creatinine climbs. Most likely cause?", "Ischemic ATN", ["Post-renal obstruction", "Allergic interstitial nephritis", "Polycystic kidney disease"], "Prolonged low perfusion injures the tubule.")] },

    { id: "tell-apart", title: "Pre-renal or ATN? BUN:Cr and FeNa", goal: "BUN:Cr normally ~15:1; pre-renal → ~20:1 (less filtered + more urea reabsorbed from slow flow); ATN stays ~15:1 (damaged tubule can't reabsorb). FeNa < 1% = pre-renal; > 2% = ATN. Pre-renal: urine Na < 20, Uosm > 500; ATN: urine Na > 40, Uosm < 350.",
      pages: [
        { title: "Why BUN climbs faster in pre-renal", fig: { type: "vs", a: ["Pre-renal", "ok", ["Less urea AND creatinine filtered", "PLUS slow tubular flow → more urea reabsorbed", "BUN:Cr ≈ 20:1"]], b: ["ATN", "bad", ["Less filtered", "Damaged tubule can't reabsorb urea", "BUN:Cr stays ≈ 15:1"]] },
          html: "<p>In pre-renal AKI, BUN rises by <strong>two</strong> mechanisms and creatinine by only one, so the ratio climbs. Aleesha's BUN 65 / Cr 1.7 is about <strong>38:1</strong>: very pre-renal.</p>" },
        { title: "The FeNa: is the tubule still working?", fig: { type: "eq", terms: [["FeNa", "", "%"], "=", ["Urine Na × Plasma Cr", "", ""], "÷", ["Plasma Na × Urine Cr", "", "× 100", true]] },
          html: "<p>A healthy tubule in a dry patient grabs every sodium: <strong>FeNa &lt; 1%</strong> = pre-renal. A damaged tubule can't: <strong>FeNa &gt; 2%</strong> = ATN.</p>" + hy("Pre-renal = the tubule is fine and hoarding salt and water. ATN = the tubule is broken and leaks salt and water.") },
        { title: "The urinary indices", fig: { type: "slide", deck: D, n: 24 },
          html: "<p>Pre-renal: urine Na <strong>&lt; 20</strong>, urine osm <strong>&gt; 500</strong>, FeNa <strong>&lt; 1</strong>. ATN: urine Na <strong>&gt; 40</strong>, urine osm <strong>&lt; 350</strong>, FeNa <strong>&gt; 2</strong>. In ATN the tubule can't concentrate the urine.</p>" }
      ],
      remember: ["BUN:Cr ≈ 20:1 pre-renal; ≈ 15:1 ATN.", "FeNa < 1% pre-renal; > 2% ATN.", "Pre-renal: UNa < 20, Uosm > 500. ATN: UNa > 40, Uosm < 350."],
      check: [
        Q("FeNa is 0.4%. Which type of AKI does it suggest?", "Pre-renal", ["ATN", "Post-renal only", "Acute interstitial nephritis"], "A working tubule is hoarding sodium."),
        Q("Urine sodium 55 and urine osmolality 300. What does this suggest?", "Acute tubular necrosis", ["Pre-renal azotemia", "A normal kidney", "Dehydration with intact tubules"], "A damaged tubule can't hold sodium or concentrate urine."),
        Q("Why does BUN:Cr rise to about 20:1 in pre-renal AKI?", "Slow tubular flow lets more urea be reabsorbed", ["Creatinine is reabsorbed", "The liver stops making urea", "Muscle breaks down"], "Urea rises by two mechanisms, creatinine by one.")
      ],
      bank: [Q("Which FeNa points to ATN?", "Greater than 2%", ["Less than 1%", "Exactly 0%", "Less than 0.1%"], "The damaged tubule wastes sodium.")] },

    { id: "deadly", title: "The deadly three and urgent dialysis", goal: "Deadly complications of uremia: volume overload, metabolic acidosis, hyperkalemia (the electrolyte most likely to kill; dangerous > 5.5). Urgent HD: volume overload, hyperkalemia or acidosis unresponsive to medical treatment, and uremic effects (pericarditis, confusion/coma, seizures, coagulopathy, N/V, GI bleed).",
      pages: [
        { title: "Potassium is the killer", fig: { type: "kwave", stage: "peaked" },
          html: "<p><strong>Hyperkalemia</strong> is the electrolyte problem most likely to cause death in AKI; it becomes life-threatening above <strong>5.5 mEq/L</strong>. Peaked T waves are the first EKG warning.</p>" + std("The EKG pattern is standard teaching; the 5.5 cutoff is from the deck.") },
        { title: "When to dialyze now", fig: { type: "tiles", items: [["🌊", "Volume overload", "not fixed by a Lasix drip"], ["⚡", "Hyperkalemia", "not fixed by medicines"], ["🧪", "Metabolic acidosis", "not fixed by bicarbonate"], ["🧠", "Uremia", "pericarditis, confusion, coma, seizures, bleeding, N/V, GI bleed"]] },
          html: "<p>The key word is <strong>unresponsive</strong>: each one gets medical treatment first; dialysis is for when that fails. Uremic pericarditis, encephalopathy and seizures are indications on their own.</p>" + mn("AEIOU (standard teaching): Acidosis, Electrolytes (K⁺), Intoxication, Overload, Uremia.") }
      ],
      remember: ["Deadly three: volume overload, acidosis, hyperkalemia.", "Hyperkalemia is the most lethal electrolyte; danger > 5.5.", "Urgent HD: those three when unresponsive, or uremic pericarditis, encephalopathy, seizures, bleeding."],
      check: [
        Q("Which electrolyte abnormality in AKI is most likely to cause death?", "Hyperkalemia", ["Hyponatremia", "Hypercalcemia", "Hypomagnesemia"], "High potassium causes fatal arrhythmias."),
        Q("A patient with AKI has potassium 6.8 despite insulin, calcium and binders. Next?", "Urgent hemodialysis", ["Repeat the lab next week", "Start a potassium supplement", "Give IV contrast"], "Hyperkalemia unresponsive to medicines is an urgent HD indication."),
        Q("Which uremic complication is an indication for urgent dialysis?", "Pericarditis", ["Mild fatigue", "Dark yellow urine", "A BUN of 30"], "Uremic pericarditis can lead to tamponade.")
      ],
      bank: [Q("Fluid overload with crackles continues despite a furosemide (Lasix) drip. What now?", "Urgent hemodialysis", ["More IV fluids", "Stop all diuretics and wait", "Add an NSAID"], "Volume overload unresponsive to diuretics needs dialysis.")] },

    { id: "nephrotoxins", title: "Drugs that hurt the kidney", goal: "Review every medication: diuretics, ACEi/ARBs, iodinated contrast, NSAIDs (block prostacyclin, so the renal arteries can't dilate), metformin, vancomycin and aminoglycosides. Avoid nephrotoxins and adjust doses for GFR.",
      pages: [
        { title: "The usual suspects", fig: { type: "tiles", items: [["💦", "Diuretics", "loop, thiazide"], ["🫀", "ACE inhibitors, ARBs", "lisinopril, losartan"], ["☢️", "Iodinated contrast", "CT, cardiac cath, fluoroscopy"], ["💊", "NSAIDs", "ibuprofen (Advil, Motrin), naproxen (Aleve)"], ["🍬", "Metformin", "(Glucophage)"], ["🦠", "Antibiotics", "vancomycin, aminoglycosides"]] },
          html: "<p>Taking a full medication list is part of every AKI history. Many are only a problem when perfusion is already low.</p>" + std("The example drug and brand names in the tiles are standard teaching.") },
        { title: "NSAIDs: the hidden hit", fig: { type: "glom", aff: "tight", affNote: "no prostaglandin" },
          html: "<p>NSAIDs block prostacyclin, so the renal arteries can't dilate. In a patient who <strong>depends</strong> on that dilation (CKD 3+, dehydration, HFrEF, cirrhosis, nephrotic syndrome), the afferent arteriole narrows and GFR falls.</p>" }
      ],
      remember: ["Nephrotoxic list: diuretics, ACEi/ARBs, contrast, NSAIDs, metformin, vancomycin, aminoglycosides.", "NSAIDs block the prostaglandins that keep the afferent arteriole open.", "Every AKI: review meds, stop nephrotoxins, adjust doses."],
      check: [
        Q("Why are NSAIDs nephrotoxic in at-risk patients?", "They block prostacyclin, so the renal arteries can't dilate", ["They block the ureters", "They form crystals in the tubule", "They raise blood pressure in the glomerulus"], "The afferent arteriole loses its protective dilation."),
        Q("Which antibiotic class is a classic nephrotoxin?", "Aminoglycosides", ["Macrolides", "Tetracyclines", "Penicillin in usual doses"], "Aminoglycosides cause ATN."),
        Q("Which imaging agent is nephrotoxic?", "Iodinated contrast", ["Ultrasound gel", "Non-contrast CT", "Plain X-ray"], "Iodinated contrast can cause ATN in at-risk patients.")
      ],
      bank: [Q("Which diabetes drug is on the deck's nephrotoxic list?", "Metformin", ["Insulin", "Glipizide", "Sitagliptin"], "Metformin is listed among common nephrotoxic medications.")] },

    { id: "discharge", title: "Going home after AKI", goal: "eGFR should improve substantially before discharge (may not reach baseline); a chemistry panel 3-5 days after discharge, ordered by the hospital provider with results to the PCP. Adapt teaching to the patient: for low vision, teach out loud, use teach-back, confirm who orders and follows the labs.",
      pages: [
        { title: "Meet Marisol", fig: { type: "patient", icon: "👩", name: "Marisol, 27", line: "Type 1 diabetes with low vision from retinopathy. AKI from a vomiting illness; ready to go home. Can't read the handout.", chips: [["Vision", "low", "bad"], ["eGFR", "improving", "good"]] },
          html: "<p>Patients usually need a substantial improvement in eGFR before discharge, though it may not be back to baseline. A <strong>chemistry panel 3-5 days after discharge</strong> confirms recovery is on track; the <strong>hospital provider orders it</strong> and the result goes to the PCP.</p>" },
        { title: "Teach so she can use it", fig: { type: "flow", steps: ["Explain out loud, plainly", "Teach-back: 'How will you get your blood test?'", "Who orders it, who calls with the result", "Med changes + when to come back"], hi: 1 },
          html: "<p>A printed sheet is a <strong>barrier</strong> for her. Ask her to say back the plan: how she'll get the lab, who to call if she can't, which meds changed, and the warning signs. Give it in a format she can use (large print or audio, standard teaching).</p>" }
      ],
      remember: ["eGFR should improve before discharge (not always to baseline).", "Chemistry panel 3-5 days after discharge; hospital orders, PCP follows.", "Low vision: verbal teaching + teach-back + accessible format."],
      check: [
        Q("When is a chemistry panel usually repeated after discharge for AKI?", "About 3-5 days after discharge", ["The next morning", "In 6 months", "Never"], "Early labs confirm recovery is on track."),
        Q("A patient with low vision can't read the discharge sheet. Best approach?", "Explain verbally and use teach-back", ["Hand her the sheet anyway", "Skip discharge teaching", "Only tell her family"], "Teach-back checks she understood the plan."),
        Q("Who typically orders the post-discharge chemistry panel?", "The hospital provider, with results sent to the PCP", ["The patient herself", "The pharmacist", "Nobody; it's optional"], "The deck says the hospital provider orders it.")
      ],
      bank: [Q("Must eGFR return fully to baseline before discharge after AKI?", "No, it needs substantial improvement but may not reach baseline", ["Yes, always", "Only in children", "eGFR isn't checked"], "Patients go home improving, then are rechecked.")] }
  ] };

  /* =============================== TIER 2 · STANDARD DETAILS =============================== */
  T.units["t2|aki-part-2"] = { chunks: [
    { id: "history", title: "The AKI history", goal: "Prior creatinine/GFR (new or chronic?), urine output vs intake and diuretic response, infection symptoms, hypotension or volume loss (vitals, EBL, stool), recent surgery/anesthesia (vasodilating), obstructive symptoms, full medication review. Don't miss: fever + arthralgias + lung lesions (vasculitis → urgent biopsy) or recent aortic catheterization + livedo reticularis (cholesterol emboli).",
      pages: [
        { title: "What to ask", fig: { type: "tiles", items: [["📈", "Old labs", "is this new or chronic?"], ["🚽", "Urine output", "vs intake; diuretic response"], ["🔥", "Infection", "dysuria, frequency, retention"], ["📉", "Hypotension / volume loss", "vitals, surgical EBL, stool losses"], ["😴", "Surgery, anesthesia, opioids", "all vasodilate → lower BP"], ["🚫", "Obstruction", "hesitancy, retention, frequency"], ["💊", "Medications", "nephrotoxins"]] },
          html: "<p>Each answer pushes you toward pre-renal, intrinsic or post-renal.</p>" },
        { title: "Two you must not miss", fig: { type: "vs", a: ["Fever, arthralgias, lung lesions on CXR", "bad", ["Systemic disease: vasculitis", "Needs an expedited renal biopsy"]], b: ["Recent aortic catheterization + livedo reticularis", "bad", ["Atheromatous / cholesterol emboli", "e.g., after a cardiac cath (standard teaching)"]] },
          html: "<p>These need immediate action, not watchful waiting.</p>" }
      ],
      remember: ["Ask: old labs, UOP, infection, hypotension/losses, surgery, obstruction, meds.", "Fever + arthralgias + lung lesions → vasculitis → urgent biopsy.", "Aortic cath + livedo reticularis → cholesterol emboli."],
      check: [
        Q("AKI with fever, arthralgias and lung lesions on CXR. What next?", "Expedited renal biopsy for vasculitis", ["Reassure and recheck in a month", "Bladder scan only", "Start an aminoglycoside"], "A systemic vasculitis needs a fast tissue diagnosis."),
        Q("AKI after a cardiac catheterization with lacy purple skin on the legs suggests:", "Cholesterol emboli", ["Rhabdomyolysis", "Contrast allergy only", "BPH"], "Aortic catheterization plus livedo reticularis points to atheroemboli."),
        Q("Why does recent surgery raise AKI risk?", "Anesthetics and opioids vasodilate and lower blood pressure", ["Surgery raises blood pressure", "Anesthesia causes stones", "Surgery blocks the ureters"], "Lower BP reduces renal perfusion.")
      ],
      bank: [Q("Why ask for old creatinine values in a patient with high creatinine?", "To tell new AKI from chronic kidney disease", ["To bill correctly", "To choose a urine dipstick", "To measure muscle mass"], "A stable old high value means CKD, not AKI.")] },

    { id: "exam", title: "The AKI exam", goal: "Orthostasis: SBP drop > 20 or DBP > 10 at 1 and 3 minutes standing, or HR rise ≥ 30. Fluid overload: JVD, rales, edema/anasarca; rapid weight gain = fluid. Palpable bladder (overflow, restless patient), prostate on DRE, post-void bladder scan or straight cath > 200-250 mL = retention.",
      pages: [
        { title: "Dry or wet?", fig: { type: "vs", a: ["Dry (pre-renal)", "ok", ["Orthostatic: SBP ↓ > 20 or DBP ↓ > 10", "or HR ↑ ≥ 30", "at 1 and 3 minutes standing"]], b: ["Wet (overload)", "blue", ["JVD", "Rales", "Edema, anasarca", "Rapid weight gain = fluid"]] },
          html: "<p>Weigh the patient regularly: rapid weight gain is almost always fluid.</p>" },
        { title: "Check the bladder", fig: { type: "meter", label: "Post-void residual (bladder scan or straight cath)", max: 600, value: 450, pin: "450 mL", unit: "mL", bands: [[225, "mostly empty: normal", "good"], [600, "retention (> 200-250)", "bad"]] },
          html: "<p>The bladder should be mostly empty after voiding. More than <strong>200-250 mL</strong> means retention. Feel for a <strong>palpable bladder</strong>, especially in the agitated or restless patient (overflow incontinence), and do a <strong>DRE</strong> for BPH. Bladder scanners have limited accuracy.</p>" }
      ],
      remember: ["Orthostasis: SBP ↓ > 20, DBP ↓ > 10, or HR ↑ ≥ 30.", "Overload: JVD, rales, edema, weight gain.", "PVR > 200-250 mL = retention; check bladder + prostate."],
      check: [
        Q("Which finding defines orthostatic hypotension?", "SBP drop of more than 20 mmHg on standing", ["SBP drop of 5 mmHg", "HR rise of 5 beats", "Any dizziness"], "The deck uses > 20 systolic, > 10 diastolic or HR ↑ ≥ 30."),
        Q("A post-void bladder scan shows 450 mL. What does it mean?", "Urinary retention", ["Normal emptying", "Dehydration", "ATN"], "More than 200-250 mL after voiding is retention."),
        Q("A restless elderly man with AKI dribbles urine all day. What exam step matters most?", "Feel for a distended bladder", ["Check pupils", "Check grip strength", "Listen for a carotid bruit"], "Overflow incontinence hides a full bladder.")
      ],
      bank: [Q("Rapid weight gain in an AKI patient most likely means:", "Fluid overload", ["Muscle growth", "Improved kidney function", "Dehydration"], "Rapid gain is almost always fluid.")] },

    { id: "ua-casts", title: "The urinalysis and casts", goal: "UA starts the AKI workup; protein is the most significant finding in AKI and CKD. Casts are very informative: pre-renal = hyaline and fine granular casts; ATN = muddy brown granular casts and renal tubular epithelial cells. Anuria suggests obstruction; others oliguric (< 400 mL/day) or non-oliguric.",
      pages: [
        { title: "What the UA tells you", fig: { type: "labs", title: "Urinalysis: what matters in AKI", rows: [["Protein", "positive", "hi", "the most significant finding in AKI and CKD"], ["Casts", "muddy brown granular", "crit", "ATN"], ["Specific gravity", "1.005-1.025", "ok", "how concentrated"], ["RBCs", "< 2/hpf normal", "ok", "bleeding somewhere in the tract"], ["Crystals", "negative", "ok", "can clog tubules"]] },
          html: "<p>The evaluation of AKI starts with the UA.</p>" },
        { title: "Casts sort the type", fig: { type: "vs", a: ["Pre-renal", "ok", ["Moderate hyaline casts", "Fine granular casts", "Cellular casts infrequent"]], b: ["ATN", "bad", ["Muddy (dirty) brown granular casts", "Renal tubular epithelial cells, free and in casts"]] },
          html: "<p>Muddy brown casts are sloughed tubule cells clogging the lumen.</p>" },
        { title: "How much urine?", fig: { type: "ladder", steps: [["Anuria", "suggests obstruction", "bad"], ["Oliguria", "< 400 mL a day", "ok"], ["Non-oliguric", "normal volume, still AKI", "blue"]] },
          html: "<p>Normal urine volume doesn't rule out AKI: many ATN cases are non-oliguric.</p>" }
      ],
      remember: ["Protein = most significant UA finding in AKI/CKD.", "Pre-renal: hyaline casts. ATN: muddy brown granular casts + tubular epithelial cells.", "Anuria → obstruction; oliguria < 400 mL/day."],
      check: [
        Q("Which cast is characteristic of ATN?", "Muddy brown granular casts", ["Hyaline casts only", "Red cell casts", "Waxy broad casts only"], "Sloughed tubule cells form muddy brown casts."),
        Q("Which UA finding is the most significant in AKI and CKD?", "Protein", ["Ketones", "Bilirubin", "Yeast"], "The deck calls proteinuria the most significant finding."),
        Q("Complete anuria in AKI most suggests:", "Obstruction", ["Pre-renal azotemia", "Non-oliguric ATN", "Normal kidneys"], "No urine at all points to a block.")
      ],
      bank: [Q("Below what daily volume is a patient oliguric?", "400 mL", ["2,000 mL", "1,000 mL", "50 mL"], "The deck defines oliguria as < 400 mL a day.")] },

    { id: "imaging-biopsy", title: "Imaging and biopsy", goal: "Image when obstruction is suspected or to tell chronic from acute with no baseline. Renal ultrasound if no abdominal pain and low suspicion of obstruction (no radiation/contrast, bedside); non-contrast CT abd/pelvis if obstruction suspected (shows the cause and level). Small shrunken kidneys = late CKD. Biopsy: suspected vasculitis/GN, AKI not pre-renal/ATN that doesn't improve, oliguria > 4 weeks.",
      pages: [
        { title: "Ultrasound or CT?", fig: { type: "vs", a: ["Renal ultrasound", "good", ["No abdominal pain, low suspicion of obstruction", "No radiation, no contrast, bedside, cheap", "Shows hydronephrosis + kidney size"]], b: ["Non-contrast CT abd/pelvis", "blue", ["Obstruction suspected", "Shows the cause and level (stone, mass)", "Shows the rest of the abdomen"]] },
          html: "<p>Image when the story suggests <strong>obstruction</strong>, or to decide whether kidney failure is <strong>chronic</strong> when there are no old labs. <strong>Small, shrunken kidneys</strong> on either test mean late CKD.</p>" },
        { title: "Hydronephrosis on CT", fig: { type: "slide", deck: D, n: 28 },
          html: "<p>Moderate left hydronephrosis (red arrow) with a thickened, dilated left ureter (white arrow): an obstruction from a stone, mass or big prostate.</p>" },
        { title: "When to biopsy", fig: { type: "tiles", items: [["🩸", "Suspected vasculitis / GN", "early biopsy: vasculitis, TTP, GN, HUS"], ["❓", "Not pre-renal, not ATN", "and not improving with conservative care"], ["⏳", "Oliguria > 4 weeks", ""]] },
          html: "<p>Most AKI never needs a biopsy: the H&P and simple labs make the diagnosis.</p>" }
      ],
      remember: ["Ultrasound: low suspicion of obstruction, no pain; no radiation/contrast.", "Non-contrast CT: suspected obstruction; shows cause.", "Biopsy: vasculitis/GN, unexplained non-improving AKI, oliguria > 4 weeks."],
      check: [
        Q("AKI with no abdominal pain and low suspicion of obstruction. Preferred imaging?", "Renal ultrasound", ["CT with IV contrast", "MRI with gadolinium", "Kidney biopsy"], "Ultrasound avoids radiation and contrast."),
        Q("Which finding on ultrasound suggests the kidney failure is chronic?", "Small, shrunken kidneys", ["Hydronephrosis", "A full bladder", "A single cyst"], "Kidneys shrink in late CKD."),
        Q("Which is an indication for kidney biopsy in AKI?", "Oliguria lasting more than 4 weeks", ["Any creatinine rise", "Dehydration that corrects with fluids", "A clogged Foley"], "Prolonged unexplained oliguria needs tissue.")
      ],
      bank: [Q("Why is a non-contrast CT chosen for suspected obstruction?", "It shows the cause and level without contrast", ["It is cheaper than ultrasound", "It needs no radiation", "It measures GFR"], "It finds stones and masses and avoids contrast nephrotoxicity.")] },

    { id: "labs", title: "Lab abnormalities to know", goal: "Normals: creatinine 0.8-1.1, BUN 8-25, K⁺ 3.5-5 (treat ≥ 5.5), phosphorus 2.5-4.5 (treat > 5.5), HCO₃⁻ 22-26 (falls to 17-18 in AKI; tolerated > 15). BUN rises ~10-20 mg/dL/day; uremic symptoms usually when BUN > 80 (anorexia, nausea, volume overload).",
      pages: [
        { title: "The AKI chemistry", fig: { type: "labs", title: "Normal → when to act", rows: [["Creatinine", "0.8-1.1 mg/dL", "ok", ""], ["BUN", "8-25 mg/dL", "ok", "uremic symptoms usually > 80"], ["Potassium", "3.5-5 mEq/L", "ok", "treat at ≥ 5.5"], ["Phosphorus", "2.5-4.5 mg/dL", "ok", "treat > 5.5"], ["Bicarbonate", "22-26 mEq/L", "ok", "tolerated if > 15"]] },
          html: "<p>Failing kidneys can't clear potassium, phosphorus or acid, so all three climb (bicarbonate falls). Look at the <strong>bicarbonate</strong> on the chemistry panel for acidosis; an ABG measures it directly.</p>" },
        { title: "BUN climbs every day", fig: { type: "line", points: [["Day 1", 30], ["Day 3", 60], ["Day 5", 90, "90"]], max: 110, unit: "", ylabel: "BUN mg/dL", band: [80, 110, "uremic symptoms"], tone: "bad", note: "BUN usually rises 10-20 mg/dL a day in AKI." },
          html: "<p>Above about <strong>80 mg/dL</strong> most patients feel unwell: anorexia, nausea, volume overload.</p>" }
      ],
      remember: ["K⁺ treat ≥ 5.5; phos treat > 5.5; HCO₃⁻ tolerated > 15.", "BUN rises 10-20/day; uremic symptoms > 80.", "Normals: Cr 0.8-1.1, BUN 8-25, K⁺ 3.5-5, phos 2.5-4.5, HCO₃⁻ 22-26."],
      check: [
        Q("At what potassium level should hyperkalemia be actively treated?", "5.5 mEq/L or higher", ["4.0 mEq/L", "5.0 mEq/L exactly", "7.5 mEq/L only"], "The deck starts active treatment at 5.5."),
        Q("Above about what BUN do most patients develop uremic symptoms?", "80 mg/dL", ["15 mg/dL", "25 mg/dL", "200 mg/dL"], "Uremic symptoms usually appear above 80."),
        Q("Bicarbonate is 17 in AKI. How is it tolerated?", "Generally well, since it is above 15", ["It needs immediate dialysis", "It is a normal value", "It means alkalosis"], "The deck says acidosis is tolerated while HCO₃⁻ stays > 15.")
      ],
      bank: [Q("Above what phosphorus level does hyperphosphatemia need treatment?", "5.5 mg/dL", ["2.5 mg/dL", "3.5 mg/dL", "10 mg/dL"], "Normal is 2.5-4.5; treat above 5.5.")] },

    { id: "nsaid-atn", title: "NSAIDs and COX-2 inhibitors", goal: "NSAIDs/COX-2 inhibitors block prostaglandin synthesis. Healthy kidneys don't need it, but patients with CKD stage 3+, volume depletion (diuresis, N/V, severe hypercalcemia) or low effective circulating volume (HFrEF, nephrotic syndrome, end-stage liver disease) depend on it → ischemic ATN. Improves 3-7 days after stopping; resolves in 1-3 weeks. Rarely ibuprofen, naproxen, fenoprofen cause AIN with nephrotic-range proteinuria.",
      pages: [
        { title: "Who depends on prostaglandins", fig: { type: "tiles", items: [["🫘", "CKD stage 3 or worse", ""], ["🏜️", "Volume depletion", "aggressive diuresis, N/V, severe hypercalcemia"], ["🫀", "Low effective circulating volume", "HFrEF, nephrotic syndrome, end-stage liver disease"]] },
          html: "<p>In these patients the renal arterioles are being held open by prostaglandins. Block them with an NSAID or COX-2 inhibitor (celecoxib, Celebrex, standard teaching) and the kidney becomes ischemic.</p>" },
        { title: "Meet Mr. Lee again", fig: { type: "line", points: [["Ibuprofen stopped", 2.4], ["Day 3", 2.1], ["Day 7", 1.5], ["Week 3", 1.0]], max: 3, unit: "", ylabel: "creatinine", note: "Improves within 3-7 days; resolves in 1-3 weeks." },
          html: "<p>Most NSAID ischemia improves within <strong>3-7 days</strong> of stopping and resolves completely in <strong>1-3 weeks</strong>. Rarely, <strong>ibuprofen, naproxen and fenoprofen</strong> trigger an idiosyncratic <strong>acute interstitial nephritis</strong> with nephrotic-range proteinuria.</p>" }
      ],
      remember: ["Prostaglandin-dependent: CKD 3+, volume depletion, HFrEF, nephrotic syndrome, ESLD.", "NSAID ATN improves 3-7 days, resolves 1-3 weeks after stopping.", "Rarely NSAIDs cause AIN with nephrotic-range proteinuria."],
      check: [
        Q("Which patient is most at risk for ATN from ibuprofen?", "A man with HFrEF on diuretics", ["A healthy 25-year-old runner, well hydrated", "A child with a cold", "A woman with seasonal allergies"], "Low effective circulating volume makes him prostaglandin-dependent."),
        Q("How long after stopping the NSAID does NSAID-induced ischemia usually improve?", "3-7 days", ["1 hour", "6 months", "It never improves"], "The deck gives 3-7 days to improve, 1-3 weeks to resolve."),
        Q("Which NSAID reaction causes nephrotic-range proteinuria?", "Acute interstitial nephritis", ["Pre-renal azotemia", "Post-renal obstruction", "Rhabdomyolysis"], "Ibuprofen, naproxen and fenoprofen can cause this idiosyncratic AIN.")
      ],
      bank: [Q("Why don't NSAIDs hurt the kidneys of most healthy people?", "Healthy kidneys don't depend on prostaglandins for flow", ["NSAIDs aren't absorbed in healthy people", "Healthy kidneys make extra NSAIDs", "Healthy people have no prostaglandins"], "Other mediators keep flow normal in healthy people.")] },

    { id: "contrast", title: "Contrast-induced ATN", goal: "Iodinated contrast (CT, cardiac cath, angiography) → toxicity within 24-96 h, recovery in 7-10 days; mechanism unknown, NO effective treatment. Risk factors: CKD 3+, diabetes, age > 65, volume depletion/poor ECV, large or repeated doses. Prevent: lowest dose, hydrate with 0.45% saline before and after (caution in HF), hold nephrotoxins 24-48 h before and after; N-acetylcysteine (Mucomyst) inconsistent.",
      pages: [
        { title: "Who is at risk", fig: { type: "tiles", items: [["🫘", "CKD stage 3+", ""], ["🍬", "Diabetes", ""], ["🎂", "Age > 65", ""], ["🏜️", "Volume depletion / poor ECV", ""], ["☢️", "Big or repeated contrast doses", ""]] },
          html: "<p>Contrast nephropathy is rare without these risk factors. It shows up <strong>24-96 hours</strong> after the dye and usually recovers in <strong>7-10 days</strong>. There is <strong>no effective treatment</strong>, so prevention is everything.</p>" },
        { title: "Prevention", fig: { type: "ladder", steps: [["Use less contrast", "lowest dose in the highest-risk patients", "good"], ["Hydrate", "0.45% saline before and after (careful in heart failure)", "good"], ["Hold nephrotoxins", "24-48 h before and after", "good"], ["N-acetylcysteine (Mucomyst)", "inconsistent benefit; some protocols dropped it", "ok"]] },
          html: "<p>Hydration and avoiding other nephrotoxins are the reliable steps.</p>" }
      ],
      remember: ["Contrast ATN: 24-96 h after dye, recovers 7-10 days, no treatment.", "Risk: CKD 3+, DM, > 65, volume depletion, big/repeat doses.", "Prevent: less dye, hydrate, hold nephrotoxins 24-48 h."],
      check: [
        Q("When does contrast-induced ATN usually appear?", "24-96 hours after the contrast", ["Within 5 minutes", "2-3 months later", "Only after a year"], "Toxicity shows within 1-4 days."),
        Q("Which is the best way to protect a high-risk patient before a contrast CT?", "IV hydration and holding nephrotoxins", ["Give an NSAID for comfort", "Double the contrast dose", "Start a loop diuretic before the scan"], "Hydration and avoiding other kidney insults are the proven steps."),
        Q("Which patient has the highest contrast nephropathy risk?", "A 72-year-old diabetic with CKD stage 3", ["A healthy 30-year-old", "A well-hydrated 40-year-old", "A teenager with a sprained ankle"], "CKD, diabetes and age are risk factors.")
      ],
      bank: [Q("What is the treatment once contrast-induced ATN occurs?", "There is no effective treatment; support and wait", ["N-acetylcysteine cures it", "Emergency nephrectomy", "IV contrast again"], "The mechanism is unknown, so prevention matters most.")] },

    { id: "aminoglycosides", title: "Aminoglycosides", goal: "Gentamicin, tobramycin, amikacin, streptomycin, neomycin cause ATN even at therapeutic levels (monitoring reduces but doesn't abolish risk). Older patients and CKD are most vulnerable. ATN appears 5-10 days after starting, usually mild and non-oliguric. Stop the drug, hydrate gently, monitor; recovery fairly good.",
      pages: [
        { title: "Meet Mr. Ford", fig: { type: "patient", icon: "👴", name: "Mr. Ford, 78", line: "CKD stage 3. Day 7 of gentamicin for a resistant infection. Creatinine rising; still making urine.", chips: [["Drug day", "7", "bad"], ["Urine", "normal volume", "ok"], ["CKD", "stage 3", "bad"]] },
          html: "<p>The aminoglycosides are <strong>gentamicin, tobramycin, amikacin, streptomycin and neomycin</strong>. They cause ATN even when levels are therapeutic; keeping levels in range lowers but doesn't remove the risk.</p>" },
        { title: "The aminoglycoside pattern", fig: { type: "tiles", items: [["📅", "5-10 days in", "after the drug starts"], ["🙂", "Mild", "usually"], ["💧", "Non-oliguric", "urine output stays up"], ["👴", "Older, CKD", "most vulnerable"]] },
          html: "<p>Treatment: <strong>stop the drug</strong>, hydrate gently and watch kidney function. Recovery is fairly good, but it can lengthen the hospital stay.</p>" }
      ],
      remember: ["Aminoglycosides: gentamicin, tobramycin, amikacin, streptomycin, neomycin.", "ATN 5-10 days in; mild, non-oliguric; even at therapeutic levels.", "Stop, hydrate gently, monitor."],
      check: [
        Q("When does aminoglycoside ATN typically appear?", "5-10 days after starting the drug", ["Within 1 hour", "After 6 months", "Only after stopping"], "It takes days of exposure."),
        Q("What is typical of aminoglycoside ATN?", "Mild and non-oliguric", ["Severe anuria", "Gross hematuria", "Muddy brown urine with flank pain"], "Urine output usually stays normal."),
        Q("Does keeping gentamicin levels therapeutic prevent ATN?", "It lowers the risk but doesn't abolish it", ["Yes, completely", "No, it raises the risk", "Levels are not measured"], "ATN occurs even at therapeutic levels.")
      ],
      bank: [Q("Which is an aminoglycoside?", "Tobramycin", ["Vancomycin", "Ceftriaxone", "Azithromycin"], "Gentamicin, tobramycin, amikacin, streptomycin and neomycin are aminoglycosides.")] }
  ] };

  /* =============================== TIER 3 · THE WEEDS =============================== */
  T.units["t3|aki-part-2"] = { chunks: [
    { id: "atn-phases", title: "Inside ATN: phases and mechanism", goal: "Initiation: injury hits the straight proximal tubule and medullary thick ascending limb → leaky epithelium (filtrate back-leaks), broken Na⁺/K⁺-ATPase (Na⁺ and Ca²⁺ build up, cells swell), sloughed cells → muddy brown casts, less NO/prostacyclin, free radicals (worst on reperfusion). Maintenance: GFR low, 1-2 weeks, uremic complications. Recovery: cells regenerate; heavy diuresis can cause hypovolemia.",
      pages: [
        { title: "What breaks", fig: { type: "slide", deck: D, n: 44 },
          html: "<p>The injury hits hardest in the <strong>straight proximal tubule</strong> and the <strong>thick ascending limb</strong> in the medulla. The epithelial barrier leaks, so filtrate <strong>back-leaks</strong>; the <strong>Na⁺/K⁺-ATPase</strong> fails, so sodium and calcium build up and the cells swell.</p>" },
        { title: "What makes it worse", fig: { type: "slide", deck: D, n: 45 },
          html: "<p>Cells <strong>slough</strong> into the lumen and clog it (muddy brown casts). Less <strong>NO and prostacyclin</strong> means more vasoconstriction. <strong>Free radicals</strong> do the most damage once blood flow returns (reperfusion).</p>" },
        { title: "Three phases", fig: { type: "ladder", steps: [["Initiation", "the injury", "bad"], ["Maintenance", "GFR stuck low ~1-2 weeks; uremic complications", "ok"], ["Recovery", "cells regenerate; heavy diuresis, can cause hypovolemia", "good"]] },
          html: "<p>Recovery is heralded by <strong>diuresis</strong>; diuretics given in the maintenance phase make the salt and water loss worse.</p>" }
      ],
      remember: ["Hit hardest: straight proximal tubule + medullary thick ascending limb.", "Back-leak, failed Na⁺/K⁺-ATPase, sloughing, less NO, free radicals.", "Initiation → maintenance (1-2 wk, uremia) → recovery (diuresis)."],
      check: [
        Q("Which nephron segments are most injured in ATN?", "Straight proximal tubule and medullary thick ascending limb", ["Glomerulus and Bowman capsule", "Collecting duct only", "Renal pelvis"], "These segments use lots of energy and oxygen."),
        Q("What heralds the recovery phase of ATN?", "Diuresis", ["Anuria", "Rising potassium", "Muddy brown casts appearing"], "Regenerating cells can't concentrate yet, so urine pours out."),
        Q("When do free radicals cause the most damage in ATN?", "At reperfusion", ["Before the injury", "During recovery only", "Never"], "Restored blood flow brings oxygen that forms radicals.")
      ],
      bank: [Q("How long does the maintenance phase of ATN usually last?", "About 1-2 weeks", ["1 hour", "6 months", "10 years"], "GFR stays low for 1-2 weeks while uremic complications occur.")] },

    { id: "rhabdo", title: "Myoglobin and rhabdomyolysis", goal: "Muscle breakdown (crush/trauma, found down, extreme exertion, seizures, heat stroke, burns, compartment syndrome, statins/cocaine/alcohol) releases myoglobin → direct tubule damage. Muscle pain, dark brown urine dipstick + for blood but no RBCs, high CPK (can reach tens of thousands) and myoglobin; also high K⁺, phosphate, uric acid. Treat: aggressive IV fluids ± alkaline (bicarbonate in D5); follow UOP, CK, creatinine.",
      pages: [
        { title: "Meet Dev", fig: { type: "patient", icon: "🧑", name: "Dev, 24", line: "Found down after a night of drinking; sore thighs. Urine is cola-colored.", chips: [["CPK", "38,000", "bad"], ["Dipstick blood", "positive", "bad"], ["RBCs on micro", "none", "ok"]] },
          html: "<p>Rhabdomyolysis comes from <strong>crush injury, lying immobile for hours, extreme exercise, seizures, heat stroke, burns, compartment syndrome</strong>, and drugs like <strong>statins, cocaine and alcohol</strong>. Myoglobin released from muscle directly damages the tubules.</p>" },
        { title: "The labs", fig: { type: "labs", title: "Rhabdomyolysis", rows: [["Urine dipstick heme", "positive", "hi", "myoglobin fools it"], ["Urine RBCs", "none", "ok", "the key mismatch"], ["CPK", "very high", "crit", ""], ["Potassium, phosphate, uric acid", "high", "hi", "released from lysed muscle"]] },
          html: "<p>Dark brown urine that is <strong>dipstick-positive for blood with no RBCs</strong> under the microscope is the classic clue.</p>" },
        { title: "Flush the kidneys", fig: { type: "flow", steps: ["High-rate IV fluids", "± alkaline fluid (bicarbonate in D5)", "Protects from K⁺, myoglobin and urate", "Follow UOP, CK, creatinine daily"], hi: 0 },
          html: "<p>The alkaline infusion pushes a metabolic alkalosis that protects the body from high potassium and prevents AKI from myoglobin and urate.</p>" }
      ],
      remember: ["Rhabdo causes: crush, found down, exertion, seizures, heat, burns, compartment syndrome, statins/cocaine/alcohol.", "Dipstick blood + no RBCs, high CPK, high K⁺/phos/urate.", "Aggressive IV fluids ± bicarbonate; follow UOP, CK, Cr."],
      check: [
        Q("Dark urine, dipstick positive for blood, but no RBCs on microscopy. Most likely?", "Myoglobinuria from rhabdomyolysis", ["Gross hematuria from a stone", "Bilirubinuria", "Normal concentrated urine"], "Myoglobin triggers the heme dipstick without red cells."),
        Q("What is the main treatment for rhabdomyolysis?", "High-rate IV fluids, sometimes alkalinized", ["Fluid restriction", "NSAIDs for pain", "IV contrast CT"], "Flushing protects the tubules from myoglobin."),
        Q("Which electrolyte rises dangerously in rhabdomyolysis?", "Potassium", ["Sodium", "Magnesium falls to zero", "Chloride"], "Lysed muscle cells release potassium.")
      ],
      bank: [Q("Which drug class is a known cause of rhabdomyolysis?", "Statins", ["Loop diuretics", "ACE inhibitors", "Proton pump inhibitors"], "Statins can cause muscle breakdown.")] },

    { id: "tls", title: "Uric acid and tumor lysis syndrome", goal: "Rapid cell turnover (lymphoma, ALL), especially after chemo → hyperuricemia → uric acid crystals obstruct the tubules; high phosphate and K⁺ worsen precipitation. TLS = hyperkalemia, hyperphosphatemia, hyperuricemia, hypocalcemia → AKI, seizures, arrhythmias. Prevent: urine output ~3 L/day with hydration + allopurinol (Zyloprim) or rasburicase (Elitek).",
      pages: [
        { title: "Crystals clog the tubes", fig: { type: "slide", deck: D, n: 65 },
          html: "<p>Lymphoma and ALL, especially right after chemotherapy, release huge amounts of uric acid. <strong>Uric acid crystals</strong> precipitate in the tubules and obstruct them. High phosphate and potassium from cell lysis make it worse.</p>" },
        { title: "Tumor lysis syndrome", fig: { type: "labs", title: "TLS: the four labs", rows: [["Potassium", "high", "crit", "arrhythmias"], ["Phosphate", "high", "hi", ""], ["Uric acid", "high", "hi", "AKI"], ["Calcium", "LOW", "lo", "seizures"]] },
          html: "<p>TLS is an <strong>oncologic emergency</strong>: AKI, seizures and arrhythmias. Oncology prevents it by forcing about <strong>3 L/day of urine</strong> with IV fluids plus prophylactic <strong>allopurinol (Zyloprim)</strong> or <strong>rasburicase (Elitek)</strong>.</p>" + mn("TLS: three go up (K⁺, phos, urate), calcium goes down.") }
      ],
      remember: ["Uric acid crystals obstruct tubules after chemo for lymphoma/ALL.", "TLS: ↑K⁺, ↑phos, ↑uric acid, ↓Ca²⁺.", "Prevent: big urine output + allopurinol (Zyloprim) or rasburicase (Elitek)."],
      check: [
        Q("Which lab is LOW in tumor lysis syndrome?", "Calcium", ["Potassium", "Phosphate", "Uric acid"], "Phosphate binds calcium, so calcium falls."),
        Q("Which drug is used to prevent uric acid AKI before chemotherapy?", "Allopurinol (Zyloprim)", ["Furosemide (Lasix) alone", "Ibuprofen (Advil)", "Gentamicin"], "Allopurinol blocks uric acid production."),
        Q("How does uric acid cause AKI in TLS?", "Crystals precipitate and obstruct the tubules", ["It constricts the efferent arteriole", "It causes an allergic reaction", "It forms bladder stones only"], "Crystals plug the tubules.")
      ],
      bank: [Q("What is rasburicase's brand name?", "Elitek", ["Zyloprim", "Uloric", "Colcrys"], "Rasburicase (Elitek) breaks down uric acid.")] },

    { id: "heme-chains", title: "Hemoglobin and light chains", goal: "Massive intravascular hemolysis (transfusion reaction, severe hemolytic anemia) overwhelms haptoglobin → free hemoglobin injures tubules; treat the cause + vigorous hydration. Multiple myeloma light chains are filtered and plug the tubules; UA dipstick misses them (it detects albumin) → SPEP/UPEP with immunofixation and serum free light chains; treat with hydration + myeloma therapy.",
      pages: [
        { title: "Hemoglobin overflow", fig: { type: "flow", steps: ["Massive hemolysis (transfusion reaction, hemolytic anemia)", "Haptoglobin overwhelmed", "Free hemoglobin hits the tubules", "AKI"], hi: 1 },
          html: "<p>Haptoglobin normally carries free hemoglobin. When hemolysis overwhelms it, hemoglobin injures the tubule cells. Treat the cause and hydrate vigorously.</p>" },
        { title: "Light chains plug the tubes", fig: { type: "slide", deck: D, n: 67 },
          html: "<p>In <strong>multiple myeloma</strong>, light chains are filtered at the glomerulus and <strong>plug the tubules</strong>, lowering GFR. The routine UA protein test detects <strong>albumin</strong> and misses them.</p>" },
        { title: "How to find light chains", fig: { type: "tiles", items: [["🧬", "SPEP / UPEP", "serum + urine protein electrophoresis"], ["🔬", "Immunofixation", ""], ["🧪", "Serum free light chains", ""]] },
          html: "<p>Treat the AKI with hydration and treat the myeloma itself.</p>" }
      ],
      remember: ["Hemolysis overwhelms haptoglobin → hemoglobin AKI; hydrate.", "Myeloma light chains plug tubules; UA dipstick misses them.", "Find them: SPEP/UPEP + immunofixation, serum free light chains."],
      check: [
        Q("Why does a routine UA miss myeloma light chains?", "The dipstick mainly detects albumin", ["Light chains aren't filtered", "Light chains dissolve in urine", "The UA only measures glucose"], "Light chains aren't albumin."),
        Q("Which test finds light chains?", "SPEP/UPEP with immunofixation", ["Urine culture", "Renal ultrasound", "Urine ketones"], "Electrophoresis separates the abnormal proteins."),
        Q("Which protein normally carries free hemoglobin in the blood?", "Haptoglobin", ["Albumin", "Myoglobin", "Erythropoietin"], "Massive hemolysis overwhelms haptoglobin.")
      ],
      bank: [Q("A transfusion reaction causes massive hemolysis and AKI. Treatment besides stopping the cause?", "Vigorous hydration", ["Fluid restriction", "IV contrast", "An aminoglycoside"], "Flushing protects the tubules from hemoglobin.")] },

    { id: "ain", title: "Acute interstitial nephritis and other toxins", goal: "AIN = allergic (type IV, T-cell) inflammation of the tubules and interstitium, mostly from drugs: antibiotics (rifampin, penicillin, cephalosporins, sulfa, fluoroquinolones), NSAIDs, allopurinol, phenytoin (Dilantin), diuretics, PPIs. Other exogenous toxins: cyclosporine (dose-dependent; biopsy to tell from transplant rejection), cisplatin, organic solvents, heavy metals (mercury, cadmium, arsenic).",
      pages: [
        { title: "An allergic kidney", fig: { type: "tiles", items: [["🦠", "Antibiotics", "rifampin, penicillin, cephalosporins, sulfa, fluoroquinolones"], ["💊", "NSAIDs", ""], ["🦶", "Allopurinol (Zyloprim)", ""], ["⚡", "Phenytoin (Dilantin)", ""], ["💦", "Diuretics", ""], ["🔥", "Proton pump inhibitors", "omeprazole (Prilosec), standard teaching"]] },
          html: "<p><strong>Acute interstitial nephritis</strong> is a <strong>type IV, T-cell</strong> hypersensitivity reaction in the tubules and interstitium, most often to a drug (also connective tissue disease or infection). The fix is to stop the drug.</p>" + std("Fever, rash and urine eosinophils are classic AIN clues.") },
        { title: "Other exogenous toxins", fig: { type: "grid", cols: ["Toxin", "Point to know"], rows: [["Cyclosporine (Neoral, Sandimmune)", "dose-dependent; improves when stopped or lowered; biopsy may be needed to tell toxicity from transplant rejection"], ["Cisplatin", "anti-cancer drug"], ["Organic solvents", ""], ["Heavy metals", "mercury, cadmium, arsenic"]], hiCol: 1 },
          html: "<p>In a kidney transplant patient on cyclosporine, a rising creatinine could be the drug or rejection: only a biopsy tells.</p>" }
      ],
      remember: ["AIN: type IV T-cell reaction, mostly drugs.", "AIN drugs: antibiotics, NSAIDs, allopurinol, phenytoin, diuretics, PPIs.", "Cyclosporine toxicity vs rejection → biopsy."],
      check: [
        Q("What type of hypersensitivity is acute interstitial nephritis?", "Type IV (T-cell mediated)", ["Type I (IgE)", "Type II (antibody to cells)", "Type III (immune complex) only"], "AIN is a T-cell-mediated reaction."),
        Q("Which drug is a classic cause of AIN?", "Omeprazole (Prilosec)", ["Acetaminophen", "Metoprolol", "Insulin"], "PPIs are on the deck's AIN list."),
        Q("A transplant patient on cyclosporine has rising creatinine. How do you tell toxicity from rejection?", "Kidney biopsy", ["Urine dipstick", "Serum sodium", "Chest X-ray"], "The deck says biopsy may be needed.")
      ],
      bank: [Q("Which heavy metal is a nephrotoxin on the deck's list?", "Cadmium", ["Iron", "Zinc", "Copper"], "Mercury, cadmium and arsenic are listed.")] },

    { id: "atn-care", title: "Caring for the patient with ATN", goal: "Hasten recovery and avoid complications: gentle hydration, avoid nephrotoxins, dose drugs for GFR, nutrition (catabolic, loses ~½ lb/day), avoid overload/hyperkalemia (volume restriction, loop diuretics), temporary HD if severe (keep BUN < 80). Transfuse anemia only if symptomatic (can't excrete volume). Infection is the most common cause of death: remove lines/Foleys early, hand hygiene. Prognosis depends on the underlying disease; survivors often keep a modest GFR loss and can't fully concentrate urine.",
      pages: [
        { title: "The care plan", fig: { type: "tiles", items: [["💧", "Hydrate gently", "avoid overload"], ["🚫", "Avoid nephrotoxins", "dose drugs for GFR"], ["🍽️", "Nutrition", "ATN is catabolic"], ["⚡", "Watch K⁺", "loop diuretics, volume restriction"], ["🩸", "Transfuse only if symptomatic", "can't excrete the volume"], ["🧼", "Prevent infection", "remove Foleys and lines early"]] },
          html: "<p>Loop diuretics (daily or drip) help avoid oliguria and overload. Severe ATN may need temporary dialysis, as often as needed to keep <strong>BUN &lt; 80</strong>.</p>" },
        { title: "What kills ATN patients", fig: { type: "vs", a: ["Most common cause of death", "bad", ["INFECTION", "Lines, Foleys, procedures"]], b: ["How to prevent it", "good", ["Remove Foleys and lines ASAP", "Hand hygiene, sterile technique", "Avoid unneeded procedures"]] },
          html: "<p>With good care many uremic complications can be avoided, so infection becomes the leading killer. Prognosis depends mostly on the <strong>underlying disease</strong>. Survivors often keep a modest loss of GFR and can't concentrate urine fully for life.</p>" }
      ],
      remember: ["Gentle fluids, no nephrotoxins, dose drugs, nutrition, watch K⁺ and volume.", "Transfuse only if symptomatic; dialyze to keep BUN < 80 if severe.", "Infection = most common cause of death; prognosis depends on the underlying disease."],
      check: [
        Q("What is the most common cause of death in ATN?", "Infection", ["Hyperkalemia in every case", "Kidney stones", "Hypertension"], "Good care prevents most uremic deaths, leaving infection."),
        Q("Why transfuse anemic ATN patients only if symptomatic?", "Oliguric patients can't excrete the extra volume", ["Blood is nephrotoxic", "ATN patients never become anemic", "Transfusion causes stones"], "Extra volume can cause heart failure."),
        Q("What determines prognosis in ATN most?", "The underlying disease that caused it", ["The color of the urine", "The patient's height", "The day of the week"], "The cause drives survival.")
      ],
      bank: [Q("Why does ATN need nutritional support?", "It is a catabolic state", ["Patients gain weight", "Food cures the tubule", "It prevents stones"], "Patients lose about half a pound a day without nutrition.")] }
  ] };
}());
