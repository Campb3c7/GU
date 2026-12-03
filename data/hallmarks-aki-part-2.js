/* Hallmarks: AKI Part II (Gulczinski). Source: source-material/text/aki-part-2.md. No doses or statistics.
   Only APPEND hallmarks; never rename an id. */
(function () {
  "use strict";
  var C = window.Hallmarks.C;
  window.Hallmarks.lecture("aki-part-2", "AKI (Part II)", [

    C("hm-aki-kdigo", "Acute kidney injury (KDIGO)", "An abrupt loss of kidney function over hours to days.",
      "Creatinine up 0.3 in 48 h, or 1.5× baseline in 7 days, or low urine output = AKI.", [
        ["cutoff", "Creatinine up ≥ 0.3 mg/dL within 48 hours", "It is the first KDIGO creatinine criterion."],
        ["cutoff", "Creatinine ≥ 1.5× baseline within 7 days", "It is the second KDIGO creatinine criterion."],
        ["sx", "Usually silent or hidden behind the illness that caused it", "Most patients are found by labs, not symptoms."],
        ["danger", "An independent risk factor for death in the hospital", "That is why the deck says to catch it early."]
      ], { g: "type" }),

    C("hm-aki-prerenal", "Pre-renal AKI", "Too little blood reaches the kidney to be cleaned, but the tubules are healthy.",
      "Vomiting/diarrhea or low BP + BUN:Cr > 20 + FeNa < 1% = pre-renal.", [
        ["cause", "Volume loss, low effective circulating volume (HF, cirrhosis, sepsis), NSAIDs or ACEi/ARB", "Each one lowers pressure in the glomerulus."],
        ["labs", "BUN:Cr over 20:1", "Urea is filtered less and reabsorbed more, so BUN rises faster than creatinine."],
        ["ua", "Urine Na < 20, FeNa < 1%, urine osm > 500", "Healthy tubules grab sodium and concentrate urine."],
        ["ua", "Bland sediment with hyaline casts", "No tubular cells are dying, so there are no muddy casts."],
        ["tx", "Restore perfusion with IV fluids (pressors if needed)", "Fixing the blood flow fixes the GFR."],
        ["danger", "Left untreated it becomes ischemic ATN", "Prolonged low flow eventually injures the tubules."]
      ], { g: "type" }),

    C("hm-aki-postrenal", "Post-renal AKI", "Obstruction to urine flow backs urine up into the kidney.",
      "Old man with hesitancy, big prostate, palpable bladder, anuria = post-renal: Foley.", [
        ["cause", "BPH, prostate cancer, stricture, clogged Foley, neurogenic bladder, anticholinergics", "These block the bladder outlet, the most common site."],
        ["exam", "Palpable bladder, big prostate on rectal exam, restless patient", "They point to retention below the bladder."],
        ["cutoff", "Post-void residual over 200-250 mL", "It confirms the bladder isn't emptying."],
        ["sx", "Anuria: no urine at all", "Total absence of urine suggests obstruction."],
        ["img", "Hydronephrosis and hydroureter above the block", "Urine dilates everything upstream of the obstruction."],
        ["tx", "Foley for the outlet; ureteral stent or nephrostomy for a ureter", "Restoring flow fast lets the tubules recover."]
      ], { g: "type" }),

    C("hm-aki-atn", "Acute tubular necrosis (ischemic)", "Tubular cell injury from low flow: 85% of intrinsic AKI.",
      "Shock, sepsis or surgery + muddy brown casts + FeNa > 2% = ATN.", [
        ["cause", "Shock, sepsis, dehydration or major surgery", "Anything causing hypotension or hypoxemia starves the tubule."],
        ["ua", "Muddy brown granular casts and renal tubular epithelial cells", "Sloughed tubular cells clog the lumen and form the casts."],
        ["ua", "Urine Na > 40, FeNa > 2%, urine osm < 350", "Damaged tubules can't reabsorb sodium or concentrate urine."],
        ["labs", "BUN:Cr stays about 15:1", "Urea isn't reabsorbed extra, unlike pre-renal."],
        ["timing", "Initiation, then a 1-2 week low-GFR maintenance phase, then a diuretic recovery", "Uremic complications happen in maintenance; volume loss in recovery."],
        ["danger", "Infection is the #1 cause of death", "Remove lines and Foleys early to prevent it."]
      ], { g: "intr" }),

    C("hm-aki-aminoglycoside", "Aminoglycoside nephrotoxicity", "ATN from gentamicin, tobramycin or amikacin.",
      "Day 5-10 of gentamicin + creatinine creeping up with normal urine output = aminoglycoside ATN.", [
        ["cause", "Gentamicin, tobramycin, amikacin, streptomycin, neomycin", "The aminoglycosides are direct tubular toxins."],
        ["timing", "Appears on day 5-10 of therapy", "The drug accumulates in proximal tubule cells over days."],
        ["sx", "Mild and NON-oliguric", "Urine output is kept even as creatinine rises."],
        ["buzz", "Can happen even with therapeutic levels", "Level monitoring lowers but doesn't remove the risk."],
        ["tx", "Stop the drug, hydrate gently, monitor", "There is no antidote; removing the toxin lets tubules recover."]
      ], { g: "tox" }),

    C("hm-aki-nsaid", "NSAID-induced AKI", "Blocked prostaglandins constrict the afferent arteriole.",
      "Post-op ketorolac or gout indomethacin + creatinine doubling overnight = NSAID AKI.", [
        ["cause", "Blocks prostaglandin vasodilation of the afferent arteriole", "Less inflow means less glomerular pressure."],
        ["who", "CKD 3+, volume depletion, HFrEF, nephrotic syndrome, cirrhosis, severe hypercalcemia", "These patients depend on prostaglandins to keep flow up."],
        ["timing", "Improves 3-7 days after stopping; resolves in 1-3 weeks", "The injury is mostly hemodynamic, so it reverses."],
        ["dx", "Rarely AIN with nephrotic-range proteinuria", "Ibuprofen, naproxen and fenoprofen can cause it idiosyncratically."],
        ["tx", "Stop NSAIDs; use colchicine (renally dosed) or steroids for gout", "Doug's case: avoid the nephrotoxin and treat the gout another way."]
      ], { g: "tox" }),

    C("hm-aki-contrast", "Contrast nephropathy", "AKI after iodinated contrast for CT, cath or angiography.",
      "Diabetic with CKD + creatinine up 1-4 days after a cath = contrast nephropathy.", [
        ["timing", "Appears 24-96 hours after contrast; recovers in 7-10 days", "That timing ties it to the study."],
        ["who", "CKD 3+, diabetes, age over 65, volume depletion, large or repeated doses", "These are the deck's risk factors."],
        ["tx", "No effective treatment once it happens", "The mechanism is unknown, so prevention is everything."],
        ["avoid", "Prevent: lowest dose, IV fluids before and after, hold nephrotoxins 24-48 h", "Hydration is the best-supported step; N-acetylcysteine is inconsistent."]
      ], { g: "tox" }),

    C("hm-aki-ain", "Acute interstitial nephritis (drug)", "Allergic inflammation of the tubules and interstitium.",
      "New antibiotic, PPI or allopurinol + AKI = think AIN.", [
        ["cause", "Penicillins, cephalosporins, sulfa, fluoroquinolones, rifampin, PPIs, allopurinol, phenytoin, diuretics", "These are the deck's usual suspects."],
        ["buzz", "An allergic reaction, not a dose effect", "It is idiosyncratic, so even small doses can trigger it."],
        ["tx", "Stop the offending drug", "Removing the allergen lets the inflammation settle (standard teaching)."]
      ], { g: "tox" }),

    C("hm-aki-rhabdo", "Rhabdomyolysis", "Muscle breakdown releases myoglobin that injures the tubules.",
      "Found down or crushed + dark urine + dipstick blood with no RBCs + huge CK = rhabdo.", [
        ["cause", "Crush, found down, extreme exertion, seizures, heat stroke, statins, cocaine, alcohol", "Anything that breaks muscle releases myoglobin."],
        ["sx", "Muscle pain and dark brown urine", "Myoglobin colors the urine."],
        ["ua", "Dipstick positive for blood but NO RBCs on microscopy", "The dipstick reads myoglobin as hemoglobin."],
        ["labs", "CPK very high (20,000-50,000+)", "CK spills from broken muscle cells."],
        ["labs", "K⁺, phosphate and uric acid up", "Lysed cells release their contents."],
        ["tx", "IV fluids at a high rate ± bicarbonate", "Flow and alkaline urine flush myoglobin and protect against K⁺."]
      ], { g: "endo" }),

    C("hm-aki-hemolysis", "Hemoglobinuria (massive hemolysis)", "Free hemoglobin from hemolysis injures the tubules.",
      "Transfusion reaction + dark urine + AKI = hemoglobin ATN.", [
        ["cause", "Transfusion reaction or severe hemolytic anemia", "These release more hemoglobin than haptoglobin can bind."],
        ["labs", "Haptoglobin overwhelmed", "Free hemoglobin is then filtered and damages the tubule."],
        ["tx", "Treat the cause and hydrate vigorously", "Flow dilutes the pigment in the tubule."]
      ], { g: "endo" }),

    C("hm-aki-tls", "Tumor lysis syndrome", "Rapid cell death floods the blood with uric acid, K and phosphate.",
      "Lymphoma or ALL just after chemo + K↑, PO₄↑, urate↑, Ca↓ = tumor lysis.", [
        ["who", "Lymphoma or ALL, especially just after chemotherapy", "Rapidly dividing tumors release their contents when killed."],
        ["labs", "K⁺ ↑, PO₄ ↑, uric acid ↑, Ca²⁺ ↓", "Phosphate binds calcium, so calcium falls."],
        ["cause", "Uric acid crystals obstruct the tubules", "High phosphate and K⁺ make it worse."],
        ["danger", "Oncologic emergency: AKI, seizures, arrhythmias", "The electrolyte shifts can kill."],
        ["avoid", "Prevent with hydration plus allopurinol or rasburicase", "High urine flow and less uric acid keep crystals from forming."]
      ], { g: "endo" }),

    C("hm-aki-myeloma", "Myeloma cast nephropathy", "Filtered light chains plug the tubules.",
      "Older patient + bone pain + high Ca + anemia + AKI with a negative urine protein dipstick = myeloma.", [
        ["buzz", "CRAB: calcium ↑, renal dysfunction, anemia, bone lesions", "These are the features of multiple myeloma."],
        ["ua", "Urine dipstick misses the protein", "The dipstick detects albumin, not light chains."],
        ["test", "SPEP/UPEP with immunofixation plus serum free light chains", "These detect the monoclonal light chains."],
        ["tx", "Hydration plus myeloma therapy", "Less light chain and more flow stop the casts."]
      ], { g: "endo" }),

    C("hm-aki-emboli", "Cholesterol emboli", "Plaque fragments shower the kidney after an arterial procedure.",
      "Recent aortic cath + livedo reticularis + AKI = cholesterol emboli.", [
        ["story", "Recent aortic catheterization", "The catheter scrapes cholesterol off the aortic plaque."],
        ["exam", "Livedo reticularis", "Emboli in skin vessels make a lacy purple rash."],
        ["buzz", "A not-to-miss cause on the AKI history and exam", "The deck lists it beside vasculitis."]
      ], { g: "intr" }),

    C("hm-aki-urgent-hd", "AKI needing urgent dialysis", "An AKI complication that medicine can't fix.",
      "Refractory K, acidosis, fluid, or uremic pericarditis/confusion/bleeding = dialyze now.", [
        ["labs", "Hyperkalemia unresponsive to multiple medicines", "K⁺ is the electrolyte most likely to kill."],
        ["labs", "Metabolic acidosis unresponsive to bicarbonate", "HCO₃ is tolerated if over 15."],
        ["exam", "Volume overload unresponsive to a furosemide (Lasix) drip", "Fluid that can't be diuresed must be removed by dialysis."],
        ["sx", "Uremia: pericarditis, confusion, seizures, bleeding", "Symptoms usually appear when BUN is over 80."],
        ["tx", "Try medicine first; dialysis when it fails", "Dialysis is urgent only when the medical fix fails."]
      ], { g: "type" })
  ], {});
}());
