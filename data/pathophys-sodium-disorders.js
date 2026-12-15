/* Pathophysiology list: Sodium Disorders (Gulczinski). Names only for now; see data/pathophys.js. */
Pathophys.lecture("sodium-disorders", {
  by: "Gulczinski",
  deck: "Disorders of Sodium Balance and Volume deck",
  groups: [
    Pathophys.G("Volume", [
      ["Hypovolemia"],
      ["Hypovolemia in children"],
      ["Hypervolemia"],
      ["Cardiorenal syndrome"],
      ["Hepatorenal syndrome"]
    ]),
    Pathophys.G("Causes of hypovolemia", [
      ["Osmotic diuresis", "uncontrolled diabetes, nephrotic syndrome"],
      ["Diuretic overuse"],
      ["Tubulointerstitial kidney disease", "ATN, reflux, obstruction, analgesics"],
      ["Adrenal insufficiency"],
      ["Insensible losses", "fever, sweating, rapid breathing, heat"],
      ["Vomiting, diarrhea and ileostomy losses"],
      ["Poor fluid intake", "nausea, stomatitis, can't sense thirst or reach fluids"],
      ["Third spacing", "ascites, pleural and pericardial effusions"],
      ["Capillary leak", "burns, sepsis, ischemia, acute pancreatitis"],
      ["Bowel obstruction"]
    ]),
    Pathophys.G("Hyponatremia", [
      ["Hyponatremia"],
      ["Acute hyponatremia and cerebral edema", "herniation risk"],
      ["Chronic hyponatremia", "brain adaptation"],
      ["Severe symptomatic hyponatremia"],
      ["Hypertonic hyponatremia", "glucose, mannitol"],
      ["Isotonic hyponatremia", "irrigation fluid in TURP, hysteroscopy, laparoscopy"],
      ["Hypovolemic hypotonic hyponatremia"],
      ["Hypervolemic hypotonic hyponatremia", "HFrEF, cirrhosis, kidney disease, nephrotic syndrome"],
      ["Euvolemic hypotonic hyponatremia"]
    ]),
    Pathophys.G("Euvolemic hyponatremia causes", [
      ["Hyponatremia from hypotonic IV fluids", "post-op, with pain"],
      ["SIADH"],
      ["Reset osmostat"],
      ["Drug-induced SIADH", "AEDs, antidepressants, antipsychotics, chemotherapy"],
      ["Paraneoplastic SIADH", "lung, pancreas, prostate, kidney cancers"],
      ["SIADH after major surgery or cardiac cath"],
      ["SIADH after transsphenoidal pituitary surgery", "worst on post-op day 6-7"],
      ["SIADH from lung disease", "pneumonia"],
      ["Severe hypothyroidism"],
      ["Psychogenic polydipsia"],
      ["Beer potomania"],
      ["Tea and toast diet"],
      ["Exercise-associated hyponatremia", "marathon runners"],
      ["HIV-associated hyponatremia"],
      ["Ecstasy (MDMA) hyponatremia"],
      ["Exogenous desmopressin (DDAVP)"]
    ]),
    Pathophys.G("Salt wasting and over-correction", [
      ["Cerebral salt wasting", "renal salt wasting, after subarachnoid hemorrhage"],
      ["Osmotic demyelination syndrome", "central pontine myelinolysis"]
    ]),
    Pathophys.G("Hypernatremia", [
      ["Hypernatremia"],
      ["Central diabetes insipidus"],
      ["Nephrogenic diabetes insipidus", "also a cause of hypovolemia"],
      ["Hyperglycemic hyperosmolar state", "osmotic diuresis"],
      ["Hypernatremia from high insensible losses", "fever, tachypnea, sweating"],
      ["Hypernatremia from no free water", "the deck's tube-feeding case"],
      ["Cerebral edema from correcting hypernatremia too fast"]
    ])
  ]
});
