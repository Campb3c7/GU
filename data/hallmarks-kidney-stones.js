/* Hallmarks: Kidney Stones (Raaf). Source: source-material/text/kidney-stones.md. Only APPEND hallmarks; never rename an id. */
(function () {
  "use strict";
  var C = window.Hallmarks.C;
  window.Hallmarks.lecture("kidney-stones", "Kidney Stones", [

    C("hm-renal-colic", "Renal colic (ureteral stone)", "An obstructing stone stretching the renal capsule.",
      "Writhing flank pain to the groin + hematuria = stone; non-contrast CT.", [
        ["sx", "Flank pain radiating to the groin, writhing to get comfortable", "Obstruction and hydronephrosis press on Gerota's fascia."],
        ["dx", "Non-contrast CT abdomen/pelvis", "It is the gold standard for size, location and hydronephrosis."],
        ["tx", "NSAIDs first (IV ketorolac/Toradol) when kidneys allow", "They block prostaglandins acting on the ureter and beat opioids."],
        ["ua", "Hematuria in most, but not all", "Some stone patients have none, so it can't rule a stone out."]
      ], { g: "clin" }),

    C("hm-calcium-stone", "Calcium oxalate stone", "The most common kidney stone.",
      "Most stones are calcium oxalate; keep dietary calcium NORMAL.", [
        ["cause", "Hypercalciuria: hyperparathyroidism, immobilization, absorptive or renal", "Too much calcium in the urine supersaturates it."],
        ["buzz", "Randall's plaque anchors it", "Calcification on injured papillae is the starting point."],
        ["avoid", "A low-calcium diet", "Gut calcium binds oxalate; without it more oxalate reaches the urine."],
        ["tx", "Thiazide for high urine calcium; potassium citrate for low citrate", "Prevention is matched to the 24-hour urine."]
      ], { g: "type" }),

    C("hm-struvite", "Struvite stone", "Magnesium-ammonium-phosphate stone from infection.",
      "Recurrent UTIs + Proteus + alkaline urine + staghorn = struvite.", [
        ["cause", "Urea-splitting bacteria like Proteus and Klebsiella", "They make ammonia, alkalinize urine and lower phosphate solubility."],
        ["ua", "Alkaline urine (pH over 7) with coffin-lid crystals", "Struvite crystals form only in alkaline urine."],
        ["img", "Staghorn calculus filling the renal pelvis", "Struvite is the most common cause of staghorn stones."],
        ["tx", "Surgery, usually PCNL", "Antibiotics can't penetrate, so the stone must come out."]
      ], { g: "type" }),

    C("hm-uric-acid-stone", "Uric acid stone", "Stone from uric acid in acidic urine.",
      "Gout + acidic urine + stone invisible on x-ray = uric acid stone.", [
        ["img", "Radiolucent: invisible on plain x-ray", "It contains no calcium."],
        ["who", "Patients with gout", "Many gout patients form stones."],
        ["tx", "Potassium citrate to raise urine pH; limit purines", "Uric acid dissolves better in alkaline urine."]
      ], { g: "type" }),

    C("hm-cystine-stone", "Cystine stone", "Stone from inherited cystinuria.",
      "Child with stones + hexagonal crystals = cystinuria.", [
        ["cause", "Autosomal recessive defect in proximal tubule cystine reabsorption", "Cystine stays in the urine and is poorly soluble."],
        ["ua", "Hexagonal crystals", "This shape is classic for cystine."],
        ["who", "More common in children than adults", "It is rare overall but a larger share of pediatric stones."]
      ], { g: "type" }),

    C("hm-uvj-stone", "Stone at the ureterovesical junction", "The commonest place a stone sticks.",
      "Distal ureter stone ≤ 10 mm = tamsulosin trial.", [
        ["cause", "Narrowest point, squeezed by bladder muscle", "The UVJ is the most constricted part of the ureter."],
        ["tx", "Tamsulosin (Flomax) for distal stones 10 mm or smaller", "The α-blocker relaxes the ureter so stones pass faster."],
        ["sx", "Urgency, frequency and dysuria", "Distal stones irritate the bladder and mimic cystitis."]
      ], { g: "clin" }),

    C("hm-infected-stone", "Obstructing stone with infection", "A urologic emergency.",
      "Stone + fever = drain first (stent or nephrostomy), remove the stone later.", [
        ["sx", "Fever, chills or sepsis with an obstructing stone", "Infected urine trapped behind a stone causes sepsis."],
        ["tx", "Urgent drainage, then delayed stone removal", "Decompression comes before definitive treatment."],
        ["tx", "IV cefepime, piperacillin-tazobactam (Zosyn) or ciprofloxacin and admit", "These are the deck's antibiotic choices."]
      ], { g: "clin" }),

    C("hm-aaa-mimic", "Ruptured AAA mimicking a stone", "The most dangerous stone mimic.",
      "\"Renal colic\" + hypotension in an older patient = AAA until proven otherwise.", [
        ["exam", "Hypotension", "Stones don't cause hypotension."],
        ["buzz", "Nephrolithiasis is the most common misdiagnosis of ruptured AAA", "Both cause flank pain radiating to the groin."],
        ["dx", "CT scan", "It shows the aneurysm."]
      ], { g: "mimic" }),

    C("hm-renal-infarct", "Renal artery infarction", "Occlusion of the main renal artery.",
      "Sudden flank pain + hematuria + falling function + normal early CT = think infarct.", [
        ["cause", "Renal artery thrombosis or embolism", "Ischemic necrosis swells the kidney."],
        ["sx", "Sudden flank pain with reduced renal function", "It mimics a stone."],
        ["img", "Early non-contrast CT can look normal", "Without contrast the missing perfusion isn't seen."]
      ], { g: "mimic" }),

    C("hm-stone-pregnancy", "Kidney stone in pregnancy", "Same presentation, different rules.",
      "Pregnant + colic: ultrasound first, opioids, α-blockers OK, NO NSAIDs, no SWL.", [
        ["dx", "Ultrasound first", "It avoids radiation; low-dose CT or MRI if needed."],
        ["avoid", "NSAIDs and shock wave lithotripsy", "Both are contraindicated in pregnancy."],
        ["img", "Physiologic hydronephrosis is common", "Hydronephrosis on ultrasound can be normal in pregnancy."]
      ], { g: "clin" }),

    C("hm-staghorn-pcnl", "Stone over 2 cm or staghorn", "Too big for anything but PCNL.",
      "> 2 cm or staghorn = percutaneous nephrolithotomy.", [
        ["tx", "Percutaneous nephrolithotomy (PCNL)", "A nephroscope through the flank removes large stones."],
        ["danger", "Urosepsis and loss of kidney function if left", "Antibiotics can't sterilize a large stone."],
        ["test", "1-2 cm lower-pole stones also favor URS or PCNL", "Lower-pole fragments must travel upward to clear."]
      ], { g: "proc" }),

    C("hm-swl", "Shock wave lithotripsy", "External shock waves crush the stone.",
      "Least invasive; not in pregnancy, coagulopathy, or obesity.", [
        ["tx", "Stones under 1-2 cm not in the lower pole", "Fragments pass in the urine."],
        ["avoid", "Pregnancy or coagulopathy", "These are the deck's contraindications."],
        ["danger", "Less effective in obesity", "Body habitus weakens the shock waves."]
      ], { g: "proc" }),

    C("hm-recurrent-stones", "Recurrent stone former", "Stones keep coming back.",
      "Recurrent stones = stone analysis + 24-hour urine, then match the drug.", [
        ["dx", "Stone analysis and a 24-hour urine collection", "They show what to prevent."],
        ["tx", "Drink for 2 L of urine a day, low sodium, normal calcium, less animal protein", "Diluting urine and cutting promoters prevent supersaturation."],
        ["labs", "Check PTH and vitamin D if calcium is abnormal", "Hyperparathyroidism drives calcium stones."],
        ["tx", "Allopurinol for calcium oxalate stones with high urine uric acid", "The deck matches it to that 24-hour urine result."]
      ], { g: "type" })
  ], {});
}());
