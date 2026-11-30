/* GU Malignancy (Wireman; async, Wed 12/2). Learn/Test/Apply by objective block, from the deck
   (source-material/text/gu-malignancy.md); Apply also draws on the GU Malignancies Case Studies deck
   (source-material/text/gu-malignancy-cases.md, patients described by age and sex only).
   Anything not on the slides is marked "(standard teaching)".
   q(prompt, answer, [3 wrong], why, card) builds a question with the answer first; app.js shuffles choices.
   Objective ids are progress keys: never rename. Only append questions. Drugs are named by brand and generic. */
(function () {
  "use strict";
  function q(prompt, answer, wrong, why, card) {
    var o = { prompt: prompt, choices: [answer].concat(wrong), correct: 0, explanation: why };
    if (card != null) o.card = card;
    return o;
  }
  window.GU_OBJECTIVES = window.GU_OBJECTIVES || {};
  window.GU_OBJECTIVES["gu-malignancy"] = [
    /* ------------------------------------------------------------ 1 */
    {
      id: "01-rcc-epidemiology-and-risk",
      title: "1. Renal cell carcinoma: who gets it, VHL, risk factors",
      description: "Recognize the most common tissue type. Describe the most common way renal cancers are identified. Recognize epidemiology (age and race). Describe Von Hippel-Lindau Syndrome and its association with renal cell carcinoma (RCC). Describe factors associated with an increased risk and those with a reduced risk of RCC.",
      cards: [
        { title: "Kidney cancer types", highYield: true, html:
          "<table><tr><th>Renal cell carcinoma (RCC)</th><td><b>Most common</b> kidney cancer</td></tr>" +
          "<tr><th>Transitional cell (urothelial)</th><td>Starts in the <b>renal pelvis</b>; behaves like bladder cancer</td></tr>" +
          "<tr><th>Wilms tumor (nephroblastoma)</th><td><b>Children</b></td></tr>" +
          "<tr><th>Renal sarcoma</th><td>Rare; blood vessels or connective tissue</td></tr></table>" },
        { title: "RCC: who and how it's found", highYield: true, html:
          "<ul><li>Most are now found <b>incidentally on imaging</b> done for something else</li><li>Age <b>50-70</b>, <b>men 2:1</b></li><li>Black and white patients equal; <b>highest incidence in Hispanic and Native American</b> patients</li><li>Incidence rising (imaging, obesity, HTN), but mortality stable or slightly down</li><li><b>4%</b> hereditary, mainly <b>Von Hippel-Lindau</b>: many benign and malignant tumors in many organs; average life expectancy <b>49</b>, mostly from RCC</li></ul>" },
        { title: "RCC risk up and down", highYield: true, html:
          "<table><tr><th>Raises risk</th><td><b>Smoking</b> (cigarette, pipe, cigar), <b>BMI ≥ 30</b> (especially women), <b>HTN</b>, <b>long-term dialysis</b>, family history</td></tr>" +
          "<tr><th>Lowers risk</th><td><b>Modest alcohol</b> (up to 2 drinks/day), <b>plant-based diet</b>, long-term <b>fatty fish</b></td></tr></table>" }
      ],
      test: [
        q("What is the most common kidney cancer?", "Renal cell carcinoma", ["Wilms tumor", "Transitional cell carcinoma", "Renal sarcoma"], "RCC is the most common type.", 0),
        q("How are most renal cell carcinomas found today?", "Incidentally on imaging", ["By the classic triad", "By screening urine cytology", "By a palpable mass on exam"], "Advanced imaging finds most RCCs by chance.", 1),
        q("What is the usual age and sex pattern of RCC?", "50-70 years, men 2:1", ["20-30 years, women 2:1", "Children under 5", "Over 90, equal"], "RCC peaks at 50-70 with a male predominance.", 1),
        q("Which groups have the highest incidence of RCC?", "Hispanic and Native American", ["Asian American", "White only", "Black only"], "The deck names Hispanic and Native American patients.", 1),
        q("Which hereditary syndrome causes many tumors and a high rate of RCC?", "Von Hippel-Lindau syndrome", ["Lynch syndrome", "Klinefelter syndrome", "WAGR syndrome"], "VHL patients often die of RCC, average life expectancy 49.", 1),
        q("Which factor LOWERS the risk of RCC?", "A plant-based diet", ["Smoking", "Long-term dialysis", "Obesity"], "Plant-based diet, fatty fish and modest alcohol lower risk.", 2),
        q("Which is a risk factor for RCC?", "Long-term dialysis", ["Fatty fish intake", "Up to 2 drinks a day", "Plant-based diet"], "Dialysis, smoking, obesity and HTN raise risk.", 2),
        q("Which kidney cancer starts in the renal pelvis and behaves like bladder cancer?", "Transitional cell (urothelial) carcinoma", ["Clear cell RCC", "Wilms tumor", "Renal sarcoma"], "Urothelium lines the renal pelvis and bladder.", 0)
      ],
      apply: [
        q("A 55-year-old obese smoker with HTN has a 3 cm enhancing kidney mass on a CT done for diverticulitis. What is the most likely diagnosis?", "Renal cell carcinoma", ["Wilms tumor", "Simple renal cyst", "Renal sarcoma"], "An enhancing incidental mass in a smoker is RCC until proven otherwise.", 1),
        q("A 30-year-old with retinal and cerebellar hemangioblastomas has bilateral kidney masses. Which syndrome fits?", "Von Hippel-Lindau", ["Peutz-Jeghers", "Down syndrome", "Lynch syndrome"], "VHL causes tumors in many systems, including RCC (standard teaching for the other tumors).", 1),
        q("A patient on dialysis for 12 years asks if it raises his cancer risk. Which cancer does the deck link it to?", "Renal cell carcinoma", ["Testicular cancer", "Penile cancer", "Wilms tumor"], "Long-term dialysis is a listed RCC risk factor.", 2),
        q("A patient wants to lower her RCC risk. Which advice fits the deck?", "Eat a plant-based diet with fatty fish", ["Start smoking cigars instead of cigarettes", "Gain weight", "Avoid all fish"], "Both are listed as lowering risk.", 2)
      ]
    },
    /* ------------------------------------------------------------ 2 */
    {
      id: "02-rcc-features-and-workup",
      title: "2. RCC: clinical features, Stauffer syndrome, workup and subtypes",
      description: "Recognize clinical features. Describe Stauffer Syndrome. Summarize evaluation of RCC. Identify the most common histological subtype.",
      cards: [
        { title: "Clinical features", highYield: true, html:
          "<ul><li>Most are <b>asymptomatic</b></li><li>Classic triad: <b>gross hematuria, flank pain, palpable mass</b>, but few have all three</li><li><b>Most common sign: hematuria</b> (gross or microscopic)</li></ul>" +
          "<div class=\"callout\">\"Great mimicker\": paraneoplastic syndromes. <b>Stauffer syndrome</b> = <b>liver dysfunction without liver metastases</b>. Others: <b>erythrocytosis</b> (EPO), <b>hypercalcemia</b>, Cushing syndrome, HTN, high ESR.</div>" },
        { title: "Workup", highYield: true, html:
          "<ol><li><b>Ultrasound</b> may come first; if not clearly benign, get a CT</li><li><b>Gold standard: CT with and without contrast</b> (size, consistency, location, enhancement, extension; accurate staging)</li><li><b>MRI</b> if CT is inconclusive</li><li><b>Tissue diagnosis</b> is usually made at <b>nephrectomy</b>, not with a needle biopsy first</li></ol>" +
          "<table><tr><th>Clear cell</th><td><b>75%</b> (most common)</td></tr><tr><th>Papillary</th><td>15%</td></tr><tr><th>Other</th><td>10%</td></tr></table>" }
      ],
      test: [
        q("What is the most common sign of RCC?", "Hematuria", ["Palpable mass", "Fever", "Varicocele"], "Hematuria, gross or microscopic, is most common.", 0),
        q("What is the classic triad of RCC?", "Hematuria, flank pain and palpable mass", ["Fever, rash and arthralgia", "Dysuria, frequency and urgency", "Weight loss, night sweats and cough"], "Few patients have all three.", 0),
        q("What is Stauffer syndrome?", "Liver dysfunction without liver metastases", ["Hypercalcemia from bone mets", "Polycythemia from a kidney cyst", "Kidney failure from contrast"], "It is a paraneoplastic syndrome of RCC.", 0),
        q("Which blood count change can RCC cause as a paraneoplastic effect?", "Erythrocytosis", ["Thrombocytopenia only", "Neutropenia", "Eosinophilia"], "Tumor EPO raises the red cell count.", 0),
        q("What is the gold standard imaging test for RCC?", "CT with and without contrast", ["Plain x-ray", "Ultrasound alone", "PET scan"], "CT characterizes and stages the mass.", 1),
        q("If CT is inconclusive for a kidney mass, what is next?", "MRI", ["Repeat CT in 10 years", "IVP", "Bone scan"], "MRI is the next choice.", 1),
        q("What is the most common histologic subtype of RCC?", "Clear cell", ["Papillary", "Chromophobe", "Sarcomatoid"], "Clear cell is about 75%.", 1),
        q("How is tissue diagnosis of localized RCC usually obtained?", "At surgical resection (nephrectomy)", ["CT-guided needle biopsy first", "Urine cytology", "Bone marrow biopsy"], "The presumed tumor is removed and examined.", 1)
      ],
      apply: [
        q("A 57-year-old former smoker has 6 months of dull flank pain, an episode of hematuria and mildly elevated LFTs. CT shows a 6 cm enhancing kidney mass with no metastases. What explains the LFTs?", "Stauffer syndrome", ["Liver metastases", "Hepatitis C", "Gallstones"], "No liver mets plus abnormal LFTs is Stauffer syndrome.", 0),
        q("A kidney mass on ultrasound can't be called benign. What is the next test?", "CT abdomen with and without contrast", ["Repeat ultrasound in 5 years", "Needle biopsy before any CT", "Plain film"], "CT is the gold standard after an indeterminate ultrasound.", 1),
        q("A patient with a kidney mass has a hemoglobin of 19. What is the likely cause?", "Tumor-related erythrocytosis", ["Iron overload", "Dehydration only", "Leukemia"], "RCC can cause erythrocytosis as a paraneoplastic effect.", 0),
        q("Pathology after nephrectomy shows the most common RCC subtype. What is it?", "Clear cell", ["Papillary", "Urothelial", "Squamous"], "Clear cell makes up about 75%.", 1)
      ]
    },
    /* ------------------------------------------------------------ 3 */
    {
      id: "03-rcc-management",
      title: "3. RCC: management and metastatic disease",
      description: "Detail management of RCC that is localized to the kidney. Recall how confirmation of RCC is obtained in metastatic disease.",
      cards: [
        { title: "Treatment", highYield: true, html:
          "<table><tr><th>Localized</th><td><b>Surgery</b>: <b>radical nephrectomy</b> most often; <b>partial nephrectomy</b> for small or bilateral lesions. Adjuvant <b>pembrolizumab (Keytruda)</b> for 1 year if 5-year recurrence risk &gt; 30%</td></tr>" +
          "<tr><th>Advanced / metastatic</th><td><b>Biopsy a metastatic site</b> to confirm; clinical trials; targeted immunotherapy combinations such as pembrolizumab (Keytruda) + axitinib (Inlyta)</td></tr></table>" +
          "<p>Prognosis: 2/3 found early. 5-year survival <b>93%</b> early, about <b>15%</b> metastatic.</p>" }
      ],
      test: [
        q("What is the usual surgery for RCC localized to the kidney?", "Radical nephrectomy", ["Partial cystectomy", "Orchiectomy", "Watchful waiting"], "Radical nephrectomy is most often performed.", 0),
        q("When is a partial nephrectomy chosen for RCC?", "Small or bilateral lesions", ["Large single tumors", "Metastatic disease", "Never"], "Partial nephrectomy saves kidney tissue.", 0),
        q("Which adjuvant drug is given for a year when RCC recurrence risk is over 30%?", "Pembrolizumab (Keytruda)", ["Cisplatin", "Leuprolide (Lupron)", "Finasteride (Proscar)"], "Keytruda is the adjuvant immunotherapy on the slide.", 0),
        q("How is RCC confirmed in metastatic disease?", "Biopsy of a metastatic site", ["Urine cytology", "PSA level", "Tumor markers AFP and hCG"], "Tissue from the metastasis confirms the diagnosis.", 0),
        q("What is the 5-year survival for RCC found early?", "93%", ["15%", "50%", "5%"], "Early RCC does well; metastatic is about 15%.", 0)
      ],
      apply: [
        q("A 62-year-old has a 7 cm RCC confined to one kidney and a normal other kidney. What is the treatment?", "Radical nephrectomy", ["Chemotherapy alone", "Radiation alone", "Partial cystectomy"], "Localized RCC is treated surgically.", 0),
        q("A patient has small RCCs in both kidneys. What surgery best protects kidney function?", "Partial nephrectomy", ["Bilateral radical nephrectomy", "Orchiectomy", "No surgery ever"], "Partial nephrectomy is for small or bilateral lesions.", 0),
        q("A patient with a kidney mass has new lung nodules. What confirms metastatic RCC?", "Biopsy of a lung nodule", ["PSA", "Repeat CT only", "Urinalysis"], "Confirm tissue diagnosis at a metastatic site.", 0),
        q("After a radical nephrectomy for stage I RCC with clear margins and a 10% recurrence risk, what is next?", "Surveillance imaging, no adjuvant therapy", ["One year of pembrolizumab (Keytruda)", "Cisplatin chemotherapy", "Second nephrectomy"], "Adjuvant Keytruda is only for recurrence risk over 30%.", 0)
      ]
    },
    /* ------------------------------------------------------------ 4 */
    {
      id: "04-wilms-tumor",
      title: "4. Wilms tumor (nephroblastoma)",
      description: "Recall the age most affected by Nephroblastoma (Wilm's tumor). Identify the genetic correlation. Describe histology. Describe the clinical presentation. Identify initial workup and next steps.",
      cards: [
        { title: "Wilms tumor", highYield: true, html:
          "<table><tr><th>Age</th><td><b>2-5 years</b>; most common childhood kidney tumor</td></tr>" +
          "<tr><th>Genetics</th><td>Most in healthy children; 10% with malformations: <b>WAGR syndrome (11p deletion)</b></td></tr>" +
          "<tr><th>Histology</th><td><b>Favorable</b> vs <b>anaplastic</b> (10%, poor prognosis)</td></tr>" +
          "<tr><th>Presentation</th><td><b>Asymptomatic abdominal mass</b> found by family or at a well child check; maybe pain, hematuria, anorexia, N/V, fever, HTN</td></tr>" +
          "<tr><th>Workup</th><td><b>Ultrasound first</b> → CT abdomen with and without contrast (extension, nodes) → <b>CXR</b> (lung mets) → tissue (CT-guided biopsy or at surgery)</td></tr>" +
          "<tr><th>Treatment</th><td>Clinical trials; <b>surgery + chemotherapy ± radiation</b>; most are curable</td></tr></table>" +
          "<div class=\"callout\">WAGR = Wilms, Aniridia, Genitourinary anomalies, Range of developmental delays (standard teaching).</div>" }
      ],
      test: [
        q("At what age is Wilms tumor usually diagnosed?", "2-5 years", ["Newborn only", "Teenagers", "Adults 50-70"], "Wilms is a tumor of early childhood.", 0),
        q("Which syndrome and chromosome deletion are linked to Wilms tumor?", "WAGR syndrome, 11p deletion", ["Down syndrome, trisomy 21", "Klinefelter, XXY", "VHL, chromosome 3"], "10% occur with WAGR/11p deletion.", 0),
        q("Which Wilms histology carries a poor prognosis?", "Anaplastic", ["Favorable", "Clear cell", "Papillary"], "About 10% have anaplasia.", 0),
        q("What is the most common presenting sign of Wilms tumor?", "Asymptomatic abdominal mass", ["Gross hematuria", "Seizure", "Jaundice"], "Family or a well child check usually finds it.", 0),
        q("What is the first imaging study for a suspected Wilms tumor?", "Abdominal ultrasound", ["MRI brain", "Bone scan", "PET"], "Ultrasound can identify the kidney mass.", 0),
        q("Which test checks for lung metastases in Wilms tumor?", "Chest x-ray", ["Urinalysis", "Echocardiogram", "Renal scan"], "The deck lists a CXR for lung mets.", 0)
      ],
      apply: [
        q("A 4-year-old girl's parents notice her belly is getting bigger, but she is playing normally. A firm RUQ mass is felt. What is the first test?", "Abdominal ultrasound", ["CT chest", "Bone marrow biopsy", "Observation for 6 months"], "Ultrasound is the first study for a child's abdominal mass.", 0),
        q("Ultrasound shows a 10 cm solid right kidney mass in a 4-year-old. Which tests are next?", "CT abdomen with and without contrast and a chest x-ray", ["PSA and DRE", "Cystoscopy", "Scrotal ultrasound"], "CT stages the tumor and CXR looks for lung mets.", 0),
        q("A child with Wilms tumor has no iris in either eye and developmental delay. What is the genetic link?", "WAGR syndrome with 11p deletion", ["Trisomy 21", "BRCA mutation", "VHL"], "WAGR includes aniridia and delay (standard teaching).", 0),
        q("Stage I favorable histology Wilms tumor was resected. What else is usually given?", "Chemotherapy such as vincristine and dactinomycin", ["No treatment ever", "Radical cystectomy", "Androgen deprivation"], "Multimodal care includes chemotherapy; radiation was not needed in the case study.", 0)
      ]
    },
    /* ------------------------------------------------------------ 5 */
    {
      id: "05-bladder-cancer-basics",
      title: "5. Bladder cancer: who, why, and how it presents",
      description: "Recognize the most common GU malignancy. Describe the most common histology in the US. Recognize epidemiology (age and race). Identify associated risk factors. Identify clinical features.",
      cards: [
        { title: "Bladder cancer basics", highYield: true, html:
          "<ul><li><b>Most common malignancy of the GU tract</b></li><li><b>Urothelial (transitional cell)</b> carcinoma = <b>90%</b> in the US and Europe</li><li>Age <b>50-70</b>, <b>men 3:1</b>; women do worse (delayed diagnosis)</li><li><b>White patients</b> highest incidence; <b>Black patients</b> more advanced at diagnosis</li></ul>" },
        { title: "Risk factors", highYield: true, html:
          "<ul><li><b>Tobacco</b> (top risk)</li><li><b>Occupational chemicals</b>: chemical, textile, rubber, printing (and painters, from the case study)</li><li>Chronic bladder infections</li><li><b>Analgesic abuse</b> (acetaminophen, non-aspirin NSAIDs)</li><li><b>Cyclophosphamide</b></li><li><b>Schistosomiasis</b> (Africa, Middle East)</li></ul>" },
        { title: "Clinical features", highYield: true, html:
          "<ul><li><b>Painless hematuria</b> (gross or microscopic)</li><li><b>Irritative voiding</b>: frequency, urgency, dysuria</li><li>Symptoms <b>intermittent</b>; exam usually <b>normal</b></li><li>DDx: UTI, cystitis, prostatitis, stones, BPH, renal cancer</li></ul>" +
          "<div class=\"callout\">Painless gross hematuria in an older smoker = bladder cancer until proven otherwise (standard teaching).</div>" }
      ],
      test: [
        q("What is the most common malignancy of the GU tract?", "Bladder cancer", ["Renal cell carcinoma", "Penile cancer", "Testicular cancer"], "The deck names bladder cancer.", 0),
        q("What is the most common histology of bladder cancer in the US?", "Urothelial (transitional cell) carcinoma", ["Squamous cell carcinoma", "Adenocarcinoma", "Small cell carcinoma"], "Urothelial carcinoma is 90% in the US.", 0),
        q("What is the male to female ratio of bladder cancer?", "3:1", ["1:1", "1:3", "10:1"], "Men are affected three times as often.", 0),
        q("Why do women with bladder cancer tend to have a worse prognosis?", "Delayed diagnosis", ["More aggressive histology always", "No treatment exists for women", "Lower smoking rates"], "Hematuria in women is often blamed on UTI first.", 0),
        q("Which parasitic infection raises bladder cancer risk?", "Schistosomiasis", ["Giardiasis", "Malaria", "Toxoplasmosis"], "Schistosomiasis is a risk in Africa and the Middle East.", 1),
        q("Which chemotherapy drug is a bladder cancer risk factor?", "Cyclophosphamide", ["Cisplatin", "Vincristine", "Methotrexate"], "Cyclophosphamide is on the deck's list.", 1),
        q("What is the classic symptom of bladder cancer?", "Painless hematuria", ["Painful hematuria with flank colic", "Urinary retention", "Fever"], "Hematuria without pain is the hallmark.", 2)
      ],
      apply: [
        q("A 62-year-old retired construction painter and 40 pack-year smoker has painless gross hematuria and urgency; UA has no infection. What is most likely?", "Bladder cancer", ["Kidney stone", "UTI", "Prostatitis"], "Smoking and occupational chemicals plus painless hematuria point to bladder cancer.", 2),
        q("Which part of that painter's history is a risk factor besides smoking?", "Occupational chemical exposure", ["Retirement", "Age only", "Married status"], "Paints, dyes and solvents are occupational carcinogens.", 1),
        q("A 70-year-old woman has been treated three times for 'UTI' with hematuria, but cultures were negative. What should be considered?", "Bladder cancer", ["More antibiotics", "Interstitial cystitis only", "Vaginal atrophy only"], "Delayed diagnosis in women worsens outcomes.", 2),
        q("A patient who takes large daily doses of acetaminophen and ibuprofen for years asks about cancer risk. Which cancer?", "Bladder cancer", ["Testicular cancer", "Penile cancer", "Wilms tumor"], "Analgesic abuse is a bladder cancer risk factor.", 1)
      ]
    },
    /* ------------------------------------------------------------ 6 */
    {
      id: "06-bladder-cancer-workup-treatment",
      title: "6. Bladder cancer: workup, TURBT, CT urography, NMIBC vs MIBC",
      description: "Describe evaluation, including Transurethral Resection Of Bladder Tumor. Recognize the role of CT urography. Recognize treatment for Non-Muscle Invasive Bladder Cancer. Describe additional workup for Muscle-Invasive Bladder Cancer, and recognize treatment.",
      cards: [
        { title: "Workup", highYield: true, html:
          "<ol><li><b>UA</b> (RBCs, rule out UTI) and <b>cytology</b> (poor sensitivity, good specificity)</li><li><b>Cystoscopy = gold standard</b></li><li><b>TURBT</b> (transurethral resection of bladder tumor): removes the visible tumor for <b>diagnosis and treatment</b>; pathology gives type, grade, margins; wound heals in about 6 weeks</li><li><b>CT urography</b> (or CT abdomen/pelvis with and without contrast): checks the <b>upper tract</b> and rules out a <b>second primary</b></li></ol>" +
          "<p>Ultrasound is not routine (may help the DDx); MRI works but is used less; IVP is no longer common.</p>" },
        { title: "NMIBC vs MIBC", highYield: true, html:
          "<table><tr><th></th><th>Non-muscle invasive (NMIBC)</th><th>Muscle-invasive (MIBC)</th></tr>" +
          "<tr><th>First step</th><td>Everyone: <b>one post-op intravesical chemotherapy</b> instillation</td><td>Look for spread: <b>chest imaging</b> (CXR or CT); bone scan or PET if needed</td></tr>" +
          "<tr><th>Then</th><td>Risk-stratify low/intermediate/high → more intravesical therapy or cystectomy; <b>ongoing surveillance</b></td><td><b>Neoadjuvant chemotherapy then radical cystectomy</b> (gold standard)</td></tr>" +
          "<tr><th>Metastatic</th><td colspan=\"2\">Chemotherapy and immunotherapy</td></tr></table>" +
          "<p>5-year survival: in situ &gt; 95%, localized ~70%, regional ~40%, metastatic 8%.</p>" }
      ],
      test: [
        q("What is the gold standard test for bladder cancer?", "Cystoscopy", ["Urine cytology", "Ultrasound", "IVP"], "Direct look at the bladder lining.", 0),
        q("What does urine cytology offer for bladder cancer?", "Poor sensitivity, good specificity", ["High sensitivity, poor specificity", "Perfect accuracy", "Nothing useful"], "A positive result is meaningful but a negative one isn't.", 0),
        q("What does a TURBT do?", "Removes the visible tumor for both diagnosis and treatment", ["Removes the whole bladder", "Checks the upper tract", "Measures PSA"], "The specimen gives type, grade and margins.", 0),
        q("Why is CT urography ordered in bladder cancer?", "To evaluate the upper tract and rule out a second primary", ["To measure bladder volume", "To check the prostate", "To find kidney stones only"], "Urothelial cancer can arise anywhere along the tract.", 0),
        q("What does every patient with NMIBC receive after TURBT?", "A single post-op instillation of intravesical chemotherapy", ["Radical cystectomy", "Systemic chemotherapy", "Nothing"], "One intravesical dose is given to all.", 1),
        q("Which extra test is needed once MIBC is found?", "Chest imaging for lung metastases", ["Scrotal ultrasound", "PSA", "Urine culture"], "MIBC can spread to nodes and lungs.", 1),
        q("What is the gold standard treatment for MIBC?", "Neoadjuvant chemotherapy then radical cystectomy", ["Intravesical chemo only", "TURBT alone", "Watchful waiting"], "Chemo first, then remove the bladder.", 1)
      ],
      apply: [
        q("A 65-year-old smoker has painless gross hematuria and a negative urine culture. What is the key next step?", "Refer for cystoscopy", ["Antibiotics for 2 weeks", "Repeat UA in a year", "Renal biopsy"], "Cystoscopy is the gold standard for suspected bladder cancer.", 0),
        q("Cystoscopy shows a small papillary tumor that is removed by TURBT; pathology shows no muscle invasion. What is given next?", "A single dose of intravesical chemotherapy, then surveillance", ["Radical cystectomy now", "Cisplatin then cystectomy", "Pelvic radiation only"], "NMIBC gets one intravesical instillation and risk-based follow-up.", 1),
        q("Pathology from a TURBT shows high-grade urothelial carcinoma invading the muscle layer (T2). What is the treatment?", "Cisplatin-based neoadjuvant chemotherapy then radical cystectomy", ["Intravesical chemotherapy only", "Repeat TURBT every month", "No treatment"], "MIBC gold standard is neoadjuvant chemo then cystectomy.", 1),
        q("Before cystectomy for MIBC, which imaging looks for spread?", "Chest imaging and CT urography", ["Scrotal ultrasound", "Brain MRI only", "Bone densitometry"], "MIBC needs chest imaging for mets and CT urography for the upper tract.", 1)
      ]
    },
    /* ------------------------------------------------------------ 7 */
    {
      id: "07-penile-cancer",
      title: "7. Penile cancer",
      description: "Describe most common cell type and epidemiology (age/race). Describe associated risk factors. Recognize clinical features. Recognize when a biopsy is warranted and how to evaluate lymph nodes. Compare management for localized small tumors with low recurrence risk, larger tumors with higher recurrence risk, and invasive disease.",
      cards: [
        { title: "Who and why", highYield: true, html:
          "<ul><li><b>Squamous cell carcinoma 95%</b></li><li>Common in resource-limited countries (10-20% of male cancers); <b>&lt; 1%</b> in the US</li><li>Similar in Black and white men; <b>higher in Hispanic</b> men; usually <b>over 60</b></li><li>Risks: <b>HPV/genital warts</b>, <b>phimosis</b> (uncircumcised), <b>tobacco</b> (smoked or chewed), obesity, possibly HIV</li></ul>" },
        { title: "Presentation and workup", highYield: true, html:
          "<ul><li><b>Painless lump or non-healing ulcer</b>, most often on the <b>glans</b>; sometimes inguinal LAD</li><li>Found early (visible); distant mets &lt; 10%</li><li>Signs of infection (erythema, edema, discharge, warmth)? <b>Treat infection first</b></li><li>No infection signs, or <b>not resolved after 6 weeks</b>: <b>biopsy</b> (incisional punch/shave or excisional)</li><li>Nodes: <b>palpable inguinal LAD → FNA</b>; <b>no LAD → CT</b></li></ul>" },
        { title: "Management", highYield: true, html:
          "<table><tr><th>Small, low recurrence risk</th><td><b>Organ-preserving</b>: excision, laser ablation, local radiation, <b>partial penectomy</b></td></tr>" +
          "<tr><th>Larger, higher recurrence risk</th><td><b>Total penectomy</b></td></tr>" +
          "<tr><th>Invasive (+ inguinal nodes)</th><td><b>Adjuvant chemotherapy or radiation</b></td></tr></table>" +
          "<p>5-year survival: localized ~80%, regional ~50%, distant ~10%.</p>" }
      ],
      test: [
        q("What is the most common cell type of penile cancer?", "Squamous cell carcinoma", ["Adenocarcinoma", "Melanoma", "Urothelial carcinoma"], "SCC makes up 95%.", 0),
        q("In the US, which group has a higher rate of penile cancer?", "Hispanic men", ["Asian men", "Teenagers", "Circumcised newborns"], "Rates are higher in Hispanic men.", 0),
        q("Which foreskin condition is a risk factor for penile cancer?", "Phimosis", ["Paraphimosis only after surgery", "Hypospadias", "Peyronie disease"], "An unretractable foreskin traps irritants and HPV.", 0),
        q("Which virus is linked to penile cancer?", "HPV", ["EBV", "Hepatitis B", "CMV"], "Genital warts and HPV are risk factors.", 0),
        q("Where do most penile cancers occur?", "The glans", ["The base of the shaft", "The scrotum", "The perineum"], "Most are distal on the glans.", 1),
        q("How long can a suspected infectious penile lesion be treated before biopsy?", "6 weeks", ["6 months", "1 day", "1 year"], "Biopsy if it does not resolve after 6 weeks.", 1),
        q("How are palpable inguinal nodes evaluated in penile cancer?", "Fine-needle aspiration", ["CT only", "Observation", "PET only"], "Palpable LAD gets FNA; no LAD gets CT.", 1),
        q("What is the treatment for a large penile cancer with high recurrence risk?", "Total penectomy", ["Laser ablation", "Topical steroids", "Circumcision only"], "Larger tumors need penile amputation.", 2)
      ],
      apply: [
        q("A 60-year-old uncircumcised man has a 2 cm ulcer with raised edges on the glans for 6 months that didn't improve with Neosporin. No nodes are felt. What is next?", "Punch biopsy of the lesion", ["Another month of antibiotic cream", "Total penectomy now", "Reassurance"], "A non-healing lesion needs a biopsy.", 1),
        q("A man has a red, warm, swollen penile lesion with discharge. What is the first step?", "Treat infection first and recheck", ["Immediate penectomy", "Biopsy today", "PET scan"], "Signs of infection are treated first; biopsy if not resolved in 6 weeks.", 1),
        q("Biopsy shows SCC of the penis and no nodes are palpable. How are the nodes evaluated?", "CT scan", ["FNA of a node", "No evaluation", "Lymphangiogram"], "Without palpable LAD, CT assesses the nodes.", 1),
        q("A small, low-risk penile SCC is found on the glans. Which approach fits?", "Organ-preserving treatment such as partial penectomy", ["Total penectomy", "Chemotherapy only", "Nothing"], "Small low-risk tumors get organ-preserving therapy.", 2),
        q("Penile SCC has spread to the inguinal nodes. What is added after surgery?", "Adjuvant chemotherapy or radiation", ["Nothing", "Androgen deprivation", "Intravesical chemotherapy"], "Invasive disease with positive nodes gets adjuvant therapy.", 2)
      ]
    },
    /* ------------------------------------------------------------ 8 */
    {
      id: "08-testicular-cancer-basics",
      title: "8. Testicular cancer: who, germ cell types, risks and presentation",
      description: "Recognize epidemiology (age and race). Describe Germ Cell Tumor (GCT) subtypes. Describe risk factors. Recognize clinical features and differential diagnoses.",
      cards: [
        { title: "Who", highYield: true, html:
          "<ul><li><b>Most common solid malignancy in men 15-40</b></li><li>About 9000 cases a year in the US, &lt; 500 deaths: highly treatable</li><li>Most often <b>white</b> men; rising in Black and Hispanic men</li><li><b>95% are germ cell tumors</b></li></ul>" },
        { title: "Seminoma vs nonseminoma", highYield: true, html:
          "<table><tr><th></th><th>Seminoma (SGCT)</th><th>Nonseminoma (NSGCT)</th></tr>" +
          "<tr><th>Cells</th><td>Pure, primitive germ cells</td><td>Mix: <b>yolk sac, choriocarcinoma, embryonal, teratoma</b></td></tr>" +
          "<tr><th>Behavior</th><td><b>Less aggressive</b>, slower</td><td><b>Aggressive</b>, grows and invades fast</td></tr>" +
          "<tr><th>Ultrasound</th><td>Well-defined, <b>hypoechoic, solid</b>, no cysts, more vascular</td><td><b>Irregular, heterogeneous</b>, <b>microcalcifications</b>, cystic areas, more vascular</td></tr>" +
          "<tr><th>Markers</th><td><b>PLAP</b> ↑ (β-hCG, LDH may rise)</td><td><b>AFP</b> ↑ (β-hCG, LDH)</td></tr></table>" +
          "<div class=\"callout\">AFP up = nonseminoma. A \"seminoma\" with a high AFP is treated as a nonseminoma (standard teaching).</div>" },
        { title: "Risk factors and presentation", highYield: true, html:
          "<ul><li>Risks: <b>cryptorchidism</b>, <b>hypospadias</b>, <b>prior or family testicular cancer</b>, <b>Klinefelter</b>, Down, Peutz-Jeghers; suggested: heavy marijuana, in-utero estrogen, HIV</li><li><b>Painless nodule or swelling in one testicle</b> (most common); dull ache or heaviness 30%; acute pain &lt; 10%; gynecomastia; <b>supraclavicular LAD = mets</b></li><li>A <b>solid, firm testicular mass</b> is cancer until proven otherwise</li><li>DDx: epididymal cyst, hydrocele, varicocele, orchitis, epididymitis, hernia, spermatocele, torsion, renal colic, sebaceous cyst, lipoma, fibrous plaque</li></ul>" }
      ],
      test: [
        q("What is the most common solid malignancy in men 15-40?", "Testicular cancer", ["Prostate cancer", "Bladder cancer", "Renal cell carcinoma"], "The deck names testicular cancer.", 0),
        q("What share of testicular cancers are germ cell tumors?", "95%", ["50%", "10%", "75%"], "Almost all are GCTs.", 0),
        q("Which germ cell tumor is less aggressive and slower growing?", "Seminoma", ["Embryonal carcinoma", "Choriocarcinoma", "Yolk sac tumor"], "Seminomas are pure primitive germ cells.", 1),
        q("Which cell type belongs to nonseminomas?", "Yolk sac tumor", ["Pure primitive germ cell", "Leydig cell", "Sertoli cell"], "Nonseminomas mix yolk sac, chorio, embryonal and teratoma.", 1),
        q("Which undescended testicle history raises testicular cancer risk?", "Cryptorchidism", ["Varicocele", "Hydrocele", "Spermatocele"], "Cryptorchidism is a major risk factor.", 2),
        q("Which genetic syndrome raises testicular cancer risk?", "Klinefelter syndrome", ["Turner syndrome", "Marfan syndrome", "Lynch syndrome"], "Klinefelter, Down and Peutz-Jeghers are listed.", 2),
        q("What is the most common presentation of testicular cancer?", "Painless nodule or swelling in one testicle", ["Acute severe pain", "Fever and dysuria", "Bilateral swelling"], "Acute pain occurs in under 10%.", 2),
        q("What does supraclavicular lymphadenopathy suggest in testicular cancer?", "Metastases", ["Infection", "Torsion", "Benign cyst"], "Spread follows lymph up to the chest.", 2)
      ],
      apply: [
        q("A 26-year-old notices a firm, painless lump on his right testicle while showering. What should you assume until proven otherwise?", "Testicular cancer", ["Epididymal cyst", "Varicocele", "Hydrocele"], "A solid testicular mass is cancer until ruled out.", 2),
        q("A 30-year-old who had an undescended testis fixed as a toddler asks about his risk. Which cancer is he at higher risk for?", "Testicular cancer", ["Penile cancer", "Bladder cancer", "Wilms tumor"], "Cryptorchidism raises testicular cancer risk even after repair.", 2),
        q("A 22-year-old has sudden severe testicular pain for 2 hours, a high-riding testis and no cremasteric reflex. Which DDx is this?", "Testicular torsion", ["Seminoma", "Varicocele", "Spermatocele"], "Acute pain is uncommon in cancer; this is torsion (standard teaching).", 2),
        q("A 28-year-old with a testicular mass has new gynecomastia. What does it suggest?", "A hormone-producing germ cell tumor", ["Normal puberty", "Klinefelter only", "Spermatocele"], "Gynecomastia is an uncommon feature of testicular cancer (β-hCG, standard teaching).", 2)
      ]
    },
    /* ------------------------------------------------------------ 9 */
    {
      id: "09-testicular-cancer-workup-treatment",
      title: "9. Testicular cancer: ultrasound, markers, orchiectomy, treatment, TSE",
      description: "Choose appropriate evaluation of a patient when testicular cancer is in the differential. Correlate ultrasound findings with benign testicular cysts, seminomas, and Nonseminomas. Correlate tumor markers with subtype of GCT. Recall imaging used to evaluate for spread. Describe how definitive diagnosis and treatment is performed. Recall importance of sperm cryopreservation prior to surgery. Recall treatment for advanced disease. Provide patient education on performing a self-testicular examination, and describe its importance.",
      cards: [
        { title: "Ultrasound first", highYield: true, html:
          "<table><tr><th>Gold standard first test</th><td><b>Scrotal ultrasound</b></td></tr>" +
          "<tr><th>Benign cyst</th><td>Well-defined, <b>anechoic (black)</b>, <b>no vascularity</b></td></tr>" +
          "<tr><th>Seminoma</th><td>Well-defined, <b>hypoechoic, solid</b>, no cysts, ↑ vascularity</td></tr>" +
          "<tr><th>Nonseminoma</th><td><b>Irregular, heterogeneous</b>, <b>calcifications (microlithiasis)</b>, cystic parts, ↑ vascularity</td></tr></table>" },
        { title: "Tumor markers", highYield: true, html:
          "<table><tr><th>AFP</th><td><b>Nonseminoma</b></td></tr><tr><th>β-hCG</th><td>Either GCT; most with <b>choriocarcinoma</b></td></tr><tr><th>PLAP</th><td><b>Seminoma</b></td></tr><tr><th>LDH</th><td>Either GCT; least specific</td></tr></table>" +
          "<div class=\"callout\"><b>Normal tumor markers do NOT rule out cancer.</b> Markers help most in <b>monitoring after treatment</b>.</div>" },
        { title: "Diagnosis, staging, treatment", highYield: true, html:
          "<ul><li>Spread: <b>contrast CT abdomen/pelvis</b> + <b>chest x-ray or CT</b></li><li><b>No testicular biopsy</b> (can seed tumor)</li><li><b>Radical inguinal orchiectomy</b> = diagnosis and treatment</li><li>Before surgery: offer <b>sperm cryopreservation</b> and refer to fertility</li><li>Stage from pathology + imaging + markers; <b>advanced disease: cisplatin-based chemotherapy</b></li><li>5-year survival ~95% (stage I 99%, II 96%, III 71-95%)</li></ul>" },
        { title: "Testicular self-exam", html:
          "<p>Teach teens and young men: easy, free, saves lives. Do it monthly after a warm shower; roll each testicle between thumb and fingers; feel for a hard lump, size change or heaviness; the epididymis at the back is normal; report changes promptly (standard teaching for the steps).</p>" }
      ],
      test: [
        q("What is the first-line imaging for a testicular mass?", "Scrotal ultrasound", ["CT abdomen", "MRI pelvis", "Testicular biopsy"], "Ultrasound is the gold standard first test.", 0),
        q("How does a benign testicular cyst look on ultrasound?", "Well-defined, anechoic, non-vascular", ["Irregular with calcifications", "Hypoechoic solid and vascular", "Heterogeneous with cysts and flow"], "Black fluid with no flow is benign.", 0),
        q("Which ultrasound pattern suggests a seminoma?", "Well-defined, hypoechoic, solid, vascular", ["Anechoic and avascular", "Irregular with microcalcifications", "Normal testis"], "Seminomas are uniform solid masses.", 0),
        q("Which ultrasound pattern suggests a nonseminoma?", "Irregular, heterogeneous, with calcifications and cystic areas", ["Anechoic and avascular", "Uniform hypoechoic solid", "Bright echogenic fat only"], "Mixed cell types make a mixed picture.", 0),
        q("Which tumor marker rises in nonseminomas but not pure seminomas?", "AFP", ["PLAP", "PSA", "CEA"], "AFP points to a nonseminoma.", 1),
        q("Which tumor marker is linked to seminoma?", "PLAP", ["AFP", "CA-125", "PSA"], "PLAP rises in seminomas.", 1),
        q("Which tumor marker is highest with choriocarcinoma?", "β-hCG", ["AFP", "PLAP", "LDH"], "β-hCG is most linked to choriocarcinoma.", 1),
        q("Why is testicular biopsy avoided?", "It may spread tumor cells", ["It is too painful", "It is never accurate", "It causes torsion"], "Biopsy risks seeding the scrotum.", 2),
        q("What procedure both diagnoses and treats testicular cancer?", "Radical inguinal orchiectomy", ["Scrotal biopsy", "TURBT", "Vasectomy"], "The removed testis gives the histology.", 2),
        q("What should be offered before orchiectomy?", "Sperm cryopreservation", ["Vasectomy", "Testosterone injections", "A second ultrasound only"], "Treatment can affect fertility.", 2),
        q("What is added for advanced testicular cancer?", "Cisplatin-based chemotherapy", ["Androgen deprivation", "Intravesical chemotherapy", "Pembrolizumab alone"], "Germ cell tumors respond well to cisplatin.", 2)
      ],
      apply: [
        q("A 24-year-old's scrotal ultrasound after a sports injury shows an irregular heterogeneous mass with calcifications and flow; AFP and β-hCG are high. What is the likely tumor?", "Nonseminomatous germ cell tumor", ["Seminoma", "Simple cyst", "Hematoma only"], "Heterogeneous mass plus AFP means nonseminoma.", 1),
        q("A 32-year-old has a well-defined hypoechoic solid testicular mass with normal AFP and β-hCG. What is true?", "Cancer is still likely; normal markers don't rule it out", ["Markers are normal, so it is benign", "Repeat ultrasound in a year", "Biopsy through the scrotum"], "Normal tumor markers do not rule out malignancy.", 1),
        q("A 27-year-old with a likely testicular cancer is scheduled for orchiectomy and wants children someday. What should you do first?", "Offer sperm banking and refer to fertility", ["Proceed without discussion", "Biopsy the other testis", "Start chemotherapy first"], "Discuss cryopreservation before surgery.", 2),
        q("After orchiectomy for a nonseminoma, which tests look for spread?", "Contrast CT abdomen/pelvis and chest imaging", ["Bone scan only", "Brain MRI only", "PSA"], "CT and chest imaging stage the disease.", 2),
        q("An 18-year-old asks how to check himself for testicular cancer. Which advice fits?", "Monthly after a warm shower, roll each testis and report any hard lump", ["Only check if it hurts", "Once every 5 years", "Squeeze hard until painful"], "TSE is easy, free and catches cancer early (standard teaching for the steps).", 3),
        q("A testicular ultrasound shows a well-defined, black, non-vascular round area. What is it?", "Benign cyst", ["Seminoma", "Nonseminoma", "Abscess"], "Anechoic and avascular means fluid, not tumor.", 0)
      ]
    },
    /* ------------------------------------------------------------ 10 */
    {
      id: "10-prostate-cancer-basics-and-screening",
      title: "10. Prostate cancer: who, features, screening and PSA",
      description: "Recognize the most common male malignancy. Describe the cancer properties. Recognize epidemiology (age and race). Recall risk factors. Describe clinical features, including digital rectal examination findings. Summarize risks/benefits of prostate cancer screening. Describe PSA screening (timeframe for average and increased risk). Interpret PSA results and choose the next step, including patients on finasteride or dutasteride.",
      cards: [
        { title: "Who and what", highYield: true, html:
          "<ul><li><b>Most common male cancer</b> (1 in 10 men)</li><li><b>Slow-growing adenocarcinoma</b>; most men die of something else</li><li>Usually <b>over 65</b>, rare under 40</li><li><b>Highest incidence in Black men</b></li><li>Risks: <b>first-degree relative</b>, <b>Black race</b>, <b>BRCA</b> or <b>Lynch syndrome</b></li></ul>" +
          "<p>Features: usually <b>none</b> (found by screening); sometimes LUTS, hematuria, hematospermia; 6% have mets at diagnosis, with <b>bone pain</b> (bone is the most common site). <b>DRE</b>: asymmetric enlargement or a nodule, but the prostate is more often normal.</p>" },
        { title: "Screening", highYield: true, html:
          "<table><tr><th>Benefits</th><td>Fewer late-stage cancers and deaths; simple blood test</td></tr><tr><th>Risks</th><td>False positives, biopsies, anxiety, <b>overdiagnosis</b> of cancers that would never have mattered</td></tr></table>" +
          "<ul><li><b>PSA every 1-2 years</b></li><li><b>Average risk: start at 50</b></li><li><b>Risk factors: start at 40-45</b></li><li>Stop around <b>70-75</b> or when life expectancy &lt; <b>10 years</b></li></ul>" },
        { title: "Reading a PSA", highYield: true, html:
          "<table><tr><th>&lt; 4</th><td>Normal</td></tr><tr><th>4-10</th><td><b>Repeat in 8 weeks</b>; still &gt; 4 → urology</td></tr><tr><th>&gt; 10</th><td><b>Urology</b></td></tr><tr><th>Rise ≥ 0.75/year</th><td>Urology</td></tr></table>" +
          "<div class=\"callout\"><b>Finasteride (Proscar) or dutasteride (Avodart)</b> lower PSA: <b>add 2</b> to the result (standard teaching: they roughly halve it). On these drugs a rise of <b>≥ 0.5</b> goes to urology.</div>" }
      ],
      test: [
        q("What is the most common cancer in men?", "Prostate cancer", ["Testicular cancer", "Bladder cancer", "RCC"], "About 1 in 10 men are diagnosed.", 0),
        q("Which race has the highest incidence of prostate cancer?", "Black men", ["White men", "Asian men", "Hispanic men"], "Black men have the highest incidence.", 0),
        q("What is the most common site of prostate cancer metastasis?", "Bone", ["Liver", "Brain", "Lung"], "Bone pain is the classic sign of mets.", 0),
        q("What is the most common DRE finding in prostate cancer?", "A normal prostate", ["A hard nodule every time", "Tender boggy prostate", "Absent prostate"], "The prostate is more often normal on DRE.", 0),
        q("At what age does PSA screening start for average-risk men?", "50", ["30", "40", "65"], "Average risk starts at 50.", 1),
        q("At what age does PSA screening start for men with risk factors?", "40-45", ["18", "50", "60"], "Black men or a family history start earlier.", 1),
        q("When is PSA screening stopped?", "Around 70-75 or life expectancy under 10 years", ["At 50", "Never", "After one normal PSA"], "Screening won't help if life expectancy is short.", 1),
        q("What is the next step for a PSA of 6 ng/mL?", "Repeat in 8 weeks", ["Immediate prostatectomy", "Ignore it", "Start ADT"], "PSA 4-10 is repeated before referral.", 2),
        q("A man on finasteride (Proscar) has a PSA of 3.0. How should it be read?", "As about 5.0, abnormal", ["As 3.0, normal", "As 1.5", "As 6.0 doubled then halved"], "Add 2 to the PSA on 5-alpha reductase inhibitors.", 2)
      ],
      apply: [
        q("A 48-year-old Black man whose father had prostate cancer at 55 asks about screening. What fits?", "He should already be screened with PSA", ["Wait until 50", "Wait until 65", "No screening ever"], "With risk factors, start at 40-45.", 1),
        q("A 48-year-old high-risk man has a PSA of 11.5 and a normal DRE. What is next?", "Refer to urology", ["Repeat PSA in a year", "Reassure because DRE is normal", "Start finasteride"], "A PSA over 10 goes to urology.", 2),
        q("A 60-year-old's PSA is 5.2; repeated 8 weeks later it is 5.0. What next?", "Refer to urology", ["Stop screening", "Repeat in 5 years", "Start ADT"], "Still over 4 on repeat means referral.", 2),
        q("A man on dutasteride (Avodart) for BPH has PSA 1.4 last year and 2.0 now. What next?", "Refer to urology for a rise of at least 0.5", ["Normal, no action", "Double the dutasteride", "Repeat in 5 years"], "On these drugs a rise of 0.5 or more needs urology.", 2),
        q("An 82-year-old with severe heart failure and a 2-year life expectancy asks for a PSA. What is best?", "Advise against screening", ["Order PSA every 6 months", "Order a biopsy", "Start ADT"], "Screening isn't helpful with life expectancy under 10 years.", 1),
        q("A 70-year-old has new back pain and a PSA of 85. What is the concern?", "Bone metastases from prostate cancer", ["Muscle strain only", "BPH", "Kidney stone"], "Bone is the most common site of prostate mets.", 0)
      ]
    },
    /* ------------------------------------------------------------ 11 */
    {
      id: "11-prostate-cancer-gleason-treatment",
      title: "11. Prostate cancer: Gleason, treatment, ADT and follow-up",
      description: "Briefly describe Gleason score (less aggressive vs. more aggressive). Choose the most appropriate management. Describe Androgen Deprivation Therapy and its role in treating prostate cancer. Describe surveillance for patients following definitive treatment of their prostate cancer.",
      cards: [
        { title: "Biopsy and Gleason", highYield: true, html:
          "<p>Urology decides on biopsy with the patient: <b>TRUS- or MRI-guided biopsy</b>.</p>" +
          "<table><tr><th>Gleason</th><th>Grade group</th><th>Risk</th></tr>" +
          "<tr><td><b>≤ 6</b></td><td>1</td><td><b>Low</b>: well differentiated, slow</td></tr>" +
          "<tr><td><b>7 (3+4)</b></td><td>2</td><td>Intermediate, <b>favorable</b></td></tr>" +
          "<tr><td><b>7 (4+3)</b></td><td>3</td><td>Intermediate, <b>unfavorable</b></td></tr>" +
          "<tr><td><b>8</b></td><td>4</td><td><b>High</b></td></tr><tr><td><b>9-10</b></td><td>5</td><td><b>Very high</b>: poorly differentiated, spreads</td></tr></table>" },
        { title: "Treatment by risk", highYield: true, html:
          "<table><tr><th>Localized, Gleason ≤ 7</th><td>Shared decision: <b>active surveillance</b> or definitive local therapy (<b>radical prostatectomy</b>, <b>brachytherapy</b>, <b>external beam radiation</b>)</td></tr>" +
          "<tr><th>Localized, Gleason 8-10</th><td><b>Radical prostatectomy with node dissection</b> or <b>radiation with neoadjuvant ADT</b></td></tr>" +
          "<tr><th>Advanced / metastatic</th><td>Systemic: <b>ADT</b>, chemotherapy, immunotherapy, palliative care</td></tr></table>" },
        { title: "ADT and follow-up", highYield: true, html:
          "<ul><li><b>Androgens feed prostate cancer</b>: lowering testosterone slows or shrinks it</li><li><b>Surgical (orchiectomy)</b> or <b>medical</b> (for example leuprolide (Lupron), a GnRH agonist; standard teaching)</li><li>With radiation for high risk; <b>primary treatment in metastatic disease</b> (70-80% respond)</li></ul>" +
          "<table><tr><th>After prostatectomy</th><td>PSA every 6-12 months; should be <b>undetectable (&lt; 0.1)</b>; detectable = persistent or recurrent disease</td></tr>" +
          "<tr><th>After radiation</th><td>Benign tissue remains, so harder to read; <b>rise &gt; 2 above the lowest PSA (nadir)</b> = relapse</td></tr></table>" +
          "<p>5-year survival: localized nearly 100%, metastatic 30-80%.</p>" }
      ],
      test: [
        q("What Gleason score is low risk?", "6 or less", ["7", "8", "9-10"], "Gleason 6 or less is well differentiated.", 0),
        q("Which Gleason 7 pattern is less favorable?", "4+3", ["3+4", "They are identical", "Neither is intermediate"], "4+3 has more of the higher-grade pattern.", 0),
        q("What Gleason score is high risk?", "8-10", ["5", "6", "7 (3+4)"], "8 to 10 is poorly differentiated and aggressive.", 0),
        q("How is prostate cancer diagnosed?", "TRUS- or MRI-guided biopsy", ["PSA alone", "DRE alone", "Urine cytology"], "Histopathology confirms the diagnosis.", 0),
        q("Which option is reasonable for localized low-risk prostate cancer?", "Active surveillance", ["Immediate chemotherapy", "Orchiectomy", "Palliative care only"], "Low-risk disease may be watched with shared decision-making.", 1),
        q("What is the primary treatment for metastatic prostate cancer?", "Androgen deprivation therapy", ["Active surveillance", "Brachytherapy alone", "TURBT"], "ADT works in 70-80% of metastatic cases.", 2),
        q("What should the PSA be after radical prostatectomy?", "Undetectable (under 0.1)", ["Under 4", "Under 10", "Same as before surgery"], "No prostate tissue should remain to make PSA.", 2),
        q("What PSA change signals relapse after radiation?", "A rise of more than 2 above the nadir", ["Any detectable PSA", "PSA under 0.1", "A drop of 2"], "Residual benign tissue makes some PSA expected.", 2)
      ],
      apply: [
        q("Biopsy shows Gleason 7 (3+4) localized prostate cancer in a 48-year-old who wants a cure. Which option fits?", "Radical prostatectomy", ["ADT alone", "Chemotherapy", "Palliative care"], "Definitive local therapy is an option for intermediate-risk localized disease.", 1),
        q("A 72-year-old has Gleason 6 localized cancer and wants to avoid side effects. What fits?", "Active surveillance", ["Immediate orchiectomy", "Chemotherapy", "Cystectomy"], "Low-risk disease can be watched.", 1),
        q("A man has Gleason 9 cancer confined to the prostate. Which plan fits the deck?", "Radiation with neoadjuvant ADT, or prostatectomy with node dissection", ["Active surveillance", "No treatment", "Finasteride (Proscar)"], "High-risk localized disease needs aggressive local therapy.", 1),
        q("A man with widespread bone metastases from prostate cancer starts treatment. What is the mainstay?", "Androgen deprivation therapy", ["Active surveillance", "Partial prostatectomy", "Intravesical chemotherapy"], "ADT is primary therapy for metastatic disease.", 2),
        q("Two years after radical prostatectomy, a man's PSA is 0.4. What does it mean?", "Persistent or recurrent cancer", ["Normal finding", "Lab error always", "BPH"], "PSA should be undetectable after prostatectomy.", 2),
        q("After radiation, a man's PSA nadir was 0.8 and now it is 1.5. What does it mean?", "Not relapse yet, keep monitoring", ["Definite relapse", "Start ADT immediately", "Cancer is cured forever"], "Relapse after radiation is a rise of more than 2 above nadir.", 2)
      ]
    }
  ];
})();
