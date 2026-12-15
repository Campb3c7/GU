/* Pathophysiology list: Chronic Kidney Disease (Gulczinski, AKI & CKD Parts III-IV). Names only for now; see data/pathophys.js. */
Pathophys.lecture("ckd", {
  by: "Gulczinski",
  deck: "AKI & CKD Part III (CKD, dialysis, access, transplant) and Part IV (complications of uremia)",
  groups: [
    Pathophys.G("CKD itself", [
      ["Chronic kidney disease", "G and A staging"],
      ["End-stage renal disease"],
      ["Albuminuria"],
      ["Hyperfiltration and glomerular sclerosis", "why CKD keeps progressing"],
      ["Acute-on-chronic worsening of CKD", "low perfusion, obstruction, infection, nephrotoxins"]
    ]),
    Pathophys.G("Causes of CKD", [
      ["Diabetic kidney disease", "#1 cause in adults"],
      ["Hypertensive kidney disease", "#2 cause in adults"],
      ["Glomerular disease", "a top cause in children"],
      ["Autosomal dominant polycystic kidney disease", "a top cause in children"],
      ["Tubulointerstitial disease"],
      ["Renovascular disease", "emboli, renal artery stenosis, vasculitis"],
      ["Infection-related kidney disease", "chronic viral hepatitis, HIV, syphilis"],
      ["Drug-related kidney disease", "heroin, contrast, anti-rejection drugs"],
      ["Urinary tract obstruction", "prostate, tumor, neurogenic bladder"],
      ["Systemic lupus erythematosus", "drives albuminuria"],
      ["Amyloidosis", "drives albuminuria"]
    ]),
    Pathophys.G("Fluid and electrolytes", [
      ["Fluid overload and edema"],
      ["Hyperkalemia"],
      ["Hyponatremia", "dilutional"],
      ["Metabolic acidosis"],
      ["Venous stasis ulcers", "edema with heavy albuminuria"]
    ]),
    Pathophys.G("Uremia: heart and vessels", [
      ["Uremic syndrome"],
      ["Hypertension in CKD"],
      ["Accelerated coronary artery disease"],
      ["Heart failure in CKD", "LVH, anemia, AV shunt"],
      ["Valve and pericardial calcification"],
      ["Uremic pericarditis", "friction rub"],
      ["Pericardial effusion"]
    ]),
    Pathophys.G("Uremia: brain, nerves, gut, skin", [
      ["Uremic encephalopathy", "cognitive decline, asterixis, clonus"],
      ["Restless legs syndrome"],
      ["Uremic peripheral neuropathy", "stocking-glove, foot drop"],
      ["Autonomic neuropathy"],
      ["Uremic gastritis and peptic ulcer disease"],
      ["GI bleeding"],
      ["Uremic pruritus"],
      ["Yellow skin and nail changes of uremia"],
      ["Nephrogenic systemic fibrosis", "gadolinium"]
    ]),
    Pathophys.G("Uremia: blood, hormones, immunity", [
      ["Anemia of CKD", "low EPO, high hepcidin, short RBC life"],
      ["Iron deficiency in CKD"],
      ["Uremic platelet dysfunction", "bleeding diathesis"],
      ["Sexual dysfunction in CKD", "low testosterone, anovulation"],
      ["Immune dysfunction in uremia"],
      ["Brittle diabetes and hypoglycemia in CKD"],
      ["Hypertriglyceridemia"],
      ["Hypothyroidism in CKD"]
    ]),
    Pathophys.G("Bone and mineral", [
      ["Secondary hyperparathyroidism"],
      ["Hyperphosphatemia"],
      ["Renal osteodystrophy", "including adynamic bone disease"],
      ["Metastatic vascular calcification"],
      ["Tertiary hyperparathyroidism"],
      ["Hungry bone syndrome", "after parathyroidectomy"]
    ]),
    Pathophys.G("Dialysis and transplant complications", [
      ["Dialysis catheter infection and bacteremia"],
      ["AV graft thrombosis"],
      ["Vascular steal syndrome"],
      ["Dialysis access aneurysm"],
      ["AV fistula failure to mature", "primary failure"],
      ["Hypotension and cramps during hemodialysis"],
      ["Peritoneal dialysis peritonitis"],
      ["Fungal peritonitis"],
      ["Peritoneal dialysis hernia"],
      ["Loss of peritoneal ultrafiltration"],
      ["Kidney transplant rejection"],
      ["Cancer after transplant", "immunosuppression"]
    ])
  ]
});
