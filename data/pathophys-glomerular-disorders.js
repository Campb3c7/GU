/* Pathophysiology list: Glomerular Disorders (Perry). Core diseases only (114 across the course); see data/pathophys.js. */
Pathophys.lecture("glomerular-disorders", {
  by: "Perry",
  deck: "Glomerular Disease, Renal Tubular Disorders and PCKD deck",
  groups: [
    Pathophys.G("The two syndromes", [
      ["Nephritic syndrome","incl. rapidly progressive GN"],
      ["Nephrotic syndrome","incl. clots, infection and high lipids"]
    ]),
    Pathophys.G("Nephritic diseases", [
      ["Post-streptococcal glomerulonephritis"],
      ["IgA nephropathy"],
      ["IgA vasculitis"],
      ["Anti-GBM disease","Goodpasture"],
      ["ANCA vasculitis glomerulonephritis","GPA, EGPA"]
    ]),
    Pathophys.G("Nephrotic diseases", [
      ["Minimal change disease"],
      ["Membranous nephropathy"],
      ["Focal segmental glomerulosclerosis"]
    ]),
    Pathophys.G("Tubulointerstitial disease", [
      ["Acute interstitial nephritis","incl. NSAID AIN"],
      ["Obstructive uropathy"],
      ["Vesicoureteral reflux"],
      ["Analgesic nephropathy","papillary necrosis"]
    ]),
    Pathophys.G("Cystic disease", [
      ["Autosomal dominant polycystic kidney disease"]
    ])
  ]
});
