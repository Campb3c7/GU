/* Pathophysiology list: Acute Kidney Injury (Gulczinski, AKI & CKD Parts I-II). Names only for now; see data/pathophys.js. */
Pathophys.lecture("aki", {
  by: "Gulczinski",
  deck: "AKI & CKD Part I (renal physiology) and Part II (AKI): etiology slides, the ATN summary table, and the blank slides the site fills in",
  groups: [
    Pathophys.G("AKI and its three types", [
      ["Acute kidney injury", "KDIGO criteria"],
      ["Pre-renal AKI", "pre-renal azotemia"],
      ["Intrinsic AKI", "renal azotemia"],
      ["Post-renal AKI", "obstruction"],
      ["Hydronephrosis and hydroureter"],
      ["Uremia"]
    ]),
    Pathophys.G("Physiology gone wrong (Part I)", [
      ["Loss of autoregulation in shock"],
      ["NSAID-induced drop in renal blood flow", "prostaglandin-dependent kidney"],
      ["Glycosuria in uncontrolled diabetes", "past the renal threshold"],
      ["Hyperfiltration in uncontrolled diabetes", "falsely high GFR"],
      ["Nitrogen retention and uremic encephalopathy"],
      ["Hyperuricemia", "gout and uric acid stones"],
      ["Anemia of kidney disease", "low erythropoietin"],
      ["Failed vitamin D activation", "end-stage renal disease"],
      ["Misleadingly low creatinine", "frail, elderly, low muscle mass"]
    ]),
    Pathophys.G("Pre-renal causes", [
      ["Hemorrhage"],
      ["Vomiting and diarrhea"],
      ["Burns"],
      ["Over-diuresis"],
      ["Poor oral intake and dehydration"],
      ["Heart failure", "low output"],
      ["Cirrhosis"],
      ["Nephrotic syndrome", "low effective circulating volume"],
      ["Sepsis", "vasodilation"],
      ["ACE inhibitor or ARB effect", "efferent dilation"],
      ["Renal artery stenosis"]
    ]),
    Pathophys.G("Post-renal causes", [
      ["Benign prostatic hyperplasia"],
      ["Prostate cancer"],
      ["Bladder cancer"],
      ["Urethral stricture"],
      ["Blocked or kinked Foley catheter"],
      ["Neurogenic bladder"],
      ["Anticholinergic urinary retention"],
      ["Kidney stones"],
      ["Pelvic tumors", "bladder, cervical, colon"],
      ["Retroperitoneal fibrosis"]
    ]),
    Pathophys.G("Intrinsic: acute tubular necrosis", [
      ["Acute tubular necrosis", "85% of intrinsic AKI"],
      ["Ischemic ATN"],
      ["Aminoglycoside nephrotoxicity"],
      ["NSAID and COX-2 inhibitor nephrotoxicity"],
      ["Contrast-induced nephropathy", "iodinated contrast"],
      ["Cyclosporine nephrotoxicity", "vs transplant rejection"],
      ["Cisplatin nephrotoxicity"],
      ["Organic solvent nephrotoxicity"],
      ["Heavy metal nephrotoxicity", "mercury, cadmium, arsenic"],
      ["Rhabdomyolysis", "myoglobin"],
      ["Crush injury and compartment syndrome"],
      ["Heat stroke"],
      ["Hemoglobinuria from massive hemolysis", "transfusion reaction, hemolytic anemia"],
      ["Uric acid nephropathy"],
      ["Tumor lysis syndrome"],
      ["Multiple myeloma light chain nephropathy", "cast nephropathy"]
    ]),
    Pathophys.G("Intrinsic: other causes", [
      ["Acute interstitial nephritis", "drug allergy: antibiotics, NSAIDs, PPIs, allopurinol, phenytoin"],
      ["Glomerulonephritis"],
      ["Vasculitis", "fever, arthralgias, lung lesions"],
      ["Cholesterol emboli", "after aortic catheterization, livedo reticularis"],
      ["Thrombotic thrombocytopenic purpura", "TTP"],
      ["Hemolytic uremic syndrome", "HUS"],
      ["Kidney transplant rejection"]
    ]),
    Pathophys.G("Dangerous complications of AKI", [
      ["Hyperkalemia"],
      ["Metabolic acidosis"],
      ["Hyperphosphatemia"],
      ["Volume overload and pulmonary edema"],
      ["Uremic pericarditis"],
      ["Uremic encephalopathy", "confusion, seizures, coma"],
      ["Uremic bleeding", "coagulopathy, GI bleeding"],
      ["AKI needing urgent dialysis", "AEIOU indications"],
      ["Recovery-phase diuresis after ATN", "salt and water loss"]
    ])
  ]
});
