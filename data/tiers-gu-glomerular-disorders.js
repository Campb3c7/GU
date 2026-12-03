/* GU Tiers: Glomerular Disorders (Perry, "Glomerular Disease, Renal Tubular Disorders and PCKD", 143 slides), all three tiers, story format.
   Facts follow source-material/text/glomerular-disorders.md and the slide-by-slide answers for the slides the deck leaves blank
   (Mr Red, Mr Yellow, the Pause & Recall checkpoints). Anything not in the deck is marked "(standard teaching)".
   The deck's own patients (Mr Red, Mr Yellow, Mr Purple, Mr Green) carry the GN stories. No doses and no statistics are tested;
   protein cutoffs (30-300 mg, 1-3 g, > 3 g) are, because LO 1 asks for those definitions.
   Chunk ids are progress keys and question order is too: never rename a chunk, only append pages and questions. */
(function () {
  "use strict";
  var T = window.GU_TIERS;
  if (!T) return;
  var D = "glom";
  function Q(prompt, answer, wrong, why) { return { prompt: prompt, answer: answer, wrong: wrong, why: why }; }
  function hy(x) { return '<div class="box-hy"><span class="lbl">Key idea</span>' + x + "</div>"; }
  function mn(x) { return '<div class="box-mnemonic"><span class="lbl">Memory hook</span>' + x + "</div>"; }
  function std(x) { return '<div class="box-fix"><span class="lbl">Standard teaching</span>' + x + "</div>"; }

  /* =============================== TIER 1 · FOUNDATIONS =============================== */
  T.units["t1|glomerular-disorders"] = { chunks: [
    { id: "protein-levels", title: "How much protein?", goal: "Microalbuminuria = 30-300 mg/day (A2), an early sign of renal disease, especially in diabetes. Macroalbuminuria = > 300 mg/day (A3), the hallmark of renal disease. Nephritic range = 1-3 g/day. Nephrotic range = > 3 g/day. Microalbuminuria or worse → RAAS blocker + SGLT2 inhibitor to slow progression.",
      pages: [
        { title: "The filter should keep protein in", fig: { type: "barrier" },
          html: "<p>The glomerular filter has three layers: endothelium, basement membrane (GBM) and podocyte foot processes. Water, salts and urea pass; <strong>cells and protein should stay in the blood</strong>. Protein in the urine means the filter is damaged.</p>" },
        { title: "A ladder of protein", fig: { type: "ladder", steps: [["30-300 mg/day", "Microalbuminuria (A2): early disease, think diabetes", "ok"], ["> 300 mg/day", "Macroalbuminuria (A3): the hallmark of renal disease", "mid"], ["1-3 g/day", "Nephritic range", "bad"], ["> 3 g/day", "Nephrotic range", "bad"]], hi: 3 },
          html: "<p>Learn the four rungs. The first two are measured in <strong>milligrams</strong>; the syndromes are in <strong>grams</strong>.</p>" + mn("<strong>1-3 nephriTic, over 3 nephrOtic</strong>: the O is the bigger, rounder letter, so more protein.") },
        { title: "Foamy urine", fig: { type: "kdigo", g: "G2", a: "A2" },
          html: "<p>Mrs. Dale, 58, has type 2 diabetes. Her urine albumin is <strong>120 mg/day</strong>: microalbuminuria, an A2 box on the CKD heat map. Her kidneys are starting to leak.</p>" },
        { title: "Protect the filter early", fig: { type: "flow", steps: ["Microalbuminuria or worse", "RAAS blocker (ACE inhibitor or ARB)", "+ SGLT2 inhibitor", "Slower progression"], hi: 1 },
          html: "<p>The deck: anyone with <strong>microalbuminuria or worse</strong> is often started on a <strong>RAAS blocker and an SGLT2 inhibitor</strong> to keep the proteinuria from progressing.</p>" }
      ],
      remember: ["Microalbuminuria 30-300 mg/day (A2); macroalbuminuria > 300 mg/day (A3).", "Nephritic range 1-3 g/day; nephrotic range > 3 g/day.", "Microalbuminuria or worse: RAAS blocker + SGLT2 inhibitor."],
      check: [
        Q("A patient excretes 150 mg of albumin a day. What is it called?", "Microalbuminuria", ["Macroalbuminuria", "Nephritic range proteinuria", "Nephrotic range proteinuria"], "30-300 mg/day is microalbuminuria (A2)."),
        Q("Which daily protein loss defines nephrotic range proteinuria?", "More than 3 g/day", ["1-3 g/day", "30-300 mg/day", "More than 300 mg/day"], "Nephrotic range is over 3 grams a day."),
        Q("A diabetic has new microalbuminuria. Which pair slows progression?", "A RAAS blocker plus an SGLT2 inhibitor", ["A loop diuretic plus a statin", "A beta-blocker plus aspirin", "Prednisone plus a thiazide"], "Both lower glomerular pressure and protein leak.")
      ],
      bank: [Q("Which level of albuminuria does the deck call the hallmark of renal disease?", "Macroalbuminuria (> 300 mg/day)", ["Microalbuminuria (30-300 mg/day)", "Any trace on a dipstick", "Nephritic range only"], "Above 300 mg/day (A3) marks established renal disease.")] },

    { id: "two-syndromes", title: "Nephritic vs nephrotic", goal: "Nephritic syndrome = abrupt hematuria (cola or smoke-colored urine), proteinuria 1-3 g/day and hypertension, often with RBC casts, a reduced GFR (oliguria, AKI) and edema. Nephrotic syndrome = proteinuria > 3 g/day, hypoalbuminemia, edema and hyperlipidemia; usually no significant AKI. Nephritic = inflammation lets blood through; nephrotic = the filter leaks protein.",
      pages: [
        { title: "Nephritic: blood gets through", fig: { type: "barrier", leak: "rbc" },
          html: "<p>Inflammation tears the filter so <strong>red cells</strong> leak: cola-colored urine, <strong>RBC casts</strong>, hypertension, a falling GFR with oliguria, and only 1-3 g of protein.</p>" },
        { title: "Nephrotic: protein pours out", fig: { type: "barrier", leak: "protein" },
          html: "<p>The filter leaks <strong>protein</strong> (> 3 g/day) without much inflammation. Albumin falls, edema follows, and the liver makes more lipid. The kidney usually keeps working.</p>" },
        { title: "Side by side", fig: { type: "vs", a: ["Nephritic", "bad", ["Hematuria: cola or smoke urine", "Protein 1-3 g/day", "Hypertension", "RBC casts, oliguria, AKI", "Edema, fluid overload"]], b: ["Nephrotic", "blue", ["Protein > 3 g/day", "Low albumin", "Edema", "High lipids", "Usually no AKI"]] },
          html: "<p>Both can cause edema. The difference is <strong>blood and a falling GFR</strong> (nephritic) vs <strong>massive protein with low albumin</strong> (nephrotic).</p>" + mn("Nephri<strong>T</strong>ic = <strong>T</strong>ea-colored urine, <strong>T</strong>ension (HTN). Neph<strong>R</strong>otic = p<strong>R</strong>otein, f<strong>R</strong>othy urine.") },
        { title: "Casts under the microscope", fig: { type: "slide", deck: D, n: 6 },
          html: "<p>Casts are molds of the tubule. An <strong>erythrocyte (RBC) cast</strong> (B) means the bleeding started in the nephron itself, which points to the glomerulus.</p>" }
      ],
      remember: ["Nephritic: hematuria, 1-3 g protein, HTN, RBC casts, oliguria/AKI.", "Nephrotic: > 3 g protein, low albumin, edema, high lipids, usually no AKI.", "RBC casts localize bleeding to the glomerulus."],
      check: [
        Q("Cola-colored urine, BP 168/102, RBC casts and a rising creatinine. Which syndrome?", "Nephritic syndrome", ["Nephrotic syndrome", "Simple cystitis", "Kidney stone"], "Hematuria, hypertension and RBC casts define nephritic."),
        Q("Which finding is part of nephrotic but not nephritic syndrome?", "Hyperlipidemia", ["Hematuria", "RBC casts", "Hypertension"], "Low albumin drives the liver to make more lipid."),
        Q("Which syndrome usually has no significant AKI?", "Nephrotic syndrome", ["Nephritic syndrome", "Rapidly progressive GN", "Anti-GBM disease"], "The nephrotic filter leaks protein but usually keeps filtering.")
      ],
      bank: [Q("Which urine finding best localizes bleeding to the glomerulus?", "RBC casts", ["Hyaline casts", "Clots in the urine", "Bacteria"], "RBCs molded in the tubule had to enter at the glomerulus.")] },

    { id: "gn-basics", title: "What glomerulonephritis is", goal: "Glomerulonephropathy = immune-mediated injury of the glomerulus (GBM, mesangium, capillary endothelium), marked by proteinuria. Glomerulonephritis (GN) is the inflammatory kind: immune complexes and complement deposit in the glomerulus, neutrophils invade and inflame, and tissue is damaged. All GN is a glomerulonephropathy, but not all glomerulonephropathies are GN. Untreated acute GN progresses to chronic GN.",
      pages: [
        { title: "Three steps of damage", fig: { type: "flow", steps: ["Immune complexes + complement deposit", "Neutrophils invade", "Inflammation", "Tissue damage, leaky GBM"], hi: 0 },
          html: "<p>The deck's three-line summary of GN: <strong>deposits</strong>, then <strong>neutrophils</strong>, then <strong>damage</strong>. The damaged GBM lets protein and even red cells into the filtrate.</p>" },
        { title: "Normal vs inflamed", fig: { type: "slide", deck: D, n: 14 },
          html: "<p>Left: a normal GBM. Right: GN with immune-complex humps, a neutrophil, <strong>mesangial cell proliferation</strong>, a <strong>thickened GBM</strong> and <strong>narrowed capillaries</strong>.</p>" },
        { title: "A family of words", fig: { type: "vs", a: ["Glomerulonephropathy", "blue", ["Any immune injury of the glomerulus", "Marked by proteinuria", "Includes non-inflammatory ones"]], b: ["Glomerulonephritis", "bad", ["The inflammatory subset", "Immune complexes + complement", "Neutrophils invade"]], mid: "⊃" },
          html: "<p><strong>All GN is a glomerulonephropathy, but not every glomerulonephropathy is GN.</strong> Minimal change disease, for example, injures the glomerulus without inflammation.</p>" },
        { title: "If nobody treats it", fig: { type: "line", points: [["Acute GN", 90], ["Weeks", 60], ["Months", 35], ["Years", 15]], max: 100, ylabel: "Kidney function", tone: "bad", note: "Untreated acute GN becomes chronic GN: scarring and fibrosis (illustrative curve)." },
          html: "<p>Most GN is <strong>progressive</strong>. Without timely therapy, acute GN turns into <strong>chronic GN</strong> with glomerular scarring and tubulointerstitial fibrosis. Richard Bright described it in 1827 (Bright's disease).</p>" }
      ],
      remember: ["GN: immune complexes + complement deposit → neutrophils → damage.", "All GN is a glomerulonephropathy; not the reverse.", "Untreated acute GN progresses to chronic GN."],
      check: [
        Q("What starts the injury in glomerulonephritis?", "Immune complexes and complement deposited in the glomerulus", ["Bacteria growing in the tubules", "Stones blocking the ureter", "Low blood flow to the cortex"], "Deposits attract neutrophils that inflame the glomerulus."),
        Q("Which statement about the terms is true?", "All glomerulonephritis is a glomerulonephropathy", ["All glomerulonephropathies are glomerulonephritis", "The two words mean exactly the same", "Glomerulonephritis never causes proteinuria"], "GN is the inflammatory subset of glomerulonephropathy."),
        Q("What happens to most acute GN without timely therapy?", "It progresses to chronic glomerulonephritis", ["It always resolves on its own", "It turns into nephrotic syndrome", "It becomes a kidney stone"], "Ongoing inflammation scars the glomeruli and interstitium.")
      ],
      bank: [Q("Which cell invades the glomerulus after immune complexes deposit?", "Neutrophils", ["Eosinophils", "Red blood cells", "Podocytes"], "Complement activation calls in neutrophils.")] },

    { id: "acute-gn-picture", title: "Spotting acute GN", goal: "Acute GN: edema first in low tissue-pressure areas (eyelids, face, scrotum), hypertension from volume overload, dark and reduced urine, plus nonspecific weakness, fever, abdominal pain and malaise. Labs: high BUN and creatinine; UA with moderate proteinuria, RBCs and RBC casts (virtually pathognomonic). Special tests (complement, ANA, hepatitis, ANCA) depend on the history.",
      pages: [
        { title: "Where it shows", fig: { type: "body", pins: [["eyes", "puffy eyelids", "bad"], ["genitals", "scrotal edema", "bad"], ["heart", "high BP", "bad"], ["bladder", "dark, scant urine", "bad"]] },
          html: "<p>Edema starts where tissue pressure is low: <strong>eyelids, face and scrotum</strong>. Blood pressure rises because the kidneys hold salt and water. Urine is dark and scant.</p>" },
        { title: "The urine tells", fig: { type: "labs", title: "Urinalysis, acute GN", rows: [["Protein", "moderate", "hi"], ["RBCs", "many", "hi"], ["RBC casts", "present", "crit", "virtually pathognomonic"], ["BUN / creatinine", "rising", "hi", "AKI"]] },
          html: "<p><strong>RBC casts are virtually pathognomonic for GN.</strong> Rising BUN and creatinine show the AKI.</p>" },
        { title: "An RBC cast", fig: { type: "slide", deck: D, n: 27 },
          html: "<p>This red tube is an RBC cast: red cells packed into the shape of a tubule. Once you see one, think <strong>glomerulus</strong>.</p>" }
      ],
      remember: ["Edema in low-pressure tissue: eyelids, face, scrotum.", "HTN from volume overload; dark, reduced urine.", "RBC casts: virtually pathognomonic for GN."],
      check: [
        Q("Where does acute GN edema usually show first?", "Eyelids and face", ["Ankles only", "Abdomen as ascites", "Hands and fingers"], "Low tissue pressure there lets fluid collect early."),
        Q("Why is blood pressure high in acute GN?", "Volume overload from salt and water retention", ["Pain from the kidneys", "A catecholamine tumor", "Dehydration"], "The inflamed kidney filters less and keeps volume."),
        Q("Which UA finding is virtually pathognomonic for GN?", "RBC casts", ["White blood cell casts", "Glucose", "Nitrites"], "Red cells molded in tubules came through the glomerulus.")
      ],
      bank: [Q("A boy has puffy eyelids, BP 150/95 and dark scant urine. What does the picture suggest?", "Acute glomerulonephritis", ["Allergic conjunctivitis", "Nephrolithiasis", "Simple cystitis"], "Periorbital edema, HTN and dark urine are the acute GN triad.")] },

    { id: "psgn-core", title: "Mr Red: post-strep GN", goal: "Post-infectious (post-streptococcal) GN appears 1-4 weeks after impetigo, cellulitis, pharyngitis or a URI. It is nephritic: oliguria, edema, hypertension, cola urine with RBC casts, protein < 3 g. Complement (C3, CH50) is LOW and streptozyme titers high. Treatment is supportive (antibiotics for infection, salt and fluid restriction, diuretics, antihypertensives). Children usually recover fully; adults are more prone to CKD.",
      pages: [
        { title: "Ten days ago", fig: { type: "slide", deck: D, n: 25 },
          html: "<p>Mr Red, 33, had a weeping, honey-crusted rash on his chin after a trip: <strong>impetigo</strong>. He got an antibiotic covering strep and staph.</p>" },
        { title: "Now he's back", fig: { type: "patient", icon: "🧔", name: "Mr Red, 33", line: "Puffy eyelids and face for 3 days, very dark urine for 2, headaches, feverish again.", chips: [["BP", "160/100", "bad"], ["Dipstick protein", "3+", "bad"], ["Dipstick blood", "+", "bad"]] },
          html: "<p>New hypertension, facial puffiness and dark urine <strong>a week or two after a skin infection</strong>: the classic post-infectious GN timeline.</p>" },
        { title: "His labs", fig: { type: "labs", title: "Mr Red", rows: [["Creatinine", "4.7", "crit"], ["BUN", "58", "hi"], ["UA", "RBCs, RBC casts", "crit"], ["Complement", "LOW", "lo", "consumed"], ["Streptozyme", "elevated", "hi", "strep antibodies"], ["Protein", "2.75 g/day", "hi", "nephritic range"]] },
          html: "<p>Low complement (used up by immune complexes) plus a raised strep titer points to <strong>post-streptococcal GN</strong>.</p>" },
        { title: "Support while it settles", fig: { type: "tiles", items: [["💊", "Antibiotics", "for any infection, cultures first"], ["🧂", "Salt + fluid restriction", "lowers BP and overload"], ["💧", "Diuretics", "if oliguric or overloaded"], ["🩺", "Antihypertensives", "control BP"]] },
          html: "<p>Treatment is <strong>supportive</strong>. Oliguria and fluid retention usually improve within about a week; hematuria and proteinuria take months. <strong>Children</strong> almost always recover fully; <strong>adults</strong> are more prone to CKD.</p>" }
      ],
      remember: ["PSGN: 1-4 weeks after impetigo, cellulitis, pharyngitis or URI.", "Nephritic picture with LOW complement and high streptozyme.", "Supportive treatment; kids recover best, adults risk CKD."],
      check: [
        Q("Hematuria and edema begin 2 weeks after impetigo. Which complement result fits?", "Low C3", ["High C3", "Normal C3 and C4", "Complement isn't affected"], "Immune complexes consume complement in post-strep GN."),
        Q("What is the main treatment of post-streptococcal GN?", "Supportive care: salt and fluid limits, diuretics, BP control", ["High-dose steroids for everyone", "Plasmapheresis", "Immediate kidney transplant"], "Most cases improve on their own with support."),
        Q("Who has the best chance of full renal recovery after PSGN?", "Children", ["Adults over 60", "Adults with prior kidney disease", "Everyone recovers equally"], "Children recover well; adults are more prone to CKD.")
      ],
      bank: [Q("Which test measures antibodies to a recent strep infection?", "Streptozyme titer", ["Anti-GBM antibody", "Anti-PLA2R antibody", "Serum IgA level"], "A high titer supports a recent strep infection.")] },

    { id: "iga-core", title: "Mr Yellow: IgA nephropathy", goal: "IgA nephropathy (Berger's disease) is the most common acute GN worldwide, usually teens and young adults, more often male. IgA and C3 deposit in the mesangium. Classic: gross hematuria 1-3 days after the start of a URI or GI illness (not weeks). Complement is NORMAL; serum IgA is up in only half. Associated with cirrhosis, celiac disease and HIV. Biopsy is the gold standard. Treat with an ACE inhibitor or ARB, then add an SGLT2 inhibitor; steroids if proteinuria persists.",
      pages: [
        { title: "Blood in the urine, right now", fig: { type: "patient", icon: "🧔", name: "Mr Yellow, 35", line: "Alcoholic with cirrhosis. Chronic bronchitis flare x 3 days; yesterday he began to 'pee blood'.", chips: [["Creatinine", "5.1", "bad"], ["UA", "frank blood, 4+ protein", "bad"], ["24-h protein", "1.8 g", "bad"]] },
          html: "<p>The hematuria started <strong>during</strong> the respiratory infection, not weeks later. And he has <strong>cirrhosis</strong>, one of IgA nephropathy's associations.</p>" },
        { title: "Same day vs weeks later", fig: { type: "vs", a: ["IgA nephropathy", "blue", ["Hematuria 1-3 days into a URI", "Complement NORMAL", "Teens, young adults"]], b: ["Post-strep GN", "bad", ["Hematuria 1-4 weeks after infection", "Complement LOW", "Kids 5-12, adults 60+"]] },
          html: "<p>The deck's own matching drill: hematuria on <strong>day 2</strong> of a URI with normal C3 = IgA nephropathy; hematuria <strong>2-3 weeks</strong> after a skin infection with low C3 = post-infectious GN.</p>" + mn("<strong>IgA = Immediately</strong> (days). <strong>Post-strep = Postponed</strong> (weeks).") },
        { title: "Where the IgA sits", fig: { type: "flow", steps: ["Infection (URI, GI)", "IgA + C3 deposit in the mesangium", "Mesangial cells proliferate", "Hematuria"], hi: 1 },
          html: "<p>Biopsy, the <strong>gold standard</strong>, shows diffuse mesangial IgA and C3. Because IgA nephropathy is sometimes benign, biopsy is saved for AKI or significant proteinuria.</p>" },
        { title: "Treat the pressure and the protein", fig: { type: "ladder", steps: [["1", "ACE inhibitor or ARB, titrated to the max tolerated dose", "good"], ["2", "Add an SGLT2 inhibitor if BP or protein still above goal", "ok"], ["3", "Steroids (prednisone) if proteinuria resists both", "mid"]] },
          html: "<p>Mr Yellow's BP is 160/95 and his protein 1.8 g, both above goal, so he starts an <strong>ACE inhibitor or ARB</strong> pushed to the max tolerated dose, then an SGLT2 inhibitor if needed.</p>" }
      ],
      remember: ["IgA nephropathy: most common acute GN worldwide; hematuria 1-3 days into a URI.", "Complement normal; IgA up in only half; mesangial IgA + C3 on biopsy.", "ACEi/ARB → add SGLT2i → steroids if proteinuria persists."],
      check: [
        Q("A 22-year-old gets cola urine on day 2 of a cold; C3 is normal. Most likely cause?", "IgA nephropathy", ["Post-streptococcal GN", "Minimal change disease", "Membranous nephropathy"], "Hematuria within days of a URI with normal complement is IgA."),
        Q("Where does IgA deposit in IgA nephropathy?", "The glomerular mesangium", ["Linearly along the GBM", "On the podocyte's PLA2R", "In the renal pelvis"], "Biopsy shows mesangial IgA and C3."),
        Q("What is first-line therapy for IgA nephropathy with HTN and proteinuria?", "ACE inhibitor or ARB titrated to the max tolerated dose", ["Prednisone first", "Plasmapheresis", "Antibiotics"], "RAAS blockade lowers both BP and protein leak.")
      ],
      bank: [Q("Which liver disease is associated with IgA nephropathy?", "Cirrhosis", ["Hepatitis A", "Gilbert syndrome", "Fatty liver of pregnancy"], "Cirrhosis impairs IgA clearance, so deposits are common.")] },

    { id: "hsp-core", title: "Mr Purple: IgA vasculitis", goal: "IgA vasculitis (Henoch-Schönlein purpura) is a small-vessel vasculitis, the most common systemic vasculitis of children (3-15, peak 5-7, boys). Often follows a URI. Four features: palpable purpura on dependent skin with normal platelets and clotting, large-joint lower-limb arthritis, colicky abdominal pain (GI bleed, intussusception), and kidney disease that looks exactly like IgA nephropathy. Usually self-limited.",
      pages: [
        { title: "A boy with spots", fig: { type: "patient", icon: "👦", name: "Mr Purple, 12", line: "Nausea and vomiting for 3 days, black stools, and today 1 cm purplish-red spots on his legs.", chips: [["UA", "red urine, 4+ protein", "bad"], ["24-h protein", "1.6 g", "bad"]] },
          html: "<p>Skin, gut and kidney in one child: <strong>IgA vasculitis</strong>, formerly called Henoch-Schönlein purpura.</p>" },
        { title: "Four places", fig: { type: "body", pins: [["legs", "palpable purpura", "bad"], ["feet", "knee, ankle arthritis", "bad"], ["stomach", "colicky pain, GI bleed", "bad"], ["kidneyR", "hematuria", "bad"]] },
          html: "<p><strong>Skin</strong>: palpable purpura in gravity-dependent areas. <strong>Joints</strong>: large lower-limb joints, non-deforming. <strong>Gut</strong>: colicky pain, bleeding, even intussusception. <strong>Kidneys</strong>: hematuria with mild proteinuria.</p>" + mn("<strong>Purple, Painful joints, Pain in belly, Pee blood</strong>: the four P's of HSP.") },
        { title: "The rash", fig: { type: "slide", deck: D, n: 52 },
          html: "<p>Palpable purpura on the foot and ankle. Platelets and clotting are <strong>normal</strong>: the bleeding comes from inflamed small vessels.</p>" },
        { title: "Kidney twin", fig: { type: "vs", a: ["IgA nephropathy", "blue", ["Kidneys only", "Teens, young adults"]], b: ["IgA vasculitis", "mid", ["Skin, gut, joints AND kidneys", "Children 3-15"]], mid: "same kidney lesion" },
          html: "<p>The kidney biopsy looks <strong>identical</strong>. IgA nephropathy stays in the kidney; IgA vasculitis is systemic. Most children recover fully over weeks.</p>" }
      ],
      remember: ["IgA vasculitis (HSP): most common childhood systemic vasculitis, often after a URI.", "Palpable purpura (normal platelets), big-joint arthritis, colicky abdominal pain, hematuria.", "Kidney lesion identical to IgA nephropathy; usually self-limited."],
      check: [
        Q("A 6-year-old has palpable leg purpura, knee swelling and colicky belly pain. Diagnosis?", "IgA vasculitis (Henoch-Schönlein purpura)", ["Immune thrombocytopenia", "Post-streptococcal GN", "Minimal change disease"], "Purpura, arthritis and abdominal pain form the HSP picture."),
        Q("What are the platelet count and clotting tests in IgA vasculitis?", "Normal", ["Platelets very low", "PT very prolonged", "Both always abnormal"], "The purpura comes from vasculitis, not a bleeding disorder."),
        Q("How does IgA vasculitis differ from IgA nephropathy?", "It also affects skin, gut and joints", ["Its kidney biopsy looks different", "It only affects adults", "It never causes hematuria"], "Same kidney lesion, but vasculitis is systemic.")
      ],
      bank: [Q("Which gut complication of IgA vasculitis is mostly seen in children?", "Intussusception", ["Appendicitis", "Gallstones", "Pancreatic cancer"], "The deck notes adults rarely develop it.")] },

    { id: "antigbm-core", title: "Mr Green: anti-GBM disease", goal: "In anti-GBM GN the body makes antibodies against a collagen found only in the glomerulus and alveoli. With lung hemorrhage it is Goodpasture's syndrome: hemoptysis, dyspnea, infiltrates, plus a rapidly progressive GN. Risk: genetic susceptibility plus smoking, hydrocarbons or a recent URI. Complement normal, no fever or arthralgias. Biopsy (linear deposits) is the test of choice. Treat urgently with plasmapheresis plus prednisone and cyclophosphamide.",
      pages: [
        { title: "Coughing blood", fig: { type: "patient", icon: "🧑", name: "Mr Green, 27", line: "A week of URI, then this morning dyspnea, hemoptysis and a severe headache.", chips: [["BP", "170/96", "bad"], ["Creatinine", "4.7", "bad"], ["Hgb", "10.5", "bad"], ["CXR", "bilateral infiltrates", "bad"]] },
          html: "<p>Lungs bleeding <strong>and</strong> kidneys failing in a young man: a pulmonary-renal syndrome. Think <strong>Goodpasture's</strong>.</p>" },
        { title: "One target, two organs", fig: { type: "body", pins: [["lungs", "alveolar hemorrhage", "bad"], ["kidneyL", "rapidly progressive GN", "bad"]] },
          html: "<p>The antibody targets a type of collagen found in only two places: the <strong>glomerular basement membrane</strong> and the <strong>alveoli</strong>. That is why lungs and kidneys fail together.</p>" },
        { title: "A smooth line on biopsy", fig: { type: "vs", a: ["Linear deposits", "bad", ["Antibody coats the GBM evenly", "Anti-GBM disease"]], b: ["Granular deposits", "blue", ["Lumpy immune complexes", "PSGN, IgA, lupus..."]] },
          html: "<p>Renal biopsy is the <strong>diagnostic test of choice</strong>: antibody lined up evenly along the GBM gives a <strong>linear</strong> pattern. Biopsy also separates it from ANCA vasculitis, which looks almost the same clinically.</p>" + mn("<strong>Linear</strong> = <strong>L</strong>ong smooth antibody coat = anti-GBM.") },
        { title: "Wash out the antibody", fig: { type: "flow", steps: ["Urgent nephrology", "Plasmapheresis: remove antibody", "Prednisone + cyclophosphamide: stop new antibody"], hi: 1 },
          html: "<p>A pulmonary-renal syndrome needs <strong>emergent nephrology</strong>, and treatment may start before confirmation. Early diagnosis is what saves lives and kidneys.</p>" }
      ],
      remember: ["Anti-GBM: antibody to collagen in glomerulus and alveoli; + lung hemorrhage = Goodpasture's.", "Hemoptysis, RPGN, normal complement, no fever or arthralgias.", "Biopsy: linear deposits; treat with plasmapheresis + prednisone + cyclophosphamide."],
      check: [
        Q("Why do lungs and kidneys fail together in Goodpasture's?", "The antibody targets collagen found in both the GBM and alveoli", ["Kidney failure floods the lungs with fluid", "A virus infects both organs", "Clots travel from kidney to lung"], "That collagen lives almost only in those two places."),
        Q("What immunofluorescence pattern does anti-GBM disease show?", "Linear deposits", ["Granular deposits", "No deposits at all", "Mesangial IgA"], "Antibody coats the basement membrane evenly."),
        Q("Which treatment removes circulating anti-GBM antibodies?", "Plasmapheresis", ["Hemodialysis", "Antibiotics", "An SGLT2 inhibitor"], "Plasma exchange physically clears the antibody.")
      ],
      bank: [Q("Which exposure raises anti-GBM risk in a susceptible person?", "Smoking", ["Sun exposure", "High-protein diet", "Caffeine"], "Smoking and hydrocarbons injure the alveoli and expose the antigen.")] },

    { id: "nephrotic-core", title: "Three nephrotic patterns", goal: "Two-thirds of nephrotic syndrome is idiopathic, mostly three diseases. Minimal change disease: foot processes flatten, light microscopy normal, children, responds to steroids. Membranous nephropathy: anti-PLA2R antibodies, deposits under the podocytes thicken the GBM; adults 50-70, leading cause in non-diabetic adults. FSGS: podocytes detach and leave bare GBM that scars; linked to obesity, diabetes, HIV; Black patients.",
      pages: [
        { title: "Same presentation, three injuries", fig: { type: "slide", deck: D, n: 101 },
          html: "<p>All three cause heavy proteinuria, low albumin and edema. The difference is <strong>what happens to the podocyte</strong>: it flattens (minimal change), gets deposits beneath it (membranous), or is lost (FSGS).</p>" },
        { title: "Who gets which", fig: { type: "grid", cols: ["", "Minimal change", "Membranous", "FSGS"], rows: [["Typical patient", "child", "adult 50-70", "obesity, diabetes, HIV"], ["Podocyte", "foot processes flatten", "deposits beneath it", "detaches, bare GBM"], ["Clue", "normal light microscopy", "anti-PLA2R antibody", "focal, segmental scars"], ["Outcome", "steroid-responsive", "risk stratify", "permanent scarring"]], hiCol: 0 },
          html: "<p>These clues come straight from the deck's Pause & Recall: child with near-normal light microscopy = minimal change; anti-PLA2R = membranous; obesity with focal scars = FSGS.</p>" },
        { title: "A child with puffy eyes", fig: { type: "patient", icon: "👧", name: "Lily, 4", line: "Swollen eyelids and legs over a week after a cold. Foamy urine.", chips: [["Urine protein", "4+", "bad"], ["Albumin", "1.9", "bad"], ["Cholesterol", "high", "bad"]] },
          html: "<p>Nephrotic syndrome in a young child is <strong>minimal change disease</strong> until proven otherwise. The drug of choice is <strong>prednisone</strong>, and most children remit.</p>" }
      ],
      remember: ["Minimal change: children, flattened foot processes, normal light microscopy, steroids work.", "Membranous: adults 50-70, anti-PLA2R, deposits thicken the GBM.", "FSGS: podocyte loss and scarring; obesity, diabetes, HIV."],
      check: [
        Q("A 5-year-old has nephrotic syndrome. Most likely cause?", "Minimal change disease", ["Membranous nephropathy", "FSGS", "Diabetic nephropathy"], "Minimal change causes most nephrotic syndrome in young children."),
        Q("A 62-year-old has nephrotic syndrome and anti-PLA2R antibodies. Diagnosis?", "Membranous nephropathy", ["Minimal change disease", "IgA nephropathy", "Post-streptococcal GN"], "Anti-PLA2R targets the podocyte in membranous."),
        Q("Which disease leaves bare GBM that scars because podocytes are lost?", "FSGS", ["Minimal change disease", "IgA vasculitis", "Simple renal cyst"], "Podocytes can't divide, so lost ones leave scars.")
      ],
      bank: [Q("What is the drug of choice for minimal change disease?", "Prednisone", ["Cyclophosphamide", "An ACE inhibitor alone", "Plasmapheresis"], "The injury is functional and steroid-responsive.")] },

    { id: "ain-core", title: "A drug hurts the kidney", goal: "Tubulointerstitial disease affects the nephron outside the glomerulus. Acute interstitial nephritis (AIN) is mostly drug-induced: antibiotics (penicillins, cephalosporins, sulfa, fluoroquinolones), PPIs and NSAIDs. It usually appears 7-14 days after starting the drug (NSAIDs and PPIs: weeks to months). The allergic triad (fever, rash, eosinophilia) is uncommon and rare with PPIs and NSAIDs. Treatment: stop the drug and document the allergy.",
      pages: [
        { title: "Outside the glomerulus", fig: { type: "nephron", hi: ["pct", "dlh", "tal", "dct", "cd"] },
          html: "<p>Tubulointerstitial disease hits the <strong>tubules and the tissue between them</strong>, not the glomerulus. Acute = AIN; chronic = fibrosis and tubular atrophy.</p>" },
        { title: "Ten days into an antibiotic", fig: { type: "patient", icon: "👩", name: "Ms. Ortiz, 45", line: "Day 10 of a cephalosporin for cellulitis. New rash, low fever, rising creatinine.", chips: [["Creatinine", "2.4", "bad"], ["Eosinophils", "high", "bad"], ["UA", "sterile pyuria", "bad"]] },
          html: "<p>Fever, rash and eosinophilia about <strong>7-14 days</strong> after starting a drug is drug-induced AIN. Beta-lactams give the classic triad most often.</p>" },
        { title: "The usual suspects", fig: { type: "tiles", items: [["💊", "Antibiotics", "penicillins, cephalosporins, sulfa, fluoroquinolones"], ["🧪", "PPIs", "omeprazole, pantoprazole (Protonix), esomeprazole (Nexium)"], ["🩹", "NSAIDs", "weeks to months of use"], ["➕", "Others", "diuretics, allopurinol, anticonvulsants, H2 blockers"]] },
          html: "<p><strong>PPIs and NSAIDs</strong> are the exceptions: AIN can start after weeks or months, and the allergic triad is <strong>rare</strong>. A normal eosinophil count does not rule AIN out.</p>" },
        { title: "Stop it, write it down", fig: { type: "flow", steps: ["Stop the drug", "Document the allergy", "Supportive care (dialysis if needed)", "No better? Steroid trial"], hi: 0 },
          html: "<p>Stopping the culprit is usually enough. If the kidney doesn't recover, a trial of steroids may be tried.</p>" }
      ],
      remember: ["AIN: mostly drugs (antibiotics, PPIs, NSAIDs), 7-14 days after starting.", "NSAIDs and PPIs: after weeks to months, triad rare.", "Allergic triad fever, rash, eosinophilia is uncommon; treat by stopping the drug."],
      check: [
        Q("Rash, fever and eosinophilia 10 days into penicillin, creatinine rising. Diagnosis?", "Drug-induced acute interstitial nephritis", ["Post-streptococcal GN", "Minimal change disease", "Prerenal azotemia"], "The allergic triad after a drug points to AIN."),
        Q("What is the first step in treating drug-induced AIN?", "Stop the offending drug", ["Start plasmapheresis", "Give IV antibiotics", "Begin an ACE inhibitor"], "Removing the trigger usually lets the kidney recover."),
        Q("A patient on a PPI for 8 weeks has AKI but no rash or eosinophilia. Is AIN ruled out?", "No; PPI AIN rarely shows the triad", ["Yes; eosinophilia is required", "Yes; PPIs cannot cause AIN", "No, but only if fever is present"], "PPIs and NSAIDs seldom cause the allergic triad.")
      ],
      bank: [Q("Which drug class is the most common cause of AIN?", "Antibiotics", ["Statins", "Beta-blockers", "Insulin"], "Antibiotics cause about half of drug-induced AIN.")] },

    { id: "pckd-core", title: "Kidneys full of cysts", goal: "Simple renal cysts are common after 50 and rarely matter. Autosomal dominant PCKD is one of the most common inherited disorders: cysts grow throughout both kidneys and often progress to ESRD. Patients have flank or abdominal pain, hematuria and hypertension; large kidneys may be palpable; liver, spleen and pancreas cysts occur. Ultrasound is the diagnostic study of choice.",
      pages: [
        { title: "One cyst vs a kidney of cysts", fig: { type: "vs", a: ["Simple cyst", "good", ["Common after 50", "Rarely symptomatic", "Little clinical significance"]], b: ["Polycystic kidney disease", "bad", ["Inherited (autosomal dominant)", "Cysts all through both kidneys", "Can progress to ESRD"]] },
          html: "<p>A single smooth cyst is usually nothing. <strong>Generalized cysts throughout both kidneys</strong> are a disease that can end in dialysis.</p>" },
        { title: "The size of a football", fig: { type: "slide", deck: D, n: 136 },
          html: "<p>A PCKD kidney next to a real football. Enlarged kidneys stretch the capsule, which causes <strong>back and flank pain</strong>, and may be palpable on exam.</p>" },
        { title: "What he notices", fig: { type: "patient", icon: "👨", name: "Mr. Novak, 38", line: "Dull flank pain, episodes of red urine, high BP. His father was on dialysis at 55.", chips: [["BP", "152/96", "bad"], ["Exam", "palpable kidneys", "bad"], ["Ultrasound", "many cysts", "bad"]] },
          html: "<p>Pain, hematuria, hypertension and a <strong>family history</strong> of kidney failure. <strong>Ultrasound</strong> is the study of choice to diagnose PCKD.</p>" }
      ],
      remember: ["Simple cysts: common after 50, usually harmless.", "ADPKD: inherited, cysts through both kidneys, can progress to ESRD.", "Flank pain, hematuria, HTN, palpable kidneys; ultrasound is the study of choice."],
      check: [
        Q("What is the diagnostic study of choice for PCKD?", "Renal ultrasound", ["Renal biopsy", "Cystoscopy", "Voiding cystourethrogram"], "Ultrasound shows the many cysts without radiation."),
        Q("How is ADPKD inherited?", "Autosomal dominant", ["Autosomal recessive", "X-linked", "Not inherited"], "Each child of an affected parent has a 50% chance."),
        Q("A 70-year-old has one small smooth renal cyst on CT. What does it usually mean?", "Little clinical significance", ["Early PCKD", "Renal cell carcinoma", "Need for dialysis"], "Simple cysts are common with age and rarely matter.")
      ],
      bank: [Q("Besides the kidneys, where else do ADPKD cysts often appear?", "Liver, spleen and pancreas", ["Lungs and brain", "Thyroid and adrenals", "Bones and joints"], "The deck lists hepatic, splenic and pancreatic cysts.")] }
  ] };

  /* =============================== TIER 2 · STANDARD DETAILS =============================== */
  T.units["t2|glomerular-disorders"] = { chunks: [
    { id: "pathology-words", title: "Reading a biopsy report", goal: "Focal = < 50% of glomeruli; diffuse = all glomeruli. Segmental = part of the tuft (< 50%); global = the whole tuft. Proliferative = more cells; sclerosing = scarring; necrotizing = cell death. Rapidly progressive GN (RPGN) loses > 50% of nephron function over weeks; indolent disease can become chronic GN and ESRD.",
      pages: [
        { title: "How many, how much", fig: { type: "quad", x: ["Part of the tuft", "Whole tuft"], y: ["Some glomeruli", "All glomeruli"], cells: [["Focal + segmental", "some glomeruli, part of each tuft", "mid"], ["Focal + global", "some glomeruli, whole tuft", "mid"], ["Diffuse + segmental", "every glomerulus, part of each", "bad"], ["Diffuse + global", "every glomerulus, whole tuft", "bad"]] },
          html: "<p><strong>Focal vs diffuse</strong> counts glomeruli (some vs all). <strong>Segmental vs global</strong> describes one tuft (part vs whole). FSGS = focal and segmental.</p>" },
        { title: "What the cells are doing", fig: { type: "tiles", items: [["➕", "Proliferative", "more glomerular cells"], ["🪨", "Sclerosing", "scar tissue"], ["💀", "Necrotizing", "areas of cell death"]] },
          html: "<p>All three make the GBM leaky, letting protein and red cells into the filtrate. Persistent injury leaves permanent scarring and fibrosis.</p>" },
        { title: "Fast or slow", fig: { type: "vs", a: ["Rapidly progressive (RPGN)", "bad", ["> 50% of nephron function lost over weeks", "Rapid AKI, may be permanent"]], b: ["Indolent", "mid", ["Prolonged inflammation", "Chronic GN, may reach ESRD"]] },
          html: "<p>GN can race (RPGN) or smolder. Both can end in permanent damage.</p>" }
      ],
      remember: ["Focal < 50% of glomeruli, diffuse = all; segmental = part of a tuft, global = whole tuft.", "Proliferative = more cells, sclerosing = scar, necrotizing = cell death.", "RPGN: > 50% of function lost over weeks."],
      check: [
        Q("A biopsy shows lesions in 30% of glomeruli. What is the term?", "Focal", ["Diffuse", "Global", "Necrotizing"], "Focal means fewer than half of the glomeruli."),
        Q("What does 'segmental' describe?", "Only part of one glomerular tuft is involved", ["Every glomerulus is involved", "The whole tuft is scarred", "Cells are dying"], "Segmental vs global is about one tuft."),
        Q("What defines rapidly progressive GN?", "Loss of over half of nephron function within weeks", ["Proteinuria over 3 g/day", "Hematuria lasting a year", "Only one kidney affected"], "RPGN is defined by speed and magnitude of loss.")
      ],
      bank: [Q("Which biopsy word means scarring?", "Sclerosing", ["Proliferative", "Necrotizing", "Diffuse"], "Sclerosis is scar tissue in the glomerulus.")] },

    { id: "gn-workup", title: "The GN lab panel", goal: "When no cause is obvious: C3 and C4 (low = consumption by inflammation), anti-GBM antibody, ANA and anti-dsDNA (lupus), ANCA (PR3, MPO: vasculitis), HIV, hepatitis B and C, anti-PLA2R, SPEP and UPEP. A renal biopsy is usually needed; expedite it in suspected GN. Before biopsy, stop antiplatelets and NOACs.",
      pages: [
        { title: "Each test, one question", fig: { type: "labs", title: "Acute GN work-up", rows: [["C3 / C4", "low?", "lo", "consumed by inflammation"], ["Anti-GBM", "positive?", "hi", "anti-GBM GN"], ["ANA, anti-dsDNA", "positive?", "hi", "lupus"], ["ANCA (PR3, MPO)", "positive?", "hi", "vasculitis"], ["HIV, HBV, HCV", "positive?", "hi", "infection-related GN"], ["Anti-PLA2R", "positive?", "hi", "membranous"], ["SPEP / UPEP", "spike?", "hi", "paraprotein"]] },
          html: "<p>Order the panel <strong>when the cause isn't apparent</strong>. ANCAs are autoantibodies against neutrophil granules and monocyte lysosomes.</p>" },
        { title: "Low complement narrows it", fig: { type: "vs", a: ["Complement LOW", "bad", ["Post-strep GN", "Lupus nephritis", "Some IgA vasculitis after strep"]], b: ["Complement NORMAL", "good", ["IgA nephropathy", "Anti-GBM disease"]] },
          html: "<p>Immune complexes <strong>use up complement</strong>. IgA nephropathy and anti-GBM disease leave it normal.</p>" + std("Lupus nephritis lowering complement is standard teaching; the deck lists C3/C4 and lupus serologies together.") },
        { title: "Then the biopsy", fig: { type: "slide", deck: D, n: 64 },
          html: "<p>A needle takes a small core under ultrasound. The patient must be <strong>off antiplatelet agents and NOACs</strong> first (timing depends on the drug). In suspected GN, <strong>expedite</strong> the biopsy.</p>" }
      ],
      remember: ["Panel: C3/C4, anti-GBM, ANA/dsDNA, ANCA, HIV/HBV/HCV, anti-PLA2R, SPEP/UPEP.", "Low complement = consumption (PSGN, lupus); normal in IgA and anti-GBM.", "Biopsy usually needed; stop antiplatelets and NOACs first."],
      check: [
        Q("Which antibody test points toward a small-vessel vasculitis?", "ANCA (PR3, MPO)", ["Anti-PLA2R", "Streptozyme", "Anti-dsDNA"], "ANCA targets neutrophil granules in vasculitis."),
        Q("Why would C3 be low in acute GN?", "Complement is consumed by immune-complex inflammation", ["The liver stops making it", "It leaks into the urine", "Steroids lower it"], "Activated complement gets used up."),
        Q("What must be stopped before a renal biopsy?", "Antiplatelet agents and NOACs", ["ACE inhibitors and ARBs", "Statins", "Vitamin D"], "They raise bleeding risk from the needle.")
      ],
      bank: [Q("Which two tests point toward lupus as the cause of GN?", "ANA and anti-dsDNA", ["ANCA and anti-GBM", "Anti-PLA2R and SPEP", "Streptozyme and HIV"], "Anti-dsDNA is specific for SLE.")] },

    { id: "biopsy-patterns", title: "Granular, linear or nothing", goal: "Immunofluorescence on biopsy types the GN. Granular deposits (immune complexes): post-strep GN, IgA nephropathy, IgA vasculitis, HIV/HBV/HCV GN, cryoglobulinemia, lupus. Linear deposits: anti-GBM GN. Minimal or no deposits (pauci-immune): ANCA vasculitis such as granulomatosis with polyangiitis (Wegener's) and eosinophilic granulomatosis with polyangiitis (Churg-Strauss).",
      pages: [
        { title: "Three patterns", fig: { type: "grid", cols: ["Pattern", "Means", "Seen in"], rows: [["Granular", "immune complexes", "PSGN, IgA, HSP, HIV/HBV/HCV, cryo, lupus"], ["Linear", "antibody along the GBM", "anti-GBM GN"], ["Little or none", "pauci-immune", "GPA, EGPA (ANCA vasculitis)"]], hiCol: 0 },
          html: "<p>Granular is the <strong>common</strong> pattern. Linear has <strong>one</strong> answer. Nothing there means a <strong>vasculitis</strong>.</p>" + mn("<strong>Pauci</strong> = few: few deposits, so the injury comes from ANCA-driven vessel inflammation.") },
        { title: "Lumps vs a line", fig: { type: "vs", a: ["Granular", "blue", ["Lumpy complexes trapped in the glomerulus", "Complement activates"]], b: ["Linear", "bad", ["Antibody binds the GBM itself", "Smooth even line"]] },
          html: "<p>The deck's checkpoint: granular deposits in a patient with hematuria, HTN and rising creatinine = <strong>immune-complex deposition with complement activation</strong>.</p>" },
        { title: "The vasculitis names", fig: { type: "tiles", items: [["🫁", "Granulomatosis with polyangiitis", "GPA, formerly Wegener's"], ["🦠", "Eosinophilic GPA", "EGPA, formerly Churg-Strauss"]] },
          html: "<p>Both are <strong>pauci-immune</strong>: few or no deposits on immunofluorescence.</p>" }
      ],
      remember: ["Granular = immune complexes (PSGN, IgA, HSP, viral, cryo, lupus).", "Linear = anti-GBM.", "None/minimal = pauci-immune ANCA vasculitis (GPA, EGPA)."],
      check: [
        Q("Immunofluorescence shows granular deposits. Which mechanism fits?", "Immune-complex deposition with complement activation", ["Antibody binding evenly along the GBM", "Pauci-immune vasculitis", "Tubular toxicity"], "Granular means trapped immune complexes."),
        Q("A biopsy shows almost no deposits but crescents. Which disease group?", "ANCA vasculitis (pauci-immune)", ["Post-streptococcal GN", "IgA nephropathy", "Anti-GBM disease"], "Pauci-immune means few deposits."),
        Q("Which disease gives linear deposits?", "Anti-GBM glomerulonephritis", ["IgA nephropathy", "Lupus nephritis", "Post-streptococcal GN"], "Antibody coats the GBM evenly.")
      ],
      bank: [Q("Which is the former name of granulomatosis with polyangiitis?", "Wegener's granulomatosis", ["Churg-Strauss syndrome", "Berger's disease", "Goodpasture's syndrome"], "GPA replaced the eponym Wegener's.")] },

    { id: "gn-treatment", title: "Treating acute GN", goal: "General: aggressive BP reduction, usually with an ACE inhibitor or ARB (SGLT2 inhibitors help waste sodium); treat the cause, often with immunosuppression (steroids, cytotoxics); salt and water restriction, diuretics, dialysis for volume overload. PSGN is supportive. The deck's checkpoint: with Cr 4.7, BP 160/100, edema and oliguria, first assess AKI urgently, control volume and BP and treat infection; don't give steroids to everyone or start an SGLT2 inhibitor during unstable AKI.",
      pages: [
        { title: "Three jobs", fig: { type: "tiles", items: [["🩺", "Lower the BP", "ACE inhibitor or ARB; SGLT2 inhibitor wastes sodium"], ["🎯", "Treat the cause", "often steroids + cytotoxic drugs"], ["💧", "Fix the volume", "salt and water limits, diuretics, maybe dialysis"]] },
          html: "<p>Every acute GN gets the same three jobs. The specific cause decides the immunosuppression.</p>" },
        { title: "Safest first move", fig: { type: "monitor", bp: "160/100", hr: 92, uo: "low", extra: [["Creatinine", "4.7", "mg/dL"]] },
          html: "<p>Infection-related GN is suspected, the patient is oliguric and edematous. The priority is to <strong>assess the AKI urgently, control volume and BP, and treat the infection</strong>. High-dose steroids for everyone, starting an SGLT2 inhibitor during unstable AKI, or discharging are all wrong.</p>" },
        { title: "IgA's goals", fig: { type: "bars", items: [["Proteinuria goal", 25, "< 0.5 g/day", "good"], ["BP goal", 65, "< 130/80", "good"]], note: "Titrate the ACE inhibitor or ARB to the max tolerated dose to reach both." },
          html: "<p>In IgA nephropathy, start RAAS blockade for HTN or proteinuria > 500 mg/day, aiming for protein <strong>< 0.5 g/day</strong> and BP <strong>< 130/80</strong>. Add an SGLT2 inhibitor if either goal is missed; then prednisone or another immunosuppressant if proteinuria persists.</p>" }
      ],
      remember: ["Acute GN: lower BP (ACEi/ARB), treat the cause, manage volume.", "Unstable AKI: assess urgently, control volume/BP, treat infection first.", "IgA goals: protein < 0.5 g/day, BP < 130/80."],
      check: [
        Q("Which drug class is usually used to lower BP in acute GN?", "ACE inhibitor or ARB", ["Beta-blocker", "Calcium supplement", "Alpha-agonist"], "RAAS blockade lowers BP and protein leak together."),
        Q("Oliguric suspected post-infectious GN, Cr 4.7, BP 160/100. Safest first priority?", "Assess AKI urgently, control volume and BP, treat infection", ["High-dose steroids right away", "Start an SGLT2 inhibitor now", "Discharge; it resolves on its own"], "Stabilize the AKI and volume before anything else."),
        Q("IgA nephropathy on a max-dose ARB still has 1 g/day protein. Next step?", "Add an SGLT2 inhibitor", ["Stop the ARB", "Start plasmapheresis", "Add a second ARB"], "The deck adds SGLT2 inhibition when goals aren't met.")
      ],
      bank: [Q("What does an SGLT2 inhibitor add in acute GN?", "It wastes sodium, helping BP and volume", ["It kills bacteria", "It removes antibodies", "It replaces albumin"], "Blocking sodium-glucose reabsorption increases sodium loss.")] },

    { id: "psgn-details", title: "Post-strep GN, the details", goal: "Classically group A beta-hemolytic strep, increasingly staph; also S. aureus bacteremia, endocarditis, shunt infections, and viral, fungal or parasitic infections. Mechanisms: circulating immune complexes, strep antigens planted in the GBM, molecular mimicry. Most common in children 5-12 and adults 60+, males. Less common in developed countries (antibiotics). Low C3 and CH50; streptozyme may be blunted by prior antibiotics. Biopsy if no improvement within a week. Some adults develop RPGN; prognosis worst with pre-existing kidney disease.",
      pages: [
        { title: "Three ways strep hurts the glomerulus", fig: { type: "flow", steps: ["Circulating immune complexes deposit", "Strep antigens planted in the GBM", "Molecular mimicry: antibodies cross-react"], vertical: true },
          html: "<p>Any of these can drive post-infectious GN. The nephritogenic strain may even turn the patient's own IgG against them.</p>" },
        { title: "Not just strep throat", fig: { type: "tiles", items: [["🦠", "Strep (group A)", "impetigo, pharyngitis, URI"], ["🧫", "Staph", "increasingly common; bacteremia"], ["❤️", "Endocarditis", "and shunt infections"], ["🌍", "Others", "viral, fungal, parasitic"]] },
          html: "<p>GN appears <strong>1-4 weeks</strong> after the infection. Staph is a growing cause.</p>" },
        { title: "Two peaks", fig: { type: "bars", items: [["Children 5-12", 80, "peak", "bad"], ["Adults 20-59", 25, "less common", "mid"], ["Adults 60+", 75, "peak", "bad"]], note: "Twice as common in males (relative heights illustrative)." },
          html: "<p>PSGN is less common in developed countries because strep infections get treated early.</p>" },
        { title: "When the streptozyme lies", fig: { type: "labs", title: "Possible PSGN", rows: [["C3, CH50", "low", "lo"], ["Streptozyme", "normal", "ok", "blunted by antibiotics or non-strep organism"], ["Not better in a week", "biopsy", "crit", "rule out other causes"]] },
          html: "<p>A normal streptozyme doesn't exclude PSGN if antibiotics were given or the bug wasn't strep. If the patient doesn't improve within a week, <strong>biopsy</strong>.</p>" }
      ],
      remember: ["Causes: group A strep, increasingly staph, endocarditis, shunts, others.", "Peaks: children 5-12 and adults 60+.", "Streptozyme may be blunted; biopsy if no improvement in a week."],
      check: [
        Q("A patient with PSGN features had antibiotics early; the streptozyme is normal. What does that mean?", "PSGN is still possible; antibiotics can blunt the titer", ["PSGN is ruled out", "It must be anti-GBM disease", "The lab is always wrong"], "Early antibiotics can blunt the antibody response."),
        Q("Which age groups have the most PSGN?", "Children 5-12 and adults over 60", ["Infants under 1 only", "Adults 20-40 only", "Teenagers only"], "PSGN is bimodal by age."),
        Q("When is a biopsy needed in suspected PSGN?", "When the patient doesn't improve within about a week", ["Always on day one", "Never", "Only if complement is normal"], "Failure to improve suggests another cause.")
      ],
      bank: [Q("Which mechanism describes antibodies against strep that also hit glomerular proteins?", "Molecular mimicry", ["Linear anti-GBM binding", "Podocyte detachment", "Papillary necrosis"], "The antibody cross-reacts because the proteins look alike.")] },

    { id: "iga-details", title: "IgA nephropathy, the details", goal: "Most common acute GN worldwide, especially Asians and Caucasians; rare in Black patients; teens and 20s; males. Cause unknown. Associated: cirrhosis, celiac disease, HIV. Presentations: gross hematuria 1-3 days after a URI, GI illness or flu-like illness; or microscopic hematuria with mild proteinuria found on routine UA; rarely nephrotic or RPGN. Flank pain and low fever can mimic UTI or a stone. Biopsy reserved for AKI or proteinuria ≥ 0.5 g/day. Worst prognostic sign: proteinuria > 1 g/day.",
      pages: [
        { title: "Who and what goes with it", fig: { type: "tiles", items: [["🌏", "Asians, Caucasians", "teens and 20s, males"], ["🍺", "Cirrhosis", "association"], ["🍞", "Celiac disease", "association"], ["🧬", "HIV", "association"]] },
          html: "<p>These associated diseases often carry silent mesangial IgA on autopsy.</p>" },
        { title: "Three ways it shows up", fig: { type: "ladder", steps: [["Most common", "Gross hematuria 1-3 days after a URI or GI illness", "bad"], ["Common", "Microscopic hematuria + mild protein on a routine UA", "mid"], ["Rare", "Nephrotic syndrome or RPGN", "bad"]] },
          html: "<p>Many cases are found by accident on a routine urinalysis.</p>" },
        { title: "Looks like a UTI or a stone", fig: { type: "body", pins: [["flankR", "flank pain", "bad"], ["bladder", "red urine", "bad"]] },
          html: "<p>Flank pain (from the stretched renal capsule) and low-grade fever can <strong>mimic a UTI or kidney stone</strong>.</p>" },
        { title: "Prognosis", fig: { type: "meter", label: "Daily proteinuria", value: 1.8, pin: "Mr Yellow 1.8 g", unit: "g", max: 3, bands: [[0.5, "goal", "good"], [1, "watch", "ok"], [3, "worse prognosis", "bad"]] },
          html: "<p>The most unfavorable prognostic sign is <strong>proteinuria > 1 g/day</strong>. Some remit, some progress to CKD and ESRD over decades, the rest stay stable with microscopic hematuria.</p>" }
      ],
      remember: ["Associations: cirrhosis, celiac disease, HIV.", "Gross hematuria 1-3 days after illness; may mimic UTI or stone.", "Worst prognostic sign: proteinuria > 1 g/day."],
      check: [
        Q("A man with celiac disease has hematuria 2 days after a GI bug. Likely kidney cause?", "IgA nephropathy", ["Post-streptococcal GN", "Membranous nephropathy", "ADPKD"], "Celiac is associated and timing is days, not weeks."),
        Q("Which finding carries the worst prognosis in IgA nephropathy?", "Proteinuria over 1 g/day", ["Normal complement", "Young age", "Microscopic hematuria alone"], "More protein means more glomerular damage."),
        Q("Why can IgA nephropathy be mistaken for a UTI or stone?", "Flank pain and low-grade fever", ["Positive nitrites", "Calcium in the urine", "Dysuria with frequency"], "Capsule stretch gives flank pain, plus mild fever.")
      ],
      bank: [Q("When is a biopsy usually done in IgA nephropathy?", "With AKI or proteinuria of at least 0.5 g/day", ["For every patient at diagnosis", "Only after ESRD", "Never; serum IgA is enough"], "Mild cases can be benign, so biopsy is saved for worse disease.")] },

    { id: "hsp-details", title: "IgA vasculitis, the details", goal: "Small-vessel vasculitis of unknown cause, most common in children 3-15 (peak 5-7), boys 2:1; fall, winter and spring; half follow a URI, often strep. Purpura starts as symmetric crops of wheals in dependent tissue. Arthritis is oligoarticular (1-4 large lower-limb joints), non-deforming. GI: colicky pain, ileus, bleeding, intussusception. Kidney: hematuria ± RBC casts, worse in adults. IgA up in half or more; C3/C4 low in many, especially after strep. Diagnosis clinical (skin or kidney biopsy if unclear). Most recover; one-third recur, usually milder.",
      pages: [
        { title: "Seasons and triggers", fig: { type: "cycle", nodes: ["Fall", "Winter", "Spring", "Summer: rare"], center: "IgA vasculitis" },
          html: "<p>Half of cases follow a URI, often strep. Peak age 5-7, boys twice as often.</p>" },
        { title: "Swollen legs", fig: { type: "slide", deck: D, n: 53 },
          html: "<p>Localized subcutaneous edema of the lower legs and feet. The arthritis hits <strong>1-4 large lower-limb joints</strong>: very swollen and tender but <strong>non-deforming</strong>.</p>" },
        { title: "The gut can get serious", fig: { type: "flow", steps: ["Colicky pain, N/V", "Transient ileus", "GI bleeding", "Intussusception, ischemia, perforation"], hi: 3 },
          html: "<p>Massive bleeding is rare. <strong>Intussusception</strong> is a child's complication; adults rarely get it. Adults get worse kidney disease instead.</p>" },
        { title: "Usually self-limited", fig: { type: "flow", steps: ["Classic picture: clinical diagnosis", "Unclear? Skin or kidney biopsy", "Outpatient: OTC pain relief", "Recovers over weeks; 1/3 recur (milder)"] },
          html: "<p>Patients without significant kidney involvement can be managed at home. The deck's checkpoint: a child with 1.6 g/day protein still needs <strong>BP, eGFR and proteinuria assessed and a renal specialist</strong>; don't assume the kidney disease is mild.</p>" }
      ],
      remember: ["Children 3-15, boys, fall to spring; half after a URI.", "Purpura in dependent tissue, oligoarthritis of big leg joints, GI pain/bleed/intussusception.", "Clinical diagnosis; usually recovers; significant proteinuria needs renal evaluation."],
      check: [
        Q("A 12-year-old with HSP has 1.6 g/day protein. Best next approach?", "Assess BP, eGFR and proteinuria; arrange renal specialist evaluation", ["Reassure: HSP kidney disease is always mild", "Treat as minimal change disease", "Stop follow-up once the rash fades"], "Significant proteinuria needs kidney evaluation."),
        Q("What is the arthritis of IgA vasculitis like?", "Swollen large leg joints, non-deforming", ["Small hand joints with deformity", "Spine only", "Migratory and destructive"], "It's an oligoarthritis that heals without damage."),
        Q("How is IgA vasculitis usually diagnosed when the picture is classic?", "Clinically", ["Always by kidney biopsy", "By serum IgA level alone", "By CT scan"], "Biopsy is only needed when the picture is unclear.")
      ],
      bank: [Q("In which season is IgA vasculitis rare?", "Summer", ["Winter", "Fall", "Spring"], "It peaks fall through spring, often after URIs.")] },

    { id: "nephrotic-why", title: "Why nephrotic patients get sick", goal: "Edema: albumin < 3 g/dL, low oncotic pressure plus renal Na retention; ascites, pleural effusions, dyspnea. Infections: urinary loss of immunoglobulins and complement (vaccinate for pneumococcus). Hypercoagulable (especially membranous): DVT and renal vein thrombosis (flank pain, hematuria, AKI). Protein-calorie malnutrition masked by edema. Vitamin D, zinc, copper deficiencies and abnormal TFTs from lost binding proteins (patients euthyroid). Hyperlipidemia: the liver makes more lipid to hold oncotic pressure → accelerated CAD. High ESR (more fibrinogen). Low total calcium (ionized normal). UA bland: protein only, maybe oval fat bodies.",
      pages: [
        { title: "Albumin leaves, water follows", fig: { type: "flow", steps: ["Protein lost in urine", "Albumin falls (< 3 g/dL)", "Oncotic pressure drops + kidney keeps Na", "Edema, ascites, effusions"], hi: 1 },
          html: "<p>The deck's mechanism pair: <strong>low oncotic pressure with renal sodium retention</strong> causes edema; <strong>altered lipid synthesis and clearance</strong> causes the high LDL.</p>" },
        { title: "What else leaks out", fig: { type: "tiles", items: [["🛡️", "Immunoglobulins + complement", "infections: vaccinate for pneumococcus"], ["🩸", "Anticoagulant proteins (std)", "clots: DVT, renal vein thrombosis"], ["☀️", "Binding proteins", "vitamin D, zinc, copper low; odd TFTs"], ["🍗", "Protein", "malnutrition hidden by edema weight"]] },
          html: "<p>Whatever is small enough and bound to protein goes out with the albumin.</p>" + std("Loss of antithrombin and other anticoagulant proteins is the standard explanation for the clotting tendency.") },
        { title: "The nephrotic lab sheet", fig: { type: "labs", title: "Nephrotic syndrome", rows: [["Albumin", "1.8", "lo"], ["LDL", "high", "hi", "liver makes more"], ["Total calcium", "low", "lo", "ionized normal"], ["ESR", "high", "hi", "more fibrinogen"], ["UA", "protein only", "ok", "no cells, no casts"], ["UA", "oval fat bodies", "hi", "if lipids very high"]] },
          html: "<p>Compared with nephritic syndrome, the urinalysis is <strong>bland</strong>: no cells, no casts, nothing but protein.</p>" },
        { title: "A sudden flank pain", fig: { type: "patient", icon: "👨", name: "Mr. Bauer, 61", line: "Membranous nephropathy with severe nephrotic syndrome. New left flank pain and red urine.", chips: [["Albumin", "1.6", "bad"], ["Creatinine", "rising", "bad"], ["UA", "hematuria", "bad"]] },
          html: "<p>Flank pain, hematuria and AKI in a nephrotic patient (especially membranous) = <strong>renal vein thrombosis</strong> until proven otherwise.</p>" }
      ],
      remember: ["Edema: low oncotic pressure + Na retention; lipids rise as the liver compensates.", "Lost proteins: infections, clots (renal vein thrombosis), vitamin/mineral deficits, odd TFTs.", "Low total Ca (ionized normal), high ESR, bland UA with oval fat bodies."],
      check: [
        Q("Why do nephrotic patients get more infections?", "They lose immunoglobulins and complement in the urine", ["Steroids are always given", "Their white count falls", "Edema blocks lymph nodes"], "Lost antibodies weaken defense against pneumococcus."),
        Q("A membranous patient develops flank pain, hematuria and a rising creatinine. Urgent concern?", "Renal vein thrombosis", ["Uncomplicated cystitis", "Simple renal cyst", "Post-streptococcal GN"], "Nephrotic syndrome, especially membranous, is hypercoagulable."),
        Q("Why is total calcium low but ionized calcium normal in nephrotic syndrome?", "Less albumin is carrying calcium", ["The parathyroids fail", "Calcium is lost in stool", "Vitamin D toxicity"], "Only the protein-bound fraction falls.")
      ],
      bank: [Q("Why does LDL rise in nephrotic syndrome?", "The liver makes more lipid to maintain oncotic pressure", ["Patients eat more fat", "Statins stop working", "The kidney makes cholesterol"], "Hepatic synthesis rises as albumin falls.")] },

    { id: "nephrotic-mgmt", title: "Managing nephrotic syndrome", goal: "Work-up if the cause isn't clear: ANA, complement, SPEP/UPEP, syphilis, hepatitis B and C, cryoglobulins; biopsy for almost all idiopathic cases. Management: salt restriction (essential), diuretics in larger doses (they're protein bound), rare protein restriction, aggressive statins. Clotting is a real risk when albumin < 2 g/dL: anticoagulate a clot for 3-6 months or until the nephrotic syndrome is controlled, whichever is longer; renal vein thrombosis or recurrent clots = indefinite; consider prophylaxis in the first 6 months when risk is high.",
      pages: [
        { title: "Find the cause", fig: { type: "labs", title: "Nephrotic work-up", rows: [["ANA", "?", "ok", "lupus"], ["C3 / C4", "?", "ok"], ["SPEP / UPEP", "?", "ok", "myeloma, amyloid"], ["RPR or VDRL", "?", "ok", "syphilis"], ["HBV, HCV, cryoglobulins", "?", "ok"], ["Biopsy", "almost always", "crit", "idiopathic cases"]] },
          html: "<p>Serologies sort out secondary causes. <strong>Idiopathic nephrotic syndrome almost always needs a biopsy.</strong></p>" },
        { title: "Diet, edema, lipids", fig: { type: "tiles", items: [["🧂", "Salt restriction", "essential for edema"], ["💧", "Diuretics", "larger doses: they're protein bound"], ["🥩", "Protein restriction", "only in rare cases"], ["💊", "Statins", "aggressive; diet alone doesn't help much"]] },
          html: "<p>Loop and thiazide diuretics travel bound to albumin; with little albumin, more drug is needed to reach the tubule.</p>" },
        { title: "Clots: how long to anticoagulate", fig: { type: "ladder", steps: [["Albumin < 2 g/dL", "clotting risk becomes significant", "mid"], ["First clot", "3-6 months OR until nephrotic syndrome is controlled, whichever is longer", "bad"], ["Renal vein thrombosis or recurrent clots", "indefinite anticoagulation", "bad"], ["High risk, first 6 months", "consider prophylactic anticoagulation", "ok"]] },
          html: "<p>Remember the <strong>whichever is longer</strong> rule.</p>" }
      ],
      remember: ["Idiopathic nephrotic syndrome: biopsy almost always.", "Salt restriction, bigger diuretic doses, aggressive statins.", "Anticoagulate a clot 3-6 months or until controlled (longer); RVT/recurrent = indefinite."],
      check: [
        Q("Why do nephrotic patients need larger diuretic doses?", "Loop and thiazide diuretics are protein bound", ["Their kidneys are larger", "They excrete diuretics faster in stool", "Edema blocks absorption entirely"], "With low albumin, less drug reaches the tubule."),
        Q("A nephrotic patient has a DVT. How long is anticoagulation?", "3-6 months or until the nephrotic syndrome is controlled, whichever is longer", ["Exactly 2 weeks", "Only while in hospital", "No anticoagulation is needed"], "The clotting drive lasts as long as the protein leak."),
        Q("Which nephrotic patient needs indefinite anticoagulation?", "One with renal vein thrombosis", ["One with mild edema", "One with high LDL", "One with low total calcium"], "RVT or recurrent clots mean lifelong risk.")
      ],
      bank: [Q("Below which serum albumin does clotting risk become significant?", "2 g/dL", ["4 g/dL", "3.5 g/dL", "1 g/dL"], "The deck sets the hypercoagulable threshold at albumin < 2 g/dL.")] },

    { id: "nephrotic-three", title: "Minimal change, FSGS, membranous", goal: "Minimal change: autoantibodies injure foot processes (EM only), reversible; follows URI, Hodgkin's lymphoma, NSAIDs; gram-positive infections, clots, severe lipids; prednisone, most adults relapse but ESRD rare. FSGS: podocyte loss, permanent scarring; primary (antibodies, rapid decline, nephrotic, high-dose steroids) vs secondary (diabetes, HIV, reflux, obesity; slow decline, nephrotic-range protein without full syndrome; supportive care, weight loss, ACEi/ARB); often hematuria and HTN. Membranous: anti-PLA2R in 80% (primary); secondary to cancers (lung, GI), HBV, endocarditis, syphilis, SLE, thyroiditis, drugs (NSAIDs, captopril, gold, penicillamine); usually normal BP and GFR; PLA2R serology can replace biopsy; screen for cancer after 50; low risk ACEi/ARB.",
      pages: [
        { title: "Minimal change: invisible damage", fig: { type: "barrier", hi: "podo", leak: "protein" },
          html: "<p>Autoantibodies flatten the podocyte foot processes. Light microscopy is <strong>normal</strong> (hence 'minimal change'); only <strong>electron microscopy</strong> shows it. No scarring, so it is usually <strong>reversible</strong>. Triggers: URI, <strong>Hodgkin's lymphoma</strong>, NSAIDs.</p>" },
        { title: "FSGS: two kinds", fig: { type: "vs", a: ["Primary FSGS", "bad", ["Circulating antibodies", "Rapid decline, full nephrotic syndrome", "High-dose steroids"]], b: ["Secondary FSGS", "mid", ["Diabetes, HIV, reflux, obesity", "Slow decline; protein without full syndrome", "Supportive care, weight loss, ACEi/ARB"]] },
          html: "<p>Both scar because lost podocytes can't regrow. FSGS often shows <strong>nephritic features too</strong>: microscopic hematuria and hypertension.</p>" },
        { title: "Membranous: look for a cause", fig: { type: "tiles", items: [["🎗️", "Cancer", "lung and GI"], ["🦠", "Infection", "hepatitis B, endocarditis, syphilis"], ["🧬", "Autoimmune", "lupus, thyroiditis, MCTD"], ["💊", "Drugs", "NSAIDs, captopril, gold, penicillamine"]] },
          html: "<p>Most membranous is primary (<strong>anti-PLA2R</strong>), but secondary causes matter. Adults over 50 should get <strong>age-appropriate cancer screening</strong>.</p>" },
        { title: "A quiet presentation", fig: { type: "patient", icon: "👨", name: "Mr. Larsen, 64", line: "Slowly worsening leg swelling over months. Normal BP, normal creatinine.", chips: [["24-h protein", "6 g", "bad"], ["Anti-PLA2R", "positive", "bad"], ["BP", "124/78", "good"]] },
          html: "<p>Membranous comes on <strong>insidiously</strong> with normal BP and GFR. A positive <strong>anti-PLA2R</strong> can make the diagnosis without a biopsy in the right setting. Low-risk patients get an <strong>ACE inhibitor or ARB</strong> and BP and lipid control.</p>" }
      ],
      remember: ["Minimal change: EM only, reversible; URI, Hodgkin's, NSAIDs; prednisone.", "FSGS primary = steroids; secondary (diabetes, obesity, HIV) = supportive + ACEi/ARB.", "Membranous: anti-PLA2R; secondary to cancer, HBV, lupus, drugs; screen for cancer over 50."],
      check: [
        Q("Which test shows the lesion in minimal change disease?", "Electron microscopy", ["Light microscopy", "Immunofluorescence for IgA", "Renal ultrasound"], "Flattened foot processes are only visible on EM."),
        Q("An obese diabetic has 3.5 g/day protein but normal albumin and lipids. Likely disease and treatment?", "Secondary FSGS; supportive care, weight loss, ACEi/ARB", ["Primary FSGS; high-dose steroids", "Minimal change; prednisone", "Anti-GBM; plasmapheresis"], "Secondary FSGS rarely gives the full syndrome."),
        Q("A 66-year-old is newly diagnosed with membranous nephropathy. What else should be done?", "Age-appropriate cancer screening", ["Plasmapheresis", "Strep titers", "Cystoscopy for stones"], "Lung and GI cancers can cause secondary membranous.")
      ],
      bank: [Q("Which cancer is linked to minimal change disease as a paraneoplastic syndrome?", "Hodgkin's lymphoma", ["Lung cancer", "Renal cell carcinoma", "Prostate cancer"], "The deck lists Hodgkin's as a cause of minimal change.")] },

    { id: "ain-details", title: "AIN, the details", goal: "AIN: interstitial edema, neutrophil infiltration and tubular necrosis; chronic disease shows fibrosis and tubular atrophy. Causes: drugs (most), autoimmune/systemic (lupus, sarcoidosis, ANCA vasculitis), infections (bacterial only with obstruction or reflux; CMV, hantavirus, HIV, HBV; histoplasmosis; Leishmania, Toxoplasma), transplant rejection, idiopathic. Methicillin and other beta-lactams give the classic triad most often. Non-drug AIN presents with the underlying disease. DRESS has the same drugs and timing but is systemic and can be fatal, so look for it. If AIN doesn't improve after stopping the drug, try steroids; supportive care including dialysis.",
      pages: [
        { title: "Not only drugs", fig: { type: "tiles", items: [["💊", "Drugs", "most cases"], ["🧬", "Autoimmune", "lupus, sarcoidosis, ANCA vasculitis"], ["🦠", "Infection", "CMV, hantavirus, HIV, HBV, histo, toxo"], ["🫘", "Transplant rejection", "acute"]] },
          html: "<p>Bacterial AIN needs <strong>obstruction or reflux</strong> to happen. Infection, autoimmune and idiopathic AIN present with the features of the underlying disease, not the allergic triad.</p>" },
        { title: "Same triad, bigger danger", fig: { type: "vs", a: ["Drug-induced AIN", "mid", ["Fever, rash, eosinophilia", "Kidney injury"]], b: ["DRESS", "bad", ["Same drugs, same timing", "Systemic, can be fatal"]], mid: "look for it" },
          html: "<p>Drug Rash with Eosinophilia and Systemic Symptoms. Whenever you see drug-induced AIN or the allergic triad, <strong>evaluate for DRESS</strong>.</p>" },
        { title: "The rash", fig: { type: "slide", deck: D, n: 111 },
          html: "<p>A diffuse red maculopapular drug rash. <strong>Methicillin and other beta-lactams</strong> are most likely to give the classic triad.</p>" },
        { title: "If stopping isn't enough", fig: { type: "flow", steps: ["Stop the drug, document allergy", "Supportive care, dialysis if needed", "Not improving", "High-dose steroid trial, tapered"], hi: 3 },
          html: "<p>Most patients recover once the drug is gone; steroids are for those who don't.</p>" }
      ],
      remember: ["AIN causes: drugs, autoimmune, infection (bacterial needs obstruction/reflux), rejection.", "The allergic triad means also look for DRESS, which can be fatal.", "Stop the drug; steroids if no improvement; dialysis if needed."],
      check: [
        Q("A patient with drug-induced AIN also has facial swelling, high fever and abnormal LFTs. What must you consider?", "DRESS", ["Minimal change disease", "Simple cystitis", "Post-strep GN"], "DRESS shares the triad but is systemic and dangerous."),
        Q("When does a bacterial infection cause AIN?", "When there is obstruction or reflux", ["With any skin infection", "Only in children", "Never"], "The deck requires obstruction or reflux for bacterial AIN."),
        Q("AIN hasn't improved 2 weeks after stopping the drug. Next step?", "A trial of high-dose steroids, tapered", ["Restart the drug", "Plasmapheresis", "Nephrectomy"], "Steroids are tried when stopping the drug isn't enough.")
      ],
      bank: [Q("Which antibiotic group most often produces the classic allergic triad of AIN?", "Methicillin and other beta-lactams", ["Macrolides", "Tetracyclines", "Aminoglycosides"], "Beta-lactams give the textbook presentation.")] }
  ] };

  /* =============================== TIER 3 · THE WEEDS =============================== */
  T.units["t3|glomerular-disorders"] = { chunks: [
    { id: "rpgn", title: "Rapidly progressive GN", goal: "RPGN causes renal failure over weeks to months; any GN can do it. Anti-GBM is the most LIKELY to become RPGN; ANCA GN is the most COMMON RPGN (because it's more common overall). Biopsy: crescents (proliferating epithelial cells, with neutrophils) filling Bowman's space in > 50% of glomeruli; tuft collapses; necrosis suggests vasculitis. AKI without a clear cause: nephrology ASAP and expedited biopsy. Other GN causes: hypersensitivity vasculitis from drugs (PTU, hydralazine, allopurinol, minocycline), Guillain-Barré, DTP vaccine, serum sickness.",
      pages: [
        { title: "Most likely vs most common", fig: { type: "vs", a: ["Most LIKELY to become RPGN", "bad", ["Anti-GBM GN"]], b: ["Most COMMON RPGN", "mid", ["ANCA GN", "because it's more common overall"]] },
          html: "<p>A favorite exam trap. Per patient, anti-GBM is most likely to race; across all RPGN, ANCA disease is seen most.</p>" },
        { title: "Crescents", fig: { type: "slide", deck: D, n: 66 },
          html: "<p>In every RPGN, glomerular epithelial cells proliferate into a <strong>crescent</strong> that fills Bowman's space in more than half the glomeruli. The tuft collapses. <strong>Necrosis</strong> in the tuft or crescent is very concerning for <strong>vasculitis</strong>.</p>" },
        { title: "Red flags", fig: { type: "patient", icon: "🧑", name: "Ms. Ruiz, 27", line: "Hemoptysis, bilateral infiltrates, creatinine climbing daily, RBC casts.", chips: [["Creatinine", "1.9 → 3.6 → 5.0", "bad"], ["UA", "RBC casts", "bad"]] },
          html: "<p>The deck's checkpoint answer: <strong>urgent nephrology, anti-GBM and ANCA testing, and rapid treatment planning</strong>. Don't wait for the biopsy to call nephrology.</p>" },
        { title: "Other causes of GN", fig: { type: "tiles", items: [["💊", "Hypersensitivity vasculitis", "PTU, hydralazine, allopurinol, minocycline"], ["🧠", "Guillain-Barré", "uncommon"], ["💉", "DTP vaccine", "uncommon"], ["🧪", "Serum sickness", "protein or immunoglobulin drugs"]] },
          html: "<p>A drug or foreign antigen can trigger widespread small-vessel inflammation that includes the glomerulus.</p>" }
      ],
      remember: ["Anti-GBM most likely to be RPGN; ANCA GN most common RPGN.", "Crescents in > 50% of glomeruli; necrosis suggests vasculitis.", "Hypersensitivity vasculitis drugs: PTU, hydralazine, allopurinol, minocycline."],
      check: [
        Q("Which is the most common type of RPGN?", "ANCA glomerulonephritis", ["Anti-GBM glomerulonephritis", "Minimal change disease", "IgA nephropathy"], "ANCA disease is more common overall, so it dominates RPGN."),
        Q("What biopsy feature is common to all RPGN?", "Crescents filling Bowman's space", ["Normal light microscopy", "Mesangial IgA only", "Thickened GBM with no cells"], "Proliferating epithelial cells form crescents."),
        Q("Which drug can cause a hypersensitivity vasculitis with GN?", "Hydralazine", ["Furosemide", "Amlodipine", "Metformin"], "The deck lists PTU, hydralazine, allopurinol and minocycline.")
      ],
      bank: [Q("Necrosis in the glomerular tuft on an RPGN biopsy is most concerning for what?", "Vasculitis", ["Minimal change disease", "Simple cyst", "Prerenal AKI"], "The deck flags necrosis as a vasculitis sign.")] },

    { id: "antigbm-details", title: "Anti-GBM in depth", goal: "Rare (a small share of GN but a larger share of RPGN). Bimodal: big peak in men in their 20s-30s (more Goodpasture's), small peak in women 50s-60s (more isolated GN). Most likely GN to present as RPGN, often already oliguric. Findings: URI before, hemoptysis, dyspnea, respiratory failure, HTN, edema, nephritic-range protein, RBC casts, iron-deficiency anemia, normal complement, hemosiderin-laden macrophages in sputum, shifting infiltrates. No fever, arthralgias or weight loss (those suggest vasculitis). Serum anti-GBM by ELISA (variable accuracy); renal biopsy is the test of choice because ANCA vasculitis looks almost identical. Plasmapheresis (repeated exchanges) + prednisone + cyclophosphamide; treat before confirmation if pulmonary-renal. Worse with oliguria and creatinine > 6-7.",
      pages: [
        { title: "Two peaks", fig: { type: "bars", items: [["Men, 20s-30s", 85, "big peak: Goodpasture's", "bad"], ["Women, 50s-60s", 40, "small peak: isolated GN", "mid"]], note: "Young patients get the lungs too; older patients more often only the kidneys." },
          html: "<p>Anti-GBM disease is <strong>bimodal</strong>.</p>" },
        { title: "Clues in the lungs and blood", fig: { type: "labs", title: "Mr Green's extra findings", rows: [["Sputum", "hemosiderin-laden macrophages", "crit", "old alveolar bleeding"], ["CXR", "shifting infiltrates", "hi"], ["Hgb", "10.5", "lo", "iron-deficiency anemia"], ["Complement", "normal", "ok"], ["Fever, arthralgia", "none", "ok", "these suggest vasculitis"]] },
          html: "<p>Blood in the alveoli is eaten by macrophages (hemosiderin) and lost iron causes anemia. <strong>Fever, joint pain or weight loss</strong> point instead toward a vasculitis.</p>" },
        { title: "Why biopsy, not just a blood test", fig: { type: "vs", a: ["Serum anti-GBM (ELISA)", "mid", ["Accuracy is variable"]], b: ["Renal biopsy", "good", ["Test of choice", "Separates anti-GBM from ANCA vasculitis"]] },
          html: "<p>ANCA vasculitis can look almost identical at the bedside, and the treatment differs, so <strong>biopsy is essential</strong>.</p>" },
        { title: "Time matters", fig: { type: "meter", label: "Creatinine at diagnosis", value: 7, pin: "poorer outlook", unit: "mg/dL", max: 10, bands: [[3, "better", "good"], [6, "worse", "ok"], [10, "poor", "bad"]] },
          html: "<p>Oliguria and a creatinine above 6-7 mg/dL predict a poorer outcome. <strong>Early diagnosis is essential</strong>, so a pulmonary-renal syndrome may be treated before tests confirm it.</p>" }
      ],
      remember: ["Bimodal: young men (Goodpasture's) and older women (isolated GN).", "Hemosiderin-laden macrophages, iron-deficiency anemia, normal complement, no fever.", "Biopsy is the test of choice; worse with oliguria and Cr > 6-7."],
      check: [
        Q("Which sputum finding fits anti-GBM lung hemorrhage?", "Hemosiderin-laden macrophages", ["Gram-positive diplococci", "Charcot-Leyden crystals", "Acid-fast bacilli"], "Macrophages fill with iron from alveolar blood."),
        Q("A patient with suspected anti-GBM also has fever, arthralgias and weight loss. What does that suggest?", "A vasculitis instead", ["Classic anti-GBM disease", "Minimal change disease", "Simple viral URI"], "The deck says those symptoms point to vasculitis."),
        Q("Why is a renal biopsy essential in suspected anti-GBM GN?", "ANCA vasculitis gives an almost identical picture", ["Serum tests don't exist", "It is the treatment", "It shows the strep strain"], "Biopsy separates two diseases treated differently.")
      ],
      bank: [Q("Which group is more likely to have full Goodpasture's syndrome?", "Young men in their 20s-30s", ["Women in their 60s", "Children under 5", "Adults over 80"], "Young patients more often have lung involvement.")] },

    { id: "systemic-nephrotic", title: "Systemic causes of nephrotic syndrome", goal: "One-third of nephrotic syndrome comes from systemic disease: diabetes (microvascular; FSGS), amyloidosis (misfolded proteins in heart and kidney: AL with myeloma, AA with RA/IBD/chronic infection, inherited ATTR), lupus (monitor closely), HIV (HIVAN: young Black men, IV drug use) and hepatitis C. Nephrotic RANGE proteinuria alone (no low albumin, edema or lipids) still means glomerular disease, often diabetic FSGS, and is easier to manage. GN can reach nephrotic-range protein but keeps an active sediment (RBCs, RBC casts).",
      pages: [
        { title: "Syndrome vs range", fig: { type: "vs", a: ["Nephrotic syndrome", "bad", ["> 3 g protein", "Low albumin, edema", "Hyperlipidemia"]], b: ["Nephrotic-range proteinuria only", "mid", ["> 3 g protein", "No low albumin, edema or lipids", "Often FSGS from diabetes"]] },
          html: "<p>Range alone still means <strong>glomerular disease</strong>, but it's easier to manage. And a GN with > 3 g but RBCs and RBC casts is still a <strong>GN</strong>, not nephrotic syndrome.</p>" },
        { title: "Three kinds of amyloid", fig: { type: "tiles", items: [["🦴", "AL", "multiple myeloma"], ["🔥", "AA", "RA, IBD, chronic infection"], ["🧬", "ATTR", "inherited or wild-type"]] },
          html: "<p>Amyloidosis misfolds proteins that deposit most often in the <strong>heart and kidney</strong>. SPEP/UPEP in the nephrotic work-up looks for the myeloma behind AL amyloid.</p>" },
        { title: "Other systemic culprits", fig: { type: "grid", cols: ["Disease", "Key point"], rows: [["Diabetes", "microvascular; type 1 more often than type 2; also papillary necrosis"], ["HIVAN", "young Black men, IV drug use"], ["Lupus", "can worsen silently as serologies rise"], ["Hepatitis C", "a share of ESRD patients"]], hiCol: 0 },
          html: "<p>Lupus patients should be <strong>monitored closely</strong>: mild kidney disease can worsen without symptoms when lupus activity rises.</p>" }
      ],
      remember: ["Systemic causes: diabetes, amyloid (AL/AA/ATTR), lupus, HIVAN, hepatitis C.", "Nephrotic range alone still = glomerular disease (often diabetic FSGS).", "GN with > 3 g but RBC casts is still GN."],
      check: [
        Q("A myeloma patient develops nephrotic syndrome. Which amyloid type?", "AL amyloidosis", ["AA amyloidosis", "ATTR amyloidosis", "Not amyloid"], "AL amyloid comes from myeloma light chains."),
        Q("A patient has 4 g/day protein with RBC casts and hematuria. How is it classified?", "Glomerulonephritis with nephrotic-range proteinuria", ["Pure nephrotic syndrome", "Minimal change disease", "Simple cystitis"], "An active sediment means GN, whatever the protein."),
        Q("Who is classically affected by HIV-associated nephropathy?", "Young Black men, often with IV drug use", ["Older white women", "Children under 5", "Pregnant women only"], "The deck describes HIVAN in that group.")
      ],
      bank: [Q("Which amyloid type comes with rheumatoid arthritis or IBD?", "AA amyloidosis", ["AL amyloidosis", "ATTR amyloidosis", "Beta-2 microglobulin amyloid"], "Chronic inflammation drives AA amyloid.")] },

    { id: "obstruction", title: "Chronic TI disease: obstruction", goal: "Four main causes of chronic tubulointerstitial disease: obstructive uropathy, vesicoureteral reflux, analgesics, heavy metals. Obstruction: prostate disease, ureteral stones, cervical, colon or bladder cancer, retroperitoneal tumors or fibrosis; urine output alternates polyuria/oliguria, HTN, CKD. Relief: Foley for BPH or stones, ureteral stent for a pelvic tumor. Retroperitoneal fibrosis encases ureters (idiopathic or from ergots, bromocriptine, beta-blockers, biologics, cancers); diagnose with contrast CT and CT-guided biopsy; primary = steroids, tamoxifen, immunosuppressants; secondary = treat the cause plus steroids.",
      pages: [
        { title: "Four chronic causes", fig: { type: "tiles", items: [["🚧", "Obstructive uropathy", "prostate, stones, tumors"], ["↩️", "Vesicoureteral reflux", "children"], ["💊", "Analgesics", "years of heavy use"], ["⚙️", "Heavy metals", "lead, cadmium, mercury, bismuth"]] },
          html: "<p>The first three are the ones seen frequently in the US.</p>" },
        { title: "Back pressure", fig: { type: "tract", sex: "m", hi: ["prostate", "kidney"], block: "outlet" },
          html: "<p>Prolonged obstruction backs pressure into the kidney. Urine output <strong>swings between polyuria and oliguria</strong>, and patients develop HTN and CKD.</p>" },
        { title: "Open the path", fig: { type: "slide", deck: D, n: 117 },
          html: "<p>BPH or a stone: a <strong>Foley</strong> drains the bladder while the cause is treated. A <strong>pelvic tumor</strong>: a urologist places a <strong>ureteral stent</strong> by cystoscopy to hold the ureter open.</p>" },
        { title: "Retroperitoneal fibrosis", fig: { type: "slide", deck: D, n: 120 },
          html: "<p>Fibrous tissue encases the aorta, vena cava and ureters; here the right kidney is hydronephrotic. Diagnose with <strong>contrast CT and CT-guided biopsy</strong>. Primary: steroids, tamoxifen, immunosuppressants. Secondary: treat the cause plus steroids. Drug causes include <strong>ergot derivatives, bromocriptine and beta-blockers</strong>.</p>" }
      ],
      remember: ["Four causes: obstruction, reflux, analgesics, heavy metals.", "Obstruction: polyuria/oliguria swings, HTN, CKD; Foley or ureteral stent.", "Retroperitoneal fibrosis: contrast CT + biopsy; steroids (± tamoxifen)."],
      check: [
        Q("A man with BPH has urine output swinging between too much and too little. What's happening?", "Obstructive uropathy", ["Minimal change disease", "IgA nephropathy", "Diabetes insipidus from lithium"], "Alternating polyuria and oliguria is the deck's obstruction clue."),
        Q("A cervical cancer is compressing a ureter. How is the obstruction relieved?", "A ureteral stent placed by cystoscopy", ["A Foley catheter alone", "IV fluids", "An ACE inhibitor"], "The stent holds the ureter open from inside."),
        Q("How is retroperitoneal fibrosis diagnosed?", "Contrast CT and CT-guided biopsy", ["Urine culture", "Voiding cystourethrogram", "Serum IgA"], "Imaging shows the encasement and biopsy confirms it.")
      ],
      bank: [Q("Which drug class can cause retroperitoneal fibrosis?", "Ergot derivatives", ["Proton pump inhibitors", "Statins", "Loop diuretics"], "The deck lists ergots, bromocriptine and beta-blockers.")] },

    { id: "vur", title: "Vesicoureteral reflux", goal: "Urine flows backward from bladder to kidney through an incompetent ureterovesical junction (short intramural tunnel). Mostly childhood; most damage before age 5. Infection and inflammation → interstitial fibrosis → can reach ESRD. More common in Caucasians and redheads; male newborns, then girls after age 1. Suspect with febrile or repeated UTIs, or young adults with HTN, CKD and past UTIs. VCUG is the study of choice in selected patients. Keep the child infection-free (family education, prophylactic TMP-SMX, amoxicillin or nitrofurantoin for high risk). Young + mild = conservative (may outgrow it); adolescents less likely to resolve → consider surgery.",
      pages: [
        { title: "Urine going the wrong way", fig: { type: "tract", sex: "f", hi: ["bladder", "ureter", "kidney"], ascend: true },
          html: "<p>When the bladder squeezes, urine (and bacteria) shoots <strong>back up</strong> the ureter. Repeated infection inflames and then scars the kidney.</p>" },
        { title: "A short tunnel refluxes", fig: { type: "slide", deck: D, n: 122 },
          html: "<p>A <strong>long</strong> intramural tunnel is squeezed shut by the filling bladder; a <strong>short</strong> one isn't. Reflux is graded I to V by how far up it goes and how much the system dilates.</p>" },
        { title: "Two febrile UTIs", fig: { type: "patient", icon: "👧", name: "Emma, 3", line: "Two culture-proven febrile UTIs. Ultrasound shows mild hydroureter. Now well.", chips: [["UTIs", "2, febrile", "bad"], ["Ultrasound", "hydroureter", "bad"]] },
          html: "<p>The deck's checkpoint: <strong>consider a selective VCUG</strong> to look for reflux. Not a biopsy, not routine CT, and not lifelong antibiotics without risk assessment.</p>" },
        { title: "Watch or fix", fig: { type: "vs", a: ["Conservative", "good", ["Young child, mild reflux", "Prevent UTIs; may outgrow it", "Prophylactic antibiotics if high risk"]], b: ["Consider surgery", "mid", ["Adolescent", "Unlikely to resolve with growth"]] },
          html: "<p>VCUG: fill the bladder with contrast, watch on fluoroscopy as the child voids. Prevention starts with <strong>family education</strong> so UTIs are caught early.</p>" }
      ],
      remember: ["VUR: incompetent UVJ, mostly childhood, damage before age 5.", "Suspect with febrile/recurrent UTIs; VCUG is the study of choice.", "Young + mild = conservative (prevent UTIs); adolescents → consider surgery."],
      check: [
        Q("A 3-year-old has had two febrile UTIs. Which study looks for the likely cause?", "Voiding cystourethrogram (VCUG)", ["Renal biopsy", "Routine annual CT", "Serum complement"], "VCUG shows contrast refluxing during voiding."),
        Q("What makes a ureterovesical junction reflux?", "A short intramural tunnel", ["A long intramural tunnel", "A large bladder", "Too much urine output"], "A short tunnel isn't squeezed shut as the bladder fills."),
        Q("A 16-year-old still has significant reflux. What is considered?", "Surgical management", ["Waiting for growth to fix it", "Steroids", "Dialysis"], "Adolescents rarely outgrow reflux.")
      ],
      bank: [Q("What is the first goal of VUR therapy?", "Keeping the child infection-free", ["Lowering cholesterol", "Removing the kidney", "Starting steroids"], "UTIs are what drive permanent renal damage.")] },

    { id: "analgesics-metals", title: "Analgesics, metals and the tubule", goal: "Analgesic nephropathy: years of heavy analgesic use, especially combinations (acetaminophen with narcotics or caffeine, ASA, NSAIDs), more often women; hematuria, mild proteinuria, polyuria, anemia, sterile pyuria. Drugs concentrate at the papillary tip → papillary necrosis and sloughing. Heavy metals (lead, cadmium, mercury, bismuth): HTN, hyperuricemia, gout, hypercalciuria, stones. Other causes: lithium, cyclosporine, tacrolimus, lupus, Sjögren, sarcoid, myeloma, amyloid, cholesterol emboli, hypercalcemia, low K, hyperoxaluria, Alport, aristolochic acid. General picture: polyuria (can't concentrate), dehydration and Na wasting, hyperkalemia (aldosterone resistant), hyperchloremic RTA; protein < 2 g, broad waxy casts; fibrosis predicts progression.",
      pages: [
        { title: "Concentrated at the tip", fig: { type: "kidney", hi: "medulla" },
          html: "<p>As the kidney concentrates urine, analgesics pile up at the <strong>papillary tip</strong> (far above serum levels). Inflammation and <strong>papillary necrosis</strong> follow, and dead papillae slough off.</p>" },
        { title: "Necrotic papillae", fig: { type: "slide", deck: D, n: 127 },
          html: "<p>Who: people taking large amounts of analgesics for chronic pain for years, especially <strong>combination pills</strong> with caffeine or narcotics. Findings: hematuria, mild protein, polyuria, anemia, <strong>sterile pyuria</strong>.</p>" },
        { title: "Heavy metals", fig: { type: "body", pins: [["heart", "hypertension", "bad"], ["feet", "gout (high uric acid)", "bad"], ["kidneyR", "stones (hypercalciuria)", "bad"]] },
          html: "<p>Lead, cadmium, mercury and bismuth accumulate and scar the kidney. Rare in the US today.</p>" },
        { title: "What a sick tubule does", fig: { type: "grid", cols: ["Tubule can't...", "So you see"], rows: [["concentrate urine", "polyuria, dehydration, Na wasting"], ["respond to aldosterone", "hyperkalemia"], ["make ammonia, acidify, reabsorb HCO3", "hyperchloremic RTA"], ["reabsorb filtered protein", "protein < 2 g/day, broad waxy casts"]], hiCol: 1 },
          html: "<p>The general manifestations of chronic tubulointerstitial disease. Treat the underlying disorder; once fibrosis is significant, progression to ESRD follows.</p>" }
      ],
      remember: ["Analgesic nephropathy: combination pills for years; papillary necrosis; sterile pyuria.", "Heavy metals: HTN, high uric acid/gout, hypercalciuria, stones.", "Chronic TI: polyuria, Na wasting, hyperkalemia, hyperchloremic RTA, protein < 2 g."],
      check: [
        Q("Why are analgesics toxic to the renal papilla?", "They become concentrated at the papillary tip", ["They block the renal artery", "They form stones in the ureter", "They deposit IgA"], "Concentration there reaches many times the serum level."),
        Q("Why does chronic tubulointerstitial disease cause hyperkalemia?", "The distal tubules resist aldosterone", ["Patients eat more potassium", "The glomerulus leaks potassium", "Steroids raise potassium"], "Aldosterone can't drive K⁺ secretion."),
        Q("A man exposed to lead has HTN, gout and kidney stones. Which kidney process fits?", "Heavy-metal chronic tubulointerstitial disease", ["Minimal change disease", "IgA vasculitis", "Post-streptococcal GN"], "Lead causes HTN, hyperuricemia and hypercalciuria.")
      ],
      bank: [Q("Which urine finding is typical of analgesic nephropathy?", "Sterile pyuria", ["Many RBC casts", "Oval fat bodies only", "Bacteria and nitrites"], "White cells without infection come from interstitial inflammation.")] },

    { id: "cysts-pckd", title: "Cysts and PCKD, the details", goal: "Simple cysts are most renal masses; the job is to tell them from abscess, cancer and PCKD. Dialysis patients develop cystic disease that can hide adenocarcinoma. Benign cysts get periodic re-evaluation; suspicious ones need surgical exploration. ADPKD complications: pain (infection, bleeding into a cyst, stones), hematuria (cyst rupture, stone, UTI; recurrent hematuria is suspicious for cancer), cyst infection (flank pain, fever, leukocytosis; fluoroquinolone or TMP-SMX that penetrates cysts, two weeks), HTN from cyst ischemia activating renin (treat aggressively, avoid diuretics), stones (hydrate), cerebral aneurysms (screen only with family history or symptoms), MVP, aortic aneurysm and valve disease. Poor prognosis: large kidneys, repeated infection or hematuria, HTN, male, Black.",
      pages: [
        { title: "Beyond the kidneys", fig: { type: "body", pins: [["brain", "berry aneurysm", "bad"], ["heart", "MVP, aortic valve", "mid"], ["liver", "liver cysts", "mid"], ["flankL", "pain, bleeding, infection", "bad"], ["kidneyR", "stones", "mid"]] },
          html: "<p>ADPKD is a body-wide disease: cysts in the liver, spleen and pancreas, <strong>Circle of Willis aneurysms</strong>, mitral valve prolapse, aortic aneurysm and aortic valve disease.</p>" },
        { title: "An infected cyst", fig: { type: "flow", steps: ["Flank pain + fever + high WBC", "Suspect cyst infection", "Antibiotic that penetrates cysts", "Fluoroquinolone or TMP-SMX, two weeks"], hi: 2 },
          html: "<p>Not every antibiotic reaches inside a cyst. The deck names <strong>fluoroquinolones or TMP-SMX (Bactrim)</strong>, parenterally, for two weeks.</p>" },
        { title: "Why the pressure rises", fig: { type: "flow", steps: ["Growing cysts squeeze vessels", "Ischemia", "Renin-angiotensin activated", "Hypertension"], hi: 2 },
          html: "<p>Treat it <strong>aggressively</strong> to slow progression, and <strong>avoid diuretics</strong>." + std("An ACE inhibitor or ARB is the usual first choice because it blocks the renin-angiotensin system driving the pressure.") + "</p>" },
        { title: "Screen the brain?", fig: { type: "patient", icon: "👩", name: "Ms. Chen, 42", line: "ADPKD, feels well, no headaches or nerve palsies. Her mother had a brain bleed in her 40s.", chips: [["Neuro exam", "normal", "good"], ["Family history", "intracranial bleed", "bad"]] },
          html: "<p>Routine aneurysm screening isn't recommended for everyone with ADPKD, only with a <strong>family history</strong> or symptoms (headache, nerve palsy). Here: clarify the family history and <strong>discuss MRA screening</strong>.</p>" }
      ],
      remember: ["Simple cysts: tell apart from abscess, cancer, PCKD; dialysis cysts can hide cancer.", "Cyst infection: fluoroquinolone or TMP-SMX for two weeks; HTN: treat aggressively, avoid diuretics.", "Aneurysm screening only with family history or symptoms."],
      check: [
        Q("An ADPKD patient has flank pain, fever and leukocytosis. Which antibiotic choice fits?", "A fluoroquinolone or TMP-SMX that penetrates cysts", ["Nitrofurantoin", "Oral amoxicillin for 3 days", "No antibiotic; it's only pain"], "Cyst-penetrating drugs are needed to reach the infection."),
        Q("Which ADPKD patient should be screened for a cerebral aneurysm?", "One with a family history of intracranial bleeding", ["Every patient every year", "No patient ever", "Only patients on dialysis"], "Screening is for family history or symptoms."),
        Q("An ADPKD patient has recurrent hematuria. What must be considered?", "Cancer", ["Normal for ADPKD; ignore it", "Minimal change disease", "Dehydration only"], "The deck calls recurrent hematuria suspicious for cancer.")
      ],
      bank: [Q("Which drug class should be avoided for ADPKD hypertension?", "Diuretics", ["ACE inhibitors", "ARBs", "Calcium channel blockers"], "The deck says to avoid diuretics in ADPKD hypertension.")] },

    { id: "put-together", title: "Put it together", goal: "Sort a glomerular patient in steps: nephritic or nephrotic? (sediment and protein), then timing and complement (days + normal = IgA; weeks + low = PSGN), then extra-renal clues (purpura = IgA vasculitis; hemoptysis = anti-GBM or ANCA; rash after a drug = AIN), then biopsy pattern (granular, linear, none). Nephrotic: age and clues (child = minimal change; PLA2R = membranous; obesity, diabetes, HIV = FSGS).",
      pages: [
        { title: "Step 1: which syndrome?", fig: { type: "vs", a: ["Blood + RBC casts + HTN", "bad", ["Nephritic: think GN"]], b: ["> 3 g protein + low albumin", "blue", ["Nephrotic: think podocyte"]] },
          html: "<p>The sediment sorts it. RBC casts mean the glomerulus is inflamed.</p>" },
        { title: "Step 2: nephritic sorting", fig: { type: "grid", cols: ["Clue", "Think"], rows: [["Hematuria 1-3 days into a URI, normal C3", "IgA nephropathy"], ["Hematuria 1-4 weeks after skin/throat infection, low C3", "Post-strep GN"], ["Child, purpura, joints, belly pain", "IgA vasculitis"], ["Hemoptysis, RPGN, normal C3, no fever", "Anti-GBM (Goodpasture's)"], ["RPGN, fever, joints, weight loss, no deposits", "ANCA vasculitis"]], hiCol: 1 },
          html: "<p>Timing and complement do most of the work.</p>" },
        { title: "Step 3: nephrotic sorting", fig: { type: "grid", cols: ["Clue", "Think"], rows: [["Young child, normal light microscopy", "Minimal change"], ["Adult 50-70, anti-PLA2R", "Membranous"], ["Obesity, diabetes, HIV, scars", "FSGS"], ["Myeloma or chronic inflammation", "Amyloid (AL or AA)"]], hiCol: 1 },
          html: "<p>And for any nephrotic patient, watch for <strong>infection, clots and lipids</strong>.</p>" },
        { title: "Step 4: not the glomerulus?", fig: { type: "grid", cols: ["Clue", "Think"], rows: [["Sterile pyuria, AKI, a new drug", "AIN: stop the drug"], ["Febrile UTIs in a toddler", "VUR: VCUG"], ["Years of combination painkillers", "Analgesic nephropathy"], ["Big cystic kidneys, family history", "ADPKD: ultrasound"]], hiCol: 1 },
          html: "<p>Tubulointerstitial and cystic diseases round out the lecture.</p>" }
      ],
      remember: ["Sediment first: RBC casts = nephritic, protein only = nephrotic.", "Timing + complement sort IgA vs PSGN; extra-renal clues sort HSP, anti-GBM, ANCA.", "Nephrotic: child = MCD, PLA2R = membranous, obesity/diabetes/HIV = FSGS."],
      check: [
        Q("A 20-year-old has hematuria 3 weeks after strep throat, low C3 and RBC casts. Diagnosis?", "Post-streptococcal GN", ["IgA nephropathy", "Minimal change disease", "Anti-GBM disease"], "Weeks after infection with low complement is PSGN."),
        Q("A 30-year-old has hemoptysis, RPGN, fever, arthralgias and a biopsy with no deposits. Likely cause?", "ANCA vasculitis", ["Anti-GBM disease", "IgA nephropathy", "Membranous nephropathy"], "Pauci-immune deposits plus systemic symptoms mean vasculitis."),
        Q("A 7 g/day protein, albumin 1.8, high LDL. Which mechanism pair explains it?", "Low oncotic pressure with Na retention; altered lipid synthesis and clearance", ["Red cell destruction; hemoglobin filtration", "Excess albumin synthesis; faster lipid clearance", "Water loss from every nephron"], "That is the deck's own Pause & Recall answer.")
      ],
      bank: [Q("A nephrotic adult with heavy proteinuria and a positive anti-PLA2R. What's the diagnosis?", "Membranous nephropathy", ["FSGS", "Minimal change disease", "Diabetic nephropathy"], "Anti-PLA2R is the serologic marker of primary membranous.")] }
  ] };
}());
