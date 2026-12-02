/* Glomerular Disorders (Perry, "Glomerular Disease, Renal Tubular Disorders and Polycystic Kidney Disease"), slide by slide.
   Slide text: data/slide-text-glomerular-disorders.js (generated from source-material/text/glomerular-disorders.md, which is the
   extracted deck text source-material/text/glomerular-disease.md minus the repeated slide footers). Pictures: images/glom-slides/.
   Blocks follow slide order and are labeled by the syllabus LO(s) they cover. The four "Pause & Recall" checkpoints (slides 34-36,
   68-70, 102-104, 141-143) have html overrides with the answer marked and an .ss-note. No doses or statistics are tested (no LO
   asks); proteinuria cutoffs (LO 2) and prognosis by severity (LO 7) are.
   Question ids "glomerular-disorders|s<slide>|<i>", "glomerular-disorders|<lo>|r|<i>": only append. */
(function () {
  "use strict";
  var S = SlideStudy.S, Q = SlideStudy.Q;
  var NOTE = "<p class=\"ss-note\">The deck leaves the answer for class; the marked answer follows the deck's own slides.</p>";
  function check(stem, ask, choices, right) {
    return "<ul><li>" + stem + "</li><li><b>" + ask + "</b></li>" + choices.map(function (c, i) {
      return "<li>" + "ABCD".charAt(i) + ". " + (i === right ? "<b>" + c + "</b> ← answer" : c) + "</li>";
    }).join("") + "</ul>" + NOTE;
  }

  SlideStudy.lecture({
    id: "glomerular-disorders",
    title: "Glomerular Disorders",
    short: "Glomerular",
    by: "Perry",
    img: "images/glom-slides/slide-{nnn}.webp",
    los: [
      /* ============================================================ 1-8 */
      {
        id: "lo1", label: "LO 1-2", title: "Protein in the urine; nephritic vs nephrotic",
        objective: "Define microalbuminuria, macroalbuminuria, nephritic range and nephrotic range proteinuria, and contrast nephritic with nephrotic syndrome.",
        slides: [
          S(1, "Title: Glomerular Disease, Renal Tubular Disorders and PCKD", {
            why: "<p>Three parts: <b>glomerular disease</b> (nephritic then nephrotic), <b>tubulointerstitial disease</b> (acute and chronic), and <b>cystic disease</b> (simple cysts, ADPKD).</p>"
          }),
          S(2, "The renal corpuscle", {
            pic: "<ul><li>Diagram of the renal corpuscle: glomerulus (capillary tuft) inside Bowman's capsule, afferent (incoming) and efferent (outgoing) arterioles, Bowman's space, proximal convoluted tubule.</li><li>Cross-section of the capillary wall: filtrate passes through the pores of the capillary lining, the basement membrane, and the slits between podocyte foot processes into Bowman's space.</li></ul>",
            why: "<p>The filtration barrier has three layers: <b>fenestrated endothelium</b>, <b>glomerular basement membrane (GBM)</b>, <b>podocyte foot processes</b> with slit diaphragms. Every glomerular disease in this lecture damages one of them.</p>",
            q: [Q("Which three layers make up the glomerular filtration barrier?", "Fenestrated endothelium, GBM and podocyte foot processes", ["Mesangium, tubule and capsule", "Afferent arteriole, efferent arteriole and tubule", "Collecting duct, loop and capsule"], "Filtrate crosses endothelium, basement membrane, then the slits between foot processes.")]
          }),
          S(3, "Kidney, glomerulus and filtration barrier", {
            pic: "<ul><li>Panels: A. kidney, B. glomerulus, C. glomerular capillary, D. filtration barrier (endothelium, basement membrane, podocyte foot processes and slit diaphragm).</li></ul>",
            why: "<p>Zooming in from the kidney to the slit diaphragm: minimal change disease flattens the <b>foot processes</b>, membranous thickens the <b>GBM</b>, anti-GBM attacks the <b>GBM collagen</b>.</p>",
            q: [Q("Which part of the barrier do podocytes form?", "The foot processes and slit diaphragms on the outer side of the GBM", ["The fenestrated inner lining", "The mesangial core", "The tubular epithelium"], "Podocytes wrap the outside of the capillary.")]
          }),
          S(4, "Protein in the urine: micro- and macroalbuminuria", {
            pic: "<ul><li>Photo: a jar of foamy urine with a dipstick.</li></ul>",
            why: "<p>Foamy urine is the bedside clue to heavy protein. <b>30-300 mg/day</b> = microalbuminuria (A2), early disease, especially <b>diabetes</b>; <b>&gt;300 mg/day</b> = macroalbuminuria (A3).</p>",
            q: [
              Q("What daily protein excretion defines microalbuminuria?", "30-300 mg", ["Under 30 mg", "300 mg-1 g", "More than 3 g"], "Microalbuminuria is A2-level albuminuria."),
              Q("Microalbuminuria is an early renal disease sign particularly in which group?", "Diabetic patients", ["Athletes", "Children after strep", "Smokers"], "It is the earliest marker of diabetic nephropathy."),
              Q("Urine protein over 300 mg/day is called what?", "Macroalbuminuria", ["Microalbuminuria", "Nephrotic range", "Normal"], "Over 300 mg is A3 and the hallmark of renal disease.")
            ]
          }),
          S(5, "Protein in the urine: nephritic and nephrotic range", {
            why: "<p>Nephritic range <b>1-3 g/day</b>; nephrotic range <b>&gt;3 g/day</b>. Microalbuminuria or worse → <b>RAAS blocker + SGLT2 inhibitor</b>, both lowering glomerular pressure.</p>",
            q: [
              Q("What is nephritic range proteinuria?", "1-3 g/day", ["30-300 mg/day", "Over 3 g/day", "Over 300 mg/day only"], "It sits between macroalbuminuria and nephrotic range."),
              Q("What is nephrotic range proteinuria?", "Over 3 g/day", ["1-3 g/day", "30-300 mg/day", "Under 1 g/day"], "Over 3 g/day defines nephrotic range."),
              Q("A patient has microalbuminuria. Which two drug classes are usually started?", "A RAAS blocker and an SGLT2 inhibitor", ["A beta blocker and a statin", "A loop diuretic and potassium", "Steroids and cyclophosphamide"], "Both slow proteinuria progression.")
            ]
          }),
          S(6, "Urine casts", {
            why: "<p>(A) <b>hyaline</b> (nonspecific), (B) <b>erythrocyte/RBC</b> (glomerulonephritis), (C) <b>leukocyte/WBC</b> (interstitial inflammation), (D) <b>granular</b> (tubular injury). A cast is molded in a tubule, so whatever is in it came from the kidney.</p>",
            q: [
              Q("Which cast points to glomerulonephritis?", "Erythrocyte (RBC) cast", ["Hyaline cast", "Granular cast", "Waxy cast"], "Red cells molded in a tubule must have crossed the glomerulus."),
              Q("Why does a cast localize disease to the kidney?", "Casts form inside renal tubules", ["Casts form in the bladder", "Casts form in the urethra", "Casts form in the blood"], "Tubules are the mold.")
            ]
          }),
          S(7, "Nephritic syndrome", {
            why: "<p><b>Abrupt</b> hematuria (cola, coffee, smoke-colored), nephritic-range protein, <b>hypertension</b>, often <b>RBC casts</b>, low GFR with oliguria/AKI, edema. Think <b>inflammation</b> damaging the barrier.</p>",
            q: [
              Q("Which onset is typical of nephritic syndrome?", "Abrupt", ["Insidious over years", "Only at birth", "Only after age 70"], "Nephritic syndrome starts suddenly."),
              Q("Which urine color fits nephritic syndrome?", "Cola or smoke-colored", ["Foamy and clear", "Milky", "Bright yellow"], "Glomerular blood darkens the urine."),
              Q("Which finding is part of nephritic, not nephrotic, syndrome?", "Hypertension with oliguria and AKI", ["Hyperlipidemia", "Oval fat bodies", "Protein over 3 g/day with no cells"], "Inflamed glomeruli filter less and retain salt.")
            ]
          }),
          S(8, "Nephrotic syndrome", {
            why: "<p><b>Hypoalbuminemia, heavy proteinuria (&gt;3 g), edema, hyperlipidemia</b>. Primary or secondary. Usually <b>no significant AKI</b>: it's a leak, not inflammation.</p>",
            q: [
              Q("Which four features define nephrotic syndrome?", "Low albumin, protein over 3 g/day, edema, hyperlipidemia", ["Hematuria, HTN, RBC casts, AKI", "Fever, rash, eosinophilia, AKI", "Polyuria, hyperkalemia, RTA, waxy casts"], "These are the four nephrotic hallmarks."),
              Q("Is AKI usual in nephrotic syndrome?", "No, usually not", ["Yes, always", "Only with low lipids", "Only in children"], "Nephrotic syndrome rarely causes significant AKI.")
            ]
          })
        ],
        review: [
          Q("A diabetic has 450 mg/day of urine protein. How is it classified?", "Macroalbuminuria", ["Microalbuminuria", "Nephrotic range", "Normal"], "Over 300 mg/day is A3 macroalbuminuria."),
          Q("Which pair best separates nephritic from nephrotic syndrome?", "RBC casts and hypertension vs heavy protein with low albumin and high lipids", ["Fever vs no fever", "Male vs female", "Child vs adult"], "Active sediment marks nephritis; protein leak marks nephrosis."),
          Q("A teen has 6 g/day protein, albumin 1.9, edema and cholesterol 350 with a bland sediment. Which syndrome?", "Nephrotic syndrome", ["Nephritic syndrome", "Microalbuminuria", "Tubulointerstitial disease"], "All four nephrotic features with no cells or casts.")
        ]
      },
      /* ============================================================ 9-24 */
      {
        id: "lo2", label: "LO 1, 3-4", title: "Glomerulonephropathy and acute GN",
        objective: "Describe glomerular disease from a pathophysiologic basis, the clinical picture and workup of acute glomerulonephritis, biopsy deposit patterns, general treatment and the common etiologies.",
        slides: [
          S(9, "Glomerulonephropathies", {
            why: "<p>Immune-mediated injury of the <b>GBM, mesangium and capillary endothelium</b>, marked by protein in the urine (though protein has other causes too).</p>",
            q: [Q("Which structures are damaged in glomerulonephropathies?", "GBM, mesangium and capillary endothelium", ["Tubules and interstitium only", "Ureter and bladder", "Renal capsule and fat"], "These are the glomerular tissues hit by immune injury.")]
          }),
          S(10, "Focal, diffuse, segmental, global", {
            why: "<p><b>Focal/diffuse</b> = how many glomeruli (&lt;50% vs all). <b>Segmental/global</b> = how much of one tuft (part vs whole). FSGS = some glomeruli, part of the tuft.</p>",
            q: [
              Q("\"Diffuse\" glomerular disease means what?", "All glomeruli are involved", ["Fewer than half are involved", "Part of one tuft", "Only the mesangium"], "Diffuse counts every glomerulus."),
              Q("\"Global\" involvement means what?", "The entire tuft of a glomerulus is affected", ["All glomeruli in both kidneys", "Fewer than half of glomeruli", "Part of the tuft"], "Global describes one whole tuft.")
            ]
          }),
          S(11, "Proliferative, sclerosing, necrotizing", {
            why: "<p>Proliferative = more cells; sclerosing = scar; necrotizing = cell death. The damaged GBM leaks protein and even red cells; persistent injury leaves <b>permanent scar and fibrosis</b>.</p>",
            q: [
              Q("A \"proliferative\" glomerular lesion has what?", "Increased glomerular cell number", ["Scarring", "Cell death", "No change"], "Proliferation means more cells."),
              Q("Why do red cells reach the urine in glomerular disease?", "The damaged GBM becomes leaky", ["Bladder bleeding", "Tubules secrete them", "Clotting factors are low"], "A leaky barrier lets protein and RBCs through.")
            ]
          }),
          S(12, "Rapidly progressive vs indolent", {
            why: "<p><b>RPGN</b>: rapid AKI with &gt;50% loss of nephron function over <b>weeks</b>, possibly permanent. Prolonged inflammation → <b>chronic GN</b> → ESRD.</p>",
            q: [Q("What defines rapidly progressive GN?", "Rapid AKI with more than half of nephron function lost over weeks", ["Slow decline over decades", "Proteinuria without any AKI", "A single episode of hematuria"], "RPGN destroys function fast.")]
          }),
          S(13, "Glomerulonephropathy vs glomerulonephritis", {
            why: "<p>GN is the <b>inflammatory</b> subset of glomerulonephropathy. Diabetic nephropathy or minimal change disease are glomerulonephropathies without the inflammation.</p>",
            q: [Q("Which statement about the two terms is right?", "All glomerulonephritis is glomerulonephropathy, but not vice versa", ["They are opposites", "All glomerulonephropathy is glomerulonephritis", "Glomerulonephritis is a tubular disease"], "GN is the inflammatory subset.")]
          }),
          S(14, "Glomerulonephritis: immune complexes", {
            pic: "<ul><li>Diagram: normal GBM vs GBM affected by glomerulonephritis: subepithelial immune complexes (\"humps\"), PMN leukocyte, proliferation of the mesangial cells, thickening of the GBM, narrowing of the glomerular capillaries, fusion of foot processes.</li></ul>",
            why: "<p>Immune complexes + complement deposit → <b>neutrophils</b> invade → mesangial cells proliferate, GBM thickens, capillaries narrow → less filtration and a leaky barrier.</p>",
            q: [
              Q("What deposits in the glomerulus to start glomerulonephritis?", "Immune complexes and complement", ["Calcium crystals", "Amyloid fibers", "Uric acid"], "Immune complexes trigger the inflammation."),
              Q("Why does GFR fall in glomerulonephritis?", "Mesangial proliferation and GBM thickening narrow the capillaries", ["The tubules dilate", "Bladder outlet obstruction", "Low protein intake"], "Narrowed capillaries filter less.")
            ]
          }),
          S(15, "Glomerulonephritis course", {
            why: "<p>Most GN is <b>progressive</b>; without timely therapy, acute GN becomes <b>chronic GN</b> (glomerular damage plus tubulointerstitial fibrosis). Historic name: <b>Bright's disease</b>.</p>",
            q: [Q("What happens to untreated acute GN?", "It progresses to chronic GN with fibrosis", ["It always resolves", "It becomes a kidney stone", "It becomes polycystic disease"], "Ongoing inflammation scars the kidney.")]
          }),
          S(16, "In GN there is…", {
            pic: "<ul><li>Diagram of the glomerulus (afferent and efferent arterioles, mesangial cells and matrix, podocytes, Bowman's capsule and space, endothelial cells, GBM) and a cross-section: capillary lumen, endothelium, GBM, podocytes bridged by slit diaphragm, urinary space.</li></ul>",
            why: "<p>The three steps: <b>deposition</b> of immune complexes and complement → <b>neutrophils</b> invade and inflame → <b>tissue damage</b>.</p>",
            q: [Q("Which cell invades the glomerulus after immune complexes deposit?", "Neutrophils", ["Eosinophils", "Red cells", "Platelets"], "Complement attracts neutrophils that cause damage.")]
          }),
          S(17, "Acute GN: general clinical findings", {
            why: "<p>Edema first in <b>low tissue pressure</b> areas (eyelids, face, scrotum); <b>HTN from volume overload</b>; dark, scant urine; weakness, fever, abdominal pain, malaise.</p>",
            q: [
              Q("Why does acute GN edema appear first around the eyes?", "Periorbital tissue has low tissue pressure", ["The eyes make extra fluid", "Gravity pulls fluid upward", "Allergy to the infection"], "Fluid collects first where tissue pressure is lowest."),
              Q("What causes the hypertension of acute GN?", "Volume overload", ["Pain", "Anxiety", "Renal artery stenosis"], "Salt and water retention raise BP.")
            ]
          }),
          S(18, "Acute GN: labs", {
            why: "<p>High BUN and creatinine; UA with moderate protein, RBCs and <b>RBC casts (virtually pathognomonic for GN)</b>. Then special tests by history and exam: complement, ANA, hepatitis serologies, ANCA.</p>",
            q: [Q("Which UA finding is virtually pathognomonic for GN?", "RBC casts", ["WBC casts", "Bacteria", "Hyaline casts"], "Red cell casts form only when RBCs cross the glomerulus.")]
          }),
          S(19, "Initial GN workup (part 1)", {
            why: "<p><b>Low C3/C4</b> = complement consumed. <b>Anti-GBM</b> → anti-GBM GN. <b>ANA, anti-dsDNA</b> → SLE. <b>ANCA</b> (PR3, MPO) → vasculitis; ANCAs target neutrophil granules and monocyte lysosomes.</p>",
            q: [
              Q("What does a low C3 level mean in suspected GN?", "Complement is being consumed by inflammation", ["The liver is failing", "The patient is dehydrated", "It is a normal variant"], "Immune complexes use up complement."),
              Q("Which antibody is specific for SLE?", "Anti-dsDNA", ["ANCA", "Anti-GBM", "Anti-PLA2R"], "Anti-dsDNA points to lupus."),
              Q("ANCA testing looks for which disease group?", "Vasculitides", ["Membranous nephropathy", "Minimal change disease", "Kidney stones"], "ANCAs are vasculitis antibodies.")
            ]
          }),
          S(20, "Initial GN workup (part 2)", {
            why: "<p>HIV; hepatitis B and C; <b>anti-PLA2R</b> (membranous); <b>SPEP/UPEP</b> (paraprotein). A <b>renal biopsy</b> is usually needed: <b>expedite</b> it when GN is suspected.</p>",
            q: [
              Q("Why order SPEP and UPEP in a GN workup?", "To look for a paraprotein such as myeloma", ["To measure albumin only", "To find strep antibodies", "To detect stones"], "Monoclonal proteins can injure the kidney."),
              Q("How quickly should a biopsy be arranged in suspected GN?", "Expedited", ["After six months", "Only at autopsy", "Never"], "Delay lets the kidney scar.")
            ]
          }),
          S(21, "Biopsy: granular deposits", {
            why: "<p><b>Granular</b> (lumpy) immune-complex deposits: <b>post-strep GN</b>, <b>IgA nephropathy</b>, <b>IgA vasculitis</b>, HIV/HBV/HCV GN, cryoglobulinemia, SLE.</p>",
            q: [
              Q("Which pattern fits IgA nephropathy on immunofluorescence?", "Granular deposits", ["Linear deposits", "No deposits", "Crescents only"], "IgA nephropathy is an immune-complex GN."),
              Q("A biopsy shows granular deposits. Which mechanism?", "Immune-complex deposition with complement activation", ["Antibody binding evenly along the GBM", "Tubular toxicity without deposits", "Pauci-immune vasculitis"], "Granular = clumps of immune complexes.")
            ]
          }),
          S(22, "Biopsy: linear and absent deposits", {
            why: "<p><b>Linear</b> = antibody coating the GBM evenly = <b>anti-GBM GN</b>. <b>Minimal or none</b> = <b>pauci-immune</b> GN from vasculitis: <b>GPA</b> (Wegener's) and <b>EGPA</b> (Churg-Strauss).</p>",
            q: [
              Q("Linear deposits on biopsy point to which GN?", "Anti-GBM GN", ["Post-strep GN", "IgA nephropathy", "Lupus nephritis"], "Antibody lines the whole GBM."),
              Q("Which diseases cause pauci-immune GN?", "GPA and EGPA vasculitis", ["PSGN and IgA", "Minimal change and FSGS", "Membranous and diabetic"], "Vasculitis injures without immune deposits.")
            ]
          }),
          S(23, "Acute GN: general treatment", {
            why: "<p><b>Aggressive BP control</b> with an <b>ACE inhibitor or ARB</b> (SGLT2 inhibitors waste sodium too); <b>treat the cause</b> (often steroids + cytotoxic drugs); <b>salt and water restriction</b>, diuretics, maybe dialysis.</p>",
            q: [
              Q("Which antihypertensive class is usually used in acute GN?", "ACE inhibitor or ARB", ["Beta blocker", "Alpha blocker", "Nitrate"], "RAAS blockade lowers BP and protein leak."),
              Q("How do SGLT2 inhibitors help in acute GN?", "They waste sodium", ["They kill bacteria", "They suppress antibodies", "They raise albumin"], "Sodium loss helps volume and BP.")
            ]
          }),
          S(24, "Acute GN etiologies", {
            why: "<p>The four most common: <b>post-infectious/post-strep GN</b>, <b>IgA nephropathy</b> (Berger's), <b>IgA vasculitis</b> (HSP), <b>anti-GBM GN</b>.</p>",
            q: [Q("Which is one of the four most common acute GN etiologies?", "IgA nephropathy", ["Minimal change disease", "Membranous nephropathy", "ADPKD"], "PSGN, IgA nephropathy, HSP and anti-GBM are the big four.")]
          })
        ],
        review: [
          Q("A biopsy shows no immune deposits but necrotizing crescents. What kind of disease?", "Pauci-immune vasculitis", ["Post-strep GN", "IgA nephropathy", "Anti-GBM GN"], "No deposits plus necrosis means vasculitis."),
          Q("A patient with hematuria and RBC casts has low C3. Which group of GN does this fit?", "Immune-complex GN that consumes complement", ["Anti-GBM disease", "Pauci-immune vasculitis", "Minimal change disease"], "Complement falls when immune complexes activate it."),
          Q("Why is a renal biopsy so central in acute GN?", "Its deposit pattern identifies the type of GN", ["It treats the GN", "It measures creatinine", "It removes the immune complexes"], "Granular, linear or absent deposits guide treatment.")
        ]
      },
      /* ============================================================ 25-36 */
      {
        id: "lo3", label: "LO 3, 5, 7", title: "Post-streptococcal GN (Mr Red)",
        objective: "Compare the epidemiology, pathophysiology, clinical picture, labs, treatment and prognosis of post-infectious (post-streptococcal) GN.",
        slides: [
          S(25, "Case: Mr Red", {
            html: "<ul><li>Mr Red is a 33-year-old male with no medical history who came to see you 10 days ago because of an erythematous rash on his chin that was weeping.</li><li>He just returned from a family trip to India.</li><li>You diagnosed <b>impetigo</b> and gave him a script for <b>an antibiotic covering strep and staph</b> (for example topical mupirocin or oral cephalexin).</li></ul><p class=\"ss-note\">The blanks are left for class; the photo shows honey-crusted impetigo, and the drug choice is standard teaching.</p>",
            pic: "<ul><li>Photo: honey-colored crusted lesions around the mouth and chin.</li></ul>",
            why: "<p>Honey-crusted weeping lesions = <b>impetigo</b> (strep or staph). Strep skin infections are a classic setup for <b>post-strep GN</b> 1-4 weeks later.</p>",
            q: [Q("What skin infection does Mr Red have?", "Impetigo", ["Contact dermatitis", "Herpes labialis", "Acne"], "Honey-crusted weeping lesions are impetigo.")]
          }),
          S(26, "Mr Red returns", {
            why: "<p>Ten days later: headaches, <b>puffy eyelids/face</b>, <b>dark urine</b>, feverish; <b>BP 160/100</b> (new); dipstick <b>3+ protein, + blood</b>. A nephritic picture after a strep skin infection.</p>",
            q: [Q("Which syndrome fits Mr Red's return visit?", "Nephritic syndrome", ["Nephrotic syndrome", "Acute cystitis", "Kidney stone"], "Dark urine, facial edema and new hypertension.")]
          }),
          S(27, "Mr Red's labs", {
            pic: "<ul><li>Photo: an RBC cast under the microscope.</li></ul>",
            why: "<p>BUN 58, <b>Cr 4.7</b>; numerous <b>RBC casts</b>; <b>low complement</b>; ANA negative; hepatitis/HIV negative; <b>streptozyme mildly high</b>; urine 1 L/day (oliguria); about <b>2.75 g/day</b> protein (nephritic range). Diagnosis: <b>PSGN</b>.</p>",
            q: [
              Q("Which two labs best support PSGN in Mr Red?", "Low complement and a raised streptozyme titer", ["Positive ANA and anti-dsDNA", "Positive anti-GBM and normal C3", "High IgA and normal C3"], "Complement consumption after strep."),
              Q("Mr Red has about 2.75 g/day protein. Which range is that?", "Nephritic range", ["Nephrotic range", "Microalbuminuria", "Normal"], "1-3 g/day is nephritic range.")
            ]
          }),
          S(28, "Post-infectious GN: causes", {
            why: "<p>Classic: nephritogenic <b>group A beta-hemolytic strep</b>; increasingly <b>staph</b>. Appears <b>1-4 weeks after</b> impetigo, cellulitis, pharyngitis or URI. Also S. aureus bacteremia, endocarditis, shunt infections, viral/fungal/parasitic.</p>",
            q: [
              Q("How long after the infection does PSGN typically appear?", "1-4 weeks", ["1-3 days", "Several months", "Same day"], "There is a latent period."),
              Q("Which organism increasingly causes post-infectious GN besides strep?", "Staphylococcus", ["E. coli", "Klebsiella", "Candida"], "Staph infections now cause many cases.")
            ]
          }),
          S(29, "PSGN mechanisms", {
            why: "<p>Four routes: circulating <b>immune complexes</b> deposit; strep antigens <b>planted in the GBM</b>; <b>molecular mimicry</b> (antibodies cross-react with glomerular proteins); strep turning IgG into <b>autoimmunity</b> (some have ANCA, dsDNA, RF).</p>",
            q: [Q("What is molecular mimicry in PSGN?", "Antibodies to strep antigens cross-react with glomerular proteins", ["Strep grows inside the kidney", "Strep toxins block the ureter", "The kidney copies strep DNA"], "Look-alike proteins draw the same antibody.")]
          }),
          S(30, "PSGN epidemiology", {
            why: "<p>Less common in developed countries (<b>antibiotics</b>). Peaks in <b>children 5-12</b> and adults <b>60+</b>; <b>males</b> twice as often. May be silent or have gross hematuria, but <b>everyone has some AKI</b>.</p>",
            q: [
              Q("Which two age groups get PSGN most?", "Children 5-12 and adults over 60", ["Infants and teens", "Young adults 20-30 only", "Adults 40-50 only"], "PSGN is bimodal by age."),
              Q("Why is PSGN less common in developed countries?", "Ready antibiotic treatment of strep infections", ["Better water", "Genetic resistance", "Vaccination against strep"], "Treating strep early prevents it.")
            ]
          }),
          S(31, "PSGN clinical picture", {
            why: "<p><b>Oliguric, edematous, hypertensive</b>; cola urine with RBCs, <b>RBC casts</b>, protein &lt;3 g (nephrotic range rare); <b>low C3 and CH50</b>; high streptozyme unless blunted by antibiotics or another organism.</p>",
            q: [
              Q("Which complement pattern fits PSGN?", "Low C3 and CH50", ["High C3", "Normal C3 and C4", "Low C1 inhibitor"], "Immune complexes consume complement."),
              Q("Why could a PSGN patient have a normal streptozyme titer?", "Earlier antibiotics or a non-strep cause", ["The test is always normal", "Titers rise only in adults", "Strep never makes antibodies"], "Treatment or another organism blunts the titer.")
            ]
          }),
          S(32, "PSGN workup and treatment", {
            why: "<p>Diagnosis is mostly history + picture; <b>biopsy if no improvement in about a week</b>. Treatment is <b>supportive</b>: antibiotics for any infection (culture first), salt and fluid restriction, <b>loop diuretic</b> if oliguric/overloaded, antihypertensives (CCB, ACE inhibitor; watch K+). <b>Steroids: no benefit.</b></p>",
            q: [
              Q("When is a biopsy needed in suspected PSGN?", "If the patient doesn't improve within about a week", ["Always before treatment", "Never", "Only in children"], "Failure to improve suggests another cause."),
              Q("Which therapy has no demonstrated benefit in PSGN?", "Corticosteroids", ["Salt restriction", "Loop diuretics", "Antihypertensives"], "PSGN is managed supportively."),
              Q("Why monitor potassium when an ACE inhibitor is used in PSGN?", "It can cause hyperkalemia in AKI", ["It causes hypokalemia", "It raises calcium", "It lowers sodium only"], "ACE inhibitors lower aldosterone and K excretion.")
            ]
          }),
          S(33, "PSGN prognosis", {
            why: "<p>Oliguria and fluid improve in <b>about a week</b>; protein and hematuria take <b>months</b>. A few adults develop <b>RPGN</b>. <b>Children</b>: very favorable. <b>Adults</b>: more CKD, about half fully recover; worst with prior kidney disease.</p>",
            q: [
              Q("Which PSGN finding lasts the longest?", "Proteinuria and hematuria", ["Oliguria", "Fluid retention", "Hypertension"], "Urine findings take months to clear."),
              Q("Who has the worst PSGN prognosis?", "Adults with pre-existing kidney disease", ["Children", "Teens", "Healthy young adults"], "Prior kidney damage limits recovery.")
            ]
          }),
          S(34, "Pause & Recall 1.1: clinical pattern", {
            html: check("A 33-year-old develops cola-colored urine, periorbital edema, BP 160/100, rising creatinine, and numerous RBC casts.", "Which syndrome best fits, and what finding localizes the bleeding?", ["Nephritic syndrome (the RBC casts localize it to the glomerulus)", "Nephrotic syndrome", "Isolated bladder bleeding", "Uncomplicated cystitis"], 0),
            why: "<p>RBC casts are molded in the tubules, so the bleeding is glomerular, not from the bladder.</p>",
            q: [Q("Which finding proves hematuria comes from the glomerulus rather than the bladder?", "RBC casts", ["Clots in the urine", "Dysuria", "Positive nitrite"], "Casts form only inside tubules.")]
          }),
          S(35, "Pause & Recall 1.2: immunofluorescence", {
            html: check("A patient with hematuria, hypertension and rising creatinine has a kidney biopsy. Immunofluorescence shows granular deposits in the glomeruli.", "Which mechanism is most consistent with this pattern?", ["Antibodies binding uniformly along the GBM", "Tubular toxicity without glomerular deposits", "Immune-complex deposition with complement activation", "Pauci-immune injury with few or no deposits"], 2),
            why: "<p>Granular = clumped immune complexes (PSGN, IgA, lupus). Linear = anti-GBM. None = pauci-immune vasculitis.</p>",
            q: [Q("Antibodies binding uniformly along the GBM produce which pattern?", "Linear", ["Granular", "None", "Crescentic"], "Even coating makes a line.")]
          }),
          S(36, "Pause & Recall 1.3: clinical decision", {
            html: check("A patient has Cr 4.7 mg/dL, BP 160/100, edema, and oliguria. Infection-related GN is suspected.", "Which is the safest immediate management priority?", ["Give high-dose steroids to every patient", "Assess AKI urgently; control volume/BP and treat infection", "Start an SGLT2 inhibitor during unstable AKI", "Discharge; resolution is always spontaneous"], 1),
            why: "<p>PSGN care is supportive: urgent AKI assessment, volume and BP control, and treating the infection; steroids don't help.</p>",
            q: [Q("A PSGN patient is oliguric with Cr 4.7 and BP 160/100. What comes first?", "Urgent AKI assessment, volume and BP control, treat infection", ["High-dose steroids", "Start an SGLT2 inhibitor now", "Send home"], "Supportive care is the treatment.")]
          })
        ],
        review: [
          Q("A boy had strep throat 2 weeks ago and now has cola urine, edema and low C3. What do you do?", "Supportive care: salt and fluid restriction, diuretic and BP control", ["High-dose prednisone", "Plasmapheresis", "Cyclophosphamide"], "PSGN is supportive and steroid-free."),
          Q("A 66-year-old has PSGN. Compared with a child, what is his chance of full recovery?", "Lower: adults often keep CKD", ["Higher", "The same", "Zero"], "Adults recover less completely."),
          Q("Which history best separates PSGN from IgA nephropathy?", "PSGN starts weeks after the infection; IgA starts within days", ["PSGN starts within hours", "IgA starts months later", "Both start the same day"], "Timing is the key clue.")
        ]
      },
      /* ============================================================ 37-47 */
      {
        id: "lo4", label: "LO 3, 5, 7", title: "IgA nephropathy (Mr Yellow)",
        objective: "Compare the epidemiology, pathophysiology, associated diseases, clinical picture, labs, management and prognosis of IgA nephropathy.",
        slides: [
          S(37, "Case: Mr Yellow", {
            why: "<p>A 35-year-old with <b>alcoholic cirrhosis</b>, a <b>3-day</b> bronchitis flare, and blood in the urine <b>starting yesterday</b>. Cirrhosis + hematuria <b>during</b> a respiratory infection = think IgA nephropathy.</p>",
            q: [Q("Which two clues in Mr Yellow point toward IgA nephropathy?", "Cirrhosis and hematuria during a respiratory infection", ["Impetigo and a 3-week delay", "Hemoptysis and smoking", "Purpura and joint pain"], "Cirrhosis is associated, and IgA hematuria is synpharyngitic.")]
          }),
          S(38, "Mr Yellow's workup", {
            why: "<p>Crackles, <b>bilateral flank pain</b>, low fever; BUN 77, <b>Cr 5.1</b>; grossly bloody urine, TNTC RBCs; <b>1.8 g/day</b> protein (nephritic range).</p>",
            q: [Q("Why might IgA nephropathy cause flank pain?", "The swollen kidney stretches its capsule", ["A stone always forms", "The bladder is infected", "The ureter is blocked by IgA"], "Capsular stretch hurts and can mimic a stone.")]
          }),
          S(39, "IgA nephropathy: epidemiology", {
            why: "<p><b>Most common acute GN worldwide</b>; mostly <b>Asians and Caucasians</b>, rare in Black patients (sampling bias?). <b>Teens and 20s</b>; <b>men</b> more than women.</p>",
            q: [
              Q("What is the most common acute GN worldwide?", "IgA nephropathy", ["PSGN", "Anti-GBM GN", "Membranous"], "IgA leads worldwide."),
              Q("Who most often gets IgA nephropathy?", "Young men in their teens or 20s", ["Elderly women", "Infants", "Middle-aged Black women"], "It peaks in young adult men.")
            ]
          }),
          S(40, "IgA nephropathy: pathophysiology", {
            why: "<p><b>IgA and C3 deposit in the mesangium</b>; cause unknown. Associated with <b>cirrhosis</b>, <b>celiac disease</b> and <b>HIV</b>, which often have silent glomerular IgA on autopsy.</p>",
            q: [
              Q("Where are IgA and C3 deposited in IgA nephropathy?", "The glomerular mesangium", ["The tubular lumen", "Bowman's capsule only", "The renal vein"], "Mesangial deposits define it."),
              Q("Which GI disease is associated with IgA nephropathy?", "Celiac disease", ["Appendicitis", "Gallstones", "Diverticulosis"], "Celiac, cirrhosis and HIV are associated.")
            ]
          }),
          S(41, "IgA nephropathy: presentations", {
            why: "<p>Many: episodes of <b>gross hematuria for 1-3 days</b> with a URI (most), GI illness or flu-like illness. Others: microscopic hematuria and mild protein on a routine UA. Few: nephrotic syndrome or RPGN.</p>",
            q: [Q("Which illness most often accompanies IgA hematuria episodes?", "Upper respiratory tract infection", ["Urinary tract infection", "Food poisoning only", "Skin infection weeks earlier"], "URIs trigger most episodes.")]
          }),
          S(42, "IgA nephropathy: timing and mimics", {
            why: "<p>Urine turns red to cola <b>within 1-3 days</b> of the illness (not weeks). <b>Flank pain</b> and low fever can mimic a <b>UTI or kidney stone</b>.</p>",
            q: [Q("Which conditions can IgA nephropathy mimic?", "UTI or kidney stone", ["Appendicitis or cholecystitis", "Pneumonia", "Migraine"], "Flank pain, fever and hematuria overlap.")]
          }),
          S(43, "IgA nephropathy: labs and biopsy", {
            why: "<p>Serum IgA high in only <b>about half</b>; <b>complement normal</b>. <b>Biopsy</b> (gold standard): focal GN with diffuse <b>mesangial IgA and C3</b> and mesangial proliferation. Biopsy reserved for severe/progressive disease (AKI, protein ≥0.5 g/day) since many are benign.</p>",
            q: [
              Q("What is the complement level in IgA nephropathy?", "Normal", ["Low C3", "Low C4", "Very high"], "Normal complement helps separate it from PSGN."),
              Q("Why isn't every IgA nephropathy patient biopsied?", "Many cases are benign; biopsy is for AKI or protein ≥0.5 g/day", ["Biopsy can't show IgA", "Biopsy is always dangerous", "Serum IgA is diagnostic"], "Biopsy is saved for severe or progressive disease.")
            ]
          }),
          S(44, "IgA nephropathy: RAAS and SGLT2", {
            why: "<p>HTN or protein &gt;500 mg/day → <b>ACE inhibitor or ARB</b>, titrated to the <b>max tolerated dose</b>; goals <b>protein &lt;0.5 g/day</b> and <b>BP &lt;130/80</b>. Not at goal → add an <b>SGLT2 inhibitor</b>.</p>",
            q: [
              Q("What is the BP goal in IgA nephropathy?", "Under 130/80", ["Under 160/100", "Under 150/90", "No goal"], "The deck sets 130/80."),
              Q("When is an SGLT2 inhibitor added in IgA nephropathy?", "When BP or proteinuria goals aren't met on RAAS blockade", ["Before any ACE inhibitor", "Only during dialysis", "Never"], "It is the second step.")
            ]
          }),
          S(45, "IgA nephropathy: immunosuppression", {
            why: "<p>Protein resistant to maximal RAAS blockade + SGLT2i → <b>prednisone</b>, or a steroid-sparing agent (<b>cyclophosphamide then azathioprine</b>); individualize.</p>",
            q: [Q("Which patients with IgA nephropathy get steroids?", "Those with proteinuria resistant to max RAAS blockade and an SGLT2 inhibitor", ["Everyone at diagnosis", "Only those with normal urine", "Those with a single hematuria episode"], "Steroids are the third step.")]
          }),
          S(46, "IgA nephropathy: prognosis", {
            why: "<p><b>Worst sign: protein &gt;1 g/day.</b> About a third remit; some progress to CKD/ESRD over decades; the rest keep microscopic hematuria with stable GFR.</p>",
            q: [Q("Which finding predicts the worst outcome in IgA nephropathy?", "Proteinuria over 1 g/day", ["One episode of gross hematuria", "Normal complement", "Young age"], "Persistent heavy protein drives progression.")]
          }),
          S(47, "Mr Yellow: what therapy now?", {
            html: "<ul><li>Mr. Yellow is an alcoholic with known cirrhosis who is on no medications. He comes into the ER with a URI and hematuria. His BP is 160/95. You start him on appropriate therapy for alcohol withdrawal and upper respiratory tract infection/ COPD exacerbation.</li><li>UA is remarkable for bloody urine. 24-hour urine protein levels show 1.8gm of protein. SCr was 5.1.</li><li>What therapy is appropriate now? <b>ACE inhibitor or ARB titrated to the max tolerated dose (BP and protein both above goal), adding an SGLT2 inhibitor if goals aren't reached.</b></li><li>If his proteinuria persists? <b>Corticosteroids (prednisone) or a steroid-sparing immunosuppressant.</b></li></ul><p class=\"ss-note\">The deck leaves the answers for class; these follow its IgA management slides (44-45).</p>",
            why: "<p>Stepwise: RAAS blockade → SGLT2 inhibitor → steroids or immunosuppressant. His protein &gt;1 g/day is the worst prognostic sign.</p>",
            q: [Q("Mr Yellow has IgA nephropathy, BP 160/95 and 1.8 g/day protein. What do you start?", "An ACE inhibitor or ARB titrated up", ["Prednisone first", "Plasmapheresis", "Antibiotics only"], "RAAS blockade is step one.")]
          })
        ],
        review: [
          Q("A 19-year-old man has red urine on day 2 of a cold, normal C3 and 0.3 g/day protein with normal creatinine. Biopsy?", "Not needed now; follow him", ["Yes, immediately", "Yes, and start steroids", "Yes, then plasmapheresis"], "Biopsy is reserved for AKI or protein ≥0.5 g/day."),
          Q("Which IgA nephropathy patient is most likely to progress to ESRD?", "One with persistent proteinuria over 1 g/day", ["One with brief gross hematuria and no protein", "One with normal complement", "One with a URI trigger"], "Heavy protein is the worst sign."),
          Q("Order the IgA nephropathy treatment steps.", "ACEI/ARB, then add SGLT2 inhibitor, then steroids or immunosuppressant", ["Steroids, then ACEI, then SGLT2 inhibitor", "Plasmapheresis, then steroids", "Antibiotics, then ACEI"], "Treatment escalates only when goals aren't met.")
        ]
      },
      /* ============================================================ 48-55 */
      {
        id: "lo5", label: "LO 3, 7", title: "IgA vasculitis / HSP (Mr Purple)",
        objective: "Compare the epidemiology, clinical features, labs, diagnosis, treatment and prognosis of IgA vasculitis (Henoch-Schönlein purpura).",
        slides: [
          S(48, "Case: Mr Purple", {
            why: "<p>A <b>12-year-old boy</b> with N/V, <b>black stools</b> (GI bleed), 1 cm <b>purple lesions on the extremities</b>, red urine, 4+ protein, 1.6 g/day. That's <b>IgA vasculitis</b> (formerly HSP).</p>",
            q: [Q("A boy has purpura on the legs, GI bleeding and hematuria. Which disease?", "IgA vasculitis", ["Post-strep GN", "Minimal change disease", "ITP"], "Skin, gut and kidney together point to HSP.")]
          }),
          S(49, "IgA vasculitis: epidemiology", {
            why: "<p><b>Small-vessel vasculitis</b>, cause unknown; <b>most common systemic vasculitis in children</b>. Ages 3-15 (peak 5-7), boys more; usually self-limited. Fall, winter, spring; often after a URI, especially strep.</p>",
            q: [
              Q("What is the most common systemic vasculitis in children?", "IgA vasculitis", ["Kawasaki disease", "GPA", "Takayasu arteritis"], "HSP leads in childhood."),
              Q("In which season is IgA vasculitis rare?", "Summer", ["Winter", "Fall", "Spring"], "It follows respiratory infections, which peak in cooler months.")
            ]
          }),
          S(50, "IgA vasculitis: purpura and arthritis", {
            why: "<p><b>Palpable purpura with normal platelets and clotting</b>; symmetric crops of wheals in <b>gravity-dependent</b> skin that become purpura. <b>Oligoarthritis</b> of large leg joints: swollen and tender, <b>non-deforming</b>.</p>",
            q: [
              Q("Why is the purpura of IgA vasculitis not from a bleeding disorder?", "Platelets and coagulation are normal; vessels are inflamed", ["Platelets are always low", "PT is always long", "It is a bruise from trauma"], "Vasculitis leaks blood into skin."),
              Q("Which joints does IgA vasculitis affect?", "Large joints of the lower extremities", ["Small joints of the hands", "The spine", "The jaw"], "It is a large-joint leg oligoarthritis.")
            ]
          }),
          S(51, "IgA vasculitis: gut and kidney", {
            pic: "<ul><li>Diagram of intussusception: the proximal bowel telescopes into the distal part, with retention of intestinal content in the distended bowel above the intussusception.</li></ul>",
            why: "<p><b>Colicky abdominal pain</b>, N/V, ileus → GI bleed, <b>intussusception</b> (rare in adults), ischemia, perforation. <b>Kidney</b>: hematuria ± RBC casts, little protein; worse in <b>adults</b>.</p>",
            q: [
              Q("Which GI complication of IgA vasculitis is rare in adults?", "Intussusception", ["Colicky pain", "Nausea", "GI bleeding"], "Children are the ones who intussuscept."),
              Q("Who has more severe kidney involvement in IgA vasculitis?", "Adults", ["Young children", "Infants", "No one"], "Adults have worse hematuria and proteinuria.")
            ]
          }),
          S(52, "Skin lesions in HSP", {
            pic: "<ul><li>Photo (UpToDate): skin lesions in Henoch-Schönlein purpura (IgA vasculitis) on the foot and ankle.</li></ul>",
            why: "<p>Raised purple-red spots in a dependent area: you can feel them (palpable), unlike the flat petechiae of low platelets.</p>",
            q: [Q("How does HSP purpura feel on exam?", "Raised and palpable", ["Flat and blanching", "Smooth and shiny", "Hard nodules under the nails"], "Vessel inflammation makes it palpable.")]
          }),
          S(53, "Localized edema in HSP", {
            pic: "<ul><li>Photo (UpToDate): localized subcutaneous edema in Henoch-Schönlein purpura. Note swelling in the lower extremities, particularly the right leg/foot.</li></ul>",
            why: "<p>The rash and swelling cluster on the legs and feet, where gravity pools blood.</p>",
            q: [Q("Why does HSP purpura cluster on the legs?", "It favors gravity-dependent tissue", ["The legs have more IgA", "The child scratches there", "It follows nerve roots"], "Dependent vessels are most affected.")]
          }),
          S(54, "IgA vasculitis vs IgA nephropathy; labs", {
            why: "<p>Same kidney lesion. <b>IgA nephropathy = kidney only</b>; <b>IgA vasculitis = skin, gut, joints too</b>. IgA high in many (tracks renal involvement); C3/C4 may be low, especially after strep.</p>",
            q: [Q("What separates IgA vasculitis from IgA nephropathy?", "IgA vasculitis also involves skin, gut and joints", ["Different kidney biopsy", "Only IgA nephropathy has IgA", "IgA vasculitis never affects the kidney"], "The kidney lesion is the same.")]
          }),
          S(55, "IgA vasculitis: diagnosis, treatment, course", {
            why: "<p>Clinical diagnosis if classic; else <b>skin or renal biopsy</b>. No significant kidney disease → <b>outpatient</b>, OTC pain control. Most recover over weeks; a third <b>recur</b> within months, milder and shorter.</p>",
            q: [
              Q("How is mild IgA vasculitis without kidney involvement managed?", "Outpatient with OTC pain control", ["Admission for plasmapheresis", "High-dose cyclophosphamide", "Emergency surgery"], "It is usually self-limited."),
              Q("What is the usual recurrence pattern of IgA vasculitis?", "A third recur within months, usually milder", ["Everyone recurs yearly", "It never recurs", "Recurrence is always fatal"], "Recurrences are milder and shorter.")
            ]
          })
        ],
        review: [
          Q("A 12-year-old has palpable purpura, colicky abdominal pain, hematuria and 1.6 g/day protein. Best next approach?", "Check BP, eGFR and protein and arrange nephrology evaluation", ["Reassure: kidney disease is always mild", "Treat as minimal change disease", "Stop following once the rash fades"], "Significant protein means real kidney involvement."),
          Q("A child has a leg rash, swollen ankles and belly pain; platelets 250,000. What is NOT the cause of the rash?", "Thrombocytopenia", ["Small-vessel vasculitis", "IgA deposition", "Inflamed dependent vessels"], "Platelets are normal in HSP."),
          Q("A 9-year-old with HSP develops sudden severe colicky pain and bloody stool. Which complication?", "Intussusception", ["Appendicitis", "Peptic ulcer", "Viral gastroenteritis"], "HSP bowel wall swelling can lead to intussusception.")
        ]
      },
      /* ============================================================ 56-64 */
      {
        id: "lo6", label: "LO 3-4, 7", title: "Anti-GBM GN and Goodpasture's (Mr Green)",
        objective: "Compare the epidemiology, pathophysiology, clinical findings, diagnosis, treatment and prognosis of anti-GBM GN and Goodpasture's syndrome.",
        slides: [
          S(56, "Case: Mr Green", {
            why: "<p>A <b>27-year-old man</b>, a week-long URI, then <b>dyspnea, hemoptysis</b>, headache; BP 170/96, rales, edema; CXR <b>bilateral infiltrates</b>, Hgb 10.5, <b>Cr 4.7</b>, 3+ protein. A <b>pulmonary-renal syndrome</b>: Goodpasture's.</p>",
            q: [Q("Mr Green has hemoptysis, lung infiltrates and Cr 4.7. Which syndrome is this?", "Pulmonary-renal syndrome (Goodpasture's)", ["Nephrotic syndrome", "Simple pneumonia", "IgA vasculitis"], "Lung bleeding plus RPGN.")]
          }),
          S(57, "Anti-GBM GN: what it is", {
            why: "<p>Rare overall, but a large share of <b>RPGN</b>. Autoantibody to a collagen subtype found only in the <b>glomerulus and alveoli</b>. Triggers: <b>smoking</b>, <b>volatile hydrocarbons</b>, recent URI in susceptible people.</p>",
            q: [
              Q("Why does anti-GBM disease hit both lungs and kidneys?", "The target collagen is only in glomeruli and alveoli", ["Lungs filter blood like kidneys", "It spreads through lymph", "Both organs have IgA"], "Same antigen, two organs."),
              Q("Which exposures trigger anti-GBM disease?", "Smoking and volatile hydrocarbons", ["Dairy and eggs", "Sunlight", "NSAIDs"], "These injure the alveoli and expose the antigen.")
            ]
          }),
          S(58, "Anti-GBM: bimodal epidemiology", {
            why: "<p>Big peak: <b>men in their 20s-30s</b>, more likely <b>full Goodpasture's</b>. Small peak: <b>women in their 50s-60s</b>, more likely <b>kidney-only</b> anti-GBM GN.</p>",
            q: [Q("An older woman with anti-GBM disease most often has what?", "Kidney-only anti-GBM GN", ["Full Goodpasture's syndrome", "Lung-only disease", "No kidney disease"], "Older patients more often have isolated GN.")]
          }),
          S(59, "Goodpasture's syndrome", {
            why: "<p><b>Anti-GBM GN + pulmonary hemorrhage</b>. Anti-GBM is <b>most likely to present as RPGN</b>, often already oliguric or anuric; many have lung bleeding.</p>",
            q: [Q("Which GN most often presents already oliguric or anuric?", "Anti-GBM GN", ["IgA nephropathy", "Minimal change disease", "Membranous"], "It typically presents as RPGN.")]
          }),
          S(60, "Anti-GBM: clinical findings", {
            why: "<p>URI before many; <b>hemoptysis, dyspnea, respiratory failure</b>; HTN, edema, nephritic protein, <b>RBC casts</b>; <b>iron deficiency anemia</b>; <b>normal complement</b>; sputum <b>hemosiderin-laden macrophages</b>; CXR <b>shifting infiltrates</b>. <b>No fevers, arthralgias or weight loss</b> (those suggest vasculitis).</p>",
            q: [
              Q("Why do anti-GBM patients have iron deficiency anemia?", "Blood is lost into the alveoli", ["Poor iron intake", "Hemolysis", "Bone marrow failure"], "Recurrent lung hemorrhage drains iron."),
              Q("Why are pulmonary infiltrates \"shifting\" in Goodpasture's?", "They are hemorrhage that comes and goes", ["They are tumors", "They are fixed scars", "They are pleural effusions"], "Bleeding clears and recurs in new areas."),
              Q("Which features argue for vasculitis rather than anti-GBM?", "Fever, arthralgias and weight loss", ["Hemoptysis", "RBC casts", "Hypertension"], "Anti-GBM lacks systemic symptoms.")
            ]
          }),
          S(61, "Anti-GBM: diagnosis", {
            why: "<p>Serum anti-GBM (ELISA, Western blot) varies in accuracy. <b>Renal biopsy</b> is the test of choice and <b>essential</b>, because <b>ANCA vasculitis</b> looks almost the same.</p>",
            q: [Q("What is the diagnostic test of choice for anti-GBM GN?", "Renal biopsy", ["Serum anti-GBM ELISA alone", "Chest x-ray", "Sputum culture"], "Biopsy separates it from ANCA vasculitis.")]
          }),
          S(62, "Anti-GBM: treatment", {
            why: "<p><b>Plasmapheresis</b> (daily to every other day, many sessions) removes circulating antibody. <b>Prednisone + cyclophosphamide</b> stop new antibody and inflammation.</p>",
            q: [
              Q("What does plasmapheresis do in anti-GBM disease?", "Removes circulating anti-GBM antibodies", ["Replaces red cells", "Removes potassium", "Filters bacteria"], "It clears the attacking antibody."),
              Q("Which drugs are given with plasmapheresis for anti-GBM?", "Prednisone and cyclophosphamide", ["Antibiotics", "ACE inhibitor alone", "Heparin alone"], "They stop new antibody production.")
            ]
          }),
          S(63, "Anti-GBM: urgency and prognosis", {
            why: "<p>Pulmonary-renal syndrome = <b>emergent nephrology</b>; may need treatment <b>before</b> confirmation. Mortality has fallen dramatically, but <b>early diagnosis is essential</b>. Worse with <b>oliguria</b> or very high creatinine.</p>",
            q: [
              Q("Can anti-GBM treatment start before confirmatory testing?", "Yes, in pulmonary-renal syndrome", ["No, never", "Only after biopsy heals", "Only in children"], "Delay costs lungs and kidneys."),
              Q("Which feature predicts a poorer anti-GBM prognosis?", "Oliguria with a very high creatinine", ["Young age", "Normal complement", "Early diagnosis"], "Advanced damage at presentation does worse.")
            ]
          }),
          S(64, "Renal biopsy", {
            pic: "<ul><li>Diagram of a needle renal biopsy under ultrasound guidance, and photos of biopsy cores.</li></ul>",
            why: "<p>A needle removes a small core for special stains. Hold <b>antiplatelet agents</b> and <b>NOACs</b> for a few days first (timing depends on the drug), to limit bleeding.</p>",
            q: [Q("A patient needs a renal biopsy and takes apixaban. What first?", "Hold the NOAC for a few days", ["Double the dose", "Nothing", "Add aspirin"], "Anticoagulants raise biopsy bleeding risk.")]
          })
        ],
        review: [
          Q("A 25-year-old smoker has hemoptysis, rising creatinine, RBC casts, normal C3 and no fever. Most likely?", "Goodpasture's (anti-GBM) syndrome", ["GPA", "IgA nephropathy", "Pneumonia with prerenal AKI"], "No systemic symptoms and normal complement fit anti-GBM."),
          Q("Mr Green needs treatment before the biopsy is back. Which plan?", "Plasmapheresis plus prednisone and cyclophosphamide with emergent nephrology", ["Antibiotics and observe", "ACE inhibitor and discharge", "Steroids alone after a month"], "Early treatment is essential."),
          Q("Which biopsy pattern confirms anti-GBM GN?", "Linear IgG along the GBM", ["Granular deposits", "No deposits", "Mesangial IgA"], "The antibody coats the membrane evenly.")
        ]
      },
      /* ============================================================ 65-70 */
      {
        id: "lo7", label: "LO 4", title: "Rapidly progressive GN and other causes",
        objective: "Discuss which types of glomerulonephritis are most likely to be rapidly progressive, the RPGN biopsy picture, and the other causes of GN.",
        slides: [
          S(65, "Rapidly progressive GN", {
            why: "<p>Renal failure within <b>weeks to months</b>. <b>Any</b> GN can do it. <b>Anti-GBM</b> is the <b>most likely</b> to; <b>ANCA GN</b> is the <b>most common</b> RPGN because it's more common overall. Diagnosis: biopsy + history; AKI without a clear cause → <b>nephrology ASAP, expedited biopsy</b>.</p>",
            q: [
              Q("Which GN is most likely to become rapidly progressive?", "Anti-GBM GN", ["IgA nephropathy", "PSGN in children", "Minimal change disease"], "Anti-GBM usually presents as RPGN."),
              Q("Why is ANCA GN the most common RPGN?", "ANCA vasculitis is more common than anti-GBM disease", ["It is always rapidly progressive", "It affects only children", "It is the only crescentic GN"], "Frequency, not likelihood, makes it most common.")
            ]
          }),
          S(66, "RPGN pathology: crescents", {
            why: "<p>Common to all RPGN: proliferating glomerular <b>epithelial cells</b> (± neutrophils) form <b>crescents</b> filling Bowman space in <b>&gt;50% of glomeruli</b>; the tuft collapses. <b>Necrosis</b> → worry about <b>vasculitis</b>.</p>",
            q: [
              Q("What biopsy finding is shared by all RPGN?", "Crescents filling Bowman space", ["Normal light microscopy", "Thickened GBM only", "Mesangial IgA only"], "Crescents are the RPGN hallmark."),
              Q("Necrosis in the tuft or crescent suggests what?", "Vasculitis", ["Minimal change disease", "Diabetes", "Dehydration"], "Necrotizing lesions point to vasculitis.")
            ]
          }),
          S(67, "Other causes of GN", {
            why: "<p><b>Hypersensitivity vasculitis</b>: a drug or foreign antigen inflames small vessels; culprits <b>PTU, hydralazine, allopurinol, minocycline</b>. Rare: Guillain-Barré, DTP vaccine, <b>serum sickness</b> (reaction to protein-containing drugs).</p>",
            q: [
              Q("Which drug is a listed cause of hypersensitivity vasculitis GN?", "Propylthiouracil (PTU)", ["Metformin", "Lisinopril", "Omeprazole"], "PTU, hydralazine, allopurinol and minocycline are culprits."),
              Q("What is serum sickness?", "An allergy-type reaction to medications that contain a protein or immunoglobulin", ["A bacterial infection of the blood", "A lack of serum proteins", "A reaction to sunlight"], "Foreign proteins form immune complexes.")
            ]
          }),
          S(68, "Pause & Recall 2.1: match the pattern", {
            html: "<ul><li><b>Patient A</b>: visible hematuria begins on day 2 of a respiratory infection. C3 is normal. → <b>IgA nephropathy</b></li><li><b>Patient B</b>: visible hematuria begins 2–3 weeks after a skin infection. C3 is low. → <b>Infection-related (post-streptococcal) GN</b></li><li>Match the most likely pattern to each patient: infection-related GN vs IgA nephropathy.</li></ul>" + NOTE,
            why: "<p><b>Days + normal C3 = IgA</b>. <b>Weeks + low C3 = post-strep</b>.</p>",
            q: [
              Q("Hematuria on day 2 of a cold with a normal C3 suggests what?", "IgA nephropathy", ["Post-strep GN", "Anti-GBM GN", "Membranous nephropathy"], "IgA hematuria is synpharyngitic with normal complement."),
              Q("Hematuria 3 weeks after a skin infection with a low C3 suggests what?", "Post-strep GN", ["IgA nephropathy", "Minimal change disease", "AIN"], "A latent period and low C3 fit PSGN.")
            ]
          }),
          S(69, "Pause & Recall 2.2: IgA vasculitis", {
            html: check("A 12-year-old has palpable purpura on the legs, colicky abdominal pain, hematuria, and 1.6 g/day of proteinuria.", "What is the best next clinical approach?", ["Reassure: renal disease is always mild", "Assess BP, eGFR/proteinuria; arrange renal specialist evaluation", "Treat as minimal change disease", "Exclude renal involvement if rash improves"], 1),
            why: "<p>Significant proteinuria means real kidney involvement, so it needs measuring and a specialist, not reassurance.</p>",
            q: [Q("An HSP patient's rash fades. Does that rule out kidney involvement?", "No, keep checking BP, eGFR and protein", ["Yes, the kidney always heals first", "Yes, if pain is gone", "Only if platelets are normal"], "Kidney disease can outlast the rash.")]
          }),
          S(70, "Pause & Recall 2.3: red flags", {
            html: check("A 27-year-old has hemoptysis, bilateral pulmonary infiltrates, rapidly rising creatinine, and RBC casts.", "Which initial response is most appropriate?", ["Observe while treating a viral URI", "Urgent nephrology; anti-GBM/ANCA evaluation and rapid treatment planning", "Wait for a biopsy before contacting nephrology", "Begin routine outpatient ACE-inhibitor therapy only"], 1),
            why: "<p>Pulmonary-renal syndrome is an emergency: get nephrology now and test for both anti-GBM and ANCA.</p>",
            q: [Q("Why test both anti-GBM and ANCA in pulmonary-renal syndrome?", "Both cause nearly identical lung and kidney disease", ["ANCA is only for children", "Anti-GBM is never positive", "To check for strep"], "Both are look-alike causes.")]
          })
        ],
        review: [
          Q("A biopsy shows crescents in 80% of glomeruli. What clinical course do you expect?", "Rapidly progressive renal failure over weeks", ["Slow decline over decades", "No kidney effect", "Spontaneous cure in days"], "Crescentic GN is RPGN."),
          Q("A patient on hydralazine develops hematuria, RBC casts and rising creatinine. What should you think?", "Drug-induced hypersensitivity vasculitis", ["IgA nephropathy", "Minimal change disease", "Kidney stone"], "Hydralazine is a listed culprit."),
          Q("Which statement about RPGN is right?", "Any GN can be rapidly progressive", ["Only anti-GBM causes RPGN", "RPGN never needs a biopsy", "RPGN always recovers"], "RPGN is a course several GNs can take.")
        ]
      },
      /* ============================================================ 71-87 */
      {
        id: "lo8", label: "LO 3, 5-7", title: "Nephrotic syndrome: causes, labs, infection, clots, management",
        objective: "Describe the causes of nephrotic syndrome, the pathophysiologic basis of its signs and lab derangements, why patients are immunosuppressed and hypercoagulable, and general management.",
        slides: [
          S(71, "Nephrotic syndrome vs nephrotic range proteinuria", {
            why: "<p>Full syndrome: protein &gt;3 g + edema + <b>low albumin → hyperlipidemia</b>. Protein &gt;3 g <b>alone</b> still means glomerular disease (usually <b>FSGS from diabetes</b>) but is easier to manage.</p>",
            q: [Q("Nephrotic range proteinuria without low albumin, edema or high lipids most often comes from what?", "FSGS from diabetes", ["Minimal change disease", "PSGN", "IgA vasculitis"], "Diabetic FSGS often leaks heavily without the full syndrome.")]
          }),
          S(72, "Nephrotic range protein in GN; why lipids rise", {
            why: "<p>Some GN reaches nephrotic-range protein, but RBCs and RBC casts say <b>GN, not nephrotic syndrome</b>. Hyperlipidemia is the liver's attempt to <b>preserve oncotic pressure</b>.</p>",
            q: [
              Q("A patient has 4 g/day protein with RBC casts. How should it be classified?", "Glomerulonephritis, not nephrotic syndrome", ["Nephrotic syndrome", "Tubular disease", "Normal"], "The sediment decides."),
              Q("Why do nephrotic patients develop hyperlipidemia?", "The liver makes lipids to preserve vascular oncotic pressure", ["They eat more fat", "Lipids are filtered back in", "Thyroid failure"], "Low albumin drives hepatic lipoprotein output.")
            ]
          }),
          S(73, "Nephrotic syndrome etiologies", {
            why: "<p><b>A third systemic</b>: DM, amyloidosis, SLE, HIV, HCV. <b>Two thirds idiopathic</b>: <b>minimal change, membranous, FSGS</b>.</p>",
            q: [Q("Which systemic diseases cause nephrotic syndrome?", "Diabetes, amyloidosis and SLE", ["Asthma, gout and migraine", "Hypothyroidism and anemia", "Strep throat and impetigo"], "These cause about a third of cases.")]
          }),
          S(74, "Amyloidosis", {
            why: "<p>Misfolded protein → amyloid fibers mostly in <b>heart and kidney</b>. <b>AL</b> = multiple myeloma; <b>AA</b> = chronic inflammation (RA, IBD, chronic infection); inherited/wild-type <b>ATTR</b>.</p>",
            q: [
              Q("Which amyloid type comes with multiple myeloma?", "AL", ["AA", "ATTR wild-type", "Beta-2 microglobulin only"], "AL fibers are made of light chains."),
              Q("Which amyloid type comes with rheumatoid arthritis or IBD?", "AA", ["AL", "ATTR", "None"], "Chronic inflammation makes AA amyloid.")
            ]
          }),
          S(75, "Diabetic nephropathy", {
            why: "<p>A <b>microvascular</b> complication of DM, more often in type 1 than type 2 after many years. Diabetics also get <b>papillary necrosis</b> and <b>chronic interstitial nephritis</b>.</p>",
            q: [Q("What kind of diabetic complication is diabetic nephropathy?", "Microvascular", ["Macrovascular", "Infectious", "Autoimmune"], "It damages small vessels like the retina and nerves.")]
          }),
          S(76, "HIVAN, SLE and hepatitis C", {
            why: "<p><b>HIVAN</b>: mostly young Black men, IV drug use. <b>SLE</b>: kidney disease is common; monitor closely, it can worsen <b>silently</b> as serologic activity rises. <b>Hepatitis C</b> also causes ESRD.</p>",
            q: [Q("Why must SLE patients be monitored closely for kidney disease?", "Mild disease can worsen without symptoms when lupus activity rises", ["Lupus never affects the kidney", "Kidney disease always hurts", "Only children get lupus nephritis"], "Silent progression is the danger.")]
          }),
          S(77, "Nephrotic S/S: fluid", {
            why: "<p>Abdominal fullness (<b>ascites</b>); dyspnea (pulmonary edema, <b>pleural effusions</b>, ascites pushing the diaphragm); <b>dependent edema → generalized</b> when albumin falls. Why: low oncotic pressure lets fluid leave vessels.</p>",
            q: [Q("Why does edema develop in nephrotic syndrome?", "Low albumin lowers oncotic pressure so fluid leaves the vessels", ["High albumin pulls fluid out", "Heart failure always", "Excess water intake"], "Albumin holds fluid in the vessels.")]
          }),
          S(78, "Nephrotic S/S: infection and clots", {
            why: "<p>More infections from urinary loss of <b>immunoglobulins and complement</b>; <b>pneumococcus</b> → vaccinate. <b>Hypercoagulable</b>, especially <b>membranous</b>: DVT and <b>renal vein thrombosis</b> (flank pain, hematuria, AKI).</p>",
            q: [
              Q("Which vaccine matters most in nephrotic syndrome?", "Pneumococcal", ["Rabies", "Yellow fever", "Cholera"], "They are prone to pneumococcus."),
              Q("Which nephrotic disease is most prone to clots?", "Membranous nephropathy", ["Minimal change disease", "PSGN", "IgA nephropathy"], "Membranous has the highest renal vein thrombosis risk.")
            ]
          }),
          S(79, "Nephrotic S/S: malnutrition, vitamins, TFTs", {
            why: "<p><b>Protein-calorie malnutrition</b> (more lost than eaten), hidden by edema weight. <b>Vitamin deficiencies</b> (binding proteins lost). <b>Abnormal TFTs</b> from lost thyroxine-binding protein, usually <b>euthyroid</b>.</p>",
            q: [Q("A nephrotic patient has abnormal TFTs. Is she usually hypothyroid?", "No, usually euthyroid", ["Yes, always", "She is hyperthyroid", "TFTs are never abnormal"], "Only the binding protein is lost.")]
          }),
          S(80, "Lab derangements: albumin and lipids", {
            why: "<p>Low albumin and serum proteins. The liver ramps up lipid production to keep oncotic pressure and <b>VLDL clearance falls</b> → with inflammation, <b>accelerated CAD</b>.</p>",
            q: [Q("Why do nephrotic patients get accelerated CAD?", "Hyperlipidemia plus inflammation from the underlying disease", ["Low cholesterol", "Too much albumin", "Kidney stones"], "Lipids and inflammation damage arteries.")]
          }),
          S(81, "Lab derangements: vitamins, ESR, calcium", {
            why: "<p>Fat-soluble <b>vitamin D</b>, zinc and copper low and frequent infections (binding proteins and immunoglobulins lost). <b>High ESR</b> (more fibrinogen). <b>Low total calcium</b> (less albumin), <b>ionized calcium OK</b>.</p>",
            q: [
              Q("Why is the ESR high in nephrotic syndrome?", "Fibrinogen is increased", ["Red cells are destroyed", "Platelets are high", "Albumin is high"], "Plasma protein changes speed sedimentation."),
              Q("A nephrotic patient has a low total calcium. What is the ionized calcium?", "Normal", ["Low", "High", "Unmeasurable"], "Only the albumin-bound fraction is low.")
            ]
          }),
          S(82, "Lab derangements: urinalysis", {
            why: "<p>The nephrotic UA is <b>bland</b>: no cells, no casts, just protein (nephrotic range on 24-hour collection). Marked lipids → <b>oval fat bodies</b> (lipid in sloughed tubular cells).</p>",
            q: [Q("What are oval fat bodies?", "Lipid-filled sloughed tubular cells seen with marked hyperlipidemia", ["Red cell casts", "Bacteria", "Uric acid crystals"], "They show up when lipids are very high.")]
          }),
          S(83, "Nephrotic workup", {
            why: "<p>If the cause isn't clear: <b>ANA</b>, <b>complement</b> (C3/C4, total), <b>SPEP/UPEP</b>, syphilis (VDRL/RPR), hepatitis B and C, cryoglobulins. <b>Biopsy in almost all idiopathic</b> nephrotic syndrome.</p>",
            q: [Q("Which infection tests belong in a nephrotic workup?", "Syphilis, hepatitis B and C, and cryoglobulins", ["Strep throat swab only", "Influenza swab", "Stool culture"], "These infections cause nephrotic syndrome.")]
          }),
          S(84, "Management: diet, edema, lipids", {
            why: "<p><b>Salt restriction</b> is essential. Diuretics: loops and thiazides are <b>protein bound</b> → <b>larger doses</b>. Protein restriction rarely. Lipids: diet and exercise help little → <b>aggressive statins</b>.</p>",
            q: [
              Q("Why do nephrotic patients need bigger diuretic doses?", "Loops and thiazides are protein bound and albumin is low", ["They excrete diuretics in bile", "Their kidneys are absent", "They are allergic"], "Less albumin delivers less drug."),
              Q("How is hyperlipidemia treated in nephrotic syndrome?", "Aggressive statins", ["Diet alone", "No treatment", "Fish oil alone"], "Diet and exercise help little.")
            ]
          }),
          S(85, "Management: hypercoagulable state", {
            why: "<p>Significant when <b>albumin &lt;2 g/dL</b>; prone to <b>renal vein thrombosis</b>, especially membranous; plus the usual causes of clots (immobility, surgery, cancer, estrogen: standard teaching).</p>",
            q: [Q("Below what albumin is nephrotic hypercoagulability significant?", "2 g/dL", ["4 g/dL", "3.5 g/dL", "5 g/dL"], "The deck's threshold is 2 g/dL.")]
          }),
          S(86, "Management: anticoagulation", {
            why: "<p>After a clot: anticoagulate <b>3-6 months at minimum or until the nephrotic syndrome is controlled, whichever is longer</b>. <b>Renal vein thrombosis</b> or recurrent clots: <b>indefinite</b>. High risk new nephrotics: consider <b>prophylaxis</b> for the first six months.</p>",
            q: [
              Q("How long is anticoagulation after renal vein thrombosis in nephrotic syndrome?", "Indefinitely", ["Two weeks", "One month", "Until discharge"], "RVT carries the highest risk."),
              Q("A new nephrotic patient is at high clot risk but hasn't clotted. What should you consider?", "Prophylactic anticoagulation in the first six months", ["Nothing", "Aspirin after a clot only", "Vitamin K"], "Early prophylaxis may prevent clots.")
            ]
          }),
          S(87, "The filtration barrier (review)", {
            pic: "<ul><li>Panels: A. kidney, B. glomerulus, C. glomerular capillary, D. filtration barrier with endothelium, basement membrane and podocyte foot processes.</li></ul>",
            why: "<p>Next up are the three nephrotic diseases, each named for where it hurts the barrier: <b>foot processes</b> (minimal change), <b>GBM</b> (membranous), <b>lost podocytes</b> (FSGS).</p>",
            q: [Q("Which barrier layer do the three idiopathic nephrotic diseases all injure?", "The podocyte", ["The tubule", "The mesangium only", "The renal artery"], "Minimal change, membranous and FSGS are podocytopathies.")]
          })
        ],
        review: [
          Q("A patient has 7 g/day protein, albumin 1.8, marked leg edema and high LDL. Which pair of mechanisms explains this?", "Low oncotic pressure with Na retention, and altered lipid synthesis and clearance", ["Red cell destruction and hemoglobin filtration", "Excess albumin synthesis and faster lipid clearance", "Water loss from all nephrons"], "Protein loss explains both."),
          Q("A nephrotic patient on anticoagulation for a DVT gets remission at 2 months. When can anticoagulation stop?", "After at least 3-6 months", ["Now", "After 2 weeks", "Never"], "The minimum course still applies."),
          Q("A nephrotic child gets spontaneous bacterial peritonitis. Why was she at risk?", "Immunoglobulins and complement were lost in her urine", ["She had a kidney stone", "She was dehydrated", "She took antibiotics"], "Nephrotic patients lose protective proteins.")
        ]
      },
      /* ============================================================ 88-104 */
      {
        id: "lo9", label: "LO 3, 7", title: "Minimal change, FSGS and membranous",
        objective: "Compare the epidemiology, pathophysiology, associated disease states, clinical picture, treatment and prognosis of minimal change disease, FSGS and membranous nephropathy.",
        slides: [
          S(88, "Minimal change disease: mechanism", {
            why: "<p>Autoantibodies injure the <b>podocyte foot processes</b> and slit diaphragm, seen only on <b>electron microscopy</b>; <b>light microscopy is normal</b>. Functional, no scar → <b>usually reversible</b>.</p>",
            q: [
              Q("Why is it called minimal change disease?", "Light microscopy looks normal", ["It causes only minimal protein loss", "It affects few patients", "It needs minimal treatment"], "Changes are only visible on EM."),
              Q("Why is minimal change disease usually reversible?", "The injury is functional and doesn't scar", ["Podocytes regrow overnight", "It's a virus that clears", "It only affects one kidney"], "No scar means recovery is possible.")
            ]
          }),
          S(89, "Minimal change disease: who", {
            why: "<p>Most <b>childhood</b> nephrotic syndrome (under 10) and a smaller share of adult cases; boys more in children. Idiopathic, after a URI, <b>paraneoplastic (Hodgkin lymphoma)</b>, or <b>NSAIDs</b>.</p>",
            q: [
              Q("Which lymphoma is associated with minimal change disease?", "Hodgkin lymphoma", ["Burkitt lymphoma", "MALT lymphoma", "Mycosis fungoides"], "MCD can be paraneoplastic."),
              Q("Which drug class can cause minimal change disease?", "NSAIDs", ["Beta blockers", "Statins", "Insulin"], "NSAIDs are a listed cause.")
            ]
          }),
          S(90, "Minimal change disease: picture", {
            why: "<p>Full nephrotic syndrome: infections (<b>gram-positive</b>), clots, severe lipids, malnutrition; AKI rare. <b>More hematuria and HTN = poorer prognosis.</b> Biopsy tissue looks almost normal with little immune deposit.</p>",
            q: [Q("Which features worsen the prognosis of minimal change disease?", "More hematuria and hypertension", ["Young age", "Rapid steroid response", "Normal light microscopy"], "Nephritic features suggest a worse course.")]
          }),
          S(91, "Minimal change disease: treatment", {
            why: "<p><b>Prednisone</b> is the drug of choice, continued for weeks after remission; adults need longer. Some become <b>steroid resistant</b>. Most adults <b>relapse</b> and need more courses, but <b>ESRD is rare</b>.</p>",
            q: [
              Q("What is the drug of choice for minimal change disease?", "Prednisone", ["Cyclophosphamide", "Lisinopril alone", "Plasmapheresis"], "MCD is steroid responsive."),
              Q("What is the long-term course of adult minimal change disease?", "Frequent relapses but ESRD is rare", ["ESRD in most", "Never relapses", "Always fatal"], "It relapses but spares the kidney.")
            ]
          }),
          S(92, "FSGS: mechanism", {
            why: "<p>Podocyte injury causes <b>detachment and loss</b>. Podocytes <b>can't divide</b> → <b>bare GBM</b> → <b>permanent damage and scarring</b>.</p>",
            q: [Q("Why is FSGS damage permanent?", "Lost podocytes can't be replaced, leaving bare scarred GBM", ["Mesangial cells proliferate", "Immune complexes persist", "The tubules die first"], "Podocytes don't divide.")]
          }),
          S(93, "FSGS: causes and picture", {
            why: "<p><b>Primary</b>: circulating antibodies. <b>Secondary</b>: <b>DM, HIV, VUR</b>, prior glomerular injury, <b>massive obesity</b>. Common in <b>Black patients</b>. Nephrotic <b>with nephritic features</b>: most have microscopic hematuria, many HTN.</p>",
            q: [
              Q("Which is a secondary cause of FSGS?", "Massive obesity", ["Hodgkin lymphoma", "Celiac disease", "Strep pharyngitis"], "Obesity, DM, HIV and VUR cause secondary FSGS."),
              Q("Which nephritic features are common in FSGS?", "Microscopic hematuria and hypertension", ["RBC casts and low C3", "Hemoptysis", "Palpable purpura"], "FSGS often mixes nephrotic and nephritic features.")
            ]
          }),
          S(94, "Primary FSGS", {
            why: "<p>Biopsy: <b>segmental sclerosis and collapse</b> in some glomeruli. Primary FSGS: <b>rapid decline</b>, more likely full nephrotic syndrome, best treated with <b>high-dose steroids</b> then a long taper (about half remit).</p>",
            q: [Q("How is primary FSGS treated?", "High-dose steroids followed by a long taper", ["Weight loss only", "Antibiotics", "Observation"], "Primary FSGS responds to steroids in about half.")]
          }),
          S(95, "Secondary FSGS", {
            why: "<p>Commonly <b>diabetes</b>. <b>Gradual</b> decline over years; protein may reach nephrotic levels but rarely the full syndrome with dyslipidemia. Treat with <b>supportive care, weight loss, ACE inhibitor or ARB</b>.</p>",
            q: [Q("How is secondary FSGS treated?", "Supportive care, weight loss and an ACE inhibitor or ARB", ["High-dose steroids", "Plasmapheresis", "Cyclophosphamide"], "Treat the cause and lower glomerular pressure.")]
          }),
          S(96, "Membranous nephropathy: who", {
            why: "<p>A common cause of primary nephrotic syndrome in adults over 30; the <b>leading cause in non-diabetic adults</b>; peaks at <b>50-70</b>.</p>",
            q: [Q("What is the leading cause of nephrotic syndrome in non-diabetic adults?", "Membranous nephropathy", ["Minimal change disease", "FSGS", "IgA nephropathy"], "Membranous leads in non-diabetic adults.")]
          }),
          S(97, "Membranous: mechanism", {
            why: "<p><b>Primary</b> (most): autoantibody to the <b>PLA2 receptor</b> on podocytes → immune attack → GBM damage. Immune complexes in capillary walls, <b>thickened GBM</b>, <b>no hypercellularity</b>.</p>",
            q: [
              Q("What do autoantibodies target in primary membranous nephropathy?", "The phospholipase A2 receptor (PLA2R) on podocytes", ["Type IV collagen", "dsDNA", "Neutrophil granules"], "Anti-PLA2R defines primary membranous."),
              Q("What does membranous look like on biopsy?", "Thickened GBM with immune deposits and no hypercellularity", ["Crescents", "Normal light microscopy", "Mesangial IgA"], "The membrane thickens without proliferation.")
            ]
          }),
          S(98, "Membranous: secondary causes", {
            why: "<p><b>Malignancy</b> (lung, GI); <b>infection</b> (HBV, endocarditis, syphilis); <b>autoimmune</b> (SLE, thyroiditis, MCTD); <b>drugs</b> (NSAIDs, captopril, gold, penicillamine).</p>",
            q: [Q("Which drug can cause membranous nephropathy?", "Penicillamine", ["Metformin", "Amlodipine", "Furosemide"], "NSAIDs, captopril, gold and penicillamine are culprits.")]
          }),
          S(99, "Membranous: picture and diagnosis", {
            why: "<p><b>Insidious</b> nephrotic syndrome; AKI rare; most have <b>normal BP and GFR</b>. <b>Serum anti-PLA2R</b> can make the diagnosis <b>without a biopsy</b> in a suggestive case.</p>",
            q: [Q("How can membranous be diagnosed without a biopsy?", "A positive serum anti-PLA2R antibody in a suggestive case", ["A high serum IgA", "A low C3", "A positive ASO titer"], "Anti-PLA2R is diagnostic.")]
          }),
          S(100, "Membranous: cancer, clots, treatment", {
            why: "<p>Over 50: more <b>neoplasms</b> → age-appropriate <b>screening</b>; more <b>renal vein thrombosis</b>. Risk-stratify by 24-hour protein and creatinine clearance: low risk = <b>ACEI/ARB</b>, follow protein, treat BP and lipids; moderate/high = <b>± immunosuppression</b>.</p>",
            q: [
              Q("A 62-year-old has new membranous nephropathy. What should you make sure is done?", "Age-appropriate cancer screening", ["Strep culture", "VCUG", "Bone marrow biopsy in all"], "Older membranous patients have more cancers."),
              Q("How is low-risk membranous nephropathy treated?", "ACE inhibitor or ARB with BP and lipid control", ["Cyclophosphamide", "Plasmapheresis", "Nephrectomy"], "Immunosuppression is for moderate or high risk.")
            ]
          }),
          S(101, "Same presentation, three patterns of injury", {
            pic: "<ul><li>All three can cause nephrotic syndrome: heavy proteinuria, low serum albumin, and edema.</li><li><b>Minimal change disease</b>: foot processes flatten. Often presents in children and responds to steroids.</li><li><b>Membranous nephropathy</b>: deposits beneath podocytes; capillary walls thicken (GBM thickened). Anti-PLA2R antibodies are a clue in adults.</li><li><b>FSGS</b>: podocyte loss exposes the GBM (detached podocyte, exposed GBM). This injury can lead to scarring in part of the glomerular tuft.</li></ul>",
            why: "<p>One picture, three diseases: <b>flatten</b> (MCD), <b>deposit and thicken</b> (membranous), <b>lose and scar</b> (FSGS).</p>",
            q: [
              Q("Which nephrotic disease exposes bare GBM?", "FSGS", ["Minimal change disease", "Membranous nephropathy", "IgA nephropathy"], "Detached podocytes leave the membrane bare."),
              Q("Which nephrotic disease puts deposits beneath the podocytes?", "Membranous nephropathy", ["Minimal change disease", "FSGS", "PSGN"], "Subepithelial deposits thicken the wall.")
            ]
          }),
          S(102, "Pause & Recall 3.1: clinical pattern", {
            html: check("A patient has 7 g/day proteinuria, albumin 1.8 g/dL, marked leg edema, and elevated LDL cholesterol.", "Which pair of mechanisms best explains the findings?", ["Low oncotic pressure/renal Na+ retention; altered lipid synthesis and clearance", "Primary RBC destruction; impaired filtration of hemoglobin", "Excess albumin synthesis; enhanced lipoprotein clearance", "Water loss from all nephrons; no plasma protein changes"], 0),
            why: "<p>Edema from low oncotic pressure and sodium retention; lipids from more hepatic synthesis and less clearance.</p>",
            q: [Q("Lipoprotein clearance in nephrotic syndrome is what?", "Decreased", ["Increased", "Unchanged", "Zero"], "VLDL clearance falls while synthesis rises.")]
          }),
          S(103, "Pause & Recall 3.2: match the clue", {
            html: "<ul><li>A. Child with edema; light microscopy near normal; foot-process effacement on electron microscopy → <b>Minimal change disease</b></li><li>B. Adult with anti-PLA2R antibodies and immune deposits causing capillary wall thickening → <b>Membranous nephropathy</b></li><li>C. Adult with marked obesity, proteinuria and focal/segmental glomerular scars → <b>FSGS</b></li></ul>" + NOTE,
            why: "<p>Normal light microscopy = MCD; anti-PLA2R = membranous; obesity + segmental scars = (secondary) FSGS.</p>",
            q: [
              Q("An adult with marked obesity has proteinuria and segmental glomerular scars. Which disease?", "FSGS", ["Minimal change disease", "Membranous nephropathy", "PSGN"], "Obesity is a secondary FSGS cause."),
              Q("A child's biopsy has near-normal light microscopy and foot-process effacement on EM. Which disease?", "Minimal change disease", ["FSGS", "Membranous nephropathy", "Anti-GBM GN"], "Normal light microscopy names it.")
            ]
          }),
          S(104, "Pause & Recall 3.3: new change", {
            html: check("A patient with membranous nephropathy and severe nephrotic syndrome develops acute flank pain, hematuria, and a rise in creatinine.", "Which complication deserves urgent consideration?", ["Renal vein thrombosis", "Uncomplicated cystitis only", "Benign renal cyst", "Post-streptococcal GN"], 0),
            why: "<p>Membranous + severe nephrotic syndrome is the highest clot risk; flank pain, hematuria and AKI are the renal vein thrombosis triad.</p>",
            q: [Q("Which triad suggests renal vein thrombosis in a nephrotic patient?", "Flank pain, hematuria and AKI", ["Fever, rash and eosinophilia", "Hemoptysis, infiltrates and anemia", "Purpura, arthritis and abdominal pain"], "A clotted renal vein congests the kidney.")]
          })
        ],
        review: [
          Q("A 5-year-old with nephrotic syndrome responds to prednisone in 3 weeks. Most likely biopsy if done?", "Normal light microscopy with foot-process effacement on EM", ["Crescents", "Linear IgG", "Mesangial IgA"], "Steroid-responsive childhood nephrosis is MCD."),
          Q("A 58-year-old with nephrotic syndrome and normal BP is anti-PLA2R positive. What else should you think about?", "Cancer screening and renal vein thrombosis risk", ["Strep infection", "Vesicoureteral reflux", "Kidney stones"], "Membranous in older adults links to neoplasm and clots."),
          Q("Why does primary FSGS have a worse outlook than minimal change disease?", "Podocytes are lost and the glomerulus scars", ["It never causes proteinuria", "It always affects children", "It is an infection"], "Scarring is permanent.")
        ]
      },
      /* ============================================================ 105-114 */
      {
        id: "lo10", label: "LO 1, 8", title: "Tubulointerstitial disease and acute interstitial nephritis",
        objective: "Describe tubulointerstitial disease and the etiologies, exam and lab findings, and management of acute interstitial nephritis, including how NSAID AIN differs.",
        slides: [
          S(105, "Tubulointerstitial diseases", {
            pic: "<ul><li>Diagram of the nephron: renal corpuscle (Bowman's capsule, glomerulus), efferent and afferent arterioles, proximal convoluted tubule, loop of Henle (descending, thin and thick ascending limbs), distal convoluted tubule, collecting tubule and duct, peritubular capillaries; cortex and medulla.</li></ul>",
            why: "<p>Tubulointerstitial disease = disease of the nephron <b>outside the glomerulus</b>: tubules and the interstitium around them.</p>",
            q: [Q("Tubulointerstitial disease is disease of which part of the nephron?", "Everything outside the glomerulus", ["Only the glomerulus", "Only Bowman's capsule", "Only the renal artery"], "That is its definition.")]
          }),
          S(106, "Acute vs chronic tubulointerstitial disease", {
            why: "<p><b>Acute (AIN)</b>: toxins and ischemia; interstitial <b>edema</b>, PMN infiltrate, tubular necrosis. <b>Chronic</b>: acute or progressive insult; <b>interstitial fibrosis and tubular atrophy</b>.</p>",
            q: [Q("Which histology fits acute interstitial nephritis?", "Interstitial edema with inflammatory infiltrate and tubular necrosis", ["Interstitial fibrosis and tubular atrophy", "Crescents in Bowman space", "Foot process effacement"], "Acute disease is edema and inflammation.")]
          }),
          S(107, "AIN etiologies", {
            why: "<p><b>Drugs</b> cause most AIN; then autoimmune/systemic disease, infection, idiopathic.</p>",
            q: [Q("What causes most acute interstitial nephritis?", "Drugs", ["Infection", "Autoimmune disease", "Unknown causes"], "Drug reactions cause most AIN.")]
          }),
          S(108, "AIN: drug classes", {
            why: "<p>Any drug can do it. Top: <b>antibiotics</b> (PCN, cephalosporins, sulfa, quinolones), <b>PPIs</b> (pantoprazole/Protonix, lansoprazole/Prevacid, esomeprazole/Nexium, omeprazole, rabeprazole/Aciphex), <b>NSAIDs</b>; also diuretics, allopurinol, anticonvulsants, H2 blockers, mesalamine.</p>",
            q: [
              Q("Which drug class causes the most drug-induced AIN?", "Antibiotics", ["PPIs", "NSAIDs", "Statins"], "Antibiotics lead, then PPIs and NSAIDs."),
              Q("Esomeprazole (Nexium) can cause which kidney problem?", "Acute interstitial nephritis", ["Minimal change disease", "PSGN", "ADPKD"], "PPIs are a major AIN cause.")
            ]
          }),
          S(109, "AIN: non-drug causes", {
            why: "<p>Immunologic (lupus, sarcoidosis, ANCA vasculitis); infections: bacterial (<b>with obstruction or reflux</b>), viral (CMV, hantavirus, HIV, HBV), fungal (histoplasmosis), parasitic; <b>acute transplant rejection</b>.</p>",
            q: [Q("When does a bacterial infection cause AIN?", "When accompanied by obstruction or reflux", ["Always with any UTI", "Only with strep throat", "Never"], "Bacteria need obstruction or reflux to inflame the interstitium.")]
          }),
          S(110, "Drug-induced AIN: timing", {
            why: "<p>Usually <b>7-14 days</b> after exposure (days if previously sensitized). <b>NSAIDs and PPIs are the exception</b>: weeks to months.</p>",
            q: [
              Q("When does typical drug-induced AIN appear?", "7-14 days after exposure", ["Within an hour", "After years", "Only after stopping the drug"], "A hypersensitivity reaction takes one to two weeks."),
              Q("Which drug classes cause AIN after weeks to months?", "NSAIDs and PPIs", ["Penicillins and cephalosporins", "Sulfa drugs", "Quinolones"], "They are the late exceptions.")
            ]
          }),
          S(111, "Drug-induced AIN: the allergic triad", {
            pic: "<ul><li>Photo: a diffuse red maculopapular drug rash on the legs.</li></ul>",
            why: "<p><b>Fever, rash, eosinophilia</b>: a feature of drug AIN but still uncommon overall. Most classic with <b>methicillin and other beta-lactams</b>; <b>rare with PPIs and NSAIDs</b>.</p>",
            q: [
              Q("What is the allergic triad of drug-induced AIN?", "Fever, rash and eosinophilia", ["Fever, flank pain and hematuria", "Edema, proteinuria and lipids", "Purpura, arthritis and abdominal pain"], "It marks a hypersensitivity reaction."),
              Q("Which antibiotics most often give the classic allergic triad?", "Methicillin and other beta-lactams", ["Quinolones only", "Sulfa only", "Macrolides"], "Beta-lactams give the classic picture.")
            ]
          }),
          S(112, "Other AIN presentations", {
            why: "<p>Infection, autoimmune and idiopathic AIN present with the features of the <b>underlying disease</b>, not the allergic triad.</p>",
            q: [Q("How does sarcoid-related AIN usually present?", "With features of sarcoidosis, not the allergic triad", ["With fever, rash and eosinophilia", "With a strep rash", "With no kidney findings"], "Non-drug AIN looks like its cause.")]
          }),
          S(113, "AIN complication: DRESS", {
            why: "<p><b>DRESS</b> (Drug Rash with Eosinophilia and Systemic Symptoms): same drugs, same timing, but <b>systemic and potentially fatal</b>. Drug-induced AIN or the triad → <b>evaluate for DRESS</b>.</p>",
            q: [Q("Why look for DRESS in drug-induced AIN?", "It shares the drugs and timing and can be fatal", ["It always causes kidney stones", "It is the same as cystitis", "It only occurs in children"], "DRESS is a systemic version of the same reaction.")]
          }),
          S(114, "AIN treatment", {
            why: "<p><b>Stop the offending drug</b> promptly or treat the underlying disease; <b>document the allergy</b>. Usually enough; if no improvement → <b>high-dose steroid</b> trial with a taper over weeks. Supportive care, including <b>dialysis</b> if needed.</p>",
            q: [
              Q("What is the first step in drug-induced AIN?", "Stop the offending drug and document the allergy", ["Start steroids before anything", "Add a second antibiotic", "Order a VCUG"], "Removing the trigger usually suffices."),
              Q("When are steroids tried in AIN?", "When the patient doesn't improve after stopping the drug", ["Always first", "Never", "Only in children"], "Steroids are a second step.")
            ]
          })
        ],
        review: [
          Q("A 58-year-old on a PPI for 8 weeks has new AKI and sterile pyuria but no rash, fever or eosinophilia. What is right?", "AIN remains possible: stop suspect drugs and evaluate the AKI", ["Normal eosinophils exclude AIN", "This is nephrotic syndrome", "Start long-term antibiotics"], "PPI AIN rarely shows the triad."),
          Q("Twelve days into cephalexin, a patient has fever, rash, eosinophilia and rising creatinine. What is the diagnosis and first step?", "Drug-induced AIN: stop cephalexin", ["PSGN: start antibiotics", "Minimal change: start prednisone first", "Stone: start tamsulosin"], "Beta-lactam AIN with the classic triad."),
          Q("How does NSAID-induced AIN differ from beta-lactam AIN?", "Later onset and the allergic triad is rare", ["Earlier onset with high fever", "Always causes rash", "Never causes AKI"], "NSAIDs and PPIs are the exceptions.")
        ]
      },
      /* ============================================================ 115-131 */
      {
        id: "lo11", label: "LO 9", title: "Chronic tubulointerstitial disease",
        objective: "Summarize the most common causes of chronic tubulointerstitial disease (obstructive uropathy, vesicoureteral reflux, analgesics, heavy metals), who gets them, and the diagnosis and management of each.",
        slides: [
          S(115, "Chronic tubulointerstitial disease: four causes", {
            pic: "<ul><li>Diagram: a renal tubule and Bowman's capsule.</li></ul>",
            why: "<p>Four main causes, three common in the US: <b>obstructive uropathy</b>, <b>vesicoureteral reflux</b>, <b>analgesics</b> (heavy metals are the rare fourth).</p>",
            q: [Q("Which cause of chronic tubulointerstitial disease is infrequent in the US today?", "Heavy metals", ["Obstructive uropathy", "Vesicoureteral reflux", "Analgesics"], "Heavy metal exposure is now uncommon.")]
          }),
          S(116, "Obstructive uropathy: causes", {
            why: "<p>Prolonged obstruction: <b>prostate disease</b>, <b>ureteral stones</b>, cervical/colon/bladder cancer, retroperitoneal tumors or <b>fibrosis</b>. Urine output <b>alternates polyuria and oliguria</b>; HTN and CKD.</p>",
            q: [Q("Which urine output pattern suggests partial obstruction?", "Alternating polyuria and oliguria", ["Constant anuria", "Constant normal output", "Only nocturia"], "Intermittent blockage swings output.")]
          }),
          S(117, "Obstructive uropathy: relief", {
            pic: "<ul><li>Diagram: a ureteral stent running from the renal pelvis down the ureter into the bladder.</li></ul>",
            why: "<p><b>BPH or stones</b> → <b>Foley</b> to drain, then treat the cause. <b>Pelvic tumor</b> → urologist places a <b>ureteral stent</b> by cystoscopy to hold the ureter open while the tumor is treated.</p>",
            q: [
              Q("How is obstruction from BPH first relieved?", "Foley catheter", ["Ureteral stent", "Nephrectomy", "Lithotripsy"], "A Foley drains the bladder past the prostate."),
              Q("How is a ureter compressed by a pelvic tumor kept open?", "Ureteral stent placed during cystoscopy", ["Foley catheter", "Diuretics", "Antibiotics"], "The stent splints the ureter.")
            ]
          }),
          S(118, "Retroperitoneal fibrosis: causes", {
            why: "<p>Ureters and retroperitoneal organs <b>encased in fibrous tissue</b>. Mostly <b>idiopathic</b>; secondary to <b>ergot derivatives, bromocriptine, beta blockers</b>, biologics, cancers (carcinoid, lymphoma, sarcoma, colorectal, breast, prostate, bladder).</p>",
            q: [Q("Which drugs are linked to retroperitoneal fibrosis?", "Ergot derivatives, bromocriptine and beta blockers", ["ACE inhibitors and statins", "PPIs and NSAIDs", "Penicillins"], "These are the listed drug causes.")]
          }),
          S(119, "Retroperitoneal fibrosis: diagnosis and treatment", {
            why: "<p>Diagnose with <b>contrast CT and CT-guided biopsy</b>. Primary: <b>steroids</b>, tamoxifen, immunosuppressants (MTX, 6-MP). Secondary: treat the underlying disease + steroids.</p>",
            q: [
              Q("How is retroperitoneal fibrosis diagnosed?", "Contrast CT and CT-guided biopsy", ["VCUG", "Urine culture", "KUB"], "Imaging plus tissue confirm it."),
              Q("What is the mainstay for primary retroperitoneal fibrosis?", "Steroids", ["Antibiotics", "Plasmapheresis", "Lithotripsy"], "Steroids shrink the fibrous tissue.")
            ]
          }),
          S(120, "CT: retroperitoneal fibrosis", {
            pic: "<ul><li>CT (UpToDate) of a patient with biopsy-proven retroperitoneal fibrosis: the right kidney is hydronephrotic and the left kidney is small; circumferential encasement of the aorta and vena cava by tissue (arrowheads) with attenuation similar to the psoas muscle.</li></ul>",
            why: "<p>Fibrous tissue wraps the aorta and IVC and traps the ureters → hydronephrosis on one side, a shrunken kidney on the other.</p>",
            q: [Q("What CT finding is typical of retroperitoneal fibrosis?", "Tissue encasing the aorta and IVC with hydronephrosis", ["Multiple renal cysts", "A staghorn stone", "A renal mass with calcification"], "The fibrosis wraps the great vessels and ureters.")]
          }),
          S(121, "Vesicoureteral reflux", {
            why: "<p>Urine flows <b>retrograde</b> from bladder to kidneys on voiding (incompetent UVJ). A <b>childhood</b> disorder; most damage <b>before age 5</b>. Urine/bacteria → inflammation → <b>interstitial fibrosis</b> → can reach ESRD.</p>",
            q: [
              Q("What happens in vesicoureteral reflux?", "Urine flows backward from bladder to kidney during voiding", ["Urine can't leave the bladder", "Urine bypasses the ureter", "The kidney makes no urine"], "The ureterovesical valve is incompetent."),
              Q("Before what age does most VUR damage occur?", "5 years", ["15 years", "25 years", "50 years"], "Early childhood is the danger window.")
            ]
          }),
          S(122, "Reflux anatomy and grades", {
            pic: "<ul><li>Left (UpToDate): normal vs refluxing ureterovesical junctions: a short intramural tunnel refluxes, a long one is normal.</li><li>Right: international classification of vesicoureteral reflux, grades I-V, from reflux into the ureter only (I) to a grossly dilated, tortuous ureter and calyces (V).</li></ul>",
            why: "<p>A <b>short tunnel</b> through the bladder wall can't close during voiding. Grades I-V rise with dilation; <b>higher grade = less likely to resolve</b>.</p>",
            q: [Q("Why does a short intramural ureter cause reflux?", "It can't be compressed closed when the bladder contracts", ["It is too narrow for urine", "It is blocked by stones", "It lacks a blood supply"], "A long tunnel acts as a flap valve.")]
          }),
          S(123, "VUR: who and when to suspect", {
            why: "<p>More in <b>white children</b> and <b>redheads</b>; boys as neonates, then <b>girls</b> after age 1. Suspect with <b>febrile UTIs</b>, <b>repeat UTIs</b>, or a <b>young adult with HTN, CKD and a history of UTIs</b>.</p>",
            q: [Q("Which young adult should make you think of old reflux?", "One with hypertension, CKD and childhood UTIs", ["One with acne", "One with a sprained ankle", "One with asthma"], "Reflux scars show up later as HTN and CKD.")]
          }),
          S(124, "VUR: VCUG and prevention", {
            why: "<p><b>VCUG</b> is the study of choice in selected patients: contrast fills the bladder, fluoroscopy watches for reflux during voiding. Therapy: keep <b>infection-free</b> (family education; high risk → <b>prophylactic TMP-SMX, amoxicillin or nitrofurantoin</b>).</p>",
            q: [
              Q("What is the study of choice for suspected VUR?", "Voiding cystourethrogram", ["Renal biopsy", "Noncontrast CT", "Serum creatinine"], "VCUG shows reflux during voiding."),
              Q("What is the first goal of VUR therapy?", "Keep the child infection-free", ["Immediate surgery", "High-protein diet", "Daily diuretics"], "UTIs drive permanent scarring.")
            ]
          }),
          S(125, "VUR: conservative vs surgery", {
            why: "<p>Children often <b>outgrow</b> VUR: the younger and the milder, the more conservative. <b>Adolescents</b> rarely resolve → consider <b>surgery</b>.</p>",
            q: [Q("Which VUR patient is most likely to need surgery?", "An adolescent with persistent reflux", ["An infant with mild reflux", "A toddler with grade I reflux", "A newborn on prophylaxis"], "Adolescents seldom outgrow it.")]
          }),
          S(126, "Analgesic nephropathy: who", {
            why: "<p>Large analgesic amounts for years, especially <b>combination pills</b> with habit-forming parts (acetaminophen with narcotics or caffeine; ASA, NSAIDs). More in <b>women</b>. Hematuria, mild protein, polyuria, <b>anemia</b>, <b>sterile pyuria</b>.</p>",
            q: [Q("Which pills are most linked to analgesic nephropathy?", "Combination analgesics with caffeine or narcotics", ["Single-dose ibuprofen", "Topical diclofenac", "Acetaminophen once a month"], "Long-term combination products are the classic cause.")]
          }),
          S(127, "Analgesic nephropathy: papillary necrosis", {
            pic: "<ul><li>Photo: a bisected kidney with necrotic papillae (arrows).</li></ul>",
            why: "<p>The kidney concentrates the drugs at the <b>papillary tip</b> → tubulointerstitial inflammation and <b>papillary necrosis</b> with <b>sloughing</b>. Less common now that combination pills are limited.</p>",
            q: [Q("Why does the papillary tip die in analgesic nephropathy?", "Drugs are concentrated there far above serum levels", ["It has no blood supply at all", "Bacteria collect there", "Stones form there first"], "High local drug levels injure the tip.")]
          }),
          S(128, "Heavy metals", {
            why: "<p><b>Lead, cadmium, mercury, bismuth</b> (rare in the US): accumulate → fibrosis and scarring. <b>HTN with hyperuricemia</b> and possibly <b>gout</b>; hypercalciuria and stones.</p>",
            q: [Q("Which findings suggest heavy-metal kidney disease?", "Hypertension with hyperuricemia and gout", ["Nephrotic syndrome with clots", "Palpable purpura", "Hemoptysis"], "Lead nephropathy raises uric acid.")]
          }),
          S(129, "Other causes of chronic TI disease", {
            why: "<p>Drugs (<b>lithium, cyclosporine, tacrolimus</b>); immunologic (SLE, Sjögren, sarcoid, vasculitis); neoplasia (myeloma, leukemia, amyloid); atheroembolic disease; metabolic (<b>hypercalcemia, K+ depletion</b>, hyperoxaluria); genetic (Alport, medullary cystic disease); Balkan and aristolochic acid nephropathy.</p>",
            q: [Q("Which psychiatric drug causes chronic tubulointerstitial disease?", "Lithium", ["Sertraline", "Bupropion", "Buspirone"], "Lithium injures the tubules over time.")]
          }),
          S(130, "Chronic TI disease: general manifestations", {
            why: "<p><b>Polyuria</b> (can't concentrate) → dehydration, <b>Na wasting</b>. <b>Hyperkalemia</b> (distal tubules <b>aldosterone resistant</b>). <b>Hyperchloremic RTA</b>: less ammonia, can't acidify distally, proximal HCO3 wasting.</p>",
            q: [
              Q("Why is potassium high in chronic tubulointerstitial disease?", "The distal tubules resist aldosterone", ["Potassium intake is high", "Red cells break down", "Insulin is low"], "No aldosterone effect means less K secretion."),
              Q("Which acid-base disorder is typical?", "Hyperchloremic (normal gap) renal tubular acidosis", ["High anion gap ketoacidosis", "Metabolic alkalosis", "Respiratory alkalosis"], "Damaged tubules can't excrete acid.")
            ]
          }),
          S(131, "Chronic TI disease: UA, treatment, prognosis", {
            why: "<p>UA nonspecific: protein <b>&lt;2 g/day</b> (proximal tubule can't reabsorb filtered protein), <b>broad waxy casts</b>. Treat the cause. Biopsy fibrosis predicts recovery; <b>significant fibrosis → ESRD</b>.</p>",
            q: [
              Q("Why is there mild proteinuria in chronic tubulointerstitial disease?", "The proximal tubule can't reabsorb normally filtered protein", ["The glomerulus leaks heavily", "Bacteria release protein", "The bladder wall sheds protein"], "Tubular, not glomerular, proteinuria."),
              Q("What does significant fibrosis on biopsy predict?", "Progression to ESRD", ["Full recovery", "No change ever", "Conversion to nephrotic syndrome"], "Fibrosis doesn't reverse.")
            ]
          })
        ],
        review: [
          Q("A 2-year-old girl has a second febrile UTI. Which chronic tubulointerstitial cause should you evaluate?", "Vesicoureteral reflux", ["Analgesic nephropathy", "Heavy metals", "Retroperitoneal fibrosis"], "Recurrent febrile UTIs in a young child suggest reflux."),
          Q("A painter with gout and hypertension has CKD. Which exposure should you ask about?", "Lead", ["Sunlight", "Dairy", "Caffeine"], "Lead causes hyperuricemia and tubular fibrosis."),
          Q("A patient with chronic tubulointerstitial disease is polyuric and dehydrated. Why?", "Damaged tubules can't concentrate urine and waste sodium", ["Too much ADH", "Heart failure", "High protein intake"], "Concentrating ability lives in the tubules.")
        ]
      },
      /* ============================================================ 132-143 */
      {
        id: "lo12", label: "LO 1, 10", title: "Cystic kidney disease and ADPKD",
        objective: "Describe simple renal cysts and the epidemiology, pathophysiology, symptoms, signs, screening, complications and treatment of PCKD, with its associated diseases.",
        slides: [
          S(132, "Cystic kidney disease", {
            pic: "<ul><li>Ultrasound: a single round anechoic renal cyst.</li></ul>",
            why: "<p>Cysts are epithelium-lined cavities with fluid or semi-solid material. Simple cysts are common after 50 and rarely matter; <b>generalized</b> cystic disease throughout cortex and medulla of both kidneys can reach <b>ESRD</b>.</p>",
            q: [Q("Which cystic pattern can progress to ESRD?", "Generalized cysts throughout both kidneys", ["A single simple cyst", "A cyst found at age 60 with no symptoms", "A thin-walled cyst in one kidney"], "Diffuse cysts replace functioning tissue.")]
          }),
          S(133, "Simple or solitary cysts", {
            why: "<p>Most common renal mass. Main concern: tell it from <b>abscess, cancer or PCKD</b>. Dialysis patients develop cysts that can harbor <b>adenocarcinoma</b>. Evaluate with US, CT (arteriography in HD patients). <b>Benign-looking → periodic re-imaging</b>; <b>suspicious → surgical exploration</b>. Benign = round, thin smooth wall, anechoic, no septa or solid parts (standard teaching).</p>",
            q: [
              Q("How is a benign-appearing renal cyst managed?", "Periodic re-evaluation", ["Immediate removal", "Biopsy of every cyst", "Antibiotics"], "Benign cysts are followed."),
              Q("Why are dialysis patients' renal cysts watched closely?", "They can harbor adenocarcinoma", ["They always rupture", "They cause stones", "They cause gout"], "Acquired cystic disease can turn malignant.")
            ]
          }),
          S(134, "ADPKD: overview", {
            why: "<p>One of the most common inherited disorders: <b>autosomal dominant</b>, many cysts grow; about half reach <b>ESRD by 60</b>; a notable share of dialysis patients. <b>Abdominal or flank pain</b>, <b>hematuria</b>, most have <b>HTN</b>.</p>",
            q: [Q("What is the inheritance of ADPKD?", "Autosomal dominant", ["Autosomal recessive", "X-linked", "Mitochondrial"], "The name gives it away.")]
          }),
          S(135, "ADPKD: exam and diagnosis", {
            why: "<p><b>Large palpable kidneys</b>, back pain from capsular stretch. <b>Liver, spleen, pancreas cysts</b>. <b>Ultrasound is the diagnostic study of choice</b> (CT also works).</p>",
            q: [
              Q("What is the diagnostic study of choice for ADPKD?", "Ultrasound", ["Renal biopsy", "VCUG", "KUB"], "Ultrasound shows the cysts without radiation."),
              Q("Where else do ADPKD patients get cysts?", "Liver, spleen and pancreas", ["Lungs", "Brain parenchyma", "Bones"], "Extrarenal cysts are common.")
            ]
          }),
          S(136, "PCKD kidney and ultrasound", {
            pic: "<ul><li>Photo: a polycystic kidney the size of a football next to an actual football.</li><li>Ultrasound of the left kidney (long axis) full of cysts.</li></ul>",
            why: "<p>Kidneys can grow as big as a football, packed with cysts: the reason for palpable masses and pain.</p>",
            q: [Q("Why do ADPKD patients have back or flank pain?", "Enlarging kidneys stretch the renal capsule", ["Stones always form", "Bladder spasm", "Vertebral fractures"], "Capsular stretch hurts.")]
          }),
          S(137, "ADPKD complications: pain and hematuria", {
            why: "<p><b>Pain</b>: infection, bleeding into a cyst, stones. <b>Hematuria</b>: fragile stretched vessels rupture; gross hematuria from cyst rupture into the pelvis, stone or UTI. <b>Recurrent hematuria → suspect cancer.</b></p>",
            q: [Q("Recurrent hematuria in ADPKD should raise concern for what?", "Cancer", ["Normal cyst growth", "Dehydration", "A simple UTI only"], "Repeated bleeding needs a cancer workup.")]
          }),
          S(138, "ADPKD complications: infection and HTN", {
            why: "<p><b>Cyst infection</b> (flank pain, fever, leukocytosis) → <b>parenteral antibiotics that penetrate cysts</b>: <b>fluoroquinolones or TMP-SMX</b>, two weeks. <b>HTN</b>: cyst ischemia activates RAAS → treat <b>aggressively</b> to slow ESRD; <b>avoid diuretics</b>.</p>",
            q: [
              Q("Which antibiotics treat an infected kidney cyst?", "Fluoroquinolones or TMP-SMX", ["Nitrofurantoin", "Fosfomycin", "Oral penicillin V"], "They penetrate cyst walls."),
              Q("Why does ADPKD cause hypertension?", "Cyst-induced ischemia activates the renin-angiotensin system", ["Too much cortisol", "Excess thyroid hormone", "Pain only"], "Ischemic tissue releases renin.")
            ]
          }),
          S(139, "ADPKD complications: stones, aneurysms, other", {
            why: "<p><b>Stones</b>: prevent with good <b>hydration</b>. <b>Cerebral aneurysms</b> (Circle of Willis): screen only with a <b>family history</b> or symptoms (headache, nerve palsy). Others: <b>MVP</b>, aortic aneurysms, aortic valve disease.</p>",
            q: [
              Q("When is cerebral aneurysm screening recommended in ADPKD?", "With a family history or neurologic symptoms", ["For every patient yearly", "Never", "Only after dialysis starts"], "Routine screening isn't recommended."),
              Q("Which heart valve problem is associated with ADPKD?", "Mitral valve prolapse", ["Tricuspid atresia", "Pulmonic stenosis", "Ebstein anomaly"], "MVP and aortic valve disease are listed.")
            ]
          }),
          S(140, "ADPKD prognosis", {
            why: "<p>Variable: some get rapid ESRD, others are never diagnosed. Poor prognosis: <b>large kidneys</b>, many <b>infections or bleeds</b>, <b>hypertension</b>, <b>male sex</b>, <b>African American</b> ethnicity.</p>",
            q: [Q("Which ADPKD patient has the worst prognosis?", "A hypertensive man with large kidneys and repeated cyst bleeds", ["A normotensive woman with small kidneys", "A patient diagnosed incidentally at 70", "A patient with no infections"], "Size, HTN, bleeds and male sex predict decline.")]
          }),
          S(141, "Pause & Recall 4.1: medication review", {
            html: check("A 58-year-old taking a PPI for 8 weeks has new AKI and sterile pyuria but no rash, fever, or eosinophilia.", "Which response is most appropriate?", ["AIN remains possible; review/stop suspect drugs and evaluate AKI", "Normal eosinophils exclude AIN", "The findings establish nephrotic syndrome", "All patients require empiric prolonged antibiotics"], 0),
            why: "<p>PPI and NSAID AIN start late and rarely show the triad, so its absence doesn't rule AIN out.</p>",
            q: [Q("Does the absence of eosinophilia rule out PPI-induced AIN?", "No", ["Yes, always", "Only in women", "Only after 2 weeks"], "The triad is rare with PPIs.")]
          }),
          S(142, "Pause & Recall 4.2: pediatric follow-up", {
            html: check("A 3-year-old has had two culture-confirmed febrile UTIs. Renal ultrasound shows mild hydroureter. The most recent infection has resolved.", "Which follow-up approach best evaluates a possible underlying cause?", ["Kidney biopsy for immune deposits", "Routine annual CT in every child with a UTI", "Consider selective VCUG to evaluate vesicoureteral reflux", "Lifelong prophylactic antibiotics without risk assessment"], 2),
            why: "<p>Recurrent febrile UTIs plus hydroureter suggest reflux; VCUG is the study of choice in selected children.</p>",
            q: [Q("A toddler with two febrile UTIs has hydroureter on ultrasound. Which test looks for the cause?", "VCUG", ["Kidney biopsy", "Annual CT", "Serum IgA"], "VCUG shows reflux.")]
          }),
          S(143, "Pause & Recall 4.3: beyond renal follow-up", {
            html: check("A 42-year-old with ADPKD feels well and has no neurologic symptoms. The patient's mother experienced an intracranial hemorrhage in her 40s; its cause is unclear.", "Which extra-renal risk should now be considered?", ["Intracranial aneurysm; clarify family history and discuss MRA screening", "Routine annual noncontrast head CT for every patient with ADPKD", "No additional discussion until neurologic symptoms appear", "Renal artery stenosis; order routine renal angiography"], 0),
            why: "<p>A family history of intracranial bleeding is the reason to screen for Circle of Willis aneurysms.</p>",
            q: [Q("Which imaging is used to screen an ADPKD patient with a family history of brain bleeds?", "MRA of the head", ["Annual noncontrast head CT for all", "Renal angiography", "VCUG"], "MRA looks for intracranial aneurysms.")]
          })
        ],
        review: [
          Q("A 35-year-old has HTN, hematuria, bilateral flank masses and a mother on dialysis. Next step?", "Renal ultrasound", ["VCUG", "Renal biopsy", "Cystoscopy"], "Ultrasound diagnoses ADPKD."),
          Q("An ADPKD patient's BP is 150/96. What does the deck advise?", "Treat aggressively and avoid diuretics", ["Use a thiazide first", "Leave it untreated", "Treat only if headaches"], "Tight BP control slows progression."),
          Q("An ADPKD patient has fever, flank pain and leukocytosis. Which antibiotic plan?", "Parenteral fluoroquinolone or TMP-SMX for two weeks", ["Three days of nitrofurantoin", "Single-dose fosfomycin", "No antibiotics"], "Cyst-penetrating drugs for two weeks.")
        ]
      }
    ]
  });
})();
