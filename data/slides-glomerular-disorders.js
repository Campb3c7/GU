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
            q: [Q("Which three layers make up the glomerular filtration barrier?", "Fenestrated endothelium, GBM and podocyte foot processes", ["Mesangium, tubule and capsule", "Afferent arteriole, efferent arteriole and tubule", "Collecting duct, loop and capsule"], "Filtrate leaves the capillary through the fenestrated endothelium, then crosses the glomerular basement membrane, then passes through the slits between podocyte foot processes. Each layer blocks something: cells, then large and negatively charged proteins like albumin.")]
          }),
          S(3, "Kidney, glomerulus and filtration barrier", {
            pic: "<ul><li>Panels: A. kidney, B. glomerulus, C. glomerular capillary, D. filtration barrier (endothelium, basement membrane, podocyte foot processes and slit diaphragm).</li></ul>",
            why: "<p>Zooming in from the kidney to the slit diaphragm: minimal change disease flattens the <b>foot processes</b>, membranous thickens the <b>GBM</b>, anti-GBM attacks the <b>GBM collagen</b>.</p>",
            q: [Q("Which part of the barrier do podocytes form?", "The foot processes and slit diaphragms on the outer side of the GBM", ["The fenestrated inner lining", "The mesangial core", "The tubular epithelium"], "Podocytes sit on the outside of the GBM and wrap the capillary with interlocking foot processes. The slit diaphragms between them are the final filter that keeps albumin out, which is why podocyte injury causes heavy proteinuria.")]
          }),
          S(4, "Protein in the urine: micro- and macroalbuminuria", {
            pic: "<ul><li>Photo: a jar of foamy urine with a dipstick.</li></ul>",
            why: "<p>Foamy urine is the bedside clue to heavy protein. <b>30-300 mg/day</b> = microalbuminuria (A2), early disease, especially <b>diabetes</b>; <b>&gt;300 mg/day</b> = macroalbuminuria (A3).</p>",
            q: [
              Q("What daily protein excretion defines microalbuminuria?", "30-300 mg", ["Under 30 mg", "300 mg-1 g", "More than 3 g"], "Microalbuminuria is 30-300 mg of protein a day (A2). It is too small to show on a standard dipstick, which is why a specific albumin test is used to catch early kidney damage."),
              Q("Microalbuminuria is an early renal disease sign particularly in which group?", "Diabetic patients", ["Athletes", "Children after strep", "Smokers"], "In diabetes, high glucose damages the glomerular barrier gradually, and small amounts of albumin leak long before GFR falls. Microalbuminuria is the earliest sign of diabetic nephropathy, so diabetics are screened for it."),
              Q("Urine protein over 300 mg/day is called what?", "Macroalbuminuria", ["Microalbuminuria", "Nephrotic range", "Normal"], "Over 300 mg/day is macroalbuminuria (A3), meaning the barrier is clearly damaged. It is the hallmark of established kidney disease and predicts faster progression.")
            ]
          }),
          S(5, "Protein in the urine: nephritic and nephrotic range", {
            why: "<p>Nephritic range <b>1-3 g/day</b>; nephrotic range <b>&gt;3 g/day</b>. Microalbuminuria or worse → <b>RAAS blocker + SGLT2 inhibitor</b>, both lowering glomerular pressure.</p>",
            q: [
              Q("What is nephritic range proteinuria?", "1-3 g/day", ["30-300 mg/day", "Over 3 g/day", "Over 300 mg/day only"], "Nephritic range proteinuria is 1-3 g/day. Inflamed glomeruli leak some protein, but much less than the massive leak of nephrotic syndrome."),
              Q("What is nephrotic range proteinuria?", "Over 3 g/day", ["1-3 g/day", "30-300 mg/day", "Under 1 g/day"], "Nephrotic range proteinuria is over 3 g/day. That much loss means the barrier, usually the podocytes, is badly damaged, and it drives low albumin and edema."),
              Q("A patient has microalbuminuria. Which two drug classes are usually started?", "A RAAS blocker and an SGLT2 inhibitor", ["A beta blocker and a statin", "A loop diuretic and potassium", "Steroids and cyclophosphamide"], "Albumin leaking through glomeruli injures the kidney further. RAAS blockers and SGLT2 inhibitors both lower pressure inside the glomerulus, reducing protein leak and slowing progression.")
            ]
          }),
          S(6, "Urine casts", {
            why: "<p>(A) <b>hyaline</b> (nonspecific), (B) <b>erythrocyte/RBC</b> (glomerulonephritis), (C) <b>leukocyte/WBC</b> (interstitial inflammation), (D) <b>granular</b> (tubular injury). A cast is molded in a tubule, so whatever is in it came from the kidney.</p>",
            q: [
              Q("Which cast points to glomerulonephritis?", "Erythrocyte (RBC) cast", ["Hyaline cast", "Granular cast", "Waxy cast"], "Red cells that are molded into a cast had to enter the tubule, and the only way in is through a damaged glomerulus. So RBC casts point to glomerulonephritis; hyaline casts are nonspecific."),
              Q("Why does a cast localize disease to the kidney?", "Casts form inside renal tubules", ["Casts form in the bladder", "Casts form in the urethra", "Casts form in the blood"], "Casts are proteins and cells molded in the shape of renal tubules. Finding one proves the material came from inside the kidney, not the bladder or urethra.")
            ]
          }),
          S(7, "Nephritic syndrome", {
            why: "<p><b>Abrupt</b> hematuria (cola, coffee, smoke-colored), nephritic-range protein, <b>hypertension</b>, often <b>RBC casts</b>, low GFR with oliguria/AKI, edema. Think <b>inflammation</b> damaging the barrier.</p>",
            q: [
              Q("Which onset is typical of nephritic syndrome?", "Abrupt", ["Insidious over years", "Only at birth", "Only after age 70"], "Nephritic syndrome comes from sudden glomerular inflammation, often after an infection or immune trigger. So it starts abruptly, over days."),
              Q("Which urine color fits nephritic syndrome?", "Cola or smoke-colored", ["Foamy and clear", "Milky", "Bright yellow"], "Blood leaking through glomeruli passes through acidic urine for a while, which darkens the hemoglobin. That gives cola, coffee or smoke-colored urine rather than bright red."),
              Q("Which finding is part of nephritic, not nephrotic, syndrome?", "Hypertension with oliguria and AKI", ["Hyperlipidemia", "Oval fat bodies", "Protein over 3 g/day with no cells"], "Inflamed glomeruli filter less, so salt and water are retained, causing hypertension, oliguria and AKI. Hyperlipidemia and oval fat bodies belong to nephrotic syndrome.")
            ]
          }),
          S(8, "Nephrotic syndrome", {
            why: "<p><b>Hypoalbuminemia, heavy proteinuria (&gt;3 g), edema, hyperlipidemia</b>. Primary or secondary. Usually <b>no significant AKI</b>: it's a leak, not inflammation.</p>",
            q: [
              Q("Which four features define nephrotic syndrome?", "Low albumin, protein over 3 g/day, edema, hyperlipidemia", ["Hematuria, HTN, RBC casts, AKI", "Fever, rash, eosinophilia, AKI", "Polyuria, hyperkalemia, RTA, waxy casts"], "Heavy protein leak (over 3 g/day) lowers serum albumin, which lowers oncotic pressure and causes edema. The liver responds by making more lipoproteins, causing hyperlipidemia."),
              Q("Is AKI usual in nephrotic syndrome?", "No, usually not", ["Yes, always", "Only with low lipids", "Only in children"], "Nephrotic syndrome damages the filter's protein barrier, but GFR is usually preserved. Significant AKI is uncommon, unlike nephritic syndrome.")
            ]
          })
        ],
        review: [
          Q("A diabetic has 450 mg/day of urine protein. How is it classified?", "Macroalbuminuria", ["Microalbuminuria", "Nephrotic range", "Normal"], "Over 300 mg/day of protein is macroalbuminuria (A3). In a diabetic, it means established diabetic kidney disease."),
          Q("Which pair best separates nephritic from nephrotic syndrome?", "RBC casts and hypertension vs heavy protein with low albumin and high lipids", ["Fever vs no fever", "Male vs female", "Child vs adult"], "Nephritic syndrome is inflammation: active sediment with RBC casts, hypertension and AKI. Nephrotic syndrome is a protein leak: over 3 g/day, low albumin, edema and high lipids with a bland sediment."),
          Q("A teen has 6 g/day protein, albumin 1.9, edema and cholesterol 350 with a bland sediment. Which syndrome?", "Nephrotic syndrome", ["Nephritic syndrome", "Microalbuminuria", "Tubulointerstitial disease"], "Six grams of protein a day, low albumin, edema and high cholesterol are all four nephrotic features. A bland sediment with no cells or casts shows there is no inflammation, so it is nephrotic, not nephritic.")
        ]
      },
      /* ============================================================ 9-24 */
      {
        id: "lo2", label: "LO 1, 3-4", title: "Glomerulonephropathy and acute GN",
        objective: "Describe glomerular disease from a pathophysiologic basis, the clinical picture and workup of acute glomerulonephritis, biopsy deposit patterns, general treatment and the common etiologies.",
        slides: [
          S(9, "Glomerulonephropathies", {
            why: "<p>Immune-mediated injury of the <b>GBM, mesangium and capillary endothelium</b>, marked by protein in the urine (though protein has other causes too).</p>",
            q: [Q("Which structures are damaged in glomerulonephropathies?", "GBM, mesangium and capillary endothelium", ["Tubules and interstitium only", "Ureter and bladder", "Renal capsule and fat"], "Immune injury in glomerulonephropathies targets the glomerular tissues: the GBM, the mesangium and the capillary endothelium. The tubules and interstitium are a different disease group.")]
          }),
          S(10, "Focal, diffuse, segmental, global", {
            why: "<p><b>Focal/diffuse</b> = how many glomeruli (&lt;50% vs all). <b>Segmental/global</b> = how much of one tuft (part vs whole). FSGS = some glomeruli, part of the tuft.</p>",
            q: [
              Q("\"Diffuse\" glomerular disease means what?", "All glomeruli are involved", ["Fewer than half are involved", "Part of one tuft", "Only the mesangium"], "Diffuse means every glomerulus in the kidney is involved. Focal means fewer than half are affected."),
              Q("\"Global\" involvement means what?", "The entire tuft of a glomerulus is affected", ["All glomeruli in both kidneys", "Fewer than half of glomeruli", "Part of the tuft"], "Global means the whole tuft of a single glomerulus is affected. Segmental means only part of the tuft.")
            ]
          }),
          S(11, "Proliferative, sclerosing, necrotizing", {
            why: "<p>Proliferative = more cells; sclerosing = scar; necrotizing = cell death. The damaged GBM leaks protein and even red cells; persistent injury leaves <b>permanent scar and fibrosis</b>.</p>",
            q: [
              Q("A \"proliferative\" glomerular lesion has what?", "Increased glomerular cell number", ["Scarring", "Cell death", "No change"], "Proliferative means there are more cells in the glomerulus, from inflammation or growth. Sclerosing means scarring and necrotizing means cell death."),
              Q("Why do red cells reach the urine in glomerular disease?", "The damaged GBM becomes leaky", ["Bladder bleeding", "Tubules secrete them", "Clotting factors are low"], "When the GBM is damaged by inflammation, it becomes leaky. Red cells and protein can then pass into the urine.")
            ]
          }),
          S(12, "Rapidly progressive vs indolent", {
            why: "<p><b>RPGN</b>: rapid AKI with &gt;50% loss of nephron function over <b>weeks</b>, possibly permanent. Prolonged inflammation → <b>chronic GN</b> → ESRD.</p>",
            q: [Q("What defines rapidly progressive GN?", "Rapid AKI with more than half of nephron function lost over weeks", ["Slow decline over decades", "Proteinuria without any AKI", "A single episode of hematuria"], "RPGN destroys more than half of nephron function over weeks, often with crescents on biopsy. Without fast treatment it can progress to kidney failure.")]
          }),
          S(13, "Glomerulonephropathy vs glomerulonephritis", {
            why: "<p>GN is the <b>inflammatory</b> subset of glomerulonephropathy. Diabetic nephropathy or minimal change disease are glomerulonephropathies without the inflammation.</p>",
            q: [Q("Which statement about the two terms is right?", "All glomerulonephritis is glomerulonephropathy, but not vice versa", ["They are opposites", "All glomerulonephropathy is glomerulonephritis", "Glomerulonephritis is a tubular disease"], "Glomerulonephropathy is any glomerular disease. Glomerulonephritis is the inflammatory subset, so all GN is glomerulonephropathy, but some glomerular diseases are not inflammatory.")]
          }),
          S(14, "Glomerulonephritis: immune complexes", {
            pic: "<ul><li>Diagram: normal GBM vs GBM affected by glomerulonephritis: subepithelial immune complexes (\"humps\"), PMN leukocyte, proliferation of the mesangial cells, thickening of the GBM, narrowing of the glomerular capillaries, fusion of foot processes.</li></ul>",
            why: "<p>Immune complexes + complement deposit → <b>neutrophils</b> invade → mesangial cells proliferate, GBM thickens, capillaries narrow → less filtration and a leaky barrier.</p>",
            q: [
              Q("What deposits in the glomerulus to start glomerulonephritis?", "Immune complexes and complement", ["Calcium crystals", "Amyloid fibers", "Uric acid"], "In GN, immune complexes and complement deposit in the glomerulus. They activate inflammation that damages the filter."),
              Q("Why does GFR fall in glomerulonephritis?", "Mesangial proliferation and GBM thickening narrow the capillaries", ["The tubules dilate", "Bladder outlet obstruction", "Low protein intake"], "Inflammation makes mesangial cells multiply and thickens the GBM, narrowing the capillary lumens. Less blood flows through, so GFR falls.")
            ]
          }),
          S(15, "Glomerulonephritis course", {
            why: "<p>Most GN is <b>progressive</b>; without timely therapy, acute GN becomes <b>chronic GN</b> (glomerular damage plus tubulointerstitial fibrosis). Historic name: <b>Bright's disease</b>.</p>",
            q: [Q("What happens to untreated acute GN?", "It progresses to chronic GN with fibrosis", ["It always resolves", "It becomes a kidney stone", "It becomes polycystic disease"], "Without treatment, ongoing inflammation scars the glomeruli. Acute GN then becomes chronic GN with fibrosis and permanent loss of function.")]
          }),
          S(16, "In GN there is…", {
            pic: "<ul><li>Diagram of the glomerulus (afferent and efferent arterioles, mesangial cells and matrix, podocytes, Bowman's capsule and space, endothelial cells, GBM) and a cross-section: capillary lumen, endothelium, GBM, podocytes bridged by slit diaphragm, urinary space.</li></ul>",
            why: "<p>The three steps: <b>deposition</b> of immune complexes and complement → <b>neutrophils</b> invade and inflame → <b>tissue damage</b>.</p>",
            q: [Q("Which cell invades the glomerulus after immune complexes deposit?", "Neutrophils", ["Eosinophils", "Red cells", "Platelets"], "Immune complexes activate complement, which attracts neutrophils. The neutrophils release enzymes and oxidants that damage the glomerulus.")]
          }),
          S(17, "Acute GN: general clinical findings", {
            why: "<p>Edema first in <b>low tissue pressure</b> areas (eyelids, face, scrotum); <b>HTN from volume overload</b>; dark, scant urine; weakness, fever, abdominal pain, malaise.</p>",
            q: [
              Q("Why does acute GN edema appear first around the eyes?", "Periorbital tissue has low tissue pressure", ["The eyes make extra fluid", "Gravity pulls fluid upward", "Allergy to the infection"], "Fluid collects first where tissues are loose and offer little pressure, like the eyelids and scrotum. That is why early GN edema shows as puffy eyes."),
              Q("What causes the hypertension of acute GN?", "Volume overload", ["Pain", "Anxiety", "Renal artery stenosis"], "Inflamed glomeruli filter less, so the kidney retains salt and water. That volume overload raises blood pressure.")
            ]
          }),
          S(18, "Acute GN: labs", {
            why: "<p>High BUN and creatinine; UA with moderate protein, RBCs and <b>RBC casts (virtually pathognomonic for GN)</b>. Then special tests by history and exam: complement, ANA, hepatitis serologies, ANCA.</p>",
            q: [Q("Which UA finding is virtually pathognomonic for GN?", "RBC casts", ["WBC casts", "Bacteria", "Hyaline casts"], "RBC casts form only when red cells cross a damaged glomerulus and are molded in the tubule. That makes them virtually pathognomonic for GN.")]
          }),
          S(19, "Initial GN workup (part 1)", {
            why: "<p><b>Low C3/C4</b> = complement consumed. <b>Anti-GBM</b> → anti-GBM GN. <b>ANA, anti-dsDNA</b> → SLE. <b>ANCA</b> (PR3, MPO) → vasculitis; ANCAs target neutrophil granules and monocyte lysosomes.</p>",
            q: [
              Q("What does a low C3 level mean in suspected GN?", "Complement is being consumed by inflammation", ["The liver is failing", "The patient is dehydrated", "It is a normal variant"], "Immune complexes activate the complement cascade and use up C3. A low C3 shows complement is being consumed, which supports an immune-complex GN."),
              Q("Which antibody is specific for SLE?", "Anti-dsDNA", ["ANCA", "Anti-GBM", "Anti-PLA2R"], "Anti-double-stranded DNA antibodies are highly specific for lupus. ANCA points to vasculitis and anti-GBM to Goodpasture."),
              Q("ANCA testing looks for which disease group?", "Vasculitides", ["Membranous nephropathy", "Minimal change disease", "Kidney stones"], "ANCA (antineutrophil cytoplasmic antibodies) are found in small-vessel vasculitides like GPA and microscopic polyangiitis. They cause a pauci-immune GN.")
            ]
          }),
          S(20, "Initial GN workup (part 2)", {
            why: "<p>HIV; hepatitis B and C; <b>anti-PLA2R</b> (membranous); <b>SPEP/UPEP</b> (paraprotein). A <b>renal biopsy</b> is usually needed: <b>expedite</b> it when GN is suspected.</p>",
            q: [
              Q("Why order SPEP and UPEP in a GN workup?", "To look for a paraprotein such as myeloma", ["To measure albumin only", "To find strep antibodies", "To detect stones"], "SPEP and UPEP look for monoclonal proteins (paraproteins) made by plasma cell disorders like multiple myeloma. These can deposit in and injure the kidney."),
              Q("How quickly should a biopsy be arranged in suspected GN?", "Expedited", ["After six months", "Only at autopsy", "Never"], "GN can destroy nephrons within days to weeks. An expedited biopsy identifies the type quickly so treatment can start before the kidney scars.")
            ]
          }),
          S(21, "Biopsy: granular deposits", {
            why: "<p><b>Granular</b> (lumpy) immune-complex deposits: <b>post-strep GN</b>, <b>IgA nephropathy</b>, <b>IgA vasculitis</b>, HIV/HBV/HCV GN, cryoglobulinemia, SLE.</p>",
            q: [
              Q("Which pattern fits IgA nephropathy on immunofluorescence?", "Granular deposits", ["Linear deposits", "No deposits", "Crescents only"], "IgA nephropathy is an immune-complex GN, so IgA complexes deposit in clumps in the mesangium. That gives a granular pattern on immunofluorescence."),
              Q("A biopsy shows granular deposits. Which mechanism?", "Immune-complex deposition with complement activation", ["Antibody binding evenly along the GBM", "Tubular toxicity without deposits", "Pauci-immune vasculitis"], "Granular deposits are clumps of immune complexes that lodged in the glomerulus and activated complement. That points to immune-complex GN like PSGN, IgA or lupus.")
            ]
          }),
          S(22, "Biopsy: linear and absent deposits", {
            why: "<p><b>Linear</b> = antibody coating the GBM evenly = <b>anti-GBM GN</b>. <b>Minimal or none</b> = <b>pauci-immune</b> GN from vasculitis: <b>GPA</b> (Wegener's) and <b>EGPA</b> (Churg-Strauss).</p>",
            q: [
              Q("Linear deposits on biopsy point to which GN?", "Anti-GBM GN", ["Post-strep GN", "IgA nephropathy", "Lupus nephritis"], "In anti-GBM disease, antibodies bind evenly along the whole basement membrane. That smooth coating looks like a line on immunofluorescence."),
              Q("Which diseases cause pauci-immune GN?", "GPA and EGPA vasculitis", ["PSGN and IgA", "Minimal change and FSGS", "Membranous and diabetic"], "GPA and EGPA are small-vessel vasculitides. They inflame the glomerulus without leaving immune deposits, so the GN is called pauci-immune.")
            ]
          }),
          S(23, "Acute GN: general treatment", {
            why: "<p><b>Aggressive BP control</b> with an <b>ACE inhibitor or ARB</b> (SGLT2 inhibitors waste sodium too); <b>treat the cause</b> (often steroids + cytotoxic drugs); <b>salt and water restriction</b>, diuretics, maybe dialysis.</p>",
            q: [
              Q("Which antihypertensive class is usually used in acute GN?", "ACE inhibitor or ARB", ["Beta blocker", "Alpha blocker", "Nitrate"], "ACE inhibitors and ARBs lower blood pressure and dilate the efferent arteriole, which reduces pressure and protein leak in the glomerulus. That protects the kidney while the cause is treated."),
              Q("How do SGLT2 inhibitors help in acute GN?", "They waste sodium", ["They kill bacteria", "They suppress antibodies", "They raise albumin"], "SGLT2 inhibitors block sodium and glucose reabsorption in the proximal tubule. Wasting sodium helps control volume and blood pressure in acute GN.")
            ]
          }),
          S(24, "Acute GN etiologies", {
            why: "<p>The four most common: <b>post-infectious/post-strep GN</b>, <b>IgA nephropathy</b> (Berger's), <b>IgA vasculitis</b> (HSP), <b>anti-GBM GN</b>.</p>",
            q: [Q("Which is one of the four most common acute GN etiologies?", "IgA nephropathy", ["Minimal change disease", "Membranous nephropathy", "ADPKD"], "The four most common causes of acute GN are PSGN, IgA nephropathy, Henoch-Schönlein purpura and anti-GBM disease. Minimal change and membranous cause nephrotic syndrome instead.")]
          })
        ],
        review: [
          Q("A biopsy shows no immune deposits but necrotizing crescents. What kind of disease?", "Pauci-immune vasculitis", ["Post-strep GN", "IgA nephropathy", "Anti-GBM GN"], "Necrotizing crescents with no immune deposits is the pattern of pauci-immune GN. That points to a small-vessel vasculitis like GPA, not an immune-complex or anti-GBM process."),
          Q("A patient with hematuria and RBC casts has low C3. Which group of GN does this fit?", "Immune-complex GN that consumes complement", ["Anti-GBM disease", "Pauci-immune vasculitis", "Minimal change disease"], "A low C3 means immune complexes are activating and using up complement. That fits immune-complex GN like PSGN or lupus, not anti-GBM or pauci-immune disease."),
          Q("Why is a renal biopsy so central in acute GN?", "Its deposit pattern identifies the type of GN", ["It treats the GN", "It measures creatinine", "It removes the immune complexes"], "The deposit pattern on biopsy, granular, linear or absent, identifies the type of GN. That decides the treatment, so the biopsy is central.")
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
            q: [Q("What skin infection does Mr Red have?", "Impetigo", ["Contact dermatitis", "Herpes labialis", "Acne"], "A weeping, honey-crusted rash on the face is impetigo, a skin infection usually caused by group A strep or staph. That strep infection matters because it can trigger post-infectious GN.")]
          }),
          S(26, "Mr Red returns", {
            why: "<p>Ten days later: headaches, <b>puffy eyelids/face</b>, <b>dark urine</b>, feverish; <b>BP 160/100</b> (new); dipstick <b>3+ protein, + blood</b>. A nephritic picture after a strep skin infection.</p>",
            q: [Q("Which syndrome fits Mr Red's return visit?", "Nephritic syndrome", ["Nephrotic syndrome", "Acute cystitis", "Kidney stone"], "Ten days after a strep skin infection, he has dark urine, facial puffiness and headaches (new hypertension). That is nephritic syndrome from post-infectious GN.")]
          }),
          S(27, "Mr Red's labs", {
            pic: "<ul><li>Photo: an RBC cast under the microscope.</li></ul>",
            why: "<p>BUN 58, <b>Cr 4.7</b>; numerous <b>RBC casts</b>; <b>low complement</b>; ANA negative; hepatitis/HIV negative; <b>streptozyme mildly high</b>; urine 1 L/day (oliguria); about <b>2.75 g/day</b> protein (nephritic range). Diagnosis: <b>PSGN</b>.</p>",
            q: [
              Q("Which two labs best support PSGN in Mr Red?", "Low complement and a raised streptozyme titer", ["Positive ANA and anti-dsDNA", "Positive anti-GBM and normal C3", "High IgA and normal C3"], "PSGN consumes complement, so C3 is low, and a raised streptozyme titer shows a recent strep infection. Together they support post-streptococcal GN."),
              Q("Mr Red has about 2.75 g/day protein. Which range is that?", "Nephritic range", ["Nephrotic range", "Microalbuminuria", "Normal"], "About 2.75 g/day falls between 1 and 3 g, which is nephritic range. Nephrotic range is over 3 g/day.")
            ]
          }),
          S(28, "Post-infectious GN: causes", {
            why: "<p>Classic: nephritogenic <b>group A beta-hemolytic strep</b>; increasingly <b>staph</b>. Appears <b>1-4 weeks after</b> impetigo, cellulitis, pharyngitis or URI. Also S. aureus bacteremia, endocarditis, shunt infections, viral/fungal/parasitic.</p>",
            q: [
              Q("How long after the infection does PSGN typically appear?", "1-4 weeks", ["1-3 days", "Several months", "Same day"], "PSGN appears 1-4 weeks after the infection, because the body needs time to make antibodies and form immune complexes. That latent period separates it from IgA nephropathy."),
              Q("Which organism increasingly causes post-infectious GN besides strep?", "Staphylococcus", ["E. coli", "Klebsiella", "Candida"], "Staphylococcus infections now cause many cases of post-infectious GN, especially in older adults and people with diabetes or alcohol use. Group A strep was the classic cause.")
            ]
          }),
          S(29, "PSGN mechanisms", {
            why: "<p>Four routes: circulating <b>immune complexes</b> deposit; strep antigens <b>planted in the GBM</b>; <b>molecular mimicry</b> (antibodies cross-react with glomerular proteins); strep turning IgG into <b>autoimmunity</b> (some have ANCA, dsDNA, RF).</p>",
            q: [Q("What is molecular mimicry in PSGN?", "Antibodies to strep antigens cross-react with glomerular proteins", ["Strep grows inside the kidney", "Strep toxins block the ureter", "The kidney copies strep DNA"], "Some strep antigens look like glomerular proteins. Antibodies made against strep then also bind the glomerulus, damaging it: molecular mimicry.")]
          }),
          S(30, "PSGN epidemiology", {
            why: "<p>Less common in developed countries (<b>antibiotics</b>). Peaks in <b>children 5-12</b> and adults <b>60+</b>; <b>males</b> twice as often. May be silent or have gross hematuria, but <b>everyone has some AKI</b>.</p>",
            q: [
              Q("Which two age groups get PSGN most?", "Children 5-12 and adults over 60", ["Infants and teens", "Young adults 20-30 only", "Adults 40-50 only"], "PSGN is most common in children 5-12 and in adults over 60. Children get frequent strep infections, and older adults have weaker immune regulation and more staph infections."),
              Q("Why is PSGN less common in developed countries?", "Ready antibiotic treatment of strep infections", ["Better water", "Genetic resistance", "Vaccination against strep"], "Prompt antibiotic treatment of strep infections lowers the antigen load before immune complexes form. That is why PSGN is less common where antibiotics are easy to get.")
            ]
          }),
          S(31, "PSGN clinical picture", {
            why: "<p><b>Oliguric, edematous, hypertensive</b>; cola urine with RBCs, <b>RBC casts</b>, protein &lt;3 g (nephrotic range rare); <b>low C3 and CH50</b>; high streptozyme unless blunted by antibiotics or another organism.</p>",
            q: [
              Q("Which complement pattern fits PSGN?", "Low C3 and CH50", ["High C3", "Normal C3 and C4", "Low C1 inhibitor"], "Immune complexes in PSGN activate the alternative complement pathway, using up C3 and lowering total complement (CH50). C4 is usually normal."),
              Q("Why could a PSGN patient have a normal streptozyme titer?", "Earlier antibiotics or a non-strep cause", ["The test is always normal", "Titers rise only in adults", "Strep never makes antibodies"], "Antibiotics given early can blunt the antibody response, and staph or other non-strep infections do not raise streptozyme. So a normal titer does not rule out post-infectious GN.")
            ]
          }),
          S(32, "PSGN workup and treatment", {
            why: "<p>Diagnosis is mostly history + picture; <b>biopsy if no improvement in about a week</b>. Treatment is <b>supportive</b>: antibiotics for any infection (culture first), salt and fluid restriction, <b>loop diuretic</b> if oliguric/overloaded, antihypertensives (CCB, ACE inhibitor; watch K+). <b>Steroids: no benefit.</b></p>",
            q: [
              Q("When is a biopsy needed in suspected PSGN?", "If the patient doesn't improve within about a week", ["Always before treatment", "Never", "Only in children"], "Most PSGN patients start improving within about a week. If they do not, another cause like a different GN may be present, so a biopsy is needed."),
              Q("Which therapy has no demonstrated benefit in PSGN?", "Corticosteroids", ["Salt restriction", "Loop diuretics", "Antihypertensives"], "PSGN is caused by an immune response that usually burns out on its own. Steroids have not been shown to help; treatment is supportive with salt restriction, diuretics and BP control."),
              Q("Why monitor potassium when an ACE inhibitor is used in PSGN?", "It can cause hyperkalemia in AKI", ["It causes hypokalemia", "It raises calcium", "It lowers sodium only"], "ACE inhibitors lower aldosterone, so the kidney excretes less potassium. With AKI already lowering potassium excretion, hyperkalemia can develop, so it is monitored.")
            ]
          }),
          S(33, "PSGN prognosis", {
            why: "<p>Oliguria and fluid improve in <b>about a week</b>; protein and hematuria take <b>months</b>. A few adults develop <b>RPGN</b>. <b>Children</b>: very favorable. <b>Adults</b>: more CKD, about half fully recover; worst with prior kidney disease.</p>",
            q: [
              Q("Which PSGN finding lasts the longest?", "Proteinuria and hematuria", ["Oliguria", "Fluid retention", "Hypertension"], "Oliguria and fluid retention improve within about a week, but the glomeruli take longer to heal. Proteinuria and hematuria can last months."),
              Q("Who has the worst PSGN prognosis?", "Adults with pre-existing kidney disease", ["Children", "Teens", "Healthy young adults"], "Adults with pre-existing kidney disease have less reserve to recover. They are more likely to be left with lasting CKD after PSGN.")
            ]
          }),
          S(34, "Pause & Recall 1.1: clinical pattern", {
            html: check("A 33-year-old develops cola-colored urine, periorbital edema, BP 160/100, rising creatinine, and numerous RBC casts.", "Which syndrome best fits, and what finding localizes the bleeding?", ["Nephritic syndrome (the RBC casts localize it to the glomerulus)", "Nephrotic syndrome", "Isolated bladder bleeding", "Uncomplicated cystitis"], 0),
            why: "<p>RBC casts are molded in the tubules, so the bleeding is glomerular, not from the bladder.</p>",
            q: [Q("Which finding proves hematuria comes from the glomerulus rather than the bladder?", "RBC casts", ["Clots in the urine", "Dysuria", "Positive nitrite"], "RBC casts form only when red cells pass through a damaged glomerulus and get molded in the tubule. Clots and dysuria point to lower tract bleeding.")]
          }),
          S(35, "Pause & Recall 1.2: immunofluorescence", {
            html: check("A patient with hematuria, hypertension and rising creatinine has a kidney biopsy. Immunofluorescence shows granular deposits in the glomeruli.", "Which mechanism is most consistent with this pattern?", ["Antibodies binding uniformly along the GBM", "Tubular toxicity without glomerular deposits", "Immune-complex deposition with complement activation", "Pauci-immune injury with few or no deposits"], 2),
            why: "<p>Granular = clumped immune complexes (PSGN, IgA, lupus). Linear = anti-GBM. None = pauci-immune vasculitis.</p>",
            q: [Q("Antibodies binding uniformly along the GBM produce which pattern?", "Linear", ["Granular", "None", "Crescentic"], "When antibodies bind evenly along the entire GBM, the stain outlines the membrane like a line. That linear pattern is anti-GBM disease.")]
          }),
          S(36, "Pause & Recall 1.3: clinical decision", {
            html: check("A patient has Cr 4.7 mg/dL, BP 160/100, edema, and oliguria. Infection-related GN is suspected.", "Which is the safest immediate management priority?", ["Give high-dose steroids to every patient", "Assess AKI urgently; control volume/BP and treat infection", "Start an SGLT2 inhibitor during unstable AKI", "Discharge; resolution is always spontaneous"], 1),
            why: "<p>PSGN care is supportive: urgent AKI assessment, volume and BP control, and treating the infection; steroids don't help.</p>",
            q: [Q("A PSGN patient is oliguric with Cr 4.7 and BP 160/100. What comes first?", "Urgent AKI assessment, volume and BP control, treat infection", ["High-dose steroids", "Start an SGLT2 inhibitor now", "Send home"], "An oliguric patient with creatinine 4.7 and high BP needs urgent assessment of AKI, control of volume and BP, and treatment of any infection. Steroids do not help PSGN.")]
          })
        ],
        review: [
          Q("A boy had strep throat 2 weeks ago and now has cola urine, edema and low C3. What do you do?", "Supportive care: salt and fluid restriction, diuretic and BP control", ["High-dose prednisone", "Plasmapheresis", "Cyclophosphamide"], "Strep throat 2 weeks ago, cola urine, edema and low C3 is classic PSGN. It resolves on its own, so treatment is supportive: salt and fluid restriction, a diuretic and BP control."),
          Q("A 66-year-old has PSGN. Compared with a child, what is his chance of full recovery?", "Lower: adults often keep CKD", ["Higher", "The same", "Zero"], "Children usually recover fully, but adults, especially older ones, often keep some kidney damage. So his chance of full recovery is lower."),
          Q("Which history best separates PSGN from IgA nephropathy?", "PSGN starts weeks after the infection; IgA starts within days", ["PSGN starts within hours", "IgA starts months later", "Both start the same day"], "PSGN appears 1-4 weeks after the infection because antibodies must form. IgA nephropathy causes hematuria within days of a respiratory infection (synpharyngitic).")
        ]
      },
      /* ============================================================ 37-47 */
      {
        id: "lo4", label: "LO 3, 5, 7", title: "IgA nephropathy (Mr Yellow)",
        objective: "Compare the epidemiology, pathophysiology, associated diseases, clinical picture, labs, management and prognosis of IgA nephropathy.",
        slides: [
          S(37, "Case: Mr Yellow", {
            why: "<p>A 35-year-old with <b>alcoholic cirrhosis</b>, a <b>3-day</b> bronchitis flare, and blood in the urine <b>starting yesterday</b>. Cirrhosis + hematuria <b>during</b> a respiratory infection = think IgA nephropathy.</p>",
            q: [Q("Which two clues in Mr Yellow point toward IgA nephropathy?", "Cirrhosis and hematuria during a respiratory infection", ["Impetigo and a 3-week delay", "Hemoptysis and smoking", "Purpura and joint pain"], "Cirrhosis is associated with IgA nephropathy because the liver clears IgA less well. Hematuria during a respiratory infection, rather than weeks after, is classic for IgA.")]
          }),
          S(38, "Mr Yellow's workup", {
            why: "<p>Crackles, <b>bilateral flank pain</b>, low fever; BUN 77, <b>Cr 5.1</b>; grossly bloody urine, TNTC RBCs; <b>1.8 g/day</b> protein (nephritic range).</p>",
            q: [Q("Why might IgA nephropathy cause flank pain?", "The swollen kidney stretches its capsule", ["A stone always forms", "The bladder is infected", "The ureter is blocked by IgA"], "Inflammation swells the kidney and stretches its capsule, which has pain fibers. That causes flank pain that can mimic a stone.")]
          }),
          S(39, "IgA nephropathy: epidemiology", {
            why: "<p><b>Most common acute GN worldwide</b>; mostly <b>Asians and Caucasians</b>, rare in Black patients (sampling bias?). <b>Teens and 20s</b>; <b>men</b> more than women.</p>",
            q: [
              Q("What is the most common acute GN worldwide?", "IgA nephropathy", ["PSGN", "Anti-GBM GN", "Membranous"], "IgA nephropathy is the most common acute GN worldwide, especially in Asian and white populations. PSGN is less common where strep is treated promptly."),
              Q("Who most often gets IgA nephropathy?", "Young men in their teens or 20s", ["Elderly women", "Infants", "Middle-aged Black women"], "IgA nephropathy most often affects young men in their teens and 20s. They typically present with visible hematuria during a respiratory infection.")
            ]
          }),
          S(40, "IgA nephropathy: pathophysiology", {
            why: "<p><b>IgA and C3 deposit in the mesangium</b>; cause unknown. Associated with <b>cirrhosis</b>, <b>celiac disease</b> and <b>HIV</b>, which often have silent glomerular IgA on autopsy.</p>",
            q: [
              Q("Where are IgA and C3 deposited in IgA nephropathy?", "The glomerular mesangium", ["The tubular lumen", "Bowman's capsule only", "The renal vein"], "In IgA nephropathy, IgA and C3 deposit in the mesangium, the central support area of the glomerulus. That mesangial pattern defines the disease."),
              Q("Which GI disease is associated with IgA nephropathy?", "Celiac disease", ["Appendicitis", "Gallstones", "Diverticulosis"], "Celiac disease raises IgA production in the gut, which can lead to IgA deposits in the kidney. Cirrhosis and HIV are also associated.")
            ]
          }),
          S(41, "IgA nephropathy: presentations", {
            why: "<p>Many: episodes of <b>gross hematuria for 1-3 days</b> with a URI (most), GI illness or flu-like illness. Others: microscopic hematuria and mild protein on a routine UA. Few: nephrotic syndrome or RPGN.</p>",
            q: [Q("Which illness most often accompanies IgA hematuria episodes?", "Upper respiratory tract infection", ["Urinary tract infection", "Food poisoning only", "Skin infection weeks earlier"], "In IgA nephropathy, a mucosal infection like a URI stimulates IgA production. The abnormal IgA deposits in the kidney, so hematuria follows the respiratory illness.")]
          }),
          S(42, "IgA nephropathy: timing and mimics", {
            why: "<p>Urine turns red to cola <b>within 1-3 days</b> of the illness (not weeks). <b>Flank pain</b> and low fever can mimic a <b>UTI or kidney stone</b>.</p>",
            q: [Q("Which conditions can IgA nephropathy mimic?", "UTI or kidney stone", ["Appendicitis or cholecystitis", "Pneumonia", "Migraine"], "IgA nephropathy can cause flank pain, low-grade fever and hematuria together. That looks a lot like a UTI or kidney stone, so it can be misdiagnosed.")]
          }),
          S(43, "IgA nephropathy: labs and biopsy", {
            why: "<p>Serum IgA high in only <b>about half</b>; <b>complement normal</b>. <b>Biopsy</b> (gold standard): focal GN with diffuse <b>mesangial IgA and C3</b> and mesangial proliferation. Biopsy reserved for severe/progressive disease (AKI, protein ≥0.5 g/day) since many are benign.</p>",
            q: [
              Q("What is the complement level in IgA nephropathy?", "Normal", ["Low C3", "Low C4", "Very high"], "IgA nephropathy deposits IgA mainly through the alternative and lectin pathways without consuming much complement. So serum complement is normal, which helps separate it from PSGN."),
              Q("Why isn't every IgA nephropathy patient biopsied?", "Many cases are benign; biopsy is for AKI or protein ≥0.5 g/day", ["Biopsy can't show IgA", "Biopsy is always dangerous", "Serum IgA is diagnostic"], "Many IgA nephropathy cases are mild and never progress. A biopsy is reserved for patients with AKI or protein of 0.5 g/day or more, where it would change treatment.")
            ]
          }),
          S(44, "IgA nephropathy: RAAS and SGLT2", {
            why: "<p>HTN or protein &gt;500 mg/day → <b>ACE inhibitor or ARB</b>, titrated to the <b>max tolerated dose</b>; goals <b>protein &lt;0.5 g/day</b> and <b>BP &lt;130/80</b>. Not at goal → add an <b>SGLT2 inhibitor</b>.</p>",
            q: [
              Q("What is the BP goal in IgA nephropathy?", "Under 130/80", ["Under 160/100", "Under 150/90", "No goal"], "The deck sets the BP goal at under 130/80. Lower pressure reduces glomerular stress and protein leak, slowing progression."),
              Q("When is an SGLT2 inhibitor added in IgA nephropathy?", "When BP or proteinuria goals aren't met on RAAS blockade", ["Before any ACE inhibitor", "Only during dialysis", "Never"], "RAAS blockade comes first. If BP or protein goals are not met, an SGLT2 inhibitor is added to lower glomerular pressure further.")
            ]
          }),
          S(45, "IgA nephropathy: immunosuppression", {
            why: "<p>Protein resistant to maximal RAAS blockade + SGLT2i → <b>prednisone</b>, or a steroid-sparing agent (<b>cyclophosphamide then azathioprine</b>); individualize.</p>",
            q: [Q("Which patients with IgA nephropathy get steroids?", "Those with proteinuria resistant to max RAAS blockade and an SGLT2 inhibitor", ["Everyone at diagnosis", "Only those with normal urine", "Those with a single hematuria episode"], "Steroids carry real side effects, so they are saved for patients whose protein stays high despite maximal RAAS blockade and an SGLT2 inhibitor. They are the third step.")]
          }),
          S(46, "IgA nephropathy: prognosis", {
            why: "<p><b>Worst sign: protein &gt;1 g/day.</b> About a third remit; some progress to CKD/ESRD over decades; the rest keep microscopic hematuria with stable GFR.</p>",
            q: [Q("Which finding predicts the worst outcome in IgA nephropathy?", "Proteinuria over 1 g/day", ["One episode of gross hematuria", "Normal complement", "Young age"], "Persistent proteinuria over 1 g/day means ongoing glomerular damage. It is the strongest predictor that IgA nephropathy will progress.")]
          }),
          S(47, "Mr Yellow: what therapy now?", {
            html: "<ul><li>Mr. Yellow is an alcoholic with known cirrhosis who is on no medications. He comes into the ER with a URI and hematuria. His BP is 160/95. You start him on appropriate therapy for alcohol withdrawal and upper respiratory tract infection/ COPD exacerbation.</li><li>UA is remarkable for bloody urine. 24-hour urine protein levels show 1.8gm of protein. SCr was 5.1.</li><li>What therapy is appropriate now? <b>ACE inhibitor or ARB titrated to the max tolerated dose (BP and protein both above goal), adding an SGLT2 inhibitor if goals aren't reached.</b></li><li>If his proteinuria persists? <b>Corticosteroids (prednisone) or a steroid-sparing immunosuppressant.</b></li></ul><p class=\"ss-note\">The deck leaves the answers for class; these follow its IgA management slides (44-45).</p>",
            why: "<p>Stepwise: RAAS blockade → SGLT2 inhibitor → steroids or immunosuppressant. His protein &gt;1 g/day is the worst prognostic sign.</p>",
            q: [Q("Mr Yellow has IgA nephropathy, BP 160/95 and 1.8 g/day protein. What do you start?", "An ACE inhibitor or ARB titrated up", ["Prednisone first", "Plasmapheresis", "Antibiotics only"], "With high BP and 1.8 g/day protein, the first step is an ACE inhibitor or ARB titrated to the maximum tolerated dose. It lowers BP and glomerular pressure, reducing protein; steroids come only if that fails.")]
          })
        ],
        review: [
          Q("A 19-year-old man has red urine on day 2 of a cold, normal C3 and 0.3 g/day protein with normal creatinine. Biopsy?", "Not needed now; follow him", ["Yes, immediately", "Yes, and start steroids", "Yes, then plasmapheresis"], "Hematuria on day 2 of a cold with normal C3 fits IgA nephropathy. With only 0.3 g/day protein and normal creatinine, a biopsy would not change management, so he is followed."),
          Q("Which IgA nephropathy patient is most likely to progress to ESRD?", "One with persistent proteinuria over 1 g/day", ["One with brief gross hematuria and no protein", "One with normal complement", "One with a URI trigger"], "Persistent proteinuria over 1 g/day reflects ongoing glomerular injury and is the strongest predictor of progression to ESRD. Brief hematuria without protein has a good prognosis."),
          Q("Order the IgA nephropathy treatment steps.", "ACEI/ARB, then add SGLT2 inhibitor, then steroids or immunosuppressant", ["Steroids, then ACEI, then SGLT2 inhibitor", "Plasmapheresis, then steroids", "Antibiotics, then ACEI"], "Treatment escalates step by step: ACE inhibitor or ARB first, then add an SGLT2 inhibitor, then steroids or other immunosuppression only if protein stays high. Each step adds risk, so it is used only when needed.")
        ]
      },
      /* ============================================================ 48-55 */
      {
        id: "lo5", label: "LO 3, 7", title: "IgA vasculitis / HSP (Mr Purple)",
        objective: "Compare the epidemiology, clinical features, labs, diagnosis, treatment and prognosis of IgA vasculitis (Henoch-Schönlein purpura).",
        slides: [
          S(48, "Case: Mr Purple", {
            why: "<p>A <b>12-year-old boy</b> with N/V, <b>black stools</b> (GI bleed), 1 cm <b>purple lesions on the extremities</b>, red urine, 4+ protein, 1.6 g/day. That's <b>IgA vasculitis</b> (formerly HSP).</p>",
            q: [Q("A boy has purpura on the legs, GI bleeding and hematuria. Which disease?", "IgA vasculitis", ["Post-strep GN", "Minimal change disease", "ITP"], "Palpable purpura on the legs, GI bleeding and hematuria together are classic IgA vasculitis (HSP). IgA deposits inflame small vessels in the skin, gut and kidney.")]
          }),
          S(49, "IgA vasculitis: epidemiology", {
            why: "<p><b>Small-vessel vasculitis</b>, cause unknown; <b>most common systemic vasculitis in children</b>. Ages 3-15 (peak 5-7), boys more; usually self-limited. Fall, winter, spring; often after a URI, especially strep.</p>",
            q: [
              Q("What is the most common systemic vasculitis in children?", "IgA vasculitis", ["Kawasaki disease", "GPA", "Takayasu arteritis"], "IgA vasculitis is the most common systemic vasculitis in children, usually ages 3-15. Kawasaki disease affects younger children and medium-sized vessels."),
              Q("In which season is IgA vasculitis rare?", "Summer", ["Winter", "Fall", "Spring"], "IgA vasculitis often follows respiratory infections, which peak in the colder months. That is why it is rare in summer.")
            ]
          }),
          S(50, "IgA vasculitis: purpura and arthritis", {
            why: "<p><b>Palpable purpura with normal platelets and clotting</b>; symmetric crops of wheals in <b>gravity-dependent</b> skin that become purpura. <b>Oligoarthritis</b> of large leg joints: swollen and tender, <b>non-deforming</b>.</p>",
            q: [
              Q("Why is the purpura of IgA vasculitis not from a bleeding disorder?", "Platelets and coagulation are normal; vessels are inflamed", ["Platelets are always low", "PT is always long", "It is a bruise from trauma"], "The purpura comes from inflamed small vessels leaking blood into the skin. Platelet counts and clotting tests are normal, so it is not a bleeding disorder."),
              Q("Which joints does IgA vasculitis affect?", "Large joints of the lower extremities", ["Small joints of the hands", "The spine", "The jaw"], "IgA vasculitis causes arthritis in large joints of the lower extremities, like the knees and ankles. It does not usually affect the small joints of the hands.")
            ]
          }),
          S(51, "IgA vasculitis: gut and kidney", {
            pic: "<ul><li>Diagram of intussusception: the proximal bowel telescopes into the distal part, with retention of intestinal content in the distended bowel above the intussusception.</li></ul>",
            why: "<p><b>Colicky abdominal pain</b>, N/V, ileus → GI bleed, <b>intussusception</b> (rare in adults), ischemia, perforation. <b>Kidney</b>: hematuria ± RBC casts, little protein; worse in <b>adults</b>.</p>",
            q: [
              Q("Which GI complication of IgA vasculitis is rare in adults?", "Intussusception", ["Colicky pain", "Nausea", "GI bleeding"], "Intussusception occurs when inflamed, swollen bowel wall telescopes into itself. It is a complication mainly in children and rare in adults."),
              Q("Who has more severe kidney involvement in IgA vasculitis?", "Adults", ["Young children", "Infants", "No one"], "Adults with IgA vasculitis have more severe kidney involvement, with more hematuria and proteinuria. Children usually have milder, self-limited kidney disease.")
            ]
          }),
          S(52, "Skin lesions in HSP", {
            pic: "<ul><li>Photo (UpToDate): skin lesions in Henoch-Schönlein purpura (IgA vasculitis) on the foot and ankle.</li></ul>",
            why: "<p>Raised purple-red spots in a dependent area: you can feel them (palpable), unlike the flat petechiae of low platelets.</p>",
            q: [Q("How does HSP purpura feel on exam?", "Raised and palpable", ["Flat and blanching", "Smooth and shiny", "Hard nodules under the nails"], "The purpura comes from inflamed vessel walls that swell and leak, so the spots are raised. You can feel them, unlike the flat petechiae of a low platelet count.")]
          }),
          S(53, "Localized edema in HSP", {
            pic: "<ul><li>Photo (UpToDate): localized subcutaneous edema in Henoch-Schönlein purpura. Note swelling in the lower extremities, particularly the right leg/foot.</li></ul>",
            why: "<p>The rash and swelling cluster on the legs and feet, where gravity pools blood.</p>",
            q: [Q("Why does HSP purpura cluster on the legs?", "It favors gravity-dependent tissue", ["The legs have more IgA", "The child scratches there", "It follows nerve roots"], "IgA deposits in small vessels, and gravity increases pressure in the legs. That makes the dependent vessels leak more, so the rash clusters there.")]
          }),
          S(54, "IgA vasculitis vs IgA nephropathy; labs", {
            why: "<p>Same kidney lesion. <b>IgA nephropathy = kidney only</b>; <b>IgA vasculitis = skin, gut, joints too</b>. IgA high in many (tracks renal involvement); C3/C4 may be low, especially after strep.</p>",
            q: [Q("What separates IgA vasculitis from IgA nephropathy?", "IgA vasculitis also involves skin, gut and joints", ["Different kidney biopsy", "Only IgA nephropathy has IgA", "IgA vasculitis never affects the kidney"], "Both diseases cause the same IgA deposits in the kidney. IgA vasculitis also affects the skin, gut and joints, while IgA nephropathy affects only the kidney.")]
          }),
          S(55, "IgA vasculitis: diagnosis, treatment, course", {
            why: "<p>Clinical diagnosis if classic; else <b>skin or renal biopsy</b>. No significant kidney disease → <b>outpatient</b>, OTC pain control. Most recover over weeks; a third <b>recur</b> within months, milder and shorter.</p>",
            q: [
              Q("How is mild IgA vasculitis without kidney involvement managed?", "Outpatient with OTC pain control", ["Admission for plasmapheresis", "High-dose cyclophosphamide", "Emergency surgery"], "Most IgA vasculitis without kidney involvement is self-limited. Outpatient care with over-the-counter pain control is enough."),
              Q("What is the usual recurrence pattern of IgA vasculitis?", "A third recur within months, usually milder", ["Everyone recurs yearly", "It never recurs", "Recurrence is always fatal"], "About a third of patients have a recurrence within months. Recurrences are usually milder and shorter than the first episode.")
            ]
          })
        ],
        review: [
          Q("A 12-year-old has palpable purpura, colicky abdominal pain, hematuria and 1.6 g/day protein. Best next approach?", "Check BP, eGFR and protein and arrange nephrology evaluation", ["Reassure: kidney disease is always mild", "Treat as minimal change disease", "Stop following once the rash fades"], "Proteinuria of 1.6 g/day means real kidney involvement, which can be serious. Checking BP, eGFR and protein and involving nephrology catches progressive disease early."),
          Q("A child has a leg rash, swollen ankles and belly pain; platelets 250,000. What is NOT the cause of the rash?", "Thrombocytopenia", ["Small-vessel vasculitis", "IgA deposition", "Inflamed dependent vessels"], "In HSP, the rash comes from inflamed small vessels, not a low platelet count. A platelet count of 250,000 is normal, so thrombocytopenia is not the cause."),
          Q("A 9-year-old with HSP develops sudden severe colicky pain and bloody stool. Which complication?", "Intussusception", ["Appendicitis", "Peptic ulcer", "Viral gastroenteritis"], "In HSP, the bowel wall can swell and bleed, acting as a lead point for intussusception. Sudden severe colicky pain with bloody stool in a child is classic.")
        ]
      },
      /* ============================================================ 56-64 */
      {
        id: "lo6", label: "LO 3-4, 7", title: "Anti-GBM GN and Goodpasture's (Mr Green)",
        objective: "Compare the epidemiology, pathophysiology, clinical findings, diagnosis, treatment and prognosis of anti-GBM GN and Goodpasture's syndrome.",
        slides: [
          S(56, "Case: Mr Green", {
            why: "<p>A <b>27-year-old man</b>, a week-long URI, then <b>dyspnea, hemoptysis</b>, headache; BP 170/96, rales, edema; CXR <b>bilateral infiltrates</b>, Hgb 10.5, <b>Cr 4.7</b>, 3+ protein. A <b>pulmonary-renal syndrome</b>: Goodpasture's.</p>",
            q: [Q("Mr Green has hemoptysis, lung infiltrates and Cr 4.7. Which syndrome is this?", "Pulmonary-renal syndrome (Goodpasture's)", ["Nephrotic syndrome", "Simple pneumonia", "IgA vasculitis"], "Hemoptysis from lung hemorrhage plus a creatinine of 4.7 from rapidly progressive GN is pulmonary-renal syndrome. Goodpasture's (anti-GBM) is a classic cause.")]
          }),
          S(57, "Anti-GBM GN: what it is", {
            why: "<p>Rare overall, but a large share of <b>RPGN</b>. Autoantibody to a collagen subtype found only in the <b>glomerulus and alveoli</b>. Triggers: <b>smoking</b>, <b>volatile hydrocarbons</b>, recent URI in susceptible people.</p>",
            q: [
              Q("Why does anti-GBM disease hit both lungs and kidneys?", "The target collagen is only in glomeruli and alveoli", ["Lungs filter blood like kidneys", "It spreads through lymph", "Both organs have IgA"], "Anti-GBM antibodies target a type IV collagen found only in the glomerular and alveolar basement membranes. So both lungs and kidneys are attacked."),
              Q("Which exposures trigger anti-GBM disease?", "Smoking and volatile hydrocarbons", ["Dairy and eggs", "Sunlight", "NSAIDs"], "Smoking and volatile hydrocarbons damage the alveoli, exposing the hidden collagen antigen. That can trigger antibody formation and lung hemorrhage.")
            ]
          }),
          S(58, "Anti-GBM: bimodal epidemiology", {
            why: "<p>Big peak: <b>men in their 20s-30s</b>, more likely <b>full Goodpasture's</b>. Small peak: <b>women in their 50s-60s</b>, more likely <b>kidney-only</b> anti-GBM GN.</p>",
            q: [Q("An older woman with anti-GBM disease most often has what?", "Kidney-only anti-GBM GN", ["Full Goodpasture's syndrome", "Lung-only disease", "No kidney disease"], "Older women with anti-GBM disease more often have kidney-only disease. The full lung and kidney syndrome is more common in young men.")]
          }),
          S(59, "Goodpasture's syndrome", {
            why: "<p><b>Anti-GBM GN + pulmonary hemorrhage</b>. Anti-GBM is <b>most likely to present as RPGN</b>, often already oliguric or anuric; many have lung bleeding.</p>",
            q: [Q("Which GN most often presents already oliguric or anuric?", "Anti-GBM GN", ["IgA nephropathy", "Minimal change disease", "Membranous"], "Anti-GBM GN typically presents as RPGN, destroying glomeruli quickly. Many patients are already oliguric or anuric when diagnosed.")]
          }),
          S(60, "Anti-GBM: clinical findings", {
            why: "<p>URI before many; <b>hemoptysis, dyspnea, respiratory failure</b>; HTN, edema, nephritic protein, <b>RBC casts</b>; <b>iron deficiency anemia</b>; <b>normal complement</b>; sputum <b>hemosiderin-laden macrophages</b>; CXR <b>shifting infiltrates</b>. <b>No fevers, arthralgias or weight loss</b> (those suggest vasculitis).</p>",
            q: [
              Q("Why do anti-GBM patients have iron deficiency anemia?", "Blood is lost into the alveoli", ["Poor iron intake", "Hemolysis", "Bone marrow failure"], "Repeated bleeding into the alveoli loses blood and iron. That causes iron deficiency anemia."),
              Q("Why are pulmonary infiltrates \"shifting\" in Goodpasture's?", "They are hemorrhage that comes and goes", ["They are tumors", "They are fixed scars", "They are pleural effusions"], "The infiltrates are areas of alveolar hemorrhage. As bleeding clears in one area and recurs in another, the infiltrates seem to move."),
              Q("Which features argue for vasculitis rather than anti-GBM?", "Fever, arthralgias and weight loss", ["Hemoptysis", "RBC casts", "Hypertension"], "Small-vessel vasculitis is a systemic disease, so fever, joint pain and weight loss are common. Anti-GBM disease usually lacks those systemic symptoms.")
            ]
          }),
          S(61, "Anti-GBM: diagnosis", {
            why: "<p>Serum anti-GBM (ELISA, Western blot) varies in accuracy. <b>Renal biopsy</b> is the test of choice and <b>essential</b>, because <b>ANCA vasculitis</b> looks almost the same.</p>",
            q: [Q("What is the diagnostic test of choice for anti-GBM GN?", "Renal biopsy", ["Serum anti-GBM ELISA alone", "Chest x-ray", "Sputum culture"], "Antibody tests can be inaccurate, and ANCA vasculitis looks similar. A renal biopsy showing linear IgG along the GBM confirms anti-GBM disease.")]
          }),
          S(62, "Anti-GBM: treatment", {
            why: "<p><b>Plasmapheresis</b> (daily to every other day, many sessions) removes circulating antibody. <b>Prednisone + cyclophosphamide</b> stop new antibody and inflammation.</p>",
            q: [
              Q("What does plasmapheresis do in anti-GBM disease?", "Removes circulating anti-GBM antibodies", ["Replaces red cells", "Removes potassium", "Filters bacteria"], "Plasmapheresis removes the patient's plasma, which contains the circulating anti-GBM antibodies. Lowering them quickly stops further attack on the lungs and kidneys."),
              Q("Which drugs are given with plasmapheresis for anti-GBM?", "Prednisone and cyclophosphamide", ["Antibiotics", "ACE inhibitor alone", "Heparin alone"], "Plasmapheresis removes existing antibodies, but the body keeps making more. Prednisone and cyclophosphamide suppress the immune system to stop new antibody production.")
            ]
          }),
          S(63, "Anti-GBM: urgency and prognosis", {
            why: "<p>Pulmonary-renal syndrome = <b>emergent nephrology</b>; may need treatment <b>before</b> confirmation. Mortality has fallen dramatically, but <b>early diagnosis is essential</b>. Worse with <b>oliguria</b> or very high creatinine.</p>",
            q: [
              Q("Can anti-GBM treatment start before confirmatory testing?", "Yes, in pulmonary-renal syndrome", ["No, never", "Only after biopsy heals", "Only in children"], "Pulmonary-renal syndrome can kill quickly from lung hemorrhage and destroy the kidneys within days. Treatment starts before confirmatory tests return because delay costs organs and lives."),
              Q("Which feature predicts a poorer anti-GBM prognosis?", "Oliguria with a very high creatinine", ["Young age", "Normal complement", "Early diagnosis"], "Oliguria with a very high creatinine means most glomeruli are already destroyed. Those patients rarely recover kidney function, so prognosis is poorer.")
            ]
          }),
          S(64, "Renal biopsy", {
            pic: "<ul><li>Diagram of a needle renal biopsy under ultrasound guidance, and photos of biopsy cores.</li></ul>",
            why: "<p>A needle removes a small core for special stains. Hold <b>antiplatelet agents</b> and <b>NOACs</b> for a few days first (timing depends on the drug), to limit bleeding.</p>",
            q: [Q("A patient needs a renal biopsy and takes apixaban. What first?", "Hold the NOAC for a few days", ["Double the dose", "Nothing", "Add aspirin"], "A renal biopsy carries a significant bleeding risk. Apixaban must be held for a few days so the blood can clot normally.")]
          })
        ],
        review: [
          Q("A 25-year-old smoker has hemoptysis, rising creatinine, RBC casts, normal C3 and no fever. Most likely?", "Goodpasture's (anti-GBM) syndrome", ["GPA", "IgA nephropathy", "Pneumonia with prerenal AKI"], "A young smoker with hemoptysis and RPGN but normal complement and no systemic symptoms fits anti-GBM disease. Vasculitis would usually bring fever and joint pain."),
          Q("Mr Green needs treatment before the biopsy is back. Which plan?", "Plasmapheresis plus prednisone and cyclophosphamide with emergent nephrology", ["Antibiotics and observe", "ACE inhibitor and discharge", "Steroids alone after a month"], "Pulmonary-renal syndrome needs urgent treatment: plasmapheresis removes the antibodies, and prednisone and cyclophosphamide stop new ones. Emergent nephrology involvement is needed while awaiting biopsy."),
          Q("Which biopsy pattern confirms anti-GBM GN?", "Linear IgG along the GBM", ["Granular deposits", "No deposits", "Mesangial IgA"], "Linear IgG along the GBM shows antibodies coating the basement membrane evenly. That confirms anti-GBM GN.")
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
              Q("Which GN is most likely to become rapidly progressive?", "Anti-GBM GN", ["IgA nephropathy", "PSGN in children", "Minimal change disease"], "Anti-GBM antibodies attack the basement membrane directly and aggressively. Most cases present as RPGN, more than any other type."),
              Q("Why is ANCA GN the most common RPGN?", "ANCA vasculitis is more common than anti-GBM disease", ["It is always rapidly progressive", "It affects only children", "It is the only crescentic GN"], "ANCA vasculitis is much more common than anti-GBM disease. So even though anti-GBM is more likely to be rapidly progressive, ANCA GN causes more cases of RPGN overall.")
            ]
          }),
          S(66, "RPGN pathology: crescents", {
            why: "<p>Common to all RPGN: proliferating glomerular <b>epithelial cells</b> (± neutrophils) form <b>crescents</b> filling Bowman space in <b>&gt;50% of glomeruli</b>; the tuft collapses. <b>Necrosis</b> → worry about <b>vasculitis</b>.</p>",
            q: [
              Q("What biopsy finding is shared by all RPGN?", "Crescents filling Bowman space", ["Normal light microscopy", "Thickened GBM only", "Mesangial IgA only"], "In RPGN, severe injury lets fibrin and cells leak into Bowman's space, where epithelial cells proliferate into a crescent shape. Crescents are the shared hallmark."),
              Q("Necrosis in the tuft or crescent suggests what?", "Vasculitis", ["Minimal change disease", "Diabetes", "Dehydration"], "Vasculitis destroys vessel walls, so it causes necrosis in the glomerular tuft or crescent. Minimal change disease and diabetes do not.")
            ]
          }),
          S(67, "Other causes of GN", {
            why: "<p><b>Hypersensitivity vasculitis</b>: a drug or foreign antigen inflames small vessels; culprits <b>PTU, hydralazine, allopurinol, minocycline</b>. Rare: Guillain-Barré, DTP vaccine, <b>serum sickness</b> (reaction to protein-containing drugs).</p>",
            q: [
              Q("Which drug is a listed cause of hypersensitivity vasculitis GN?", "Propylthiouracil (PTU)", ["Metformin", "Lisinopril", "Omeprazole"], "Propylthiouracil, hydralazine, allopurinol and minocycline can trigger hypersensitivity vasculitis. Metformin and lisinopril are not listed causes."),
              Q("What is serum sickness?", "An allergy-type reaction to medications that contain a protein or immunoglobulin", ["A bacterial infection of the blood", "A lack of serum proteins", "A reaction to sunlight"], "Serum sickness occurs when foreign proteins, like antibodies from other species, trigger immune complexes. These deposit in vessels and glomeruli, causing inflammation.")
            ]
          }),
          S(68, "Pause & Recall 2.1: match the pattern", {
            html: "<ul><li><b>Patient A</b>: visible hematuria begins on day 2 of a respiratory infection. C3 is normal. → <b>IgA nephropathy</b></li><li><b>Patient B</b>: visible hematuria begins 2–3 weeks after a skin infection. C3 is low. → <b>Infection-related (post-streptococcal) GN</b></li><li>Match the most likely pattern to each patient: infection-related GN vs IgA nephropathy.</li></ul>" + NOTE,
            why: "<p><b>Days + normal C3 = IgA</b>. <b>Weeks + low C3 = post-strep</b>.</p>",
            q: [
              Q("Hematuria on day 2 of a cold with a normal C3 suggests what?", "IgA nephropathy", ["Post-strep GN", "Anti-GBM GN", "Membranous nephropathy"], "Hematuria starting during a cold with normal complement is classic IgA nephropathy. PSGN has a latent period of weeks and low C3."),
              Q("Hematuria 3 weeks after a skin infection with a low C3 suggests what?", "Post-strep GN", ["IgA nephropathy", "Minimal change disease", "AIN"], "A latent period of weeks after a skin infection and low C3 fit post-streptococcal GN. IgA nephropathy would occur during the infection with normal C3.")
            ]
          }),
          S(69, "Pause & Recall 2.2: IgA vasculitis", {
            html: check("A 12-year-old has palpable purpura on the legs, colicky abdominal pain, hematuria, and 1.6 g/day of proteinuria.", "What is the best next clinical approach?", ["Reassure: renal disease is always mild", "Assess BP, eGFR/proteinuria; arrange renal specialist evaluation", "Treat as minimal change disease", "Exclude renal involvement if rash improves"], 1),
            why: "<p>Significant proteinuria means real kidney involvement, so it needs measuring and a specialist, not reassurance.</p>",
            q: [Q("An HSP patient's rash fades. Does that rule out kidney involvement?", "No, keep checking BP, eGFR and protein", ["Yes, the kidney always heals first", "Yes, if pain is gone", "Only if platelets are normal"], "Kidney involvement in HSP can appear or persist after the rash fades. BP, eGFR and urine protein must be followed to catch it.")]
          }),
          S(70, "Pause & Recall 2.3: red flags", {
            html: check("A 27-year-old has hemoptysis, bilateral pulmonary infiltrates, rapidly rising creatinine, and RBC casts.", "Which initial response is most appropriate?", ["Observe while treating a viral URI", "Urgent nephrology; anti-GBM/ANCA evaluation and rapid treatment planning", "Wait for a biopsy before contacting nephrology", "Begin routine outpatient ACE-inhibitor therapy only"], 1),
            why: "<p>Pulmonary-renal syndrome is an emergency: get nephrology now and test for both anti-GBM and ANCA.</p>",
            q: [Q("Why test both anti-GBM and ANCA in pulmonary-renal syndrome?", "Both cause nearly identical lung and kidney disease", ["ANCA is only for children", "Anti-GBM is never positive", "To check for strep"], "Anti-GBM disease and ANCA vasculitis both cause lung hemorrhage and RPGN. Their treatments differ, so testing both helps identify the cause quickly.")]
          })
        ],
        review: [
          Q("A biopsy shows crescents in 80% of glomeruli. What clinical course do you expect?", "Rapidly progressive renal failure over weeks", ["Slow decline over decades", "No kidney effect", "Spontaneous cure in days"], "Crescents in most glomeruli mean severe, active injury. That pattern goes with rapidly progressive renal failure over weeks."),
          Q("A patient on hydralazine develops hematuria, RBC casts and rising creatinine. What should you think?", "Drug-induced hypersensitivity vasculitis", ["IgA nephropathy", "Minimal change disease", "Kidney stone"], "Hydralazine can trigger hypersensitivity vasculitis, often ANCA-positive. New hematuria, RBC casts and rising creatinine on hydralazine suggest drug-induced vasculitic GN."),
          Q("Which statement about RPGN is right?", "Any GN can be rapidly progressive", ["Only anti-GBM causes RPGN", "RPGN never needs a biopsy", "RPGN always recovers"], "RPGN describes a rapid course, not a single disease. Any type of GN, including PSGN, IgA and lupus, can become rapidly progressive.")
        ]
      },
      /* ============================================================ 71-87 */
      {
        id: "lo8", label: "LO 3, 5-7", title: "Nephrotic syndrome: causes, labs, infection, clots, management",
        objective: "Describe the causes of nephrotic syndrome, the pathophysiologic basis of its signs and lab derangements, why patients are immunosuppressed and hypercoagulable, and general management.",
        slides: [
          S(71, "Nephrotic syndrome vs nephrotic range proteinuria", {
            why: "<p>Full syndrome: protein &gt;3 g + edema + <b>low albumin → hyperlipidemia</b>. Protein &gt;3 g <b>alone</b> still means glomerular disease (usually <b>FSGS from diabetes</b>) but is easier to manage.</p>",
            q: [Q("Nephrotic range proteinuria without low albumin, edema or high lipids most often comes from what?", "FSGS from diabetes", ["Minimal change disease", "PSGN", "IgA vasculitis"], "Diabetic kidney disease can cause FSGS and heavy proteinuria that builds slowly. The body adapts, so albumin may stay near normal without the full nephrotic syndrome.")]
          }),
          S(72, "Nephrotic range protein in GN; why lipids rise", {
            why: "<p>Some GN reaches nephrotic-range protein, but RBCs and RBC casts say <b>GN, not nephrotic syndrome</b>. Hyperlipidemia is the liver's attempt to <b>preserve oncotic pressure</b>.</p>",
            q: [
              Q("A patient has 4 g/day protein with RBC casts. How should it be classified?", "Glomerulonephritis, not nephrotic syndrome", ["Nephrotic syndrome", "Tubular disease", "Normal"], "Even with nephrotic-range protein, RBC casts show active inflammation. That makes it glomerulonephritis, not nephrotic syndrome."),
              Q("Why do nephrotic patients develop hyperlipidemia?", "The liver makes lipids to preserve vascular oncotic pressure", ["They eat more fat", "Lipids are filtered back in", "Thyroid failure"], "Low albumin lowers oncotic pressure, so the liver makes more proteins, including lipoproteins. That raises cholesterol and triglycerides.")
            ]
          }),
          S(73, "Nephrotic syndrome etiologies", {
            why: "<p><b>A third systemic</b>: DM, amyloidosis, SLE, HIV, HCV. <b>Two thirds idiopathic</b>: <b>minimal change, membranous, FSGS</b>.</p>",
            q: [Q("Which systemic diseases cause nephrotic syndrome?", "Diabetes, amyloidosis and SLE", ["Asthma, gout and migraine", "Hypothyroidism and anemia", "Strep throat and impetigo"], "Diabetes, amyloidosis and lupus are systemic diseases that damage the glomerular filter. Together they cause about a third of nephrotic syndrome.")]
          }),
          S(74, "Amyloidosis", {
            why: "<p>Misfolded protein → amyloid fibers mostly in <b>heart and kidney</b>. <b>AL</b> = multiple myeloma; <b>AA</b> = chronic inflammation (RA, IBD, chronic infection); inherited/wild-type <b>ATTR</b>.</p>",
            q: [
              Q("Which amyloid type comes with multiple myeloma?", "AL", ["AA", "ATTR wild-type", "Beta-2 microglobulin only"], "In multiple myeloma, plasma cells make excess light chains that misfold into AL amyloid fibers. These deposit in the kidney and heart."),
              Q("Which amyloid type comes with rheumatoid arthritis or IBD?", "AA", ["AL", "ATTR", "None"], "Chronic inflammation, like rheumatoid arthritis or IBD, raises serum amyloid A protein. It misfolds into AA amyloid, which deposits in the kidney.")
            ]
          }),
          S(75, "Diabetic nephropathy", {
            why: "<p>A <b>microvascular</b> complication of DM, more often in type 1 than type 2 after many years. Diabetics also get <b>papillary necrosis</b> and <b>chronic interstitial nephritis</b>.</p>",
            q: [Q("What kind of diabetic complication is diabetic nephropathy?", "Microvascular", ["Macrovascular", "Infectious", "Autoimmune"], "High glucose damages small vessels, including those in the retina, nerves and glomeruli. Diabetic nephropathy is a microvascular complication.")]
          }),
          S(76, "HIVAN, SLE and hepatitis C", {
            why: "<p><b>HIVAN</b>: mostly young Black men, IV drug use. <b>SLE</b>: kidney disease is common; monitor closely, it can worsen <b>silently</b> as serologic activity rises. <b>Hepatitis C</b> also causes ESRD.</p>",
            q: [Q("Why must SLE patients be monitored closely for kidney disease?", "Mild disease can worsen without symptoms when lupus activity rises", ["Lupus never affects the kidney", "Kidney disease always hurts", "Only children get lupus nephritis"], "Lupus nephritis can worsen without symptoms when lupus becomes active. Regular urine and kidney function checks catch it early.")]
          }),
          S(77, "Nephrotic S/S: fluid", {
            why: "<p>Abdominal fullness (<b>ascites</b>); dyspnea (pulmonary edema, <b>pleural effusions</b>, ascites pushing the diaphragm); <b>dependent edema → generalized</b> when albumin falls. Why: low oncotic pressure lets fluid leave vessels.</p>",
            q: [Q("Why does edema develop in nephrotic syndrome?", "Low albumin lowers oncotic pressure so fluid leaves the vessels", ["High albumin pulls fluid out", "Heart failure always", "Excess water intake"], "Albumin holds fluid inside blood vessels by oncotic pressure. When it is lost in the urine, fluid leaks into tissues, causing edema.")]
          }),
          S(78, "Nephrotic S/S: infection and clots", {
            why: "<p>More infections from urinary loss of <b>immunoglobulins and complement</b>; <b>pneumococcus</b> → vaccinate. <b>Hypercoagulable</b>, especially <b>membranous</b>: DVT and <b>renal vein thrombosis</b> (flank pain, hematuria, AKI).</p>",
            q: [
              Q("Which vaccine matters most in nephrotic syndrome?", "Pneumococcal", ["Rabies", "Yellow fever", "Cholera"], "Nephrotic patients lose immunoglobulins and complement in the urine, making them prone to pneumococcal infections. Pneumococcal vaccination protects them."),
              Q("Which nephrotic disease is most prone to clots?", "Membranous nephropathy", ["Minimal change disease", "PSGN", "IgA nephropathy"], "Nephrotic syndrome loses anticoagulant proteins like antithrombin in the urine. Membranous nephropathy has the highest risk of clots, especially renal vein thrombosis.")
            ]
          }),
          S(79, "Nephrotic S/S: malnutrition, vitamins, TFTs", {
            why: "<p><b>Protein-calorie malnutrition</b> (more lost than eaten), hidden by edema weight. <b>Vitamin deficiencies</b> (binding proteins lost). <b>Abnormal TFTs</b> from lost thyroxine-binding protein, usually <b>euthyroid</b>.</p>",
            q: [Q("A nephrotic patient has abnormal TFTs. Is she usually hypothyroid?", "No, usually euthyroid", ["Yes, always", "She is hyperthyroid", "TFTs are never abnormal"], "Nephrotic patients lose thyroid-binding globulin in the urine, so total thyroid hormone levels look low. The free hormone is usually normal, so most are euthyroid.")]
          }),
          S(80, "Lab derangements: albumin and lipids", {
            why: "<p>Low albumin and serum proteins. The liver ramps up lipid production to keep oncotic pressure and <b>VLDL clearance falls</b> → with inflammation, <b>accelerated CAD</b>.</p>",
            q: [Q("Why do nephrotic patients get accelerated CAD?", "Hyperlipidemia plus inflammation from the underlying disease", ["Low cholesterol", "Too much albumin", "Kidney stones"], "High lipids and inflammation from the underlying disease damage artery walls. That accelerates coronary artery disease in nephrotic syndrome.")]
          }),
          S(81, "Lab derangements: vitamins, ESR, calcium", {
            why: "<p>Fat-soluble <b>vitamin D</b>, zinc and copper low and frequent infections (binding proteins and immunoglobulins lost). <b>High ESR</b> (more fibrinogen). <b>Low total calcium</b> (less albumin), <b>ionized calcium OK</b>.</p>",
            q: [
              Q("Why is the ESR high in nephrotic syndrome?", "Fibrinogen is increased", ["Red cells are destroyed", "Platelets are high", "Albumin is high"], "The liver makes more fibrinogen and other proteins in nephrotic syndrome. Fibrinogen makes red cells stack and settle faster, raising the ESR."),
              Q("A nephrotic patient has a low total calcium. What is the ionized calcium?", "Normal", ["Low", "High", "Unmeasurable"], "Low albumin lowers total calcium because less is bound. The free, ionized calcium stays normal.")
            ]
          }),
          S(82, "Lab derangements: urinalysis", {
            why: "<p>The nephrotic UA is <b>bland</b>: no cells, no casts, just protein (nephrotic range on 24-hour collection). Marked lipids → <b>oval fat bodies</b> (lipid in sloughed tubular cells).</p>",
            q: [Q("What are oval fat bodies?", "Lipid-filled sloughed tubular cells seen with marked hyperlipidemia", ["Red cell casts", "Bacteria", "Uric acid crystals"], "In marked hyperlipidemia, tubular cells absorb filtered lipid and slough off into the urine. Under the microscope they look like oval fat bodies, sometimes with a Maltese cross.")]
          }),
          S(83, "Nephrotic workup", {
            why: "<p>If the cause isn't clear: <b>ANA</b>, <b>complement</b> (C3/C4, total), <b>SPEP/UPEP</b>, syphilis (VDRL/RPR), hepatitis B and C, cryoglobulins. <b>Biopsy in almost all idiopathic</b> nephrotic syndrome.</p>",
            q: [Q("Which infection tests belong in a nephrotic workup?", "Syphilis, hepatitis B and C, and cryoglobulins", ["Strep throat swab only", "Influenza swab", "Stool culture"], "Syphilis, hepatitis B and C and cryoglobulinemia can all cause nephrotic syndrome. Testing for them finds treatable secondary causes.")]
          }),
          S(84, "Management: diet, edema, lipids", {
            why: "<p><b>Salt restriction</b> is essential. Diuretics: loops and thiazides are <b>protein bound</b> → <b>larger doses</b>. Protein restriction rarely. Lipids: diet and exercise help little → <b>aggressive statins</b>.</p>",
            q: [
              Q("Why do nephrotic patients need bigger diuretic doses?", "Loops and thiazides are protein bound and albumin is low", ["They excrete diuretics in bile", "Their kidneys are absent", "They are allergic"], "Loop and thiazide diuretics travel bound to albumin to reach the kidney. With low albumin, less drug is delivered, so higher doses are needed."),
              Q("How is hyperlipidemia treated in nephrotic syndrome?", "Aggressive statins", ["Diet alone", "No treatment", "Fish oil alone"], "Nephrotic hyperlipidemia is driven by protein loss, so diet helps little. Aggressive statins lower the cardiovascular risk.")
            ]
          }),
          S(85, "Management: hypercoagulable state", {
            why: "<p>Significant when <b>albumin &lt;2 g/dL</b>; prone to <b>renal vein thrombosis</b>, especially membranous; plus the usual causes of clots (immobility, surgery, cancer, estrogen: standard teaching).</p>",
            q: [Q("Below what albumin is nephrotic hypercoagulability significant?", "2 g/dL", ["4 g/dL", "3.5 g/dL", "5 g/dL"], "When albumin falls below 2 g/dL, protein loss is severe enough to lose anticoagulant proteins and raise clot risk. The deck uses that threshold.")]
          }),
          S(86, "Management: anticoagulation", {
            why: "<p>After a clot: anticoagulate <b>3-6 months at minimum or until the nephrotic syndrome is controlled, whichever is longer</b>. <b>Renal vein thrombosis</b> or recurrent clots: <b>indefinite</b>. High risk new nephrotics: consider <b>prophylaxis</b> for the first six months.</p>",
            q: [
              Q("How long is anticoagulation after renal vein thrombosis in nephrotic syndrome?", "Indefinitely", ["Two weeks", "One month", "Until discharge"], "Renal vein thrombosis carries the highest risk of recurrence. Anticoagulation is continued indefinitely after it."),
              Q("A new nephrotic patient is at high clot risk but hasn't clotted. What should you consider?", "Prophylactic anticoagulation in the first six months", ["Nothing", "Aspirin after a clot only", "Vitamin K"], "The risk of clots is highest in the first six months of nephrotic syndrome. Prophylactic anticoagulation may be considered in high-risk patients.")
            ]
          }),
          S(87, "The filtration barrier (review)", {
            pic: "<ul><li>Panels: A. kidney, B. glomerulus, C. glomerular capillary, D. filtration barrier with endothelium, basement membrane and podocyte foot processes.</li></ul>",
            why: "<p>Next up are the three nephrotic diseases, each named for where it hurts the barrier: <b>foot processes</b> (minimal change), <b>GBM</b> (membranous), <b>lost podocytes</b> (FSGS).</p>",
            q: [Q("Which barrier layer do the three idiopathic nephrotic diseases all injure?", "The podocyte", ["The tubule", "The mesangium only", "The renal artery"], "Minimal change disease, membranous nephropathy and FSGS all injure the podocyte. Podocyte damage opens the filter to protein, causing nephrotic syndrome.")]
          })
        ],
        review: [
          Q("A patient has 7 g/day protein, albumin 1.8, marked leg edema and high LDL. Which pair of mechanisms explains this?", "Low oncotic pressure with Na retention, and altered lipid synthesis and clearance", ["Red cell destruction and hemoglobin filtration", "Excess albumin synthesis and faster lipid clearance", "Water loss from all nephrons"], "Heavy protein loss lowers albumin and oncotic pressure, and the kidney retains sodium, causing edema. The liver makes more lipids and clearance falls, raising LDL."),
          Q("A nephrotic patient on anticoagulation for a DVT gets remission at 2 months. When can anticoagulation stop?", "After at least 3-6 months", ["Now", "After 2 weeks", "Never"], "Anticoagulation for a clot in nephrotic syndrome runs at least 3-6 months, or until the nephrotic syndrome is controlled, whichever is longer. Remission at 2 months does not cut the minimum course short."),
          Q("A nephrotic child gets spontaneous bacterial peritonitis. Why was she at risk?", "Immunoglobulins and complement were lost in her urine", ["She had a kidney stone", "She was dehydrated", "She took antibiotics"], "Nephrotic syndrome loses immunoglobulins and complement in the urine, weakening defense against encapsulated bacteria like pneumococcus. Ascites gives them a place to grow, causing spontaneous bacterial peritonitis.")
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
              Q("Why is it called minimal change disease?", "Light microscopy looks normal", ["It causes only minimal protein loss", "It affects few patients", "It needs minimal treatment"], "In minimal change disease, the glomeruli look normal under the light microscope. The only change, flattened podocyte foot processes, shows up on electron microscopy."),
              Q("Why is minimal change disease usually reversible?", "The injury is functional and doesn't scar", ["Podocytes regrow overnight", "It's a virus that clears", "It only affects one kidney"], "Minimal change disease injures podocyte function without scarring or losing podocytes. Once the injury stops, the foot processes recover, so it is usually reversible.")
            ]
          }),
          S(89, "Minimal change disease: who", {
            why: "<p>Most <b>childhood</b> nephrotic syndrome (under 10) and a smaller share of adult cases; boys more in children. Idiopathic, after a URI, <b>paraneoplastic (Hodgkin lymphoma)</b>, or <b>NSAIDs</b>.</p>",
            q: [
              Q("Which lymphoma is associated with minimal change disease?", "Hodgkin lymphoma", ["Burkitt lymphoma", "MALT lymphoma", "Mycosis fungoides"], "Hodgkin lymphoma cells release cytokines that injure podocytes, causing minimal change disease as a paraneoplastic effect. Treating the lymphoma often resolves it."),
              Q("Which drug class can cause minimal change disease?", "NSAIDs", ["Beta blockers", "Statins", "Insulin"], "NSAIDs can trigger minimal change disease, often together with interstitial nephritis. Stopping the NSAID usually reverses it.")
            ]
          }),
          S(90, "Minimal change disease: picture", {
            why: "<p>Full nephrotic syndrome: infections (<b>gram-positive</b>), clots, severe lipids, malnutrition; AKI rare. <b>More hematuria and HTN = poorer prognosis.</b> Biopsy tissue looks almost normal with little immune deposit.</p>",
            q: [Q("Which features worsen the prognosis of minimal change disease?", "More hematuria and hypertension", ["Young age", "Rapid steroid response", "Normal light microscopy"], "Minimal change disease is classically pure nephrotic. More hematuria and hypertension suggest a different or more serious lesion, which worsens the prognosis.")]
          }),
          S(91, "Minimal change disease: treatment", {
            why: "<p><b>Prednisone</b> is the drug of choice, continued for weeks after remission; adults need longer. Some become <b>steroid resistant</b>. Most adults <b>relapse</b> and need more courses, but <b>ESRD is rare</b>.</p>",
            q: [
              Q("What is the drug of choice for minimal change disease?", "Prednisone", ["Cyclophosphamide", "Lisinopril alone", "Plasmapheresis"], "Minimal change disease is very responsive to steroids. Prednisone usually brings remission within weeks, especially in children."),
              Q("What is the long-term course of adult minimal change disease?", "Frequent relapses but ESRD is rare", ["ESRD in most", "Never relapses", "Always fatal"], "Adults with minimal change disease often relapse, but because the injury does not scar, ESRD is rare.")
            ]
          }),
          S(92, "FSGS: mechanism", {
            why: "<p>Podocyte injury causes <b>detachment and loss</b>. Podocytes <b>can't divide</b> → <b>bare GBM</b> → <b>permanent damage and scarring</b>.</p>",
            q: [Q("Why is FSGS damage permanent?", "Lost podocytes can't be replaced, leaving bare scarred GBM", ["Mesangial cells proliferate", "Immune complexes persist", "The tubules die first"], "Podocytes cannot divide, so when they detach, they are not replaced. The bare GBM scars (sclerosis), so FSGS damage is permanent.")]
          }),
          S(93, "FSGS: causes and picture", {
            why: "<p><b>Primary</b>: circulating antibodies. <b>Secondary</b>: <b>DM, HIV, VUR</b>, prior glomerular injury, <b>massive obesity</b>. Common in <b>Black patients</b>. Nephrotic <b>with nephritic features</b>: most have microscopic hematuria, many HTN.</p>",
            q: [
              Q("Which is a secondary cause of FSGS?", "Massive obesity", ["Hodgkin lymphoma", "Celiac disease", "Strep pharyngitis"], "Massive obesity raises glomerular pressure and filtration, overworking podocytes until they detach. Diabetes, HIV and reflux cause secondary FSGS the same way."),
              Q("Which nephritic features are common in FSGS?", "Microscopic hematuria and hypertension", ["RBC casts and low C3", "Hemoptysis", "Palpable purpura"], "FSGS often shows microscopic hematuria and hypertension along with heavy proteinuria. That mix of nephrotic and nephritic features is common in FSGS.")
            ]
          }),
          S(94, "Primary FSGS", {
            why: "<p>Biopsy: <b>segmental sclerosis and collapse</b> in some glomeruli. Primary FSGS: <b>rapid decline</b>, more likely full nephrotic syndrome, best treated with <b>high-dose steroids</b> then a long taper (about half remit).</p>",
            q: [Q("How is primary FSGS treated?", "High-dose steroids followed by a long taper", ["Weight loss only", "Antibiotics", "Observation"], "Primary FSGS is driven by circulating factors that injure podocytes, so it is treated with high-dose steroids and a long taper. About half respond.")]
          }),
          S(95, "Secondary FSGS", {
            why: "<p>Commonly <b>diabetes</b>. <b>Gradual</b> decline over years; protein may reach nephrotic levels but rarely the full syndrome with dyslipidemia. Treat with <b>supportive care, weight loss, ACE inhibitor or ARB</b>.</p>",
            q: [Q("How is secondary FSGS treated?", "Supportive care, weight loss and an ACE inhibitor or ARB", ["High-dose steroids", "Plasmapheresis", "Cyclophosphamide"], "Secondary FSGS comes from overwork, like obesity or diabetes, not an immune attack, so steroids do not help. Treating the cause, weight loss and an ACE inhibitor or ARB lower glomerular pressure.")]
          }),
          S(96, "Membranous nephropathy: who", {
            why: "<p>A common cause of primary nephrotic syndrome in adults over 30; the <b>leading cause in non-diabetic adults</b>; peaks at <b>50-70</b>.</p>",
            q: [Q("What is the leading cause of nephrotic syndrome in non-diabetic adults?", "Membranous nephropathy", ["Minimal change disease", "FSGS", "IgA nephropathy"], "Membranous nephropathy is the leading cause of nephrotic syndrome in non-diabetic adults, usually over 30. Minimal change is the main cause in children.")]
          }),
          S(97, "Membranous: mechanism", {
            why: "<p><b>Primary</b> (most): autoantibody to the <b>PLA2 receptor</b> on podocytes → immune attack → GBM damage. Immune complexes in capillary walls, <b>thickened GBM</b>, <b>no hypercellularity</b>.</p>",
            q: [
              Q("What do autoantibodies target in primary membranous nephropathy?", "The phospholipase A2 receptor (PLA2R) on podocytes", ["Type IV collagen", "dsDNA", "Neutrophil granules"], "In primary membranous, autoantibodies attack the PLA2 receptor on podocytes. Immune complexes form under the podocytes, damaging the filter."),
              Q("What does membranous look like on biopsy?", "Thickened GBM with immune deposits and no hypercellularity", ["Crescents", "Normal light microscopy", "Mesangial IgA"], "Immune deposits beneath the podocytes thicken the GBM without inflammatory cells. So membranous shows a thick capillary wall but no hypercellularity.")
            ]
          }),
          S(98, "Membranous: secondary causes", {
            why: "<p><b>Malignancy</b> (lung, GI); <b>infection</b> (HBV, endocarditis, syphilis); <b>autoimmune</b> (SLE, thyroiditis, MCTD); <b>drugs</b> (NSAIDs, captopril, gold, penicillamine).</p>",
            q: [Q("Which drug can cause membranous nephropathy?", "Penicillamine", ["Metformin", "Amlodipine", "Furosemide"], "Penicillamine, gold, captopril and NSAIDs can trigger membranous nephropathy, probably by changing antigens or immune responses. Metformin and amlodipine are not linked.")]
          }),
          S(99, "Membranous: picture and diagnosis", {
            why: "<p><b>Insidious</b> nephrotic syndrome; AKI rare; most have <b>normal BP and GFR</b>. <b>Serum anti-PLA2R</b> can make the diagnosis <b>without a biopsy</b> in a suggestive case.</p>",
            q: [Q("How can membranous be diagnosed without a biopsy?", "A positive serum anti-PLA2R antibody in a suggestive case", ["A high serum IgA", "A low C3", "A positive ASO titer"], "Anti-PLA2R antibodies are highly specific for primary membranous nephropathy. In a typical nephrotic adult, a positive test can make the diagnosis without a biopsy.")]
          }),
          S(100, "Membranous: cancer, clots, treatment", {
            why: "<p>Over 50: more <b>neoplasms</b> → age-appropriate <b>screening</b>; more <b>renal vein thrombosis</b>. Risk-stratify by 24-hour protein and creatinine clearance: low risk = <b>ACEI/ARB</b>, follow protein, treat BP and lipids; moderate/high = <b>± immunosuppression</b>.</p>",
            q: [
              Q("A 62-year-old has new membranous nephropathy. What should you make sure is done?", "Age-appropriate cancer screening", ["Strep culture", "VCUG", "Bone marrow biopsy in all"], "Adults over 50 with membranous nephropathy have a higher rate of cancers, which can cause secondary membranous. So age-appropriate cancer screening must be up to date."),
              Q("How is low-risk membranous nephropathy treated?", "ACE inhibitor or ARB with BP and lipid control", ["Cyclophosphamide", "Plasmapheresis", "Nephrectomy"], "Low-risk membranous often remits on its own. An ACE inhibitor or ARB with BP and lipid control reduces protein, saving immunosuppression for higher-risk cases.")
            ]
          }),
          S(101, "Same presentation, three patterns of injury", {
            pic: "<ul><li>All three can cause nephrotic syndrome: heavy proteinuria, low serum albumin, and edema.</li><li><b>Minimal change disease</b>: foot processes flatten. Often presents in children and responds to steroids.</li><li><b>Membranous nephropathy</b>: deposits beneath podocytes; capillary walls thicken (GBM thickened). Anti-PLA2R antibodies are a clue in adults.</li><li><b>FSGS</b>: podocyte loss exposes the GBM (detached podocyte, exposed GBM). This injury can lead to scarring in part of the glomerular tuft.</li></ul>",
            why: "<p>One picture, three diseases: <b>flatten</b> (MCD), <b>deposit and thicken</b> (membranous), <b>lose and scar</b> (FSGS).</p>",
            q: [
              Q("Which nephrotic disease exposes bare GBM?", "FSGS", ["Minimal change disease", "Membranous nephropathy", "IgA nephropathy"], "In FSGS, podocytes detach and are lost, leaving bare segments of GBM. Those bare areas scar."),
              Q("Which nephrotic disease puts deposits beneath the podocytes?", "Membranous nephropathy", ["Minimal change disease", "FSGS", "PSGN"], "In membranous nephropathy, immune deposits form beneath the podocytes, on the outer side of the GBM (subepithelial). That thickens the capillary wall.")
            ]
          }),
          S(102, "Pause & Recall 3.1: clinical pattern", {
            html: check("A patient has 7 g/day proteinuria, albumin 1.8 g/dL, marked leg edema, and elevated LDL cholesterol.", "Which pair of mechanisms best explains the findings?", ["Low oncotic pressure/renal Na+ retention; altered lipid synthesis and clearance", "Primary RBC destruction; impaired filtration of hemoglobin", "Excess albumin synthesis; enhanced lipoprotein clearance", "Water loss from all nephrons; no plasma protein changes"], 0),
            why: "<p>Edema from low oncotic pressure and sodium retention; lipids from more hepatic synthesis and less clearance.</p>",
            q: [Q("Lipoprotein clearance in nephrotic syndrome is what?", "Decreased", ["Increased", "Unchanged", "Zero"], "In nephrotic syndrome, the liver makes more lipoproteins and their clearance falls, partly from lost lipoprotein lipase activity. Both raise lipid levels.")]
          }),
          S(103, "Pause & Recall 3.2: match the clue", {
            html: "<ul><li>A. Child with edema; light microscopy near normal; foot-process effacement on electron microscopy → <b>Minimal change disease</b></li><li>B. Adult with anti-PLA2R antibodies and immune deposits causing capillary wall thickening → <b>Membranous nephropathy</b></li><li>C. Adult with marked obesity, proteinuria and focal/segmental glomerular scars → <b>FSGS</b></li></ul>" + NOTE,
            why: "<p>Normal light microscopy = MCD; anti-PLA2R = membranous; obesity + segmental scars = (secondary) FSGS.</p>",
            q: [
              Q("An adult with marked obesity has proteinuria and segmental glomerular scars. Which disease?", "FSGS", ["Minimal change disease", "Membranous nephropathy", "PSGN"], "Massive obesity overworks the glomeruli, causing podocyte loss and segmental scars. That is secondary FSGS."),
              Q("A child's biopsy has near-normal light microscopy and foot-process effacement on EM. Which disease?", "Minimal change disease", ["FSGS", "Membranous nephropathy", "Anti-GBM GN"], "A child with nephrotic syndrome, normal light microscopy and foot process effacement on EM has minimal change disease. It is the most common cause in children.")
            ]
          }),
          S(104, "Pause & Recall 3.3: new change", {
            html: check("A patient with membranous nephropathy and severe nephrotic syndrome develops acute flank pain, hematuria, and a rise in creatinine.", "Which complication deserves urgent consideration?", ["Renal vein thrombosis", "Uncomplicated cystitis only", "Benign renal cyst", "Post-streptococcal GN"], 0),
            why: "<p>Membranous + severe nephrotic syndrome is the highest clot risk; flank pain, hematuria and AKI are the renal vein thrombosis triad.</p>",
            q: [Q("Which triad suggests renal vein thrombosis in a nephrotic patient?", "Flank pain, hematuria and AKI", ["Fever, rash and eosinophilia", "Hemoptysis, infiltrates and anemia", "Purpura, arthritis and abdominal pain"], "A clot in the renal vein blocks outflow, congesting and swelling the kidney. That causes flank pain, hematuria and a sudden rise in creatinine.")]
          })
        ],
        review: [
          Q("A 5-year-old with nephrotic syndrome responds to prednisone in 3 weeks. Most likely biopsy if done?", "Normal light microscopy with foot-process effacement on EM", ["Crescents", "Linear IgG", "Mesangial IgA"], "A young child whose nephrotic syndrome responds to steroids in weeks almost certainly has minimal change disease. Biopsy would show normal light microscopy with effacement on EM."),
          Q("A 58-year-old with nephrotic syndrome and normal BP is anti-PLA2R positive. What else should you think about?", "Cancer screening and renal vein thrombosis risk", ["Strep infection", "Vesicoureteral reflux", "Kidney stones"], "A positive anti-PLA2R in an older adult means membranous nephropathy. It raises the risk of cancer and renal vein thrombosis, so both must be considered."),
          Q("Why does primary FSGS have a worse outlook than minimal change disease?", "Podocytes are lost and the glomerulus scars", ["It never causes proteinuria", "It always affects children", "It is an infection"], "In FSGS, podocytes are lost and the glomerulus scars, which is permanent. Minimal change disease does not scar, so it recovers.")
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
            q: [Q("Tubulointerstitial disease is disease of which part of the nephron?", "Everything outside the glomerulus", ["Only the glomerulus", "Only Bowman's capsule", "Only the renal artery"], "Tubulointerstitial disease affects the parts of the nephron outside the glomerulus: the tubules and the interstitial tissue around them.")]
          }),
          S(106, "Acute vs chronic tubulointerstitial disease", {
            why: "<p><b>Acute (AIN)</b>: toxins and ischemia; interstitial <b>edema</b>, PMN infiltrate, tubular necrosis. <b>Chronic</b>: acute or progressive insult; <b>interstitial fibrosis and tubular atrophy</b>.</p>",
            q: [Q("Which histology fits acute interstitial nephritis?", "Interstitial edema with inflammatory infiltrate and tubular necrosis", ["Interstitial fibrosis and tubular atrophy", "Crescents in Bowman space", "Foot process effacement"], "AIN is an acute inflammatory reaction, so it shows interstitial edema, inflammatory cells and tubular injury. Fibrosis and tubular atrophy belong to chronic disease.")]
          }),
          S(107, "AIN etiologies", {
            why: "<p><b>Drugs</b> cause most AIN; then autoimmune/systemic disease, infection, idiopathic.</p>",
            q: [Q("What causes most acute interstitial nephritis?", "Drugs", ["Infection", "Autoimmune disease", "Unknown causes"], "Drugs cause about 70-75% of acute interstitial nephritis through allergic reactions in the kidney. Autoimmune disease and infection cause fewer cases.")]
          }),
          S(108, "AIN: drug classes", {
            why: "<p>Any drug can do it. Top: <b>antibiotics</b> (PCN, cephalosporins, sulfa, quinolones), <b>PPIs</b> (pantoprazole/Protonix, lansoprazole/Prevacid, esomeprazole/Nexium, omeprazole, rabeprazole/Aciphex), <b>NSAIDs</b>; also diuretics, allopurinol, anticonvulsants, H2 blockers, mesalamine.</p>",
            q: [
              Q("Which drug class causes the most drug-induced AIN?", "Antibiotics", ["PPIs", "NSAIDs", "Statins"], "Antibiotics cause about half of drug-induced AIN, especially penicillins, cephalosporins, sulfa drugs and quinolones. PPIs and NSAIDs are next."),
              Q("Esomeprazole (Nexium) can cause which kidney problem?", "Acute interstitial nephritis", ["Minimal change disease", "PSGN", "ADPKD"], "PPIs like esomeprazole are a major cause of AIN, often with a slow, subtle onset. They are not linked to minimal change or PSGN.")
            ]
          }),
          S(109, "AIN: non-drug causes", {
            why: "<p>Immunologic (lupus, sarcoidosis, ANCA vasculitis); infections: bacterial (<b>with obstruction or reflux</b>), viral (CMV, hantavirus, HIV, HBV), fungal (histoplasmosis), parasitic; <b>acute transplant rejection</b>.</p>",
            q: [Q("When does a bacterial infection cause AIN?", "When accompanied by obstruction or reflux", ["Always with any UTI", "Only with strep throat", "Never"], "Bacteria can inflame the kidney interstitium only if urine backs up, from obstruction or reflux. A simple bladder infection does not cause AIN.")]
          }),
          S(110, "Drug-induced AIN: timing", {
            why: "<p>Usually <b>7-14 days</b> after exposure (days if previously sensitized). <b>NSAIDs and PPIs are the exception</b>: weeks to months.</p>",
            q: [
              Q("When does typical drug-induced AIN appear?", "7-14 days after exposure", ["Within an hour", "After years", "Only after stopping the drug"], "Drug-induced AIN is a delayed hypersensitivity reaction, so it usually appears 7-14 days after starting the drug. It can come sooner with prior sensitization."),
              Q("Which drug classes cause AIN after weeks to months?", "NSAIDs and PPIs", ["Penicillins and cephalosporins", "Sulfa drugs", "Quinolones"], "NSAIDs and PPIs cause a slower, less allergic type of AIN. It can appear weeks to months after starting the drug.")
            ]
          }),
          S(111, "Drug-induced AIN: the allergic triad", {
            pic: "<ul><li>Photo: a diffuse red maculopapular drug rash on the legs.</li></ul>",
            why: "<p><b>Fever, rash, eosinophilia</b>: a feature of drug AIN but still uncommon overall. Most classic with <b>methicillin and other beta-lactams</b>; <b>rare with PPIs and NSAIDs</b>.</p>",
            q: [
              Q("What is the allergic triad of drug-induced AIN?", "Fever, rash and eosinophilia", ["Fever, flank pain and hematuria", "Edema, proteinuria and lipids", "Purpura, arthritis and abdominal pain"], "Fever, rash and eosinophilia are signs of an allergic hypersensitivity reaction. Together they point to drug-induced AIN, though they appear in only 10-15%."),
              Q("Which antibiotics most often give the classic allergic triad?", "Methicillin and other beta-lactams", ["Quinolones only", "Sulfa only", "Macrolides"], "Methicillin and other beta-lactam antibiotics most often produce the classic allergic triad of fever, rash and eosinophilia. Quinolones and sulfa drugs show it less often.")
            ]
          }),
          S(112, "Other AIN presentations", {
            why: "<p>Infection, autoimmune and idiopathic AIN present with the features of the <b>underlying disease</b>, not the allergic triad.</p>",
            q: [Q("How does sarcoid-related AIN usually present?", "With features of sarcoidosis, not the allergic triad", ["With fever, rash and eosinophilia", "With a strep rash", "With no kidney findings"], "AIN from sarcoidosis, infections or autoimmune disease presents with the features of the underlying disease. The allergic triad belongs to drug reactions.")]
          }),
          S(113, "AIN complication: DRESS", {
            why: "<p><b>DRESS</b> (Drug Rash with Eosinophilia and Systemic Symptoms): same drugs, same timing, but <b>systemic and potentially fatal</b>. Drug-induced AIN or the triad → <b>evaluate for DRESS</b>.</p>",
            q: [Q("Why look for DRESS in drug-induced AIN?", "It shares the drugs and timing and can be fatal", ["It always causes kidney stones", "It is the same as cystitis", "It only occurs in children"], "DRESS shares the same drugs and timing as drug-induced AIN but is a systemic reaction that can be fatal. Patients with drug-induced AIN should be checked for its signs.")]
          }),
          S(114, "AIN treatment", {
            why: "<p><b>Stop the offending drug</b> promptly or treat the underlying disease; <b>document the allergy</b>. Usually enough; if no improvement → <b>high-dose steroid</b> trial with a taper over weeks. Supportive care, including <b>dialysis</b> if needed.</p>",
            q: [
              Q("What is the first step in drug-induced AIN?", "Stop the offending drug and document the allergy", ["Start steroids before anything", "Add a second antibiotic", "Order a VCUG"], "Removing the drug stops the allergic reaction, and most patients recover. Documenting the allergy prevents re-exposure."),
              Q("When are steroids tried in AIN?", "When the patient doesn't improve after stopping the drug", ["Always first", "Never", "Only in children"], "Most AIN improves after the drug is stopped. Steroids are tried only if the patient fails to improve.")
            ]
          })
        ],
        review: [
          Q("A 58-year-old on a PPI for 8 weeks has new AKI and sterile pyuria but no rash, fever or eosinophilia. What is right?", "AIN remains possible: stop suspect drugs and evaluate the AKI", ["Normal eosinophils exclude AIN", "This is nephrotic syndrome", "Start long-term antibiotics"], "PPI-induced AIN often presents slowly without fever, rash or eosinophilia. Normal eosinophils do not rule it out, so suspect drugs should be stopped and the AKI evaluated."),
          Q("Twelve days into cephalexin, a patient has fever, rash, eosinophilia and rising creatinine. What is the diagnosis and first step?", "Drug-induced AIN: stop cephalexin", ["PSGN: start antibiotics", "Minimal change: start prednisone first", "Stone: start tamsulosin"], "Twelve days into a beta-lactam with fever, rash, eosinophilia and rising creatinine is classic drug-induced AIN. Stopping cephalexin is the first step."),
          Q("How does NSAID-induced AIN differ from beta-lactam AIN?", "Later onset and the allergic triad is rare", ["Earlier onset with high fever", "Always causes rash", "Never causes AKI"], "NSAID AIN appears weeks to months later and rarely shows the allergic triad. Beta-lactam AIN comes in 7-14 days, often with fever, rash and eosinophilia.")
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
            q: [Q("Which cause of chronic tubulointerstitial disease is infrequent in the US today?", "Heavy metals", ["Obstructive uropathy", "Vesicoureteral reflux", "Analgesics"], "Heavy metal exposure like lead and cadmium used to cause chronic tubulointerstitial disease. It is now infrequent in the US because of environmental and occupational controls.")]
          }),
          S(116, "Obstructive uropathy: causes", {
            why: "<p>Prolonged obstruction: <b>prostate disease</b>, <b>ureteral stones</b>, cervical/colon/bladder cancer, retroperitoneal tumors or <b>fibrosis</b>. Urine output <b>alternates polyuria and oliguria</b>; HTN and CKD.</p>",
            q: [Q("Which urine output pattern suggests partial obstruction?", "Alternating polyuria and oliguria", ["Constant anuria", "Constant normal output", "Only nocturia"], "In partial obstruction, urine builds up and then is released, causing swings between low and high output. Damaged tubules also cannot concentrate urine, adding to the polyuria.")]
          }),
          S(117, "Obstructive uropathy: relief", {
            pic: "<ul><li>Diagram: a ureteral stent running from the renal pelvis down the ureter into the bladder.</li></ul>",
            why: "<p><b>BPH or stones</b> → <b>Foley</b> to drain, then treat the cause. <b>Pelvic tumor</b> → urologist places a <b>ureteral stent</b> by cystoscopy to hold the ureter open while the tumor is treated.</p>",
            q: [
              Q("How is obstruction from BPH first relieved?", "Foley catheter", ["Ureteral stent", "Nephrectomy", "Lithotripsy"], "BPH blocks the urethra at the bladder outlet. A Foley catheter passes the prostate and drains the bladder, relieving the obstruction."),
              Q("How is a ureter compressed by a pelvic tumor kept open?", "Ureteral stent placed during cystoscopy", ["Foley catheter", "Diuretics", "Antibiotics"], "A pelvic tumor compresses the ureter from outside. A ureteral stent placed through cystoscopy holds it open so urine can drain.")
            ]
          }),
          S(118, "Retroperitoneal fibrosis: causes", {
            why: "<p>Ureters and retroperitoneal organs <b>encased in fibrous tissue</b>. Mostly <b>idiopathic</b>; secondary to <b>ergot derivatives, bromocriptine, beta blockers</b>, biologics, cancers (carcinoid, lymphoma, sarcoma, colorectal, breast, prostate, bladder).</p>",
            q: [Q("Which drugs are linked to retroperitoneal fibrosis?", "Ergot derivatives, bromocriptine and beta blockers", ["ACE inhibitors and statins", "PPIs and NSAIDs", "Penicillins"], "Ergot derivatives, bromocriptine and beta blockers are linked to retroperitoneal fibrosis. They may trigger fibrous tissue to form around the ureters.")]
          }),
          S(119, "Retroperitoneal fibrosis: diagnosis and treatment", {
            why: "<p>Diagnose with <b>contrast CT and CT-guided biopsy</b>. Primary: <b>steroids</b>, tamoxifen, immunosuppressants (MTX, 6-MP). Secondary: treat the underlying disease + steroids.</p>",
            q: [
              Q("How is retroperitoneal fibrosis diagnosed?", "Contrast CT and CT-guided biopsy", ["VCUG", "Urine culture", "KUB"], "Contrast CT shows the fibrous mass around the aorta and ureters. A CT-guided biopsy confirms fibrosis and rules out cancer."),
              Q("What is the mainstay for primary retroperitoneal fibrosis?", "Steroids", ["Antibiotics", "Plasmapheresis", "Lithotripsy"], "Primary retroperitoneal fibrosis is an inflammatory process. Steroids reduce the inflammation and shrink the fibrous tissue.")
            ]
          }),
          S(120, "CT: retroperitoneal fibrosis", {
            pic: "<ul><li>CT (UpToDate) of a patient with biopsy-proven retroperitoneal fibrosis: the right kidney is hydronephrotic and the left kidney is small; circumferential encasement of the aorta and vena cava by tissue (arrowheads) with attenuation similar to the psoas muscle.</li></ul>",
            why: "<p>Fibrous tissue wraps the aorta and IVC and traps the ureters → hydronephrosis on one side, a shrunken kidney on the other.</p>",
            q: [Q("What CT finding is typical of retroperitoneal fibrosis?", "Tissue encasing the aorta and IVC with hydronephrosis", ["Multiple renal cysts", "A staghorn stone", "A renal mass with calcification"], "Fibrous tissue wraps around the aorta and IVC and traps the ureters. That compresses them, causing hydronephrosis.")]
          }),
          S(121, "Vesicoureteral reflux", {
            why: "<p>Urine flows <b>retrograde</b> from bladder to kidneys on voiding (incompetent UVJ). A <b>childhood</b> disorder; most damage <b>before age 5</b>. Urine/bacteria → inflammation → <b>interstitial fibrosis</b> → can reach ESRD.</p>",
            q: [
              Q("What happens in vesicoureteral reflux?", "Urine flows backward from bladder to kidney during voiding", ["Urine can't leave the bladder", "Urine bypasses the ureter", "The kidney makes no urine"], "In vesicoureteral reflux, the valve where the ureter enters the bladder does not close. Urine flows back up to the kidney during voiding."),
              Q("Before what age does most VUR damage occur?", "5 years", ["15 years", "25 years", "50 years"], "The developing kidney is most vulnerable to scarring from reflux and infection before about age 5. Most VUR damage occurs in that window.")
            ]
          }),
          S(122, "Reflux anatomy and grades", {
            pic: "<ul><li>Left (UpToDate): normal vs refluxing ureterovesical junctions: a short intramural tunnel refluxes, a long one is normal.</li><li>Right: international classification of vesicoureteral reflux, grades I-V, from reflux into the ureter only (I) to a grossly dilated, tortuous ureter and calyces (V).</li></ul>",
            why: "<p>A <b>short tunnel</b> through the bladder wall can't close during voiding. Grades I-V rise with dilation; <b>higher grade = less likely to resolve</b>.</p>",
            q: [Q("Why does a short intramural ureter cause reflux?", "It can't be compressed closed when the bladder contracts", ["It is too narrow for urine", "It is blocked by stones", "It lacks a blood supply"], "Normally the ureter runs a long tunnel through the bladder wall, which is squeezed shut when the bladder contracts. A short tunnel cannot close, so urine refluxes.")]
          }),
          S(123, "VUR: who and when to suspect", {
            why: "<p>More in <b>white children</b> and <b>redheads</b>; boys as neonates, then <b>girls</b> after age 1. Suspect with <b>febrile UTIs</b>, <b>repeat UTIs</b>, or a <b>young adult with HTN, CKD and a history of UTIs</b>.</p>",
            q: [Q("Which young adult should make you think of old reflux?", "One with hypertension, CKD and childhood UTIs", ["One with acne", "One with a sprained ankle", "One with asthma"], "Childhood reflux with UTIs can scar the kidneys silently. Years later those scars show up as hypertension and CKD in a young adult.")]
          }),
          S(124, "VUR: VCUG and prevention", {
            why: "<p><b>VCUG</b> is the study of choice in selected patients: contrast fills the bladder, fluoroscopy watches for reflux during voiding. Therapy: keep <b>infection-free</b> (family education; high risk → <b>prophylactic TMP-SMX, amoxicillin or nitrofurantoin</b>).</p>",
            q: [
              Q("What is the study of choice for suspected VUR?", "Voiding cystourethrogram", ["Renal biopsy", "Noncontrast CT", "Serum creatinine"], "A VCUG fills the bladder with contrast and watches during voiding. It directly shows urine refluxing up the ureters."),
              Q("What is the first goal of VUR therapy?", "Keep the child infection-free", ["Immediate surgery", "High-protein diet", "Daily diuretics"], "Repeated kidney infections in reflux cause permanent scarring. So the first goal is to keep the child infection-free, often with prophylactic antibiotics.")
            ]
          }),
          S(125, "VUR: conservative vs surgery", {
            why: "<p>Children often <b>outgrow</b> VUR: the younger and the milder, the more conservative. <b>Adolescents</b> rarely resolve → consider <b>surgery</b>.</p>",
            q: [Q("Which VUR patient is most likely to need surgery?", "An adolescent with persistent reflux", ["An infant with mild reflux", "A toddler with grade I reflux", "A newborn on prophylaxis"], "Many children outgrow mild reflux as the ureter tunnel lengthens. Adolescents with persistent reflux are unlikely to outgrow it, so they may need surgery.")]
          }),
          S(126, "Analgesic nephropathy: who", {
            why: "<p>Large analgesic amounts for years, especially <b>combination pills</b> with habit-forming parts (acetaminophen with narcotics or caffeine; ASA, NSAIDs). More in <b>women</b>. Hematuria, mild protein, polyuria, <b>anemia</b>, <b>sterile pyuria</b>.</p>",
            q: [Q("Which pills are most linked to analgesic nephropathy?", "Combination analgesics with caffeine or narcotics", ["Single-dose ibuprofen", "Topical diclofenac", "Acetaminophen once a month"], "Long-term use of combination analgesics, especially with caffeine or narcotics, damages the renal papillae. That causes analgesic nephropathy.")]
          }),
          S(127, "Analgesic nephropathy: papillary necrosis", {
            pic: "<ul><li>Photo: a bisected kidney with necrotic papillae (arrows).</li></ul>",
            why: "<p>The kidney concentrates the drugs at the <b>papillary tip</b> → tubulointerstitial inflammation and <b>papillary necrosis</b> with <b>sloughing</b>. Less common now that combination pills are limited.</p>",
            q: [Q("Why does the papillary tip die in analgesic nephropathy?", "Drugs are concentrated there far above serum levels", ["It has no blood supply at all", "Bacteria collect there", "Stones form there first"], "The kidney concentrates analgesics at the papillary tip, up to 10 times serum levels. Those high levels and poor blood supply there cause papillary necrosis.")]
          }),
          S(128, "Heavy metals", {
            why: "<p><b>Lead, cadmium, mercury, bismuth</b> (rare in the US): accumulate → fibrosis and scarring. <b>HTN with hyperuricemia</b> and possibly <b>gout</b>; hypercalciuria and stones.</p>",
            q: [Q("Which findings suggest heavy-metal kidney disease?", "Hypertension with hyperuricemia and gout", ["Nephrotic syndrome with clots", "Palpable purpura", "Hemoptysis"], "Lead damages the tubules and blocks uric acid excretion. That causes hypertension, hyperuricemia and gout (saturnine gout).")]
          }),
          S(129, "Other causes of chronic TI disease", {
            why: "<p>Drugs (<b>lithium, cyclosporine, tacrolimus</b>); immunologic (SLE, Sjögren, sarcoid, vasculitis); neoplasia (myeloma, leukemia, amyloid); atheroembolic disease; metabolic (<b>hypercalcemia, K+ depletion</b>, hyperoxaluria); genetic (Alport, medullary cystic disease); Balkan and aristolochic acid nephropathy.</p>",
            q: [Q("Which psychiatric drug causes chronic tubulointerstitial disease?", "Lithium", ["Sertraline", "Bupropion", "Buspirone"], "Lithium enters tubule cells and damages them over time. That causes chronic tubulointerstitial disease and diabetes insipidus.")]
          }),
          S(130, "Chronic TI disease: general manifestations", {
            why: "<p><b>Polyuria</b> (can't concentrate) → dehydration, <b>Na wasting</b>. <b>Hyperkalemia</b> (distal tubules <b>aldosterone resistant</b>). <b>Hyperchloremic RTA</b>: less ammonia, can't acidify distally, proximal HCO3 wasting.</p>",
            q: [
              Q("Why is potassium high in chronic tubulointerstitial disease?", "The distal tubules resist aldosterone", ["Potassium intake is high", "Red cells break down", "Insulin is low"], "The damaged distal tubules do not respond to aldosterone, so they cannot secrete potassium. That causes hyperkalemia."),
              Q("Which acid-base disorder is typical?", "Hyperchloremic (normal gap) renal tubular acidosis", ["High anion gap ketoacidosis", "Metabolic alkalosis", "Respiratory alkalosis"], "Damaged tubules cannot excrete acid or reabsorb bicarbonate properly. That causes a hyperchloremic, normal gap RTA.")
            ]
          }),
          S(131, "Chronic TI disease: UA, treatment, prognosis", {
            why: "<p>UA nonspecific: protein <b>&lt;2 g/day</b> (proximal tubule can't reabsorb filtered protein), <b>broad waxy casts</b>. Treat the cause. Biopsy fibrosis predicts recovery; <b>significant fibrosis → ESRD</b>.</p>",
            q: [
              Q("Why is there mild proteinuria in chronic tubulointerstitial disease?", "The proximal tubule can't reabsorb normally filtered protein", ["The glomerulus leaks heavily", "Bacteria release protein", "The bladder wall sheds protein"], "Small proteins normally filtered are reabsorbed by the proximal tubule. When the tubule is damaged, they spill into the urine, causing mild proteinuria under 2 g/day."),
              Q("What does significant fibrosis on biopsy predict?", "Progression to ESRD", ["Full recovery", "No change ever", "Conversion to nephrotic syndrome"], "Fibrosis is permanent scarring that replaces working kidney tissue. Significant fibrosis predicts progression to ESRD.")
            ]
          })
        ],
        review: [
          Q("A 2-year-old girl has a second febrile UTI. Which chronic tubulointerstitial cause should you evaluate?", "Vesicoureteral reflux", ["Analgesic nephropathy", "Heavy metals", "Retroperitoneal fibrosis"], "Recurrent febrile UTIs in a young child suggest urine is refluxing to the kidneys. Vesicoureteral reflux should be evaluated, since repeated infections scar the kidneys."),
          Q("A painter with gout and hypertension has CKD. Which exposure should you ask about?", "Lead", ["Sunlight", "Dairy", "Caffeine"], "Old paints contain lead, which causes tubular damage, hyperuricemia with gout, and hypertension. A painter with gout, HTN and CKD should be asked about lead exposure."),
          Q("A patient with chronic tubulointerstitial disease is polyuric and dehydrated. Why?", "Damaged tubules can't concentrate urine and waste sodium", ["Too much ADH", "Heart failure", "High protein intake"], "The tubules concentrate urine and conserve sodium. When damaged, they cannot do either, so patients lose water and salt and become polyuric and dehydrated.")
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
            q: [Q("Which cystic pattern can progress to ESRD?", "Generalized cysts throughout both kidneys", ["A single simple cyst", "A cyst found at age 60 with no symptoms", "A thin-walled cyst in one kidney"], "Cysts throughout both kidneys gradually replace working tissue. That generalized pattern, as in ADPKD, can progress to ESRD.")]
          }),
          S(133, "Simple or solitary cysts", {
            why: "<p>Most common renal mass. Main concern: tell it from <b>abscess, cancer or PCKD</b>. Dialysis patients develop cysts that can harbor <b>adenocarcinoma</b>. Evaluate with US, CT (arteriography in HD patients). <b>Benign-looking → periodic re-imaging</b>; <b>suspicious → surgical exploration</b>. Benign = round, thin smooth wall, anechoic, no septa or solid parts (standard teaching).</p>",
            q: [
              Q("How is a benign-appearing renal cyst managed?", "Periodic re-evaluation", ["Immediate removal", "Biopsy of every cyst", "Antibiotics"], "Most simple cysts are benign and harmless. Periodic re-evaluation watches for changes that might suggest cancer or another process."),
              Q("Why are dialysis patients' renal cysts watched closely?", "They can harbor adenocarcinoma", ["They always rupture", "They cause stones", "They cause gout"], "Long-term dialysis patients develop acquired cystic kidney disease. These cysts can turn into adenocarcinoma, so they are watched closely.")
            ]
          }),
          S(134, "ADPKD: overview", {
            why: "<p>One of the most common inherited disorders: <b>autosomal dominant</b>, many cysts grow; about half reach <b>ESRD by 60</b>; a notable share of dialysis patients. <b>Abdominal or flank pain</b>, <b>hematuria</b>, most have <b>HTN</b>.</p>",
            q: [Q("What is the inheritance of ADPKD?", "Autosomal dominant", ["Autosomal recessive", "X-linked", "Mitochondrial"], "ADPKD is autosomal dominant, so one mutated copy is enough to cause disease. Each child of an affected parent has a 50% risk.")]
          }),
          S(135, "ADPKD: exam and diagnosis", {
            why: "<p><b>Large palpable kidneys</b>, back pain from capsular stretch. <b>Liver, spleen, pancreas cysts</b>. <b>Ultrasound is the diagnostic study of choice</b> (CT also works).</p>",
            q: [
              Q("What is the diagnostic study of choice for ADPKD?", "Ultrasound", ["Renal biopsy", "VCUG", "KUB"], "Ultrasound shows multiple cysts in both kidneys without radiation or contrast. It is the study of choice for diagnosing ADPKD."),
              Q("Where else do ADPKD patients get cysts?", "Liver, spleen and pancreas", ["Lungs", "Brain parenchyma", "Bones"], "The same genetic defect affects other ductal epithelium, so cysts form in the liver, spleen and pancreas. Liver cysts are the most common.")
            ]
          }),
          S(136, "PCKD kidney and ultrasound", {
            pic: "<ul><li>Photo: a polycystic kidney the size of a football next to an actual football.</li><li>Ultrasound of the left kidney (long axis) full of cysts.</li></ul>",
            why: "<p>Kidneys can grow as big as a football, packed with cysts: the reason for palpable masses and pain.</p>",
            q: [Q("Why do ADPKD patients have back or flank pain?", "Enlarging kidneys stretch the renal capsule", ["Stones always form", "Bladder spasm", "Vertebral fractures"], "Growing cysts enlarge the kidneys and stretch the renal capsule. That stretch causes back or flank pain.")]
          }),
          S(137, "ADPKD complications: pain and hematuria", {
            why: "<p><b>Pain</b>: infection, bleeding into a cyst, stones. <b>Hematuria</b>: fragile stretched vessels rupture; gross hematuria from cyst rupture into the pelvis, stone or UTI. <b>Recurrent hematuria → suspect cancer.</b></p>",
            q: [Q("Recurrent hematuria in ADPKD should raise concern for what?", "Cancer", ["Normal cyst growth", "Dehydration", "A simple UTI only"], "Cyst bleeding is common in ADPKD, but bleeding that keeps coming back should not be blamed on cysts automatically. Renal cell carcinoma can hide among the cysts and cause the same hematuria, so recurrent bleeding earns a cancer workup.")]
          }),
          S(138, "ADPKD complications: infection and HTN", {
            why: "<p><b>Cyst infection</b> (flank pain, fever, leukocytosis) → <b>parenteral antibiotics that penetrate cysts</b>: <b>fluoroquinolones or TMP-SMX</b>, two weeks. <b>HTN</b>: cyst ischemia activates RAAS → treat <b>aggressively</b> to slow ESRD; <b>avoid diuretics</b>.</p>",
            q: [
              Q("Which antibiotics treat an infected kidney cyst?", "Fluoroquinolones or TMP-SMX", ["Nitrofurantoin", "Fosfomycin", "Oral penicillin V"], "Kidney cysts are closed sacs, and many antibiotics cannot get through the cyst wall to reach the bacteria inside. Fluoroquinolones and TMP-SMX are lipid soluble and do get in, so they are given parenterally for two weeks. Nitrofurantoin and fosfomycin only reach useful levels in bladder urine, so they fail here."),
              Q("Why does ADPKD cause hypertension?", "Cyst-induced ischemia activates the renin-angiotensin system", ["Too much cortisol", "Excess thyroid hormone", "Pain only"], "Expanding cysts compress the small arteries around them, so nearby kidney tissue becomes ischemic. Ischemic juxtaglomerular cells sense low perfusion and release renin, and the resulting angiotensin II and aldosterone raise blood pressure. That is why hypertension often appears early, even before GFR falls.")
            ]
          }),
          S(139, "ADPKD complications: stones, aneurysms, other", {
            why: "<p><b>Stones</b>: prevent with good <b>hydration</b>. <b>Cerebral aneurysms</b> (Circle of Willis): screen only with a <b>family history</b> or symptoms (headache, nerve palsy). Others: <b>MVP</b>, aortic aneurysms, aortic valve disease.</p>",
            q: [
              Q("When is cerebral aneurysm screening recommended in ADPKD?", "With a family history or neurologic symptoms", ["For every patient yearly", "Never", "Only after dialysis starts"], "Most ADPKD patients will never have an aneurysm rupture, so scanning everyone would find many small aneurysms and lead to risky procedures with little benefit. Screening is worth it when the risk is clearly higher: a family member with an aneurysm or brain bleed, or the patient has neurologic symptoms such as a sudden severe headache."),
              Q("Which heart valve problem is associated with ADPKD?", "Mitral valve prolapse", ["Tricuspid atresia", "Pulmonic stenosis", "Ebstein anomaly"], "The genes behind ADPKD (polycystin) also affect connective tissue and vessel walls, not just kidney tubules. That weakness shows up in the heart as mitral valve prolapse and aortic valve disease, and in the brain as aneurysms (standard teaching for the mechanism).")
            ]
          }),
          S(140, "ADPKD prognosis", {
            why: "<p>Variable: some get rapid ESRD, others are never diagnosed. Poor prognosis: <b>large kidneys</b>, many <b>infections or bleeds</b>, <b>hypertension</b>, <b>male sex</b>, <b>African American</b> ethnicity.</p>",
            q: [Q("Which ADPKD patient has the worst prognosis?", "A hypertensive man with large kidneys and repeated cyst bleeds", ["A normotensive woman with small kidneys", "A patient diagnosed incidentally at 70", "A patient with no infections"], "The deck's poor prognostic signs are large kidneys, repeated infections, gross hematuria (cyst bleeds), hypertension and male sex. Big kidneys mean a large cyst burden crushing normal tissue, and hypertension plus bleeds show active damage. The other patients lack these markers, and a late incidental diagnosis means slow disease.")]
          }),
          S(141, "Pause & Recall 4.1: medication review", {
            html: check("A 58-year-old taking a PPI for 8 weeks has new AKI and sterile pyuria but no rash, fever, or eosinophilia.", "Which response is most appropriate?", ["AIN remains possible; review/stop suspect drugs and evaluate AKI", "Normal eosinophils exclude AIN", "The findings establish nephrotic syndrome", "All patients require empiric prolonged antibiotics"], 0),
            why: "<p>PPI and NSAID AIN start late and rarely show the triad, so its absence doesn't rule AIN out.</p>",
            q: [Q("Does the absence of eosinophilia rule out PPI-induced AIN?", "No", ["Yes, always", "Only in women", "Only after 2 weeks"], "The classic fever, rash and eosinophilia triad is mostly seen with beta-lactams like methicillin. PPI-induced AIN is usually quiet, with only rising creatinine and sterile pyuria. So a missing triad does not rule it out, and the right move is still to stop the suspect drug and evaluate.")]
          }),
          S(142, "Pause & Recall 4.2: pediatric follow-up", {
            html: check("A 3-year-old has had two culture-confirmed febrile UTIs. Renal ultrasound shows mild hydroureter. The most recent infection has resolved.", "Which follow-up approach best evaluates a possible underlying cause?", ["Kidney biopsy for immune deposits", "Routine annual CT in every child with a UTI", "Consider selective VCUG to evaluate vesicoureteral reflux", "Lifelong prophylactic antibiotics without risk assessment"], 2),
            why: "<p>Recurrent febrile UTIs plus hydroureter suggest reflux; VCUG is the study of choice in selected children.</p>",
            q: [Q("A toddler with two febrile UTIs has hydroureter on ultrasound. Which test looks for the cause?", "VCUG", ["Kidney biopsy", "Annual CT", "Serum IgA"], "Repeated febrile UTIs in a young child plus a dilated ureter suggest urine is flowing backward from the bladder. A voiding cystourethrogram fills the bladder with contrast and watches it during voiding, so it directly shows vesicoureteral reflux. A biopsy or CT would not show that backward flow.")]
          }),
          S(143, "Pause & Recall 4.3: beyond renal follow-up", {
            html: check("A 42-year-old with ADPKD feels well and has no neurologic symptoms. The patient's mother experienced an intracranial hemorrhage in her 40s; its cause is unclear.", "Which extra-renal risk should now be considered?", ["Intracranial aneurysm; clarify family history and discuss MRA screening", "Routine annual noncontrast head CT for every patient with ADPKD", "No additional discussion until neurologic symptoms appear", "Renal artery stenosis; order routine renal angiography"], 0),
            why: "<p>A family history of intracranial bleeding is the reason to screen for Circle of Willis aneurysms.</p>",
            q: [Q("Which imaging is used to screen an ADPKD patient with a family history of brain bleeds?", "MRA of the head", ["Annual noncontrast head CT for all", "Renal angiography", "VCUG"], "A mother with an unexplained brain bleed is the family history that makes aneurysm screening worthwhile in ADPKD. MRA images the circle of Willis without radiation or iodinated contrast, which matters in someone whose kidneys are already failing. A plain CT shows blood after a rupture, not an intact aneurysm.")]
          })
        ],
        review: [
          Q("A 35-year-old has HTN, hematuria, bilateral flank masses and a mother on dialysis. Next step?", "Renal ultrasound", ["VCUG", "Renal biopsy", "Cystoscopy"], "Hypertension, hematuria, palpable flank masses and a parent on dialysis all point to autosomal dominant polycystic kidney disease. Renal ultrasound shows the many bilateral cysts, which makes the diagnosis quickly and safely. A biopsy is unnecessary and risky in a cystic kidney, and VCUG looks for reflux, not cysts."),
          Q("An ADPKD patient's BP is 150/96. What does the deck advise?", "Treat aggressively and avoid diuretics", ["Use a thiazide first", "Leave it untreated", "Treat only if headaches"], "In ADPKD, hypertension comes from cyst ischemia turning on renin, and high pressure speeds the loss of kidney function, so it is treated aggressively, usually with an ACE inhibitor or ARB. The deck says to avoid diuretics, because shrinking volume further stimulates renin and can worsen the problem."),
          Q("An ADPKD patient has fever, flank pain and leukocytosis. Which antibiotic plan?", "Parenteral fluoroquinolone or TMP-SMX for two weeks", ["Three days of nitrofurantoin", "Single-dose fosfomycin", "No antibiotics"], "Fever, flank pain and leukocytosis in ADPKD suggest an infected cyst. Bacteria inside a cyst are protected by its wall, so only drugs that penetrate cysts work: fluoroquinolones or TMP-SMX, given parenterally and continued for two weeks. Short bladder-only drugs like nitrofurantoin or fosfomycin never reach the cyst.")
        ]
      }
    ]
  });
})();
