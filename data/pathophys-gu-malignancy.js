/* Pathophysiology list: GU Malignancy (Wireman). Core diseases only (114 across the course); see data/pathophys.js. */
Pathophys.lecture("gu-malignancy", {
  by: "Wireman",
  deck: "Malignancy of the GU System deck (kidney, bladder, penis, testis, prostate) plus the Case Studies deck",
  groups: [
    Pathophys.G("Kidney", [
      ["Renal cell carcinoma","clear cell and other subtypes, Stauffer syndrome"],
      ["Von Hippel-Lindau syndrome"],
      ["Wilms tumor"]
    ]),
    Pathophys.G("Bladder and penis", [
      ["Bladder cancer","non-muscle-invasive vs muscle-invasive"],
      ["Penile cancer"]
    ]),
    Pathophys.G("Testis and prostate", [
      ["Testicular cancer","seminoma vs nonseminoma"],
      ["Prostate cancer"]
    ])
  ]
});
