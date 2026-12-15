/* Pathophysiology list: Glomerular Disorders (Perry). Names only for now; see data/pathophys.js. */
Pathophys.lecture("glomerular-disorders", {
  by: "Perry",
  deck: "Glomerular Disease, Renal Tubular Disorders and PCKD deck",
  groups: [
    Pathophys.G("Big picture", [
      ["Glomerular disease"],
      ["Tubulointerstitial disease"],
      ["Cystic kidney disease"],
      ["Microalbuminuria and macroalbuminuria"],
      ["Nephritic syndrome"],
      ["Nephrotic syndrome"],
      ["Nephrotic-range proteinuria without nephrotic syndrome"],
      ["Glomerulonephritis"],
      ["Rapidly progressive glomerulonephritis", "crescents"]
    ]),
    Pathophys.G("Nephritic (glomerulonephritis) causes", [
      ["Post-streptococcal glomerulonephritis", "post-infectious; impetigo, pharyngitis, cellulitis"],
      ["IgA nephropathy", "Berger's disease"],
      ["IgA vasculitis", "Henoch-Schönlein purpura"],
      ["Anti-GBM glomerulonephritis"],
      ["Goodpasture's syndrome", "anti-GBM with lung hemorrhage"],
      ["ANCA (pauci-immune) glomerulonephritis", "most common RPGN"],
      ["Granulomatosis with polyangiitis", "Wegener's"],
      ["Eosinophilic granulomatosis with polyangiitis", "Churg-Strauss"],
      ["Cryoglobulinemia"],
      ["HIV, HBV and HCV associated glomerulonephritis"],
      ["Lupus nephritis", "SLE"],
      ["Hypersensitivity vasculitis", "PTU, hydralazine, allopurinol, minocycline"],
      ["Glomerulonephritis after Guillain-Barré, DTP vaccine or serum sickness", "uncommon causes"],
      ["S. aureus bacteremia, endocarditis or shunt infection", "other post-infectious triggers"]
    ]),
    Pathophys.G("Nephrotic causes", [
      ["Minimal change disease", "nil disease; Hodgkin lymphoma, NSAIDs"],
      ["Focal segmental glomerulosclerosis", "primary and secondary (DM, HIV, VUR, obesity)"],
      ["Membranous nephropathy", "PLA2R; cancer, HBV, syphilis, SLE, drugs"],
      ["Diabetic nephropathy"],
      ["Amyloidosis", "AL with myeloma, AA with chronic inflammation, ATTR"],
      ["HIV-associated nephropathy", "HIVAN"],
      ["Hepatitis C kidney disease"]
    ]),
    Pathophys.G("Complications of nephrotic syndrome", [
      ["Edema and anasarca"],
      ["Ascites and pleural effusion"],
      ["Hyperlipidemia of nephrotic syndrome", "accelerated CAD, oval fat bodies"],
      ["Infection risk in nephrotic syndrome", "lost immunoglobulins, pneumococcus"],
      ["Hypercoagulability in nephrotic syndrome", "DVT and arterial clots"],
      ["Renal vein thrombosis"]
    ]),
    Pathophys.G("Tubulointerstitial disease", [
      ["Acute interstitial nephritis", "drugs 70-75%"],
      ["NSAID-induced interstitial nephritis", "weeks to months, no allergic triad"],
      ["DRESS syndrome", "drug reaction with eosinophilia, the systemic look-alike"],
      ["Infection-related interstitial nephritis", "CMV, hantavirus, histoplasmosis, Leishmania, Toxoplasma"],
      ["Sarcoidosis"],
      ["Acute renal transplant rejection"],
      ["Chronic tubulointerstitial disease"],
      ["Obstructive uropathy", "prostate, stones, pelvic cancers"],
      ["Retroperitoneal fibrosis"],
      ["Vesicoureteral reflux"],
      ["Analgesic nephropathy"],
      ["Papillary necrosis"],
      ["Heavy metal nephropathy", "lead, cadmium, mercury, bismuth"],
      ["Lithium, cyclosporine and tacrolimus nephropathy"],
      ["Sjögren syndrome"],
      ["Multiple myeloma kidney"],
      ["Cholesterol microemboli", "atherosclerotic kidney disease"],
      ["Hypercalcemia, potassium depletion and hyperoxaluria", "metabolic causes"],
      ["Alport syndrome"],
      ["Medullary cystic disease"],
      ["Balkan endemic nephropathy"],
      ["Aristolochic acid (Chinese herb) nephropathy"],
      ["Renal tubular acidosis from tubular damage", "with hyperkalemia and salt wasting"]
    ]),
    Pathophys.G("Cystic kidney disease", [
      ["Simple renal cyst"],
      ["Acquired cystic disease in dialysis patients", "can harbor cancer"],
      ["Autosomal dominant polycystic kidney disease"],
      ["Cyst infection and bleeding in ADPKD"],
      ["Kidney stones in ADPKD"],
      ["Hypertension in ADPKD"],
      ["Cerebral (berry) aneurysm"],
      ["Liver, spleen and pancreatic cysts"],
      ["Mitral valve prolapse, aortic aneurysm and aortic valve disease"]
    ])
  ]
});
Pathophys.same("multiple-myeloma-kidney", "multiple-myeloma-light-chain-nephropathy");
