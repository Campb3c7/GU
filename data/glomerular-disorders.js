/* Glomerular Disorders (Perry: "Glomerular Disease, Renal Tubular Disorders and Polycystic Kidney Disease").
   Learn/Test/Apply by section, from the deck (source-material/text/glomerular-disorders.md). The 10 syllabus
   objectives are regrouped into 16 sections: objective 3's seven diseases each get their own section.
   No doses or statistics are tested (no LO asks for them); proteinuria cutoffs (LO 2) and prognosis by
   severity (LO 7) are. Anything not in the deck is marked "(standard teaching)".
   q(prompt, answer, [3 wrong], why, card) builds a question with the answer first; app.js shuffles choices.
   Objective ids are progress keys: never rename. Only append questions. */
(function () {
  "use strict";
  function q(prompt, answer, wrong, why, card) {
    var o = { prompt: prompt, choices: [answer].concat(wrong), correct: 0, explanation: why };
    if (card != null) o.card = card;
    return o;
  }
  window.GU_OBJECTIVES = window.GU_OBJECTIVES || {};
  window.GU_OBJECTIVES["glomerular-disorders"] = [
    /* ------------------------------------------------------------ 1 */
    {
      id: "01-glomerular-tubular-cystic",
      title: "1. Glomerular vs tubulointerstitial vs cystic disease",
      description: "Anatomically and from a pathophysiologic basis, describe the differences between tubulointerstitial disease, cystic renal disease, and glomerular disease.",
      cards: [
        { title: "Three places the kidney can break", highYield: true, html:
          "<table><tr><th></th><th>Glomerular</th><th>Tubulointerstitial</th><th>Cystic</th></tr>" +
          "<tr><th>Where</th><td>The <b>glomerulus</b>: GBM, mesangium, capillary endothelium, podocytes</td><td>The nephron <b>outside the glomerulus</b>: tubules and the interstitium around them</td><td>Epithelium-lined <b>cysts</b> (fluid or semi-solid) in cortex and medulla</td></tr>" +
          "<tr><th>Mechanism</th><td><b>Immune-mediated</b> injury → leaky GBM</td><td>Acute: drug allergy, toxins, ischemia (edema, PMNs, tubular necrosis). Chronic: fibrosis and tubular atrophy</td><td>Simple cysts (common, harmless) or <b>generalized</b> cystic disease (ADPKD) that crowds out tissue</td></tr>" +
          "<tr><th>Urine clue</th><td><b>Protein</b> ± RBCs and <b>RBC casts</b></td><td>Sterile pyuria, WBC casts, small proteinuria (&lt;2 g), broad waxy casts</td><td>Hematuria, flank pain, big kidneys</td></tr>" +
          "<tr><th>Big function problem</th><td>Filtration barrier fails</td><td>Can't concentrate urine, waste Na, secrete K or acid</td><td>Progressive loss to ESRD in ADPKD</td></tr></table>" +
          "<div class=\"box-hy\"><span class=\"lbl\">Key point</span>Glomerular = protein (and blood) leak. Tubular = handling problems (polyuria, high K, RTA). Cystic = big lumpy kidneys.</div>" },
        { title: "Glomerulonephropathy vocabulary", highYield: true, html:
          "<p><b>Glomerulonephropathy</b>: any immune-mediated injury of the glomerulus. <b>Glomerulonephritis (GN)</b> is the inflammatory kind: immune complexes + complement → neutrophils invade → GBM thickens. All GN is a glomerulonephropathy, not the reverse.</p>" +
          "<table><tr><th>Word</th><th>Meaning</th></tr>" +
          "<tr><td><b>Focal</b></td><td>Some glomeruli (&lt;50%)</td></tr><tr><td><b>Diffuse</b></td><td>All glomeruli</td></tr>" +
          "<tr><td><b>Segmental</b></td><td>Part of one tuft (&lt;50%)</td></tr><tr><td><b>Global</b></td><td>The whole tuft</td></tr>" +
          "<tr><td>Proliferative</td><td>More glomerular cells</td></tr><tr><td>Sclerosing</td><td>Scarring</td></tr><tr><td>Necrotizing</td><td>Cell death</td></tr></table>" +
          "<div class=\"box-hy\"><span class=\"lbl\">Mnemonic</span><b>F</b>ocal/<b>D</b>iffuse = how <b>many</b> glomeruli (<b>F</b>ew vs <b>D</b>everyone). <b>S</b>egmental/<b>G</b>lobal = how much of <b>one</b> tuft.</div>" }
      ],
      test: [
        q("Tubulointerstitial disease affects which part of the kidney?", "The nephron outside the glomerulus", ["The glomerular basement membrane", "The renal capsule only", "The ureter"], "It is defined as disease outside the glomerulus.", 0),
        q("What kind of process injures the glomerulus in glomerulonephropathies?", "Immune-mediated injury", ["Crystal deposition", "Bacterial invasion of the tubule", "Mechanical obstruction"], "Immune injury damages the GBM, mesangium and endothelium.", 0),
        q("What is a renal cyst?", "An epithelium-lined cavity filled with fluid or semi-solid material", ["A scar in the interstitium", "A blood clot in the renal vein", "A crescent in Bowman space"], "Cysts are lined, fluid-filled cavities.", 0),
        q("\"Focal\" glomerular disease means what?", "Fewer than half of the glomeruli are involved", ["All glomeruli are involved", "Only part of one tuft is involved", "The whole tuft is involved"], "Focal counts glomeruli; segmental describes one tuft.", 1),
        q("\"Segmental\" glomerular disease means what?", "Only part of the glomerular tuft is involved", ["All glomeruli are involved", "Only some glomeruli are involved", "The whole tuft is scarred"], "Segmental describes part of a single tuft.", 1),
        q("A \"sclerosing\" lesion on biopsy means what?", "Scarring", ["More glomerular cells", "Cell death", "Normal tissue"], "Sclerosis is scar.", 1),
        q("Which statement is true?", "All glomerulonephritis is a glomerulonephropathy, but not the reverse", ["All glomerulonephropathy is glomerulonephritis", "The two terms never overlap", "Glomerulonephritis is tubular disease"], "GN is the inflammatory subset.", 1),
        q("Chronic tubulointerstitial disease shows what on histology?", "Interstitial fibrosis and tubular atrophy", ["Crescents in Bowman space", "Foot process effacement only", "Cysts throughout the cortex"], "Chronic tubular injury scars the interstitium.", 0)
      ],
      apply: [
        q("A patient has 4 g/day proteinuria, RBC casts and rising creatinine. Where is the disease?", "The glomerulus", ["The tubules and interstitium", "Renal cysts", "The bladder"], "Heavy protein and RBC casts come from a leaky glomerulus.", 0),
        q("A patient has polyuria, hyperkalemia, a non-anion-gap acidosis and only 1 g/day proteinuria. Which compartment is diseased?", "Tubulointerstitium", ["Glomerulus", "Renal cyst wall", "Renal artery"], "Damaged tubules can't concentrate, secrete K or acid.", 0),
        q("A 45-year-old with hypertension has big palpable kidneys and hematuria. Which kind of renal disease fits?", "Cystic disease (ADPKD)", ["Minimal change disease", "Acute interstitial nephritis", "IgA nephropathy"], "Large lumpy kidneys suggest polycystic kidney disease.", 0),
        q("A biopsy shows scarring in part of the tuft of some glomeruli. How is it described?", "Focal segmental sclerosis", ["Diffuse global proliferation", "Diffuse segmental necrosis", "Focal global proliferation"], "Some glomeruli = focal; part of the tuft = segmental; scar = sclerosis.", 1)
      ]
    },
    /* ------------------------------------------------------------ 2 */
    {
      id: "02-proteinuria-nephritic-nephrotic",
      title: "2. Proteinuria ranges and nephritic vs nephrotic",
      description: "Define the difference between microalbuminuria, macroalbuminuria, nephritic range proteinuria, and nephrotic range proteinuria (plus the two syndromes they point to).",
      cards: [
        { title: "Four protein levels", highYield: true, html:
          "<table><tr><th>Term</th><th>Amount per day</th><th>Meaning</th></tr>" +
          "<tr><td><b>Microalbuminuria</b> (A2)</td><td><b>30-300 mg</b></td><td>Early renal disease, especially in <b>diabetes</b></td></tr>" +
          "<tr><td><b>Macroalbuminuria</b> (A3)</td><td><b>&gt;300 mg</b></td><td>Hallmark of renal disease</td></tr>" +
          "<tr><td><b>Nephritic range</b></td><td><b>1-3 g</b></td><td>Glomerulonephritis</td></tr>" +
          "<tr><td><b>Nephrotic range</b></td><td><b>&gt;3 g</b></td><td>Nephrotic syndrome (or FSGS from diabetes)</td></tr></table>" +
          "<p>Microalbuminuria or worse → usually start a <b>RAAS blocker</b> (ACE inhibitor or ARB) and an <b>SGLT2 inhibitor</b> to slow progression.</p>" +
          "<div class=\"box-hy\"><span class=\"lbl\">Mnemonic</span><b>30 → 300 → 3,000</b>: each step is ×10. Over 3 g = nephrotic.</div>" },
        { title: "Nephritic vs nephrotic", highYield: true, html:
          "<table><tr><th></th><th>Nephritic (inflammation)</th><th>Nephrotic (leak)</th></tr>" +
          "<tr><th>Onset</th><td>Abrupt</td><td>Insidious</td></tr>" +
          "<tr><th>Urine</th><td><b>Hematuria</b> (cola, coffee, smoke-colored), <b>RBC casts</b>, protein 1-3 g</td><td><b>Protein &gt;3 g</b>, otherwise bland: no cells, no casts; <b>oval fat bodies</b></td></tr>" +
          "<tr><th>Blood</th><td>Rising BUN/creatinine (AKI), oliguria</td><td><b>Low albumin</b>, <b>high lipids</b></td></tr>" +
          "<tr><th>Body</th><td><b>Hypertension</b>, edema, fluid overload</td><td><b>Edema</b> (periorbital → generalized)</td></tr>" +
          "<tr><th>Kidney function</th><td>AKI common</td><td>Usually <b>no</b> significant AKI</td></tr></table>" +
          "<div class=\"box-hy\"><span class=\"lbl\">Key point</span><b>RBC casts are virtually pathognomonic for glomerulonephritis</b>: the red cells were molded inside a tubule, so the bleeding is in the kidney.</div>" },
        { title: "Urine casts", highYield: false, html:
          "<table><tr><th>Cast</th><th>Points to</th></tr>" +
          "<tr><td>Hyaline</td><td>Nonspecific, can be normal</td></tr>" +
          "<tr><td><b>Erythrocyte (RBC)</b></td><td><b>Glomerulonephritis</b></td></tr>" +
          "<tr><td>Leukocyte (WBC)</td><td>Interstitial inflammation, pyelonephritis (standard teaching)</td></tr>" +
          "<tr><td>Granular</td><td>Tubular injury such as ATN (standard teaching)</td></tr>" +
          "<tr><td>Broad, waxy</td><td>Chronic tubulointerstitial disease, advanced CKD</td></tr></table>" }
      ],
      test: [
        q("Microalbuminuria is defined as how much protein per day?", "30-300 mg", ["Under 30 mg", "Over 300 mg", "1-3 g"], "Microalbuminuria is A2-level albuminuria.", 0),
        q("Macroalbuminuria is defined as how much protein per day?", "More than 300 mg", ["30-300 mg", "Under 30 mg", "Exactly 1 g"], "Over 300 mg is A3 level.", 0),
        q("Nephritic range proteinuria is how much per day?", "1-3 g", ["30-300 mg", "Over 3 g", "Over 10 g"], "Nephritic range sits between macroalbuminuria and nephrotic range.", 0),
        q("Nephrotic range proteinuria is how much per day?", "More than 3 g", ["1-3 g", "30-300 mg", "Over 300 mg only"], "Over 3 g/day is nephrotic range.", 0),
        q("Microalbuminuria is an early sign of renal disease especially in which patients?", "Diabetics", ["Marathon runners", "Children with URIs", "Pregnant women only"], "It flags early diabetic kidney disease.", 0),
        q("Which two drug classes are used to slow proteinuria progression?", "RAAS blockers and SGLT2 inhibitors", ["Loop diuretics and beta blockers", "Steroids and NSAIDs", "Statins and aspirin"], "Both lower glomerular pressure and protein leak.", 0),
        q("Which urine finding is virtually pathognomonic for glomerulonephritis?", "RBC casts", ["Hyaline casts", "Oval fat bodies", "Calcium oxalate crystals"], "Red cells molded in a tubule must come from the glomerulus.", 1),
        q("Which feature belongs to nephrotic, not nephritic, syndrome?", "Hyperlipidemia", ["RBC casts", "Cola-colored urine", "Abrupt AKI"], "Low albumin drives the liver to make more lipid.", 1),
        q("Which is the classic urine color of nephritic syndrome?", "Cola or smoke-colored", ["Foamy and clear", "Bright orange", "Milky white"], "Blood from the glomerulus turns urine brown.", 1),
        q("Is significant AKI usual in nephrotic syndrome?", "No, usually not", ["Yes, always", "Only in children", "Only with oval fat bodies"], "Nephrotic syndrome is mainly a protein leak.", 1)
      ],
      apply: [
        q("A diabetic has 150 mg/day of urine albumin. How is this classified?", "Microalbuminuria", ["Macroalbuminuria", "Nephritic range proteinuria", "Nephrotic range proteinuria"], "30-300 mg/day is microalbuminuria.", 0),
        q("A type 2 diabetic has 200 mg/day albuminuria. What is the usual step to slow progression?", "Start an ACE inhibitor or ARB plus an SGLT2 inhibitor", ["Start prednisone", "No action until nephrotic range", "Start a loop diuretic"], "Microalbuminuria or worse gets RAAS blockade and SGLT2 inhibition.", 0),
        q("A 9-year-old has puffy eyes, foamy urine with 5 g/day protein, albumin 2.0 and high cholesterol; no RBCs. Which syndrome?", "Nephrotic syndrome", ["Nephritic syndrome", "Acute interstitial nephritis", "Cystitis"], "Heavy protein, low albumin, edema and lipids with a bland sediment.", 1),
        q("A man has cola urine, BP 170/100, RBC casts and 2 g/day protein. Which syndrome?", "Nephritic syndrome", ["Nephrotic syndrome", "Simple renal cyst", "Microalbuminuria only"], "Hematuria, hypertension and RBC casts mark nephritis.", 1),
        q("A patient's urine shows 4 g/day protein but also many RBCs and RBC casts. How should it be read?", "Glomerulonephritis with nephrotic range proteinuria, not nephrotic syndrome", ["Pure nephrotic syndrome", "Normal urine", "Tubulointerstitial disease"], "The active sediment points to GN despite the heavy proteinuria.", 1)
      ]
    },
    /* ------------------------------------------------------------ 3 */
    {
      id: "03-acute-gn-workup",
      title: "3. Acute glomerulonephritis: picture, workup and biopsy patterns",
      description: "The common clinical picture of acute GN, the initial lab workup, and what granular, linear or absent immune deposits on biopsy mean.",
      cards: [
        { title: "What acute GN looks like", highYield: true, html:
          "<p>Immune complexes + complement deposit in the glomerulus → neutrophils invade → tissue damage. Without timely therapy, acute GN can become <b>chronic GN</b> (progressive scarring and tubulointerstitial fibrosis). Historic name: <b>Bright's disease</b>.</p>" +
          "<ul><li><b>Edema</b> first where tissue pressure is low: <b>eyelids/face</b> and scrotum.</li>" +
          "<li><b>Hypertension</b> from volume overload.</li>" +
          "<li><b>Dark urine</b>, less of it.</li>" +
          "<li>Nonspecific: weakness, fever, abdominal pain, malaise.</li>" +
          "<li>Labs: high BUN/creatinine; UA with moderate protein, RBCs and <b>RBC casts</b>.</li></ul>" },
        { title: "Initial workup when the cause isn't obvious", highYield: true, html:
          "<table><tr><th>Test</th><th>Why</th></tr>" +
          "<tr><td><b>C3, C4</b></td><td>Low = complement being <b>consumed</b> by an immune process</td></tr>" +
          "<tr><td><b>Anti-GBM antibody</b></td><td>Anti-GBM GN</td></tr>" +
          "<tr><td><b>ANA, anti-dsDNA</b></td><td>SLE and other autoimmune disease</td></tr>" +
          "<tr><td><b>ANCA</b> (PR3, MPO)</td><td>Vasculitis (antibodies against neutrophil granules)</td></tr>" +
          "<tr><td>HIV, hepatitis B and C</td><td>Infection-associated GN</td></tr>" +
          "<tr><td><b>Anti-PLA2R</b></td><td>Membranous nephropathy</td></tr>" +
          "<tr><td>SPEP and UPEP</td><td>Paraproteins (myeloma)</td></tr>" +
          "<tr><td><b>Renal biopsy</b></td><td>Usually needed; <b>expedite</b> it in suspected GN</td></tr></table>" },
        { title: "Biopsy immunofluorescence patterns", highYield: true, html:
          "<table><tr><th>Pattern</th><th>Means</th><th>Seen in</th></tr>" +
          "<tr><td><b>Granular</b> (lumpy)</td><td>Immune complexes + complement</td><td>Post-strep GN, IgA nephropathy, IgA vasculitis (HSP), HIV/HBV/HCV GN, cryoglobulinemia, SLE</td></tr>" +
          "<tr><td><b>Linear</b></td><td>Antibody coating the GBM evenly</td><td><b>Anti-GBM GN</b></td></tr>" +
          "<tr><td><b>Minimal/none</b> (pauci-immune)</td><td>Vasculitis</td><td>GPA (Wegener's), EGPA (Churg-Strauss)</td></tr></table>" +
          "<div class=\"box-hy\"><span class=\"lbl\">Mnemonic</span><b>L</b>inear = <b>L</b>ungs + kidneys (anti-GBM). <b>Pauci</b> = \"<b>p</b>oor in immune\" = ANCA vasculitis. Everything else is granular.</div>" +
          "<p>Before a biopsy, stop <b>antiplatelet agents</b> and <b>NOACs</b> for a few days (bleeding risk).</p>" },
        { title: "General treatment of acute GN", highYield: true, html:
          "<ul><li><b>Lower BP aggressively</b>, usually an <b>ACE inhibitor or ARB</b>; <b>SGLT2 inhibitors</b> also help by wasting sodium.</li>" +
          "<li><b>Treat the cause</b>: often immunosuppression (corticosteroids, cytotoxic drugs).</li>" +
          "<li><b>Salt and water restriction</b>, diuretics, possibly <b>dialysis</b> for volume overload.</li></ul>" +
          "<p>Other GN causes: <b>hypersensitivity vasculitis</b> from drugs (<b>PTU, hydralazine, allopurinol, minocycline</b>), Guillain-Barré, DTP vaccine, serum sickness.</p>" }
      ],
      test: [
        q("Where does edema appear first in acute GN?", "Eyelids, face and scrotum", ["Feet only", "Abdomen as ascites", "Hands"], "Low tissue pressure areas swell first.", 0),
        q("What causes the hypertension of acute GN?", "Volume overload", ["Pheochromocytoma", "Pain", "Renal artery stenosis"], "Sick glomeruli retain salt and water.", 0),
        q("What do low C3 and C4 levels suggest?", "Complement consumption by an inflammatory process", ["Liver failure only", "Normal finding", "A tubular disease"], "Immune complexes use up complement.", 1),
        q("ANCA antibodies point to what?", "Vasculitis", ["SLE", "Membranous nephropathy", "Myeloma"], "ANCAs target neutrophil granules in vasculitis.", 1),
        q("Anti-PLA2R antibody points to which disease?", "Membranous nephropathy", ["IgA nephropathy", "Minimal change disease", "Post-strep GN"], "PLA2R is the podocyte antigen in membranous.", 1),
        q("Which immunofluorescence pattern fits anti-GBM GN?", "Linear", ["Granular", "Absent (pauci-immune)", "Crescentic only"], "Antibody coats the GBM evenly.", 2),
        q("Which GN shows minimal or no immune deposits?", "ANCA vasculitis such as GPA", ["Post-strep GN", "IgA nephropathy", "Lupus nephritis"], "Pauci-immune injury comes from vasculitis.", 2),
        q("Post-strep GN shows which immunofluorescence pattern?", "Granular", ["Linear", "None", "Ring-shaped"], "Immune complexes deposit in clumps.", 2),
        q("Which drug class is first for blood pressure in acute GN?", "ACE inhibitor or ARB", ["Beta blocker", "Alpha blocker", "Nitrate"], "RAAS blockade lowers BP and protein leak.", 3),
        q("Which drug can cause a hypersensitivity vasculitis GN?", "Hydralazine", ["Lisinopril", "Metformin", "Amlodipine"], "PTU, hydralazine, allopurinol and minocycline are the culprits.", 3)
      ],
      apply: [
        q("A patient with new hematuria, RBC casts and AKI has no obvious cause. What should not be delayed?", "Renal biopsy, arranged quickly", ["Six months of observation", "A KUB x-ray", "Cystoscopy only"], "The biopsy defines the type of GN and guides treatment.", 2),
        q("A biopsy for RPGN shows no immune deposits and the patient has sinusitis and hemoptysis. Which group of diseases?", "Pauci-immune ANCA vasculitis", ["Anti-GBM disease", "IgA nephropathy", "Post-strep GN"], "Absent deposits plus upper airway disease suggest GPA (standard teaching).", 2),
        q("A patient on clopidogrel needs a renal biopsy. What must happen first?", "Hold the antiplatelet for several days", ["Nothing, biopsy today", "Start heparin", "Give aspirin instead"], "Antiplatelets raise biopsy bleeding risk.", 2),
        q("A woman on PTU for Graves' develops hematuria, RBC casts and rising creatinine. What is likely?", "Drug-induced hypersensitivity vasculitis", ["Post-strep GN", "Minimal change disease", "Simple cyst"], "PTU is a listed culprit drug.", 3),
        q("A GN patient is hypertensive, edematous and oliguric. Which plan fits the general treatment?", "Salt and water restriction, diuretics, ACE inhibitor or ARB, treat the cause", ["High fluid intake and NSAIDs", "Antibiotics alone", "Bed rest only"], "Control volume and BP while treating the cause.", 3)
      ]
    },
    /* ------------------------------------------------------------ 4 */
    {
      id: "04-post-strep-gn",
      title: "4. Post-streptococcal (post-infectious) GN",
      description: "Epidemiology, pathophysiology, clinical picture, labs, treatment and prognosis of post-streptococcal / post-infectious GN.",
      cards: [
        { title: "Who and why", highYield: true, html:
          "<ul><li>Classic cause: a nephritogenic <b>group A beta-hemolytic strep</b>; increasingly <b>Staph</b> (S. aureus bacteremia, endocarditis, shunt infections). Viral, fungal and parasitic infections too.</li>" +
          "<li>Appears <b>1-4 weeks after</b> impetigo, cellulitis, pharyngitis or URI (a latent period).</li>" +
          "<li>Ages: <b>children 5-12</b> and adults <b>60+</b>; <b>males</b> twice as often. Less common in developed countries (antibiotics).</li>" +
          "<li>Mechanisms: circulating immune complexes deposit; strep antigens planted in the GBM; <b>molecular mimicry</b> (antibodies cross-react with glomerular proteins); autoimmunity.</li></ul>" },
        { title: "Clinical picture and labs", highYield: true, html:
          "<ul><li><b>Oliguria</b>, <b>edema</b>, often <b>hypertension</b>.</li>" +
          "<li><b>Cola-colored urine</b> with RBCs, <b>RBC casts</b>, protein &lt;3 g/day (nephrotic range is rare).</li>" +
          "<li><b>Low C3</b> and CH50.</li>" +
          "<li><b>High streptozyme (ASO) titers</b>, unless blunted by earlier antibiotics or a non-strep organism.</li>" +
          "<li>May be silent (microscopic hematuria) or gross hematuria, but <b>everyone has some AKI</b>.</li></ul>" +
          "<div class=\"box-hy\"><span class=\"lbl\">Key point</span>Weeks after the infection + <b>low C3</b> = post-strep. Days after the infection + <b>normal C3</b> = IgA nephropathy.</div>" },
        { title: "Treatment and prognosis", highYield: true, html:
          "<p><b>Supportive</b>: antibiotics for any ongoing infection (culture first), <b>salt and fluid restriction</b>, <b>loop diuretic</b> if oliguric or overloaded, antihypertensives (CCB, ACE inhibitor; watch K+). <b>Steroids have no proven benefit.</b></p>" +
          "<p>Biopsy only if the patient does <b>not improve within about a week</b> (to rule out other causes).</p>" +
          "<table><tr><th></th><th>Prognosis</th></tr>" +
          "<tr><td>Oliguria and fluid</td><td>Improve on their own in about a week</td></tr>" +
          "<tr><td>Proteinuria and hematuria</td><td>Take <b>months</b> to clear</td></tr>" +
          "<tr><td><b>Children</b></td><td><b>Excellent</b>: full recovery</td></tr>" +
          "<tr><td><b>Adults</b></td><td>More prone to <b>CKD</b>; only about half recover fully; worst with prior kidney disease; a few develop RPGN</td></tr></table>" }
      ],
      test: [
        q("Which organism classically causes post-infectious GN?", "Group A beta-hemolytic strep", ["E. coli", "Pseudomonas", "Chlamydia"], "Nephritogenic GAS strains are the classic cause.", 0),
        q("How long after the infection does PSGN usually appear?", "1-4 weeks", ["1-3 days", "6-12 months", "During the infection itself"], "There is a latent period while immune complexes form.", 0),
        q("Which skin infection is a classic trigger of PSGN?", "Impetigo", ["Tinea pedis", "Acne", "Psoriasis"], "Strep skin infections precede PSGN.", 0),
        q("Which complement finding fits PSGN?", "Low C3", ["High C3", "Normal C3 always", "Low C1 inhibitor"], "Complement is consumed by immune complexes.", 1),
        q("Why might the streptozyme titer be normal in PSGN?", "Earlier antibiotics blunted it or a non-strep organism caused it", ["The test is always negative", "Strep never makes antibodies", "Titers only rise in children"], "Treatment or another bug lowers the antibody response.", 1),
        q("Which mechanism is proposed for PSGN?", "Antibodies against strep antigens cross-react with glomerular proteins", ["Direct bacterial invasion of the kidney", "Crystal precipitation", "Ureteral obstruction"], "Molecular mimicry is one route of injury.", 0),
        q("Do steroids help PSGN?", "No proven benefit", ["Yes, always give them", "Only in children", "Only with high ASO titers"], "PSGN treatment is supportive.", 2),
        q("Which group has the best prognosis after PSGN?", "Children", ["Adults over 60", "Adults with prior CKD", "Adults with RPGN"], "Children usually recover fully.", 2)
      ],
      apply: [
        q("A 7-year-old had impetigo 3 weeks ago and now has periorbital edema, BP 140/90 and cola urine. Which test supports the diagnosis?", "Low C3 with an elevated streptozyme titer", ["Positive anti-GBM antibody", "Anti-PLA2R antibody", "Elevated serum IgA only"], "Recent strep plus complement consumption fits PSGN.", 1),
        q("A child with PSGN is edematous, oliguric and hypertensive. Which plan fits?", "Salt and fluid restriction, loop diuretic, antihypertensive", ["High-dose prednisone", "Plasmapheresis", "Immediate kidney biopsy"], "Treatment is supportive; steroids don't help.", 2),
        q("An adult with PSGN still has AKI and no improvement after a week of support. What next?", "Renal biopsy to rule out other causes", ["Continue waiting six months", "Start a high-protein diet", "Discharge"], "Failure to improve warrants a biopsy.", 2),
        q("A 65-year-old with diabetic CKD develops PSGN. What does his prognosis look like compared with a child?", "Worse: he may not regain full kidney function", ["Better than a child", "Identical to a child", "He will certainly need a transplant"], "Adults, especially with prior kidney disease, often progress to CKD.", 2),
        q("A man finished antibiotics for impetigo and now has dark urine, facial puffiness and new BP 160/100. Which diagnosis?", "Post-streptococcal GN", ["Minimal change disease", "IgA vasculitis", "Acute interstitial nephritis"], "Nephritic picture weeks after a strep skin infection.", 1)
      ]
    },
    /* ------------------------------------------------------------ 5 */
    {
      id: "05-iga-nephropathy",
      title: "5. IgA nephropathy (Berger's disease)",
      description: "Epidemiology, pathophysiology, associated diseases, clinical picture, labs, management and prognosis of IgA nephropathy.",
      cards: [
        { title: "Who gets it", highYield: true, html:
          "<ul><li>The <b>most common acute GN worldwide</b>, especially in <b>Asians and Caucasians</b>; rare in Black patients.</li>" +
          "<li><b>Teens and young adults</b> (20s), <b>men</b> more often.</li>" +
          "<li><b>IgA + C3 deposit in the mesangium</b>; cause unknown.</li>" +
          "<li>Associated with <b>cirrhosis</b>, <b>celiac disease</b> and <b>HIV</b>.</li></ul>" },
        { title: "Presentation", highYield: true, html:
          "<ul><li>Episodes of <b>gross hematuria lasting 1-3 days</b> that start <b>within 1-3 days of a URI</b> (or GI or flu-like illness): <b>synpharyngitic</b> (standard teaching).</li>" +
          "<li>Or microscopic hematuria and mild proteinuria found on a routine UA.</li>" +
          "<li><b>Flank pain</b> (stretched capsule) and low-grade fever can mimic UTI or a stone.</li>" +
          "<li>Few have nephrotic syndrome or RPGN.</li></ul>" +
          "<p><b>Labs:</b> serum IgA high in only about half; <b>complement normal</b>.</p>" +
          "<p><b>Biopsy</b> (gold standard): mesangial IgA and C3 deposits with mesangial proliferation. Reserved for severe or progressive disease (AKI, proteinuria ≥0.5 g/day) because many cases are benign.</p>" +
          "<div class=\"box-hy\"><span class=\"lbl\">Mnemonic</span><b>I</b>gA = <b>I</b>mmediately after the URI. <b>P</b>SGN = <b>P</b>atience: weeks later.</div>" },
        { title: "Management and prognosis", highYield: true, html:
          "<ol><li>HTN or proteinuria &gt;0.5 g/day → <b>ACE inhibitor or ARB</b> titrated to the max tolerated dose. Goals: protein <b>&lt;0.5 g/day</b>, BP <b>&lt;130/80</b>.</li>" +
          "<li>Not at goal → add an <b>SGLT2 inhibitor</b>.</li>" +
          "<li>Proteinuria resistant to both → <b>corticosteroids</b> (prednisone) or steroid-sparing immunosuppressants (cyclophosphamide then azathioprine).</li></ol>" +
          "<p><b>Worst prognostic sign: proteinuria &gt;1 g/day.</b> About a third remit, some progress to CKD and ESRD over decades, the rest keep microscopic hematuria with a stable GFR.</p>" }
      ],
      test: [
        q("What is the most common acute glomerulonephritis worldwide?", "IgA nephropathy", ["Post-strep GN", "Anti-GBM GN", "Lupus nephritis"], "IgA nephropathy leads worldwide.", 0),
        q("Where does IgA deposit in IgA nephropathy?", "The glomerular mesangium", ["The tubular lumen", "The renal capsule", "The ureter wall"], "Mesangial IgA and C3 deposits define it.", 0),
        q("Which conditions are associated with IgA nephropathy?", "Cirrhosis, celiac disease and HIV", ["Diabetes, gout and obesity", "Lymphoma and NSAID use", "Sickle cell and lupus"], "These diseases often show glomerular IgA deposits.", 0),
        q("When does hematuria start in IgA nephropathy relative to a URI?", "Within 1-3 days", ["1-4 weeks later", "Months later", "Only before the URI"], "Hematuria comes almost at once with the infection.", 1),
        q("What are complement levels in IgA nephropathy?", "Normal", ["Low C3", "Low C4 only", "Absent"], "Normal complement separates it from PSGN.", 1),
        q("Serum IgA in IgA nephropathy is what?", "Elevated in only about half", ["Always elevated", "Always low", "Never measured"], "A normal IgA level doesn't rule it out.", 1),
        q("What is the gold standard for diagnosing IgA nephropathy?", "Renal biopsy", ["Serum IgA level", "Urine culture", "CT scan"], "Biopsy shows mesangial IgA deposits.", 1),
        q("What is the most unfavorable prognostic sign in IgA nephropathy?", "Proteinuria over 1 g/day", ["Gross hematuria episodes", "Young age", "Normal complement"], "Persistent heavy proteinuria predicts progression.", 2),
        q("What is first-line therapy for IgA nephropathy with significant proteinuria?", "ACE inhibitor or ARB at max tolerated dose", ["Prednisone", "Cyclophosphamide", "Plasmapheresis"], "RAAS blockade comes first.", 2),
        q("What is the proteinuria goal in IgA nephropathy?", "Under 0.5 g/day", ["Under 3 g/day", "Under 10 g/day", "Zero only"], "The deck targets less than 0.5 g/day.", 2)
      ],
      apply: [
        q("A 22-year-old has a sore throat and, 2 days later, red urine; C3 is normal. Which diagnosis?", "IgA nephropathy", ["Post-strep GN", "Anti-GBM GN", "Minimal change disease"], "Hematuria with the URI and normal complement point to IgA.", 1),
        q("A man with alcoholic cirrhosis has a URI and gross hematuria with 1.8 g/day protein. Which GN is most likely?", "IgA nephropathy", ["Membranous nephropathy", "Minimal change disease", "Post-strep GN"], "Cirrhosis is associated with IgA deposition.", 0),
        q("An IgA nephropathy patient has BP 145/90 and 1.2 g/day protein. What do you start?", "ACE inhibitor or ARB titrated to the max tolerated dose", ["Prednisone first", "Nothing, it's benign", "Plasmapheresis"], "RAAS blockade treats both BP and proteinuria.", 2),
        q("On a maximal ARB his protein is still 0.9 g/day and BP 135/85. What next?", "Add an SGLT2 inhibitor", ["Stop the ARB", "Start plasmapheresis", "Add an NSAID"], "SGLT2 inhibitors are added when goals aren't met.", 2),
        q("Despite a max ARB and an SGLT2 inhibitor, proteinuria persists. What next?", "Corticosteroids or a steroid-sparing immunosuppressant", ["Stop all therapy", "Kidney transplant now", "Antibiotics"], "Resistant proteinuria may respond to immunosuppression.", 2),
        q("A young man has gross hematuria, flank pain and low-grade fever during a cold; UA has RBC casts. Why is this not simply a UTI or stone?", "RBC casts show bleeding from the glomerulus", ["Fever excludes GN", "Flank pain proves a stone", "Hematuria always means UTI"], "IgA flank pain can mimic UTI or stones, but casts localize it.", 1)
      ]
    },
    /* ------------------------------------------------------------ 6 */
    {
      id: "06-iga-vasculitis",
      title: "6. IgA vasculitis (Henoch-Schönlein purpura)",
      description: "Epidemiology, clinical features, labs, diagnosis, treatment and prognosis of IgA vasculitis.",
      cards: [
        { title: "Who and when", highYield: true, html:
          "<ul><li>A <b>small-vessel vasculitis</b> of unknown cause; the <b>most common systemic vasculitis in children</b>.</li>" +
          "<li>Ages <b>3-15</b> (peak 5-7), <b>boys</b> more often. Usually <b>self-limited</b>.</li>" +
          "<li>Fall, winter and spring; often after a <b>URI</b> (especially strep).</li></ul>" },
        { title: "The four features", highYield: true, html:
          "<table><tr><th>Feature</th><th>Details</th></tr>" +
          "<tr><td><b>Palpable purpura</b></td><td>With <b>normal platelets and coagulation</b>; symmetric crops in <b>gravity-dependent</b> areas (legs, buttocks)</td></tr>" +
          "<tr><td><b>Arthritis/arthralgia</b></td><td>Large lower-extremity joints, oligoarthritis, swollen and tender but <b>non-deforming</b></td></tr>" +
          "<tr><td><b>Abdominal pain</b></td><td>Colicky, N/V, ileus; can cause GI bleed, <b>intussusception</b> (rare in adults), ischemia, perforation</td></tr>" +
          "<tr><td><b>Renal</b></td><td>Hematuria ± RBC casts, little protein; worse in <b>adults</b></td></tr></table>" +
          "<div class=\"box-hy\"><span class=\"lbl\">Key point</span>Same kidney lesion as IgA nephropathy, but IgA <b>nephropathy</b> hits only the kidney; IgA <b>vasculitis</b> also hits skin, gut and joints.</div>" },
        { title: "Labs, treatment and outlook", highYield: true, html:
          "<ul><li>IgA often high (tracks renal involvement). C3/C4 can be low, especially after strep.</li>" +
          "<li>Diagnosis is clinical when the picture is classic; otherwise <b>skin or renal biopsy</b>.</li>" +
          "<li>Without significant kidney disease: <b>outpatient</b>, OTC pain control.</li>" +
          "<li>With kidney involvement (proteinuria, rising creatinine, HTN): check BP, eGFR and protein and involve <b>nephrology</b>.</li>" +
          "<li>Most recover fully over weeks; about a third <b>recur</b>, usually within months and milder.</li></ul>" }
      ],
      test: [
        q("What is the most common systemic vasculitis in children?", "IgA vasculitis", ["Kawasaki disease", "GPA", "Polyarteritis nodosa"], "HSP leads in children.", 0),
        q("What vessels does IgA vasculitis involve?", "Small vessels", ["Large arteries", "Veins only", "Lymphatics"], "It is a small-vessel vasculitis.", 0),
        q("What are the platelet count and coagulation studies in IgA vasculitis purpura?", "Normal", ["Low platelets", "Prolonged PT", "Prolonged PTT"], "Purpura comes from vessel inflammation, not bleeding disorders.", 1),
        q("Where does the IgA vasculitis rash appear?", "Gravity-dependent areas like legs and buttocks", ["Face only", "Palms and soles only", "Trunk only"], "Crops appear in dependent tissue.", 1),
        q("Which GI complication of IgA vasculitis is seen in children but rare in adults?", "Intussusception", ["Appendicitis", "Gallstones", "Pancreatic cancer"], "Bowel wall vasculitis can telescope the bowel.", 1),
        q("What type of arthritis occurs in IgA vasculitis?", "Non-deforming large-joint arthritis of the legs", ["Deforming small-joint arthritis of the hands", "Spinal fusion", "Septic arthritis"], "Joints swell but aren't damaged.", 1),
        q("How do IgA nephropathy and IgA vasculitis differ?", "IgA vasculitis also involves skin, gut and joints", ["They have different kidney lesions", "IgA nephropathy is a vasculitis", "Only IgA vasculitis has IgA deposits"], "The kidney lesion is identical.", 1),
        q("What is the usual course of IgA vasculitis?", "Full recovery over weeks; some recur, usually milder", ["Progression to ESRD in most", "Death in most", "Lifelong steroids"], "It is usually self-limited.", 2)
      ],
      apply: [
        q("A 6-year-old boy has a raised purple rash on his legs, knee swelling, colicky belly pain and hematuria after a cold. Platelets are normal. Diagnosis?", "IgA vasculitis", ["ITP", "Meningococcemia", "Post-strep GN"], "Palpable purpura, arthritis, abdominal pain and renal findings.", 1),
        q("A 12-year-old with IgA vasculitis has 1.6 g/day protein and hematuria. What is the best approach?", "Check BP, eGFR and protein and arrange nephrology evaluation", ["Reassure, kidney disease is always mild", "Treat as minimal change disease", "Stop following once the rash fades"], "Significant renal involvement needs a specialist.", 2),
        q("A child with IgA vasculitis develops worse colicky pain and currant-jelly stool. What complication?", "Intussusception", ["Appendicitis", "Peptic ulcer", "Gastroenteritis"], "Intussusception is a feared HSP complication.", 1),
        q("A child with classic IgA vasculitis has only microscopic hematuria and normal BP and creatinine. What is the plan?", "Outpatient care with OTC pain relief and follow-up", ["Admit for plasmapheresis", "Kidney biopsy at once", "Start cyclophosphamide"], "Mild disease is managed at home.", 2),
        q("An adult with palpable purpura has an unclear picture. How is IgA vasculitis confirmed?", "Skin or renal biopsy", ["Serum IgA alone", "Urine culture", "Platelet count"], "Biopsy is used when the picture isn't classic.", 2)
      ]
    },
    /* ------------------------------------------------------------ 7 */
    {
      id: "07-anti-gbm",
      title: "7. Anti-GBM GN and Goodpasture's syndrome",
      description: "Epidemiology, pathophysiology, clinical findings, diagnosis, treatment and prognosis of anti-GBM glomerulonephritis.",
      cards: [
        { title: "What it is", highYield: true, html:
          "<ul><li>Autoantibody against a subtype of <b>type IV collagen</b> found only in the <b>glomerulus and alveoli</b> (standard teaching names the collagen type).</li>" +
          "<li>Rare overall, but a big share of <b>RPGN</b>; <b>the GN most likely to present as RPGN</b>.</li>" +
          "<li>Triggers in genetically susceptible people: <b>smoking</b>, <b>volatile hydrocarbons</b>, recent <b>URI</b>.</li>" +
          "<li><b>Bimodal</b>: young <b>men</b> (20s-30s) more likely to have full Goodpasture's; older <b>women</b> (50s-60s) more likely kidney-only.</li>" +
          "<li><b>Goodpasture's syndrome</b> = anti-GBM GN + <b>pulmonary hemorrhage</b>.</li></ul>" },
        { title: "Clinical findings", highYield: true, html:
          "<ul><li>Often already <b>oliguric or anuric</b>.</li>" +
          "<li>Lungs: <b>hemoptysis</b>, dyspnea, respiratory failure; CXR <b>shifting infiltrates</b>; sputum <b>hemosiderin-laden macrophages</b>; <b>iron deficiency anemia</b>.</li>" +
          "<li>Kidney: HTN, edema, nephritic proteinuria, <b>RBC casts</b>.</li>" +
          "<li><b>Normal complement</b>.</li>" +
          "<li><b>No fever, arthralgias or weight loss</b>: those suggest a vasculitis instead.</li></ul>" },
        { title: "Diagnosis and treatment", highYield: true, html:
          "<ul><li>Serum anti-GBM antibody (ELISA, Western blot), but accuracy varies.</li>" +
          "<li><b>Renal biopsy is the test of choice</b> and essential, because <b>ANCA vasculitis looks almost identical</b>. Shows <b>linear</b> IgG along the GBM.</li>" +
          "<li><b>Plasmapheresis</b> to remove circulating antibody + <b>prednisone and cyclophosphamide</b> to stop new antibody.</li>" +
          "<li>Pulmonary-renal syndrome → <b>emergent nephrology</b>; may treat <b>before</b> confirmation.</li>" +
          "<li>Mortality has fallen dramatically with treatment, but <b>early diagnosis is essential</b>. Worse with <b>oliguria</b> or very high creatinine.</li></ul>" +
          "<div class=\"box-hy\"><span class=\"lbl\">Mnemonic</span><b>Good</b>pasture = <b>G</b>BM in <b>both</b> lungs and kidneys: <b>Pl</b>asma + <b>P</b>red + <b>C</b>ytoxan (\"PPC\").</div>" }
      ],
      test: [
        q("Anti-GBM antibodies target collagen found where?", "The glomerulus and the alveoli", ["The skin and joints", "The liver and spleen", "The heart and brain"], "That shared collagen explains lung and kidney disease.", 0),
        q("What defines Goodpasture's syndrome?", "Anti-GBM GN with pulmonary hemorrhage", ["IgA deposits with purpura", "ANCA vasculitis with sinusitis", "Nephrotic syndrome with clots"], "Lung bleeding plus anti-GBM GN.", 0),
        q("Which exposure is a classic trigger of anti-GBM disease?", "Smoking or volatile hydrocarbons", ["Strep throat only", "NSAIDs", "High-protein diet"], "These injure the alveoli and expose the antigen.", 0),
        q("Which group is most likely to have full Goodpasture's syndrome?", "Young men", ["Older women", "Young children", "Older men only"], "The larger peak is men in their 20s-30s.", 0),
        q("What are complement levels in anti-GBM GN?", "Normal", ["Low C3", "Low C4", "Absent"], "Anti-GBM disease doesn't consume complement.", 1),
        q("Which sputum finding fits Goodpasture's syndrome?", "Hemosiderin-laden macrophages", ["Gram-positive diplococci", "Eosinophils", "Acid-fast bacilli"], "Macrophages eat blood from alveolar hemorrhage.", 1),
        q("Fever, arthralgias and weight loss with RPGN suggest what instead of anti-GBM?", "A vasculitis", ["Minimal change disease", "Post-strep GN", "Nothing different"], "Anti-GBM lacks systemic symptoms.", 1),
        q("What is the diagnostic test of choice for anti-GBM GN?", "Renal biopsy", ["Chest x-ray", "Serum IgA", "Urine culture"], "Biopsy separates it from ANCA vasculitis.", 2),
        q("Why is plasmapheresis used in anti-GBM disease?", "To remove circulating anti-GBM antibodies", ["To remove excess potassium", "To replace albumin", "To clear bacteria"], "Removing the antibody stops ongoing attack.", 2),
        q("Which feature predicts a poorer prognosis in anti-GBM disease?", "Oliguria at presentation", ["Young age", "Normal complement", "Early diagnosis"], "Oliguria and high creatinine mean advanced damage.", 2)
      ],
      apply: [
        q("A 27-year-old smoker has a week-long URI, then hemoptysis, BP 170/96, bilateral infiltrates, Hgb 10.5 and Cr 4.7. Most likely?", "Anti-GBM disease (Goodpasture's)", ["Community-acquired pneumonia", "IgA nephropathy", "Minimal change disease"], "Lung hemorrhage plus rapid renal failure in a young male smoker.", 1),
        q("For that patient, which initial response is right?", "Urgent nephrology, anti-GBM/ANCA testing and rapid treatment planning", ["Treat as a viral URI and observe", "Wait for biopsy before calling nephrology", "Start an outpatient ACE inhibitor only"], "Pulmonary-renal syndrome is an emergency.", 2),
        q("A confirmed anti-GBM patient needs therapy. Which regimen?", "Plasmapheresis plus prednisone and cyclophosphamide", ["Antibiotics alone", "ACE inhibitor alone", "Supportive care only"], "Remove antibody and suppress new production.", 2),
        q("A 58-year-old woman has RPGN with linear IgG on biopsy and no lung findings. Which disease?", "Anti-GBM GN without lung involvement", ["IgA vasculitis", "Membranous nephropathy", "Post-strep GN"], "Older women more often have kidney-only anti-GBM disease.", 1),
        q("A patient with hemoptysis and RPGN is positive for anti-GBM antibody. Why still biopsy?", "ANCA vasculitis gives an almost identical picture", ["The antibody test is perfect", "Biopsy is never needed", "To check for stones"], "Antibody accuracy varies and look-alikes exist.", 2)
      ]
    },
    /* ------------------------------------------------------------ 8 */
    {
      id: "08-rpgn",
      title: "8. Rapidly progressive GN",
      description: "Discuss which types of glomerulonephritis are most likely to be rapidly progressive.",
      cards: [
        { title: "RPGN in one card", highYield: true, html:
          "<ul><li><b>Rapid renal failure over weeks to a few months</b> with &gt;50% loss of nephron function; can be permanent.</li>" +
          "<li><b>Any</b> GN can become rapidly progressive.</li>" +
          "<li><b>Anti-GBM</b> is the GN <b>most likely</b> to present as RPGN.</li>" +
          "<li><b>ANCA GN</b> is the <b>most common</b> RPGN (because ANCA vasculitis is more common than anti-GBM).</li>" +
          "<li>Some adults with post-strep GN develop RPGN.</li>" +
          "<li>Biopsy: <b>crescents</b> (proliferating epithelial cells ± neutrophils) filling Bowman space in &gt;50% of glomeruli; collapsed hypocellular tuft; <b>necrosis</b> raises concern for vasculitis.</li>" +
          "<li>AKI without an obvious cause → <b>nephrology ASAP</b> and an <b>expedited biopsy</b>.</li></ul>" +
          "<div class=\"box-hy\"><span class=\"lbl\">Mnemonic</span>Most <b>L</b>ikely = <b>L</b>inear (anti-GBM). Most <b>C</b>ommon = AN<b>C</b>A. RPGN = <b>C</b>rescents.</div>" }
      ],
      test: [
        q("Over what time frame does RPGN cause renal failure?", "Weeks to a few months", ["Hours", "Many years", "Decades"], "Rapid means weeks to months.", 0),
        q("Which GN is most likely to present as RPGN?", "Anti-GBM GN", ["IgA nephropathy", "Minimal change disease", "Membranous nephropathy"], "Anti-GBM most often presents rapidly progressive.", 0),
        q("Which is the most common type of RPGN overall?", "ANCA GN", ["Anti-GBM GN", "Post-strep GN", "IgA vasculitis"], "ANCA vasculitis is simply more common than anti-GBM.", 0),
        q("What biopsy finding is common to all RPGN?", "Crescents in Bowman space", ["Foot process effacement only", "Mesangial IgA only", "Normal glomeruli"], "Proliferating cells form crescents.", 0),
        q("Can any type of GN become rapidly progressive?", "Yes", ["No, only anti-GBM", "No, only ANCA", "Only in children"], "RPGN is a course, not one disease.", 0),
        q("Necrosis within the tuft or crescent raises concern for what?", "Vasculitis", ["Minimal change disease", "Simple cyst", "Kidney stone"], "Necrotizing lesions suggest vasculitis.", 0)
      ],
      apply: [
        q("A patient's creatinine rises from 1.0 to 4.0 over three weeks with RBC casts and no clear cause. What is the key step?", "Urgent nephrology and an expedited renal biopsy", ["Repeat labs in six months", "Start a high-protein diet", "Order a KUB"], "RPGN needs a fast biopsy diagnosis.", 0),
        q("A biopsy shows crescents in 70% of glomeruli and no immune deposits. Which RPGN type?", "ANCA-associated (pauci-immune) GN", ["Anti-GBM GN", "IgA nephropathy", "Post-strep GN"], "Crescents without deposits suggest ANCA vasculitis.", 0),
        q("A biopsy shows crescents and linear IgG along the GBM. Which RPGN type?", "Anti-GBM GN", ["ANCA GN", "Lupus nephritis", "Minimal change disease"], "Linear staining is anti-GBM.", 0)
      ]
    },
    /* ------------------------------------------------------------ 9 */
    {
      id: "09-nephrotic-overview",
      title: "9. Nephrotic syndrome: causes, signs and lab derangements",
      description: "Causes of nephrotic syndrome and the pathophysiologic basis of its signs and lab derangements (edema, hyperlipidemia, low calcium, high ESR, bland urine).",
      cards: [
        { title: "Causes", highYield: true, html:
          "<ul><li><b>About 1/3 systemic disease</b>: <b>diabetes</b>, <b>amyloidosis</b>, <b>SLE</b>, HIV, HCV.</li>" +
          "<li><b>About 2/3 idiopathic</b>: <b>minimal change disease</b>, <b>membranous nephropathy</b>, <b>FSGS</b>.</li>" +
          "<li><b>Amyloidosis</b>: misfolded protein fibers in heart and kidney. AL with <b>multiple myeloma</b>; AA with chronic inflammation (RA, IBD, chronic infection); inherited/wild-type ATTR.</li>" +
          "<li><b>Diabetic nephropathy</b>: a microvascular complication; diabetics also get papillary necrosis and chronic interstitial nephritis.</li>" +
          "<li><b>HIVAN</b>: mostly young Black men, IV drug use. <b>SLE</b>: monitor closely, can worsen silently.</li></ul>" +
          "<p><b>Nephrotic range proteinuria alone</b> (no low albumin, edema or high lipids) still means glomerular disease, usually <b>FSGS from diabetes</b>, and is easier to manage.</p>" },
        { title: "Why each finding happens", highYield: true, html:
          "<table><tr><th>Finding</th><th>Why</th></tr>" +
          "<tr><td><b>Low albumin</b></td><td>Lost through the leaky GBM</td></tr>" +
          "<tr><td><b>Edema</b>, ascites, effusions</td><td>Low oncotic pressure lets fluid leave vessels; kidneys retain sodium (standard teaching for the Na part)</td></tr>" +
          "<tr><td><b>Hyperlipidemia</b></td><td>Liver makes more lipoprotein to keep oncotic pressure up; less <b>VLDL clearance</b> → accelerated CAD</td></tr>" +
          "<tr><td><b>Low total calcium</b></td><td>Less carrier albumin; <b>ionized calcium is normal</b></td></tr>" +
          "<tr><td><b>High ESR</b></td><td>More fibrinogen in plasma</td></tr>" +
          "<tr><td>Vitamin D, zinc, copper deficiency</td><td>Binding proteins lost in urine</td></tr>" +
          "<tr><td>Abnormal TFTs</td><td>Thyroxine-binding protein lost; patient usually <b>euthyroid</b></td></tr>" +
          "<tr><td>Protein-calorie malnutrition</td><td>More protein out than in; hidden by edema weight</td></tr>" +
          "<tr><td>Bland urine</td><td>Protein only: <b>no cells, no casts</b>; <b>oval fat bodies</b> with marked lipids</td></tr></table>" +
          "<div class=\"box-hy\"><span class=\"lbl\">Key point</span>Almost every nephrotic lab change = something carried by a protein was lost in the urine, or the liver overcompensated.</div>" },
        { title: "Workup", highYield: false, html:
          "<p>When the cause isn't clear: <b>ANA</b>, <b>C3/C4</b> and total complement, <b>SPEP/UPEP</b>, syphilis (RPR/VDRL), hepatitis B and C, cryoglobulins. A <b>renal biopsy</b> is needed in almost all idiopathic nephrotic syndrome.</p>" }
      ],
      test: [
        q("What fraction of nephrotic syndrome is idiopathic?", "About two thirds", ["About one tenth", "All of it", "None of it"], "Most cases are primary glomerular disease.", 0),
        q("Which three idiopathic diseases cause most nephrotic syndrome?", "Minimal change disease, membranous nephropathy, FSGS", ["PSGN, IgA nephropathy, anti-GBM", "ATN, AIN, stones", "ADPKD, simple cysts, VUR"], "These are the three most common primary types.", 0),
        q("AL amyloidosis is associated with what?", "Multiple myeloma", ["Rheumatoid arthritis", "Strep infection", "Celiac disease"], "AL comes from light chains.", 0),
        q("Why does hyperlipidemia develop in nephrotic syndrome?", "The liver makes more lipoprotein to keep oncotic pressure up and VLDL clearance falls", ["Patients eat more fat", "Lipids leak into the blood from urine", "Insulin deficiency"], "It's a compensation for low oncotic pressure.", 1),
        q("Why is total calcium low in nephrotic syndrome?", "Less carrier albumin; ionized calcium is normal", ["Vitamin D toxicity", "Hyperparathyroidism", "Calcium lost in stool"], "Bound calcium falls with albumin.", 1),
        q("Why is the ESR elevated in nephrotic syndrome?", "Increased fibrinogen", ["Anemia only", "Infection always", "Low globulins"], "Plasma protein changes raise the ESR.", 1),
        q("Why are TFTs abnormal in nephrotic syndrome?", "Thyroxine-binding protein is lost; the patient is usually euthyroid", ["True hypothyroidism", "Thyroid antibodies", "Iodine excess"], "Binding protein loss lowers total T4.", 1),
        q("What does the urinalysis show in nephrotic syndrome?", "Protein with no cells or casts; maybe oval fat bodies", ["RBC casts and many RBCs", "WBC casts and bacteria", "Hexagonal crystals"], "The nephrotic sediment is bland.", 1),
        q("What hides protein-calorie malnutrition in nephrotic patients?", "Weight gain from edema", ["High albumin", "Obesity always", "Low lipids"], "Edema masks lost muscle.", 1),
        q("Which test is needed in almost all idiopathic nephrotic syndrome?", "Renal biopsy", ["Cystoscopy", "KUB", "Renal angiogram"], "Biopsy identifies the type.", 2)
      ],
      apply: [
        q("A patient has 7 g/day proteinuria, albumin 1.8, leg edema and high LDL. Which pair of mechanisms explains this?", "Low oncotic pressure with renal sodium retention, and altered lipid synthesis and clearance", ["Red cell destruction and hemoglobin filtration", "Excess albumin synthesis and faster lipid clearance", "Water loss from all nephrons with no protein changes"], "Protein loss drives both edema and hyperlipidemia.", 1),
        q("A nephrotic patient has total calcium 7.6 and albumin 2.0 but no symptoms. What do you expect the ionized calcium to be?", "Normal", ["Very low", "Very high", "Zero"], "Only the albumin-bound fraction falls.", 1),
        q("A nephrotic patient has a low total T4 and normal TSH and feels fine. What is going on?", "Loss of thyroxine-binding protein; euthyroid", ["Primary hypothyroidism needing levothyroxine", "Thyroid storm", "Pituitary failure"], "Total T4 falls with its carrier.", 1),
        q("A 62-year-old with heart failure and nephrotic syndrome has an abnormal SPEP. Which cause should you think of?", "AL amyloidosis from myeloma", ["Minimal change disease", "Post-strep GN", "IgA vasculitis"], "Amyloid targets heart and kidney; AL comes from myeloma.", 0),
        q("A long-standing diabetic has 3.5 g/day protein but normal albumin, no edema and normal lipids. How is this described?", "Nephrotic range proteinuria without nephrotic syndrome", ["Full nephrotic syndrome", "Nephritic syndrome", "Microalbuminuria"], "Heavy protein alone, often FSGS from diabetes.", 0)
      ]
    },
    /* ------------------------------------------------------------ 10 */
    {
      id: "10-minimal-change",
      title: "10. Minimal change disease",
      description: "Epidemiology, pathophysiology, associations, clinical picture, treatment and prognosis of minimal change disease.",
      cards: [
        { title: "Minimal change disease (nil disease)", highYield: true, html:
          "<ul><li>Autoantibodies injure the <b>podocyte foot processes</b> and the slit diaphragm.</li>" +
          "<li><b>Light microscopy looks normal</b> (hence the name); <b>electron microscopy</b> shows <b>foot process effacement</b>; little immune deposit.</li>" +
          "<li>Functional, <b>no scarring</b> → usually <b>reversible</b>.</li>" +
          "<li><b>The</b> cause of nephrotic syndrome in <b>young children</b> (boys more); a smaller share of adult cases.</li>" +
          "<li>Idiopathic, after a <b>URI</b>, <b>paraneoplastic (Hodgkin lymphoma)</b>, or <b>NSAIDs</b>.</li>" +
          "<li>Full nephrotic syndrome: infection (especially gram-positive), clots, severe lipids, malnutrition; AKI is rare. More hematuria and HTN = poorer prognosis.</li></ul>" +
          "<p><b>Treatment: prednisone</b> (drug of choice) until weeks after remission; adults need longer. Some become <b>steroid resistant</b>. Most adults <b>relapse</b> and need more courses, but <b>ESRD is rare</b>.</p>" +
          "<div class=\"box-hy\"><span class=\"lbl\">Mnemonic</span>\"<b>Nil</b> on light, <b>flat feet</b> on EM, <b>steroids</b> fix it.\"</div>" }
      ],
      test: [
        q("Which part of the glomerulus is injured in minimal change disease?", "Podocyte foot processes", ["Mesangium", "Bowman's capsule", "Afferent arteriole"], "Foot processes flatten (efface).", 0),
        q("What does light microscopy show in minimal change disease?", "Nearly normal glomeruli", ["Crescents", "Thickened GBM with spikes", "Segmental scars"], "The changes are only seen on EM.", 0),
        q("What is the most common cause of nephrotic syndrome in young children?", "Minimal change disease", ["Membranous nephropathy", "FSGS", "Diabetic nephropathy"], "It causes most childhood nephrotic syndrome.", 0),
        q("Which malignancy is linked to minimal change disease?", "Hodgkin lymphoma", ["Lung cancer", "Colon cancer", "Renal cell carcinoma"], "MCD can be paraneoplastic with Hodgkin lymphoma.", 0),
        q("Which drug class can cause minimal change disease?", "NSAIDs", ["ACE inhibitors", "Statins", "Loop diuretics"], "NSAIDs are a listed cause.", 0),
        q("What is the drug of choice for minimal change disease?", "Prednisone", ["Cyclophosphamide", "Plasmapheresis", "Rituximab"], "MCD is steroid responsive.", 0),
        q("Why is minimal change disease usually reversible?", "The injury is functional and doesn't scar", ["It is caused by a virus that clears", "The kidney regrows podocytes quickly", "It only affects one kidney"], "No scar means recovery is possible.", 0),
        q("What is the long-term outlook of minimal change disease in adults?", "Relapses are common but ESRD is rare", ["Most reach ESRD", "Never relapses", "Always steroid resistant"], "It relapses but rarely destroys the kidney.", 0)
      ],
      apply: [
        q("A 4-year-old boy has puffy eyes and 6 g/day protein after a cold; UA has no RBCs. Most likely diagnosis?", "Minimal change disease", ["Post-strep GN", "IgA nephropathy", "Membranous nephropathy"], "Nephrotic syndrome in a young child is usually MCD.", 0),
        q("What is the first treatment for that child?", "Oral prednisone", ["Renal biopsy before anything", "Cyclophosphamide", "Plasmapheresis"], "Children are treated with steroids first (standard teaching: biopsy only if they fail).", 0),
        q("A 25-year-old with new nephrotic syndrome also has night sweats and a neck mass. What should you look for?", "Hodgkin lymphoma causing minimal change disease", ["IgA vasculitis", "Strep pharyngitis", "Kidney stones"], "MCD can be a paraneoplastic syndrome.", 0),
        q("A man taking daily naproxen develops nephrotic syndrome; biopsy light microscopy is normal. What do you do first?", "Stop the NSAID", ["Add another NSAID", "Start plasmapheresis", "Nothing"], "NSAIDs cause minimal change disease.", 0)
      ]
    },
    /* ------------------------------------------------------------ 11 */
    {
      id: "11-fsgs",
      title: "11. Focal segmental glomerulosclerosis (FSGS)",
      description: "Pathophysiology, primary vs secondary FSGS, clinical picture, treatment and prognosis.",
      cards: [
        { title: "FSGS", highYield: true, html:
          "<ul><li>Podocyte injury causes <b>detachment and loss</b>. Podocytes <b>can't divide</b> → <b>bare GBM</b> → <b>permanent scarring</b>.</li>" +
          "<li>Biopsy: <b>segmental</b> sclerosis and collapse in <b>some</b> glomeruli.</li>" +
          "<li>Common in <b>Black patients</b>.</li>" +
          "<li>Nephrotic with <b>some nephritic features</b>: most have microscopic hematuria, many are hypertensive.</li></ul>" +
          "<table><tr><th></th><th>Primary FSGS</th><th>Secondary FSGS</th></tr>" +
          "<tr><th>Cause</th><td>Circulating factors (antibodies)</td><td><b>Diabetes</b>, HIV, VUR, prior glomerular injury, <b>massive obesity</b></td></tr>" +
          "<tr><th>Course</th><td><b>Rapid</b> decline, full nephrotic syndrome likely</td><td><b>Gradual</b> over years; nephrotic-range protein but rarely full syndrome</td></tr>" +
          "<tr><th>Treat</th><td><b>High-dose steroids</b> then a long taper; about half remit</td><td>Supportive care, <b>weight loss</b>, <b>ACE inhibitor or ARB</b></td></tr></table>" +
          "<div class=\"box-hy\"><span class=\"lbl\">Key point</span>MCD = flattened podocytes (reversible). FSGS = <b>lost</b> podocytes (scar, permanent).</div>" }
      ],
      test: [
        q("Why is FSGS damage permanent?", "Podocytes detach and can't divide, leaving scarred bare GBM", ["The mesangium proliferates", "Crescents form", "Cysts replace the cortex"], "Lost podocytes are not replaced.", 0),
        q("What does a biopsy show in FSGS?", "Segmental sclerosis in some glomeruli", ["Normal light microscopy", "Diffuse crescents", "Linear IgG"], "Focal and segmental scarring names it.", 0),
        q("Which condition commonly causes secondary FSGS?", "Diabetes", ["Strep throat", "Hodgkin lymphoma", "Celiac disease"], "Secondary FSGS is commonly diabetic.", 0),
        q("Which nephritic feature is common in FSGS?", "Microscopic hematuria", ["RBC casts in all", "Low C3", "Cola urine in all"], "Most FSGS patients have microscopic hematuria.", 0),
        q("How is primary FSGS treated?", "High-dose steroids with a long taper", ["Weight loss alone", "Antibiotics", "Plasmapheresis only"], "Primary FSGS is steroid treated.", 0),
        q("How is secondary FSGS treated?", "Supportive care, weight loss and an ACE inhibitor or ARB", ["High-dose steroids", "Cyclophosphamide", "Plasmapheresis"], "Treat the cause and lower glomerular pressure.", 0),
        q("Which FSGS type progresses gradually over years?", "Secondary", ["Primary", "Both equally fast", "Neither progresses"], "Secondary FSGS declines slowly.", 0)
      ],
      apply: [
        q("A Black man with HIV has nephrotic-range proteinuria, hematuria and hypertension. Which glomerular disease is likely?", "FSGS", ["Minimal change disease", "IgA vasculitis", "Post-strep GN"], "HIV causes FSGS (HIVAN).", 0),
        q("A man with BMI 52 and diabetes has 4 g/day protein, normal albumin and slowly rising creatinine. Which FSGS and what treatment?", "Secondary FSGS: weight loss and ACE inhibitor or ARB", ["Primary FSGS: high-dose steroids", "Minimal change disease: prednisone", "Anti-GBM: plasmapheresis"], "Obesity and diabetes cause secondary FSGS.", 0),
        q("A 30-year-old has full nephrotic syndrome with rapid GFR decline; biopsy shows segmental scars and no secondary cause. Treatment?", "High-dose steroids with a long taper", ["ACE inhibitor alone", "Weight loss", "Observation"], "Primary FSGS is treated with steroids.", 0),
        q("Why might a child with nephrotic syndrome not respond to steroids, unlike classic minimal change disease?", "It may be FSGS with podocyte loss and scarring", ["Steroids never work in children", "The dose was too high", "It is always PSGN"], "Steroid resistance raises concern for FSGS (standard teaching).", 0)
      ]
    },
    /* ------------------------------------------------------------ 12 */
    {
      id: "12-membranous",
      title: "12. Membranous nephropathy",
      description: "Epidemiology, pathophysiology, secondary causes, clinical picture, diagnosis, treatment and prognosis of membranous nephropathy.",
      cards: [
        { title: "Membranous nephropathy", highYield: true, html:
          "<ul><li><b>Leading cause of nephrotic syndrome in non-diabetic adults</b>; adults over 30, most often <b>50-70</b>.</li>" +
          "<li><b>Primary</b> (most): autoantibody to the <b>phospholipase A2 receptor (PLA2R)</b> on the podocyte → immune attack → GBM damage.</li>" +
          "<li>Biopsy: immune deposits in capillary walls, <b>thickened GBM</b>, <b>no hypercellularity</b>.</li>" +
          "<li><b>Secondary</b> causes: <b>cancers</b> (lung, GI), <b>infections</b> (HBV, endocarditis, syphilis), <b>autoimmune</b> (SLE, thyroiditis, MCTD), <b>drugs</b> (NSAIDs, captopril, gold, penicillamine).</li>" +
          "<li>Insidious nephrotic syndrome; <b>normal BP and GFR</b> in most; AKI rare.</li>" +
          "<li>Diagnosis: <b>serum anti-PLA2R</b> can make it <b>without a biopsy</b> in a suggestive case.</li>" +
          "<li>Over 50: check age-appropriate <b>cancer screening</b>. Highest risk of <b>renal vein thrombosis</b>.</li>" +
          "<li>Treatment by risk (24-hour protein, creatinine clearance): low risk = <b>ACE inhibitor/ARB</b>, follow protein, treat BP and lipids; moderate/high = add <b>immunosuppression</b>.</li></ul>" +
          "<div class=\"box-hy\"><span class=\"lbl\">Mnemonic</span><b>M</b>embranous = <b>M</b>iddle-aged, <b>M</b>alignancy, <b>M</b>edications, and the <b>M</b>ost clots (renal vein).</div>" }
      ],
      test: [
        q("What is the leading cause of nephrotic syndrome in non-diabetic adults?", "Membranous nephropathy", ["Minimal change disease", "IgA nephropathy", "Post-strep GN"], "Membranous leads in adults without diabetes.", 0),
        q("What antigen do autoantibodies target in primary membranous nephropathy?", "Phospholipase A2 receptor (PLA2R) on the podocyte", ["Type IV collagen in the GBM", "Neutrophil granules", "Double-stranded DNA"], "Anti-PLA2R defines primary membranous.", 0),
        q("What does a membranous biopsy show?", "Thickened GBM with immune deposits and no hypercellularity", ["Crescents", "Normal light microscopy", "Mesangial IgA"], "The membrane thickens without proliferation.", 0),
        q("Which malignancies are linked to membranous nephropathy?", "Lung and GI cancers", ["Hodgkin lymphoma only", "Melanoma only", "Leukemia only"], "Solid tumors cause secondary membranous.", 0),
        q("Which drug can cause membranous nephropathy?", "Captopril", ["Metoprolol", "Furosemide", "Atorvastatin"], "NSAIDs, captopril, gold and penicillamine are culprits.", 0),
        q("Which infection is linked to membranous nephropathy?", "Hepatitis B", ["Influenza", "Strep pharyngitis", "C. difficile"], "HBV, endocarditis and syphilis cause it.", 0),
        q("What are BP and GFR like in most membranous patients?", "Normal", ["Severely high BP and anuria", "Always low BP", "Always rapidly falling GFR"], "Most have a pure nephrotic picture.", 0),
        q("Which nephrotic disease carries the highest risk of renal vein thrombosis?", "Membranous nephropathy", ["Minimal change disease", "FSGS", "Diabetic nephropathy"], "Membranous is the classic clotting one.", 0)
      ],
      apply: [
        q("A 60-year-old man has insidious nephrotic syndrome, normal BP and a positive serum anti-PLA2R. Is a biopsy required?", "Not necessarily: anti-PLA2R can make the diagnosis in a suggestive case", ["Yes, always before anything", "No, and no treatment needed", "Only after dialysis"], "The serologic test can replace biopsy.", 0),
        q("A 64-year-old with new membranous nephropathy has never had a colonoscopy. What should you arrange?", "Age-appropriate cancer screening", ["Nothing more", "Strep culture", "Brain MRI"], "Older membranous patients have more neoplasms.", 0),
        q("A membranous patient with severe nephrotic syndrome develops sudden flank pain, hematuria and rising creatinine. What complication?", "Renal vein thrombosis", ["Cystitis", "Simple cyst", "Post-strep GN"], "Membranous has the highest renal vein thrombosis risk.", 0),
        q("A low-risk membranous patient has modest proteinuria and normal kidney function. Which plan?", "ACE inhibitor or ARB, follow 24-hour protein, treat BP and lipids", ["Cyclophosphamide now", "Plasmapheresis", "Nephrectomy"], "Low risk gets supportive therapy only.", 0),
        q("A woman with lupus develops nephrotic syndrome with a thickened GBM and no proliferation. Which pattern?", "Secondary membranous nephropathy", ["Minimal change disease", "Anti-GBM GN", "IgA nephropathy"], "SLE is an autoimmune cause of membranous.", 0)
      ]
    },
    /* ------------------------------------------------------------ 13 */
    {
      id: "13-infection-clotting",
      title: "13. Why nephrotic and nephritic patients get infections and clots",
      description: "Describe why patients with nephritic and especially those with nephrotic syndrome are immunosuppressed and hypercoagulable, and how the hypercoagulable state is managed.",
      cards: [
        { title: "Immunosuppressed", highYield: true, html:
          "<ul><li><b>Immunoglobulins and complement are lost in the urine</b>.</li>" +
          "<li>Higher risk of infection, especially <b>pneumococcus</b> (and gram-positives) → <b>vaccinate</b>.</li>" +
          "<li>Many treatments (steroids, cytotoxic drugs) add more immunosuppression (standard teaching).</li></ul>" },
        { title: "Hypercoagulable", highYield: true, html:
          "<ul><li>Arterial and venous clots: <b>DVT</b> and <b>renal vein thrombosis</b>.</li>" +
          "<li>Why (standard teaching): <b>antithrombin III and other anticoagulant proteins are lost</b> in the urine, while the liver makes <b>more clotting factors and fibrinogen</b>; plus hemoconcentration.</li>" +
          "<li>Risk is significant when <b>albumin &lt;2 g/dL</b>, highest in <b>membranous</b>.</li>" +
          "<li><b>Renal vein thrombosis</b>: needs a high index of suspicion: <b>flank pain, hematuria, AKI</b>.</li></ul>" +
          "<table><tr><th>Situation</th><th>Anticoagulation</th></tr>" +
          "<tr><td>Any thrombosis</td><td>At least 3-6 months, or until the nephrotic syndrome is controlled, <b>whichever is longer</b></td></tr>" +
          "<tr><td><b>Renal vein thrombosis</b> or recurrent clots</td><td><b>Indefinite</b></td></tr>" +
          "<tr><td>New nephrotic syndrome, high risk</td><td>Consider <b>prophylaxis</b> in the first six months</td></tr></table>" }
      ],
      test: [
        q("Why are nephrotic patients prone to infection?", "Immunoglobulins and complement are lost in the urine", ["They have too many neutrophils", "They are always on antibiotics", "Their urine is alkaline"], "Protective proteins leak out.", 0),
        q("Which vaccine is especially important in nephrotic syndrome?", "Pneumococcal", ["Yellow fever", "Rabies", "Typhoid"], "They are susceptible to pneumococcus.", 0),
        q("Below what serum albumin does hypercoagulability become significant?", "2 g/dL", ["4 g/dL", "5 g/dL", "6 g/dL"], "The deck uses albumin under 2 g/dL.", 1),
        q("How does renal vein thrombosis present?", "Flank pain, hematuria and AKI", ["Painless jaundice", "Chest pain and fever", "Headache and vision loss"], "Clot in the renal vein congests the kidney.", 1),
        q("How long is anticoagulation after a clot in nephrotic syndrome?", "At least 3-6 months or until the syndrome is controlled, whichever is longer", ["One week", "Only while in hospital", "Never needed"], "Risk lasts as long as the protein leak.", 1),
        q("Which patients need indefinite anticoagulation?", "Those with renal vein thrombosis or recurrent clots", ["All children with MCD", "Everyone with microalbuminuria", "No one"], "These carry the highest recurrence risk.", 1),
        q("Why are nephrotic patients hypercoagulable?", "Urinary loss of anticoagulant proteins like antithrombin III with more liver clotting factor production", ["Too many platelets from the spleen", "Vitamin K excess", "Low fibrinogen"], "Anticoagulants leak out while procoagulants rise (standard teaching).", 1)
      ],
      apply: [
        q("A child with nephrotic syndrome develops fever and peritonitis. Which organism is classic?", "Streptococcus pneumoniae", ["E. coli only", "Candida", "Mycobacterium tuberculosis"], "Lost immunoglobulins raise pneumococcal risk.", 0),
        q("A patient with new membranous nephropathy and albumin 1.6 has no clots yet. What should you consider?", "Prophylactic anticoagulation for the first six months", ["Nothing, clots are rare", "Aspirin only after a clot", "Platelet transfusion"], "High-risk new nephrotics may get prophylaxis.", 1),
        q("A nephrotic patient has renal vein thrombosis. How long is anticoagulation?", "Indefinitely", ["Two weeks", "Until discharge", "Three days"], "Renal vein thrombosis needs indefinite treatment.", 1),
        q("A nephrotic patient on steroids has a swollen, painful calf. What is the likely problem?", "DVT from the hypercoagulable state", ["Steroid myopathy only", "Gout", "Cellulitis only"], "Nephrotic patients clot in veins.", 1)
      ]
    },
    /* ------------------------------------------------------------ 14 */
    {
      id: "14-management-prognosis",
      title: "14. Management and prognosis of each etiology",
      description: "Formulate the general management strategies for each etiology of nephritic and nephrotic syndrome and review the prognosis of each with regards to severity and chance of full recovery.",
      cards: [
        { title: "General nephrotic management", highYield: true, html:
          "<ul><li><b>Salt restriction</b>: essential for edema.</li>" +
          "<li><b>Diuretics</b>: loops and thiazides are <b>protein bound</b>, so with low albumin patients need <b>larger than usual doses</b>.</li>" +
          "<li>Protein restriction only in rare cases.</li>" +
          "<li>Hyperlipidemia: diet and exercise help little → <b>aggressive statins</b>.</li>" +
          "<li>RAAS blockade (and SGLT2 inhibitors) for proteinuria; anticoagulation as needed; vaccinate.</li></ul>" },
        { title: "Each disease at a glance", highYield: true, html:
          "<table><tr><th>Disease</th><th>Treatment</th><th>Prognosis</th></tr>" +
          "<tr><td><b>PSGN</b></td><td>Supportive: antibiotics, salt/fluid restriction, diuretics, antihypertensives; <b>no steroids</b></td><td>Children excellent; adults often CKD, about half recover fully</td></tr>" +
          "<tr><td><b>IgA nephropathy</b></td><td>ACEI/ARB → + SGLT2i → steroids or immunosuppressant</td><td>A third remit; some progress to ESRD; worst sign protein &gt;1 g/day</td></tr>" +
          "<tr><td><b>IgA vasculitis</b></td><td>OTC pain control; nephrology if kidney involved</td><td>Most recover fully; a third recur, milder</td></tr>" +
          "<tr><td><b>Anti-GBM</b></td><td><b>Plasmapheresis + prednisone + cyclophosphamide</b>, emergently</td><td>Much better with early treatment; worse with oliguria/high creatinine</td></tr>" +
          "<tr><td><b>Minimal change</b></td><td><b>Prednisone</b></td><td>Relapses common, ESRD rare</td></tr>" +
          "<tr><td><b>FSGS</b></td><td>Primary: high-dose steroids. Secondary: ACEI/ARB, weight loss</td><td>About half of primary remit; scarring is permanent</td></tr>" +
          "<tr><td><b>Membranous</b></td><td>ACEI/ARB ± immunosuppression by risk</td><td>Risk stratified by protein and creatinine clearance</td></tr></table>" }
      ],
      test: [
        q("Why do nephrotic patients need larger diuretic doses?", "Loops and thiazides are protein bound and albumin is low", ["They are resistant to all drugs", "The kidneys are absent", "Diuretics are excreted in stool"], "Less albumin carries less drug to the tubule.", 0),
        q("How is nephrotic hyperlipidemia treated?", "Aggressive statin therapy", ["Diet alone", "Fish oil only", "No treatment"], "Diet and exercise help little.", 0),
        q("What is essential for nephrotic edema?", "Salt restriction", ["High salt diet", "Fluid loading", "Potassium supplements"], "Sodium drives the edema.", 0),
        q("Which GN is treated with plasmapheresis?", "Anti-GBM GN", ["Minimal change disease", "PSGN", "IgA vasculitis"], "Plasmapheresis removes anti-GBM antibody.", 1),
        q("Which disease has the best chance of full recovery in children?", "Post-strep GN", ["Anti-GBM GN", "Primary FSGS", "ADPKD"], "Children with PSGN recover fully.", 1),
        q("Which nephrotic disease relapses often but rarely causes ESRD?", "Minimal change disease", ["Primary FSGS", "Anti-GBM GN", "ADPKD"], "MCD is reversible.", 1)
      ],
      apply: [
        q("A nephrotic patient's edema doesn't respond to usual-dose furosemide; albumin is 1.7. Why?", "Low albumin reduces delivery of the protein-bound diuretic", ["Furosemide doesn't work in kidney disease", "She is dehydrated", "She has a loop of Henle defect"], "Higher doses are needed.", 0),
        q("A nephrotic patient has LDL 240 despite diet changes. What next?", "Start an aggressive statin", ["Wait for remission only", "Fish oil alone", "Stop all fat intake"], "Statins are the treatment.", 0),
        q("Which patient most needs emergent treatment before a biopsy result?", "A young man with hemoptysis and rapidly rising creatinine", ["A child with mild hematuria after a URI", "A diabetic with microalbuminuria", "An adult with a simple cyst"], "Pulmonary-renal syndrome can't wait.", 1),
        q("Which steroid use is NOT supported by the deck?", "Steroids for post-strep GN", ["Prednisone for minimal change disease", "Steroids for primary FSGS", "Steroids plus cyclophosphamide for anti-GBM"], "PSGN steroids have no demonstrated benefit.", 1)
      ]
    },
    /* ------------------------------------------------------------ 15 */
    {
      id: "15-acute-interstitial-nephritis",
      title: "15. Acute interstitial nephritis",
      description: "Discuss the etiologies, physical exam and laboratory findings, and management of acute interstitial nephritis. Describe how AIN caused by NSAIDs differs from the usual clinical picture.",
      cards: [
        { title: "Causes", highYield: true, html:
          "<ul><li><b>Drugs</b> (most), autoimmune/systemic disease, infection, idiopathic.</li>" +
          "<li>Any drug can do it; top classes: <b>antibiotics</b> (penicillins, cephalosporins, sulfa, quinolones), <b>PPIs</b>, <b>NSAIDs</b>; also diuretics, allopurinol, anticonvulsants, H2 blockers, mesalamine.</li>" +
          "<li>Immunologic: lupus, sarcoidosis, ANCA vasculitis. Infection: bacterial (with obstruction or reflux), viral (CMV, hantavirus, HIV, HBV), fungal, parasitic. <b>Acute transplant rejection</b>.</li>" +
          "<li>Pathology: <b>interstitial edema</b>, PMN infiltrate, tubular cell necrosis.</li></ul>" },
        { title: "Presentation and how NSAID/PPI AIN differs", highYield: true, html:
          "<table><tr><th></th><th>Usual drug AIN (e.g. beta-lactams)</th><th><b>NSAID or PPI AIN</b></th></tr>" +
          "<tr><th>Timing</th><td><b>7-14 days</b> after starting (days if already sensitized)</td><td><b>Weeks to months</b> of use</td></tr>" +
          "<tr><th>Allergic triad</th><td><b>Fever, rash, eosinophilia</b> (still uncommon overall); most classic with <b>methicillin</b>/beta-lactams</td><td><b>Rare</b>: no fever, rash or eosinophilia</td></tr></table>" +
          "<p>Labs (standard teaching): rising creatinine, <b>sterile pyuria</b>, <b>WBC casts</b>, urine eosinophils. Infection, autoimmune and idiopathic AIN show the features of the <b>underlying disease</b>, not the triad.</p>" +
          "<div class=\"box-hy\"><span class=\"lbl\">Key point</span>A normal eosinophil count does <b>not</b> rule out AIN, especially on an NSAID or PPI.</div>" },
        { title: "DRESS and treatment", highYield: true, html:
          "<p><b>DRESS</b> (Drug Rash with Eosinophilia and Systemic Symptoms): same drugs, same timing, but <b>systemic and can be fatal</b>. Any drug-induced AIN or allergic triad → <b>look for DRESS</b>.</p>" +
          "<p><b>Treatment:</b> <b>stop the offending drug</b> promptly (or treat the underlying disease) and <b>document the allergy</b>. Usually enough. If no improvement → trial of <b>high-dose steroids</b> with a taper. Supportive care meanwhile, including <b>dialysis</b> if needed.</p>" }
      ],
      test: [
        q("What is the most common cause of acute interstitial nephritis?", "Drugs", ["Infections", "Autoimmune disease", "Idiopathic"], "Drugs cause most AIN.", 0),
        q("Which drug class is the most common cause of drug-induced AIN?", "Antibiotics", ["Statins", "Beta blockers", "Insulin"], "Penicillins, cephalosporins, sulfa and quinolones lead.", 0),
        q("Which acid-suppressing drug class commonly causes AIN?", "Proton pump inhibitors", ["Antacids", "Sucralfate", "Simethicone"], "PPIs are a major cause.", 0),
        q("How soon after starting a typical drug does AIN appear?", "7-14 days", ["Within hours", "After years", "Only after stopping"], "Hypersensitivity takes about one to two weeks.", 1),
        q("What is the allergic triad of drug-induced AIN?", "Fever, rash and eosinophilia", ["Fever, flank pain and hematuria", "Rash, arthritis and abdominal pain", "Edema, proteinuria and hyperlipidemia"], "It signals a hypersensitivity reaction.", 1),
        q("Which drugs most often give the classic allergic triad?", "Methicillin and other beta-lactams", ["NSAIDs", "PPIs", "Statins"], "Beta-lactams give the classic picture.", 1),
        q("How does NSAID-induced AIN differ from the usual picture?", "It starts after weeks to months and rarely has the allergic triad", ["It starts within hours with high fever", "It always causes a rash", "It never causes AKI"], "NSAIDs and PPIs are the exceptions.", 1),
        q("Which systemic drug reaction must you look for in drug-induced AIN?", "DRESS", ["Stevens-Johnson only after years", "Serotonin syndrome", "Malignant hyperthermia"], "DRESS shares the drugs and timing and can be fatal.", 2),
        q("What is the first treatment of drug-induced AIN?", "Stop the offending drug", ["Start antibiotics", "Plasmapheresis", "Increase the dose"], "Removing the trigger usually suffices.", 2)
      ],
      apply: [
        q("A 58-year-old on a PPI for 8 weeks has new AKI and sterile pyuria but no rash, fever or eosinophilia. What is right?", "AIN remains possible: review and stop suspect drugs and evaluate the AKI", ["Normal eosinophils exclude AIN", "This is nephrotic syndrome", "Start long-term antibiotics"], "PPI AIN rarely shows the triad.", 1),
        q("Ten days into nafcillin, a patient has fever, a diffuse rash, eosinophilia and rising creatinine. Diagnosis?", "Drug-induced acute interstitial nephritis", ["Post-strep GN", "Minimal change disease", "Pyelonephritis"], "Beta-lactam plus the allergic triad and AKI.", 1),
        q("For that patient, what is the next step besides stopping nafcillin?", "Look for DRESS and document the allergy", ["Restart nafcillin at a lower dose", "Order a KUB", "Begin plasmapheresis"], "The triad can be part of a fatal systemic reaction.", 2),
        q("The drug was stopped a week ago and creatinine is still rising. What next?", "A trial of high-dose steroids with a taper", ["Restart the drug", "Nephrectomy", "Nothing"], "Steroids are tried when stopping the drug isn't enough.", 2),
        q("A man on ibuprofen for months has slowly rising creatinine, sterile pyuria and WBC casts, no fever. Likely cause?", "NSAID-induced AIN", ["Post-strep GN", "Anti-GBM disease", "Simple renal cyst"], "NSAID AIN starts late without the triad.", 1)
      ]
    },
    /* ------------------------------------------------------------ 16 */
    {
      id: "16-chronic-tubulointerstitial",
      title: "16. Chronic tubulointerstitial disease",
      description: "Summarize the most common causes of chronic tubulointerstitial disease (obstructive uropathy, vesicoureteral reflux, analgesics, heavy metals), the population most likely to be affected, and the diagnosis and management of each.",
      cards: [
        { title: "What all chronic TI disease shares", highYield: true, html:
          "<ul><li><b>Polyuria</b>: tubules can't concentrate → dehydration, <b>sodium wasting</b>.</li>" +
          "<li><b>Hyperkalemia</b>: distal tubules are <b>aldosterone resistant</b>.</li>" +
          "<li><b>Hyperchloremic (non-gap) RTA</b>: less ammonia, can't acidify distally, proximal bicarbonate wasting.</li>" +
          "<li>UA nonspecific: proteinuria <b>&lt;2 g/day</b> (proximal tubule can't reabsorb filtered protein), <b>broad waxy casts</b>.</li>" +
          "<li>Treat the underlying cause; biopsy fibrosis predicts recovery; once fibrosis is significant, progression to ESRD.</li>" +
          "<li>Main US causes: <b>obstructive uropathy, VUR, analgesics</b> (heavy metals are rare now). Others: lithium, cyclosporine, tacrolimus, SLE, Sjögren, sarcoid, myeloma, hypercalcemia, hypokalemia, Alport.</li></ul>" },
        { title: "Obstructive uropathy", highYield: true, html:
          "<ul><li>Causes: <b>prostate disease</b> (men), <b>ureteral stones</b>, cervical, colon or bladder cancer, <b>retroperitoneal tumors or fibrosis</b>.</li>" +
          "<li>Urine output <b>alternates between polyuria and oliguria</b>; HTN and CKD.</li>" +
          "<li>BPH or stones → <b>Foley</b> to drain, treat the cause. Pelvic tumor → <b>ureteral stent</b> by cystoscopy.</li>" +
          "<li><b>Retroperitoneal fibrosis</b>: ureters encased in fibrous tissue; mostly idiopathic; secondary to <b>ergot drugs, bromocriptine, beta blockers</b>, biologics, cancers. Diagnose with <b>contrast CT + CT-guided biopsy</b>. Primary: <b>steroids</b>, tamoxifen, immunosuppressants. Secondary: treat the cause + steroids.</li></ul>" },
        { title: "Vesicoureteral reflux", highYield: true, html:
          "<ul><li>Urine flows <b>backward</b> from bladder to kidney on voiding (incompetent UVJ valve) → inflammation → <b>fibrosis</b> → can reach ESRD.</li>" +
          "<li>A <b>childhood</b> disorder; most damage <b>before age 5</b>. More in white children and <b>redheads</b>; boys as neonates, then <b>girls</b> after age 1.</li>" +
          "<li>Suspect with <b>febrile or recurrent UTIs</b>, or a young adult with HTN, CKD and past UTIs.</li>" +
          "<li><b>VCUG</b> (voiding cystourethrogram) is the study of choice in selected patients: contrast in the bladder, watch for reflux while voiding.</li>" +
          "<li>Keep them <b>infection-free</b>: family education, <b>prophylactic antibiotics</b> (TMP-SMX, amoxicillin, nitrofurantoin) for high risk.</li>" +
          "<li>Young children and mild reflux often <b>outgrow</b> it → conservative. <b>Adolescents</b> rarely do → consider <b>surgery</b>.</li></ul>" },
        { title: "Analgesic nephropathy and heavy metals", highYield: true, html:
          "<ul><li>Large amounts of analgesics for years, especially <b>combination pills</b> (acetaminophen with narcotics or caffeine; ASA, NSAIDs). More in <b>women</b>.</li>" +
          "<li>Drugs concentrate at the <b>papillary tip</b> → inflammation and <b>papillary necrosis</b> with sloughing.</li>" +
          "<li>Hematuria, mild proteinuria, polyuria, anemia, <b>sterile pyuria</b>. Less common now that combination pills are limited.</li>" +
          "<li><b>Heavy metals</b> (lead, cadmium, mercury, bismuth): fibrosis; HTN with <b>hyperuricemia/gout</b>; hypercalciuria and stones. Rare in the US.</li></ul>" }
      ],
      test: [
        q("Why do chronic tubulointerstitial patients have polyuria?", "Damaged tubules can't concentrate urine", ["Too much ADH", "High glucose", "Too much salt intake"], "Concentrating ability lives in the tubules.", 0),
        q("Why does hyperkalemia occur in chronic tubulointerstitial disease?", "Distal tubules are aldosterone resistant", ["Too much potassium intake", "Hemolysis", "Low insulin"], "Without aldosterone action, K isn't secreted.", 0),
        q("Which acid-base disorder is typical of chronic tubulointerstitial disease?", "Hyperchloremic renal tubular acidosis", ["Anion gap acidosis from lactate", "Metabolic alkalosis", "Respiratory acidosis"], "Tubules can't make ammonia or acidify urine.", 0),
        q("How much protein is typical in chronic tubulointerstitial disease?", "Less than 2 g/day", ["More than 3.5 g/day", "Over 10 g/day", "None ever"], "The proximal tubule just fails to reabsorb filtered protein.", 0),
        q("What urine output pattern suggests obstructive uropathy?", "Alternating polyuria and oliguria", ["Steady anuria", "Steady polyuria only", "Normal output"], "Intermittent obstruction swings output.", 1),
        q("How is a ureter blocked by a pelvic tumor relieved?", "Ureteral stent placed by cystoscopy", ["Foley catheter", "Lithotripsy", "Dialysis"], "The stent holds the ureter open.", 1),
        q("Which drugs can cause retroperitoneal fibrosis?", "Ergot derivatives, bromocriptine and beta blockers", ["ACE inhibitors and statins", "Penicillins", "PPIs"], "These are the listed drug causes.", 1),
        q("What is the study of choice for vesicoureteral reflux?", "Voiding cystourethrogram (VCUG)", ["Renal biopsy", "Serum creatinine", "KUB"], "VCUG shows reflux during voiding.", 2),
        q("Before what age does most VUR damage occur?", "5 years", ["15 years", "30 years", "60 years"], "Early childhood is the danger window.", 2),
        q("Which VUR patients are most likely to need surgery?", "Adolescents", ["Newborns", "Toddlers with mild reflux", "Infants on prophylaxis"], "Adolescents rarely outgrow reflux.", 2),
        q("Where do analgesics concentrate and cause necrosis?", "The papillary tip", ["The glomerulus", "The renal capsule", "The ureter"], "Concentration up to many times serum causes papillary necrosis.", 3),
        q("Which heavy metal finding is typical?", "Hypertension with hyperuricemia and gout", ["Hypotension", "Nephrotic syndrome", "Polycystic kidneys"], "Lead and others raise uric acid.", 3)
      ],
      apply: [
        q("A 3-year-old has had two febrile UTIs; ultrasound shows mild hydroureter. What best evaluates the cause?", "Consider a selective VCUG for vesicoureteral reflux", ["Kidney biopsy", "Annual CT for every child with UTI", "Lifelong antibiotics without assessment"], "VCUG evaluates suspected reflux.", 2),
        q("A 2-year-old with grade II VUR has had one UTI. What is the initial approach?", "Keep infection-free with education and, if high risk, prophylactic antibiotics", ["Immediate surgery", "Nephrectomy", "Nothing"], "Young children with mild reflux often outgrow it.", 2),
        q("A 22-year-old woman with HTN and CKD had many childhood UTIs. Which cause should you suspect?", "Vesicoureteral reflux nephropathy", ["Minimal change disease", "Post-strep GN", "Anti-GBM GN"], "Old reflux scars cause CKD in young adults.", 2),
        q("A 70-year-old man has alternating polyuria and oliguria, rising creatinine and a big prostate. First step?", "Place a Foley to drain urine and treat the BPH", ["Start prednisone", "Order a VCUG", "Plasmapheresis"], "Relieving obstruction comes first.", 1),
        q("A man on a beta blocker and bromocriptine has bilateral hydronephrosis; CT shows tissue encasing the aorta and ureters. Diagnosis?", "Retroperitoneal fibrosis", ["Bilateral kidney stones", "ADPKD", "Renal cell carcinoma"], "Fibrous encasement with listed drugs.", 1),
        q("A woman has taken acetaminophen-caffeine combination pills daily for years and has sterile pyuria, anemia and passed tissue in her urine. Diagnosis?", "Analgesic nephropathy with papillary necrosis", ["Acute pyelonephritis", "Kidney stone", "IgA nephropathy"], "Sloughed papillae from chronic analgesic use.", 3),
        q("A patient with chronic tubulointerstitial disease has K 6.0 and a normal-gap acidosis. Why?", "Aldosterone-resistant tubules can't secrete K or acid", ["Too much dietary K only", "Diabetic ketoacidosis", "Vomiting"], "Tubular damage causes both.", 0)
      ]
    },
    /* ------------------------------------------------------------ 17 */
    {
      id: "17-cystic-pckd",
      title: "17. Cystic kidney disease and ADPKD",
      description: "Simple renal cysts, and the epidemiology, pathophysiology, symptoms, signs, screening, complications and treatment of polycystic kidney disease, with its associated diseases.",
      cards: [
        { title: "Simple cysts", highYield: true, html:
          "<ul><li>One or more simple cysts in <b>over half of people over 50</b>; rarely symptomatic.</li>" +
          "<li>Most common renal mass. Main job: tell a cyst from an <b>abscess, cancer or PCKD</b>.</li>" +
          "<li>Dialysis patients develop acquired cystic disease that can harbor <b>adenocarcinoma</b>.</li>" +
          "<li>Evaluate with US or CT. <b>Benign-looking</b> → periodic re-imaging; <b>suspicious</b> → surgical exploration. Benign = thin smooth wall, no septa or solid parts, anechoic fluid (standard teaching).</li></ul>" },
        { title: "Autosomal dominant PCKD", highYield: true, html:
          "<ul><li>One of the most common inherited disorders: many cysts grow and replace the kidney; about half reach <b>ESRD by 60</b>.</li>" +
          "<li><b>Flank/abdominal/back pain</b>, <b>hematuria</b>, <b>hypertension</b> (most), <b>large palpable kidneys</b>.</li>" +
          "<li>Also cysts in <b>liver</b>, spleen and pancreas.</li>" +
          "<li><b>Ultrasound</b> is the diagnostic study of choice (CT also works).</li>" +
          "<li>Worse prognosis: <b>large kidneys</b>, many infections or bleeds, <b>hypertension</b>, <b>male</b>, African American.</li></ul>" },
        { title: "Complications and treatment", highYield: true, html:
          "<table><tr><th>Complication</th><th>Details</th></tr>" +
          "<tr><td>Pain</td><td>Infection, bleeding into a cyst, stones</td></tr>" +
          "<tr><td>Hematuria</td><td>Stretched vessels rupture; gross hematuria from cyst rupture, stone or UTI; <b>recurrent hematuria → think cancer</b></td></tr>" +
          "<tr><td>Cyst infection</td><td>Flank pain, fever, high WBC → <b>parenteral antibiotics that penetrate cysts</b>: <b>fluoroquinolones or TMP-SMX</b>, two weeks</td></tr>" +
          "<tr><td><b>Hypertension</b></td><td>Cyst ischemia activates RAAS → treat <b>aggressively</b> to slow ESRD; <b>avoid diuretics</b> (ACE inhibitor/ARB is standard teaching)</td></tr>" +
          "<tr><td>Stones</td><td>Prevent with good <b>hydration</b></td></tr>" +
          "<tr><td><b>Cerebral (berry) aneurysms</b></td><td>Circle of Willis; screen only with a <b>family history</b> or symptoms (headache, nerve palsy) — MRA</td></tr>" +
          "<tr><td>Other</td><td><b>MVP</b>, aortic aneurysms, aortic valve disease</td></tr></table>" +
          "<div class=\"box-hy\"><span class=\"lbl\">Mnemonic</span>ADPKD <b>\"BALLS\"</b> (standard teaching): <b>B</b>erry aneurysm, <b>A</b>ortic disease, <b>L</b>iver cysts, <b>L</b>eft-sided valve (MVP), <b>S</b>tones.</div>" }
      ],
      test: [
        q("How common are simple renal cysts after age 50?", "Found in over half of people", ["Very rare", "Only in dialysis patients", "Only in children"], "Simple cysts are common with age.", 0),
        q("What is the main concern with a renal cyst?", "Distinguishing it from abscess, cancer or PCKD", ["It always causes hypertension", "It always needs removal", "It always becomes PCKD"], "Most are benign; the task is ruling out the dangerous look-alikes.", 0),
        q("How is a suspicious-looking renal cyst managed?", "Surgical exploration", ["Ignore it", "Antibiotics", "Plasmapheresis"], "Suspicious cysts may be cancer.", 0),
        q("What is the diagnostic study of choice for ADPKD?", "Ultrasound", ["Renal biopsy", "VCUG", "KUB"], "Ultrasound shows enlarged cystic kidneys.", 1),
        q("Besides the kidneys, where do ADPKD cysts commonly appear?", "Liver, spleen and pancreas", ["Lungs and brain", "Bones", "Skin"], "Liver cysts are the most common extrarenal cysts.", 1),
        q("Which antibiotics are used for an infected ADPKD cyst?", "Fluoroquinolones or TMP-SMX", ["Nitrofurantoin", "Penicillin V", "Fosfomycin"], "They penetrate the cysts.", 2),
        q("What drives hypertension in ADPKD?", "Cyst-induced ischemia activating the renin-angiotensin system", ["Excess cortisol", "Pheochromocytoma", "High salt intake only"], "Ischemic tissue releases renin.", 2),
        q("Which drugs should be avoided for BP in ADPKD?", "Diuretics", ["ACE inhibitors", "ARBs", "All antihypertensives"], "The deck says to avoid diuretics.", 2),
        q("When should an ADPKD patient be screened for cerebral aneurysm?", "With a family history or symptoms", ["Everyone, every year by CT", "Never", "Only after age 80"], "Routine screening isn't recommended.", 2),
        q("Which is a poor prognostic factor in ADPKD?", "Large kidneys", ["Female sex", "Normal blood pressure", "No infections"], "Big kidneys predict faster decline.", 1),
        q("Recurrent hematuria in ADPKD should raise concern for what?", "Cancer", ["Normal aging", "Dehydration only", "A benign cyst always"], "Recurrent bleeding needs a cancer workup.", 2)
      ],
      apply: [
        q("A 38-year-old with hypertension has bilateral flank masses, hematuria and a father on dialysis. First imaging?", "Renal ultrasound", ["VCUG", "Renal biopsy", "Cystoscopy"], "Ultrasound diagnoses ADPKD.", 1),
        q("A 42-year-old with ADPKD feels well; her mother had an intracranial hemorrhage in her 40s. What should you discuss?", "Intracranial aneurysm risk and MRA screening", ["Yearly noncontrast head CT for everyone", "Nothing until symptoms", "Renal angiography"], "A family history makes screening reasonable.", 2),
        q("An ADPKD patient has flank pain, fever 39 °C and WBC 16. Treatment?", "Parenteral fluoroquinolone or TMP-SMX for two weeks", ["Oral nitrofurantoin for three days", "Steroids", "Observation"], "Cyst infections need cyst-penetrating antibiotics.", 2),
        q("An ADPKD patient has BP 150/95. Which plan fits the deck?", "Treat aggressively but avoid diuretics", ["Start hydrochlorothiazide", "Accept the BP", "Treat only above 180/110"], "Aggressive BP control slows ESRD.", 2),
        q("A 70-year-old has a 3 cm thin-walled anechoic renal cyst found on CT for back pain. Plan?", "Periodic re-imaging of a benign-appearing cyst", ["Immediate nephrectomy", "Renal biopsy", "Start dialysis"], "Benign cysts are followed.", 0),
        q("A man on dialysis for 10 years develops new solid-appearing renal cysts. What must be considered?", "Adenocarcinoma in acquired cystic disease", ["Simple cysts only", "PSGN", "VUR"], "Dialysis-related cysts can harbor cancer.", 0)
      ]
    }
  ];
})();
