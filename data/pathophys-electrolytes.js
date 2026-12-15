/* Pathophysiology list: Electrolytes K, Mg, Cl, Phos (Wireman). Names only for now; see data/pathophys.js. */
Pathophys.lecture("electrolytes", {
  by: "Wireman",
  deck: "Select Electrolyte Disorders deck (potassium, magnesium, chloride, phosphate)",
  groups: [
    Pathophys.G("Potassium", [
      ["Hypokalemia"],
      ["Hyperkalemia"],
      ["Pseudohyperkalemia", "most common cause of a high K: tourniquet, fist clenching, hemolysis, high platelets or WBCs"],
      ["Hypokalemic periodic paralysis"],
      ["Hyperkalemic periodic paralysis"],
      ["Hypokalemia-induced arrhythmias, paralysis and rhabdomyolysis"]
    ]),
    Pathophys.G("Causes of hypokalemia", [
      ["Intracellular potassium shift", "insulin, beta agonists, catecholamines, alkalosis"],
      ["Infectious diarrhea and GI losses"],
      ["Vomiting and NG suction"],
      ["Diuretic-induced hypokalemia"],
      ["Hypothermia"],
      ["Cushing syndrome"],
      ["Conn syndrome", "aldosterone-producing tumor"],
      ["Gitelman syndrome"],
      ["Bartter syndrome"],
      ["Liddle syndrome"]
    ]),
    Pathophys.G("Causes of hyperkalemia", [
      ["Kidney failure", "most common cause of true hyperkalemia"],
      ["Metabolic acidosis", "K shifts out of cells"],
      ["Insulin deficiency and hyperglycemia"],
      ["Digitalis toxicity"],
      ["Tissue breakdown", "rhabdomyolysis, crush injury"],
      ["Tumor lysis syndrome"],
      ["Hemolysis"],
      ["Transfusion of aged blood"],
      ["Hypoaldosteronism"],
      ["Primary adrenal insufficiency"],
      ["Drug-induced hyperkalemia", "K-sparing diuretics, NSAIDs, trimethoprim, ACEi/ARB, heparin, beta blockers"],
      ["Selective kidney defects", "lupus, sickle cell disease"],
      ["End-stage hypothermia"]
    ]),
    Pathophys.G("Magnesium", [
      ["Hypomagnesemia", "also makes hypokalemia refractory"],
      ["Hypermagnesemia", "mostly kidney failure or too much Mg"],
      ["Chronic alcoholism"],
      ["Malabsorption", "Crohn's, celiac, bowel resection"],
      ["Diabetes mellitus", "urinary Mg loss"],
      ["Magnesium loss in the elderly"],
      ["Drug-induced hypomagnesemia", "PPIs, diuretics, aminoglycosides, amphotericin B, cisplatin, cyclosporine"],
      ["Hypocalcemia from magnesium disorders", "PTH resistance or suppression"],
      ["Magnesium laxative or antacid overdose in kidney failure"]
    ]),
    Pathophys.G("Chloride", [
      ["Hypochloremia", "usually with hyponatremia or metabolic alkalosis"],
      ["Hyperchloremia", "usually with hypernatremia"],
      ["Burns"],
      ["Interstitial nephritis"],
      ["Adrenal insufficiency"],
      ["Congestive heart failure"],
      ["Cirrhosis"],
      ["Nephrotic syndrome"],
      ["Hypothyroidism"],
      ["SIADH"],
      ["Compensated respiratory acidosis"],
      ["Metabolic alkalosis"],
      ["Cystic fibrosis"],
      ["Bartter's syndrome", "pop quiz"],
      ["Vitamin D deficiency", "pop quiz"]
    ]),
    Pathophys.G("Phosphate", [
      ["Hypophosphatemia"],
      ["Hyperphosphatemia"],
      ["Pseudohyperphosphatemia", "high globulins (myeloma), lipids, bilirubin"],
      ["Refeeding syndrome", "malnutrition, alcoholism, anorexia nervosa"],
      ["Hungry bone syndrome"],
      ["Acute respiratory alkalosis"],
      ["Diabetic ketoacidosis treatment", "phosphate drops"],
      ["Chronic diarrhea and malabsorption"],
      ["Hyperparathyroidism", "urinary phosphate wasting"],
      ["Fanconi syndrome", "most often multiple myeloma"],
      ["Hypophosphatemia during dialysis"],
      ["Hemolytic anemia", "from severe hypophosphatemia"],
      ["Osteomalacia", "chronic hypophosphatemia"],
      ["Hypoparathyroidism"],
      ["Vitamin D toxicity"],
      ["Phosphate laxative or enema overload"],
      ["Rhabdomyolysis and tumor lysis", "release phosphate"],
      ["Chronic hyperphosphatemia in CKD"],
      ["Hypocalcemia from hyperphosphatemia"]
    ])
  ]
});
