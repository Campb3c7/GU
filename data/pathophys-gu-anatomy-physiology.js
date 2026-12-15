/* Pathophysiology list: GU Anatomy & Physiology (Palmer). Names only for now; see data/pathophys.js. */
Pathophys.lecture("gu-anatomy-physiology", {
  by: "Palmer",
  deck: "GU A&P deck: the renal disorders LO (nephritic, nephrotic, pyelonephritis, stones) plus the slide 'Major categories of renal diseases' and the anatomy pearls",
  groups: [
    Pathophys.G("Major categories of renal disease (slide list)", [
      ["Glomerular disease", "disorders of glomerular function"],
      ["Tubulointerstitial disease"],
      ["Cystic kidney disease"],
      ["Obstructive urinary disorders"],
      ["Malignant renal neoplasms"],
      ["Acute kidney injury", "the deck says acute renal injury"],
      ["Chronic kidney disease"],
      ["Lower urinary tract and bladder disorders"]
    ]),
    Pathophys.G("Glomerular injury", [
      ["Nephritic syndrome"],
      ["Nephrotic syndrome"],
      ["Immunologic glomerular injury", "anti-GBM antibodies or circulating immune complexes"],
      ["Diabetic glomerular injury", "non-immunologic, metabolic"],
      ["Hypertensive glomerular injury", "non-immunologic, hemodynamic"],
      ["Toxic glomerular injury", "drugs and chemicals"],
      ["Alport syndrome", "hereditary"]
    ]),
    Pathophys.G("Kidney infection", [
      ["Pyelonephritis", "acute and chronic"],
      ["Ascending pyelonephritis", "from the lower tract"],
      ["Hematogenous pyelonephritis", "septicemia or endocarditis"],
      ["Urinary tract infection"],
      ["Septicemia"],
      ["Infective endocarditis", "seeds the kidney"]
    ]),
    Pathophys.G("Kidney stones", [
      ["Nephrolithiasis", "kidney stones"],
      ["Calcium oxalate stones"],
      ["Calcium phosphate stones"],
      ["Uric acid stones"],
      ["Struvite stones"],
      ["Cystine stones"]
    ]),
    Pathophys.G("Bladder, nerves and outflow", [
      ["Vesicoureteral reflux", "incompetent vesicoureteral orifice"],
      ["Flaccid bladder after spinal cord injury"],
      ["Neurogenic bladder from diabetes"],
      ["Urinary tract obstruction", "downstream obstruction behind ascending infection"]
    ]),
    Pathophys.G("Anatomy pearls", [
      ["Shock and the kidney", "afferent constriction drops renal blood flow and GFR"],
      ["Inguinal hernia", "weak area of the abdominal wall"],
      ["Patent processus vaginalis", "fails to close before birth"],
      ["Benign prostatic hyperplasia", "transition zone"],
      ["Prostate cancer", "peripheral zone"],
      ["Kidney failure", "peritoneum used for dialysis"]
    ])
  ]
});
