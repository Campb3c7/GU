/* Coverage map: Glomerular Disorders (Perry, "Glomerular Disease, Renal Tubular Disorders and Polycystic Kidney Disease").
   Objectives verbatim from source-material/objectives.md. Sub-objectives = exam-testable points; no doses or statistics
   (no LO asks), but proteinuria cutoffs (LO 2) and prognosis by severity (LO 7) are tested.
   Only append sub-objectives (ids are progress keys). */
(function () {
  "use strict";
  var O = QuestionsHub.O, U = QuestionsHub.U;
  QuestionsHub.lecture({
    id: "glomerular-disorders", title: "Glomerular Disorders", short: "Glomerular", by: "Perry",
    decks: { "": "glomerular-disorders" },
    objectives: [
      O(1, "Anatomically and from a pathophysiologic basis, describe the differences between tubulointerstial disease, cystic renal disease, and glomerular disease.", [
        U(1, "Glomerular disease: immune-mediated injury of the GBM, mesangium and capillary endothelium that makes the barrier leak protein (and RBCs)", "2-3, 9, 14"),
        U(2, "Tubulointerstitial disease: disease of the nephron outside the glomerulus; acute = interstitial edema, PMNs, tubular necrosis; chronic = interstitial fibrosis and tubular atrophy", "105-106"),
        U(3, "Cystic disease: epithelium-lined fluid-filled cysts; simple cysts are common and benign, generalized cystic disease of both kidneys can reach ESRD", "132"),
        U(4, "Pathology terms: focal (<50% of glomeruli) vs diffuse (all); segmental (part of a tuft) vs global (whole tuft); proliferative, sclerosing, necrotizing", "10-11"),
        U(5, "Glomerulonephritis is the inflammatory subset of glomerulonephropathy: immune complexes + complement → neutrophils → GBM thickening, mesangial proliferation, narrowed capillaries", "13-16"),
        U(6, "Untreated acute GN progresses to chronic GN with progressive glomerular damage and tubulointerstitial fibrosis", "12, 15")
      ]),
      O(2, "Define the difference between microalbuminuria, macroalbuminuria, nephritic range proteinuria, and nephrotic range proteinuria.", [
        U(1, "Microalbuminuria 30-300 mg/day (A2): early renal disease, especially diabetes; macroalbuminuria >300 mg/day (A3)", "4"),
        U(2, "Nephritic range 1-3 g/day; nephrotic range >3 g/day", "5"),
        U(3, "Microalbuminuria or worse → RAAS blocker and SGLT2 inhibitor to slow progression", "5"),
        U(4, "Nephritic syndrome: abrupt hematuria (cola urine), nephritic-range protein, HTN, RBC casts, oliguria/AKI, edema", "7"),
        U(5, "Nephrotic syndrome: protein >3 g, low albumin, edema, hyperlipidemia; usually no significant AKI", "8"),
        U(6, "Nephrotic range proteinuria alone (no low albumin/edema/lipids) still means glomerular disease, usually diabetic FSGS; GN with nephrotic-range protein keeps an active sediment", "71-72"),
        U(7, "Urine casts: RBC casts are virtually pathognomonic for GN; hyaline, WBC, granular, broad waxy casts point elsewhere", "6, 18, 131")
      ]),
      O(3, "Compare and contrast the epidemiology, pathophysiology, associated disease states, clinical picture of each etiology of nephritic and nephrotic syndromes: Post-streptococcal GN, IgA nephropathy, IgA vasculitis, Anti-GBM glomerulonephritis, Minimal change disease, Membranous nephropathy, Focal segmental glomerulosclerosis", [
        U(1, "PSGN: group A strep (increasingly staph) 1-4 weeks after impetigo, cellulitis, pharyngitis or URI; children 5-12 and adults 60+, males", "25-30"),
        U(2, "PSGN mechanisms: circulating immune complexes, planted strep antigens, molecular mimicry, autoimmunity", "29"),
        U(3, "PSGN picture: oliguria, edema, HTN, cola urine with RBC casts, protein <3 g; may be silent but always some AKI", "26-27, 30-31"),
        U(4, "IgA nephropathy: most common acute GN worldwide; Asians/Caucasians, young men; mesangial IgA and C3; linked to cirrhosis, celiac disease, HIV", "37-40"),
        U(5, "IgA nephropathy picture: gross hematuria for 1-3 days starting within days of a URI (or GI/flu illness); flank pain and low fever can mimic UTI or stone", "41-42"),
        U(6, "IgA vasculitis (HSP): small-vessel vasculitis, most common childhood systemic vasculitis, ages 3-15, boys, after URI, fall-spring", "48-49"),
        U(7, "IgA vasculitis features: palpable purpura with normal platelets in dependent areas, non-deforming large-joint leg arthritis, colicky abdominal pain (GI bleed, intussusception), hematuria", "50-53"),
        U(8, "IgA vasculitis vs IgA nephropathy: same kidney lesion, but vasculitis also involves skin, gut and joints", "54"),
        U(9, "Anti-GBM: autoantibody to collagen found only in glomeruli and alveoli; triggers smoking, hydrocarbons, URI; bimodal (young men with full Goodpasture's, older women kidney-only)", "56-58"),
        U(10, "Goodpasture's syndrome = anti-GBM GN + pulmonary hemorrhage: hemoptysis, shifting infiltrates, hemosiderin-laden macrophages, iron deficiency anemia; no fever, arthralgias or weight loss", "59-60"),
        U(11, "Nephrotic causes: a third systemic (DM, amyloidosis AL/AA/ATTR, SLE, HIVAN, HCV), two thirds idiopathic (MCD, membranous, FSGS)", "73-76"),
        U(12, "Minimal change disease: autoantibody injury to podocyte foot processes, normal light microscopy, effacement on EM; most childhood nephrotic syndrome; idiopathic, post-URI, Hodgkin lymphoma, NSAIDs", "88-90"),
        U(13, "FSGS: podocyte detachment and loss → bare GBM → permanent scar; primary (circulating factors) vs secondary (DM, HIV, VUR, obesity, prior injury); common in Black patients; nephrotic with hematuria and HTN", "92-93"),
        U(14, "Membranous nephropathy: leading nephrotic cause in non-diabetic adults (50-70); anti-PLA2R on podocytes; thickened GBM without hypercellularity; normal BP and GFR in most", "96-97, 99"),
        U(15, "Secondary membranous: malignancy (lung, GI), infection (HBV, endocarditis, syphilis), autoimmune (SLE, thyroiditis, MCTD), drugs (NSAIDs, captopril, gold, penicillamine)", "98"),
        U(16, "The three nephrotic injury patterns: foot processes flatten (MCD), deposits under podocytes thicken the wall (membranous), podocyte loss exposes GBM and scars (FSGS)", "101, 103"),
        U(17, "Other GN: hypersensitivity vasculitis from PTU, hydralazine, allopurinol, minocycline; Guillain-Barré, DTP vaccine, serum sickness", "67")
      ]),
      O(4, "Discuss which types of glomerulonephritis are most likely to be rapidly progressive", [
        U(1, "RPGN: renal failure over weeks to months with >50% loss of nephron function; any GN can become rapidly progressive", "12, 65"),
        U(2, "Anti-GBM is the most likely to present as RPGN; ANCA GN is the most common RPGN overall; some adults with PSGN develop RPGN", "33, 59, 65"),
        U(3, "RPGN biopsy: crescents filling Bowman space in >50% of glomeruli; necrosis suggests vasculitis", "66"),
        U(4, "Unexplained AKI with an active sediment → nephrology ASAP and expedited biopsy; pulmonary-renal syndrome is an emergency", "65, 70")
      ]),
      O(5, "Detail the pathophysiologic basis by which the lab derangements common to all etiologies of nephritic and nephrotic syndrome occur. Briefly review the specific laboratory abnormalities for each of the etiologies of glomerulonephritis.", [
        U(1, "Acute GN labs: high BUN/creatinine, UA with protein, RBCs and RBC casts", "17-18"),
        U(2, "GN workup: C3/C4 (low = consumption), anti-GBM, ANA/anti-dsDNA (SLE), ANCA (vasculitis), HIV, hepatitis B/C, anti-PLA2R, SPEP/UPEP, biopsy", "19-20"),
        U(3, "Biopsy immunofluorescence: granular (PSGN, IgA, HSP, viral GN, cryoglobulins, SLE), linear (anti-GBM), none/pauci-immune (GPA, EGPA)", "21-22"),
        U(4, "PSGN labs: low C3 and CH50, high streptozyme unless blunted by antibiotics or a non-strep organism", "27, 31"),
        U(5, "IgA nephropathy labs: serum IgA high in only about half, normal complement, biopsy shows mesangial IgA and C3", "43"),
        U(6, "IgA vasculitis labs: IgA often high (tracks renal involvement), C3/C4 may be low after strep; normal platelets", "50, 54"),
        U(7, "Anti-GBM labs: normal complement, anti-GBM antibody of variable accuracy, linear IgG on biopsy", "60-61"),
        U(8, "Nephrotic edema and low albumin: protein lost through the leaky GBM lowers oncotic pressure", "77, 80"),
        U(9, "Nephrotic hyperlipidemia: liver makes more lipoprotein to keep oncotic pressure and VLDL clearance falls → accelerated CAD", "72, 80"),
        U(10, "Other nephrotic labs: low total but normal ionized calcium, high ESR (fibrinogen), vitamin D/zinc/copper loss, abnormal TFTs with euthyroid state, malnutrition hidden by edema", "79, 81"),
        U(11, "Nephrotic urinalysis is bland: protein only, no cells or casts; oval fat bodies with marked hyperlipidemia; workup ANA, complement, SPEP/UPEP, syphilis, hepatitis, cryoglobulins, biopsy", "82-83")
      ]),
      O(6, "Describe why patients with nephritic and especially those with nephrotic syndrome are immunosuppressed and hypercoagulable.", [
        U(1, "Infection risk: urinary loss of immunoglobulins and complement; pneumococcus (vaccinate) and gram-positive infections", "78, 81, 90"),
        U(2, "Hypercoagulability: arterial and venous thrombi, especially DVT and renal vein thrombosis; highest in membranous; significant when albumin <2 g/dL", "78, 85"),
        U(3, "Renal vein thrombosis presents as flank pain, hematuria and AKI and needs a high index of suspicion", "78, 104"),
        U(4, "Anticoagulation: at least 3-6 months or until the syndrome is controlled (whichever is longer); indefinite for renal vein thrombosis or recurrent clots; consider prophylaxis in the first six months", "86")
      ]),
      O(7, "Formulate the general management strategies that can be used for the treatment of each etiology of nephritic and nephrotic syndrome and if given, review the prognosis of each with regards to the severity of the illness and the chance for a full recovery.", [
        U(1, "Acute GN: aggressive BP control with ACEI/ARB (SGLT2i wastes Na), treat the cause (steroids, cytotoxics), salt and water restriction, diuretics, dialysis", "23"),
        U(2, "PSGN treatment is supportive: antibiotics, salt/fluid restriction, loop diuretic, CCB or ACEI (watch K); steroids have no benefit; biopsy if no improvement in a week", "32, 36"),
        U(3, "PSGN prognosis: oliguria resolves in about a week, urine findings in months; children recover fully, adults often develop CKD, worst with prior renal disease", "33"),
        U(4, "IgA nephropathy: ACEI/ARB to max dose (goals protein <0.5 g/day, BP <130/80) → add SGLT2i → steroids or immunosuppressant; biopsy only for AKI or protein ≥0.5 g/day", "43-45, 47"),
        U(5, "IgA nephropathy prognosis: proteinuria >1 g/day is the worst sign; a third remit, some reach ESRD, the rest stable", "46"),
        U(6, "IgA vasculitis: clinical or skin/renal biopsy diagnosis; outpatient OTC pain control if no significant renal disease, nephrology if there is; most recover, a third recur milder", "55, 69"),
        U(7, "Anti-GBM: plasmapheresis plus prednisone and cyclophosphamide, emergent nephrology, may treat before confirmation; worse with oliguria and very high creatinine", "62-63"),
        U(8, "Renal biopsy needs antiplatelets and NOACs held for days beforehand", "64"),
        U(9, "General nephrotic care: salt restriction, higher-dose diuretics (protein bound), rare protein restriction, aggressive statins", "84"),
        U(10, "Minimal change: prednisone is the drug of choice; some steroid resistant; adults relapse but ESRD is rare; hematuria and HTN worsen prognosis", "90-91"),
        U(11, "FSGS: primary → high-dose steroids and taper (about half remit); secondary → supportive care, weight loss, ACEI/ARB; gradual decline over years", "94-95"),
        U(12, "Membranous: anti-PLA2R can diagnose without biopsy; cancer screening over 50; risk-stratify: low risk ACEI/ARB and BP/lipid control, moderate/high add immunosuppression", "99-100")
      ]),
      O(8, "Discuss the etiologies, physical exam and laboratory findings, and management of acute interstitial nephritis. Describe how AIN caused by NSAIDs differs from the usual clinical picture.", [
        U(1, "AIN causes: drugs (most), autoimmune/systemic, infection, idiopathic; acute transplant rejection", "107, 109"),
        U(2, "Drug classes: antibiotics (PCN, cephalosporins, sulfa, quinolones), PPIs, NSAIDs; also diuretics, allopurinol, anticonvulsants, H2 blockers, mesalamine", "108"),
        U(3, "Non-drug AIN: lupus, sarcoid, ANCA vasculitis; bacterial (with obstruction or reflux), viral, fungal, parasitic; presents with the underlying disease, not the triad", "109, 112"),
        U(4, "Drug AIN timing: 7-14 days after exposure, sooner if sensitized; allergic triad fever, rash, eosinophilia (uncommon), most classic with methicillin/beta-lactams", "110-111"),
        U(5, "NSAID and PPI AIN differ: onset after weeks to months and the allergic triad is rare, so normal eosinophils don't exclude AIN", "110-111, 141"),
        U(6, "DRESS shares the drugs and timing but is systemic and can be fatal; evaluate for it in drug AIN", "113"),
        U(7, "AIN treatment: stop the offending drug or treat the cause, document the allergy; steroid trial if no improvement; supportive care including dialysis", "114")
      ]),
      O(9, "Summarize the most common causes of chronic tubulointerstitial disease, the population most likely to be affected, the diagnosis and management of each etiology: Obstructive uropathy, Vesicourethral reflux, Analgesics causing tubulointerstitial disease", [
        U(1, "Chronic TI disease shared features: polyuria with Na wasting, hyperkalemia (aldosterone-resistant distal tubule), hyperchloremic RTA", "130"),
        U(2, "Chronic TI urinalysis: protein <2 g/day (tubular), broad waxy casts; treat the cause; significant fibrosis on biopsy predicts ESRD", "131"),
        U(3, "Obstructive uropathy: prostate disease, ureteral stones, cervical/colon/bladder cancer, retroperitoneal tumor or fibrosis; output alternates polyuria and oliguria; HTN and CKD", "115-116"),
        U(4, "Obstruction relief: Foley for BPH or stones and treat the cause; ureteral stent by cystoscopy for a pelvic tumor", "117"),
        U(5, "Retroperitoneal fibrosis: ureters encased in fibrous tissue, mostly idiopathic, or ergots, bromocriptine, beta blockers, cancers; contrast CT + CT-guided biopsy; steroids", "118-120"),
        U(6, "Vesicoureteral reflux: retrograde urine flow from an incompetent UVJ in childhood; damage mostly before age 5; inflammation → fibrosis → ESRD", "121-122"),
        U(7, "VUR population and suspicion: white children and redheads; boys as neonates, girls after age 1; febrile or recurrent UTIs, or a young adult with HTN, CKD and past UTIs", "123"),
        U(8, "VUR management: VCUG in selected patients; keep infection-free (education, prophylactic TMP-SMX, amoxicillin or nitrofurantoin); young/mild conservative, adolescents consider surgery", "124-125, 142"),
        U(9, "Analgesic nephropathy: years of combination analgesics (with caffeine or narcotics), more in women; drugs concentrate at the papillary tip → papillary necrosis; hematuria, polyuria, anemia, sterile pyuria", "126-127"),
        U(10, "Heavy metals (lead, cadmium, mercury, bismuth): fibrosis with HTN, hyperuricemia/gout, hypercalciuria and stones; rare in the US", "128"),
        U(11, "Other chronic TI causes: lithium, calcineurin inhibitors, SLE, Sjögren, sarcoid, myeloma, hypercalcemia, hypokalemia, Alport", "129")
      ]),
      O(10, "Describe the epidemiology, pathophysiology, symptoms, signs, screening, complications, and treatment of PCKD. List diseases associated with PCKD.", [
        U(1, "Simple cysts: common after 50, the most common renal mass; tell apart from abscess, cancer, PCKD; benign → periodic re-imaging, suspicious → surgical exploration; dialysis cysts can harbor adenocarcinoma", "132-133"),
        U(2, "ADPKD: common autosomal dominant disease; many cysts grow; about half reach ESRD by 60", "134"),
        U(3, "ADPKD symptoms and signs: abdominal/flank/back pain, hematuria, HTN, large palpable kidneys; liver, spleen and pancreas cysts", "134-136"),
        U(4, "Ultrasound is the diagnostic study of choice (CT also works)", "135"),
        U(5, "Pain and hematuria: infection, cyst bleeding, stones; gross hematuria from cyst rupture, stone or UTI; recurrent hematuria → suspect cancer", "137"),
        U(6, "Cyst infection: flank pain, fever, leukocytosis → parenteral fluoroquinolone or TMP-SMX (cyst penetrating) for two weeks", "138"),
        U(7, "Hypertension from cyst ischemia activating RAAS: treat aggressively to slow ESRD, avoid diuretics", "138"),
        U(8, "Associated diseases: nephrolithiasis (prevent with hydration), cerebral aneurysms (screen only with family history or symptoms), MVP, aortic aneurysm and valve disease", "139, 143"),
        U(9, "Poor prognosis: large kidneys, repeated infections or bleeds, HTN, male sex, African American", "140")
      ])
    ]
  });
})();
