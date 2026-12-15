/* Pathophysiology list: Kidney Stones (Raaf). Names only for now; see data/pathophys.js. */
Pathophys.lecture("kidney-stones", {
  by: "Raaf",
  deck: "Kidney Stones deck (stone types, mimics, the urolithiasis differential, poor-outcome risks, pregnancy)",
  groups: [
    Pathophys.G("Stones", [
      ["Nephrolithiasis", "urolithiasis"],
      ["Renal colic", "ureteral stone"],
      ["Obstructing stone with hydronephrosis"],
      ["Obstructing stone with infection", "urologic emergency"],
      ["Staghorn calculus", "large branching struvite stone"],
      ["Recurrent kidney stones"],
      ["Kidney stones in pregnancy"]
    ]),
    Pathophys.G("Stone types and their causes", [
      ["Calcium oxalate stones"],
      ["Calcium phosphate stones"],
      ["Struvite stones", "infection stones: Proteus, Providencia, Klebsiella, Staph"],
      ["Uric acid stones", "radiolucent"],
      ["Cystine stones"],
      ["Cystinuria", "autosomal recessive"],
      ["Gout"],
      ["Primary hyperparathyroidism"],
      ["Immobilization hypercalciuria"],
      ["Absorptive hypercalciuria"],
      ["Renal hypercalciuria"],
      ["Hyperoxaluria from a low-calcium diet", "no calcium to bind oxalate in the gut"],
      ["Randall's plaque"],
      ["Obesity and diabetes", "uric acid stones"]
    ]),
    Pathophys.G("Mimics to rule out", [
      ["Ruptured abdominal aortic aneurysm", "most common misdiagnosed as a stone"],
      ["Renal artery infarction", "renal artery thrombosis"],
      ["Aortic dissection"],
      ["Renal artery embolism"],
      ["Pyelonephritis"],
      ["Renal cell carcinoma"],
      ["Renal hemorrhage"],
      ["Ureteral blood clot"],
      ["Ureteral stricture"],
      ["Ureteral tumor"],
      ["Bladder tumor"],
      ["Cystitis"],
      ["Biliary colic"],
      ["Pancreatitis"],
      ["Appendicitis"],
      ["Inguinal hernia"],
      ["Diverticulitis"],
      ["GI cancer"],
      ["Bowel obstruction"],
      ["Ectopic pregnancy"],
      ["Ovarian torsion"],
      ["Endometriosis"],
      ["Testicular torsion"],
      ["Epididymitis"]
    ]),
    Pathophys.G("Higher risk of a bad outcome", [
      ["Solitary kidney"],
      ["Horseshoe kidney"],
      ["Transplanted kidney"],
      ["Bilateral obstruction"],
      ["Renal insufficiency"],
      ["Urinary tract infection with a stone"],
      ["Diabetes and hypertension"]
    ])
  ]
});
