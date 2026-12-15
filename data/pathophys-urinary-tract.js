/* Pathophysiology list: GU Infections / Urinary Tract (Raaf). Names only for now; see data/pathophys.js. */
Pathophys.lecture("urinary-tract", {
  by: "Raaf",
  deck: "UTI & Pyelonephritis deck (incl. special populations, the dysuria differential and the hematuria section)",
  groups: [
    Pathophys.G("The UTI spectrum", [
      ["Asymptomatic bacteriuria"],
      ["Uncomplicated cystitis", "uncomplicated UTI"],
      ["Complicated urinary tract infection"],
      ["Pyelonephritis"],
      ["Urosepsis"],
      ["Urethritis", "STI"],
      ["Escherichia coli urinary infection", "most common pathogen"],
      ["Nitrite-negative organisms", "Acinetobacter, Enterococcus, Pseudomonas, Staphylococcus"],
      ["Multidrug-resistant urinary infection"],
      ["Recurrent urinary tract infection"]
    ]),
    Pathophys.G("Complications of pyelonephritis", [
      ["Acute bacterial nephritis"],
      ["Renal abscess"],
      ["Emphysematous pyelonephritis"],
      ["Severe urosepsis", "hypotension, organ dysfunction, lactic acidosis"]
    ]),
    Pathophys.G("Special populations", [
      ["Catheter-associated urinary tract infection"],
      ["Asymptomatic bacteriuria in pregnancy"],
      ["Cystitis in pregnancy"],
      ["Pyelonephritis in pregnancy"],
      ["UTI in older adults"],
      ["UTI in young children"],
      ["Atrophic vaginitis", "recurrent UTI in menopause"]
    ]),
    Pathophys.G("Not a UTI: dysuria look-alikes", [
      ["Vaginitis"],
      ["Cervicitis"],
      ["Pelvic inflammatory disease"],
      ["Chlamydia and gonorrhea"],
      ["Interstitial cystitis", "painful bladder syndrome"],
      ["Prostatitis"],
      ["Benign prostatic hyperplasia"],
      ["Bladder stones"],
      ["Bladder foreign body"],
      ["Pelvic floor pain"],
      ["Pelvic congestion syndrome"],
      ["Drug-induced dysuria"]
    ]),
    Pathophys.G("Hematuria", [
      ["Hematuria", "gross and microscopic"],
      ["Bladder cancer", "urothelial; smoking, dyes, pelvic radiation"],
      ["Kidney cancer"],
      ["Prostate cancer"],
      ["Kidney stones"],
      ["Glomerulonephritis"],
      ["Urinary tract trauma", "blunt injury, bladder contusion"],
      ["Anticoagulant-related hematuria"],
      ["Exercise-induced hematuria"],
      ["Transient hematuria", "menstruation, sex, instrumentation"],
      ["Benign idiopathic hematuria"],
      ["Pseudohematuria", "beets, rhubarb, food dyes"]
    ]),
    Pathophys.G("Worse-outcome conditions", [
      ["Sickle cell anemia"],
      ["Diabetes mellitus"],
      ["Immunocompromise", "chemotherapy, HIV/AIDS"],
      ["Urinary obstruction and stones"],
      ["Chronic kidney disease"]
    ])
  ]
});
Pathophys.same("kidney-cancer", "renal-cell-carcinoma");
