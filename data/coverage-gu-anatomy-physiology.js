/* Coverage map: GU Anatomy & Physiology (Palmer). Objectives verbatim from the syllabus; sub-objectives = every
   exam-testable point on the deck. Only append sub-objectives (ids are progress keys). */
(function () {
  "use strict";
  var O = QuestionsHub.O, U = QuestionsHub.U;
  QuestionsHub.lecture({
    id: "gu-anatomy-physiology", title: "GU Anatomy & Physiology", short: "Anatomy & Phys", by: "Palmer",
    decks: { "": "gu-anatomy-physiology" },
    objectives: [
      O(1, "Describe the pelvic girdle and its functions.", [
        U(1, "Pelvic girdle: basin-shaped ring of bones joining the vertebral column to the lower extremities", "2"),
        U(2, "Primary functions: bear upper-body weight sitting/standing and transfer it from the axial to the lower appendicular skeleton; muscle attachment", "2"),
        U(3, "Other functions: contain and protect pelvic viscera, exit via the perineum, support abdominopelvic viscera and the pregnant uterus", "3"),
        U(4, "Each hip bone = 3 fused bones (ilium, pubis, ischium), joined at the sacroiliac joints and pubic symphysis", "3-4, 8")
      ]),
      O(2, "Differentiate between the pelvic inlet and pelvic outlet.", [
        U(1, "Greater (false) pelvis above the pelvic brim holds abdominal organs; lesser (true) pelvis below holds bladder, uterus, rectum", "5"),
        U(2, "Pelvic inlet boundaries: sacral promontory and ala, arcuate line of the ilium, pectineal line and pubic crest", "6-7"),
        U(3, "Pelvic outlet boundaries: pubic arch, ischial tuberosities, sacrotuberous ligament, tip of the coccyx", "6"),
        U(4, "Male vs female pelvis: heart-shaped vs round inlet, pubic arch <70° vs >80°, deep/narrow vs shallow/wide", "9-10")
      ]),
      O(3, "Identify the muscles of the pelvic diaphragm.", [
        U(1, "Pelvic cavity: funnel shaped, bounded by the pelvic inlet above and the pelvic diaphragm at the outlet; what it contains", "11"),
        U(2, "Pelvic wall/floor muscles: piriformis (posterolateral wall), obturator internus (lateral wall), levator ani, coccygeus (posterior floor)", "12-13"),
        U(3, "Levator ani has three parts: puborectalis, pubococcygeus, iliococcygeus", "12"),
        U(4, "Pelvic peritoneum covers only the superior/lateral surfaces of pelvic organs; the fallopian tubes are the only opening into the peritoneal cavity", "14-17"),
        U(5, "Peritoneum filters and absorbs fluid, which is why peritoneal dialysis works", "15")
      ]),
      O(4, "Discuss the genitourinary components for males and females.", [
        U(1, "Urinary components shared by both sexes: kidneys, ureters, bladder, urethra", "18"),
        U(2, "Male genital components: testes, epididymis, vas deferens, seminal vesicles, prostate; female external genitals: labia majora/minora, vagina, clitoris", "18")
      ]),
      O(5, "Describe the structure, location, and function of each of the following: Kidney, Ureters, Urinary bladder, Urethra", [
        U(1, "Kidney location: retroperitoneal at T12-L3; size about 10-12 cm long", "19-20"),
        U(2, "Kidney coverings: perinephric fat, then renal fascia that anchors the kidney and encloses the adrenal", "19"),
        U(3, "Hilum → renal sinus; renal pelvis → major calices → minor calices, each indented by a renal papilla where urine exits", "21-22"),
        U(4, "Cortex (glomeruli, convoluted tubules) vs medulla (renal pyramids); papillae perforated by collecting ducts", "23"),
        U(5, "Kidney functions: fluid/electrolyte and pH balance, waste and drug elimination, osmolality via ADH, BP via RAAS, vitamin D activation, erythropoietin", "24"),
        U(6, "Ureters: 25-30 cm, retroperitoneal, cross the pelvic brim at the common iliac bifurcation", "25-26"),
        U(7, "Oblique entry of the ureters into the bladder forms a one-way flap valve that prevents reflux", "25"),
        U(8, "Bladder position and support: behind the pubis (retropubic space); neck held by puboprostatic/pubovesical ligaments", "27-29"),
        U(9, "Bladder wall: detrusor muscle, rugae, involuntary internal sphincter at the neck", "30-32"),
        U(10, "Trigone: smooth area between the ureteral and urethral orifices, sensitive to stretch (urge)", "30"),
        U(11, "Bladder innervation: sympathetic (storage) vs parasympathetic (emptying)", "33-35"),
        U(12, "Male urethra segments: intramural, prostatic (ejaculatory and prostatic ducts open), membranous (external sphincter, Cowper glands), spongy", "36-39"),
        U(13, "Female urethra: about 4 cm, anterior to the vagina; external orifice in the vestibule", "40-42")
      ]),
      O(6, "Discuss the components of the male reproductive system and their relationship to each other: testes, epididymis, vas (Ductus) deferens & spermatic cord, scrotum, seminal vesicles, prostate gland, bulbourethral (Cowper) glands, ejaculatory ducts, and penis.", [
        U(1, "Testes: make sperm and testosterone; descend through the inguinal canal before birth; testicular artery and pampiniform plexus", "44"),
        U(2, "Epididymis: posterior coiled tubule that stores and matures sperm; head receives efferent ductules, tail continues as the vas", "45-46"),
        U(3, "Scrotum: skin plus dartos fascia/muscle, septum and raphe; dartos contracts with cold or coitus", "47-48"),
        U(4, "Vas deferens: thick muscular, cord-like; through the inguinal canal, joins the seminal vesicle duct to form the ejaculatory duct", "49"),
        U(5, "Spermatic cord: deep ring → inguinal canal → superficial ring → scrotum; suspends the testis", "50"),
        U(6, "Spermatic cord coverings and their origins: internal spermatic (transversalis), cremasteric (internal oblique), external spermatic (external oblique)", "51"),
        U(7, "Spermatic cord contents: vas, testicular artery, artery of the vas, cremasteric artery, pampiniform plexus, genital branch of genitofemoral nerve, lymphatics", "52"),
        U(8, "Processus vaginalis closes before birth to become the tunica vaginalis", "53"),
        U(9, "Inguinal canal: about 4 cm oblique passage for the spermatic cord (round ligament in females); weak spot for hernias", "54-55"),
        U(10, "Seminal vesicles: between bladder and rectum; thick alkaline fluid (sperm energy) and coagulant", "56-57"),
        U(11, "Prostate: largest male gland, surrounds the urethra, posterior surface palpable on DRE", "58"),
        U(12, "Prostate zones: peripheral zone = most cancers; transition zone (around the urethra) = BPH", "59-60"),
        U(13, "Bulbourethral (Cowper) glands: pre-ejaculate lubrication; in the external sphincter, ducts into the spongy urethra", "61-62"),
        U(14, "Penis: root, body, glans; 2 corpora cavernosa + 1 corpus spongiosum (contains the urethra, forms the glans)", "63-64")
      ]),
      O(7, "Discuss the components of the female reproductive system and their relationship to each other: Mons pubis, labia majora, labia minora, clitoris, vestibule, bulbs of the vestibule, greater vestibular (Bartholin) glands, lesser vestibular glands, vaginal orifice, urethral orifice.", [
        U(1, "Mons pubis: fatty elevation over the pubic symphysis; grows at puberty, shrinks at menopause", "66-67"),
        U(2, "Labia majora: hair-bearing folds with fat; round ligament inserts here", "68"),
        U(3, "Labia minora: hairless folds enclosing the vestibule; form the clitoral prepuce and frenulum", "69"),
        U(4, "Clitoris: root (crura, ischiocavernosus), body, glans; made of corpora cavernosa", "70-71"),
        U(5, "Vestibule: space within the labia minora holding the vaginal, urethral and gland openings", "72"),
        U(6, "Bulbs of the vestibule: erectile tissue beside the vaginal orifice under bulbospongiosus (homolog of the penile bulb)", "73-74"),
        U(7, "Bartholin (greater vestibular) glands: posterior to the vaginal orifice, secrete lubricating mucus", "75-76, 78"),
        U(8, "Skene (lesser vestibular) glands: beside the urethral orifice, ducts open between urethral and vaginal orifices", "77-78"),
        U(9, "Orifice order front to back: clitoris → urethral orifice (2-3 cm behind it) → vaginal orifice; hymen", "79-81")
      ]),
      O(8, "Describe the renal corpuscle and its components (glomerulus and Bowman's capsule).", [
        U(1, "Nephron = renal corpuscle + renal tubule; over 1 million per kidney; GFR and eGFR (from creatinine) defined", "83-84"),
        U(2, "Glomerulus: capillary tuft in Bowman's capsule; afferent in, efferent out to the peritubular capillaries", "85"),
        U(3, "Efferent arteriole narrower than afferent, so the glomerulus is the highest-pressure capillary bed", "85"),
        U(4, "Three-layer filtration barrier: fenestrated endothelium, basement membrane, podocytes (visceral Bowman's layer)", "86-88, 92"),
        U(5, "The basement membrane determines permeability and keeps blood cells and proteins out", "87"),
        U(6, "Podocyte foot processes (pedicels) and filtration slits", "88"),
        U(7, "Mesangial cells: support, phagocytic and contractile; intra- vs extraglomerular; hyperplasia in glomerular disease", "89"),
        U(8, "Juxtaglomerular apparatus: macula densa, renin-secreting JG cells, extraglomerular mesangial cells", "90-91"),
        U(9, "Macula densa senses low NaCl in the distal tubule and signals JG cells to release renin", "91")
      ]),
      O(9, "Discuss the tubular components of the nephron.", [
        U(1, "Four tubular segments: PCT, loop of Henle (descending, ascending), DCT, collecting duct", "93"),
        U(2, "Single epithelial layer whose structure matches function", "93"),
        U(3, "PCT cells: brush border (villi) and many mitochondria for active reabsorption; loop of Henle cells have few mitochondria", "93")
      ]),
      O(10, "Describe urine formation and regulation of urine concentration.", [
        U(1, "Four steps: filtration, reabsorption, secretion, excretion, and where each happens", "94-95"),
        U(2, "Glomerular capillary pressure is 2-3 times other beds", "96"),
        U(3, "Afferent constriction lowers GFR; efferent constriction raises GFR", "96"),
        U(4, "Strong sympathetic stimulation (shock) constricts the afferent arteriole, so RBF, GFR and urine output fall", "97"),
        U(5, "Reabsorption = tubule to peritubular capillary; secretion = capillary to tubule", "98"),
        U(6, "Urine concentration depends on medullary interstitial osmolarity, ADH, and ADH action on the collecting tubules", "99"),
        U(7, "Kidneys get 20-25% of cardiac output; intrinsic (autoregulation) and extrinsic (sympathetic, hormones) control keep GFR constant", "100")
      ]),
      O(11, "Discuss the pathophysiology of the renal disorders mentioned (Nephritic and Nephrotic Syndrome, Pyelonephritis, and Nephrolithiasis).", [
        U(1, "Major categories of renal disease (glomerular, tubulointerstitial, cystic, obstructive, neoplasm, AKI, CKD, lower tract)", "101"),
        U(2, "Glomerular injury causes: immunologic (anti-GBM or immune complexes), metabolic (DM), hemodynamic (HTN), toxic, hereditary (Alport)", "102"),
        U(3, "Nephritic and nephrotic syndromes come from loss of the glomerular barrier's selectivity", "103"),
        U(4, "Pyelonephritis: infection of the renal parenchyma and pelvis; E. coli most common, then Proteus, Klebsiella, Enterobacter, Pseudomonas", "104"),
        U(5, "Ascending (incompetent vesicoureteral orifice, obstruction, neurogenic bladder) vs hematogenous (sepsis, endocarditis, immunocompromised) pyelonephritis", "105"),
        U(6, "Nephrolithiasis: third most common urinary tract disorder; five contributing factors", "106"),
        U(7, "Stones need a nidus and a supersaturated urine lacking inhibitors", "107"),
        U(8, "Stone types in order: calcium oxalate most common, then calcium phosphate, uric acid, struvite, cystine", "107")
      ])
    ]
  });
})();
