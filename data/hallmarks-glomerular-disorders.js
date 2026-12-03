/* Hallmarks: Glomerular Disease, Renal Tubular Disorders and PCKD (Perry). Source: source-material/text/glomerular-disorders.md.
   Only APPEND hallmarks; never rename an id. */
(function () {
  "use strict";
  var C = window.Hallmarks.C;
  window.Hallmarks.lecture("glomerular-disorders", "Glomerular Disorders, Tubular Disease and PCKD", [

    C("hm-nephritic", "Nephritic syndrome", "An inflamed, bleeding glomerulus.",
      "Cola urine + RBC casts + HTN + rising Cr = nephritic.", [
        ["ua", "RBC casts with hematuria (cola urine)", "RBC casts form inside the tubule, so they place the bleeding in the glomerulus."],
        ["cutoff", "Proteinuria 1-3 g/day", "Inflammation leaks some protein, but less than the nephrotic range."],
        ["exam", "Hypertension with periorbital edema and oliguria", "Inflamed glomeruli filter less, so salt and water are retained."]
      ], { x: ["hm-psgn", "hm-anti-gbm"] }),

    C("hm-nephrotic", "Nephrotic syndrome", "A filter that leaks protein but not blood.",
      "> 3 g protein + albumin low + edema + high lipids, bland urine = nephrotic.", [
        ["cutoff", "Proteinuria over 3 g/day", "This is the nephrotic range."],
        ["labs", "Low albumin with high LDL/VLDL", "The liver makes more lipoprotein to hold oncotic pressure, and VLDL clearance falls."],
        ["ua", "Bland urine: protein only, maybe oval fat bodies", "Without inflammation there are no cells or cellular casts."],
        ["danger", "Clots (renal vein thrombosis) and infections", "Antithrombotic proteins and immunoglobulins are lost in the urine."]
      ], { x: ["hm-mcd", "hm-fsgs", "hm-membranous"] }),

    C("hm-psgn", "Post-streptococcal GN", "Immune-complex GN after a strep (or staph) infection.",
      "Skin or throat infection 1-4 weeks ago + cola urine + low C3 = PSGN.", [
        ["timing", "1-4 weeks after impetigo, cellulitis or pharyngitis", "The body needs time to make antibodies that form the complexes."],
        ["labs", "Low C3/CH50 and a high streptozyme (ASO) titer", "Complement is consumed by the complexes; the titer shows a recent strep infection."],
        ["who", "Children 5-12 and adults over 60", "The deck lists these two peaks."],
        ["tx", "Supportive: antibiotics, salt/fluid restriction, diuretics, BP control", "It usually improves on its own within about a week."]
      ], { g: "gn" }),

    C("hm-iga-nephropathy", "IgA nephropathy (Berger's)", "IgA deposits in the mesangium; the most common GN worldwide.",
      "Young man + gross hematuria 1-3 days into a URI + normal C3 = IgA nephropathy.", [
        ["timing", "Gross hematuria 1-3 days after a URI or GI illness", "IgA from mucosal infection deposits quickly, with no antibody-building lag."],
        ["labs", "Normal complement; serum IgA high in only half", "Unlike PSGN, complement is not consumed."],
        ["who", "Teens and young men, Asian or Caucasian", "The deck's epidemiology; associated with cirrhosis, celiac and HIV."],
        ["tx", "Max-dose ACEi/ARB, add an SGLT2i, steroids if protein persists", "Goals are protein under 0.5 g/day and BP under 130/80."],
        ["danger", "Proteinuria over 1 g/day", "This is the worst prognostic sign for progression to CKD."]
      ], { g: "gn", x: ["hm-iga-vasculitis"] }),

    C("hm-iga-vasculitis", "IgA vasculitis (Henoch-Schönlein purpura)", "Systemic small-vessel IgA vasculitis, mostly in children.",
      "Child + palpable purpura on the legs + belly pain + knee pain + hematuria = HSP.", [
        ["exam", "Palpable purpura on the legs and buttocks with normal platelets", "Inflamed small vessels leak blood into the skin; it isn't a clotting problem."],
        ["sx", "Colicky abdominal pain and large-joint arthritis", "The same vasculitis hits gut vessels and joints."],
        ["who", "Children 3-15 (peak 5-7), boys, often after a strep URI", "It is the most common systemic vasculitis in children."],
        ["danger", "Intussusception or GI bleeding", "Gut wall vasculitis can bleed or act as a lead point."]
      ], { g: "gn", x: ["hm-iga-nephropathy"] }),

    C("hm-anti-gbm", "Anti-GBM disease / Goodpasture's", "Autoantibody to collagen found only in the glomerulus and alveoli.",
      "Young male smoker + hemoptysis + RBC casts + linear IgG = Goodpasture's.", [
        ["sx", "Hemoptysis with rapidly rising creatinine", "The antibody attacks both alveolar and glomerular basement membranes."],
        ["test", "Linear deposits along the GBM on immunofluorescence", "The antibody coats the whole membrane evenly."],
        ["who", "Young men who smoke or inhale hydrocarbons", "The larger peak is males in their 20s-30s."],
        ["tx", "Plasmapheresis plus prednisone and cyclophosphamide", "Plasmapheresis removes the antibody and drugs stop new antibody."],
        ["labs", "Normal complement with iron-deficiency anemia", "It is not an immune-complex disease, and the lungs bleed iron away."]
      ], { g: "gn" }),

    C("hm-rpgn", "Rapidly progressive GN", "Any GN that destroys kidney function over weeks.",
      "Crescents in > 50% of glomeruli = RPGN: call nephrology now.", [
        ["test", "Crescents filling Bowman space in over half the glomeruli", "Proliferating epithelial cells form the crescents."],
        ["cause", "Anti-GBM most likely; ANCA GN most common", "Anti-GBM usually presents this way, but ANCA disease is more common overall."],
        ["timing", "Over 50% loss of nephron function within weeks", "That speed defines it."]
      ], { g: "gn", x: ["hm-anti-gbm"] }),

    C("hm-anca-gn", "Pauci-immune (ANCA) GN", "Vasculitis GN with little or no immune deposit.",
      "RPGN with almost no deposits + positive ANCA = GPA or EGPA.", [
        ["test", "Minimal or no immune deposits on biopsy", "The injury comes from neutrophils activated by ANCA, not complexes."],
        ["labs", "Positive ANCA (PR3 or MPO)", "Autoantibodies to neutrophil granule proteins."],
        ["cause", "Granulomatosis with polyangiitis or eosinophilic GPA (Churg-Strauss)", "The deck names these two vasculitides."]
      ], { g: "gn", x: ["hm-rpgn"] }),

    C("hm-mcd", "Minimal change disease", "Podocyte foot-process effacement seen only on electron microscopy.",
      "Child with nephrotic syndrome + normal light microscopy + steroid response = minimal change.", [
        ["who", "Children under 10 (most nephrotic kids)", "It causes most nephrotic syndrome in young children."],
        ["test", "Normal light microscopy; foot-process effacement on EM", "The injury is functional, so the glomerulus looks normal by light."],
        ["tx", "Prednisone, which usually brings remission", "Because nothing is scarred, it is usually reversible."],
        ["cause", "After a URI, Hodgkin lymphoma or NSAIDs", "The deck lists these triggers."]
      ], { g: "podo", x: ["hm-nephrotic"] }),

    C("hm-fsgs", "Focal segmental glomerulosclerosis", "Podocytes detach and leave scars in parts of some glomeruli.",
      "Black adult, obesity/HIV/DM, nephrotic + some hematuria and HTN = FSGS.", [
        ["test", "Segmental sclerosis in some glomeruli", "Lost podocytes can't regrow, so bare GBM scars."],
        ["who", "Black patients; secondary to DM, HIV, obesity or reflux", "The deck notes it is common in Blacks and lists these causes."],
        ["tx", "Primary: steroids. Secondary: ACEi/ARB and weight loss", "Primary is antibody-driven; secondary is treated with support and the cause."]
      ], { g: "podo", x: ["hm-nephrotic"] }),

    C("hm-membranous", "Membranous nephropathy", "Anti-PLA2R antibody attacks podocytes and thickens the GBM.",
      "Older non-diabetic adult + nephrotic + anti-PLA2R = membranous: screen for cancer, watch for RVT.", [
        ["labs", "Anti-PLA2R antibody", "The serology can make the diagnosis without a biopsy in the right setting."],
        ["who", "Non-diabetic adults 50-70", "It is the leading cause of nephrotic syndrome in non-diabetic adults."],
        ["danger", "Renal vein thrombosis", "It is the nephrotic disease most linked to clots."],
        ["cause", "Secondary: lung/GI cancer, HBV, syphilis, SLE, NSAIDs, captopril", "Adults over 50 need age-appropriate cancer screening."]
      ], { g: "podo", x: ["hm-nephrotic"] }),

    C("hm-amyloid", "Renal amyloidosis", "Misfolded protein fibrils deposit in the kidney and heart.",
      "Nephrotic + myeloma or chronic inflammation = amyloid.", [
        ["cause", "Multiple myeloma (AL) or chronic inflammation like RA or IBD (AA)", "The deck lists these two sources of amyloid."],
        ["sx", "Nephrotic syndrome with heart involvement", "Fibrils deposit mostly in the kidney and heart."],
        ["dx", "SPEP/UPEP in the nephrotic workup", "Looks for the paraprotein behind AL amyloid."]
      ], { g: "sys" }),

    C("hm-diabetic-nephropathy", "Diabetic nephropathy", "A microvascular complication of diabetes.",
      "Long-standing DM + albuminuria climbing to nephrotic range = diabetic nephropathy.", [
        ["cutoff", "Microalbuminuria 30-300 mg/day as the early sign", "A2 albuminuria is the first marker of diabetic kidney damage."],
        ["timing", "After about 20 years of diabetes", "The deck gives rates at 20 years for type 1 and type 2."],
        ["tx", "RAAS blocker plus an SGLT2 inhibitor", "Both slow the progression of proteinuria."]
      ], { g: "sys" }),

    C("hm-ain", "Acute interstitial nephritis", "Allergic inflammation of the tubules and interstitium.",
      "New antibiotic/PPI/NSAID + AKI + sterile pyuria ± fever, rash, eosinophilia = AIN.", [
        ["cause", "Drugs: antibiotics, PPIs, NSAIDs", "Drugs cause most AIN; antibiotics lead the list."],
        ["sx", "Fever, rash and eosinophilia (in only a minority)", "This allergic triad is classic for β-lactams but rare with NSAIDs and PPIs."],
        ["timing", "7-14 days after a drug; weeks to months for NSAIDs/PPIs", "Sensitization takes time; NSAIDs and PPIs are the slow exception."],
        ["tx", "Stop the drug; steroids if no improvement", "Removing the antigen usually lets the kidney recover."],
        ["danger", "DRESS", "Same drugs and timing, but systemic and potentially fatal."]
      ], { g: "ti" }),

    C("hm-obstructive-uropathy", "Obstructive uropathy", "Long-standing blockage scars the tubules.",
      "Urine output swinging between polyuria and oliguria + HTN + CKD = chronic obstruction.", [
        ["cause", "BPH, stones, pelvic cancers, retroperitoneal fibrosis", "Anything that blocks flow for a long time."],
        ["sx", "Urine output alternating between polyuria and oliguria", "Partial obstruction plus damaged concentrating ability."],
        ["tx", "Foley for BPH or stone; ureteral stent for a pelvic tumor", "Relieve the pressure while the cause is treated."]
      ], { g: "ti" }),

    C("hm-retroperitoneal-fibrosis", "Retroperitoneal fibrosis", "Fibrous tissue encases the ureters, aorta and IVC.",
      "Hydronephrosis + tissue wrapping the aorta on CT = retroperitoneal fibrosis.", [
        ["img", "Tissue encasing the aorta and IVC with hydronephrosis on contrast CT", "The fibrosis traps the ureters as it wraps the great vessels."],
        ["cause", "Ergots, bromocriptine, β-blockers or cancer; often idiopathic", "Most cases are idiopathic."],
        ["tx", "Steroids, tamoxifen or immunosuppressants", "These treat primary disease; secondary disease needs its cause treated."]
      ], { g: "ti" }),

    C("hm-vur", "Vesicoureteral reflux", "Urine flows back up from the bladder to the kidney.",
      "Child with repeated febrile UTIs = reflux until proven otherwise: VCUG.", [
        ["who", "Young children (damage before 5), especially girls after age 1", "The deck says most damage happens before age 5."],
        ["dx", "Voiding cystourethrogram (VCUG)", "Contrast is watched under fluoroscopy as the child voids."],
        ["tx", "Prevent UTIs; prophylactic antibiotics if high risk", "Infection is what scars the kidney."],
        ["sx", "Repeated febrile UTIs", "Reflux carries bladder bacteria up to the kidney."]
      ], { g: "ti" }),

    C("hm-analgesic-nephropathy", "Analgesic nephropathy", "Years of combination analgesics kill the papillary tips.",
      "Years of combination pain pills + sterile pyuria + sloughed papillae = analgesic nephropathy.", [
        ["cause", "Years of combination analgesics (ASA, NSAID, acetaminophen ± caffeine)", "The drugs concentrate up to 10 times at the papillary tip."],
        ["test", "Papillary necrosis", "High local drug levels kill the papillary tips, which slough."],
        ["ua", "Sterile pyuria with hematuria", "Inflammation without infection."]
      ], { g: "ti" }),

    C("hm-heavy-metal", "Heavy metal nephropathy", "Lead, cadmium, mercury or bismuth scar the interstitium.",
      "HTN + gout + stones + metal exposure = heavy metal nephropathy.", [
        ["cause", "Lead, cadmium, mercury or bismuth", "The metals accumulate in tubular cells."],
        ["sx", "Hypertension with hyperuricemia and gout", "The deck lists these as common findings."],
        ["labs", "Hypercalciuria with kidney stones", "Damaged tubules leak calcium."]
      ], { g: "ti" }),

    C("hm-chronic-ti", "Chronic tubulointerstitial disease", "Scarred tubules that can't concentrate, acidify or secrete K.",
      "Polyuria + hyperkalemia + non-gap acidosis + small proteinuria = chronic TI disease.", [
        ["sx", "Polyuria with salt wasting", "Damaged tubules can't concentrate urine."],
        ["labs", "Hyperkalemia with hyperchloremic (non-gap) acidosis", "Distal tubules resist aldosterone and can't excrete acid."],
        ["ua", "Protein under 2 g/day with broad waxy casts", "The proximal tubule can't reclaim small filtered proteins."]
      ], { g: "ti", x: ["hm-obstructive-uropathy", "hm-analgesic-nephropathy", "hm-heavy-metal"] }),

    C("hm-simple-cyst", "Simple renal cyst", "A single fluid-filled cyst, common with age.",
      "Older adult + one smooth round anechoic cyst = simple cyst: usually nothing.", [
        ["who", "Over half of people over 50", "Simple cysts become common with age."],
        ["img", "Round anechoic cyst on ultrasound", "A benign cyst is thin-walled and fluid-filled."],
        ["tx", "Benign-looking: periodic re-check; suspicious: surgery", "The worry is telling it apart from abscess, cancer and PCKD."]
      ], { g: "cyst" }),

    C("hm-adpkd", "Autosomal dominant PCKD", "Inherited cysts that enlarge both kidneys toward ESRD.",
      "Huge palpable cystic kidneys + HTN + flank pain + family history = ADPKD.", [
        ["exam", "Large palpable kidneys", "Growing cysts enlarge both kidneys."],
        ["dx", "Renal ultrasound", "Ultrasound is the diagnostic study of choice."],
        ["danger", "Berry aneurysm in the circle of Willis", "Screen with MRA only with a family history or symptoms."],
        ["tx", "Aggressive BP control and hydration; 2 weeks of a cyst-penetrating antibiotic for infection", "Fluoroquinolones or TMP-SMX reach the cysts."],
        ["sx", "Flank pain, hematuria and hypertension", "Cysts bleed, get infected or form stones; cyst ischemia activates RAAS."]
      ], { g: "cyst" })
  ], {});
}());
