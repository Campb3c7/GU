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
              Q("Which kidney cancer is the most common?", "Renal cell carcinoma", ["Wilms tumor", "Renal sarcoma", "Urothelial carcinoma of the pelvis"], "Renal cell carcinoma, which arises from the proximal tubule cells of the cortex, makes up most kidney cancers in adults. Urothelial carcinoma of the renal pelvis is less common, and Wilms tumor is the kidney cancer of children."),
              Q("Where does transitional cell carcinoma of the kidney begin?", "The renal pelvis", ["The cortex", "The glomerulus", "The adrenal gland"], "Transitional (urothelial) cells line the urinary collecting system from the renal pelvis down to the bladder. So transitional cell carcinoma of the kidney starts in the renal pelvis, where the ureter meets the kidney, not in the cortex.")
            ]
          }),
          S(5, "RCC: epidemiology and VHL", {
            why: "<p>Mostly <b>incidental</b> on imaging. Age <b>50-70</b>, <b>men 2:1</b>. Black and white equal; <b>highest in Hispanic and Native American</b> patients. <b>4% hereditary</b>, mainly <b>Von Hippel-Lindau</b> (many tumors, average life expectancy 49 from RCC).</p>",
            q: [
              Q("What share of RCC is hereditary?", "4%", ["40%", "90%", "None"], "Only about 4% of RCC comes from inherited syndromes such as Von Hippel-Lindau. The rest is sporadic, driven by smoking, obesity, hypertension and long-term dialysis."),
              Q("What is the average life expectancy in Von Hippel-Lindau syndrome?", "49 years", ["19 years", "79 years", "Normal"], "In VHL, loss of the tumor suppressor gene leads to multiple tumors, especially bilateral, recurrent clear cell RCC. That cancer burden cuts average life expectancy to about 49 years."),
              Q("What is the male to female ratio of RCC?", "2:1", ["1:2", "1:1", "10:1"], "RCC affects men about twice as often as women, usually between 50 and 70. Higher smoking and occupational exposures in men help explain the gap.")
            ]
          }),
          S(6, "RCC trends", {
            why: "<p>Incidence is <b>rising</b> (more imaging, more obesity and HTN), but <b>mortality is stable or slightly down</b>.</p>",
            q: [
              Q("Why has RCC incidence risen over recent decades?", "More imaging plus obesity and hypertension", ["Less smoking", "More fatty fish intake", "Lower dialysis use"], "More CT and ultrasound scans find small kidney masses by accident, and rising obesity and hypertension truly increase risk. Both push incidence up even as mortality has fallen.")
            ]
          }),
          S(7, "RCC risk factors", {
            why: "<p>Up: <b>smoking</b> (cigarette, pipe, cigar), <b>BMI ≥ 30</b> (especially women), <b>HTN</b>, <b>long-term dialysis</b>, family history. Down: <b>modest alcohol</b> (≤ 2/day), <b>plant-based diet</b>, <b>fatty fish</b>.</p>",
            q: [
              Q("Which tobacco use raises RCC risk?", "Cigarettes, pipes and cigars", ["Only cigarettes", "Only chewing tobacco", "None"], "All smoked tobacco, including cigarettes, pipes and cigars, raises RCC risk, likely through carcinogens filtered by the kidney and epigenetic changes. Smoking is the strongest modifiable risk factor."),
              Q("In which sex is obesity an especially strong RCC risk factor?", "Women", ["Men", "Children", "Neither"], "The deck notes a BMI of 30 or more raises RCC risk, especially in women. Obesity changes hormones and insulin-like growth factors that can drive kidney cell growth."),
              Q("How much alcohol does the deck link to LOWER RCC risk?", "Up to 2 drinks a day", ["None at all", "5 or more drinks a day", "Binge drinking"], "The deck lists modest alcohol, up to 2 drinks a day, as lowering RCC risk. Heavy or binge drinking is not protective and carries other harms.")
            ]
          }),
          S(8, "RCC clinical features", {
            why: "<p>Most are <b>asymptomatic</b>. Classic triad: <b>hematuria, flank pain, palpable mass</b>, but few have all three. <b>Most common sign: hematuria</b>.</p>",
            q: [
              Q("How many RCC patients have the full classic triad?", "Only a small number", ["Almost all", "About half", "Every patient"], "The classic triad of gross hematuria, flank pain and a palpable mass is classic but uncommon. Most RCCs are small and silent and found by chance on imaging, so only a few patients have all three."),
              Q("What is the most common sign of RCC?", "Hematuria, gross or microscopic", ["Flank mass", "Fever", "Weight gain"], "RCC grows into the collecting system and bleeds, so hematuria, gross or microscopic, is its most common sign. A palpable mass or fever are less common.")
            ]
          }),
          S(9, "RCC: paraneoplastic syndromes", {
            why: "<p>RCC is the <b>\"great mimicker\"</b>. <b>Stauffer syndrome</b>: liver dysfunction <b>without liver mets</b>. Also erythrocytosis, hypercalcemia, Cushing syndrome, HTN, high ESR.</p>",
            q: [
              Q("Why is RCC called the great mimicker?", "It causes many paraneoplastic syndromes", ["It looks like a cyst on every scan", "It only causes back pain", "It never causes symptoms"], "RCC cells secrete hormones and cytokines such as EPO, PTH-related protein and renin. These cause erythrocytosis, hypercalcemia, hypertension and liver dysfunction, so RCC can look like many other diseases."),
              Q("What defines Stauffer syndrome?", "Hepatic dysfunction with no liver metastases", ["Liver metastases with jaundice", "Kidney failure after contrast", "High calcium from bone mets"], "In Stauffer syndrome, RCC releases cytokines like IL-6 that disturb liver function, so LFTs are abnormal even though the liver has no metastases. It often resolves after nephrectomy."),
              Q("Which electrolyte can RCC raise as a paraneoplastic effect?", "Calcium", ["Sodium", "Potassium", "Magnesium"], "RCC can secrete PTH-related protein, which acts like PTH and pulls calcium from bone. That paraneoplastic hypercalcemia occurs without bone metastases.")
            ]
          }),
          S(10, "RCC: imaging", {
            why: "<p><b>Ultrasound</b> may come first; if not clearly benign, <b>CT</b>. <b>Gold standard: CT with and without contrast</b> (size, consistency, location, enhancement, extension; accurate staging). <b>MRI</b> if CT is inconclusive.</p>",
            q: [
              Q("A kidney mass on ultrasound can't be called benign. What is next?", "Renal CT", ["Repeat ultrasound in a year", "Nuclear scan", "IVP"], "Ultrasound can tell a simple cyst from a solid mass but cannot always call it benign. When it is indeterminate, a renal CT with and without contrast is the gold standard to characterize it."),
              Q("Why is contrast used on the RCC CT?", "To show enhancement of the mass", ["To treat the tumor", "To measure GFR", "To dissolve stones"], "Solid tumors have a blood supply, so they take up contrast and brighten (enhance). Simple cysts do not enhance, so comparing before and after contrast separates tumor from cyst."),
              Q("What is used if CT is inconclusive for a kidney mass?", "MRI", ["PET", "Plain film", "Cystoscopy"], "MRI shows soft tissue detail and enhancement without iodinated contrast. It is used when CT is inconclusive or when contrast cannot be given.")
            ]
          }),
          S(11, "RCC: tissue diagnosis and subtypes", {
            pic: "<ul><li>Histology panel of RCC types with gene links: clear cell 75% (VHL), papillary type 1 5% (Met), papillary type 2 10% (FH), chromophobe 5% and oncocytoma (BHD).</li></ul>",
            why: "<p>Definitive diagnosis needs <b>histopathology</b>, usually taken at <b>nephrectomy</b> rather than a needle biopsy first. Subtypes: <b>clear cell 75%</b>, papillary 15%, other 10%.</p>",
            q: [
              Q("Where is tissue for localized RCC usually obtained?", "During nephrectomy", ["CT-guided needle biopsy before surgery", "Urine cytology", "Bone marrow"], "CT or MRI is accurate enough that a localized solid enhancing mass is presumed RCC. Surgery removes it and gives the tissue diagnosis at the same time, avoiding a needle biopsy that may miss or seed the tumor."),
              Q("What share of RCC is papillary?", "15%", ["75%", "1%", "50%"], "Papillary RCC makes up about 15% of cases, second to clear cell at about 75%, with other types making up the rest. Each subtype has its own genetic drivers."),
              Q("Which gene is linked to clear cell RCC on the slide's figure?", "VHL", ["BRCA", "Met", "FH"], "Clear cell RCC is linked to loss of the VHL tumor suppressor gene. Without VHL, cells act as if they lack oxygen and make growth factors like VEGF, driving tumor growth.")
            ]
          }),
          S(12, "RCC management", {
            why: "<p>Localized: <b>radical nephrectomy</b> (most often) or <b>partial</b> for small or bilateral lesions; <b>adjuvant pembrolizumab (Keytruda) for 1 year</b> if 5-year recurrence risk &gt; 30%. Metastatic: <b>biopsy a metastatic site</b>, clinical trials, targeted immunotherapy combinations such as <b>pembrolizumab (Keytruda) + axitinib (Inlyta)</b>.</p>",
            q: [
              Q("How long is adjuvant pembrolizumab (Keytruda) given after nephrectomy?", "1 year", ["1 week", "10 years", "For life"], "Adjuvant pembrolizumab (Keytruda) is given for 1 year after nephrectomy. It helps the immune system clear leftover cancer cells in patients at high risk of recurrence."),
              Q("What recurrence risk qualifies a patient for adjuvant Keytruda?", "Over 30% at 5 years", ["Over 1%", "Over 90%", "Any risk"], "Adjuvant therapy is only worth its side effects when recurrence is likely. The deck limits Keytruda to patients with more than a 30% estimated 5-year recurrence risk."),
              Q("Which drug is paired with pembrolizumab for advanced RCC?", "Axitinib (Inlyta)", ["Cisplatin", "Leuprolide (Lupron)", "Cyclophosphamide"], "For advanced RCC, pembrolizumab, which unleashes T cells, is paired with axitinib (Inlyta), which blocks VEGF signaling that the tumor needs for new blood vessels. Cisplatin and Lupron are not used for RCC.")
            ]
          }),
          S(13, "RCC prognosis", {
            why: "<p><b>Two thirds</b> are found early. 5-year survival <b>93%</b> early versus about <b>15%</b> metastatic.</p>",
            q: [
              Q("What is the 5-year survival of metastatic RCC?", "About 15%", ["93%", "50%", "99%"], "Once RCC spreads, surgery cannot remove all the cancer, and it resists standard chemotherapy. So 5-year survival falls from about 93% when found early to about 15% when metastatic."),
              Q("What share of RCC is found in early disease?", "Two thirds", ["One tenth", "One third", "All"], "Because most RCC is now found incidentally on imaging done for other reasons, about two thirds are caught early. That early detection is why survival has improved.")
            ]
          })
        ],
        review: [
          Q("A 57-year-old former smoker has dull flank pain and microscopic hematuria; CT shows a 6 cm enhancing kidney mass with no spread. What is the plan?", "Radical nephrectomy with pathology", ["CT-guided biopsy then watch", "Chemotherapy first", "Repeat CT in a year"], "A solid, enhancing 6 cm mass in a former smoker with hematuria is presumed RCC. Because it is localized, radical nephrectomy both treats it and provides the pathology, so a biopsy first is not needed."),
          Q("A patient with a kidney mass has abnormal LFTs and a normal liver on CT. What is this?", "Stauffer syndrome", ["Liver metastases", "Hepatitis", "Budd-Chiari"], "Abnormal LFTs with a normal liver on CT in a patient with a kidney mass fit Stauffer syndrome. The tumor's cytokines disturb the liver without spreading to it."),
          Q("Which patient has the highest RCC risk?", "An obese hypertensive smoker on long-term dialysis", ["A vegan who eats fatty fish", "A 20-year-old athlete", "A woman who drinks one glass of wine a day"], "Smoking, obesity, hypertension and long-term dialysis each raise RCC risk, so a person with all of them has the highest risk. A plant-based diet, fatty fish and modest alcohol lower it."),
          Q("After nephrectomy, pathology shows the most common RCC subtype. Which one?", "Clear cell", ["Papillary", "Chromophobe", "Oncocytoma"], "Clear cell RCC is the most common subtype at about 75%. Papillary is about 15% and chromophobe less common; oncocytoma is benign.")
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
              Q("Who usually finds a Wilms tumor?", "A family member or the clinician at a well child check", ["The child, from pain", "A radiologist on a routine CXR", "A dentist"], "Wilms tumor is usually a painless, firm abdominal mass in a well child. Parents notice it while bathing or dressing the child, or the clinician feels it at a well child check."),
              Q("What share of Wilms tumors have anaplasia?", "10%", ["50%", "90%", "None"], "About 10% of Wilms tumors show anaplasia, meaning large, bizarre nuclei. Anaplasia resists chemotherapy, so it predicts a worse prognosis than favorable histology."),
              Q("What does WAGR stand for?", "Wilms, aniridia, GU anomalies, range of developmental delays", ["Wilms, asthma, gout, rash", "Weight loss, anemia, growth delay, renal failure", "Wilms, arthritis, glaucoma, rickets"], "WAGR is Wilms tumor, aniridia (absent iris), genitourinary anomalies and a range of developmental delays. It comes from a deletion on chromosome 11p that removes the WT1 gene and its neighbor PAX6 (standard teaching for the letters).")
            ]
          }),
          S(15, "Wilms tumor: workup and treatment", {
            why: "<p><b>Ultrasound first</b>. Then all of: <b>CT abdomen with and without contrast</b> (extension, nodes), <b>CXR</b> (lung mets), <b>tissue</b> (CT-guided biopsy or at surgery). Enroll in trials; <b>surgery + chemotherapy ± radiation</b>.</p>",
            q: [
              Q("Which organ is checked for metastasis with a CXR in Wilms tumor?", "Lungs", ["Brain", "Bones of the hand", "Testes"], "Wilms tumor spreads most often to the lungs through the blood. A chest x-ray checks for lung metastases, which change staging and treatment."),
              Q("What is the most effective therapy for Wilms tumor?", "Surgery plus chemotherapy, possibly radiation", ["Chemotherapy alone", "Observation", "Radiation alone"], "Wilms tumor responds to surgery plus chemotherapy, with radiation added for higher stages. Combined therapy cures most children, much better than any one treatment alone.")
            ]
          }),
          S(16, "Lesson summary: renal", { why: "<p>A blank \"Things I recall\" page: list RCC (most common, incidental, 50-70, VHL, smoking, triad, Stauffer, CT, clear cell, nephrectomy) and Wilms (2-5, WAGR, mass, ultrasound, CT + CXR, surgery + chemo).</p>" })
        ],
        review: [
          Q("A 4-year-old has a firm RUQ mass that her parents noticed; she is otherwise well. Ultrasound shows a 10 cm solid kidney mass. Which tests come next?", "CT abdomen with and without contrast and a chest x-ray", ["Cystoscopy", "PSA", "Scrotal ultrasound"], "After ultrasound shows a solid kidney mass, CT abdomen with and without contrast shows how far the tumor extends and whether nodes are involved. A chest x-ray looks for lung metastases, the most common site."),
          Q("Biopsy of a child's kidney tumor shows anaplasia. What does this mean?", "Worse prognosis", ["Best prognosis", "It is benign", "No treatment is needed"], "Anaplasia means the tumor cells are highly abnormal and resist chemotherapy. That carries a worse prognosis than favorable histology."),
          Q("What is the first imaging test for a child with an abdominal mass?", "Ultrasound", ["CT with contrast", "MRI brain", "Bone scan"], "Ultrasound has no radiation, needs no sedation and can tell a solid kidney mass from a cyst or a mass in another organ. That makes it the first study for a child's abdominal mass.")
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
              Q("What share of US bladder cancers are urothelial?", "90%", ["10%", "50%", "99.9%"], "The bladder is lined by urothelium (transitional epithelium), so about 90% of US bladder cancers are urothelial carcinoma. Squamous types are more common where schistosomiasis is endemic."),
              Q("Which group has more advanced bladder cancer at diagnosis?", "Black patients", ["White patients", "Children", "Asian patients"], "White patients have the highest incidence, but Black patients more often present with advanced disease. Delayed diagnosis and unequal access to care contribute."),
              Q("Where are non-urothelial bladder cancers more common?", "Other parts of the world", ["The US", "Europe", "Nowhere"], "Non-urothelial bladder cancers, especially squamous cell carcinoma, are more common outside the US and Europe. Chronic irritation from schistosomiasis in Africa and the Middle East drives squamous change.")
            ]
          }),
          S(19, "Side note: types of epithelium", {
            pic: "<ul><li>Two tables of epithelium types: simple squamous (lung air sacs, vessels), simple cuboidal (ducts, kidney tubules), simple columnar (digestive tract), pseudostratified columnar (trachea), stratified squamous (esophagus, mouth, vagina), stratified cuboidal (sweat glands), stratified columnar (male urethra) and <b>transitional epithelium: lines the bladder, urethra and ureters and lets the urinary organs expand and stretch</b>.</li></ul>",
            why: "<p><b>Transitional epithelium (urothelium)</b> lines the bladder, ureters and renal pelvis and stretches as the bladder fills, which is why urothelial cancer can appear anywhere along the tract.</p>",
            q: [
              Q("Which epithelium lines the bladder?", "Transitional epithelium", ["Simple squamous", "Pseudostratified columnar", "Keratinized stratified squamous"], "The bladder is lined by transitional epithelium, which can stretch flat as the bladder fills and bunch up when it empties. That is why bladder cancer is mostly urothelial (transitional cell) carcinoma.")
            ]
          }),
          S(20, "Bladder cancer risk factors", {
            why: "<p><b>Tobacco</b>, <b>occupational chemicals</b> (chemical, textile, rubber, printing), <b>chronic bladder infection</b>, <b>analgesic abuse</b> (acetaminophen, non-aspirin NSAIDs), <b>cyclophosphamide</b>, <b>schistosomiasis</b> (Africa, Middle East).</p>",
            q: [
              Q("Which industries carry occupational risk for bladder cancer?", "Chemical, textile, rubber and printing", ["Farming and fishing", "Teaching and nursing", "Banking"], "Chemical, textile, rubber and printing industries use aromatic amines and dyes. These are filtered into the urine and sit against the bladder lining, causing cancer."),
              Q("Where is schistosomiasis-related bladder cancer seen?", "Africa and the Middle East", ["Scandinavia", "Canada", "Australia"], "Schistosoma haematobium lays eggs in the bladder wall, causing chronic inflammation that turns urothelium into squamous cells and then cancer. The parasite is endemic in Africa and the Middle East."),
              Q("Which analgesics are linked to bladder cancer with abuse?", "Acetaminophen and non-aspirin NSAIDs", ["Aspirin only", "Opioids", "Lidocaine"], "Heavy long-term use of acetaminophen and non-aspirin NSAIDs is linked to bladder and upper tract urothelial cancers. Their metabolites concentrate in urine and irritate the urothelium.")
            ]
          }),
          S(21, "Bladder cancer: clinical features", {
            why: "<p><b>Painless hematuria</b> (gross or microscopic), <b>irritative voiding</b> (frequency, urgency, dysuria), <b>intermittent</b>; exam usually <b>normal</b>. DDx: UTI, cystitis, prostatitis, stones, BPH, renal cancer.</p>",
            q: [
              Q("How do bladder cancer symptoms typically behave over time?", "They come and go", ["They are constant", "They only occur at night", "They worsen daily"], "Bladder tumors bleed on and off, so hematuria and irritative symptoms come and go. That can falsely reassure patients and clinicians into thinking the problem is gone."),
              Q("Which irritative symptom can bladder cancer cause?", "Urgency", ["Weak stream only", "Incontinence from a fistula only", "Flank colic"], "A tumor irritating the bladder wall can cause frequency, urgency and dysuria that mimic a UTI. A weak stream points to an obstruction like BPH.")
            ]
          }),
          S(22, "Bladder cancer evaluation", {
            pic: "<ul><li>UpToDate flowchart, initial approach to suspected bladder cancer: hematuria or other symptoms → urine cytology and office cystoscopy/biopsy → positive cytology without a bladder lesion, non-muscle invasive disease, or muscle-invasive disease → TURBT, EUA, imaging of the upper tract → urothelial carcinoma of the renal pelvis/ureter, non-muscle invasive (risk stratify), or muscle-invasive (evaluate extent and metastases).</li></ul>",
            why: "<p><b>UA</b> (RBCs, rule out UTI) and <b>cytology</b> (<b>poor sensitivity, good specificity</b>). <b>Cystoscopy is the gold standard</b>. Ultrasound is not routine but may help the DDx.</p>",
            q: [
              Q("What is the role of the urinalysis in suspected bladder cancer?", "Show RBCs and rule out UTI", ["Stage the tumor", "Measure PSA", "Diagnose invasion"], "The UA confirms red cells in the urine and helps rule out a UTI as the cause. It does not stage the tumor or show invasion."),
              Q("Is ultrasound part of the routine bladder cancer workup?", "No, but it may help with the DDx", ["Yes, it is the gold standard", "Yes, it replaces cystoscopy", "Only in children"], "Cystoscopy directly sees and samples the bladder lining, so it is the gold standard. Ultrasound can miss small flat tumors, so it is not routine but may help with the differential.")
            ]
          }),
          S(23, "TURBT", {
            why: "<p><b>TURBT</b> removes the visible tumor for <b>diagnosis and treatment</b>; pathology reports cancer type, <b>grade</b> and <b>clear margins</b>.</p>",
            q: [
              Q("What does TURBT stand for?", "Transurethral resection of bladder tumor", ["Total urinary radical bladder treatment", "Transrectal ultrasound biopsy test", "Tumor urine reflex test"], "TURBT is transurethral resection of bladder tumor. A resectoscope passed through the urethra cuts out the visible tumor without an incision."),
              Q("What three things does TURBT pathology report?", "Cancer type, grade and margins", ["PSA, Gleason and stage", "AFP, hCG and LDH", "Creatinine, BUN and GFR"], "The resected tumor goes to pathology, which reports the cancer type, its grade and whether the margins are clear. That guides staging and further treatment.")
            ]
          }),
          S(24, "Resection pictures", {
            pic: "<ul><li>Left: cystoscopic view of a papillary bladder tumor with a resectoscope loop removing it. Right: the flat, pale wound left after resection.</li></ul>",
            why: "<p>A <b>resectoscope</b> removes the tumor and burns away remaining cells; the flat wound <b>heals and scars in about 6 weeks</b>.</p>",
            q: [
              Q("How long does the bladder wound after TURBT take to heal?", "About 6 weeks", ["1 day", "1 year", "It never heals"], "After TURBT, the raw bladder wall heals and scars over about 6 weeks. Follow-up cystoscopy is timed around that healing.")
            ]
          }),
          S(25, "CT urography", {
            why: "<p><b>CT abdomen/pelvis with and without contrast</b> or <b>CT urography</b> checks the <b>upper urinary tract</b> and rules out a <b>second primary</b>. MRI is as useful but used less (access, claustrophobia, metal). IVP is no longer common.</p>",
            q: [
              Q("Why is the upper urinary tract imaged in bladder cancer?", "To rule out a second primary tumor", ["To look for kidney stones only", "To measure kidney size", "To check the adrenal glands"], "Urothelium lines the renal pelvis and ureters too, so the same carcinogens can cause a second tumor there. CT urography checks the upper tract for a second primary."),
              Q("Why is MRI used less than CT for bladder cancer staging?", "Access, claustrophobia and implanted metal", ["It is less accurate", "It uses more radiation", "It can't see the bladder"], "MRI is just as useful as CT for bladder staging, but it is harder to get. Limited access, claustrophobia and implanted metal make it less often used."),
              Q("Which older test for bladder cancer is no longer common?", "Intravenous pyelogram", ["CT urography", "Cystoscopy", "Urinalysis"], "The intravenous pyelogram has largely been replaced by CT urography, which shows the kidneys, ureters and bladder in more detail with cross-sectional images.")
            ]
          })
        ],
        review: [
          Q("A 62-year-old former smoker who painted for a construction company has painless gross hematuria, frequency and urgency, a normal exam and a negative culture. What is next?", "Refer to urology for cystoscopy", ["Antibiotics", "Bladder ultrasound only", "Reassure"], "Painless gross hematuria in an older former smoker with paint exposure is bladder cancer until proven otherwise. The negative culture rules out UTI, so cystoscopy by urology is next."),
          Q("Urine cytology is negative in a smoker with gross hematuria. What do you do?", "Still do cystoscopy", ["Stop the workup", "Repeat cytology in a year", "Start antibiotics"], "Urine cytology misses many tumors, especially low-grade ones (poor sensitivity), though a positive result is reliable. So a negative cytology cannot rule out cancer, and cystoscopy is still needed."),
          Q("Why is TURBT both diagnostic and therapeutic?", "It removes the tumor and gives pathology", ["It images the kidneys", "It removes the bladder", "It gives chemotherapy"], "TURBT removes the visible tumor, which may treat early disease, and the removed tissue is the pathology specimen. So one procedure both diagnoses and treats."),
          Q("Which patient is most likely to have a delayed bladder cancer diagnosis?", "A woman whose hematuria was treated as UTI", ["A man with painless hematuria referred to urology", "A smoker with a cystoscopy", "A man on surveillance"], "Hematuria in women is often blamed on UTI and treated with antibiotics, delaying cystoscopy. That delay is why women tend to present with more advanced bladder cancer.")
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
              Q("Which T stage is the first muscle-invasive stage?", "T2", ["Ta", "Tis", "T1"], "Ta, Tis and T1 stay above the muscle layer. T2 is the first stage that invades the detrusor muscle, which changes treatment to cystectomy."),
              Q("A bladder tumor invades the inner lining and connective tissue but not muscle. Which group is it?", "NMIBC (T1)", ["MIBC (T2)", "Metastatic", "Benign"], "T1 tumors invade the lining and the connective tissue under it (lamina propria) but stop short of muscle. So T1 is still non-muscle invasive bladder cancer.")
            ]
          }),
          S(27, "NMIBC treatment", {
            why: "<p>Everyone gets <b>one post-op intravesical chemotherapy instillation</b>. Then <b>risk-stratify</b> (low, intermediate, high) to decide on more intravesical therapy or <b>radical cystectomy</b>. <b>Ongoing surveillance</b>.</p>",
            q: [
              Q("What decides whether an NMIBC patient needs more intravesical therapy or cystectomy?", "Low, intermediate or high risk stratification", ["PSA level", "Patient's weight", "Urine color"], "NMIBC is grouped by risk of recurrence and progression using grade, size, number and stage. That risk group decides whether more intravesical therapy or even cystectomy is needed."),
              Q("What follow-up do NMIBC patients need?", "Ongoing surveillance", ["None", "One visit only", "Yearly CXR only"], "NMIBC often recurs in the bladder, even after complete resection. So patients need ongoing surveillance cystoscopy to catch recurrences early.")
            ]
          }),
          S(28, "MIBC: workup", {
            why: "<p>MIBC risks <b>nodal and distant spread</b>. Add <b>chest imaging</b> (CXR or CT) for lung mets; bone scan or PET based on findings or symptoms.</p>",
            q: [
              Q("Which extra imaging is needed once bladder cancer invades muscle?", "Chest x-ray or CT", ["Scrotal ultrasound", "Mammogram", "Echocardiogram"], "Once bladder cancer invades muscle, it can spread through lymphatics and blood. Chest imaging with CXR or CT looks for lung metastases before planning treatment."),
              Q("When are bone scans or PET added in MIBC?", "Based on imaging findings or symptoms", ["Always first", "Never", "Only for NMIBC"], "Bone scans or PET are not routine for MIBC. They are added when symptoms like bone pain or imaging findings suggest spread there.")
            ]
          }),
          S(29, "MIBC: treatment", {
            why: "<p><b>Gold standard: neoadjuvant chemotherapy, then radical cystectomy</b>. <b>Metastatic</b>: chemotherapy and immunotherapy instead.</p>",
            q: [
              Q("In MIBC, when is chemotherapy given relative to cystectomy?", "Before (neoadjuvant)", ["After only", "Never", "Instead of surgery always"], "Chemotherapy before cystectomy (neoadjuvant) shrinks the tumor and treats micrometastases early. Neoadjuvant chemo followed by radical cystectomy is the gold standard for MIBC."),
              Q("How is metastatic bladder cancer treated?", "Chemotherapy and immunotherapy", ["Radical cystectomy alone", "TURBT alone", "Intravesical chemo only"], "Once bladder cancer has spread, removing the bladder cannot cure it. Systemic chemotherapy and immunotherapy are used to treat the whole body.")
            ]
          }),
          S(30, "Bladder cancer prognosis", {
            why: "<p>5-year survival: <b>in situ &gt; 95%</b>, localized ~70%, regional ~40%, <b>metastatic 8%</b>.</p>",
            q: [
              Q("What is the 5-year survival of metastatic bladder cancer?", "8%", ["70%", "40%", "95%"], "Once bladder cancer has spread to distant organs, it cannot be removed surgically and responds poorly to treatment. 5-year survival falls to about 8%."),
              Q("What is the 5-year survival of bladder cancer in situ?", "Over 95%", ["8%", "40%", "70%"], "Carcinoma in situ is confined to the lining and has not invaded. Caught at this stage, about 95% survive 5 years.")
            ]
          }),
          S(31, "Lesson summary: bladder", { why: "<p>A blank \"Things I recall\" page: most common GU cancer, urothelial, smoking and chemicals, painless hematuria, cystoscopy, TURBT, CT urography, NMIBC = intravesical chemo, MIBC = neoadjuvant chemo + cystectomy.</p>" })
        ],
        review: [
          Q("TURBT shows a Ta low-grade papillary tumor. What is given right after surgery?", "A single intravesical chemotherapy instillation", ["Radical cystectomy", "Systemic cisplatin", "Nothing"], "All NMIBC patients get a single dose of intravesical chemotherapy right after TURBT. It kills floating tumor cells that could implant on the raw bladder wall and recur."),
          Q("TURBT shows T2 high-grade urothelial carcinoma. Which plan fits?", "Chest imaging, then neoadjuvant chemotherapy and radical cystectomy", ["Intravesical chemotherapy only", "Observation", "Repeat TURBT only"], "T2 means the tumor invades muscle, so it can spread. Chest imaging stages it, then neoadjuvant chemotherapy and radical cystectomy, the gold standard, treat it."),
          Q("What does radical cystectomy remove in a man?", "Bladder, nearby nodes, prostate and seminal vesicles", ["Only the tumor", "Only the bladder lining", "The kidneys"], "In a man, radical cystectomy removes the bladder, nearby lymph nodes, prostate and seminal vesicles. These organs sit next to the bladder and can harbor tumor spread.")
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
              Q("What share of male cancers is penile cancer in the US?", "Less than 1%", ["10-20%", "About 50%", "About 5%"], "Penile cancer is under 1% of male cancers in the US, but 10-20% in resource-limited countries. Circumcision, hygiene and HPV vaccination lower risk where they are common."),
              Q("At what age does penile cancer usually present?", "Over 60", ["Under 20", "20-30", "Birth"], "Penile cancer usually presents after 60, when years of HPV, phimosis and chronic inflammation have built up. It is rare in young men.")
            ]
          }),
          S(34, "Penile cancer risk factors", {
            pic: "<ul><li>Drawing of phimosis grades, from a normal retractable foreskin to a fully non-retractable one.</li></ul>",
            why: "<p><b>HPV/genital warts</b>, <b>phimosis</b>, <b>tobacco</b> (smoked or chewed), <b>obesity</b>, possibly HIV.</p>",
            q: [
              Q("What is phimosis?", "Inability to retract the foreskin", ["Foreskin stuck behind the glans", "Curved erection", "Opening on the underside"], "Phimosis means the foreskin cannot be pulled back over the glans. Trapped smegma and chronic inflammation underneath raise penile cancer risk."),
              Q("Which tobacco use raises penile cancer risk?", "Smoking or chewing", ["Only cigars", "Only vaping", "None"], "Both smoking and chewing tobacco deliver carcinogens that raise penile cancer risk. Tobacco also weakens the immune response to HPV.")
            ]
          }),
          S(35, "Penile cancer: clinical features", {
            why: "<p><b>Painless lump or non-healing ulcer</b>, most often on the <b>glans</b>; sometimes <b>inguinal LAD</b>. Visible, so usually found early; <b>distant mets &lt; 10%</b>.</p>",
            q: [
              Q("How often are distant metastases present when penile cancer is diagnosed?", "Rarely, under 10%", ["Usually", "Always", "About half the time"], "Penile cancer is on a visible body part, so men usually notice it early. Distant metastases are rare at diagnosis, under 10%."),
              Q("Which lymph nodes may be enlarged in penile cancer?", "Inguinal", ["Supraclavicular", "Cervical", "Axillary"], "Lymph from the penis drains to the inguinal nodes in the groin. Penile cancer spreads there first, so inguinal lymphadenopathy may be present.")
            ]
          }),
          S(36, "Penile lesion: when to biopsy", {
            why: "<p>Erythema, edema, discharge or warmth: <b>treat infection first</b> (antibacterial, antifungal). No infection signs, or <b>not resolved after 6 weeks</b>: <b>biopsy</b> (incisional punch or shave, or excisional).</p>",
            q: [
              Q("A penile lesion has no signs of infection. What is next?", "Biopsy", ["6 weeks of antifungal cream", "Observation for a year", "Total penectomy"], "Without erythema, edema, discharge or warmth, infection is unlikely, so the lesion should be biopsied right away. Treating it as infection first only delays a cancer diagnosis."),
              Q("Which biopsy types are acceptable for a penile lesion?", "Punch, shave or excisional", ["Fine-needle only", "Bone marrow", "Urine cytology"], "Punch, shave or excisional biopsy takes enough tissue to confirm squamous cell carcinoma and its depth. Fine-needle aspiration is used for lymph nodes, not the primary lesion.")
            ]
          }),
          S(37, "Nodes", {
            why: "<p><b>Palpable inguinal LAD → FNA</b>. <b>No LAD → CT</b>.</p>",
            q: [
              Q("How are inguinal nodes evaluated in penile cancer with no palpable nodes?", "CT scan", ["FNA", "Excision of all nodes", "Nothing"], "With no palpable inguinal nodes, a CT scan looks for enlarged nodes that cannot be felt. Palpable nodes would be sampled by FNA instead."),
              Q("What is done for palpable inguinal nodes in penile cancer?", "FNA", ["CT only", "Observation", "PSA"], "Palpable inguinal nodes can be sampled with fine-needle aspiration to see whether cancer has spread there. That result changes staging and treatment.")
            ]
          }),
          S(38, "Penile cancer management", {
            why: "<p>Small, low recurrence risk: <b>organ-preserving</b> (excision, laser, local radiation, <b>partial penectomy</b>). Larger, higher risk: <b>total penectomy</b>. Invasive with <b>positive inguinal nodes</b>: <b>adjuvant chemotherapy or radiation</b>.</p>",
            q: [
              Q("Which is an organ-preserving option for a small penile cancer?", "Laser ablation", ["Total penectomy", "Cystectomy", "Orchiectomy"], "Small, low-risk tumors can be treated with organ-preserving options like laser ablation, excision or partial penectomy. Total penectomy is for larger tumors with higher recurrence risk."),
              Q("When is adjuvant chemotherapy or radiation offered for penile cancer?", "When inguinal nodes are positive", ["For every small tumor", "Never", "Before biopsy"], "Positive inguinal nodes mean the cancer has started to spread, so surgery alone may leave cells behind. Adjuvant chemotherapy or radiation is offered then, not for small node-negative tumors.")
            ]
          }),
          S(39, "Penile cancer prognosis", {
            why: "<p>5-year survival: <b>localized ~80%</b>, regional ~50%, <b>distant ~10%</b>.</p>",
            q: [
              Q("What is the 5-year survival of localized penile cancer?", "About 80%", ["About 10%", "About 50%", "100%"], "Localized penile cancer has not reached the nodes, so surgery can remove it all; about 80% survive 5 years. Survival falls to about 50% with regional spread and about 10% with distant spread.")
            ]
          }),
          S(40, "Lesson summary: penile", { why: "<p>A blank \"Things I recall\" page: SCC, over 60, Hispanic, HPV, phimosis, tobacco, painless glans lesion, treat infection then biopsy at 6 weeks, palpable nodes = FNA, none = CT, organ-preserving vs total penectomy vs adjuvant.</p>" })
        ],
        review: [
          Q("A 60-year-old uncircumcised man has a 2 cm ulcer with raised edges on the glans for 6 months despite OTC antibiotic ointment; no nodes are felt. What is next?", "Punch biopsy, then CT for nodes if SCC", ["More ointment", "FNA of a groin node", "Total penectomy without biopsy"], "An ulcer that has not healed in 6 months despite ointment needs a biopsy, and a punch biopsy confirms squamous cell carcinoma. With no palpable nodes, CT then checks for nodal spread."),
          Q("Biopsy confirms a 2 cm localized penile SCC with clear nodes on CT. Which surgery fits the case study?", "Partial penectomy with sentinel node biopsy", ["Total penectomy plus chemo", "Radical cystectomy", "No treatment"], "A small localized tumor can be removed with clear margins while keeping the organ, so partial penectomy fits. A sentinel node biopsy checks the first draining node for hidden spread."),
          Q("Which measure lowers penile cancer risk?", "HPV vaccination and not smoking", ["Avoiding fish", "Taking finasteride", "Drinking more water"], "HPV and tobacco are major penile cancer risk factors. HPV vaccination prevents the infection and stopping smoking removes the carcinogen (vaccination is standard teaching).")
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
              Q("About how many US men die of testicular cancer each year?", "Fewer than 500", ["About 9000", "About 50,000", "None"], "About 9,000 US men are diagnosed each year but fewer than 500 die. Testicular cancer is highly curable with orchiectomy and cisplatin-based chemotherapy, even when it has spread."),
              Q("Which race most often gets testicular cancer?", "White men", ["Black men", "Asian men", "Hispanic men"], "Testicular cancer is most common in white men. Rates in Black and Hispanic men are lower but rising.")
            ]
          }),
          S(43, "Germ cell tumors", {
            why: "<p><b>95% are GCTs</b> (cells that become sperm). <b>Seminomas</b>: pure primitive germ cells, <b>less aggressive</b>. <b>Nonseminomas</b>: mix of <b>yolk sac, choriocarcinoma, embryonal, teratoma</b>, <b>aggressive</b>.</p>",
            q: [
              Q("Germ cell tumors come from which cells?", "Cells that develop into sperm", ["Leydig cells", "Sertoli cells", "Smooth muscle"], "Germ cell tumors arise from the cells that would normally develop into sperm. Leydig and Sertoli cells give rise to the much rarer sex cord-stromal tumors."),
              Q("Which testicular tumor type is aggressive and invades quickly?", "Nonseminoma", ["Seminoma", "Simple cyst", "Spermatocele"], "Nonseminomas, such as embryonal carcinoma and choriocarcinoma, grow and spread quickly, often through blood. Seminomas grow slowly and spread mainly to lymph nodes."),
              Q("Which is NOT a nonseminoma component?", "Classic seminoma", ["Teratoma", "Yolk sac tumor", "Choriocarcinoma"], "Nonseminomas include embryonal carcinoma, yolk sac tumor, choriocarcinoma and teratoma. Classic seminoma is its own group, the slower-growing pure germ cell tumor.")
            ]
          }),
          S(44, "Germ cell tumor histology", {
            pic: "<ul><li>Flowchart with H&amp;E pictures: classic seminoma → seminomatous; yolk sac tumor, choriocarcinoma, embryonal carcinoma and teratoma → non-seminomatous. A: seminoma, uniform cells in thin septa with inflammatory cells. B: yolk sac, microcystic pattern. C: choriocarcinoma, syncytiotrophoblast cells with many mitoses. D: embryonal carcinoma, solid sheets. E: mature teratoma with keratinized squamous epithelium.</li></ul>",
            why: "<p>One seminoma type versus four nonseminoma types. <b>Choriocarcinoma</b> has <b>syncytiotrophoblasts</b>, the cells that make <b>β-hCG</b> (standard teaching).</p>",
            q: [
              Q("Which nonseminoma contains syncytiotrophoblast cells?", "Choriocarcinoma", ["Teratoma", "Seminoma", "Yolk sac tumor"], "Choriocarcinoma is made of placenta-like cells, including syncytiotrophoblasts, which secrete β-hCG. That is why it has the highest β-hCG."),
              Q("Which nonseminoma can contain keratinized squamous epithelium?", "Mature teratoma", ["Embryonal carcinoma", "Seminoma", "Choriocarcinoma"], "Teratomas grow tissues from more than one germ layer, so mature teratomas can contain skin-like keratinized squamous epithelium, hair or cartilage. Embryonal carcinoma and choriocarcinoma do not.")
            ]
          }),
          S(45, "Testicular cancer risk factors", {
            why: "<p><b>Cryptorchidism</b>, <b>hypospadias</b>, <b>contralateral or family testicular cancer</b>, <b>Klinefelter, Down, Peutz-Jeghers</b>. Suggested: heavy marijuana, in-utero estrogen, HIV.</p>",
            q: [
              Q("Which penile birth defect is a testicular cancer risk factor?", "Hypospadias", ["Phimosis", "Micropenis", "Priapism"], "Hypospadias, like cryptorchidism, reflects abnormal genital development in the womb. That shared developmental problem raises testicular cancer risk."),
              Q("A man had testicular cancer on the left. What is his risk on the right?", "Increased", ["Zero", "Lower than average", "Same as everyone"], "Having cancer in one testicle shows a predisposition that the other testicle shares. So his risk of cancer on the right is increased, which is why self-exam continues."),
              Q("Which drug use is suggested as a testicular cancer risk?", "Heavy marijuana use", ["Caffeine", "Aspirin", "Statins"], "The deck lists heavy marijuana use as a suggested risk factor, possibly through effects on cannabinoid receptors in the testis. Caffeine, aspirin and statins are not linked.")
            ]
          }),
          S(46, "Testicular cancer: clinical features", {
            why: "<p>Most common: <b>painless nodule or swelling in one testicle</b>. Dull ache/heaviness 30%; acute pain &lt; 10%; gynecomastia (uncommon); <b>supraclavicular LAD = mets</b>. A <b>solid, firm testicular mass is cancer until ruled out</b>.</p>",
            q: [
              Q("How often does testicular cancer cause acute pain?", "Less than 10%", ["Almost always", "About 50%", "About 30%"], "Testicular cancer usually grows as a painless lump, and acute pain occurs in less than 10%. That is why a painless mass is so dangerous: men may ignore it."),
              Q("What share of testicular cancer patients feel a dull ache or heaviness?", "About 30%", ["About 90%", "About 1%", "None"], "About 30% feel a dull ache or heaviness in the scrotum or lower abdomen from the growing tumor's weight. Sharp acute pain is less common."),
              Q("A solid, firm testicular mass is found. What is the working diagnosis?", "Testicular cancer until ruled out", ["Hydrocele", "Varicocele", "Epididymitis"], "Benign scrotal problems like hydroceles, varicoceles and spermatoceles are outside the testicle or fluid-filled. A solid, firm mass within the testicle is cancer until ruled out by ultrasound.")
            ]
          }),
          S(47, "Testicular mass DDx", {
            why: "<p>DDx: epididymal cyst, <b>hydrocele</b> (fluid around the testis), <b>varicocele</b> (enlarged veins), orchitis, <b>epididymitis</b>, inguinal hernia, <b>spermatocele</b> (sperm cyst on the epididymis), <b>torsion</b>, renal colic, sebaceous cyst, lipoma, fibrous plaque.</p>",
            q: [
              Q("What is a varicocele?", "Enlarged scrotal veins", ["Fluid around the testicle", "A sperm-filled cyst", "Twisted spermatic cord"], "A varicocele is a cluster of enlarged veins in the scrotum that feels like a bag of worms, usually on the left. It is not fluid around the testicle (hydrocele) or a sperm cyst (spermatocele)."),
              Q("What is a spermatocele?", "A sperm-containing cyst on the epididymis", ["Fluid around the testis", "Inflamed testis", "A fatty tumor"], "A spermatocele is a cyst containing sperm that forms on the epididymis, separate from the testicle. It is benign and transilluminates."),
              Q("Which DDx causes referred testicular pain from the kidney?", "Renal colic", ["Hydrocele", "Lipoma", "Fibrous plaque"], "The kidney and testis share nerve roots from the same embryologic level (T10-T12). So pain from a kidney stone can be felt in the testicle as referred pain.")
            ]
          })
        ],
        review: [
          Q("A 25-year-old with a history of an undescended testis has a painless firm swelling of one testicle for 2 months. What is the working diagnosis?", "Testicular cancer", ["Epididymitis", "Varicocele", "Hydrocele"], "A painless firm testicular swelling in a young man is cancer until proven otherwise, and a history of undescended testis raises his risk. Epididymitis would be painful and tender."),
          Q("Which testicular cancer finding means it has likely spread?", "Supraclavicular lymphadenopathy", ["Dull ache", "Painless nodule", "Heaviness"], "Testicular cancer spreads through lymphatics up to the retroperitoneal nodes and then to the left supraclavicular node. A palpable supraclavicular node means likely metastasis."),
          Q("Which germ cell tumor group grows more slowly?", "Seminoma", ["Nonseminoma", "Choriocarcinoma", "Embryonal carcinoma"], "Seminomas grow more slowly and are less aggressive than nonseminomas. They are also very sensitive to radiation and chemotherapy.")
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
              Q("Which ultrasound feature suggests a nonseminoma rather than a seminoma?", "Calcifications and cystic areas", ["Uniform hypoechoic texture", "No blood flow", "Anechoic fluid"], "Nonseminomas contain mixed tissues, so on ultrasound they look irregular and heterogeneous with calcifications and cystic spaces. Seminomas are uniform and hypoechoic."),
              Q("What does anechoic mean on ultrasound?", "Black, fluid-filled", ["Bright white", "Calcified", "Very vascular"], "Anechoic means no echoes come back, so it looks completely black on ultrasound. Fluid transmits sound without reflecting it, so cysts and fluid collections are anechoic.")
            ]
          }),
          S(49, "Ultrasound case 1", {
            pic: "<ul><li>Scrotal ultrasound (Radiopaedia): a round, sharply defined, completely black (anechoic) area within the testis; the Doppler image shows no flow inside it.</li></ul>",
            why: "<p>Well-defined, <b>anechoic</b>, <b>no flow</b>: a <b>benign testicular cyst</b> (our read of the slide's question).</p>",
            q: [
              Q("A palpable testicular lump is a round, black, sharply outlined area with no Doppler flow. What is it likely?", "Benign testicular cyst", ["Seminoma", "Nonseminoma", "Choriocarcinoma"], "A round, sharply outlined, completely black (anechoic) area with no Doppler flow is fluid with no blood supply. That is a simple benign cyst, not a tumor.")
            ]
          }),
          S(50, "Ultrasound case 2", {
            pic: "<ul><li>Scrotal ultrasound (Radiopaedia): a well-defined, uniformly dark gray (hypoechoic) solid mass with no cystic spaces; Doppler shows increased internal flow.</li></ul>",
            why: "<p>Well-defined, <b>hypoechoic, solid, uniform</b>, <b>vascular</b>: a <b>seminoma</b> (our read of the slide's question).</p>",
            q: [
              Q("A testicular mass is well-defined, uniformly hypoechoic and solid with increased flow. What is it likely?", "Seminoma", ["Benign cyst", "Nonseminoma", "Hydrocele"], "A well-defined, uniformly hypoechoic solid mass with increased flow fits seminoma. Its uniform cell type gives the even texture, unlike the mixed look of a nonseminoma.")
            ]
          }),
          S(51, "Ultrasound case 3", {
            pic: "<ul><li>Scrotal ultrasound (Radiopaedia): a large irregular, heterogeneous mass with mixed solid and cystic (black) areas and scattered increased flow on Doppler.</li></ul>",
            why: "<p><b>Irregular, heterogeneous</b>, <b>cystic parts</b>, <b>vascular</b>: a <b>nonseminoma</b> (our read of the slide's question).</p>",
            q: [
              Q("A testicular mass is irregular and heterogeneous with cystic spaces and increased flow. What is it likely?", "Nonseminomatous germ cell tumor", ["Simple cyst", "Seminoma", "Varicocele"], "An irregular, heterogeneous mass with cystic spaces and increased flow reflects the mixed tissues of a nonseminoma. A simple cyst would be black and avascular.")
            ]
          }),
          S(52, "Tumor markers", {
            why: "<p><b>AFP</b>: nonseminoma. <b>β-hCG</b>: either, most with <b>choriocarcinoma</b>. <b>PLAP</b>: seminoma. <b>LDH</b>: either, least specific. Markers help diagnose and stage but are <b>most useful for monitoring</b>. <b>Normal markers do NOT rule out cancer.</b></p>",
            q: [
              Q("What are testicular tumor markers most helpful for?", "Monitoring after treatment", ["Ruling out cancer", "Choosing antibiotics", "Screening the public"], "Tumor markers help diagnose and stage, but they are most useful after treatment. Falling markers show the tumor is gone, and a rise warns of relapse."),
              Q("Which tumor marker is least specific for germ cell tumors?", "LDH", ["AFP", "PLAP", "β-hCG"], "LDH rises with any tissue damage or high cell turnover, so it is the least specific marker. AFP and β-hCG point more directly to germ cell tumors."),
              Q("A patient has a solid testicular mass and normal markers. What does that mean?", "Cancer is not ruled out", ["It is benign", "It is a seminoma for sure", "No surgery needed"], "Many germ cell tumors, especially seminomas, do not make AFP or β-hCG. So normal markers do not rule out cancer, and a solid mass still needs orchiectomy.")
            ]
          }),
          S(53, "Spread, diagnosis and sperm banking", {
            why: "<p>Spread: <b>contrast CT abdomen/pelvis</b> + <b>chest x-ray or CT</b>. <b>Skip testicular biopsy</b> (can seed). <b>Radical inguinal orchiectomy</b> = primary treatment and definitive diagnosis. Before it, <b>discuss sperm cryopreservation</b> and refer to fertility.</p>",
            q: [
              Q("Through which approach is the orchiectomy for testicular cancer done?", "Inguinal", ["Scrotal", "Perineal", "Transrectal"], "The testis drains to the retroperitoneal nodes, not the scrotal or inguinal ones. Cutting through the scrotum could spread cancer into scrotal lymph drainage, so the orchiectomy goes through the groin (inguinal approach)."),
              Q("Which body areas are imaged to stage testicular cancer?", "Abdomen/pelvis and chest", ["Brain and spine only", "Hands and feet", "Neck only"], "Testicular cancer spreads first to the retroperitoneal nodes and then to the lungs. Contrast CT of the abdomen and pelvis plus chest imaging cover those sites.")
            ]
          }),
          S(54, "Staging and advanced disease", {
            why: "<p>Stage from <b>pathology, imaging and tumor markers</b> together. <b>Advanced disease: cisplatin-based combination chemotherapy</b>.</p>",
            q: [
              Q("What three things combine to stage testicular cancer?", "Pathology, imaging and tumor markers", ["PSA, DRE and biopsy", "UA, cytology and cystoscopy", "Age, race and weight"], "Testicular cancer staging combines pathology from the orchiectomy, imaging for spread and tumor marker levels. Markers are part of the stage, unlike most cancers."),
              Q("Which chemotherapy base is used for advanced testicular cancer?", "Cisplatin", ["Cyclophosphamide", "Methotrexate", "Pembrolizumab alone"], "Germ cell tumors are very sensitive to cisplatin, which crosslinks DNA in fast-dividing cells. Cisplatin-based combinations cure most men even with advanced disease.")
            ]
          }),
          S(55, "Testicular cancer prognosis", {
            pic: "<ul><li>A comedy movie still of a character giving a thumbs up, captioned \"Excellent.\"</li></ul>",
            why: "<p>Overall 5-year survival <b>~95%</b>: stage I <b>99%</b>, stage II <b>96%</b>, stage III <b>71-95%</b>.</p>",
            q: [
              Q("What is the overall 5-year survival of testicular cancer?", "About 95%", ["About 15%", "About 50%", "About 70%"], "Testicular cancer is one of the most curable cancers, with about 95% overall 5-year survival. Cisplatin sensitivity and early detection explain it."),
              Q("What is the 5-year survival of stage III testicular cancer?", "71-95%", ["Under 10%", "100%", "About 30%"], "Even with distant metastases, germ cell tumors respond so well to cisplatin that 71-95% survive 5 years. That is far better than most metastatic cancers.")
            ]
          }),
          S(56, "Testicular self-exam", {
            pic: "<ul><li>\"Testicular Self-Exams, once a month, every month\" poster: Rub-a-dub-dub, while soaping up, find each testicle and the epididymis and spermatic cord behind it; Show lefty some love, thumbs on top and index and middle fingers below, roll gently from top to bottom; Repeat with righty; Feel something? Say something: any abnormal lump, swelling or change in shape or color, see a doctor ASAP.</li></ul>",
            why: "<p>Teach adolescents and young men the <b>TSE</b>: <b>monthly, in the shower</b>, roll each testicle between thumb and fingers; the epididymis and cord behind it are normal; report any lump or change. Easy, free, saves lives.</p>",
            q: [
              Q("How often does the poster say to do a testicular self-exam?", "Once a month", ["Once a year", "Once a day", "Only if painful"], "Monthly self-exams let a man learn what is normal so a new lump stands out early. Catching testicular cancer early makes cure very likely."),
              Q("When is the easiest time for a testicular self-exam?", "In the shower while soaping up", ["Right after waking", "After exercise in the cold", "During urination"], "Warm water relaxes the scrotal skin and lets the testicles hang lower, making them easier to feel. So the shower is the easiest time."),
              Q("Which structure behind the testicle is normal and shouldn't be mistaken for a lump?", "The epididymis", ["A seminoma", "A varicocele", "A hernia"], "The epididymis is a normal soft, comma-shaped structure along the back of each testicle. Men should learn to feel it so they do not mistake it for a tumor.")
            ]
          }),
          S(57, "Lesson summary: testicular", { why: "<p>A blank \"Things I recall\" page: 15-40, white men, GCT 95%, seminoma vs nonseminoma, cryptorchidism, painless mass, ultrasound, AFP/hCG/PLAP/LDH, no biopsy, inguinal orchiectomy, sperm banking, cisplatin, TSE.</p>" })
        ],
        review: [
          Q("A 24-year-old's scrotal ultrasound after a groin injury shows an irregular heterogeneous mass with calcifications; AFP and β-hCG are high. What is the next step?", "Radical inguinal orchiectomy after offering sperm banking", ["Scrotal needle biopsy", "Antibiotics for orchitis", "Repeat ultrasound in 6 months"], "An irregular, calcified mass with high AFP and β-hCG is a nonseminoma until proven otherwise. Radical inguinal orchiectomy both diagnoses and treats, and sperm banking is offered first because treatment can affect fertility; a scrotal biopsy risks spreading tumor."),
          Q("A testicular tumor has a high AFP. Which type can it NOT be?", "Pure seminoma", ["Yolk sac tumor", "Mixed nonseminoma", "Embryonal carcinoma with yolk sac"], "Pure seminomas do not make AFP. A raised AFP means there is a nonseminoma component, such as yolk sac tumor, even if the rest looks like seminoma."),
          Q("After orchiectomy, a stage I nonseminoma patient's markers normalize. How is he followed?", "Surveillance with imaging and tumor markers", ["No follow-up", "PSA every year", "Cystoscopy"], "After orchiectomy, many stage I nonseminomas are cured, but some relapse. Regular imaging and tumor markers catch a relapse early, when chemotherapy can still cure it."),
          Q("A testicular mass is found with retroperitoneal nodes and lung nodules. What treatment is added?", "Cisplatin-based combination chemotherapy", ["Androgen deprivation", "Intravesical chemotherapy", "Active surveillance"], "Retroperitoneal nodes and lung nodules mean advanced disease. Germ cell tumors respond very well to cisplatin-based chemotherapy, which is added even at this stage.")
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
              Q("What type of cancer is prostate cancer?", "Adenocarcinoma", ["Squamous cell carcinoma", "Urothelial carcinoma", "Germ cell tumor"], "Prostate cancer arises from the glandular cells of the prostate, so it is an adenocarcinoma. It is usually slow-growing."),
              Q("Which genetic syndromes raise prostate cancer risk?", "BRCA mutation and Lynch syndrome", ["VHL and WAGR", "Klinefelter and Down", "Marfan and Ehlers-Danlos"], "BRCA mutations and Lynch syndrome impair DNA repair, raising the risk of prostate cancer and other cancers. VHL and WAGR are kidney cancer syndromes."),
              Q("What do most men with prostate cancer die of?", "Other causes", ["Prostate cancer", "Bone fractures", "Urinary retention"], "Most prostate cancers are slow-growing adenocarcinomas in older men. So most men with prostate cancer die of something else, like heart disease.")
            ]
          }),
          S(60, "Prostate cancer: clinical features", {
            why: "<p>Usually <b>no findings</b> (found by screening). Sometimes <b>LUTS, hematuria, hematospermia</b>. Only <b>6%</b> have mets at diagnosis: <b>bone pain</b> (bone is the most common site). <b>DRE</b>: asymmetric enlargement or nodules, but more often <b>normal</b>.</p>",
            q: [
              Q("What share of prostate cancers have metastases at diagnosis?", "6%", ["60%", "30%", "90%"], "Most prostate cancer is found early through PSA screening, so only about 6% have metastases at diagnosis. Bone is the most common site of spread."),
              Q("Which symptom of blood in the semen can prostate cancer cause?", "Hematospermia", ["Hematemesis", "Hemoptysis", "Hematochezia"], "A tumor in the prostate can bleed into the seminal fluid, causing blood in the semen (hematospermia). It can also cause hematuria.")
            ]
          }),
          S(61, "Screening: benefits and risks", {
            why: "<p>Benefits: <b>fewer late-stage cancers and deaths</b>; simple blood draw. Risks: <b>false positives, biopsies, anxiety</b>, and finding cancers that would never have harmed the patient.</p>",
            q: [
              Q("Which is a risk of prostate cancer screening?", "Finding and treating a cancer that would never have caused harm", ["Radiation exposure", "Missing every cancer", "Kidney damage from the blood test"], "PSA screening finds many slow cancers that would never have caused harm. Treating them adds side effects like incontinence and ED without benefit (overdiagnosis)."),
              Q("Which is a benefit of PSA screening?", "Lower rates of metastatic disease and death", ["No false positives", "It replaces biopsy", "It prevents BPH"], "Screening finds prostate cancer earlier, before it spreads, which lowers metastatic disease and death. The trade-off is false positives and overdiagnosis.")
            ]
          }),
          S(62, "PSA screening schedule", {
            why: "<p><b>PSA every 1-2 years</b>. Average risk: <b>start at 50</b>. Risk factors: <b>start at 40-45</b>. Stop around <b>70-75</b> or when <b>life expectancy &lt; 10 years</b>.</p>",
            q: [
              Q("How often is PSA screening repeated?", "Every 1-2 years", ["Every month", "Every 10 years", "Once in a lifetime"], "The deck recommends PSA every 1-2 years. Prostate cancer grows slowly, so more frequent testing adds false positives without much benefit."),
              Q("At what life expectancy should PSA screening stop?", "Under 10 years", ["Under 30 years", "Under 1 year only", "Never stop"], "Prostate cancer usually grows slowly and takes many years to cause harm. With less than 10 years of life expectancy, screening likely finds cancers that would never matter.")
            ]
          }),
          S(63, "Reading PSA results", {
            why: "<p><b>&lt; 4 normal</b>. <b>4-10: repeat in 8 weeks</b>; still &gt; 4 → urology. <b>&gt; 10 → urology</b>. A rise of <b>≥ 0.75</b> → urology. <b>Finasteride (Proscar) or dutasteride (Avodart)</b> lower PSA: <b>add 2</b>; on them a rise of <b>≥ 0.5</b> → urology.</p>",
            q: [
              Q("What PSA is normal?", "Under 4 ng/mL", ["Under 10 ng/mL", "Under 20 ng/mL", "Under 0.1 ng/mL"], "The deck sets a normal PSA at under 4 ng/mL. Values of 4-10 need a repeat, and over 10 go straight to urology."),
              Q("How much should a PSA rise before referral in a man not on a 5-alpha reductase inhibitor?", "0.75 ng/mL or more", ["0.1 ng/mL", "5 ng/mL", "Any rise"], "A rise of 0.75 ng/mL or more in a year suggests growing cancer even if the PSA is under 4. That trend triggers urology referral."),
              Q("A man on dutasteride (Avodart) has a PSA of 2.5. What is his adjusted PSA?", "4.5", ["2.5", "1.25", "0.5"], "Finasteride and dutasteride shrink the prostate and roughly halve PSA. The deck adds 2 to the measured value, so 2.5 reads as 4.5.")
            ]
          })
        ],
        review: [
          Q("A 52-year-old white man with no family history asks about prostate screening. What fits?", "PSA every 1-2 years after shared decision", ["Start at 40", "Never screen", "Yearly biopsy"], "For an average-risk man, PSA screening starts at 50 and is repeated every 1-2 years. Because screening has benefits and harms, it is done after a shared decision."),
          Q("A 48-year-old Black man whose father had prostate cancer at 55 has a PSA of 11.5 and a normal DRE. What is next?", "Refer to urology", ["Repeat in 8 weeks", "Reassure", "Start finasteride (Proscar)"], "A PSA over 10 is high enough to go straight to urology, without a repeat. His race and family history raise the concern further."),
          Q("A 63-year-old's PSA was 2.1 last year and 3.0 now. What do you do?", "Refer to urology for a rise of 0.75 or more", ["Normal, no action", "Repeat in 5 years", "Start ADT"], "Even though 3.0 is under 4, it rose 0.9 in a year, which is more than 0.75. A fast rise suggests a growing cancer, so he needs urology."),
          Q("A man on finasteride (Proscar) has a PSA of 2.4. How do you read it?", "As 4.4, so repeat in 8 weeks", ["As 2.4, normal", "As 1.2", "As 10, refer"], "Finasteride roughly halves PSA, so the deck adds 2, making 2.4 read as 4.4. That falls in the 4-10 range, so the PSA is repeated in 8 weeks.")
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
              Q("Which guidance is used for prostate biopsy?", "Transrectal ultrasound or MRI", ["CT only", "Fluoroscopy", "Cystoscopy"], "Transrectal ultrasound or MRI shows the prostate so the needle can sample it. MRI can also target suspicious areas."),
              Q("A Gleason score of 7 means what?", "Intermediate risk", ["Low risk", "High risk", "Benign"], "Gleason 6 or less is low risk, 7 is intermediate, and 8-10 is high risk. Grade 7 tumors are moderately aggressive.")
            ]
          }),
          S(65, "Gleason patterns", {
            pic: "<ul><li>Gleason pattern diagram: 1 small uniform glands, 2 more stroma between glands, 3 distinctly infiltrative margins, 4 irregular masses of neoplastic glands, 5 only occasional gland formation; arrows run from well differentiated through moderately differentiated to poorly differentiated/anaplastic.</li></ul>",
            why: "<p>The pattern grade runs <b>1 (small uniform glands)</b> to <b>5 (hardly any glands)</b>. The <b>score adds the two most common patterns</b>, so higher = less differentiated and more aggressive (standard teaching for the adding).</p>",
            q: [
              Q("Which Gleason pattern shows only occasional gland formation?", "Pattern 5", ["Pattern 1", "Pattern 2", "Pattern 3"], "Pattern 5 tumors barely form glands and look nothing like normal prostate. Poor differentiation means aggressive behavior."),
              Q("How is the Gleason score built?", "The two most common patterns are added", ["The highest pattern is doubled", "PSA is added to the pattern", "It counts the cores"], "The pathologist grades the most common pattern and the second most common pattern from 1 to 5, then adds them. For example, 3 + 4 = 7.")
            ]
          }),
          S(66, "Gleason considerations", {
            why: "<p><b>≤ 6</b> = grade group 1, low. <b>7 (3+4)</b> = group 2, intermediate favorable. <b>7 (4+3)</b> = group 3, intermediate unfavorable. <b>8</b> = group 4, high. <b>9-10</b> = group 5, very high.</p>",
            q: [
              Q("Which grade group is Gleason 7 (4+3)?", "Grade group 3", ["Grade group 1", "Grade group 2", "Grade group 5"], "Gleason 7 can be 3+4 or 4+3. In 4+3, the more aggressive pattern 4 is the main one, so it is unfavorable intermediate, grade group 3."),
              Q("Which grade group is Gleason 9-10?", "Grade group 5", ["Grade group 3", "Grade group 4", "Grade group 1"], "Gleason 9-10 tumors are poorly differentiated and very aggressive. They make up grade group 5, the highest risk."),
              Q("How is a Gleason 6 cancer described?", "Well differentiated, slow-growing", ["Poorly differentiated", "Spreads quickly", "Undifferentiated"], "Gleason 6 tumors still look like normal glands (well differentiated). They grow slowly and rarely spread, so they are low risk.")
            ]
          }),
          S(67, "Prostate cancer management", {
            why: "<p>Localized, <b>Gleason ≤ 7</b>: shared decision, <b>active surveillance</b> or definitive therapy (<b>radical prostatectomy, brachytherapy, external beam</b>). Localized, <b>Gleason 8-10</b>: <b>prostatectomy with node dissection</b> or <b>radiation with neoadjuvant ADT</b>. <b>Metastatic</b>: ADT, chemotherapy, immunotherapy, palliative care.</p>",
            q: [
              Q("What is radiation therapy with seeds placed in the prostate called?", "Brachytherapy", ["External beam radiation", "TURP", "Cryotherapy"], "Brachytherapy places small radioactive seeds directly in the prostate, delivering a high dose locally. External beam radiation comes from outside the body."),
              Q("What is added to radiation for high-risk localized prostate cancer?", "Neoadjuvant androgen deprivation therapy", ["Finasteride (Proscar)", "Intravesical chemotherapy", "Nothing"], "High-risk prostate cancer is more likely to have hidden spread. Adding ADT before radiation lowers testosterone and makes the radiation more effective."),
              Q("What extra step is done with prostatectomy for Gleason 8-10?", "Lymph node dissection", ["Orchiectomy always", "Nephrectomy", "Cystectomy"], "High-risk Gleason 8-10 cancers are more likely to have spread to lymph nodes. A lymph node dissection during prostatectomy checks and removes them.")
            ]
          }),
          S(68, "Brachytherapy on x-ray", {
            pic: "<ul><li>Pelvic x-ray with dozens of small metal radioactive seeds clustered in the prostate (arrow).</li></ul>",
            why: "<p>Brachytherapy seeds show as many tiny metal dots in the prostate on a pelvic film.</p>",
            q: [
              Q("A pelvic x-ray shows many tiny metal seeds clustered behind the pubic symphysis. What treatment did the man have?", "Brachytherapy for prostate cancer", ["Hernia mesh repair", "Kidney stone surgery", "Hip replacement"], "Brachytherapy seeds are tiny metal capsules placed in the prostate, which sits just behind the pubic symphysis. On x-ray they look like many small metal dots clustered there.")
            ]
          }),
          S(69, "Androgen deprivation therapy", {
            why: "<p><b>Androgens feed prostate cancer</b>; lowering testosterone slows or shrinks it. Done <b>surgically (orchiectomy)</b> or <b>medically</b>. Used <b>with radiation</b> for high risk and as <b>primary treatment of metastatic disease</b> (70-80% respond).</p>",
            q: [
              Q("How does ADT slow prostate cancer?", "It lowers the testosterone that feeds it", ["It kills cells with radiation", "It blocks PSA", "It removes the prostate"], "Prostate cancer cells use testosterone to grow. ADT lowers testosterone, which slows growth or shrinks the tumor."),
              Q("What is the surgical form of ADT?", "Orchiectomy", ["Prostatectomy", "Cystectomy", "Vasectomy"], "The testes make most testosterone, so removing them (orchiectomy) is surgical ADT. Prostatectomy removes the prostate, not the hormone source."),
              Q("What share of metastatic prostate cancers respond to ADT?", "70-80%", ["5-10%", "30%", "100%"], "Most metastatic prostate cancers still depend on testosterone, so 70-80% respond to ADT at first. Over time, many become castration-resistant.")
            ]
          }),
          S(70, "Surveillance after treatment", {
            why: "<p><b>PSA every 6-12 months</b>. After <b>prostatectomy</b>: should be <b>undetectable (&lt; 0.1)</b>; detectable = persistent or recurrent disease. After <b>radiation</b>: benign tissue remains, so a rise of <b>&gt; 2 above the lowest PSA</b> means relapse.</p>",
            q: [
              Q("How often is PSA checked after definitive prostate cancer treatment?", "Every 6-12 months", ["Every week", "Every 5 years", "Never"], "After definitive treatment, PSA is checked every 6-12 months. A rise can show recurrence before symptoms."),
              Q("Why is PSA harder to read after radiation than after prostatectomy?", "Benign prostate tissue remains", ["Radiation raises PSA forever", "The lab can't measure it", "The prostate grows back"], "After prostatectomy, there is no prostate left, so PSA should be undetectable. After radiation, benign prostate tissue remains and still makes some PSA, so the reading is harder.")
            ]
          }),
          S(71, "Prostate cancer prognosis", {
            why: "<p>5-year survival: <b>localized nearly 100%</b>; <b>metastatic 30-80%</b>.</p>",
            q: [
              Q("What is the 5-year survival of localized prostate cancer?", "Nearly 100%", ["About 30%", "About 50%", "About 10%"], "Localized prostate cancer grows slowly and is treatable, so nearly 100% survive 5 years. Metastatic disease drops to 30-80%.")
            ]
          }),
          S(72, "Lesson summary: prostate", { why: "<p>A blank \"Things I recall\" page: most common male cancer, Black men, family/BRCA, usually silent, PSA from 50 (40-45 high risk), 4/10 cutoffs, add 2 on 5-ARIs, Gleason 6/7/8-10, surveillance vs surgery/radiation, ADT, post-treatment PSA.</p>" }),
          S(73, "The end", {
            html: "<ul><li>'Herd' it's the end of the presentation…</li><li>Ways to contact the instructor: email, discussion board, office hours</li></ul>",
            why: "<p>End of the deck.</p>"
          })
        ],
        review: [
          Q("A 48-year-old's biopsy shows Gleason 7 (3+4) adenocarcinoma confined to the prostate. He wants definitive treatment. Which option fits?", "Radical prostatectomy", ["ADT alone", "Chemotherapy", "No treatment allowed"], "Gleason 7 (3+4) is favorable intermediate risk and confined to the prostate. Radical prostatectomy is a definitive option for a young man who wants treatment; ADT alone is for advanced disease."),
          Q("A 74-year-old has Gleason 6 localized prostate cancer and wants to avoid incontinence and ED. What fits?", "Active surveillance", ["Immediate prostatectomy", "Orchiectomy", "Chemotherapy"], "Gleason 6 localized cancer is low risk and slow-growing. Active surveillance avoids the incontinence and ED of treatment while monitoring for progression."),
          Q("One year after prostatectomy, PSA is 0.3. What does it mean?", "Persistent or recurrent cancer", ["Normal", "Lab error", "Expected BPH"], "After prostatectomy, there is no prostate left, so PSA should be undetectable (under 0.1). A PSA of 0.3 means cancer cells remain or have come back."),
          Q("A man has prostate cancer with spine metastases. What is the main treatment?", "Androgen deprivation therapy", ["Active surveillance", "Brachytherapy alone", "TURBT"], "Spine metastases mean the cancer has spread, so local treatment cannot cure it. ADT lowers testosterone and is the main treatment for metastatic prostate cancer.")
        ]
      }
    ]
  });
})();
