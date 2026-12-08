/*
  GU brand <-> generic names, drilled in the Medications tool's "Brand ⇄ Generic" tab
  (brand-drill.js) and shown as a "Brand names" box on each medication. Accurate US brand
  names only; drugs with no common brand (morphine, IV potassium, magnesium sulfate,
  calcium gluconate, cefepime, prednisone, cisplatin...) are left out.
  B(id, generic, [brands], class, [medication ids], note?)
  Ids "br-*" are progress keys: never rename, only append.
*/
(function () {
  "use strict";
  function B(id, generic, brands, cls, meds, note) {
    return { id: id, generic: generic, brands: brands, cls: cls, meds: meds, note: note || "" };
  }
  window.GU_BRANDS = {
    progressKey: "gu:brands:gu-nephrology:progress",
    scope: "Every GU drug with a common US brand",
    items: [
      // Testosterone and hCG
      B("br-testo-gel", "testosterone gel", ["AndroGel", "Testim", "Fortesta"], "Testosterone", ["med-testo-gel"], "Gels: boxed warning for skin transfer to women and children."),
      B("br-testo-solution", "testosterone topical solution (armpit)", ["Axiron"], "Testosterone", ["med-testo-gel"]),
      B("br-testo-patch", "testosterone patch", ["Androderm"], "Testosterone", ["med-testo-patch"]),
      B("br-testo-cyp", "testosterone cypionate", ["Depo-Testosterone"], "Testosterone", ["med-testo-im"]),
      B("br-testo-und", "testosterone undecanoate injection", ["Aveed"], "Testosterone", ["med-testo-im"], "Aveed carries a boxed warning for oil embolism and anaphylaxis."),
      B("br-testo-nasal", "testosterone nasal gel", ["Natesto"], "Testosterone", ["med-testo-other"]),
      B("br-testo-pellet", "testosterone pellets", ["Testopel"], "Testosterone", ["med-testo-other"]),
      B("br-testo-buccal", "testosterone buccal system", ["Striant"], "Testosterone", ["med-testo-other"]),
      B("br-hcg", "human chorionic gonadotropin (hCG)", ["Novarel", "Pregnyl"], "Testosterone", ["med-hcg"], "hCG keeps sperm production going: the choice when he wants children."),
      // Sexual dysfunction
      B("br-sildenafil", "sildenafil", ["Viagra"], "Sexual dysfunction", ["med-pde5"]),
      B("br-vardenafil", "vardenafil", ["Levitra", "Staxyn"], "Sexual dysfunction", ["med-pde5"], "Staxyn is the dissolving tablet."),
      B("br-tadalafil", "tadalafil", ["Cialis"], "Sexual dysfunction", ["med-pde5"], "Longest acting PDE-5 inhibitor; daily dosing also treats BPH (standard teaching)."),
      B("br-avanafil", "avanafil", ["Stendra"], "Sexual dysfunction", ["med-pde5"]),
      B("br-alprostadil", "alprostadil", ["Caverject", "Edex", "MUSE"], "Sexual dysfunction", ["med-alprostadil"], "Caverject and Edex are injected into the penis; MUSE is a urethral pellet."),
      B("br-paroxetine", "paroxetine", ["Paxil"], "Sexual dysfunction", ["med-pe-drugs"], "First SSRI for premature ejaculation."),
      // UTI antibiotics
      B("br-nitrofurantoin", "nitrofurantoin", ["Macrobid", "Macrodantin"], "UTI antibiotics", ["med-nitrofurantoin"], "Bladder only; avoid at CrCl under 60."),
      B("br-tmp-smx", "trimethoprim-sulfamethoxazole", ["Bactrim DS", "Septra"], "UTI antibiotics", ["med-tmp-smx"], "Raises potassium."),
      B("br-fosfomycin", "fosfomycin", ["Monurol"], "UTI antibiotics", ["med-fosfomycin"]),
      B("br-amox-clav", "amoxicillin-clavulanate", ["Augmentin"], "UTI antibiotics", ["med-beta-lactam"]),
      B("br-cephalexin", "cephalexin", ["Keflex"], "UTI antibiotics", ["med-beta-lactam"]),
      B("br-cefadroxil", "cefadroxil", ["Duricef"], "UTI antibiotics", ["med-beta-lactam"]),
      B("br-amoxicillin", "amoxicillin", ["Amoxil"], "UTI antibiotics", ["med-beta-lactam"]),
      B("br-ciprofloxacin", "ciprofloxacin", ["Cipro"], "UTI antibiotics", ["med-fq"]),
      B("br-levofloxacin", "levofloxacin", ["Levaquin"], "UTI antibiotics", ["med-fq"]),
      B("br-ceftriaxone", "ceftriaxone", ["Rocephin"], "UTI antibiotics", ["med-iv-gram-neg"]),
      B("br-pip-tazo", "piperacillin-tazobactam", ["Zosyn"], "UTI antibiotics", ["med-iv-gram-neg"]),
      B("br-mupirocin", "mupirocin", ["Bactroban"], "UTI antibiotics", ["med-mupirocin"], "Daily at the PD catheter exit site."),
      // Urinary and prostate
      B("br-phenazopyridine", "phenazopyridine", ["Pyridium", "AZO"], "Urinary and prostate", ["med-phenazopyridine"], "Turns urine orange; 2 days only."),
      B("br-methenamine", "methenamine hippurate", ["Hiprex"], "Urinary and prostate", ["med-methenamine"]),
      B("br-estradiol-cream", "estradiol vaginal cream", ["Estrace"], "Urinary and prostate", ["med-vaginal-estrogen"], "Vaginal estrogen prevents recurrent UTI after menopause."),
      B("br-premarin", "conjugated estrogens vaginal cream", ["Premarin"], "Urinary and prostate", ["med-vaginal-estrogen"]),
      B("br-estradiol-tab", "estradiol vaginal tablet", ["Vagifem"], "Urinary and prostate", ["med-vaginal-estrogen"]),
      B("br-estradiol-ring", "estradiol vaginal ring", ["Estring"], "Urinary and prostate", ["med-vaginal-estrogen"]),
      B("br-tamsulosin", "tamsulosin", ["Flomax"], "Urinary and prostate", ["med-tamsulosin"]),
      B("br-finasteride", "finasteride", ["Proscar", "Propecia"], "Urinary and prostate", ["med-5ari"], "Halves the PSA; Propecia is the hair-loss brand."),
      B("br-dutasteride", "dutasteride", ["Avodart"], "Urinary and prostate", ["med-5ari"]),
      // Diuretics
      B("br-furosemide", "furosemide", ["Lasix"], "Diuretics", ["med-loop"]),
      B("br-torsemide", "torsemide", ["Demadex"], "Diuretics", ["med-loop"]),
      B("br-bumetanide", "bumetanide", ["Bumex"], "Diuretics", ["med-loop"]),
      B("br-hctz", "hydrochlorothiazide", ["Microzide"], "Diuretics", ["med-thiazide"]),
      B("br-chlorthalidone", "chlorthalidone", ["Thalitone"], "Diuretics", ["med-thiazide"]),
      B("br-spironolactone", "spironolactone", ["Aldactone"], "Diuretics", ["med-k-sparing"]),
      B("br-eplerenone", "eplerenone", ["Inspra"], "Diuretics", ["med-k-sparing"]),
      B("br-amiloride", "amiloride", ["Midamor"], "Diuretics", ["med-k-sparing"]),
      B("br-triamterene", "triamterene", ["Dyrenium"], "Diuretics", ["med-k-sparing"]),
      B("br-acetazolamide", "acetazolamide", ["Diamox"], "Diuretics", ["med-acetazolamide"]),
      // Kidney-protective
      B("br-lisinopril", "lisinopril", ["Zestril", "Prinivil"], "Kidney-protective", ["med-raas"]),
      B("br-losartan", "losartan", ["Cozaar"], "Kidney-protective", ["med-raas"]),
      B("br-empagliflozin", "empagliflozin", ["Jardiance"], "Kidney-protective", ["med-sglt2"]),
      B("br-dapagliflozin", "dapagliflozin", ["Farxiga"], "Kidney-protective", ["med-sglt2"]),
      B("br-atorvastatin", "atorvastatin", ["Lipitor"], "Kidney-protective", ["med-statin-nephrotic"]),
      B("br-warfarin", "warfarin", ["Coumadin", "Jantoven"], "Kidney-protective", ["med-statin-nephrotic"]),
      // CKD anemia and bone
      B("br-epoetin", "epoetin alfa", ["Epogen", "Procrit", "Retacrit"], "CKD anemia and bone", ["med-esa"], "Retacrit is the biosimilar."),
      B("br-darbepoetin", "darbepoetin alfa", ["Aranesp"], "CKD anemia and bone", ["med-esa"]),
      B("br-ca-acetate", "calcium acetate", ["PhosLo"], "CKD anemia and bone", ["med-ca-binders"]),
      B("br-ca-carbonate", "calcium carbonate", ["Tums"], "CKD anemia and bone", ["med-ca-binders"]),
      B("br-sevelamer-c", "sevelamer carbonate", ["Renvela"], "CKD anemia and bone", ["med-noncalcium-binders"], "Renvela = carbonate (newer); Renagel = hydrochloride."),
      B("br-sevelamer-h", "sevelamer hydrochloride", ["Renagel"], "CKD anemia and bone", ["med-noncalcium-binders"]),
      B("br-lanthanum", "lanthanum carbonate", ["Fosrenol"], "CKD anemia and bone", ["med-noncalcium-binders"]),
      B("br-sucroferric", "sucroferric oxyhydroxide", ["Velphoro"], "CKD anemia and bone", ["med-noncalcium-binders"]),
      B("br-calcifediol", "calcifediol (extended release)", ["Rayaldee"], "CKD anemia and bone", ["med-vitd"]),
      B("br-calcitriol", "calcitriol", ["Rocaltrol"], "CKD anemia and bone", ["med-vitd"]),
      B("br-doxercalciferol", "doxercalciferol", ["Hectorol"], "CKD anemia and bone", ["med-vitd"]),
      B("br-paricalcitol", "paricalcitol", ["Zemplar"], "CKD anemia and bone", ["med-vitd"]),
      B("br-cinacalcet", "cinacalcet", ["Sensipar"], "CKD anemia and bone", ["med-cinacalcet"]),
      // Electrolytes
      B("br-kcl", "potassium chloride extended release", ["K-Dur", "Klor-Con"], "Electrolytes", ["med-kcl-oral"]),
      B("br-insulin-r", "regular insulin", ["Humulin R", "Novolin R"], "Electrolytes", ["med-k-shift"]),
      B("br-albuterol", "albuterol", ["Ventolin", "Proventil"], "Electrolytes", ["med-k-shift"]),
      B("br-sps", "sodium polystyrene sulfonate", ["Kayexalate"], "Electrolytes", ["med-k-binders", "guide-hyperk"], "Non-selective, large bowel, hours."),
      B("br-szc", "sodium zirconium cyclosilicate", ["Lokelma"], "Electrolytes", ["med-k-binders", "guide-hyperk"], "Selective, within 1 hour."),
      B("br-patiromer", "patiromer", ["Veltassa"], "Electrolytes", ["med-k-binders", "guide-hyperk"]),
      B("br-mg-chloride", "magnesium chloride sustained release", ["Slo-Mag", "Mag-Delay"], "Electrolytes", ["med-mg-oral"]),
      B("br-mg-oxide", "magnesium oxide", ["Mag-Ox"], "Electrolytes", ["med-mg-oral"]),
      B("br-k-phos", "sodium-potassium phosphate tablets", ["K-Phos Neutral", "Phospha 250 Neutral"], "Electrolytes", ["med-phos"]),
      // Stones and pain
      B("br-ketorolac", "ketorolac", ["Toradol"], "Stones and pain", ["med-nsaids"], "Avoid over 65 or in pregnancy."),
      B("br-ibuprofen", "ibuprofen", ["Motrin", "Advil"], "Stones and pain", ["med-nsaids"]),
      B("br-naproxen", "naproxen", ["Aleve", "Naprosyn"], "Stones and pain", ["med-nsaids"]),
      B("br-hydromorphone", "hydromorphone", ["Dilaudid"], "Stones and pain", ["med-opioids"]),
      B("br-oxy-apap", "oxycodone-acetaminophen", ["Percocet"], "Stones and pain", ["med-opioids"]),
      B("br-hydro-apap", "hydrocodone-acetaminophen", ["Vicodin", "Norco"], "Stones and pain", ["med-opioids"]),
      B("br-ondansetron", "ondansetron", ["Zofran"], "Stones and pain", ["med-antiemetics"]),
      B("br-metoclopramide", "metoclopramide", ["Reglan"], "Stones and pain", ["med-antiemetics"], "The only antiemetic studied in renal colic."),
      B("br-k-citrate", "potassium citrate", ["Urocit-K"], "Stones and pain", ["med-k-citrate"]),
      B("br-allopurinol", "allopurinol", ["Zyloprim"], "Stones and pain", ["med-allopurinol"]),
      // Acid-base and toxicology
      B("br-fomepizole", "fomepizole", ["Antizol"], "Antidotes and toxins", ["med-fomepizole"]),
      B("br-hydroxocobalamin", "hydroxocobalamin", ["Cyanokit"], "Antidotes and toxins", ["med-hydroxocobalamin"]),
      B("br-lorazepam", "lorazepam", ["Ativan"], "Antidotes and toxins", ["guide-toxins"], "IV form contains propylene glycol (anion gap acidosis)."),
      B("br-diazepam", "diazepam", ["Valium"], "Antidotes and toxins", ["guide-toxins"]),
      B("br-phenytoin", "phenytoin", ["Dilantin"], "Antidotes and toxins", ["guide-toxins", "guide-nephrotoxins"], "Propylene glycol in the IV form; also causes AIN."),
      B("br-omeprazole", "omeprazole", ["Prilosec"], "Antidotes and toxins", ["guide-nephrotoxins"], "PPIs: AIN and low magnesium with long use."),
      B("br-nac", "N-acetylcysteine", ["Mucomyst"], "Antidotes and toxins", ["guide-nephrotoxins"], "Contrast prevention: inconsistent benefit."),
      // Immunosuppressants and cancer
      B("br-cyclophosphamide", "cyclophosphamide", ["Cytoxan"], "Immunosuppressants and cancer", ["med-cyclophosphamide"]),
      B("br-azathioprine", "azathioprine", ["Imuran"], "Immunosuppressants and cancer", ["med-cyclophosphamide"]),
      B("br-cyclosporine", "cyclosporine", ["Sandimmune", "Neoral", "Gengraf"], "Immunosuppressants and cancer", ["med-transplant-immuno"]),
      B("br-tacrolimus", "tacrolimus", ["Prograf"], "Immunosuppressants and cancer", ["med-transplant-immuno"]),
      B("br-mycophenolate", "mycophenolate mofetil", ["CellCept"], "Immunosuppressants and cancer", ["med-transplant-immuno"]),
      B("br-pembrolizumab", "pembrolizumab", ["Keytruda"], "Immunosuppressants and cancer", ["med-pembrolizumab"], "Adjuvant for 1 year after nephrectomy in high-risk RCC."),
      B("br-axitinib", "axitinib", ["Inlyta"], "Immunosuppressants and cancer", ["med-pembrolizumab"]),
      B("br-leuprolide", "leuprolide", ["Lupron Depot", "Eligard"], "Immunosuppressants and cancer", ["med-adt"], "Androgen deprivation for prostate cancer."),
      // GU Emergencies
      B("br-doxycycline", "doxycycline", ["Vibramycin", "Doryx"], "GU emergency drugs", ["med-doxycycline"], "With ceftriaxone (Rocephin) for STI-type infections in men 35 or younger."),
      B("br-clindamycin", "clindamycin", ["Cleocin"], "GU emergency drugs", ["med-clindamycin", "med-necrotizing"]),
      B("br-meropenem", "meropenem", ["Merrem"], "GU emergency drugs", ["med-necrotizing"], "An IV carbapenem: one Fournier's option."),
      B("br-vancomycin", "vancomycin", ["Vancocin"], "GU emergency drugs", ["med-necrotizing"]),
      B("br-clotrimazole", "clotrimazole cream", ["Lotrimin"], "GU emergency drugs", ["med-topical-antifungal"]),
      B("br-miconazole", "miconazole cream", ["Micatin", "Monistat-Derm"], "GU emergency drugs", ["med-topical-antifungal"]),
      B("br-betamethasone", "betamethasone cream", ["Diprolene"], "GU emergency drugs", ["med-topical-steroid"], "For phimosis."),
      B("br-hydrocortisone", "hydrocortisone 1% cream", ["Cortaid"], "GU emergency drugs", ["med-topical-steroid"], "For contact-dermatitis balanitis."),
      B("br-phenylephrine", "phenylephrine", ["Neo-Synephrine"], "GU emergency drugs", ["med-priapism-alpha"]),
      B("br-epinephrine", "epinephrine", ["Adrenalin"], "GU emergency drugs", ["med-priapism-alpha"]),
      B("br-pseudoephedrine", "pseudoephedrine", ["Sudafed"], "GU emergency drugs", ["med-priapism-alpha"], "Also a cause of urinary retention."),
      // Urology Disorders: bladder drugs and BPH alpha-blockers
      B("br-oxybutynin", "oxybutynin", ["Ditropan", "Ditropan XL", "Oxytrol"], "Bladder drugs", ["med-oxybutynin"], "Oxytrol is the patch: less dry mouth, sold OTC."),
      B("br-tolterodine", "tolterodine", ["Detrol", "Detrol LA"], "Bladder drugs", ["med-oab-antimuscarinics"], "Modestly prolongs QT."),
      B("br-trospium", "trospium", ["Sanctura"], "Bladder drugs", ["med-oab-antimuscarinics"], "Adjusted for kidney function only."),
      B("br-fesoterodine", "fesoterodine", ["Toviaz"], "Bladder drugs", ["med-oab-antimuscarinics"]),
      B("br-darifenacin", "darifenacin", ["Enablex"], "Bladder drugs", ["med-oab-antimuscarinics"]),
      B("br-solifenacin", "solifenacin", ["Vesicare"], "Bladder drugs", ["med-oab-antimuscarinics"], "Modestly prolongs QT."),
      B("br-mirabegron", "mirabegron", ["Myrbetriq"], "Bladder drugs", ["med-mirabegron"], "Beta-3 agonist: watch blood pressure."),
      B("br-onabotulinumtoxina", "onabotulinumtoxinA", ["Botox"], "Bladder drugs", ["med-botox-bladder"], "Injected into the detrusor; must accept self-catheterization."),
      B("br-bethanechol", "bethanechol", ["Urecholine"], "Bladder drugs", ["med-bethanechol"], "Helps a hypotonic bladder squeeze."),
      B("br-duloxetine", "duloxetine", ["Cymbalta"], "Bladder drugs", ["med-duloxetine-sui"], "Off label for stress incontinence with depression."),
      B("br-terazosin", "terazosin", ["Hytrin"], "Urinary and prostate", ["med-alpha-blockers-bph"], "2nd generation: first-dose syncope, start at bedtime."),
      B("br-doxazosin", "doxazosin", ["Cardura"], "Urinary and prostate", ["med-alpha-blockers-bph"], "2nd generation: first-dose syncope, start at bedtime."),
      B("br-alfuzosin", "alfuzosin", ["Uroxatral"], "Urinary and prostate", ["med-alpha-blockers-bph"], "3rd generation, uroselective."),
      B("br-silodosin", "silodosin", ["Rapaflo"], "Urinary and prostate", ["med-alpha-blockers-bph"], "3rd generation, uroselective."),
      B("br-prazosin", "prazosin", ["Minipress"], "Urinary and prostate", ["med-alpha-blockers-bph"], "Short half-life: not recommended for BPH."),
      // Sodium disorders
      B("br-tolvaptan", "tolvaptan", ["Samsca"], "Sodium and fluid", ["med-tolvaptan"], "Oral V2 blocker: start in hospital, max 30 days, not in liver disease."),
      B("br-conivaptan", "conivaptan", ["Vaprisol"], "Sodium and fluid", ["med-conivaptan"], "IV V1A + V2 blocker, max 4 days, mainly heart failure.")
    ]
  };
}());
