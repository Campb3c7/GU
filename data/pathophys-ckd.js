/* Pathophysiology list: Chronic Kidney Disease (Gulczinski, AKI & CKD Parts III-IV). Core diseases only (114 across the course); see data/pathophys.js. */
Pathophys.lecture("ckd", {
  by: "Gulczinski",
  deck: "AKI & CKD Part III (CKD, dialysis, access, transplant) and Part IV (complications of uremia)",
  groups: [
    Pathophys.G("CKD and its causes", [
      ["Chronic kidney disease","stages through ESRD"],
      ["Diabetic kidney disease"],
      ["Hypertensive nephrosclerosis"]
    ]),
    Pathophys.G("What CKD does to the body", [
      ["Uremia","heart, brain, nerves, gut, skin, bleeding"],
      ["Anemia of CKD"],
      ["CKD bone and mineral disease","secondary hyperparathyroidism, renal osteodystrophy"],
      ["Nephrogenic systemic fibrosis"]
    ]),
    Pathophys.G("Transplant", [
      ["Kidney transplant rejection"]
    ])
  ]
});
