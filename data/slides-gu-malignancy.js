/* GU Malignancy (Wireman), slide by slide. Slide text: data/slide-text-gu-malignancy.js (generated).
   Pictures: images/malig-slides/. Slide 73's contact details are left out. Question ids
   "gu-malignancy|s<slide>|<i>", "gu-malignancy|<lo>|r|<i>": only append. */
(function () {
  "use strict";
  var S = SlideStudy.S, Q = SlideStudy.Q;

  SlideStudy.lecture({
    id: "gu-malignancy",
    title: "GU Malignancy",
    short: "GU Malignancy",
    by: "Wireman",
    img: "images/malig-slides/slide-{nnn}.webp",
    los: [
      /* ---------------------------------------------------------------- RCC */
      {
        id: "rcc", label: "Renal 1-8", title: "Renal cell carcinoma",
        objective: "Recognize the most common tissue type, how renal cancers are found and their epidemiology; VHL; risk factors; clinical features and Stauffer syndrome; evaluation; histologic subtypes; management of localized RCC; confirming metastatic RCC.",
        slides: [
          S(1, "Title: Malignancy of the GU system", {
            why: "<p>Five cancers in order: <b>renal, bladder, penile, testicular, prostate</b>. For each, know who gets it, risk factors, how it presents, the first test, the gold standard, and the treatment by stage.</p>"
          }),
          S(2, "Course outline", {
            why: "<p>The lesson order is renal, bladder, penile, testicular, prostate.</p>"
          }),
          S(3, "Lesson 1: Renal cancer", { why: "<p>Section divider.</p>" }),
          S(4, "Kidney cancer types", {
            pic: "<ul><li>Small diagram of the kidney in cross-section labeling the cortex, medulla, pyramids, calyces, renal pelvis and ureter.</li></ul>",
            why: "<p><b>RCC is the most common</b>. Transitional cell (urothelial) carcinoma starts in the <b>renal pelvis</b> and behaves like bladder cancer. <b>Wilms</b> is in children. Renal sarcoma is rare.</p>",
            q: [
              Q("Which kidney cancer is the most common?", "Renal cell carcinoma", ["Wilms tumor", "Renal sarcoma", "Urothelial carcinoma of the pelvis"], "RCC is the most common kidney cancer."),
              Q("Where does transitional cell carcinoma of the kidney begin?", "The renal pelvis", ["The cortex", "The glomerulus", "The adrenal gland"], "Urothelium lines the renal pelvis where the ureter meets the kidney.")
            ]
          }),
          S(5, "RCC: epidemiology and VHL", {
            why: "<p>Mostly <b>incidental</b> on imaging. Age <b>50-70</b>, <b>men 2:1</b>. Black and white equal; <b>highest in Hispanic and Native American</b> patients. <b>4% hereditary</b>, mainly <b>Von Hippel-Lindau</b> (many tumors, average life expectancy 49 from RCC).</p>",
            q: [
              Q("What share of RCC is hereditary?", "4%", ["40%", "90%", "None"], "Only 4% is due to hereditary genetics."),
              Q("What is the average life expectancy in Von Hippel-Lindau syndrome?", "49 years", ["19 years", "79 years", "Normal"], "High rates of RCC shorten life in VHL."),
              Q("What is the male to female ratio of RCC?", "2:1", ["1:2", "1:1", "10:1"], "Men are affected twice as often.")
            ]
          }),
          S(6, "RCC trends", {
            why: "<p>Incidence is <b>rising</b> (more imaging, more obesity and HTN), but <b>mortality is stable or slightly down</b>.</p>",
            q: [
              Q("Why has RCC incidence risen over recent decades?", "More imaging plus obesity and hypertension", ["Less smoking", "More fatty fish intake", "Lower dialysis use"], "Incidental findings and lifestyle factors drive the rise.")
            ]
          }),
          S(7, "RCC risk factors", {
            why: "<p>Up: <b>smoking</b> (cigarette, pipe, cigar), <b>BMI ≥ 30</b> (especially women), <b>HTN</b>, <b>long-term dialysis</b>, family history. Down: <b>modest alcohol</b> (≤ 2/day), <b>plant-based diet</b>, <b>fatty fish</b>.</p>",
            q: [
              Q("Which tobacco use raises RCC risk?", "Cigarettes, pipes and cigars", ["Only cigarettes", "Only chewing tobacco", "None"], "All smoked tobacco is listed."),
              Q("In which sex is obesity an especially strong RCC risk factor?", "Women", ["Men", "Children", "Neither"], "The slide notes BMI 30 or more, especially in women."),
              Q("How much alcohol does the deck link to LOWER RCC risk?", "Up to 2 drinks a day", ["None at all", "5 or more drinks a day", "Binge drinking"], "Modest alcohol is listed as reducing risk.")
            ]
          }),
          S(8, "RCC clinical features", {
            why: "<p>Most are <b>asymptomatic</b>. Classic triad: <b>hematuria, flank pain, palpable mass</b>, but few have all three. <b>Most common sign: hematuria</b>.</p>",
            q: [
              Q("How many RCC patients have the full classic triad?", "Only a small number", ["Almost all", "About half", "Every patient"], "The triad is classic but uncommon."),
              Q("What is the most common sign of RCC?", "Hematuria, gross or microscopic", ["Flank mass", "Fever", "Weight gain"], "Hematuria is the most common sign.")
            ]
          }),
          S(9, "RCC: paraneoplastic syndromes", {
            why: "<p>RCC is the <b>\"great mimicker\"</b>. <b>Stauffer syndrome</b>: liver dysfunction <b>without liver mets</b>. Also erythrocytosis, hypercalcemia, Cushing syndrome, HTN, high ESR.</p>",
            q: [
              Q("Why is RCC called the great mimicker?", "It causes many paraneoplastic syndromes", ["It looks like a cyst on every scan", "It only causes back pain", "It never causes symptoms"], "Paraneoplastic effects mimic other diseases."),
              Q("What defines Stauffer syndrome?", "Hepatic dysfunction with no liver metastases", ["Liver metastases with jaundice", "Kidney failure after contrast", "High calcium from bone mets"], "The liver tests are abnormal even without spread."),
              Q("Which electrolyte can RCC raise as a paraneoplastic effect?", "Calcium", ["Sodium", "Potassium", "Magnesium"], "Hypercalcemia is on the slide.")
            ]
          }),
          S(10, "RCC: imaging", {
            why: "<p><b>Ultrasound</b> may come first; if not clearly benign, <b>CT</b>. <b>Gold standard: CT with and without contrast</b> (size, consistency, location, enhancement, extension; accurate staging). <b>MRI</b> if CT is inconclusive.</p>",
            q: [
              Q("A kidney mass on ultrasound can't be called benign. What is next?", "Renal CT", ["Repeat ultrasound in a year", "Nuclear scan", "IVP"], "CT follows an indeterminate ultrasound."),
              Q("Why is contrast used on the RCC CT?", "To show enhancement of the mass", ["To treat the tumor", "To measure GFR", "To dissolve stones"], "Enhancement separates solid tumor from cysts."),
              Q("What is used if CT is inconclusive for a kidney mass?", "MRI", ["PET", "Plain film", "Cystoscopy"], "MRI is the next choice.")
            ]
          }),
          S(11, "RCC: tissue diagnosis and subtypes", {
            pic: "<ul><li>Histology panel of RCC types with gene links: clear cell 75% (VHL), papillary type 1 5% (Met), papillary type 2 10% (FH), chromophobe 5% and oncocytoma (BHD).</li></ul>",
            why: "<p>Definitive diagnosis needs <b>histopathology</b>, usually taken at <b>nephrectomy</b> rather than a needle biopsy first. Subtypes: <b>clear cell 75%</b>, papillary 15%, other 10%.</p>",
            q: [
              Q("Where is tissue for localized RCC usually obtained?", "During nephrectomy", ["CT-guided needle biopsy before surgery", "Urine cytology", "Bone marrow"], "Surgery gives the diagnosis and the treatment."),
              Q("What share of RCC is papillary?", "15%", ["75%", "1%", "50%"], "Clear cell 75%, papillary 15%, other 10%."),
              Q("Which gene is linked to clear cell RCC on the slide's figure?", "VHL", ["BRCA", "Met", "FH"], "Clear cell RCC is tied to VHL.")
            ]
          }),
          S(12, "RCC management", {
            why: "<p>Localized: <b>radical nephrectomy</b> (most often) or <b>partial</b> for small or bilateral lesions; <b>adjuvant pembrolizumab (Keytruda) for 1 year</b> if 5-year recurrence risk &gt; 30%. Metastatic: <b>biopsy a metastatic site</b>, clinical trials, targeted immunotherapy combinations such as <b>pembrolizumab (Keytruda) + axitinib (Inlyta)</b>.</p>",
            q: [
              Q("How long is adjuvant pembrolizumab (Keytruda) given after nephrectomy?", "1 year", ["1 week", "10 years", "For life"], "The slide gives 1 year for high recurrence risk."),
              Q("What recurrence risk qualifies a patient for adjuvant Keytruda?", "Over 30% at 5 years", ["Over 1%", "Over 90%", "Any risk"], "Only higher-risk patients get adjuvant therapy."),
              Q("Which drug is paired with pembrolizumab for advanced RCC?", "Axitinib (Inlyta)", ["Cisplatin", "Leuprolide (Lupron)", "Cyclophosphamide"], "The slide lists pembrolizumab plus axitinib.")
            ]
          }),
          S(13, "RCC prognosis", {
            why: "<p><b>Two thirds</b> are found early. 5-year survival <b>93%</b> early versus about <b>15%</b> metastatic.</p>",
            q: [
              Q("What is the 5-year survival of metastatic RCC?", "About 15%", ["93%", "50%", "99%"], "Survival falls sharply once RCC spreads."),
              Q("What share of RCC is found in early disease?", "Two thirds", ["One tenth", "One third", "All"], "Incidental imaging finds most RCC early.")
            ]
          })
        ],
        review: [
          Q("A 57-year-old former smoker has dull flank pain and microscopic hematuria; CT shows a 6 cm enhancing kidney mass with no spread. What is the plan?", "Radical nephrectomy with pathology", ["CT-guided biopsy then watch", "Chemotherapy first", "Repeat CT in a year"], "Likely RCC goes straight to surgery, with pathology confirming it."),
          Q("A patient with a kidney mass has abnormal LFTs and a normal liver on CT. What is this?", "Stauffer syndrome", ["Liver metastases", "Hepatitis", "Budd-Chiari"], "Liver dysfunction without mets is Stauffer syndrome."),
          Q("Which patient has the highest RCC risk?", "An obese hypertensive smoker on long-term dialysis", ["A vegan who eats fatty fish", "A 20-year-old athlete", "A woman who drinks one glass of wine a day"], "Smoking, obesity, HTN and dialysis all raise risk."),
          Q("After nephrectomy, pathology shows the most common RCC subtype. Which one?", "Clear cell", ["Papillary", "Chromophobe", "Oncocytoma"], "Clear cell is about 75% of RCC.")
        ]
      },
      /* ---------------------------------------------------------------- Wilms */
      {
        id: "wilms", label: "Renal 9", title: "Wilms tumor",
        objective: "Recall the age most affected by Nephroblastoma (Wilm's tumor). Identify the genetic correlation. Describe histology. Describe the clinical presentation. Identify initial workup and next steps.",
        slides: [
          S(14, "Nephroblastoma (Wilms tumor)", {
            why: "<p>Most common childhood kidney tumor, age <b>2-5</b>. Most in healthy children; <b>10% with WAGR (11p deletion)</b>. Histology: <b>favorable</b> vs <b>anaplastic</b> (10%, poor prognosis). Most common sign: <b>asymptomatic abdominal mass</b>; maybe pain, hematuria, N/V, fever, HTN.</p>",
            q: [
              Q("Who usually finds a Wilms tumor?", "A family member or the clinician at a well child check", ["The child, from pain", "A radiologist on a routine CXR", "A dentist"], "It is usually a painless mass noticed by family or at a WCC."),
              Q("What share of Wilms tumors have anaplasia?", "10%", ["50%", "90%", "None"], "Anaplasia in 10% means poor prognosis."),
              Q("What does WAGR stand for?", "Wilms, aniridia, GU anomalies, range of developmental delays", ["Wilms, asthma, gout, rash", "Weight loss, anemia, growth delay, renal failure", "Wilms, arthritis, glaucoma, rickets"], "WAGR is the 11p deletion syndrome (standard teaching for the letters).")
            ]
          }),
          S(15, "Wilms tumor: workup and treatment", {
            why: "<p><b>Ultrasound first</b>. Then all of: <b>CT abdomen with and without contrast</b> (extension, nodes), <b>CXR</b> (lung mets), <b>tissue</b> (CT-guided biopsy or at surgery). Enroll in trials; <b>surgery + chemotherapy ± radiation</b>.</p>",
            q: [
              Q("Which organ is checked for metastasis with a CXR in Wilms tumor?", "Lungs", ["Brain", "Bones of the hand", "Testes"], "The CXR looks for lung mets."),
              Q("What is the most effective therapy for Wilms tumor?", "Surgery plus chemotherapy, possibly radiation", ["Chemotherapy alone", "Observation", "Radiation alone"], "Multimodal therapy works best.")
            ]
          }),
          S(16, "Lesson summary: renal", { why: "<p>A blank \"Things I recall\" page: list RCC (most common, incidental, 50-70, VHL, smoking, triad, Stauffer, CT, clear cell, nephrectomy) and Wilms (2-5, WAGR, mass, ultrasound, CT + CXR, surgery + chemo).</p>" })
        ],
        review: [
          Q("A 4-year-old has a firm RUQ mass that her parents noticed; she is otherwise well. Ultrasound shows a 10 cm solid kidney mass. Which tests come next?", "CT abdomen with and without contrast and a chest x-ray", ["Cystoscopy", "PSA", "Scrotal ultrasound"], "CT stages the tumor and CXR looks for lung mets."),
          Q("Biopsy of a child's kidney tumor shows anaplasia. What does this mean?", "Worse prognosis", ["Best prognosis", "It is benign", "No treatment is needed"], "Anaplastic histology carries a poor prognosis."),
          Q("What is the first imaging test for a child with an abdominal mass?", "Ultrasound", ["CT with contrast", "MRI brain", "Bone scan"], "Ultrasound is the initial study of choice.")
        ]
      },
      /* ---------------------------------------------------------------- Bladder 1 */
      {
        id: "bladder", label: "Bladder 1-6", title: "Bladder cancer: who, risks, features, workup",
        objective: "Recognize the most common GU malignancy and histology; epidemiology; risk factors; clinical features; evaluation including TURBT; the role of CT urography.",
        slides: [
          S(17, "Lesson 2: Bladder cancer", { why: "<p>Section divider.</p>" }),
          S(18, "Bladder cancer: characteristics", {
            why: "<p><b>Most common GU malignancy</b>. <b>Urothelial (transitional cell) 90%</b> in the US and Europe. Age <b>50-70</b>, <b>men 3:1</b>; <b>women do worse</b> (delayed diagnosis). <b>White</b> highest incidence; <b>Black</b> patients more advanced at diagnosis.</p>",
            q: [
              Q("What share of US bladder cancers are urothelial?", "90%", ["10%", "50%", "99.9%"], "Urothelial carcinoma is 90%."),
              Q("Which group has more advanced bladder cancer at diagnosis?", "Black patients", ["White patients", "Children", "Asian patients"], "White patients have the highest incidence, but Black patients present later."),
              Q("Where are non-urothelial bladder cancers more common?", "Other parts of the world", ["The US", "Europe", "Nowhere"], "Non-urothelial types are more frequent outside the US and Europe.")
            ]
          }),
          S(19, "Side note: types of epithelium", {
            pic: "<ul><li>Two tables of epithelium types: simple squamous (lung air sacs, vessels), simple cuboidal (ducts, kidney tubules), simple columnar (digestive tract), pseudostratified columnar (trachea), stratified squamous (esophagus, mouth, vagina), stratified cuboidal (sweat glands), stratified columnar (male urethra) and <b>transitional epithelium: lines the bladder, urethra and ureters and lets the urinary organs expand and stretch</b>.</li></ul>",
            why: "<p><b>Transitional epithelium (urothelium)</b> lines the bladder, ureters and renal pelvis and stretches as the bladder fills, which is why urothelial cancer can appear anywhere along the tract.</p>",
            q: [
              Q("Which epithelium lines the bladder?", "Transitional epithelium", ["Simple squamous", "Pseudostratified columnar", "Keratinized stratified squamous"], "Transitional epithelium stretches as the bladder fills.")
            ]
          }),
          S(20, "Bladder cancer risk factors", {
            why: "<p><b>Tobacco</b>, <b>occupational chemicals</b> (chemical, textile, rubber, printing), <b>chronic bladder infection</b>, <b>analgesic abuse</b> (acetaminophen, non-aspirin NSAIDs), <b>cyclophosphamide</b>, <b>schistosomiasis</b> (Africa, Middle East).</p>",
            q: [
              Q("Which industries carry occupational risk for bladder cancer?", "Chemical, textile, rubber and printing", ["Farming and fishing", "Teaching and nursing", "Banking"], "These industries expose workers to carcinogens."),
              Q("Where is schistosomiasis-related bladder cancer seen?", "Africa and the Middle East", ["Scandinavia", "Canada", "Australia"], "The parasite is endemic there."),
              Q("Which analgesics are linked to bladder cancer with abuse?", "Acetaminophen and non-aspirin NSAIDs", ["Aspirin only", "Opioids", "Lidocaine"], "The slide names these two.")
            ]
          }),
          S(21, "Bladder cancer: clinical features", {
            why: "<p><b>Painless hematuria</b> (gross or microscopic), <b>irritative voiding</b> (frequency, urgency, dysuria), <b>intermittent</b>; exam usually <b>normal</b>. DDx: UTI, cystitis, prostatitis, stones, BPH, renal cancer.</p>",
            q: [
              Q("How do bladder cancer symptoms typically behave over time?", "They come and go", ["They are constant", "They only occur at night", "They worsen daily"], "Intermittent symptoms can falsely reassure."),
              Q("Which irritative symptom can bladder cancer cause?", "Urgency", ["Weak stream only", "Incontinence from a fistula only", "Flank colic"], "Frequency, urgency and dysuria are listed.")
            ]
          }),
          S(22, "Bladder cancer evaluation", {
            pic: "<ul><li>UpToDate flowchart, initial approach to suspected bladder cancer: hematuria or other symptoms → urine cytology and office cystoscopy/biopsy → positive cytology without a bladder lesion, non-muscle invasive disease, or muscle-invasive disease → TURBT, EUA, imaging of the upper tract → urothelial carcinoma of the renal pelvis/ureter, non-muscle invasive (risk stratify), or muscle-invasive (evaluate extent and metastases).</li></ul>",
            why: "<p><b>UA</b> (RBCs, rule out UTI) and <b>cytology</b> (<b>poor sensitivity, good specificity</b>). <b>Cystoscopy is the gold standard</b>. Ultrasound is not routine but may help the DDx.</p>",
            q: [
              Q("What is the role of the urinalysis in suspected bladder cancer?", "Show RBCs and rule out UTI", ["Stage the tumor", "Measure PSA", "Diagnose invasion"], "UA confirms hematuria and excludes infection."),
              Q("Is ultrasound part of the routine bladder cancer workup?", "No, but it may help with the DDx", ["Yes, it is the gold standard", "Yes, it replaces cystoscopy", "Only in children"], "Cystoscopy is the gold standard; ultrasound is optional.")
            ]
          }),
          S(23, "TURBT", {
            why: "<p><b>TURBT</b> removes the visible tumor for <b>diagnosis and treatment</b>; pathology reports cancer type, <b>grade</b> and <b>clear margins</b>.</p>",
            q: [
              Q("What does TURBT stand for?", "Transurethral resection of bladder tumor", ["Total urinary radical bladder treatment", "Transrectal ultrasound biopsy test", "Tumor urine reflex test"], "It is done through the urethra with a resectoscope."),
              Q("What three things does TURBT pathology report?", "Cancer type, grade and margins", ["PSA, Gleason and stage", "AFP, hCG and LDH", "Creatinine, BUN and GFR"], "The specimen shows type, grade and clear margins.")
            ]
          }),
          S(24, "Resection pictures", {
            pic: "<ul><li>Left: cystoscopic view of a papillary bladder tumor with a resectoscope loop removing it. Right: the flat, pale wound left after resection.</li></ul>",
            why: "<p>A <b>resectoscope</b> removes the tumor and burns away remaining cells; the flat wound <b>heals and scars in about 6 weeks</b>.</p>",
            q: [
              Q("How long does the bladder wound after TURBT take to heal?", "About 6 weeks", ["1 day", "1 year", "It never heals"], "The slide gives about 6 weeks.")
            ]
          }),
          S(25, "CT urography", {
            why: "<p><b>CT abdomen/pelvis with and without contrast</b> or <b>CT urography</b> checks the <b>upper urinary tract</b> and rules out a <b>second primary</b>. MRI is as useful but used less (access, claustrophobia, metal). IVP is no longer common.</p>",
            q: [
              Q("Why is the upper urinary tract imaged in bladder cancer?", "To rule out a second primary tumor", ["To look for kidney stones only", "To measure kidney size", "To check the adrenal glands"], "Urothelial cancer can arise in the renal pelvis and ureters too."),
              Q("Why is MRI used less than CT for bladder cancer staging?", "Access, claustrophobia and implanted metal", ["It is less accurate", "It uses more radiation", "It can't see the bladder"], "MRI is as useful but harder to get."),
              Q("Which older test for bladder cancer is no longer common?", "Intravenous pyelogram", ["CT urography", "Cystoscopy", "Urinalysis"], "CT urography replaced the IVP.")
            ]
          })
        ],
        review: [
          Q("A 62-year-old former smoker who painted for a construction company has painless gross hematuria, frequency and urgency, a normal exam and a negative culture. What is next?", "Refer to urology for cystoscopy", ["Antibiotics", "Bladder ultrasound only", "Reassure"], "Painless hematuria with risk factors needs cystoscopy."),
          Q("Urine cytology is negative in a smoker with gross hematuria. What do you do?", "Still do cystoscopy", ["Stop the workup", "Repeat cytology in a year", "Start antibiotics"], "Cytology has poor sensitivity, so a negative doesn't rule out cancer."),
          Q("Why is TURBT both diagnostic and therapeutic?", "It removes the tumor and gives pathology", ["It images the kidneys", "It removes the bladder", "It gives chemotherapy"], "The resected tumor is the specimen."),
          Q("Which patient is most likely to have a delayed bladder cancer diagnosis?", "A woman whose hematuria was treated as UTI", ["A man with painless hematuria referred to urology", "A smoker with a cystoscopy", "A man on surveillance"], "Women do worse, likely from delayed diagnosis.")
        ]
      },
      /* ---------------------------------------------------------------- Bladder 2 */
      {
        id: "bladder-tx", label: "Bladder 7-8", title: "NMIBC vs MIBC",
        objective: "Recognize treatment for Non-Muscle Invasive Bladder Cancer. Describe additional workup for Muscle-Invasive Bladder Cancer, and recognize treatment.",
        slides: [
          S(26, "Spectrum of bladder cancer", {
            pic: "<ul><li>Bladder wall diagram with stages. <b>NMIBC</b>: Tis non-invasive (flat), Ta non-invasive (papillary), T1 invades the inner lining and connective tissue. <b>MIBC</b>: T2 invades muscle, T3 perivesical fat and lymph nodes, T4 spreads to lymph nodes and other organs. Grades G1 well, G2 moderately, G3 poorly differentiated; higher grade = more spread and worse prognosis.</li></ul>",
            why: "<p>Ta, Tis and T1 are <b>non-muscle invasive</b>; <b>T2 and up invade muscle</b>. Higher grade means more spread and a worse prognosis.</p>",
            q: [
              Q("Which T stage is the first muscle-invasive stage?", "T2", ["Ta", "Tis", "T1"], "T2 invades the muscle layer."),
              Q("A bladder tumor invades the inner lining and connective tissue but not muscle. Which group is it?", "NMIBC (T1)", ["MIBC (T2)", "Metastatic", "Benign"], "T1 is still non-muscle invasive.")
            ]
          }),
          S(27, "NMIBC treatment", {
            why: "<p>Everyone gets <b>one post-op intravesical chemotherapy instillation</b>. Then <b>risk-stratify</b> (low, intermediate, high) to decide on more intravesical therapy or <b>radical cystectomy</b>. <b>Ongoing surveillance</b>.</p>",
            q: [
              Q("What decides whether an NMIBC patient needs more intravesical therapy or cystectomy?", "Low, intermediate or high risk stratification", ["PSA level", "Patient's weight", "Urine color"], "Risk group guides further treatment."),
              Q("What follow-up do NMIBC patients need?", "Ongoing surveillance", ["None", "One visit only", "Yearly CXR only"], "NMIBC recurs, so surveillance continues.")
            ]
          }),
          S(28, "MIBC: workup", {
            why: "<p>MIBC risks <b>nodal and distant spread</b>. Add <b>chest imaging</b> (CXR or CT) for lung mets; bone scan or PET based on findings or symptoms.</p>",
            q: [
              Q("Which extra imaging is needed once bladder cancer invades muscle?", "Chest x-ray or CT", ["Scrotal ultrasound", "Mammogram", "Echocardiogram"], "Chest imaging looks for lung metastases."),
              Q("When are bone scans or PET added in MIBC?", "Based on imaging findings or symptoms", ["Always first", "Never", "Only for NMIBC"], "They are used when findings or symptoms suggest spread.")
            ]
          }),
          S(29, "MIBC: treatment", {
            why: "<p><b>Gold standard: neoadjuvant chemotherapy, then radical cystectomy</b>. <b>Metastatic</b>: chemotherapy and immunotherapy instead.</p>",
            q: [
              Q("In MIBC, when is chemotherapy given relative to cystectomy?", "Before (neoadjuvant)", ["After only", "Never", "Instead of surgery always"], "Neoadjuvant chemo shrinks the tumor first."),
              Q("How is metastatic bladder cancer treated?", "Chemotherapy and immunotherapy", ["Radical cystectomy alone", "TURBT alone", "Intravesical chemo only"], "Surgery won't cure metastatic disease.")
            ]
          }),
          S(30, "Bladder cancer prognosis", {
            why: "<p>5-year survival: <b>in situ &gt; 95%</b>, localized ~70%, regional ~40%, <b>metastatic 8%</b>.</p>",
            q: [
              Q("What is the 5-year survival of metastatic bladder cancer?", "8%", ["70%", "40%", "95%"], "Survival falls steeply with spread."),
              Q("What is the 5-year survival of bladder cancer in situ?", "Over 95%", ["8%", "40%", "70%"], "Carcinoma in situ does very well.")
            ]
          }),
          S(31, "Lesson summary: bladder", { why: "<p>A blank \"Things I recall\" page: most common GU cancer, urothelial, smoking and chemicals, painless hematuria, cystoscopy, TURBT, CT urography, NMIBC = intravesical chemo, MIBC = neoadjuvant chemo + cystectomy.</p>" })
        ],
        review: [
          Q("TURBT shows a Ta low-grade papillary tumor. What is given right after surgery?", "A single intravesical chemotherapy instillation", ["Radical cystectomy", "Systemic cisplatin", "Nothing"], "All NMIBC patients get one post-op instillation."),
          Q("TURBT shows T2 high-grade urothelial carcinoma. Which plan fits?", "Chest imaging, then neoadjuvant chemotherapy and radical cystectomy", ["Intravesical chemotherapy only", "Observation", "Repeat TURBT only"], "MIBC needs staging and the gold standard treatment."),
          Q("What does radical cystectomy remove in a man?", "Bladder, nearby nodes, prostate and seminal vesicles", ["Only the tumor", "Only the bladder lining", "The kidneys"], "The case study lists bladder, nodes, prostate and seminal vesicles.")
        ]
      },
      /* ---------------------------------------------------------------- Penile */
      {
        id: "penile", label: "Penile 1-4", title: "Penile cancer",
        objective: "Describe most common cell type and epidemiology; risk factors; clinical features; when a biopsy is warranted and how to evaluate lymph nodes; management by size, recurrence risk and invasion.",
        slides: [
          S(32, "Lesson 3: Penile cancer", { why: "<p>Section divider.</p>" }),
          S(33, "Penile cancer: characteristics", {
            pic: "<ul><li>Diagram of the layers of the penile skin and glans, and a world map shaded by penile cancer incidence, highest in South America, Africa and South Asia.</li></ul>",
            why: "<p><b>SCC 95%</b>. 10-20% of male cancers in resource-limited countries, <b>&lt; 1%</b> in the US. Similar in Black and white men, <b>higher in Hispanic men</b>. Usually <b>over 60</b>.</p>",
            q: [
              Q("What share of male cancers is penile cancer in the US?", "Less than 1%", ["10-20%", "About 50%", "About 5%"], "It is rare in the US but common in resource-limited countries."),
              Q("At what age does penile cancer usually present?", "Over 60", ["Under 20", "20-30", "Birth"], "The slide says usually over 60.")
            ]
          }),
          S(34, "Penile cancer risk factors", {
            pic: "<ul><li>Drawing of phimosis grades, from a normal retractable foreskin to a fully non-retractable one.</li></ul>",
            why: "<p><b>HPV/genital warts</b>, <b>phimosis</b>, <b>tobacco</b> (smoked or chewed), <b>obesity</b>, possibly HIV.</p>",
            q: [
              Q("What is phimosis?", "Inability to retract the foreskin", ["Foreskin stuck behind the glans", "Curved erection", "Opening on the underside"], "Phimosis traps the foreskin over the glans."),
              Q("Which tobacco use raises penile cancer risk?", "Smoking or chewing", ["Only cigars", "Only vaping", "None"], "Both forms are listed.")
            ]
          }),
          S(35, "Penile cancer: clinical features", {
            why: "<p><b>Painless lump or non-healing ulcer</b>, most often on the <b>glans</b>; sometimes <b>inguinal LAD</b>. Visible, so usually found early; <b>distant mets &lt; 10%</b>.</p>",
            q: [
              Q("How often are distant metastases present when penile cancer is diagnosed?", "Rarely, under 10%", ["Usually", "Always", "About half the time"], "Its visible location means early detection."),
              Q("Which lymph nodes may be enlarged in penile cancer?", "Inguinal", ["Supraclavicular", "Cervical", "Axillary"], "Penile lymph drains to the groin.")
            ]
          }),
          S(36, "Penile lesion: when to biopsy", {
            why: "<p>Erythema, edema, discharge or warmth: <b>treat infection first</b> (antibacterial, antifungal). No infection signs, or <b>not resolved after 6 weeks</b>: <b>biopsy</b> (incisional punch or shave, or excisional).</p>",
            q: [
              Q("A penile lesion has no signs of infection. What is next?", "Biopsy", ["6 weeks of antifungal cream", "Observation for a year", "Total penectomy"], "Without infection signs, biopsy right away."),
              Q("Which biopsy types are acceptable for a penile lesion?", "Punch, shave or excisional", ["Fine-needle only", "Bone marrow", "Urine cytology"], "Incisional or excisional biopsy confirms SCC.")
            ]
          }),
          S(37, "Nodes", {
            why: "<p><b>Palpable inguinal LAD → FNA</b>. <b>No LAD → CT</b>.</p>",
            q: [
              Q("How are inguinal nodes evaluated in penile cancer with no palpable nodes?", "CT scan", ["FNA", "Excision of all nodes", "Nothing"], "No LAD on exam means CT."),
              Q("What is done for palpable inguinal nodes in penile cancer?", "FNA", ["CT only", "Observation", "PSA"], "Palpable nodes are sampled by FNA.")
            ]
          }),
          S(38, "Penile cancer management", {
            why: "<p>Small, low recurrence risk: <b>organ-preserving</b> (excision, laser, local radiation, <b>partial penectomy</b>). Larger, higher risk: <b>total penectomy</b>. Invasive with <b>positive inguinal nodes</b>: <b>adjuvant chemotherapy or radiation</b>.</p>",
            q: [
              Q("Which is an organ-preserving option for a small penile cancer?", "Laser ablation", ["Total penectomy", "Cystectomy", "Orchiectomy"], "Small low-risk tumors keep the organ."),
              Q("When is adjuvant chemotherapy or radiation offered for penile cancer?", "When inguinal nodes are positive", ["For every small tumor", "Never", "Before biopsy"], "Invasive disease with nodes gets adjuvant therapy.")
            ]
          }),
          S(39, "Penile cancer prognosis", {
            why: "<p>5-year survival: <b>localized ~80%</b>, regional ~50%, <b>distant ~10%</b>.</p>",
            q: [
              Q("What is the 5-year survival of localized penile cancer?", "About 80%", ["About 10%", "About 50%", "100%"], "Localized disease does fairly well.")
            ]
          }),
          S(40, "Lesson summary: penile", { why: "<p>A blank \"Things I recall\" page: SCC, over 60, Hispanic, HPV, phimosis, tobacco, painless glans lesion, treat infection then biopsy at 6 weeks, palpable nodes = FNA, none = CT, organ-preserving vs total penectomy vs adjuvant.</p>" })
        ],
        review: [
          Q("A 60-year-old uncircumcised man has a 2 cm ulcer with raised edges on the glans for 6 months despite OTC antibiotic ointment; no nodes are felt. What is next?", "Punch biopsy, then CT for nodes if SCC", ["More ointment", "FNA of a groin node", "Total penectomy without biopsy"], "A non-healing lesion needs biopsy; no palpable nodes means CT."),
          Q("Biopsy confirms a 2 cm localized penile SCC with clear nodes on CT. Which surgery fits the case study?", "Partial penectomy with sentinel node biopsy", ["Total penectomy plus chemo", "Radical cystectomy", "No treatment"], "Smaller localized tumors get organ-preserving surgery."),
          Q("Which measure lowers penile cancer risk?", "HPV vaccination and not smoking", ["Avoiding fish", "Taking finasteride", "Drinking more water"], "HPV and tobacco are risk factors (vaccination is standard teaching).")
        ]
      },
      /* ---------------------------------------------------------------- Testicular 1 */
      {
        id: "testis", label: "Testicular 1-4", title: "Testicular cancer: who, germ cell types, risks, presentation",
        objective: "Recognize epidemiology (age and race). Describe Germ Cell Tumor (GCT) subtypes. Describe risk factors. Recognize clinical features and differential diagnoses.",
        slides: [
          S(41, "Lesson 4: Testicular cancer", { why: "<p>Section divider.</p>" }),
          S(42, "Testicular cancer: characteristics", {
            why: "<p><b>Most common solid malignancy in men 15-40</b>. About <b>9000 cases, &lt; 500 deaths</b> a year in the US. Early detection by <b>self-exam</b>. Most often <b>white</b> men, rising in Black and Hispanic men.</p>",
            q: [
              Q("About how many US men die of testicular cancer each year?", "Fewer than 500", ["About 9000", "About 50,000", "None"], "It is highly treatable."),
              Q("Which race most often gets testicular cancer?", "White men", ["Black men", "Asian men", "Hispanic men"], "Rates in Black and Hispanic men are rising.")
            ]
          }),
          S(43, "Germ cell tumors", {
            why: "<p><b>95% are GCTs</b> (cells that become sperm). <b>Seminomas</b>: pure primitive germ cells, <b>less aggressive</b>. <b>Nonseminomas</b>: mix of <b>yolk sac, choriocarcinoma, embryonal, teratoma</b>, <b>aggressive</b>.</p>",
            q: [
              Q("Germ cell tumors come from which cells?", "Cells that develop into sperm", ["Leydig cells", "Sertoli cells", "Smooth muscle"], "GCTs arise from sperm precursors."),
              Q("Which testicular tumor type is aggressive and invades quickly?", "Nonseminoma", ["Seminoma", "Simple cyst", "Spermatocele"], "Nonseminomas grow and spread faster."),
              Q("Which is NOT a nonseminoma component?", "Classic seminoma", ["Teratoma", "Yolk sac tumor", "Choriocarcinoma"], "Seminoma is its own group.")
            ]
          }),
          S(44, "Germ cell tumor histology", {
            pic: "<ul><li>Flowchart with H&amp;E pictures: classic seminoma → seminomatous; yolk sac tumor, choriocarcinoma, embryonal carcinoma and teratoma → non-seminomatous. A: seminoma, uniform cells in thin septa with inflammatory cells. B: yolk sac, microcystic pattern. C: choriocarcinoma, syncytiotrophoblast cells with many mitoses. D: embryonal carcinoma, solid sheets. E: mature teratoma with keratinized squamous epithelium.</li></ul>",
            why: "<p>One seminoma type versus four nonseminoma types. <b>Choriocarcinoma</b> has <b>syncytiotrophoblasts</b>, the cells that make <b>β-hCG</b> (standard teaching).</p>",
            q: [
              Q("Which nonseminoma contains syncytiotrophoblast cells?", "Choriocarcinoma", ["Teratoma", "Seminoma", "Yolk sac tumor"], "Syncytiotrophoblasts mark choriocarcinoma."),
              Q("Which nonseminoma can contain keratinized squamous epithelium?", "Mature teratoma", ["Embryonal carcinoma", "Seminoma", "Choriocarcinoma"], "Teratomas contain tissues from several germ layers.")
            ]
          }),
          S(45, "Testicular cancer risk factors", {
            why: "<p><b>Cryptorchidism</b>, <b>hypospadias</b>, <b>contralateral or family testicular cancer</b>, <b>Klinefelter, Down, Peutz-Jeghers</b>. Suggested: heavy marijuana, in-utero estrogen, HIV.</p>",
            q: [
              Q("Which penile birth defect is a testicular cancer risk factor?", "Hypospadias", ["Phimosis", "Micropenis", "Priapism"], "Hypospadias is listed."),
              Q("A man had testicular cancer on the left. What is his risk on the right?", "Increased", ["Zero", "Lower than average", "Same as everyone"], "Contralateral cancer is a risk factor."),
              Q("Which drug use is suggested as a testicular cancer risk?", "Heavy marijuana use", ["Caffeine", "Aspirin", "Statins"], "Heavy marijuana use has suggested evidence.")
            ]
          }),
          S(46, "Testicular cancer: clinical features", {
            why: "<p>Most common: <b>painless nodule or swelling in one testicle</b>. Dull ache/heaviness 30%; acute pain &lt; 10%; gynecomastia (uncommon); <b>supraclavicular LAD = mets</b>. A <b>solid, firm testicular mass is cancer until ruled out</b>.</p>",
            q: [
              Q("How often does testicular cancer cause acute pain?", "Less than 10%", ["Almost always", "About 50%", "About 30%"], "Pain is uncommon, so painless masses are dangerous."),
              Q("What share of testicular cancer patients feel a dull ache or heaviness?", "About 30%", ["About 90%", "About 1%", "None"], "The slide gives 30%."),
              Q("A solid, firm testicular mass is found. What is the working diagnosis?", "Testicular cancer until ruled out", ["Hydrocele", "Varicocele", "Epididymitis"], "Solid testicular masses are cancer until proven otherwise.")
            ]
          }),
          S(47, "Testicular mass DDx", {
            why: "<p>DDx: epididymal cyst, <b>hydrocele</b> (fluid around the testis), <b>varicocele</b> (enlarged veins), orchitis, <b>epididymitis</b>, inguinal hernia, <b>spermatocele</b> (sperm cyst on the epididymis), <b>torsion</b>, renal colic, sebaceous cyst, lipoma, fibrous plaque.</p>",
            q: [
              Q("What is a varicocele?", "Enlarged scrotal veins", ["Fluid around the testicle", "A sperm-filled cyst", "Twisted spermatic cord"], "Varicoceles feel like a bag of worms (standard teaching)."),
              Q("What is a spermatocele?", "A sperm-containing cyst on the epididymis", ["Fluid around the testis", "Inflamed testis", "A fatty tumor"], "Spermatoceles sit on the epididymis."),
              Q("Which DDx causes referred testicular pain from the kidney?", "Renal colic", ["Hydrocele", "Lipoma", "Fibrous plaque"], "Kidney stone pain can radiate to the testicle.")
            ]
          })
        ],
        review: [
          Q("A 25-year-old with a history of an undescended testis has a painless firm swelling of one testicle for 2 months. What is the working diagnosis?", "Testicular cancer", ["Epididymitis", "Varicocele", "Hydrocele"], "A firm painless testicular mass with cryptorchidism is cancer until ruled out."),
          Q("Which testicular cancer finding means it has likely spread?", "Supraclavicular lymphadenopathy", ["Dull ache", "Painless nodule", "Heaviness"], "Supraclavicular nodes indicate metastases."),
          Q("Which germ cell tumor group grows more slowly?", "Seminoma", ["Nonseminoma", "Choriocarcinoma", "Embryonal carcinoma"], "Seminomas are less aggressive.")
        ]
      },
      /* ---------------------------------------------------------------- Testicular 2 */
      {
        id: "testis-workup", label: "Testicular 5-11", title: "Testicular cancer: ultrasound, markers, orchiectomy, TSE",
        objective: "Choose evaluation; correlate ultrasound with cysts, seminomas and nonseminomas; correlate tumor markers with GCT subtype (normal markers don't rule out cancer); imaging for spread; definitive diagnosis and treatment, sperm cryopreservation; advanced disease; self-exam teaching.",
        slides: [
          S(48, "Scrotal ultrasound", {
            why: "<p><b>Scrotal ultrasound = gold standard first test</b>. <b>Seminoma</b>: well-defined <b>hypoechoic solid</b>, no cysts, ↑ flow. <b>Nonseminoma</b>: <b>irregular, heterogeneous</b>, <b>microlithiasis</b>, cystic parts, ↑ flow. <b>Benign cyst</b>: well-defined, <b>anechoic, no flow</b>.</p>",
            q: [
              Q("Which ultrasound feature suggests a nonseminoma rather than a seminoma?", "Calcifications and cystic areas", ["Uniform hypoechoic texture", "No blood flow", "Anechoic fluid"], "Mixed tissue types make a heterogeneous picture."),
              Q("What does anechoic mean on ultrasound?", "Black, fluid-filled", ["Bright white", "Calcified", "Very vascular"], "Anechoic areas transmit sound like fluid.")
            ]
          }),
          S(49, "Ultrasound case 1", {
            pic: "<ul><li>Scrotal ultrasound (Radiopaedia): a round, sharply defined, completely black (anechoic) area within the testis; the Doppler image shows no flow inside it.</li></ul>",
            why: "<p>Well-defined, <b>anechoic</b>, <b>no flow</b>: a <b>benign testicular cyst</b> (our read of the slide's question).</p>",
            q: [
              Q("A palpable testicular lump is a round, black, sharply outlined area with no Doppler flow. What is it likely?", "Benign testicular cyst", ["Seminoma", "Nonseminoma", "Choriocarcinoma"], "Anechoic and avascular means simple fluid.")
            ]
          }),
          S(50, "Ultrasound case 2", {
            pic: "<ul><li>Scrotal ultrasound (Radiopaedia): a well-defined, uniformly dark gray (hypoechoic) solid mass with no cystic spaces; Doppler shows increased internal flow.</li></ul>",
            why: "<p>Well-defined, <b>hypoechoic, solid, uniform</b>, <b>vascular</b>: a <b>seminoma</b> (our read of the slide's question).</p>",
            q: [
              Q("A testicular mass is well-defined, uniformly hypoechoic and solid with increased flow. What is it likely?", "Seminoma", ["Benign cyst", "Nonseminoma", "Hydrocele"], "A uniform solid vascular mass fits seminoma.")
            ]
          }),
          S(51, "Ultrasound case 3", {
            pic: "<ul><li>Scrotal ultrasound (Radiopaedia): a large irregular, heterogeneous mass with mixed solid and cystic (black) areas and scattered increased flow on Doppler.</li></ul>",
            why: "<p><b>Irregular, heterogeneous</b>, <b>cystic parts</b>, <b>vascular</b>: a <b>nonseminoma</b> (our read of the slide's question).</p>",
            q: [
              Q("A testicular mass is irregular and heterogeneous with cystic spaces and increased flow. What is it likely?", "Nonseminomatous germ cell tumor", ["Simple cyst", "Seminoma", "Varicocele"], "A mixed solid-cystic mass fits nonseminoma.")
            ]
          }),
          S(52, "Tumor markers", {
            why: "<p><b>AFP</b>: nonseminoma. <b>β-hCG</b>: either, most with <b>choriocarcinoma</b>. <b>PLAP</b>: seminoma. <b>LDH</b>: either, least specific. Markers help diagnose and stage but are <b>most useful for monitoring</b>. <b>Normal markers do NOT rule out cancer.</b></p>",
            q: [
              Q("What are testicular tumor markers most helpful for?", "Monitoring after treatment", ["Ruling out cancer", "Choosing antibiotics", "Screening the public"], "Falling markers show response; rising ones show relapse."),
              Q("Which tumor marker is least specific for germ cell tumors?", "LDH", ["AFP", "PLAP", "β-hCG"], "LDH rises in many conditions."),
              Q("A patient has a solid testicular mass and normal markers. What does that mean?", "Cancer is not ruled out", ["It is benign", "It is a seminoma for sure", "No surgery needed"], "Normal markers do not exclude malignancy.")
            ]
          }),
          S(53, "Spread, diagnosis and sperm banking", {
            why: "<p>Spread: <b>contrast CT abdomen/pelvis</b> + <b>chest x-ray or CT</b>. <b>Skip testicular biopsy</b> (can seed). <b>Radical inguinal orchiectomy</b> = primary treatment and definitive diagnosis. Before it, <b>discuss sperm cryopreservation</b> and refer to fertility.</p>",
            q: [
              Q("Through which approach is the orchiectomy for testicular cancer done?", "Inguinal", ["Scrotal", "Perineal", "Transrectal"], "An inguinal approach avoids scrotal seeding (standard teaching for the reason)."),
              Q("Which body areas are imaged to stage testicular cancer?", "Abdomen/pelvis and chest", ["Brain and spine only", "Hands and feet", "Neck only"], "Contrast CT abdomen/pelvis plus chest imaging.")
            ]
          }),
          S(54, "Staging and advanced disease", {
            why: "<p>Stage from <b>pathology, imaging and tumor markers</b> together. <b>Advanced disease: cisplatin-based combination chemotherapy</b>.</p>",
            q: [
              Q("What three things combine to stage testicular cancer?", "Pathology, imaging and tumor markers", ["PSA, DRE and biopsy", "UA, cytology and cystoscopy", "Age, race and weight"], "All three set the stage."),
              Q("Which chemotherapy base is used for advanced testicular cancer?", "Cisplatin", ["Cyclophosphamide", "Methotrexate", "Pembrolizumab alone"], "Cisplatin-based combinations cure most advanced GCTs.")
            ]
          }),
          S(55, "Testicular cancer prognosis", {
            pic: "<ul><li>A comedy movie still of a character giving a thumbs up, captioned \"Excellent.\"</li></ul>",
            why: "<p>Overall 5-year survival <b>~95%</b>: stage I <b>99%</b>, stage II <b>96%</b>, stage III <b>71-95%</b>.</p>",
            q: [
              Q("What is the overall 5-year survival of testicular cancer?", "About 95%", ["About 15%", "About 50%", "About 70%"], "It is one of the most curable cancers."),
              Q("What is the 5-year survival of stage III testicular cancer?", "71-95%", ["Under 10%", "100%", "About 30%"], "Even metastatic disease often responds to chemo.")
            ]
          }),
          S(56, "Testicular self-exam", {
            pic: "<ul><li>\"Testicular Self-Exams, once a month, every month\" poster: Rub-a-dub-dub, while soaping up, find each testicle and the epididymis and spermatic cord behind it; Show lefty some love, thumbs on top and index and middle fingers below, roll gently from top to bottom; Repeat with righty; Feel something? Say something: any abnormal lump, swelling or change in shape or color, see a doctor ASAP.</li></ul>",
            why: "<p>Teach adolescents and young men the <b>TSE</b>: <b>monthly, in the shower</b>, roll each testicle between thumb and fingers; the epididymis and cord behind it are normal; report any lump or change. Easy, free, saves lives.</p>",
            q: [
              Q("How often does the poster say to do a testicular self-exam?", "Once a month", ["Once a year", "Once a day", "Only if painful"], "Monthly exams catch changes early."),
              Q("When is the easiest time for a testicular self-exam?", "In the shower while soaping up", ["Right after waking", "After exercise in the cold", "During urination"], "Warm water relaxes the scrotum."),
              Q("Which structure behind the testicle is normal and shouldn't be mistaken for a lump?", "The epididymis", ["A seminoma", "A varicocele", "A hernia"], "The poster notes the epididymis and cord behind the testicle.")
            ]
          }),
          S(57, "Lesson summary: testicular", { why: "<p>A blank \"Things I recall\" page: 15-40, white men, GCT 95%, seminoma vs nonseminoma, cryptorchidism, painless mass, ultrasound, AFP/hCG/PLAP/LDH, no biopsy, inguinal orchiectomy, sperm banking, cisplatin, TSE.</p>" })
        ],
        review: [
          Q("A 24-year-old's scrotal ultrasound after a groin injury shows an irregular heterogeneous mass with calcifications; AFP and β-hCG are high. What is the next step?", "Radical inguinal orchiectomy after offering sperm banking", ["Scrotal needle biopsy", "Antibiotics for orchitis", "Repeat ultrasound in 6 months"], "Orchiectomy diagnoses and treats; discuss cryopreservation first."),
          Q("A testicular tumor has a high AFP. Which type can it NOT be?", "Pure seminoma", ["Yolk sac tumor", "Mixed nonseminoma", "Embryonal carcinoma with yolk sac"], "AFP rises in nonseminomas, not pure seminomas."),
          Q("After orchiectomy, a stage I nonseminoma patient's markers normalize. How is he followed?", "Surveillance with imaging and tumor markers", ["No follow-up", "PSA every year", "Cystoscopy"], "Markers are most useful for monitoring after treatment."),
          Q("A testicular mass is found with retroperitoneal nodes and lung nodules. What treatment is added?", "Cisplatin-based combination chemotherapy", ["Androgen deprivation", "Intravesical chemotherapy", "Active surveillance"], "Advanced GCT gets cisplatin-based chemo.")
        ]
      },
      /* ---------------------------------------------------------------- Prostate 1 */
      {
        id: "prostate", label: "Prostate 1-7", title: "Prostate cancer: who, features, screening, PSA",
        objective: "Most common male malignancy and its properties; epidemiology; risk factors; clinical features and DRE; risks and benefits of screening; PSA timing for average and increased risk; reading PSA results, including on finasteride or dutasteride.",
        slides: [
          S(58, "Lesson 5: Prostate cancer", { why: "<p>Section divider.</p>" }),
          S(59, "Prostate cancer: characteristics", {
            why: "<p><b>Most common male cancer</b> (1 in 10). <b>Slow-growing adenocarcinoma</b>; most die of other causes. Usually <b>&gt; 65</b>, rare &lt; 40. <b>Highest in Black men</b>. Risks: <b>first-degree relative</b>, <b>Black race</b>, <b>BRCA or Lynch</b>.</p>",
            q: [
              Q("What type of cancer is prostate cancer?", "Adenocarcinoma", ["Squamous cell carcinoma", "Urothelial carcinoma", "Germ cell tumor"], "It is typically a slow-growing adenocarcinoma."),
              Q("Which genetic syndromes raise prostate cancer risk?", "BRCA mutation and Lynch syndrome", ["VHL and WAGR", "Klinefelter and Down", "Marfan and Ehlers-Danlos"], "BRCA and Lynch are listed."),
              Q("What do most men with prostate cancer die of?", "Other causes", ["Prostate cancer", "Bone fractures", "Urinary retention"], "It is usually slow-growing.")
            ]
          }),
          S(60, "Prostate cancer: clinical features", {
            why: "<p>Usually <b>no findings</b> (found by screening). Sometimes <b>LUTS, hematuria, hematospermia</b>. Only <b>6%</b> have mets at diagnosis: <b>bone pain</b> (bone is the most common site). <b>DRE</b>: asymmetric enlargement or nodules, but more often <b>normal</b>.</p>",
            q: [
              Q("What share of prostate cancers have metastases at diagnosis?", "6%", ["60%", "30%", "90%"], "Most are found early by screening."),
              Q("Which symptom of blood in the semen can prostate cancer cause?", "Hematospermia", ["Hematemesis", "Hemoptysis", "Hematochezia"], "Hematospermia is on the slide.")
            ]
          }),
          S(61, "Screening: benefits and risks", {
            why: "<p>Benefits: <b>fewer late-stage cancers and deaths</b>; simple blood draw. Risks: <b>false positives, biopsies, anxiety</b>, and finding cancers that would never have harmed the patient.</p>",
            q: [
              Q("Which is a risk of prostate cancer screening?", "Finding and treating a cancer that would never have caused harm", ["Radiation exposure", "Missing every cancer", "Kidney damage from the blood test"], "Overdiagnosis is a key harm."),
              Q("Which is a benefit of PSA screening?", "Lower rates of metastatic disease and death", ["No false positives", "It replaces biopsy", "It prevents BPH"], "Screening catches cancer earlier.")
            ]
          }),
          S(62, "PSA screening schedule", {
            why: "<p><b>PSA every 1-2 years</b>. Average risk: <b>start at 50</b>. Risk factors: <b>start at 40-45</b>. Stop around <b>70-75</b> or when <b>life expectancy &lt; 10 years</b>.</p>",
            q: [
              Q("How often is PSA screening repeated?", "Every 1-2 years", ["Every month", "Every 10 years", "Once in a lifetime"], "The slide gives every 1-2 years."),
              Q("At what life expectancy should PSA screening stop?", "Under 10 years", ["Under 30 years", "Under 1 year only", "Never stop"], "Slow cancers won't matter with short life expectancy.")
            ]
          }),
          S(63, "Reading PSA results", {
            why: "<p><b>&lt; 4 normal</b>. <b>4-10: repeat in 8 weeks</b>; still &gt; 4 → urology. <b>&gt; 10 → urology</b>. A rise of <b>≥ 0.75</b> → urology. <b>Finasteride (Proscar) or dutasteride (Avodart)</b> lower PSA: <b>add 2</b>; on them a rise of <b>≥ 0.5</b> → urology.</p>",
            q: [
              Q("What PSA is normal?", "Under 4 ng/mL", ["Under 10 ng/mL", "Under 20 ng/mL", "Under 0.1 ng/mL"], "The slide sets normal at under 4."),
              Q("How much should a PSA rise before referral in a man not on a 5-alpha reductase inhibitor?", "0.75 ng/mL or more", ["0.1 ng/mL", "5 ng/mL", "Any rise"], "A rise of 0.75 or more goes to urology."),
              Q("A man on dutasteride (Avodart) has a PSA of 2.5. What is his adjusted PSA?", "4.5", ["2.5", "1.25", "0.5"], "Add 2 for finasteride or dutasteride.")
            ]
          })
        ],
        review: [
          Q("A 52-year-old white man with no family history asks about prostate screening. What fits?", "PSA every 1-2 years after shared decision", ["Start at 40", "Never screen", "Yearly biopsy"], "Average risk starts at 50."),
          Q("A 48-year-old Black man whose father had prostate cancer at 55 has a PSA of 11.5 and a normal DRE. What is next?", "Refer to urology", ["Repeat in 8 weeks", "Reassure", "Start finasteride (Proscar)"], "PSA over 10 goes straight to urology."),
          Q("A 63-year-old's PSA was 2.1 last year and 3.0 now. What do you do?", "Refer to urology for a rise of 0.75 or more", ["Normal, no action", "Repeat in 5 years", "Start ADT"], "A rise of 0.75 or more needs urology even under 4."),
          Q("A man on finasteride (Proscar) has a PSA of 2.4. How do you read it?", "As 4.4, so repeat in 8 weeks", ["As 2.4, normal", "As 1.2", "As 10, refer"], "Add 2, putting him in the 4-10 range.")
        ]
      },
      /* ---------------------------------------------------------------- Prostate 2 */
      {
        id: "prostate-tx", label: "Prostate 8-10", title: "Prostate cancer: Gleason, treatment, ADT, follow-up",
        objective: "Briefly describe Gleason score (less aggressive vs. more aggressive). Choose the most appropriate management. Describe Androgen Deprivation Therapy and its role. Describe surveillance after definitive treatment.",
        slides: [
          S(64, "Urologic evaluation and Gleason", {
            why: "<p>Urology decides on biopsy with the patient. Diagnosis by <b>TRUS- or MRI-guided biopsy</b>. Gleason <b>≤ 6 low</b>, <b>7 intermediate</b>, <b>8-10 high</b>. Specialists add MRI, PET, bone scan, genetic testing.</p>",
            q: [
              Q("Which guidance is used for prostate biopsy?", "Transrectal ultrasound or MRI", ["CT only", "Fluoroscopy", "Cystoscopy"], "TRUS- or MRI-guided biopsy gives histology."),
              Q("A Gleason score of 7 means what?", "Intermediate risk", ["Low risk", "High risk", "Benign"], "7 is intermediate.")
            ]
          }),
          S(65, "Gleason patterns", {
            pic: "<ul><li>Gleason pattern diagram: 1 small uniform glands, 2 more stroma between glands, 3 distinctly infiltrative margins, 4 irregular masses of neoplastic glands, 5 only occasional gland formation; arrows run from well differentiated through moderately differentiated to poorly differentiated/anaplastic.</li></ul>",
            why: "<p>The pattern grade runs <b>1 (small uniform glands)</b> to <b>5 (hardly any glands)</b>. The <b>score adds the two most common patterns</b>, so higher = less differentiated and more aggressive (standard teaching for the adding).</p>",
            q: [
              Q("Which Gleason pattern shows only occasional gland formation?", "Pattern 5", ["Pattern 1", "Pattern 2", "Pattern 3"], "Pattern 5 is poorly differentiated."),
              Q("How is the Gleason score built?", "The two most common patterns are added", ["The highest pattern is doubled", "PSA is added to the pattern", "It counts the cores"], "For example 3 + 4 = 7 (standard teaching).")
            ]
          }),
          S(66, "Gleason considerations", {
            why: "<p><b>≤ 6</b> = grade group 1, low. <b>7 (3+4)</b> = group 2, intermediate favorable. <b>7 (4+3)</b> = group 3, intermediate unfavorable. <b>8</b> = group 4, high. <b>9-10</b> = group 5, very high.</p>",
            q: [
              Q("Which grade group is Gleason 7 (4+3)?", "Grade group 3", ["Grade group 1", "Grade group 2", "Grade group 5"], "4+3 is unfavorable intermediate, group 3."),
              Q("Which grade group is Gleason 9-10?", "Grade group 5", ["Grade group 3", "Grade group 4", "Grade group 1"], "9-10 is very high risk."),
              Q("How is a Gleason 6 cancer described?", "Well differentiated, slow-growing", ["Poorly differentiated", "Spreads quickly", "Undifferentiated"], "Gleason 6 or less is low risk.")
            ]
          }),
          S(67, "Prostate cancer management", {
            why: "<p>Localized, <b>Gleason ≤ 7</b>: shared decision, <b>active surveillance</b> or definitive therapy (<b>radical prostatectomy, brachytherapy, external beam</b>). Localized, <b>Gleason 8-10</b>: <b>prostatectomy with node dissection</b> or <b>radiation with neoadjuvant ADT</b>. <b>Metastatic</b>: ADT, chemotherapy, immunotherapy, palliative care.</p>",
            q: [
              Q("What is radiation therapy with seeds placed in the prostate called?", "Brachytherapy", ["External beam radiation", "TURP", "Cryotherapy"], "Brachytherapy implants radioactive seeds."),
              Q("What is added to radiation for high-risk localized prostate cancer?", "Neoadjuvant androgen deprivation therapy", ["Finasteride (Proscar)", "Intravesical chemotherapy", "Nothing"], "ADT improves radiation results in high risk."),
              Q("What extra step is done with prostatectomy for Gleason 8-10?", "Lymph node dissection", ["Orchiectomy always", "Nephrectomy", "Cystectomy"], "High-risk disease needs nodes sampled.")
            ]
          }),
          S(68, "Brachytherapy on x-ray", {
            pic: "<ul><li>Pelvic x-ray with dozens of small metal radioactive seeds clustered in the prostate (arrow).</li></ul>",
            why: "<p>Brachytherapy seeds show as many tiny metal dots in the prostate on a pelvic film.</p>",
            q: [
              Q("A pelvic x-ray shows many tiny metal seeds clustered behind the pubic symphysis. What treatment did the man have?", "Brachytherapy for prostate cancer", ["Hernia mesh repair", "Kidney stone surgery", "Hip replacement"], "Radioactive seeds sit in the prostate.")
            ]
          }),
          S(69, "Androgen deprivation therapy", {
            why: "<p><b>Androgens feed prostate cancer</b>; lowering testosterone slows or shrinks it. Done <b>surgically (orchiectomy)</b> or <b>medically</b>. Used <b>with radiation</b> for high risk and as <b>primary treatment of metastatic disease</b> (70-80% respond).</p>",
            q: [
              Q("How does ADT slow prostate cancer?", "It lowers the testosterone that feeds it", ["It kills cells with radiation", "It blocks PSA", "It removes the prostate"], "Androgens drive prostate cancer growth."),
              Q("What is the surgical form of ADT?", "Orchiectomy", ["Prostatectomy", "Cystectomy", "Vasectomy"], "Removing the testes removes most testosterone."),
              Q("What share of metastatic prostate cancers respond to ADT?", "70-80%", ["5-10%", "30%", "100%"], "Most respond at first.")
            ]
          }),
          S(70, "Surveillance after treatment", {
            why: "<p><b>PSA every 6-12 months</b>. After <b>prostatectomy</b>: should be <b>undetectable (&lt; 0.1)</b>; detectable = persistent or recurrent disease. After <b>radiation</b>: benign tissue remains, so a rise of <b>&gt; 2 above the lowest PSA</b> means relapse.</p>",
            q: [
              Q("How often is PSA checked after definitive prostate cancer treatment?", "Every 6-12 months", ["Every week", "Every 5 years", "Never"], "The slide gives every 6-12 months."),
              Q("Why is PSA harder to read after radiation than after prostatectomy?", "Benign prostate tissue remains", ["Radiation raises PSA forever", "The lab can't measure it", "The prostate grows back"], "Remaining tissue still makes some PSA.")
            ]
          }),
          S(71, "Prostate cancer prognosis", {
            why: "<p>5-year survival: <b>localized nearly 100%</b>; <b>metastatic 30-80%</b>.</p>",
            q: [
              Q("What is the 5-year survival of localized prostate cancer?", "Nearly 100%", ["About 30%", "About 50%", "About 10%"], "Localized prostate cancer rarely kills within 5 years.")
            ]
          }),
          S(72, "Lesson summary: prostate", { why: "<p>A blank \"Things I recall\" page: most common male cancer, Black men, family/BRCA, usually silent, PSA from 50 (40-45 high risk), 4/10 cutoffs, add 2 on 5-ARIs, Gleason 6/7/8-10, surveillance vs surgery/radiation, ADT, post-treatment PSA.</p>" }),
          S(73, "The end", {
            html: "<ul><li>'Herd' it's the end of the presentation…</li><li>Ways to contact the instructor: email, discussion board, office hours</li></ul>",
            why: "<p>End of the deck.</p>"
          })
        ],
        review: [
          Q("A 48-year-old's biopsy shows Gleason 7 (3+4) adenocarcinoma confined to the prostate. He wants definitive treatment. Which option fits?", "Radical prostatectomy", ["ADT alone", "Chemotherapy", "No treatment allowed"], "Intermediate localized disease can be treated with prostatectomy."),
          Q("A 74-year-old has Gleason 6 localized prostate cancer and wants to avoid incontinence and ED. What fits?", "Active surveillance", ["Immediate prostatectomy", "Orchiectomy", "Chemotherapy"], "Low-risk disease can be watched."),
          Q("One year after prostatectomy, PSA is 0.3. What does it mean?", "Persistent or recurrent cancer", ["Normal", "Lab error", "Expected BPH"], "PSA should be undetectable after prostatectomy."),
          Q("A man has prostate cancer with spine metastases. What is the main treatment?", "Androgen deprivation therapy", ["Active surveillance", "Brachytherapy alone", "TURBT"], "ADT is primary therapy for metastatic disease.")
        ]
      }
    ]
  });
})();
