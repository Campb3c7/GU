/* Pathophysiology list: Electrolytes K, Mg, Cl, Phos (Wireman). Core diseases only (114 across the course); see data/pathophys.js. */
Pathophys.lecture("electrolytes", {
  by: "Wireman",
  deck: "Select Electrolyte Disorders deck (potassium, magnesium, chloride, phosphate)",
  groups: [
    Pathophys.G("Potassium", [
      ["Hypokalemia"],
      ["Hyperkalemia"]
    ]),
    Pathophys.G("Magnesium", [
      ["Hypomagnesemia"],
      ["Hypermagnesemia"]
    ]),
    Pathophys.G("Chloride", [
      ["Hypochloremia"],
      ["Hyperchloremia"]
    ]),
    Pathophys.G("Phosphate", [
      ["Hypophosphatemia","incl. refeeding syndrome"],
      ["Hyperphosphatemia"]
    ])
  ]
});
