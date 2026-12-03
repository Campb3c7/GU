/* Brain maps: Glomerular Disease, Renal Tubular Disorders and PCKD (Perry), 143 slides. Facts are from the deck;
   anything else is marked (standard teaching). No statistics tested. Map ids and box positions are progress keys:
   add boxes at the END of a kids list. */
(function () {
  "use strict";
  var N = BrainMaps.N;

  BrainMaps.lecture("gu-nephrology", {
    id: "glomerular-disorders",
    title: "Glomerular Disorders, Tubular Disease and PCKD",
    short: "Glomerular",
    by: "Perry",
    slides: 143,
    maps: [

      /* ------------------------------------------------------------ whole lecture */
      {
        id: "big", title: "The whole lecture on one page", icon: "🧠", lo: ["All LOs"], layout: "spine",
        ask: "Where in the nephron is the damage, and what does the urine look like because of it?",
        center: "The nephron, front to back", centerI: "🫘", centerS: "2-3, 105",
        centerD: "The filter (glomerulus: endothelium, GBM, podocyte foot processes) leaks blood or protein. The tubules and interstitium behind it scar quietly. Cysts can crowd out both.",
        branches: [
          N("Protein in the urine: how much?", { i: "🧫", col: "gold", go: "protein", s: "4-8" }),
          N("Inflamed filter: GN (nephritic)", { i: "🔥", col: "red", go: "gn", l: ["blood + RBC casts", "HTN", "AKI"], s: "9-24" }),
          N("Post-strep GN (Mr Red)", { i: "🦠", col: "orange", go: "psgn", s: "25-36" }),
          N("IgA: nephropathy + vasculitis", { i: "🅰️", col: "pink", go: "iga", s: "37-55" }),
          N("Anti-GBM / RPGN (Mr Green)", { i: "🫁", col: "violet", go: "antigbm", s: "56-70" }),
          N("Leaky filter: nephrotic", { i: "💧", col: "blue", go: "nephrotic", l: ["> 3 g protein", "low albumin", "edema", "high lipids"], s: "71-87" }),
          N("Podocyte diseases", { i: "🦶", col: "teal", go: "podocyte", l: ["minimal change", "FSGS", "membranous"], s: "88-104" }),
          N("Tubules: acute (AIN)", { i: "💊", col: "green", go: "ain", s: "105-114" }),
          N("Tubules: chronic", { i: "🧱", col: "gray", go: "chronic-ti", s: "115-131" }),
          N("Cysts + ADPKD", { i: "🫧", col: "gold", go: "pckd", s: "132-143" })
        ]
      },

      /* ------------------------------------------------------------ LO 1-2 protein */
      {
        id: "protein", title: "How much protein, and nephritic vs nephrotic", icon: "🧫", lo: ["LO 1", "LO 2"], layout: "tree",
        ask: "Put the protein cutoffs in order, then contrast the two syndromes.",
        tree: N("Protein in the urine", { i: "🧫", d: "The filtration barrier normally keeps protein in the blood: endothelium, basement membrane, podocyte foot processes with slit diaphragm.", s: "3-4" }, [
          N("The ladder (per day)", { a: "how much", col: "gold", rail: true, s: "4-5" }, [
            N("Microalbuminuria 30-300 mg (A2)", { k: "num", d: "Early renal disease, especially diabetes.", s: "4" }),
            N("Macroalbuminuria > 300 mg (A3)", { k: "num", d: "Hallmark of renal disease.", s: "4" }),
            N("Nephritic range 1-3 g", { k: "num", s: "5" }),
            N("Nephrotic range > 3 g", { k: "num", s: "5" })
          ]),
          N("Micro or worse → RAAS blocker + SGLT2i", { a: "treat", col: "green", k: "good", d: "To keep proteinuria from progressing.", s: "5" }),
          N("Two syndromes", { a: "patterns", col: "violet", vs: true, s: "7-8" }, [
            N("Nephritic = inflamed, bleeding", { k: "bad", l: ["cola urine", "protein 1-3 g", "HTN", "RBC casts", "↓ GFR, oliguria, AKI", "edema"], s: "7" }),
            N("Nephrotic = leaky to protein", { l: ["protein > 3 g", "low albumin", "edema", "hyperlipidemia", "usually no AKI", "bland UA"], s: "8, 82" })
          ])
        ])
      },

      /* ------------------------------------------------------------ LO 3-4 GN */
      {
        id: "gn", title: "Glomerulonephritis: how it happens and how you work it up", icon: "🔥", lo: ["LO 1", "LO 3", "LO 4"], layout: "tree",
        ask: "From immune complex to cola urine: what's the chain, and how does the biopsy name the cause?",
        tree: N("Immune complexes + complement land in the glomerulus", { i: "🧬", d: "Every GN is a glomerulonephropathy, but not every glomerulonephropathy is GN.", s: "13-14, 16" }, [
          N("Neutrophils invade → inflammation", { a: "so", col: "red", d: "Mesangial proliferation, GBM thickening, narrowed capillaries. Patterns: focal/diffuse, segmental/global; proliferative, sclerosing, necrotizing.", s: "10-11, 14, 16" }, [
            N("GBM leaks protein AND red cells", { a: "so", k: "bad", s: "11" }, [
              N("Acute GN picture", { a: "shows as", l: ["periorbital / scrotal edema", "HTN from volume", "dark, scant urine", "↑ BUN/Cr", "RBC casts (virtually diagnostic)"], s: "17-18" }),
              N("Untreated → chronic GN, fibrosis, ESRD", { a: "if not treated", k: "bad", d: "RPGN loses > 50% function over weeks.", s: "12, 15" })
            ])
          ]),
          N("Workup (no obvious cause)", { a: "order", col: "blue", l: ["C3/C4 (low = consumed)", "anti-GBM", "ANA, anti-dsDNA", "ANCA (PR3, MPO)", "HIV, HBV, HCV", "anti-PLA2R", "SPEP/UPEP"], s: "19-20" }, [
            N("Renal biopsy: expedite it", { a: "then", k: "key", s: "20-21" }, [
              N("Granular", { a: "IF pattern", col: "orange", d: "Immune-complex GN: post-strep, IgA nephropathy, IgA vasculitis, HIV/HBV/HCV, cryoglobulinemia, SLE.", s: "21, 35" }),
              N("Linear", { a: "IF pattern", col: "violet", go: "antigbm", d: "Anti-GBM GN.", s: "22" }),
              N("Little or none (pauci-immune)", { a: "IF pattern", col: "gray", d: "ANCA vasculitis: GPA (Wegener's), EGPA (Churg-Strauss).", s: "22" })
            ])
          ]),
          N("General treatment", { a: "treat", col: "green", k: "good", l: ["ACEi/ARB for BP (+ SGLT2i)", "treat the cause: steroids ± cytotoxics", "salt + water restriction, diuretics, dialysis if overloaded"], s: "23" })
        ])
      },

      /* ------------------------------------------------------------ PSGN */
      {
        id: "psgn", title: "Post-streptococcal GN (Mr Red)", icon: "🦠", lo: ["LO 3", "LO 5", "LO 7"], layout: "tree",
        ask: "Why does a skin infection weeks ago now make dark urine, and why do you just support him?",
        tree: N("Strep (or staph) infection", { i: "🦠", d: "Impetigo, cellulitis, pharyngitis, URI; also S. aureus bacteremia, endocarditis, shunt infections. Most common in kids 5-12 and adults 60+, males.", s: "28, 30" }, [
          N("1-4 week lag", { a: "then", col: "orange", k: "key", d: "Time to make antibodies. (IgA nephropathy, by contrast, bleeds within 1-3 days of the illness.)", s: "28, 68" }, [
            N("Immune complexes in the glomerulus", { a: "because", d: "Circulating complexes deposit, strep antigens plant in the GBM, or antibodies cross-react (molecular mimicry).", s: "29" }, [
              N("Nephritic picture", { a: "so", k: "bad", l: ["oliguria", "edema", "HTN", "cola urine, RBC casts", "protein < 3 g", "every patient has some AKI"], s: "30-31" }),
              N("Labs", { a: "and", k: "key", l: ["LOW C3 / CH50", "high streptozyme (ASO)", "granular deposits"], d: "Streptozyme can be blunted by earlier antibiotics.", s: "31, 35" })
            ])
          ]),
          N("Treatment is supportive", { a: "treat", col: "green", k: "good", l: ["antibiotics for any infection (culture)", "salt + fluid restriction", "loop diuretic if overloaded", "antihypertensives", "dialysis if needed"], d: "Steroids are not for everyone; assess AKI and treat volume, BP and infection first. Biopsy if no better in a week.", s: "32, 36" }),
          N("Prognosis", { a: "then", col: "gray", d: "Oliguria and fluid improve in ~1 week; hematuria/protein can take 6-12+ months. Kids recover fully; adults are more prone to CKD, worse with prior kidney disease. A few adults get RPGN.", s: "33" })
        ])
      },

      /* ------------------------------------------------------------ IgA */
      {
        id: "iga", title: "IgA nephropathy vs IgA vasculitis (HSP)", icon: "🅰️", lo: ["LO 3", "LO 5", "LO 7"], layout: "tree",
        ask: "Same IgA in the kidney: what separates the young man with URI hematuria from the child with purpura?",
        tree: N("IgA + C3 in the mesangium", { i: "🅰️", d: "Kidney lesion is identical in both. IgA nephropathy affects only the kidney; IgA vasculitis also hits skin, gut and joints.", s: "40, 54" }, [
          N("IgA nephropathy (Berger's, Mr Yellow)", { a: "kidney only", col: "pink", s: "39-47" }, [
            N("Who", { a: "1", d: "Most common acute GN worldwide; Asian and Caucasian; teens/20s; males. Linked to cirrhosis, celiac, HIV.", s: "39-40" }),
            N("Gross hematuria 1-3 days after a URI/GI illness", { a: "2", k: "key", d: "Synpharyngitic. Flank pain + low fever can mimic UTI or a stone. Others: microscopic hematuria on routine UA.", s: "41-42" }),
            N("Labs: complement NORMAL", { a: "3", k: "key", d: "Serum IgA up in only half. Biopsy (gold standard) only if AKI or protein ≥ 0.5 g/day.", s: "43" }),
            N("Treat: max ACEi/ARB → + SGLT2i → steroids", { a: "4", k: "good", d: "Goals: protein < 0.5 g/day, BP < 130/80. Resistant: prednisone or steroid-sparing agents.", s: "44-45, 47" }),
            N("Worst sign: protein > 1 g/day", { a: "5", k: "bad", d: "About a third remit, some progress to ESRD, the rest stay stable.", s: "46" })
          ]),
          N("IgA vasculitis / HSP (Mr Purple)", { a: "systemic", col: "violet", s: "48-55" }, [
            N("Who", { a: "1", d: "Most common systemic vasculitis in kids (3-15, peak 5-7), boys; fall-spring; often after a strep URI.", s: "49" }),
            N("Tetrad", { a: "2", k: "key", l: ["palpable purpura (normal platelets) on legs", "large-joint oligoarthritis", "colicky abdominal pain → GIB, intussusception", "hematuria ± RBC casts"], s: "50-53" }),
            N("Labs", { a: "3", d: "IgA up in 50-70%; C3/C4 may be low, especially after strep.", s: "54" }),
            N("Course", { a: "4", k: "good", d: "Usually self-limited, outpatient with OTC pain meds; biopsy only if unclear. A third recur within ~4 months, milder. Still check BP, eGFR and protein; refer if the kidney is involved.", s: "55, 69" })
          ])
        ])
      },

      /* ------------------------------------------------------------ anti-GBM / RPGN */
      {
        id: "antigbm", title: "Anti-GBM, Goodpasture's and RPGN (Mr Green)", icon: "🫁", lo: ["LO 3", "LO 4", "LO 7"], layout: "tree",
        ask: "Why do the lungs AND kidneys bleed together, and why can't you wait for the biopsy?",
        tree: N("Autoantibody to a collagen found only in GBM + alveoli", { i: "🧬", d: "Susceptible people who smoke, inhale hydrocarbons or just had a URI. Bimodal: young men (20s-30s, full Goodpasture's) and older women (50s-60s, kidney only).", s: "57-58" }, [
          N("Kidney: RPGN", { a: "attacks", col: "red", d: "Most likely GN to present as RPGN, often already oliguric. Linear deposits.", s: "59, 22" }),
          N("Lung: hemorrhage = Goodpasture's", { a: "attacks", col: "violet", l: ["hemoptysis, dyspnea", "shifting infiltrates", "hemosiderin-laden macrophages", "iron deficiency anemia"], s: "59-60" }),
          N("Clues", { a: "spot", col: "gold", k: "key", d: "Normal complement. NO fever, arthralgia or weight loss (those suggest vasculitis).", s: "60" }),
          N("Diagnose: anti-GBM antibody + renal biopsy", { a: "confirm", col: "blue", d: "Biopsy is the test of choice because ANCA vasculitis looks almost identical. Hold antiplatelets 5-10 days, NOACs 2-4 days first.", s: "61, 64" }),
          N("Pulmonary-renal = emergency", { a: "treat", col: "green", k: "good", d: "Emergent nephrology; may treat before confirmation. Plasmapheresis (remove antibody) + prednisone + cyclophosphamide (stop new antibody). Worse if oliguric or Cr > 6-7.", s: "62-63, 70" }),
          N("RPGN in general", { a: "zoom out", col: "gray", s: "65-67" }, [
            N("Any GN can do it", { a: "1", d: "Anti-GBM most likely to; ANCA GN most common (more common disease).", s: "65" }),
            N("Crescents in > 50% of glomeruli", { a: "2", k: "key", d: "Epithelial proliferation fills Bowman space; necrosis suggests vasculitis.", s: "66" }),
            N("Other causes", { a: "3", d: "Drug hypersensitivity vasculitis (PTU, hydralazine, allopurinol, minocycline), GBS, DTP vaccine, serum sickness.", s: "67" })
          ])
        ])
      },

      /* ------------------------------------------------------------ nephrotic */
      {
        id: "nephrotic", title: "Nephrotic syndrome: why every sign happens", icon: "💧", lo: ["LO 3", "LO 5", "LO 6"], layout: "tree",
        ask: "Heavy protein loss explains edema, lipids, clots, infections and odd labs. Trace each one back.",
        tree: N("Leaky filter: > 3 g protein/day", { i: "💧", d: "1/3 systemic (DM, amyloid, SLE, HIV, HCV); 2/3 idiopathic (minimal change, membranous, FSGS).", s: "71, 73" }, [
          N("Lose albumin → low oncotic pressure", { a: "so", col: "blue", s: "77, 102" }, [
            N("Edema, ascites, effusions", { a: "so", d: "Albumin < 3 g/dL; dependent then generalized; dyspnea.", s: "77" }),
            N("Liver makes more lipid", { a: "and", k: "bad", d: "To hold oncotic pressure; VLDL clearance falls → accelerated CAD. Oval fat bodies in urine.", s: "72, 80, 82" }),
            N("Low total Ca (ionized OK)", { a: "and", s: "81" })
          ]),
          N("Lose antibodies + complement", { a: "so", col: "orange", d: "Infections, especially pneumococcus: vaccinate.", s: "78" }),
          N("Hypercoagulable", { a: "so", col: "red", k: "bad", d: "DVT, arterial clots and renal vein thrombosis (flank pain, hematuria, AKI), especially membranous and albumin < 2.", s: "78, 85, 104" }),
          N("Lose binding proteins", { a: "so", col: "gray", d: "Vitamin D, zinc, copper low; abnormal TFTs but euthyroid; protein malnutrition hidden by edema weight.", s: "79, 81" }),
          N("Workup", { a: "find cause", col: "violet", l: ["ANA, C3/C4", "SPEP/UPEP", "RPR, HBV, HCV, cryoglobulins", "biopsy in almost all idiopathic"], s: "83" }),
          N("Manage", { a: "treat", col: "green", k: "good", l: ["salt restriction", "big-dose diuretics (protein-bound)", "statins", "anticoagulate 3-6 mo after a clot; indefinite if RVT or recurrent"], s: "84-86" })
        ])
      },

      /* ------------------------------------------------------------ podocyte diseases */
      {
        id: "podocyte", title: "Minimal change, FSGS, membranous", icon: "🦶", lo: ["LO 3", "LO 7"], layout: "spine",
        ask: "Three ways to hurt the podocyte: who gets each, what the biopsy shows, and what treats it.",
        center: "Podocyte injury → nephrotic", centerI: "🦶", centerS: "88-101",
        centerD: "Same presentation (heavy protein, low albumin, edema), three patterns of injury.",
        branches: [
          N("Minimal change", { i: "👶", col: "green", d: "Antibodies flatten foot processes: seen only on EM, light microscopy normal; reversible. Most nephrotic kids < 10; also adults. After URI, Hodgkin's, NSAIDs. Prednisone works; adults relapse, rarely ESRD.", l: ["kids", "normal LM", "steroids"], s: "88-91, 103" }),
          N("FSGS", { i: "🧱", col: "orange", d: "Podocytes detach and can't regrow → bare GBM → scars in some segments. Blacks; hematuria + HTN common. Primary (antibody): fast, steroids. Secondary (DM, HIV, VUR, obesity): slow, ACEi/ARB, weight loss.", l: ["obesity/DM/HIV", "scars", "primary = steroids"], s: "92-95, 103" }),
          N("Membranous", { i: "🧓", col: "violet", d: "Anti-PLA2R antibody attacks podocytes; GBM thickens, no hypercellularity. Leading cause in non-diabetic adults 50-70. Secondary: lung/GI cancer, HBV, syphilis, SLE, NSAIDs, captopril, gold. Anti-PLA2R serology can replace biopsy. Screen for cancer; renal vein thrombosis.", l: ["older adult", "anti-PLA2R", "clots + cancer"], s: "96-100, 103-104" })
        ]
      },

      /* ------------------------------------------------------------ AIN */
      {
        id: "ain", title: "Acute interstitial nephritis", icon: "💊", lo: ["LO 1", "LO 8"], layout: "tree",
        ask: "A new drug, then AKI: when, how does it look, and why are NSAIDs and PPIs different?",
        tree: N("Tubulointerstitium = nephron outside the glomerulus", { i: "🫘", d: "Acute: edema, neutrophils, tubular necrosis. Chronic: fibrosis + atrophy.", s: "105-106" }, [
          N("Causes", { a: "from", col: "orange", s: "107-109" }, [
            N("Drugs (most)", { a: "1", k: "key", l: ["antibiotics: PCN, cephalosporins, sulfa, quinolones", "PPIs", "NSAIDs", "diuretics, allopurinol, anticonvulsants, H2 blockers, mesalamine"], s: "107-108" }),
            N("Autoimmune, infection, transplant rejection", { a: "2", d: "Lupus, sarcoid, ANCA; CMV, hantavirus, HIV, HBV; bacteria only with obstruction or reflux.", s: "109" })
          ]),
          N("Drug AIN timing", { a: "when", col: "blue", vs: true, s: "110" }, [
            N("Most drugs: 7-14 days", { d: "Sooner if sensitized before.", s: "110" }),
            N("NSAIDs, PPIs: weeks-months", { k: "key", s: "110" })
          ]),
          N("Allergic triad: fever, rash, eosinophilia", { a: "look for", col: "red", d: "Uncommon overall; classic with methicillin/β-lactams, rare with NSAIDs/PPIs. No triad does NOT rule out AIN. Sterile pyuria is a clue.", s: "111, 141" }, [
            N("Rule out DRESS", { a: "danger", k: "bad", d: "Same drugs and timing but systemic and can be fatal.", s: "113" })
          ]),
          N("Stop the drug, document the allergy", { a: "treat", col: "green", k: "good", d: "Supportive care ± HD; if no improvement, high-dose steroid taper.", s: "114" })
        ])
      },

      /* ------------------------------------------------------------ chronic TI */
      {
        id: "chronic-ti", title: "Chronic tubulointerstitial disease", icon: "🧱", lo: ["LO 9"], layout: "tree",
        ask: "Four slow causes scar the tubules. Who gets each, and what do broken tubules do to urine and labs?",
        tree: N("Chronic TI disease", { i: "🧱", s: "115" }, [
          N("Obstructive uropathy", { a: "1", col: "blue", d: "BPH, stones, cervical/colon/bladder cancer, retroperitoneal tumor/fibrosis. Output swings polyuria ↔ oliguria; HTN, CKD.", s: "116" }, [
            N("Relieve it", { a: "fix", k: "good", d: "BPH or stone: Foley + treat cause. Pelvic tumor: ureteral stent at cystoscopy.", s: "117" }),
            N("Retroperitoneal fibrosis", { a: "e.g.", d: "Ureters encased in fibrous tissue; idiopathic or from ergots, bromocriptine, β-blockers, cancers. Dx contrast CT + biopsy. Tx steroids, tamoxifen, immunosuppressants (primary) or treat cause.", s: "118-120" })
          ]),
          N("Vesicoureteral reflux", { a: "2", col: "teal", d: "Incompetent UV junction; damage before age 5. Suspect with febrile or repeat UTIs, or young adult with HTN + CKD + UTIs.", s: "121-123" }, [
            N("VCUG, keep infection-free", { a: "manage", k: "good", d: "Prophylactic TMP-SMX, amoxicillin or nitrofurantoin if high risk. Young/mild: conservative (may outgrow); adolescents: consider surgery.", s: "124-125, 142" })
          ]),
          N("Analgesic nephropathy", { a: "3", col: "orange", d: "Years of combination pills (ASA, NSAID, APAP ± caffeine/narcotic), more in women. Drug concentrates at the papillary tip → papillary necrosis. Hematuria, sterile pyuria, polyuria, anemia.", s: "126-127" }),
          N("Heavy metals", { a: "4", col: "gray", d: "Lead, cadmium, mercury, bismuth: HTN, hyperuricemia/gout, hypercalciuria, stones.", s: "128" }),
          N("What broken tubules do", { a: "all cause", col: "red", k: "key", s: "130-131" }, [
            N("Can't concentrate → polyuria, Na wasting", { a: "1", s: "130" }),
            N("Aldosterone-resistant → hyperkalemia", { a: "2", s: "130" }),
            N("Hyperchloremic RTA", { a: "3", s: "130" }),
            N("Protein < 2 g, broad waxy casts", { a: "4", s: "131" }),
            N("Significant fibrosis → ESRD", { a: "5", k: "bad", s: "131" })
          ])
        ])
      },

      /* ------------------------------------------------------------ PCKD */
      {
        id: "pckd", title: "Renal cysts and ADPKD", icon: "🫧", lo: ["LO 10"], layout: "tree",
        ask: "A simple cyst is nothing; ADPKD is everything. What does ADPKD do in and beyond the kidney?",
        tree: N("Renal cyst", { i: "🫧", s: "132-133" }, [
          N("Simple / solitary", { a: "usually", col: "green", k: "good", d: "Common after 50, rarely matters. Tell it from abscess, cancer and PCKD. Benign-looking: periodic re-check; suspicious: surgery. Dialysis patients' cysts can hide adenocarcinoma.", s: "132-133" }),
          N("ADPKD", { a: "or", col: "gold", d: "Common inherited disorder; cysts grow in both kidneys → ESRD (by ~60 in half). Flank pain, hematuria, most have HTN; big palpable kidneys; liver, spleen, pancreas cysts. Ultrasound is the study of choice.", s: "134-136" }, [
            N("Pain + hematuria", { a: "complication", d: "Cyst bleed, infection or stone; recurrent hematuria → think cancer.", s: "137" }),
            N("Cyst infection", { a: "complication", d: "Fever + flank pain + WBC: 2 weeks of a cyst-penetrating antibiotic (fluoroquinolone or TMP-SMX).", s: "138" }),
            N("HTN from cyst ischemia → RAAS", { a: "complication", k: "key", d: "Treat aggressively (ACEi/ARB, standard teaching); avoid diuretics.", s: "138" }),
            N("Stones", { a: "complication", d: "Prevent with good hydration.", s: "139" }),
            N("Berry aneurysm (circle of Willis)", { a: "complication", k: "bad", d: "Screen (MRA) only with family history or symptoms. Also MVP, aortic aneurysm, aortic valve disease.", s: "139, 143" }),
            N("Worse prognosis", { a: "if", l: ["large kidneys", "repeat infections/bleeds", "HTN", "male", "Black"], s: "140" })
          ])
        ])
      }
    ]
  });
})();
