/* Coverage map: Men's Health & Pharmacology (Palmer). Objectives verbatim; sub-objectives = exam-testable points.
   The LO says "no dosages", so no sub-objective asks for a dose. Drugs by brand AND generic.
   Only append sub-objectives (ids are progress keys). */
(function () {
  "use strict";
  var O = QuestionsHub.O, U = QuestionsHub.U;
  QuestionsHub.lecture({
    id: "mens-health-pharm", title: "Men's Health & Pharmacology", short: "Men's Health", by: "Palmer",
    decks: { "": "mens-health-pharm" },
    objectives: [
      O(1, "Identify the background, pathophysiology, risk factors, clinical features, and symptoms of hypogonadism and how to differentiate between prepubertal and post-puberty onset.", [
        U(1, "Hypogonadism = fall in sperm and/or testosterone production; primary = testis disease, secondary = hypothalamus or pituitary", "3-4"),
        U(2, "HPG axis: GnRH → LH (Leydig cells, testosterone) and FSH (Sertoli cells, sperm); testosterone and inhibin B feedback", "4, 6"),
        U(3, "Three sites of secondary failure: hypothalamus (GnRH), pituitary stalk, pituitary", "6"),
        U(4, "Risk factors: obesity, type 2 DM, drugs affecting testosterone, stress, undescended testes, testicular/pituitary harm, chemo, chronic inflammation", "11"),
        U(5, "Specific signs of androgen deficiency (low libido, fewer morning erections, body hair loss, low BMD, gynecomastia, small testes) vs nonspecific ones (fatigue, depression, anemia)", "12-13"),
        U(6, "Hot flashes only with severe and rapid testosterone fall", "12"),
        U(7, "Clinical picture depends on age of onset, severity, and whether one or both testicular functions fail", "14"),
        U(8, "Prepubertal onset: failure to undergo/complete puberty (small penis and testes, no secondary sex traits, high voice, eunuchoid proportions)", "15, 17"),
        U(9, "Adult onset: energy and libido fall in days to weeks; hair, muscle and bone take years; infertility; penis does not shrink", "16-17"),
        U(10, "Gynecomastia is more likely in primary hypogonadism (high LH/FSH drive aromatase)", "17"),
        U(11, "Eunuchoid proportions (lower segment >2 cm longer than upper, arm span >5 cm over height) mean prepubertal onset, from delayed epiphyseal closure", "20-21"),
        U(12, "A normal adult exam does not rule out hypogonadism: test symptomatic men anyway", "22")
      ]),
      O(2, "Recognize the acquired disease etiologies of primary hypogonadism, and the bolded congenital abnormalities that cause primary hypogonadism.", [
        U(1, "Congenital primary causes: Klinefelter (XXY), other chromosomal abnormalities, FSH/LH receptor mutations, cryptorchidism, varicocele", "7-8"),
        U(2, "Acquired infectious causes: mumps orchitis, HIV/AIDS", "7"),
        U(3, "Acquired drug/toxin causes: glucocorticoids, ketoconazole, antineoplastics, radiation, environmental toxins", "7"),
        U(4, "Acquired structural causes: trauma, orchiectomy, torsion, autoimmune damage", "7"),
        U(5, "Chronic systemic diseases (cirrhosis, CKD, HIV) and nutritional deficiency", "7")
      ]),
      O(3, "Recall the most common congenital cause of secondary hypogonadism and recognize the acquired diseases that can cause secondary hypogonadism.", [
        U(1, "Most common congenital secondary cause: constitutional delay of growth and puberty", "9"),
        U(2, "Isolated GnRH deficiency is a diagnosis of exclusion; Kallmann syndrome (anosmia) as a GnRH deficiency", "9-10, 21"),
        U(3, "Acquired secondary causes: pituitary/sellar tumors and disease, hyperprolactinemia, opioids, glucocorticoids, systemic illness, obesity", "10, 23")
      ]),
      O(4, "Classify primary and secondary hypogonadism based on lab results; this includes being able to recall the given normal total testosterone range.", [
        U(1, "Who to test: sellar disease, high-dose glucocorticoids or opioids, HIV weight loss, ESRD/dialysis, COPD, infertility, osteoporosis in a young man, type 2 DM", "23"),
        U(2, "Total testosterone is usually enough (with LH/FSH); free testosterone only when SHBG is abnormal (obesity lowers it, aging raises it)", "24-26"),
        U(3, "Total testosterone drawn 8-10 AM, low on two occasions to diagnose", "28"),
        U(4, "Normal adult total testosterone about 300-800 ng/dL", "28"),
        U(5, "Free testosterone by analog assay is misleading; equilibrium dialysis is accurate", "29"),
        U(6, "After two low testosterones, check LH and FSH: high = primary, normal or low = secondary", "5, 30, 32"),
        U(7, "Low sperm with high FSH but normal testosterone and LH = seminiferous tubule damage only", "31"),
        U(8, "Older men: free testosterone falls more than total (SHBG rises); evaluate symptomatic older men like younger men", "26-27")
      ]),
      O(5, "Given a clinical vignette, recognize hypogonadism, construct a proper workup, and implement an appropriate treatment plan.", [
        U(1, "Evaluation algorithm: symptoms → AM total testosterone ×2 → LH/FSH → primary vs secondary branch", "33"),
        U(2, "Semen analysis for infertility; severe oligospermia in either type; poor motility points to primary", "34"),
        U(3, "Primary without a known acquired cause → karyotype for Klinefelter", "35"),
        U(4, "Secondary → pituitary testing (8 AM cortisol, prolactin, T4) and MRI if other hormone, visual-field or neuro problems", "36"),
        U(5, "Secondary hypogonadism wanting fertility → refer; hCG (LH-like) stimulates Leydig cells", "37, 58"),
        U(6, "Delayed puberty → refer to pediatric endocrinology; IM testosterone esters are the proven approach", "38"),
        U(7, "Exogenous testosterone suppresses LH and spermatogenesis, so avoid it in men wanting fertility", "58")
      ]),
      O(6, "Describe the different testosterone deficiency treatment options (name and type, no dosages), correct order of therapy, contraindications, risks/adverse effects, advantages, and disadvantages associated with testosterone supplementation.", [
        U(1, "Testosterone acts three ways: androgen receptor directly, as DHT via 5-alpha reductase, as estradiol via aromatase", "39-40"),
        U(2, "Treat only truly hypogonadal men; goal is a normal level, not above; age-related decline alone is uncertain", "41, 44"),
        U(3, "Desirable effects (sex traits, libido, muscle, bone) and undesirable ones (acne, BPH, sleep apnea, erythrocytosis)", "42"),
        U(4, "Time course: muscle, energy, sexual function in 3-6 months; full bone effect at 24 months", "43"),
        U(5, "Gels are first line; injectables more often covered by insurance; oral testosterone not used (bioavailability, hepatotoxicity); Schedule III", "44-45"),
        U(6, "Inappropriate use driven by advertising: diagnose only with symptoms plus two low AM levels", "46"),
        U(7, "Gels by brand: AndroGel (arms/shoulders), Testim (musky odor), Fortesta (thighs); Axiron solution (axillae)", "47-49"),
        U(8, "Androderm patch: arm or torso; severe rash makes many stop", "50"),
        U(9, "Preventing secondary transfer of gels (wash hands, let dry, cover, keep site dry); category X; FDA boxed warning for children's exposure", "51-52"),
        U(10, "IM cypionate and enanthate: every 1-3 weeks, but peaks and troughs cause mood and energy swings", "53"),
        U(11, "Testosterone undecanoate (Aveed): extra-long acting, POME and anaphylaxis risk, REMS program only", "54"),
        U(12, "Striant buccal (gum irritation, no longer in US), Testopel pellets (extrusion, infection, fibrosis), Natesto nasal (little transfer risk, frequent dosing, nasal side effects)", "55-57"),
        U(13, "Adverse effects: sodium retention (edema, HTN), gynecomastia, lipid changes, VTE, uncertain CV risk", "59"),
        U(14, "Contraindications: prostate cancer (nodule or high PSA → urology), breast cancer, severe LUTS, hematocrit >50%, untreated severe OSA, uncontrolled HF", "60")
      ]),
      O(7, "Recall the appropriate follow-up testing required in patients receiving testosterone supplementation.", [
        U(1, "Check testosterone 2-3 months after starting or changing a dose, then every 6-12 months", "61"),
        U(2, "Timing by product: gels vary (two levels before changing), patch peaks 6-8 h after application, IM measured midway between injections (aim mid-normal)", "61"),
        U(3, "In primary hypogonadism, normalizing LH also shows an adequate dose", "62"),
        U(4, "Follow-up list: bone density every 2 years, PSA and DRE at 3 months and 1 year, hematocrit at 3-6 months, CV risk", "62")
      ]),
      O(8, "Recall the risk factors and physiology for erectile dysfunction.", [
        U(1, "Erection needs vascular, neurologic, hormonal and psychological systems together", "65"),
        U(2, "Psychogenic erections (T11-L2), reflex erections (S2-S4), nocturnal erections (only in REM)", "66"),
        U(3, "NO → guanylate cyclase → cGMP → low smooth-muscle Ca → vasodilation (PDE-5 inhibitor pathway)", "67-68"),
        U(4, "PGE1 → adenylate cyclase → cAMP pathway (alprostadil works here, no NO needed)", "67, 105"),
        U(5, "Must-haves: arterial inflow and nitric oxide synthase; rising cavernosal pressure blocks venous outflow", "69"),
        U(6, "ED definition: consistent inability to get or keep an erection firm enough for intercourse; most common male sexual problem", "73"),
        U(7, "Risk factors: age, obesity, smoking, alcohol, sedentary life, DM, HTN, dyslipidemia, CVD, OSA, treated prostate cancer; exercise and healthy weight lower risk", "75"),
        U(8, "ED-causing drugs: SSRIs, spironolactone, clonidine, methyldopa, thiazides, ketoconazole, cimetidine", "75-76")
      ]),
      O(9, "Recall the definitions and common causes of decreased libido, premature ejaculation, and ejaculatory dysfunction and be able to summarize the treatment plan for each.", [
        U(1, "Types of male sexual dysfunction: low libido, ED, ejaculatory disorders (premature, delayed, anejaculation, retrograde)", "70-71"),
        U(2, "Causes of low libido: SSRIs, anti-androgens, 5-ARIs, opioids, alcohol and drugs, depression, relationship problems, fatigue, low testosterone", "71"),
        U(3, "Premature ejaculation definition: within about 1 minute, cannot delay, AND causes distress", "72"),
        U(4, "Testing: PE needs none; retrograde ejaculation shown by sperm in post-ejaculate urine (none = obstruction or impaired spermatogenesis)", "86"),
        U(5, "Low libido treatment: therapy, testosterone if low, treat ED/PE, lower or switch SSRI (bupropion/Wellbutrin, mirtazapine/Remeron), stop 5-ARI, rehab for alcohol", "89"),
        U(6, "PE treatment: SSRIs (paroxetine first line), lidocaine-prilocaine spray on the glans, psychotherapy, PDE-5 inhibitor if ED coexists", "90")
      ]),
      O(10, "Given a clinical vignette, analyze the history and clinical clues to give a most likely cause of erectile dysfunction.", [
        U(1, "Etiology groups of ED: vascular, neurologic, hormonal, drug-induced, psychogenic", "77"),
        U(2, "Sudden onset, situational ED with preserved spontaneous/nocturnal erections → psychogenic", "78, 81"),
        U(3, "Complete loss of nocturnal erections → neurologic or vascular cause", "81"),
        U(4, "Nonsustained erections → anxiety or venous leak", "81"),
        U(5, "Exam clues: weak pulses or femoral bruits → vascular; plaques → Peyronie; small testes, gynecomastia, hair loss → hypogonadal; absent cremasteric reflex (T11-L2) → neurologic; visual field loss → pituitary tumor", "82")
      ]),
      O(11, "Recognize an erectile dysfunction patient case, order the appropriate workup, and construct a treatment plan based on history, symptoms, and physical exam findings.", [
        U(1, "ED history: libido, sexual history, speed of onset, risk factors, relationship conflict, reversible causes; IIEF-5 questionnaire", "78-80"),
        U(2, "ED labs: fasting glucose/A1c, CBC, CMP, TSH, lipids, AM total testosterone", "83"),
        U(3, "Nocturnal penile tumescence testing separates psychogenic (normal NPT) from organic (impaired NPT)", "84"),
        U(4, "Duplex Doppler ultrasound: arterial insufficiency or venous leak; also trauma, priapism, Peyronie, PDE-5 failure; refer", "85"),
        U(5, "ED predicts CV events: screen before treating; high risk → cardiology first, intermediate → stress test", "87-88"),
        U(6, "Treatment ladder: find the cause, treat risk factors, PDE-5 inhibitor (plus testosterone if low), then VED/injection/intraurethral alprostadil, then prosthesis or revascularization", "91-92"),
        U(7, "Lifestyle: weight loss, exercise, CPAP for OSA, stop smoking, treat CV disease", "93")
      ]),
      O(12, "Recall the MOA, pharmacokinetics, patient education, adverse effects, and contraindications associated with PDE-5 inhibitors.", [
        U(1, "PDE-5 inhibitors are first line (effective, easy, well tolerated)", "94"),
        U(2, "MOA: block breakdown of cGMP, so cGMP builds up; still need sexual stimulation", "94, 97"),
        U(3, "Names: sildenafil (Viagra), tadalafil (Cialis), vardenafil (Levitra, Staxyn), avanafil (Stendra)", "95"),
        U(4, "Adverse effects: headache and flushing, mild BP drop; PDE-6 → blue vision (sildenafil); PDE-11 → myalgia/back pain (tadalafil)", "96"),
        U(5, "Patient education: needs stimulation, try 5-8 doses before calling it a failure, limit alcohol, treat DM/HTN/HLD", "97"),
        U(6, "If response fades: switch agent or combine with alprostadil", "98"),
        U(7, "Pharmacokinetics: tadalafil has the longest half-life and duration; fatty meals delay sildenafil and vardenafil", "99"),
        U(8, "Nitrates are an absolute contraindication: hold nitrates 24 h after sildenafil/vardenafil, 48 h after tadalafil; use beta blockers or CCBs for angina; caution with antihypertensives and alpha blockers", "100")
      ]),
      O(13, "Recall the other treatment options for erectile dysfunction including vacuum erection devices, alprostadil, penile prothesis, and penile revascularization. Identify the appropriate times for those treatments, as well as the advantages, and disadvantages to each.", [
        U(1, "Vacuum erection device: negative pressure draws blood in, constriction band holds it; can combine with intraurethral alprostadil", "101-102"),
        U(2, "VED downsides: best in stable relationships, band pain or injury, blue shaft; caution with sickle cell and anticoagulants", "103"),
        U(3, "Alprostadil = PGE1 → cAMP; works without NO, so useful after radical prostatectomy or in DM", "104-105"),
        U(4, "Alprostadil brands and routes: Caverject and Edex (intracavernosal injection), MUSE (intraurethral pellet)", "106"),
        U(5, "Injection technique: lateral proximal third of the shaft, alternate sites, pressure 5 min; intraurethral: void first", "107"),
        U(6, "Alprostadil adverse effects: injection → penile pain, fibrosis/plaques, priapism, hematoma, high dropout; intraurethral → urethral pain, stricture", "108"),
        U(7, "Intracavernosal alprostadil is the most effective drug therapy but not first line (injection); intraurethral is much less effective", "109"),
        U(8, "Penile prosthesis: most invasive, for failure of oral and injection therapy; highest satisfaction; infection is the most serious complication (higher in DM, spinal cord injury)", "110-111"),
        U(9, "Malleable prosthesis: reliable and simple but always semi-erect; destroys natural erectile tissue", "112"),
        U(10, "Inflatable prosthesis: two-piece (no reservoir, for prior pelvic surgery) vs three-piece (abdominal reservoir, autoinflation risk)", "113"),
        U(11, "Penile revascularization: only for young, healthy nonsmokers with recent ED from a focal arterial blockage; usually avoided", "114")
      ])
    ]
  });
})();
