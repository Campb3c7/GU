/* GU Tiers: GU Malignancy (Wireman: renal, bladder, penile, testicular and prostate cancer; 73 slides), all three tiers, story format.
   Facts follow source-material/text/gu-malignancy.md and data/slides-gu-malignancy.js (ultrasound slides 49-51 read as cyst / seminoma /
   nonseminoma, our read). Anything not on the slides is marked "(standard teaching)". No survival rates or other statistics are tested;
   PSA cutoffs and Gleason groups are, because the LOs ask for them. Patients are described by age and sex only.
   Chunk ids are progress keys and question order is too: never rename a chunk, only append pages and questions. */
(function () {
  "use strict";
  var T = window.GU_TIERS;
  if (!T) return;
  function Q(prompt, answer, wrong, why) { return { prompt: prompt, answer: answer, wrong: wrong, why: why }; }
  function hy(x) { return '<div class="box-hy"><span class="lbl">Key idea</span>' + x + "</div>"; }
  function mn(x) { return '<div class="box-mnemonic"><span class="lbl">Memory hook</span>' + x + "</div>"; }
  function std(x) { return '<div class="box-fix"><span class="lbl">Standard teaching</span>' + x + "</div>"; }
  var D = "malig";

  /* =============================== TIER 1 · FOUNDATIONS =============================== */
  T.units["t1|gu-malignancy"] = { chunks: [
    { id: "big-picture", title: "Five cancers, five places", goal: "Kidney: renal cell carcinoma (RCC) is the most common; Wilms tumor in children. Bladder: urothelial carcinoma; bladder cancer is the most common GU-tract malignancy. Penis: squamous cell carcinoma. Testis: germ cell tumors, the most common solid malignancy in men 15-40. Prostate: adenocarcinoma, the most common male malignancy.",
      pages: [
        { title: "The map", fig: { type: "tract", sex: "m", hi: ["kidney", "bladder", "prostate", "urethra"] },
          html: "<p>Every organ along the male GU tract can grow its own cancer, and each has its <strong>own cell type</strong> and its <strong>own clue</strong>. This lecture walks top to bottom: kidney, bladder, penis, testis, prostate.</p>" },
        { title: "Who's who", fig: { type: "grid", cols: ["Organ", "Main cancer", "Claim to fame"], rows: [["Kidney", "Renal cell carcinoma", "most kidney cancers; often incidental"], ["Kidney (child)", "Wilms tumor", "most common childhood renal tumor"], ["Bladder", "Urothelial carcinoma", "most common GU-tract cancer"], ["Penis", "Squamous cell carcinoma", "a visible lesion"], ["Testis", "Germ cell tumor", "most common solid cancer, men 15-40"], ["Prostate", "Adenocarcinoma", "most common male cancer"]], hiCol: 1 },
          html: "<p>Learn the <strong>cell type</strong> with the organ: it's the first thing the exam asks." + mn("Going down the tract: <strong>R</strong>enal cell → <strong>U</strong>rothelial → <strong>S</strong>quamous → <strong>G</strong>erm cell → <strong>A</strong>denocarcinoma. \"<strong>R</strong>eally <strong>U</strong>nusual <strong>S</strong>pots <strong>G</strong>row <strong>A</strong>nything.\"") + "</p>" }
      ],
      remember: ["RCC = most common kidney cancer; Wilms = childhood kidney tumor.", "Bladder (urothelial) = most common GU-tract malignancy.", "Penis = SCC; testis = germ cell (men 15-40); prostate = adenocarcinoma, most common male cancer."],
      check: [
        Q("What is the most common malignancy of the GU tract?", "Bladder cancer", ["Renal cell carcinoma", "Penile cancer", "Testicular cancer"], "Bladder cancer leads the GU tract; prostate leads all male cancers."),
        Q("What cell type makes up most penile cancers?", "Squamous cell carcinoma", ["Adenocarcinoma", "Urothelial carcinoma", "Germ cell tumor"], "The penis is covered by squamous epithelium."),
        Q("What is the most common solid malignancy in men aged 15 to 40?", "Testicular cancer", ["Prostate cancer", "Bladder cancer", "Renal cell carcinoma"], "Testicular germ cell tumors peak in young men.")
      ],
      bank: [Q("What is the most commonly diagnosed malignancy in men?", "Prostate cancer", ["Bladder cancer", "Testicular cancer", "Penile cancer"], "Prostate adenocarcinoma is the most common male cancer.")] },

    { id: "rcc-basics", title: "Kidney cancer: found by accident", goal: "RCC is the most common kidney cancer, usually found incidentally on imaging done for something else. The classic triad (gross hematuria, flank pain, palpable mass) is rare; hematuria is the most common sign. Smoking is the main risk factor (plus obesity, HTN, long-term dialysis, family history). CT with and without contrast is the gold standard.",
      pages: [
        { title: "Meet Mr. Reyes", fig: { type: "patient", icon: "👨🏽", name: "Mr. Reyes, 62", line: "Smoker. CT for gallstone pain shows a 4 cm solid mass in the right kidney. He feels fine.", chips: [["Symptoms", "none", "ok"], ["Found", "by chance", "blue"]] },
          html: "<p>This is how most RCC is found now: <strong>incidentally</strong>, on imaging done for another reason.</p>" },
        { title: "The rare triad", fig: { type: "tiles", items: [["🩸", "Gross hematuria", "the most common SIGN on its own"], ["⚡", "Flank pain", ""], ["✋", "Palpable mass", ""]] },
          html: "<p>Few patients have all three. <strong>Hematuria</strong> (gross or microscopic) is the most common sign.</p>" },
        { title: "Image it", fig: { type: "flow", steps: ["Ultrasound may be first", "Not clearly benign?", "CT with + without contrast", "MRI if CT inconclusive"], hi: 2 },
          html: "<p><strong>CT with and without contrast is the gold standard</strong>: it shows size, enhancement and extension, and stages RCC accurately.</p>" + std("Smoking is the strongest modifiable risk factor for RCC.") }
      ],
      remember: ["Most RCC found incidentally.", "Triad (hematuria, flank pain, mass) is rare; hematuria is most common.", "Smoking is the key risk; CT with/without contrast is the gold standard."],
      check: [
        Q("How are most renal cell carcinomas discovered today?", "Incidentally on imaging for another reason", ["By the classic triad", "By a screening blood test", "By a palpable mass at birth"], "Advanced imaging finds them before symptoms."),
        Q("What is the most common sign of RCC?", "Hematuria", ["Hypertension", "Weight gain", "Leg swelling"], "Gross or microscopic hematuria is most common."),
        Q("What is the gold-standard imaging for a suspected renal mass?", "CT with and without contrast", ["Plain abdominal x-ray", "Bone scan", "Intravenous pyelogram"], "CT characterizes and stages the mass accurately.")
      ],
      bank: [Q("Which habit most raises the risk of renal cell carcinoma?", "Smoking", ["Eating fatty fish", "Moderate alcohol", "A plant-based diet"], "Tobacco raises risk; fish, plants and modest alcohol lower it.")] },

    { id: "rcc-treat", title: "Kidney cancer: treat it", goal: "Tissue diagnosis is usually made at surgery (nephrectomy), not by needle biopsy first. Localized RCC: radical nephrectomy (most common); partial nephrectomy for small or bilateral tumors. High recurrence risk: adjuvant pembrolizumab (Keytruda) for 1 year. Metastatic: biopsy a metastatic site, enroll in trials, targeted/immunotherapy combinations (e.g., pembrolizumab + axitinib).",
      pages: [
        { title: "No biopsy first", fig: { type: "flow", steps: ["CT: presumptive RCC", "Nephrectomy", "Pathology on the specimen", "Diagnosis confirmed"], hi: 1 },
          html: "<p>For Mr. Reyes, the CT gives a <strong>presumptive</strong> diagnosis; tissue comes from the <strong>surgery itself</strong>, rather than a CT-guided needle biopsy beforehand.</p>" },
        { title: "Radical vs partial", fig: { type: "vs", a: ["Radical nephrectomy", "blue", ["Whole kidney removed", "Most often performed"]], b: ["Partial nephrectomy", "good", ["Only the tumor removed", "Small tumors", "Bilateral tumors"]], mid: "or" },
          html: "<p>Partial nephrectomy saves kidney tissue: essential when <strong>both</strong> kidneys have tumors.</p>" },
        { title: "If it has spread", fig: { type: "ladder", steps: [["Localized, high recurrence risk", "adjuvant pembrolizumab (Keytruda) for 1 year", "ok"], ["Metastatic", "biopsy a metastatic site to confirm", "bad"], ["Then", "clinical trial; pembrolizumab + axitinib", "mid"]] },
          html: "<p>Metastatic RCC is treated with <strong>targeted immunotherapy combinations</strong>.</p>" + std("Axitinib's brand name is Inlyta.") }
      ],
      remember: ["Tissue diagnosis at nephrectomy, not biopsy first.", "Radical nephrectomy most common; partial for small or bilateral.", "Adjuvant Keytruda (pembrolizumab) if high risk; metastatic: biopsy the met, immunotherapy combos."],
      check: [
        Q("How is the tissue diagnosis of a localized renal mass usually obtained?", "During nephrectomy", ["CT-guided needle biopsy first", "Urine cytology", "Bone marrow biopsy"], "Surgery is both diagnostic and therapeutic."),
        Q("A patient has small RCCs in both kidneys. Which surgery fits?", "Partial nephrectomy", ["Bilateral radical nephrectomy", "Cystectomy", "Orchiectomy"], "Partial nephrectomy preserves kidney tissue."),
        Q("How is metastatic RCC confirmed?", "Biopsy of a metastatic site", ["A PSA level", "Urine cytology", "A repeat ultrasound"], "Tissue from the metastasis confirms the diagnosis.")
      ],
      bank: [Q("What is Keytruda's generic name, given as adjuvant therapy in high-risk RCC?", "Pembrolizumab", ["Axitinib", "Cisplatin", "Leuprolide"], "Keytruda is pembrolizumab, given for 1 year.")] },

    { id: "wilms", title: "Wilms tumor: a child's belly mass", goal: "Nephroblastoma (Wilms) is the most common childhood renal tumor, usually diagnosed at ages 2-5, mostly in healthy children. Most common sign: an asymptomatic abdominal mass found by a family member or at a well-child check. Ultrasound first; then CT abdomen, CXR for lung metastases, and tissue diagnosis. Most are curable with surgery, chemotherapy and sometimes radiation.",
      pages: [
        { title: "Meet Lily", fig: { type: "patient", icon: "👧", name: "Lily, 3", line: "Her mother felt a firm lump in her belly during bath time. Lily is playing happily.", chips: [["Age", "3", "blue"], ["Pain", "none", "ok"]] },
          html: "<p>The classic story: a <strong>painless abdominal mass</strong> noticed by a parent or at a <strong>well-child check</strong>, in an otherwise healthy toddler.</p>" },
        { title: "The work-up", fig: { type: "flow", steps: ["Ultrasound first", "Abdominal CT", "Chest x-ray", "Tissue diagnosis"], hi: 0 },
          html: "<p><strong>Ultrasound</strong> is the first study. Then CT (extension, nodes), a <strong>CXR for lung metastases</strong>, and tissue (biopsy or at surgery).</p>" },
        { title: "Good news", fig: { type: "tiles", items: [["🔪", "Surgery", ""], ["💊", "Chemotherapy", ""], ["☢️", "± Radiation", ""], ["🧪", "Clinical trials", ""]] },
          html: "<p>With <strong>multimodal</strong> therapy, most children are cured." + hy("Wilms = <strong>age 2-5, painless belly mass</strong>.") + "</p>" }
      ],
      remember: ["Most common childhood renal tumor, ages 2-5.", "Asymptomatic abdominal mass found by family or at a well-child check.", "US first → CT, CXR, tissue; surgery + chemo ± radiation."],
      check: [
        Q("At what age is Wilms tumor usually diagnosed?", "2 to 5 years", ["Newborn only", "10 to 15 years", "Over 50 years"], "Nephroblastoma is a disease of young children."),
        Q("What is the most common presentation of Wilms tumor?", "An asymptomatic abdominal mass", ["Gross hematuria with clots", "Testicular swelling", "Bone pain"], "A parent or clinician feels a painless mass."),
        Q("What is the first imaging study for a suspected Wilms tumor?", "Abdominal ultrasound", ["MRI of the brain", "Bone scan", "Cystoscopy"], "Ultrasound is the initial study of choice.")
      ],
      bank: [Q("Why does a child with Wilms tumor get a chest x-ray?", "To look for lung metastases", ["To check heart size", "To rule out pneumonia only", "To stage the bladder"], "The lungs are where it spreads.")] },

    { id: "bladder-basics", title: "Bladder cancer: painless blood", goal: "Bladder cancer is the most common GU-tract malignancy; most is urothelial (transitional cell) carcinoma. Tobacco is the key risk factor. Classic sign: painless hematuria (gross or microscopic), sometimes irritative voiding symptoms, often intermittent; exam usually normal. Work-up: UA, cytology, and cystoscopy (gold standard).",
      pages: [
        { title: "Meet Mr. Novak", fig: { type: "patient", icon: "👴", name: "Mr. Novak, 68", line: "40 pack-years. Red urine twice this month, no pain, no fever. Exam normal.", chips: [["Pain", "none", "ok"], ["Smoker", "yes", "bad"]] },
          html: "<p><strong>Painless hematuria in an older smoker</strong> is bladder cancer until proven otherwise, even if it comes and goes.</p>" },
        { title: "Why smoking matters", fig: { type: "flow", steps: ["Tobacco toxins absorbed", "Filtered into urine", "Urine sits in the bladder", "Urothelium damaged"], hi: 2 },
          html: "<p>The bladder lining is bathed in concentrated urine for hours, so urinary carcinogens hit it hardest." + std("The mechanism is standard teaching.") + "</p>" },
        { title: "The work-up", fig: { type: "ladder", steps: [["Urinalysis", "RBCs; rule out UTI", "blue"], ["Cytology", "poor sensitivity, good specificity", "ok"], ["Cystoscopy", "GOLD STANDARD", "good"]], hi: 2 },
          html: "<p>Cytology rarely misses when positive but often misses when negative. <strong>Cystoscopy</strong> lets the urologist see (and biopsy) the tumor.</p>" }
      ],
      remember: ["Most common GU-tract cancer; urothelial (transitional cell).", "Painless hematuria in a smoker; intermittent; exam normal.", "UA, cytology, cystoscopy (gold standard)."],
      check: [
        Q("A 70-year-old smoker has intermittent painless gross hematuria. What is the most likely diagnosis?", "Bladder cancer", ["Kidney stone", "Acute cystitis", "Testicular cancer"], "Painless hematuria in a smoker suggests urothelial cancer."),
        Q("What is the gold standard test for suspected bladder cancer?", "Cystoscopy", ["Renal ultrasound", "Urine culture", "PSA"], "It shows the lesion directly and allows biopsy."),
        Q("What is the most common histologic type of bladder cancer in the US?", "Urothelial (transitional cell) carcinoma", ["Squamous cell carcinoma", "Adenocarcinoma", "Small cell carcinoma"], "Urothelial carcinoma makes up most US cases.")
      ],
      bank: [Q("How does urine cytology perform for bladder cancer?", "Poor sensitivity, good specificity", ["High sensitivity, poor specificity", "Perfect for screening", "Useless in all cases"], "A positive result is meaningful; a negative one isn't reassuring.")] },

    { id: "bladder-treat", title: "How deep it goes decides everything", goal: "TURBT (transurethral resection of bladder tumor) removes the visible tumor for diagnosis and treatment. Non-muscle-invasive (NMIBC: Tis, Ta, T1): every patient gets a single postoperative intravesical chemotherapy instillation, then risk stratification (more intravesical therapy or cystectomy) and ongoing surveillance. Muscle-invasive (MIBC: T2+): chest imaging for metastases; neoadjuvant chemotherapy then radical cystectomy.",
      pages: [
        { title: "Resect it", fig: { type: "slide", deck: D, n: 24 },
          html: "<p>During cystoscopy, a <strong>TURBT</strong> removes the visible tumor with a resectoscope. Pathology gives the <strong>type, grade, depth</strong> and margins.</p>" },
        { title: "Above or into the muscle?", fig: { type: "slide", deck: D, n: 26 },
          html: "<p>Depth splits bladder cancer in two. <strong>NMIBC</strong> stays in the lining and connective tissue (Tis, Ta, T1). <strong>MIBC</strong> reaches the muscle (T2) or beyond.</p>" },
        { title: "Two pathways", fig: { type: "vs", a: ["NMIBC", "good", ["Single postop intravesical chemo (all)", "Risk-stratify: low / intermediate / high", "More intravesical therapy or cystectomy", "Ongoing surveillance"]], b: ["MIBC", "bad", ["Chest imaging (CXR or CT)", "Neoadjuvant chemotherapy", "Then radical cystectomy", "Metastatic: chemo + immunotherapy"]], mid: "vs" },
          html: "<p>Muscle invasion means <strong>nodal and distant spread</strong> are possible, so treatment is far more aggressive.</p>" }
      ],
      remember: ["TURBT: diagnosis + treatment of a visible tumor.", "NMIBC: one postop intravesical chemo for all, risk-stratify, surveil.", "MIBC: chest imaging; neoadjuvant chemo → radical cystectomy."],
      check: [
        Q("What does every patient with confirmed NMIBC receive after TURBT?", "A single instillation of intravesical chemotherapy", ["Radical cystectomy", "Systemic immunotherapy", "Pelvic radiation"], "One postoperative intravesical dose is given to all."),
        Q("What is the gold-standard treatment for muscle-invasive bladder cancer?", "Neoadjuvant chemotherapy, then radical cystectomy", ["TURBT alone", "Intravesical chemo alone", "Watchful waiting"], "MIBC can spread, so it needs aggressive therapy."),
        Q("Which extra imaging is required once bladder cancer is muscle-invasive?", "Chest imaging for lung metastases", ["Scrotal ultrasound", "Brain MRI for all", "DEXA scan"], "MIBC is at risk of distant spread.")
      ],
      bank: [Q("What does TURBT stand for and do?", "Transurethral resection of bladder tumor: removes it to diagnose and treat", ["Total ureteral repair: fixes strictures", "Transrectal biopsy: samples the prostate", "Tumor ultrasound: images only"], "It's both diagnostic and therapeutic.")] },

    { id: "penile", title: "Penile cancer: a sore that won't heal", goal: "Mostly squamous cell carcinoma, usually over 60. Risk factors: HPV/genital warts, phimosis, tobacco, obesity (HIV possible). Presents as a painless lump or non-healing ulcer, usually on the glans. If signs of infection, treat that first; if none, or the lesion doesn't resolve in 6 weeks, biopsy. Nodes: inguinal LAD → FNA; no LAD → CT.",
      pages: [
        { title: "Meet Mr. Diaz", fig: { type: "patient", icon: "👨🏽‍🦳", name: "Mr. Diaz, 67", line: "Uncircumcised, can't retract his foreskin. A painless sore on the glans for 2 months.", chips: [["Pain", "none", "ok"], ["Duration", "8 weeks", "bad"]] },
          html: "<p>A painless lump or <strong>non-healing ulcer</strong>, most often on the <strong>glans</strong>. Because it's visible, most are found early.</p>" },
        { title: "Risk factors", fig: { type: "slide", deck: D, n: 34 },
          html: "<p><strong>HPV / genital warts</strong>, <strong>phimosis</strong> (can't retract the foreskin), tobacco (smoked or chewed), obesity, and possibly HIV.</p>" },
        { title: "Infection or biopsy?", fig: { type: "ladder", steps: [["Erythema, edema, discharge, warmth?", "treat infection first", "ok"], ["None, OR no better at 6 weeks", "biopsy (incisional or excisional)", "bad"], ["Inguinal nodes felt", "FNA", "mid"], ["No nodes felt", "CT scan", "blue"]] },
          html: "<p>Mr. Diaz has no infection signs and 8 weeks of a sore: <strong>biopsy now</strong>.</p>" }
      ],
      remember: ["Penile cancer = SCC, usually > 60.", "Risks: HPV, phimosis, tobacco, obesity.", "Infection signs → treat first; none or no better at 6 weeks → biopsy. Nodes: LAD → FNA, none → CT."],
      check: [
        Q("A penile lesion without redness, warmth or discharge has persisted for 8 weeks. What is next?", "Biopsy the lesion", ["Antifungal cream for 6 more weeks", "Reassure him", "Check a PSA"], "No infection signs or no resolution by 6 weeks means biopsy."),
        Q("Which is a risk factor for penile cancer?", "Phimosis", ["Vasectomy", "Prostate enlargement", "Kidney stones"], "Inability to retract the foreskin raises risk."),
        Q("A patient with penile cancer has palpable inguinal nodes. How are they evaluated?", "Fine-needle aspiration", ["Observation only", "Scrotal ultrasound", "PSA level"], "Palpable nodes get FNA; non-palpable get CT.")
      ],
      bank: [Q("Which infection is a major risk factor for penile cancer?", "HPV (genital warts)", ["Gonorrhea", "Hepatitis A", "Syphilis only"], "HPV drives many penile squamous cancers.")] },

    { id: "testis", title: "Testicular cancer: the young man's lump", goal: "Most common solid malignancy in men 15-40; 95% are germ cell tumors (seminoma or nonseminoma). Classic: a painless nodule or swelling in one testis; a solid testicular mass is cancer until proven otherwise. Scrotal ultrasound is the gold-standard first image. Never biopsy the testis: radical inguinal orchiectomy diagnoses and treats. Discuss sperm banking first. Teach testicular self-exam.",
      pages: [
        { title: "Meet Jake", fig: { type: "patient", icon: "🧑", name: "Jake, 24", line: "Felt a hard, painless lump on his left testicle in the shower.", chips: [["Pain", "none", "ok"], ["Mass", "firm, solid", "bad"]] },
          html: "<p>A <strong>painless nodule or swelling in one testicle</strong> is the classic finding. A solid, firm mass is <strong>cancer until proven otherwise</strong>.</p>" },
        { title: "Image it", fig: { type: "body", pins: [["genitals", "painless firm mass", "bad"], ["neck", "node = spread", "mid"]] },
          html: "<p><strong>Scrotal ultrasound</strong> is the first-line, gold-standard image.</p>" },
        { title: "No needle in the testis", fig: { type: "flow", steps: ["Ultrasound: solid mass", "Discuss sperm banking", "Radical INGUINAL orchiectomy", "Diagnosis + treatment"], hi: 2 },
          html: "<p>A testicular biopsy could <strong>spread tumor cells</strong>, so it's skipped. The whole testis is removed through the <strong>groin</strong>; before surgery, offer <strong>sperm cryopreservation</strong>.</p>" + std("The inguinal (not scrotal) approach avoids opening new lymphatic routes through the scrotal skin.") }
      ],
      remember: ["Most common solid cancer in men 15-40; mostly germ cell tumors.", "Painless unilateral mass; scrotal US is gold standard.", "No biopsy: radical inguinal orchiectomy; bank sperm first."],
      check: [
        Q("A 25-year-old has a painless firm testicular mass. What is the first imaging study?", "Scrotal ultrasound", ["CT of the head", "Testicular biopsy", "Bone scan"], "Ultrasound is first-line and the gold standard."),
        Q("Why is a testicular biopsy avoided?", "It may spread tumor cells", ["It is too painful", "It never shows cancer", "It lowers testosterone"], "Orchiectomy gives the diagnosis instead."),
        Q("What should be discussed before radical inguinal orchiectomy?", "Sperm cryopreservation", ["Vasectomy", "Starting finasteride", "Prostate biopsy"], "Fertility can be affected by surgery and treatment.")
      ],
      bank: [Q("How is testicular cancer definitively diagnosed?", "Radical inguinal orchiectomy with pathology", ["Tumor markers alone", "Fine-needle aspiration", "Physical exam alone"], "Surgery gives both diagnosis and treatment.")] },

    { id: "prostate", title: "Prostate cancer: common and usually slow", goal: "Most common male malignancy; slow-growing adenocarcinoma, most men die of other causes. Usually > 65. Risks: first-degree relative, African American (highest incidence), BRCA or Lynch. Usually silent (found on screening); DRE may show asymmetry or a nodule but is usually normal; bone is the most common metastatic site. PSA every 1-2 years: start at 50 (average risk) or 40-45 (risk factors); stop around 70-75 or life expectancy < 10 years.",
      pages: [
        { title: "Meet Mr. Brooks", fig: { type: "patient", icon: "👨🏿", name: "Mr. Brooks, 44", line: "Black man whose father had prostate cancer. No urinary symptoms. Asks if he needs 'that blood test'.", chips: [["Risk", "increased", "bad"], ["Symptoms", "none", "ok"]] },
          html: "<p>He has <strong>two risk factors</strong>: African American and a first-degree relative. Prostate cancer is usually <strong>silent</strong>, so screening is how it's found.</p>" },
        { title: "Where it hides", fig: { type: "tract", sex: "m", hi: ["prostate"] },
          html: "<p>On DRE you may feel an <strong>asymmetric</strong> gland or a <strong>nodule</strong>, but it's usually normal. When it spreads, it goes to <strong>bone</strong> (bone pain).</p>" },
        { title: "When to start PSA", fig: { type: "ladder", steps: [["Risk factor(s)", "start at 40-45", "bad"], ["Average risk", "start at 50", "ok"], ["Every 1-2 years", "", "blue"], ["Stop", "about 70-75, or life expectancy < 10 years", "mid"]] },
          html: "<p>Mr. Brooks should start now. Screening lowers late-stage disease and death, but brings <strong>false positives</strong>, biopsies, anxiety and <strong>overtreatment</strong>.</p>" }
      ],
      remember: ["Most common male cancer; slow adenocarcinoma; most die of something else.", "Risks: Black men, first-degree relative, BRCA/Lynch; usually silent; bone mets.", "PSA every 1-2 y from 50 (40-45 if risk); stop ~70-75 or < 10 y life expectancy."],
      check: [
        Q("When should an average-risk man start PSA screening?", "At age 50", ["At age 30", "At age 65", "Only with symptoms"], "Average risk starts at 50."),
        Q("A 42-year-old Black man whose brother had prostate cancer asks about screening. What fits?", "Start PSA screening now (40-45)", ["Wait until 50", "Wait until 65", "Screening is never indicated"], "Risk factors move the start to 40-45."),
        Q("What is the most common site of prostate cancer metastasis?", "Bone", ["Brain", "Skin", "Testis"], "Bone pain is the classic sign of spread.")
      ],
      bank: [Q("Which group has the highest incidence of prostate cancer?", "African American men", ["Asian American men", "Hispanic men", "Native American men"], "Incidence is highest in African American men.")] }
  ] };

  /* =============================== TIER 2 · STANDARD DETAILS =============================== */
  T.units["t2|gu-malignancy"] = { chunks: [
    { id: "rcc-mimicker", title: "RCC: the great mimicker", goal: "RCC is associated with paraneoplastic syndromes: Stauffer syndrome (hepatic dysfunction without liver metastases), erythrocytosis, hypercalcemia, Cushing syndrome, hypertension, elevated ESR. Risk factors: smoking, BMI ≥ 30 (especially women), HTN, long-term dialysis, family history, VHL. Lower risk: modest alcohol, plant-based diet, long-term fatty fish.",
      pages: [
        { title: "Strange labs, kidney cause", fig: { type: "labs", title: "Mr. Reyes, before surgery", rows: [["ALT / alk phos", "high", "hi", "no liver mets: Stauffer"], ["Hematocrit", "high", "hi", "erythrocytosis"], ["Calcium", "high", "hi", ""], ["ESR", "high", "hi", ""]] },
          html: "<p>RCC tumors release hormones and cytokines that act <strong>far away</strong>, so it can mimic liver, blood or endocrine disease." + std("Erythrocytosis comes from tumor EPO; hypercalcemia from a PTH-related peptide.") + "</p>" },
        { title: "Stauffer syndrome", fig: { type: "flow", steps: ["Renal cell carcinoma", "Cytokines released", "Liver tests abnormal", "But NO liver metastases"], hi: 3 },
          html: "<p><strong>Stauffer syndrome</strong> = hepatic dysfunction <strong>without</strong> hepatic metastases.</p>" },
        { title: "Raise vs lower risk", fig: { type: "vs", a: ["Raise risk", "bad", ["Smoking", "BMI ≥ 30 (esp. women)", "Hypertension", "Long-term dialysis", "Family history, VHL"]], b: ["Lower risk", "good", ["Modest alcohol (≤ 2/day)", "Plant-based diet", "Long-term fatty fish"]], mid: "vs" },
          html: "<p>Rising RCC incidence follows more imaging and more <strong>obesity and hypertension</strong>.</p>" }
      ],
      remember: ["Stauffer = liver dysfunction without liver mets.", "Also erythrocytosis, hypercalcemia, Cushing, HTN, high ESR.", "Risks: smoking, obesity, HTN, dialysis, family/VHL; lower: modest alcohol, plants, fish."],
      check: [
        Q("A patient with RCC has abnormal liver tests but no liver metastases. What is this?", "Stauffer syndrome", ["Budd-Chiari syndrome", "Hepatorenal syndrome", "Gilbert syndrome"], "Stauffer is a paraneoplastic liver dysfunction."),
        Q("Which blood finding is a paraneoplastic sign of RCC?", "Erythrocytosis", ["Thrombocytopenia only", "Neutropenia", "Eosinophilia"], "Some tumors make erythropoietin."),
        Q("Which factor LOWERS the risk of renal cell carcinoma?", "Long-term fatty fish intake", ["Long-term dialysis", "Obesity", "Hypertension"], "Fish, plants and modest alcohol are protective.")
      ],
      bank: [Q("Why is RCC called the 'great mimicker'?", "Its paraneoplastic syndromes imitate other diseases", ["It looks like a kidney stone on CT", "It only causes back pain", "It is always benign"], "It can mimic liver, blood and endocrine disease.")] },

    { id: "rcc-workup", title: "RCC: VHL and subtypes", goal: "A minority of RCC is hereditary, mainly von Hippel-Lindau syndrome: many benign and malignant tumors in multiple systems, with shortened life expectancy from RCC. Diagnosis is usually made 50-70, about 2:1 male. Histology: clear cell (most common), papillary, others. Definitive diagnosis requires histopathology.",
      pages: [
        { title: "A family pattern", fig: { type: "patient", icon: "👩", name: "Ms. Carter, 29", line: "Her mother had kidney and brain tumors. Imaging shows tumors in both kidneys.", chips: [["Age", "29", "bad"], ["Kidneys", "both", "bad"]] },
          html: "<p>Young age and <strong>bilateral</strong> tumors suggest a hereditary syndrome: <strong>von Hippel-Lindau (VHL)</strong>, with tumors in multiple body systems and a high rate of RCC.</p>" + std("VHL tumors include hemangioblastomas of the brain and retina and pheochromocytomas.") },
        { title: "The subtypes", fig: { type: "bars", items: [["Clear cell", 75, "most common", "blue"], ["Papillary", 15, "second", "ok"], ["Other", 10, "", "mid"]], note: "Histologic subtypes of RCC." },
          html: "<p><strong>Clear cell RCC</strong> is by far the most common subtype, and the one tied to VHL.</p>" },
        { title: "Who gets RCC", fig: { type: "tiles", items: [["🎂", "Age 50-70", "usual diagnosis"], ["♂️", "Men > women", "about 2:1"], ["🌎", "Highest incidence", "Hispanic, Native American"]] },
          html: "<p>Incidence is rising (imaging, obesity, HTN) while mortality is stable or falling.</p>" }
      ],
      remember: ["VHL: hereditary, many tumors, high RCC rate.", "Clear cell = most common subtype (VHL-linked); papillary second.", "Usually 50-70, men ~2:1."],
      check: [
        Q("Which hereditary syndrome is classically linked to renal cell carcinoma?", "Von Hippel-Lindau syndrome", ["Klinefelter syndrome", "Lynch syndrome only", "Turner syndrome"], "VHL causes multiple tumors, including RCC."),
        Q("What is the most common histologic subtype of RCC?", "Clear cell", ["Papillary", "Chromophobe", "Sarcomatoid"], "Clear cell makes up about three quarters."),
        Q("What is required for a definitive diagnosis of RCC?", "Histopathology", ["A CT scan alone", "A urinalysis", "Tumor markers"], "CT gives a presumptive diagnosis only.")
      ],
      bank: [Q("A 30-year-old has bilateral renal masses and a family history of tumors. What should you suspect?", "Von Hippel-Lindau syndrome", ["Sporadic RCC in an older adult", "Wilms tumor", "Bladder cancer"], "Young, bilateral and familial points to VHL.")] },

    { id: "bladder-risks", title: "Bladder cancer: risks and look-alikes", goal: "Risks: tobacco, occupational chemicals (chemical, textile, rubber, printing), chronic bladder infections, analgesic abuse (acetaminophen, non-aspirin NSAIDs), cyclophosphamide, schistosomiasis (Africa, Middle East). DDx overlaps UTI, cystitis, prostatitis, stones, BPH and renal cancer. Ultrasound is not routine, but may help early with the DDx.",
      pages: [
        { title: "Who's exposed", fig: { type: "tiles", items: [["🚬", "Tobacco", "the big one"], ["🏭", "Occupational chemicals", "chemical, textile, rubber, printing"], ["🦠", "Chronic bladder infection", ""], ["💊", "Analgesic abuse", "acetaminophen, non-aspirin NSAIDs"], ["💉", "Cyclophosphamide", "cytotoxic drug"], ["🪱", "Schistosomiasis", "Africa, Middle East"]] },
          html: "<p>Ask about <strong>job history</strong>: dyes and solvents in rubber, textile and printing work.</p>" + std("Cyclophosphamide's brand name is Cytoxan.") },
        { title: "Not every bloody urine is a UTI", fig: { type: "grid", cols: ["Look-alike", "Clue that points away from cancer"], rows: [["UTI / cystitis", "dysuria, positive culture, clears with treatment"], ["Kidney stone", "colicky flank pain"], ["Prostatitis", "fever, tender prostate"], ["BPH", "slow stream, older man"], ["Renal cancer", "flank mass, found on CT"]], hiCol: 0 },
          html: "<p>Irritative symptoms (frequency, urgency, dysuria) can make bladder cancer <strong>look like a UTI</strong>. Hematuria that persists after a treated UTI needs work-up." + std("The distinguishing clues are standard teaching.") + "</p>" }
      ],
      remember: ["Tobacco, occupational chemicals, chronic infection, analgesic abuse, cyclophosphamide, schistosomiasis.", "Mimics: UTI, prostatitis, stones, BPH, renal cancer.", "US not routine; cystoscopy is the key test."],
      check: [
        Q("A 60-year-old who worked 30 years in a rubber plant has painless hematuria. Which cancer is the concern?", "Bladder cancer", ["Testicular cancer", "Penile cancer", "Wilms tumor"], "Occupational chemicals raise bladder cancer risk."),
        Q("Which drug raises bladder cancer risk?", "Cyclophosphamide", ["Finasteride", "Pembrolizumab", "Amoxicillin"], "This cytotoxic drug's metabolites irritate the bladder."),
        Q("Which parasite raises bladder cancer risk in Africa and the Middle East?", "Schistosoma", ["Giardia", "Plasmodium", "Toxoplasma"], "Chronic schistosomiasis inflames the bladder.")
      ],
      bank: [Q("Which analgesic pattern raises bladder cancer risk?", "Abuse of acetaminophen or non-aspirin NSAIDs", ["Occasional aspirin", "Short course of opioids", "Topical lidocaine"], "Analgesic abuse is on the risk list.")] },

    { id: "bladder-imaging", title: "Bladder cancer: the upper tract and follow-up", goal: "Urothelium lines the whole tract, so CT abdomen/pelvis with and without contrast or CT urography is done to evaluate the upper tract and rule out a second primary. MRI is as useful but used less (access, claustrophobia, metal). IVP is no longer common. After TURBT the flat wound heals and scars. NMIBC is stratified low/intermediate/high risk and needs ongoing surveillance; metastatic disease gets chemotherapy and immunotherapy.",
      pages: [
        { title: "Same lining, top to bottom", fig: { type: "tract", sex: "m", hi: ["kidney", "ureter", "bladder"] },
          html: "<p>The renal pelvis, ureters and bladder share the same <strong>urothelium</strong>. A bladder tumor means the rest of the lining could have one too, so image the <strong>upper tract</strong>.</p>" },
        { title: "Which scan", fig: { type: "ladder", steps: [["CT urography", "or CT A/P with + without contrast", "good"], ["MRI", "as useful; used less", "ok"], ["IVP", "old; no longer common", "mid"]], hi: 0 },
          html: "<p>MRI is limited by access, claustrophobia and implanted metal.</p>" },
        { title: "After the TURBT", fig: { type: "flow", steps: ["Tumor resected", "Flat wound heals + scars", "Risk group assigned", "Lifelong surveillance"], hi: 3 },
          html: "<p>The risk group decides whether more <strong>intravesical therapy</strong> or a <strong>cystectomy</strong> is needed. Bladder cancer recurs, so surveillance continues." + std("Surveillance is by repeat cystoscopy.") + "</p>" }
      ],
      remember: ["CT urography (or CT A/P ± contrast) checks the upper tract for a second primary.", "MRI equal but less used; IVP outdated.", "NMIBC: risk group → more intravesical tx or cystectomy; surveillance."],
      check: [
        Q("Why is CT urography done in a patient with bladder cancer?", "To evaluate the upper tract for a second primary", ["To measure PSA", "To check the testes", "To treat the tumor"], "The whole urothelium is at risk."),
        Q("Which older test for bladder cancer is no longer commonly used?", "Intravenous pyelogram", ["Cystoscopy", "CT urography", "Urinalysis"], "CT urography replaced IVP."),
        Q("What determines whether an NMIBC patient needs more intravesical therapy or cystectomy?", "Risk stratification (low, intermediate, high)", ["The patient's PSA", "Scrotal ultrasound", "Age alone"], "Risk group guides further treatment.")
      ],
      bank: [Q("Why might MRI be skipped for bladder cancer staging?", "Access, claustrophobia or implanted metal", ["It can't see the bladder", "It needs a biopsy first", "It causes NSF in everyone"], "MRI is as useful but less practical.")] },

    { id: "testis-us", title: "Reading the scrotal ultrasound", goal: "Seminoma: well-defined, hypoechoic, solid, no cystic areas, increased vascularity. Nonseminoma: irregular, heterogeneous, with calcifications (microlithiasis), cystic components, increased vascularity. Well-defined, non-vascular, anechoic (black, fluid) masses are benign cysts.",
      pages: [
        { title: "Black and empty", fig: { type: "slide", deck: D, n: 49 },
          html: "<p>Sharp edges, <strong>completely black</strong> (anechoic) inside, and <strong>no flow</strong> on Doppler: a fluid-filled <strong>benign cyst</strong>.</p>" + std("The slide asks 'what is it likely?'; these three reads are ours.") },
        { title: "Smooth and dark gray", fig: { type: "slide", deck: D, n: 50 },
          html: "<p>Well-defined, uniformly <strong>hypoechoic solid</strong> mass, <strong>no cystic spaces</strong>, increased flow: a <strong>seminoma</strong>.</p>" },
        { title: "A messy mix", fig: { type: "slide", deck: D, n: 51 },
          html: "<p>Irregular, <strong>heterogeneous</strong>, with cystic areas and calcifications and increased flow: a <strong>nonseminoma</strong>." + mn("<strong>S</strong>eminoma is <strong>S</strong>mooth and <strong>S</strong>olid. <strong>N</strong>onseminoma is a <strong>N</strong>asty mix.") + "</p>" }
      ],
      remember: ["Cyst: well-defined, anechoic (black), no flow.", "Seminoma: well-defined, hypoechoic, solid, no cysts, ↑ flow.", "Nonseminoma: irregular, heterogeneous, cysts, calcifications, ↑ flow."],
      check: [
        Q("A testicular mass is well-defined, anechoic and has no Doppler flow. What is it?", "A benign cyst", ["Seminoma", "Nonseminoma", "Choriocarcinoma"], "Black and avascular means fluid."),
        Q("A well-defined, uniformly hypoechoic solid testicular mass with increased flow and no cystic areas is most likely what?", "Seminoma", ["Nonseminoma", "Simple cyst", "Hydrocele"], "Seminomas are homogeneous and solid."),
        Q("Which ultrasound feature suggests a nonseminoma?", "Heterogeneous with cysts and calcifications", ["Completely anechoic", "Uniform and smooth", "No blood flow at all"], "Mixed germ-cell types make a mixed image.")
      ],
      bank: [Q("What is the gold-standard first image for a testicular mass?", "Scrotal ultrasound", ["Abdominal CT", "Chest x-ray", "PET scan"], "It distinguishes cystic from solid masses.")] },

    { id: "testis-markers", title: "Seminoma vs nonseminoma, and the markers", goal: "Seminomas: pure germ cells, less aggressive, slower. Nonseminomas: mixed (yolk sac, choriocarcinoma, embryonal, teratoma), aggressive. Markers: AFP ↑ in NSGCT; β-hCG ↑ in either, especially choriocarcinoma; PLAP ↑ in seminoma; LDH ↑ in either, least specific. Normal markers do NOT rule out cancer; markers help most in monitoring. Imaging for spread: contrast CT abdomen/pelvis plus chest x-ray or CT; staging combines pathology, imaging and markers; advanced disease adds cisplatin-based chemotherapy.",
      pages: [
        { title: "Two families", fig: { type: "vs", a: ["Seminoma", "blue", ["Pure, primitive germ cells", "Less aggressive", "Slower growing"]], b: ["Nonseminoma", "bad", ["Mixed: yolk sac, choriocarcinoma,", "embryonal carcinoma, teratoma", "Aggressive, invades quickly"]], mid: "GCT" },
          html: "<p>About 95% of testicular cancers are <strong>germ cell tumors</strong>, which arise from cells that would become sperm.</p>" },
        { title: "The markers", fig: { type: "grid", cols: ["Marker", "Seminoma", "Nonseminoma", "Note"], rows: [["AFP", "—", "↑", "AFP ↑ = nonseminoma"], ["β-hCG", "↑", "↑", "highest with choriocarcinoma"], ["PLAP", "↑", "—", "seminoma"], ["LDH", "↑", "↑", "least specific"]], hiCol: 0 },
          html: "<p>Markers help with diagnosis and staging, but are <strong>most useful for monitoring</strong> after treatment. <strong>Normal markers don't rule out cancer.</strong>" + mn("<strong>A</strong>FP = <strong>A</strong>nything but seminoma. <strong>P</strong>LAP = <strong>P</strong>ure seminoma.") + "</p>" },
        { title: "Has it spread?", fig: { type: "flow", steps: ["Contrast CT abdomen/pelvis", "Chest x-ray or CT", "Pathology + imaging + markers = stage", "Advanced: cisplatin-based chemo"], hi: 3 },
          html: "<p>Jake's CT shows no spread. If staging had shown advanced disease, <strong>cisplatin-based combination chemotherapy</strong> would be added.</p>" }
      ],
      remember: ["Seminoma = pure, slower; nonseminoma = mixed, aggressive.", "AFP → NSGCT; PLAP → seminoma; β-hCG either (choriocarcinoma); LDH least specific.", "Normal markers don't rule out cancer; CT A/P + chest; advanced → cisplatin chemo."],
      check: [
        Q("A testicular tumor has a high AFP. Which type does this point to?", "Nonseminoma", ["Pure seminoma", "Benign cyst", "Leydig cell hyperplasia"], "AFP rises in nonseminomatous GCTs."),
        Q("A young man has a solid testicular mass on ultrasound but normal tumor markers. What does this mean?", "Cancer is still possible", ["Cancer is ruled out", "It must be a cyst", "No further work-up needed"], "Normal markers do not rule out malignancy."),
        Q("Which chemotherapy is added for advanced testicular cancer?", "Cisplatin-based combination chemotherapy", ["Intravesical chemotherapy", "Androgen deprivation", "Pembrolizumab alone"], "Cisplatin regimens treat advanced GCTs.")
      ],
      bank: [Q("Which marker is most associated with a large choriocarcinoma component?", "β-hCG", ["PLAP", "AFP", "PSA"], "Choriocarcinoma makes hCG.")] },

    { id: "testis-risks", title: "Testicular cancer: risks and the differential", goal: "Risks: cryptorchidism, hypospadias, prior or family history of testicular cancer, Klinefelter, Down, Peutz-Jeghers; suggested: heavy marijuana, in-utero estrogen, HIV. Features: painless unilateral nodule; dull ache or heaviness in some; acute pain uncommon; gynecomastia uncommon; supraclavicular LAD = metastasis. DDx: epididymal cyst, hydrocele, varicocele, orchitis, epididymitis, inguinal hernia, spermatocele, torsion, renal colic, sebaceous cyst, lipoma.",
      pages: [
        { title: "Who's at risk", fig: { type: "tiles", items: [["⬆️", "Cryptorchidism", "undescended testis"], ["🔁", "Prior or family history", "other testis, relatives"], ["🧬", "Genetic syndromes", "Klinefelter, Down, Peutz-Jeghers"], ["🔀", "Hypospadias", ""]] },
          html: "<p>Jake had an <strong>undescended testis</strong> fixed as a baby: the classic risk factor.</p>" },
        { title: "What else could the lump be?", fig: { type: "grid", cols: ["Look-alike", "Clue"], rows: [["Hydrocele", "fluid around the testis; transilluminates"], ["Varicocele", "bag of worms, usually left"], ["Spermatocele / epididymal cyst", "separate from the testis, on the epididymis"], ["Epididymitis / orchitis", "tender, often fever"], ["Torsion", "sudden severe pain"], ["Inguinal hernia", "reducible, from the groin"]], hiCol: 0 },
          html: "<p>A mass <strong>inside</strong> the testis that is <strong>solid and painless</strong> is cancer until proven otherwise." + std("The clues for each look-alike are standard teaching.") + "</p>" },
        { title: "Red flags of spread", fig: { type: "body", pins: [["neck", "supraclavicular node", "bad"], ["heart", "gynecomastia (uncommon)", "mid"], ["genitals", "dull ache, heaviness", "ok"]] },
          html: "<p>A <strong>supraclavicular node</strong> means the cancer has spread.</p>" }
      ],
      remember: ["Risks: cryptorchidism, hypospadias, prior/family hx, Klinefelter, Down, Peutz-Jeghers.", "Painless unilateral mass; ache in some; acute pain uncommon; supraclavicular node = mets.", "DDx: hydrocele, varicocele, spermatocele, epididymitis, torsion, hernia."],
      check: [
        Q("Which history most increases a man's risk of testicular cancer?", "Cryptorchidism", ["Vasectomy", "Prostatitis", "Kidney stones"], "An undescended testis is the classic risk factor."),
        Q("A man with a testicular mass has an enlarged left supraclavicular node. What does it suggest?", "Metastatic disease", ["A benign cyst", "Simple epididymitis", "Testicular torsion"], "Supraclavicular LAD indicates spread."),
        Q("Which genetic syndrome raises testicular cancer risk?", "Klinefelter syndrome", ["Marfan syndrome", "Turner syndrome", "Fragile X only"], "Klinefelter, Down and Peutz-Jeghers are listed.")
      ],
      bank: [Q("How common is acute testicular pain with testicular cancer?", "Uncommon", ["The usual presentation", "Always present", "Only in children"], "Most present with a painless mass.")] },

    { id: "psa-reading", title: "Reading the PSA", goal: "PSA < 4 normal. 4-10: repeat in 8 weeks; still > 4 → urology. > 10 → urology. A rise ≥ 0.75 → urology. Finasteride (Proscar) or dutasteride (Avodart) lowers PSA: add 2 to the result, and a rise ≥ 0.5 on these drugs → urology. Screening benefits (fewer late-stage cancers and deaths, simple test) vs risks (false positives, biopsies, anxiety, overdiagnosis).",
      pages: [
        { title: "The cutoffs", fig: { type: "meter", label: "PSA", value: 5.2, pin: 5.2, unit: "ng/mL", max: 14, bands: [[4, "normal", "good"], [10, "repeat 8 wk", "ok"], [14, "urology", "bad"]] },
          html: "<p>Mr. Brooks's PSA is <strong>5.2</strong>: in the 4-10 range, so <strong>repeat it in 8 weeks</strong>. If it's still above 4, refer to urology.</p>" },
        { title: "Watch the trend", fig: { type: "line", points: [["Yr 1", 1.8], ["Yr 2", 2.1], ["Yr 3", 3.0, "+0.9"]], max: 5, ylabel: "PSA (ng/mL)", tone: "bad", note: "A rise of 0.75 or more → urology, even below 4." },
          html: "<p>Velocity matters: a <strong>rise of ≥ 0.75</strong> warrants referral even when the value is under 4.</p>" },
        { title: "The 5-ARI correction", fig: { type: "eq", terms: [["Measured PSA", "", "on finasteride or dutasteride"], "+", ["2", "", "per the deck"], "=", ["Adjusted PSA", "", "", true]] },
          html: "<p><strong>Finasteride (Proscar)</strong> and <strong>dutasteride (Avodart)</strong> shrink the prostate and lower PSA. The deck says <strong>add 2</strong>, and on these drugs a <strong>rise of ≥ 0.5</strong> → urology.</p>" + std("Many references instead double the PSA on a 5-ARI; use the deck's rule for this exam.") }
      ],
      remember: ["< 4 normal; 4-10 repeat in 8 wk (still > 4 → urology); > 10 → urology.", "Rise ≥ 0.75 → urology.", "On finasteride (Proscar)/dutasteride (Avodart): add 2; rise ≥ 0.5 → urology."],
      check: [
        Q("A 55-year-old's PSA is 6.1. What is the next step?", "Repeat the PSA in 8 weeks", ["Refer for immediate prostatectomy", "Reassure, it's normal", "Start ADT"], "4-10 is repeated first."),
        Q("A man's PSA is 12. What is next?", "Refer to urology", ["Repeat in 1 year", "Reassure", "Start finasteride"], "Over 10 goes straight to urology."),
        Q("A man on dutasteride (Avodart) has a PSA of 2.6. How is it read?", "As 4.6, so repeat in 8 weeks", ["As 2.6, normal", "As 1.3, normal", "As 12, refer now"], "Add 2 on a 5-ARI, putting him in the 4-10 range.")
      ],
      bank: [Q("A man's PSA went from 2.0 to 2.9 in one year. What should you do?", "Refer to urology", ["Nothing, it's under 4", "Repeat in 5 years", "Start antibiotics"], "A rise of 0.75 or more warrants referral.")] },

    { id: "gleason-mgmt", title: "Gleason and what to do", goal: "Diagnosis by TRUS- or MRI-guided biopsy. Gleason ≤ 6 = low (less aggressive); 7 = intermediate (3+4 favorable, 4+3 unfavorable); 8-10 = high (aggressive). Localized low-intermediate (≤ 7): shared decision — active surveillance or definitive therapy (radical prostatectomy, brachytherapy, external beam). Localized high (8-10): radical prostatectomy with node dissection, or radiation with neoadjuvant ADT. Metastatic: systemic therapy (ADT, chemo, immunotherapy, palliative care). ADT (orchiectomy or drugs) removes the androgens that feed the tumor.",
      pages: [
        { title: "Reading the pattern", fig: { type: "slide", deck: D, n: 65 },
          html: "<p>The pathologist grades the glands from <strong>1 (small, uniform)</strong> to <strong>5 (barely any glands)</strong>. The two most common patterns add up to the Gleason score.</p>" + std("Scoring is primary + secondary pattern.") },
        { title: "Three risk levels", fig: { type: "ladder", steps: [["≤ 6", "low: well differentiated, slow", "good"], ["7", "intermediate: 3+4 favorable, 4+3 unfavorable", "ok"], ["8-10", "high: poorly differentiated, aggressive", "bad"]] },
          html: "<p>A higher score means cells look less like normal prostate and <strong>grow and spread faster</strong>.</p>" },
        { title: "Matching treatment to risk", fig: { type: "grid", cols: ["Situation", "Management"], rows: [["Localized, Gleason ≤ 7", "shared decision: active surveillance OR prostatectomy, brachytherapy, external beam"], ["Localized, Gleason 8-10", "prostatectomy + node dissection, OR radiation + neoadjuvant ADT"], ["Metastatic", "systemic: ADT, chemo, immunotherapy, palliative care"]], hiCol: 1 },
          html: "<p>Many low-risk cancers never harm the patient, which is why <strong>active surveillance</strong> is a real option.</p>" },
        { title: "Starving the tumor", fig: { type: "flow", steps: ["Androgens feed prostate cancer", "ADT: orchiectomy or drugs", "Testosterone falls", "Tumor slows or shrinks"], hi: 1 },
          html: "<p><strong>ADT</strong> is combined with radiation in high-risk disease and is the <strong>primary treatment for metastatic disease</strong>." + std("Leuprolide (Lupron) is a common ADT drug.") + "</p>" }
      ],
      remember: ["Gleason ≤ 6 low, 7 intermediate (3+4 better than 4+3), 8-10 high.", "≤ 7 localized: active surveillance or definitive therapy; 8-10: surgery + nodes or radiation + ADT.", "ADT (orchiectomy or drugs) = primary therapy for metastatic disease."],
      check: [
        Q("A Gleason score of 6 means what?", "Low risk, less aggressive", ["High risk, aggressive", "Metastatic disease", "No cancer present"], "6 or less is well differentiated."),
        Q("A man has localized prostate cancer, Gleason 9. Which option fits?", "Radical prostatectomy with node dissection, or radiation with ADT", ["Active surveillance only", "No treatment", "Intravesical chemotherapy"], "High-risk localized disease needs definitive therapy."),
        Q("What is the primary treatment for metastatic prostate cancer?", "Androgen deprivation therapy", ["Partial nephrectomy", "TURBT", "Sperm banking alone"], "Removing androgens slows tumor growth.")
      ],
      bank: [Q("Which is the more favorable Gleason 7?", "3 + 4", ["4 + 3", "They are identical", "Neither is cancer"], "Mostly pattern 3 means less aggressive.")] }
  ] };

  /* =============================== TIER 3 · THE WEEDS =============================== */
  T.units["t3|gu-malignancy"] = { chunks: [
    { id: "other-kidney", title: "The other kidney cancers", goal: "Besides RCC: transitional cell (urothelial) carcinoma of the renal pelvis (behaves like bladder cancer), Wilms tumor (children), renal sarcoma (rare; from vessels or connective tissue). RCC subtypes have gene links: clear cell (VHL), papillary type 1 (MET), papillary type 2 (FH), chromophobe and oncocytoma (BHD).",
      pages: [
        { title: "Where each starts", fig: { type: "slide", deck: D, n: 4 },
          html: "<p><strong>Transitional cell carcinoma</strong> starts in the <strong>renal pelvis</strong>, where kidney meets ureter, and acts more like <strong>bladder</strong> cancer. <strong>Renal sarcoma</strong> is rare and starts in vessels or connective tissue.</p>" },
        { title: "Genes behind the subtypes", fig: { type: "slide", deck: D, n: 11 },
          html: "<p>Clear cell is linked to <strong>VHL</strong>, papillary to <strong>MET</strong> (type 1) and <strong>FH</strong> (type 2), chromophobe and oncocytoma to <strong>BHD</strong>.</p>" }
      ],
      remember: ["Renal pelvis TCC behaves like bladder cancer.", "Renal sarcoma: rare, from vessels/connective tissue.", "Clear cell ↔ VHL; papillary ↔ MET/FH; chromophobe ↔ BHD."],
      check: [
        Q("A tumor in the renal pelvis is most like which cancer?", "Bladder cancer (urothelial)", ["Prostate cancer", "Testicular cancer", "Penile cancer"], "The renal pelvis is lined by urothelium."),
        Q("Which renal tumor arises from blood vessels or connective tissue?", "Renal sarcoma", ["Clear cell RCC", "Wilms tumor", "Transitional cell carcinoma"], "Sarcomas come from connective tissue."),
        Q("Which gene is linked to clear cell RCC?", "VHL", ["BRCA", "MET", "BHD"], "VHL loss drives clear cell RCC.")
      ],
      bank: [Q("Which RCC subtype is linked to the BHD gene?", "Chromophobe", ["Clear cell", "Papillary type 1", "Wilms"], "Chromophobe and oncocytoma are BHD-linked.")] },

    { id: "wilms-detail", title: "Wilms tumor: the fine print", goal: "About 10% occur with recognized malformations (WAGR syndrome / 11p deletion). Histology: favorable vs anaplastic; anaplasia means poor prognosis. Besides the mass: abdominal pain, hematuria, anorexia, nausea/vomiting, fever, hypertension. Ultrasound can differentiate it; CT with and without contrast for extension and nodes; definitive diagnosis by CT-guided biopsy or at surgery; patients enroll in clinical trials.",
      pages: [
        { title: "A syndrome connection", fig: { type: "tiles", items: [["W", "Wilms tumor", ""], ["A", "Aniridia", "no iris"], ["G", "Genitourinary anomalies", ""], ["R", "Range of developmental delay", ""]] },
          html: "<p>Most Wilms tumors occur in healthy children, but some come with malformations like <strong>WAGR syndrome</strong> (an <strong>11p deletion</strong>).</p>" + std("The WAGR letters are standard teaching.") },
        { title: "Favorable vs anaplastic", fig: { type: "vs", a: ["Favorable histology", "good", ["Most tumors", "Usually curable"]], b: ["Anaplastic", "bad", ["A minority", "Poor prognosis"]], mid: "vs" },
          html: "<p>Lily's pathology shows favorable histology: very good odds.</p>" },
        { title: "Other symptoms", fig: { type: "body", pins: [["stomach", "mass, pain", "bad"], ["bladder", "hematuria", "bad"], ["heart", "hypertension", "mid"], ["skin", "fever", "ok"]] },
          html: "<p>Pain, hematuria, anorexia, nausea and vomiting, fever and <strong>hypertension</strong> may also appear.</p>" }
      ],
      remember: ["Some Wilms with WAGR / 11p deletion.", "Favorable vs anaplastic (poor prognosis).", "Can have pain, hematuria, fever, HTN; CT for extension; tissue diagnosis; trials."],
      check: [
        Q("Which syndrome is linked to Wilms tumor?", "WAGR (11p deletion)", ["Down syndrome", "Klinefelter syndrome", "Peutz-Jeghers"], "WAGR includes Wilms tumor."),
        Q("Which Wilms tumor histology carries a poor prognosis?", "Anaplastic", ["Favorable", "Clear cell", "Papillary"], "Anaplasia means a worse outlook."),
        Q("Why is an abdominal CT done after the ultrasound in Wilms tumor?", "To assess extension and regional nodes", ["To check lung metastases", "To measure PSA", "To treat the tumor"], "CT stages the local disease.")
      ],
      bank: [Q("Which vital-sign change can accompany Wilms tumor?", "Hypertension", ["Bradycardia", "Hypothermia", "Low blood pressure only"], "HTN is on the list of possible findings.")] },

    { id: "bladder-epi", title: "Bladder cancer: who and outcomes", goal: "Usually diagnosed 50-70, about 3:1 male. Women tend to have a worse prognosis, likely from delayed diagnosis. Whites have the highest incidence, but African Americans are usually more advanced at diagnosis. Non-urothelial carcinomas are more frequent elsewhere in the world. Outlook worsens with depth of invasion.",
      pages: [
        { title: "Who gets it", fig: { type: "tiles", items: [["🎂", "Age 50-70", "usual diagnosis"], ["♂️", "Men 3:1", ""], ["⚠️", "Women: worse outlook", "diagnosis often delayed"], ["🌎", "Black patients", "more advanced at diagnosis"]] },
          html: "<p>A woman with hematuria is often treated for UTI again and again before anyone looks in the bladder, which <strong>delays the diagnosis</strong>.</p>" },
        { title: "Meet Mrs. Ford", fig: { type: "patient", icon: "👵", name: "Mrs. Ford, 66", line: "Third 'UTI' this year with blood in the urine. Cultures were negative twice. Smoker.", chips: [["Cultures", "negative", "ok"], ["Hematuria", "persistent", "bad"]] },
          html: "<p>Hematuria with <strong>negative cultures</strong> in an older smoker needs <strong>cystoscopy</strong>, not another antibiotic.</p>" },
        { title: "Depth = outcome", fig: { type: "ladder", steps: [["In situ", "best outlook", "good"], ["Localized", "", "ok"], ["Regional", "", "mid"], ["Metastatic", "worst outlook", "bad"]] },
          html: "<p>The deeper and wider it has gone, the worse the prognosis.</p>" }
      ],
      remember: ["50-70, men 3:1.", "Women: worse prognosis from delayed diagnosis.", "Whites highest incidence; Black patients more advanced at diagnosis."],
      check: [
        Q("Why do women with bladder cancer tend to have a worse prognosis?", "Delayed diagnosis", ["A different cell type always", "Faster tumor growth", "Lack of a bladder lining"], "Hematuria is often treated as UTI first."),
        Q("An older female smoker has recurrent hematuria with negative urine cultures. What is next?", "Cystoscopy", ["Another antibiotic course", "Reassurance", "Pelvic ultrasound only"], "Persistent hematuria needs bladder evaluation."),
        Q("What is the male-to-female ratio of bladder cancer?", "About 3:1", ["About 1:1", "About 1:3", "About 10:1"], "Men are about three times as likely.")
      ],
      bank: [Q("Which group tends to have more advanced bladder cancer at diagnosis?", "African American patients", ["White patients", "Young women", "Children"], "Whites have the highest incidence; Black patients present later.")] },

    { id: "penile-detail", title: "Penile cancer: who and how it's treated", goal: "More common in resource-limited countries; rare in the US; similar in Black and white men, higher in Hispanic men; usually > 60. Rarely metastatic at diagnosis; inguinal LAD occasionally. Management: small, low-recurrence tumors → organ-preserving (excision, laser ablation, local radiation, partial penectomy); larger, higher-recurrence → total penectomy; invasive with positive inguinal nodes → adjuvant chemo or radiation.",
      pages: [
        { title: "A global disease", fig: { type: "slide", deck: D, n: 33 },
          html: "<p>Much more common in <strong>resource-limited countries</strong> (South America, Africa, South Asia); rare in the US, where it's higher in <strong>Hispanic</strong> men.</p>" },
        { title: "Treatment by size and spread", fig: { type: "ladder", steps: [["Small, low recurrence risk", "organ-preserving: excision, laser, local radiation, partial penectomy", "good"], ["Larger, higher recurrence risk", "total penectomy", "mid"], ["Invasive, + inguinal nodes", "add chemo or radiation", "bad"]] },
          html: "<p>Because lesions are visible, most are found early and distant spread at diagnosis is rare.</p>" }
      ],
      remember: ["Common in resource-limited countries; US: higher in Hispanic men; > 60.", "Small/low risk: organ-preserving; large/high risk: total penectomy.", "+ inguinal nodes: adjuvant chemo or radiation."],
      check: [
        Q("A small, low-risk penile SCC on the glans is best treated how?", "An organ-preserving approach", ["Total penectomy", "Chemotherapy alone", "Observation"], "Small low-risk tumors keep the organ."),
        Q("When is total penectomy chosen?", "For larger tumors with higher recurrence risk", ["For every penile lesion", "For infected lesions", "For HPV warts"], "Bigger, riskier tumors need amputation."),
        Q("Why are most penile cancers found early?", "The lesion is visible", ["PSA screening", "Routine CT scans", "They are always painful"], "Patients see the lump or ulcer.")
      ],
      bank: [Q("What is added when penile cancer involves the inguinal nodes?", "Adjuvant chemotherapy or radiation", ["Intravesical BCG", "Finasteride", "Nothing more"], "Extensive disease gets adjuvant therapy.")] },

    { id: "tse", title: "Testicular cancer: who and self-exam", goal: "Most often in white men, rising in Black and Hispanic men; rare but highly treatable when found early; the emphasis is early detection by self-exam. Teach adolescents and young adults testicular self-exam (TSE): monthly, in the shower; roll each testis, find the epididymis and cord behind it; report any lump, swelling or change.",
      pages: [
        { title: "How to teach it", fig: { type: "slide", deck: D, n: 56 },
          html: "<p>Once a month, in the warm shower: roll each testicle gently between thumbs and fingers, find the <strong>epididymis and spermatic cord</strong> behind it (they're normal), and <strong>report any lump</strong>.</p>" },
        { title: "Why bother", fig: { type: "tiles", items: [["🆓", "It's free", ""], ["⏱️", "It's quick", ""], ["💪", "It saves lives", "highly curable when early"]] },
          html: "<p>Jake found his own lump. Testicular cancer is <strong>rare but highly treatable</strong>, and early detection is the whole game. It's most common in <strong>white men</strong>, with rising rates in Black and Hispanic men.</p>" }
      ],
      remember: ["White men most; rising in Black and Hispanic men.", "Rare, highly treatable; early detection is key.", "Teach monthly TSE to adolescents and young adults."],
      check: [
        Q("Who should be taught testicular self-exam?", "Adolescents and young adults", ["Only men over 60", "Only men with symptoms", "Only boys under 5"], "That's the peak age group."),
        Q("During TSE, what normal structure behind the testis might be mistaken for a lump?", "The epididymis", ["The prostate", "The bladder", "The kidney"], "Patients should learn where the epididymis is."),
        Q("In which group is testicular cancer most common?", "White men", ["Black men", "Asian men", "Older men over 70"], "Rates are rising in Black and Hispanic men.")
      ],
      bank: [Q("How often is testicular self-exam recommended on the slide?", "Once a month", ["Once a year", "Once a day", "Never"], "Monthly, every month.")] },

    { id: "prostate-after", title: "Prostate cancer: after treatment", goal: "After definitive treatment, check PSA every 6-12 months. After prostatectomy PSA should be undetectable (< 0.1); a detectable PSA means persistent or recurrent disease. After radiation, benign tissue remains, so PSA is harder to read; a rise of > 2 above the lowest value (nadir) means relapse. Brachytherapy places radioactive seeds in the prostate.",
      pages: [
        { title: "Seeds on x-ray", fig: { type: "slide", deck: D, n: 68 },
          html: "<p><strong>Brachytherapy</strong>: dozens of small radioactive seeds placed in the prostate, visible on a pelvic x-ray.</p>" },
        { title: "Two kinds of follow-up", fig: { type: "vs", a: ["After prostatectomy", "blue", ["PSA should be undetectable (< 0.1)", "ANY detectable PSA = disease"]], b: ["After radiation", "ok", ["Benign tissue still makes PSA", "Relapse = rise > 2 above nadir"]], mid: "PSA q 6-12 mo" },
          html: "<p>No prostate means no PSA. After radiation some tissue remains, so judge the <strong>rise from the lowest value</strong>.</p>" + std("The 'nadir + 2' rule is called the Phoenix definition.") },
        { title: "Mr. Hale, after surgery", fig: { type: "line", points: [["6 mo", 0.05], ["12 mo", 0.05], ["18 mo", 0.1], ["24 mo", 0.3, "detectable"]], max: 0.5, ylabel: "PSA (ng/mL)", tone: "bad", note: "After prostatectomy, PSA should stay undetectable." },
          html: "<p>Mr. Hale, 66, had a radical prostatectomy two years ago. His PSA, undetectable at first, is now climbing: <strong>recurrent disease</strong>.</p>" }
      ],
      remember: ["PSA every 6-12 months after treatment.", "After prostatectomy: undetectable (< 0.1); detectable = recurrence.", "After radiation: rise > 2 above nadir = relapse."],
      check: [
        Q("After radical prostatectomy, what should the PSA be?", "Undetectable (< 0.1)", ["Between 4 and 10", "Exactly 2", "Rising slowly is normal"], "With no prostate left, PSA should vanish."),
        Q("After radiation, what PSA change indicates relapse?", "A rise of more than 2 above the lowest value", ["Any detectable PSA", "A PSA under 4", "A fall of 0.5"], "Radiation leaves benign tissue that still makes PSA."),
        Q("How often is PSA checked after definitive prostate cancer treatment?", "Every 6-12 months", ["Every week", "Every 5 years", "Never again"], "Regular PSA tracks recurrence.")
      ],
      bank: [Q("What is brachytherapy?", "Radioactive seeds placed in the prostate", ["Removal of the testes", "A hormone pill", "External beam radiation"], "The seeds show on x-ray.")] },

    { id: "which-cancer", title: "Which cancer is it?", goal: "Pattern recognition across the lecture: painless hematuria in an older smoker → bladder; incidental renal mass or hematuria with flank mass → RCC; toddler with a painless belly mass → Wilms; non-healing glans ulcer in an older uncircumcised man → penile SCC; painless firm testicular mass in a young man → germ cell tumor; asymptomatic older man with a high PSA or bone pain → prostate.",
      pages: [
        { title: "One-liners", fig: { type: "grid", cols: ["Patient", "Think"], rows: [["68-year-old smoker, painless gross hematuria", "bladder cancer"], ["Incidental solid renal mass on CT", "renal cell carcinoma"], ["3-year-old, painless abdominal mass", "Wilms tumor"], ["70-year-old, non-healing glans ulcer, phimosis", "penile SCC"], ["24-year-old, painless firm testicular lump", "germ cell tumor"], ["72-year-old, back pain, PSA 80", "metastatic prostate cancer"]], hiCol: 1 },
          html: "<p>Each GU cancer has a <strong>signature patient</strong>. Learn the picture and the first test.</p>" },
        { title: "The first test for each", fig: { type: "grid", cols: ["Cancer", "First / key test"], rows: [["RCC", "CT with + without contrast"], ["Wilms", "ultrasound"], ["Bladder", "UA, cytology, cystoscopy"], ["Penile", "biopsy (if not infection)"], ["Testicular", "scrotal ultrasound"], ["Prostate", "PSA ± DRE → biopsy"]], hiCol: 1 },
          html: "<p>Notice the one cancer where you <strong>never</strong> biopsy first: the testis.</p>" }
      ],
      remember: ["Smoker + painless hematuria → bladder; incidental renal mass → RCC.", "Toddler belly mass → Wilms; glans ulcer → penile SCC.", "Young man testis lump → GCT (US, no biopsy); older man high PSA/bone pain → prostate."],
      check: [
        Q("A 72-year-old man has new back pain and a PSA of 80. What is most likely?", "Metastatic prostate cancer", ["Kidney stone", "Bladder cancer", "Testicular cancer"], "Prostate cancer spreads to bone."),
        Q("Which GU cancer is NOT biopsied before definitive surgery?", "Testicular cancer", ["Penile cancer", "Prostate cancer", "Bladder cancer"], "Orchiectomy replaces biopsy to avoid seeding."),
        Q("A 65-year-old has microscopic hematuria and a flank mass. Which cancer and test fit?", "Renal cell carcinoma; CT with and without contrast", ["Bladder cancer; PSA", "Wilms tumor; bone scan", "Prostate cancer; cystoscopy"], "Hematuria plus a flank mass points to the kidney.")
      ],
      bank: [Q("Which cancer is typically found by a parent bathing a toddler?", "Wilms tumor", ["Bladder cancer", "Renal cell carcinoma", "Testicular cancer"], "A painless belly mass in a 2-5-year-old.")] }
  ] };
}());
