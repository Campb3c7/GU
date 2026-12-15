/* Pathophysiology list: Sodium Disorders (Gulczinski). Core diseases only (114 across the course); see data/pathophys.js. */
Pathophys.lecture("sodium-disorders", {
  by: "Gulczinski",
  deck: "Disorders of Sodium Balance and Volume deck",
  groups: [
    Pathophys.G("Volume", [
      ["Hypovolemia"],
      ["Hypervolemia"]
    ]),
    Pathophys.G("Low sodium", [
      ["Hyponatremia","hypertonic, isotonic, hypotonic by volume"],
      ["SIADH"],
      ["Cerebral salt wasting"],
      ["Osmotic demyelination syndrome"]
    ]),
    Pathophys.G("High sodium", [
      ["Hypernatremia"],
      ["Diabetes insipidus","central vs nephrogenic"]
    ])
  ]
});
