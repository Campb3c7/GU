/* Coverage map: GU Malignancy (Wireman). Objectives verbatim, numbered through the lecture (renal 1-9, bladder 10-17,
   penile 18-21, testicular 22-32, prostate 33-42). Age/race epidemiology IS in the LOs; survival rates are not.
   The Case Studies deck (gu-malignancy-cases) is application practice for the same LOs.
   Only append sub-objectives (ids are progress keys). */
(function () {
  "use strict";
  var O = QuestionsHub.O, U = QuestionsHub.U;
  var R = "Renal Cancer", B = "Bladder Cancer", P = "Penile Cancer", T = "Testicular Cancer", X = "Prostate Cancer";
  QuestionsHub.lecture({
    id: "gu-malignancy", title: "GU Malignancy", short: "Malignancy", by: "Wireman",
    decks: { "": "gu-malignancy" },
    objectives: [
      O(1, "Recognize the most common tissue type. Describe the most common way renal cancers are identified. Recognize epidemiology (age and race).", [
        U(1, "Renal cell carcinoma is the most common renal cancer; others: transitional cell (renal pelvis, like bladder cancer), Wilms (children), renal sarcoma", "4"),
        U(2, "Most RCC is now found incidentally on imaging done for other reasons", "5-6, 8"),
        U(3, "RCC epidemiology: age 50-70, 2:1 male; Black and white patients equal; highest incidence in Hispanic and Native American patients", "5")
      ], R),
      O(2, "Describe Von Hippel-Lindau Syndrome and its association with renal cell carcinoma (RCC).", [
        U(1, "VHL: hereditary syndrome with multiple benign and malignant tumors in many organs; RCC drives its short life expectancy", "5"),
        U(2, "Hereditary syndromes account for only a small share of RCC", "5")
      ], R),
      O(3, "Describe factors associated with an increased risk and those with a reduced risk of RCC.", [
        U(1, "Increased risk: smoking (cigarette, pipe, cigar), obesity (BMI ≥30, especially women), hypertension, long-term dialysis, family history", "7"),
        U(2, "Reduced risk: modest alcohol (up to 2 drinks/day), plant-based diet, long-term fatty fish", "7")
      ], R),
      O(4, "Recognize clinical features. Describe Stauffer Syndrome.", [
        U(1, "Most RCC is asymptomatic; classic triad gross hematuria, flank pain, palpable mass is rare", "8"),
        U(2, "Hematuria (gross or microscopic) is the most common sign", "8"),
        U(3, "RCC is the 'great mimicker' with paraneoplastic syndromes: erythrocytosis, hypercalcemia, Cushing, hypertension, high ESR", "9"),
        U(4, "Stauffer syndrome: liver dysfunction without liver metastases", "9")
      ], R),
      O(5, "Summarize evaluation of RCC.", [
        U(1, "Ultrasound may come first; if not clearly benign, get CT", "10"),
        U(2, "CT with and without contrast is the gold standard and stages well; MRI if CT is inconclusive", "10"),
        U(3, "Tissue diagnosis usually comes from the nephrectomy specimen rather than a pre-op needle biopsy", "11")
      ], R),
      O(6, "Identify the most common histological subtype.", [
        U(1, "Clear cell RCC is the most common subtype, then papillary", "11")
      ], R),
      O(7, "Detail management of RCC that is localized to the kidney.", [
        U(1, "Localized RCC: surgery; radical nephrectomy most often", "12"),
        U(2, "Partial nephrectomy for small or bilateral tumors", "12"),
        U(3, "Adjuvant pembrolizumab (Keytruda) for a year when recurrence risk is high", "12")
      ], R),
      O(8, "Recall how confirmation of RCC is obtained in metastatic disease.", [
        U(1, "Metastatic RCC: confirm with a biopsy of a metastatic site; then clinical trials and targeted/immunotherapy combinations (e.g. pembrolizumab + axitinib)", "12")
      ], R),
      O(9, "Recall the age most affected by Nephroblastoma (Wilm's tumor). Identify the genetic correlation. Describe histology. Describe the clinical presentation. Identify initial workup and next steps.", [
        U(1, "Wilms tumor: most common childhood renal tumor, usually age 2-5", "14"),
        U(2, "Genetics: WAGR syndrome / 11p deletion; most occur in healthy children", "14"),
        U(3, "Histology: favorable vs anaplastic (anaplasia = poor prognosis); most are curable", "14"),
        U(4, "Presentation: asymptomatic abdominal mass found by family or at a well-child check; sometimes pain, hematuria, fever, HTN", "14"),
        U(5, "Workup: ultrasound first, then abdominal CT, chest x-ray for lung mets, tissue diagnosis; treat with surgery, chemo, ± radiation in trials", "15")
      ], R),
      O(10, "Recognize the most common GU malignancy.", [
        U(1, "Bladder cancer is the most common malignancy of the GU tract", "18")
      ], B),
      O(11, "Describe the most common histology in the US.", [
        U(1, "Urothelial (transitional cell) carcinoma is the most common bladder cancer in the US and Europe; non-urothelial types more common elsewhere", "18-19")
      ], B),
      O(12, "Recognize epidemiology (age and race).", [
        U(1, "Bladder cancer: age 50-70, 3:1 male; women do worse from delayed diagnosis", "18"),
        U(2, "White patients have the highest incidence; Black patients present more advanced", "18")
      ], B),
      O(13, "Identify associated risk factors.", [
        U(1, "Tobacco is the main risk factor", "20"),
        U(2, "Occupational chemicals (dye, textile, rubber, printing), chronic bladder infection, analgesic abuse, cyclophosphamide, schistosomiasis", "20")
      ], B),
      O(14, "Identify clinical features.", [
        U(1, "Painless hematuria (gross or microscopic) and intermittent irritative voiding symptoms; exam usually normal", "21"),
        U(2, "Differential: UTI, cystitis, prostatitis, stones, BPH, renal cancer", "21")
      ], B),
      O(15, "Describe evaluation, including Transurethral Resection Of Bladder Tumor. Recognize the role of CT urography.", [
        U(1, "Urinalysis (RBCs, rule out UTI) and urine cytology (poor sensitivity, good specificity)", "22"),
        U(2, "Cystoscopy is the gold standard", "22"),
        U(3, "TURBT removes visible tumor for diagnosis (type, grade, margins) and treatment", "23-24"),
        U(4, "CT urography (or CT with and without contrast) evaluates the upper tract and rules out a second primary; IVP no longer used", "25")
      ], B),
      O(16, "Recognize treatment for Non-Muscle Invasive Bladder Cancer", [
        U(1, "NMIBC vs MIBC defined by invasion of the muscle layer", "26"),
        U(2, "NMIBC: a single post-op intravesical chemo instillation for all, risk stratification for more intravesical therapy or cystectomy, ongoing surveillance", "27")
      ], B),
      O(17, "Describe additional workup for Muscle-Invasive Bladder Cancer, and recognize treatment.", [
        U(1, "MIBC can spread to nodes and distant sites: chest imaging for lung mets, then bone scan or PET as needed", "28"),
        U(2, "MIBC treatment: neoadjuvant chemotherapy then radical cystectomy; metastatic disease gets chemo and immunotherapy", "29")
      ], B),
      O(18, "Describe most common cell type and epidemiology (age/race).", [
        U(1, "Penile cancer is mostly squamous cell carcinoma", "33"),
        U(2, "Rare in the US, more common in resource-limited countries; similar in Black and white patients, higher in Hispanic; usually over 60", "33")
      ], P),
      O(19, "Describe associated risk factors. Recognize clinical features.", [
        U(1, "Risk factors: HPV/genital warts, phimosis, tobacco, obesity, possibly HIV", "34"),
        U(2, "Painless lump or non-healing ulcer, usually on the glans; sometimes inguinal nodes; usually found early", "35")
      ], P),
      O(20, "Recognize when a biopsy is warranted and how to evaluate lymph nodes.", [
        U(1, "If signs of infection, treat infection first; biopsy if none, or if the lesion persists after 6 weeks", "36"),
        U(2, "Biopsy can be incisional (punch, shave) or excisional", "36"),
        U(3, "Nodes: palpable inguinal nodes → FNA; no palpable nodes → CT", "37")
      ], P),
      O(21, "Compare management for localized small tumors with low recurrence risk, larger tumors with higher recurrence risk, and invasive disease.", [
        U(1, "Small, low-risk tumors: organ-preserving (excision, laser, local radiation, partial penectomy)", "38"),
        U(2, "Larger, higher-risk tumors: total penectomy", "38"),
        U(3, "Invasive disease with positive inguinal nodes: add chemo and/or radiation", "38")
      ], P),
      O(22, "Recognize epidemiology (age and race).", [
        U(1, "Most common solid malignancy in men 15-40; rare and highly treatable", "42"),
        U(2, "Most common in white men; rising in Black and Hispanic men", "42")
      ], T),
      O(23, "Describe Germ Cell Tumor (GCT) subtypes.", [
        U(1, "Almost all testicular cancers are germ cell tumors", "43"),
        U(2, "Seminoma: pure primitive germ cells, slower and less aggressive", "43-44"),
        U(3, "Nonseminoma: mixed types (yolk sac, choriocarcinoma, embryonal, teratoma), aggressive", "43-44")
      ], T),
      O(24, "Describe risk factors.", [
        U(1, "Cryptorchidism, hypospadias, prior or family testicular cancer", "45"),
        U(2, "Klinefelter, Down and Peutz-Jeghers syndromes; suggested: heavy marijuana, in-utero estrogen, HIV", "45")
      ], T),
      O(25, "Recognize clinical features and differential diagnoses.", [
        U(1, "Painless testicular nodule or swelling is most common; dull ache or heaviness; acute pain uncommon", "46"),
        U(2, "Gynecomastia (uncommon) and supraclavicular nodes (metastasis)", "46"),
        U(3, "A solid firm testicular mass is cancer until proven otherwise", "46"),
        U(4, "Differential: epididymal cyst, hydrocele, varicocele, orchitis, epididymitis, hernia, spermatocele, torsion, referred renal colic, sebaceous cyst, lipoma", "47")
      ], T),
      O(26, "Choose appropriate evaluation of a patient when testicular cancer is in the differential.", [
        U(1, "Scrotal ultrasound is first-line and the gold standard", "48"),
        U(2, "Then tumor markers and CT for spread; no testicular biopsy", "52-53")
      ], T),
      O(27, "Correlate ultrasound findings with benign testicular cysts, seminomas, and Nonseminomas.", [
        U(1, "Benign cyst: well-defined, anechoic, avascular", "48-49"),
        U(2, "Seminoma: well-defined hypoechoic solid mass, no cystic areas, increased vascularity", "48, 50"),
        U(3, "Nonseminoma: irregular heterogeneous mass with calcifications, cystic parts, increased vascularity", "48, 51")
      ], T),
      O(28, "Correlate tumor markers with subtype of GCT. Recall that normal tumor markers to not rule out malignancy.", [
        U(1, "AFP up in nonseminoma (never pure seminoma)", "52"),
        U(2, "Beta-hCG up in either type, most with choriocarcinoma; PLAP up in seminoma; LDH up in either, least specific", "52"),
        U(3, "Markers help most with monitoring after treatment; normal markers do not rule out cancer", "52")
      ], T),
      O(29, "Recall imaging used to evaluate for spread.", [
        U(1, "Contrast CT of abdomen and pelvis plus chest x-ray or CT", "53")
      ], T),
      O(30, "Describe how definitive diagnosis and treatment is performed. Recall importance of sperm cryopreservation prior to surgery if desired by patient.", [
        U(1, "Skip testicular biopsy (risk of spread)", "53"),
        U(2, "Radical inguinal orchiectomy is both definitive diagnosis and primary treatment", "53"),
        U(3, "Offer sperm cryopreservation and fertility referral before surgery", "53")
      ], T),
      O(31, "Recall treatment for advanced disease.", [
        U(1, "Staging from pathology, imaging and markers; advanced disease adds cisplatin-based combination chemotherapy", "54")
      ], T),
      O(32, "Provide patient education on performing a self-testicular examination, and describe its importance.", [
        U(1, "Teach adolescents and young men testicular self-exam: easy, free, finds cancer early when it is most curable", "56")
      ], T),
      O(33, "Recognize the most common male malignancy cancer. Describe the cancer properties.", [
        U(1, "Prostate cancer is the most common male cancer diagnosis", "59"),
        U(2, "Usually slow-growing adenocarcinoma; most men die of other causes", "59")
      ], X),
      O(34, "Recognize epidemiology (age and race).", [
        U(1, "Usually diagnosed after 65, rare before 40; highest incidence in African American men", "59")
      ], X),
      O(35, "Recall risk factors.", [
        U(1, "First-degree relative, African American, BRCA mutation or Lynch syndrome", "59")
      ], X),
      O(36, "Describe clinical features, including digital rectal examination findings.", [
        U(1, "Usually no findings (found by screening); sometimes LUTS, hematuria, hematospermia", "60"),
        U(2, "Bone is the most common metastatic site (bone pain)", "60"),
        U(3, "DRE: asymmetric enlargement or a nodule, but often normal", "60")
      ], X),
      O(37, "Summarize risks/benefits of prostate cancer screening.", [
        U(1, "Benefits: less metastatic disease and mortality; a simple blood test", "61"),
        U(2, "Risks: false positives, biopsies, anxiety, overdiagnosis and overtreatment", "61")
      ], X),
      O(38, "Describe PSA screening (timeframe for patients with average risk and those with increased risk).", [
        U(1, "PSA every 1-2 years: average risk from 50, risk factors from 40-45", "62"),
        U(2, "Stop around 70-75 or when life expectancy is under 10 years", "62")
      ], X),
      O(39, "Interpret PSA results and choose the most appropriate next step based on the findings, including those who are taking finasteride or dutasteride medications.", [
        U(1, "PSA <4 normal; 4-10 repeat in 8 weeks and refer if still >4; >10 refer to urology", "63"),
        U(2, "A rise of ≥0.75 ng/mL refers to urology", "63"),
        U(3, "Finasteride/dutasteride lower PSA, so adjust the result upward (the slide says add 2); refer at a rise ≥0.5", "63"),
        U(4, "Urologist decides on biopsy; diagnosis by TRUS- or MRI-guided biopsy", "64")
      ], X),
      O(40, "Briefly describe Gleason score (less aggressive vs. more aggressive). Choose the most appropriate management.", [
        U(1, "Gleason ≤6 low, 7 intermediate (3+4 favorable, 4+3 unfavorable), 8-10 high", "64-66"),
        U(2, "Localized low-intermediate (≤7): shared decision for active surveillance or prostatectomy/radiation", "67"),
        U(3, "Localized high risk (8-10): prostatectomy with node dissection or radiation with neoadjuvant ADT", "67"),
        U(4, "Advanced/metastatic: systemic therapy (ADT, chemo, immunotherapy, palliative care)", "67")
      ], X),
      O(41, "Describe Androgen Deprivation Therapy and its role in treating prostate cancer.", [
        U(1, "Androgens feed prostate cancer, so lowering testosterone slows or shrinks it", "69"),
        U(2, "ADT by orchiectomy or medication; with radiation for high-risk disease and the primary treatment for metastatic disease", "69")
      ], X),
      O(42, "Describe surveillance for patients following definitive treatment of their prostate cancer.", [
        U(1, "PSA every 6-12 months after definitive treatment", "70"),
        U(2, "After prostatectomy PSA should be undetectable (<0.1); a detectable PSA means persistent or recurrent cancer", "70"),
        U(3, "After radiation residual tissue makes PSA harder to read; a rise >2 above the nadir means relapse", "70")
      ], X)
    ]
  });
})();
