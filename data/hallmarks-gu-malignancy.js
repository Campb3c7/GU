/* Hallmarks: GU Malignancy (Wireman). Source: source-material/text/gu-malignancy.md. No survival statistics.
   Only APPEND hallmarks; never rename an id. */
(function () {
  "use strict";
  var C = window.Hallmarks.C;
  window.Hallmarks.lecture("gu-malignancy", "GU Malignancy", [

    C("hm-rcc", "Renal cell carcinoma", "The most common kidney cancer, usually clear cell.",
      "Smoker, 50-70 + incidental renal mass or hematuria + paraneoplastic labs = RCC.", [
        ["who", "Adults 50-70, men 2:1; smoking, obesity, HTN, long-term dialysis", "These are the deck's risk factors."],
        ["sx", "Usually incidental on imaging; triad of hematuria, flank pain, mass is rare", "Most are found on a scan done for something else."],
        ["dx", "CT with and without contrast", "It is the gold standard for diagnosis and staging."],
        ["tx", "Radical or partial nephrectomy", "Tissue usually comes from the nephrectomy, not a needle biopsy."],
        ["buzz", "\"Great mimicker\": paraneoplastic syndromes", "Stauffer syndrome, erythrocytosis, hypercalcemia, Cushing, HTN."]
      ], { g: "kid" }),

    C("hm-stauffer", "Stauffer syndrome", "A paraneoplastic liver problem from RCC.",
      "RCC + abnormal liver tests with no liver mets = Stauffer.", [
        ["labs", "Liver dysfunction without liver metastases", "The tumor's products affect the liver remotely."],
        ["cause", "Renal cell carcinoma", "It is one of RCC's paraneoplastic syndromes."],
        ["buzz", "Part of why RCC is the great mimicker", "Paraneoplastic signs can appear before the kidney mass is found."]
      ], { g: "kid", x: ["hm-rcc"] }),

    C("hm-vhl", "Von Hippel-Lindau", "Hereditary syndrome with multiple tumors including clear cell RCC.",
      "Young patient with multiple or bilateral RCCs = think VHL.", [
        ["cause", "Hereditary (a few percent of RCC)", "VHL is the classic hereditary RCC syndrome."],
        ["test", "Clear cell histology", "The clear cell subtype is tied to VHL."],
        ["danger", "RCC drives the shortened life expectancy", "Multiple kidney tumors recur over life."]
      ], { g: "kid", x: ["hm-rcc"] }),

    C("hm-wilms", "Wilms tumor", "The most common kidney tumor of childhood.",
      "Healthy 2-5-year-old + painless abdominal mass found by a parent = Wilms: ultrasound.", [
        ["who", "Children 2-5 years old", "Most are otherwise healthy."],
        ["sx", "Asymptomatic abdominal mass", "Often found by a family member or at a well-child check."],
        ["dx", "Ultrasound first, then CT, chest x-ray and tissue", "Ultrasound tells it from other masses; the CXR looks for lung mets."],
        ["cause", "WAGR / 11p deletion in some", "About 10% have associated malformations."],
        ["danger", "Anaplastic histology", "It carries the poor prognosis."]
      ], { g: "kid" }),

    C("hm-bladder-ca", "Bladder (urothelial) cancer", "The most common GU-tract malignancy.",
      "Older male smoker + painless hematuria + normal exam = bladder cancer: cystoscopy.", [
        ["sx", "Painless, intermittent hematuria", "The tumor bleeds without causing pain."],
        ["cause", "Tobacco (#1), chemical, dye, rubber or printing work, cyclophosphamide", "Carcinogens concentrate in the urine."],
        ["dx", "Cystoscopy", "It is the gold standard."],
        ["tx", "TURBT, which is diagnostic and therapeutic", "It removes the tumor and gives grade and depth."],
        ["cause", "Schistosomiasis", "A cause in Africa and the Middle East."]
      ], { g: "blad" }),

    C("hm-nmibc", "Non-muscle-invasive bladder cancer", "Tis, Ta or T1 bladder cancer.",
      "Hasn't reached muscle = intravesical therapy and lifelong cystoscopy.", [
        ["test", "Stage Tis, Ta or T1", "The tumor hasn't invaded the detrusor muscle."],
        ["tx", "Post-op intravesical chemotherapy, then risk-based intravesical therapy", "Drugs placed in the bladder treat the lining directly."],
        ["timing", "Lifelong surveillance", "It recurs often."]
      ], { g: "blad", x: ["hm-bladder-ca"] }),

    C("hm-mibc", "Muscle-invasive bladder cancer", "T2 or deeper bladder cancer.",
      "Into the muscle = neoadjuvant chemo then radical cystectomy.", [
        ["test", "Stage T2 or higher", "The tumor has invaded the muscle layer."],
        ["tx", "Neoadjuvant chemotherapy then radical cystectomy", "This is the gold standard."],
        ["dx", "Chest imaging ± bone scan for spread", "Muscle invasion raises the risk of nodes and metastases."]
      ], { g: "blad", x: ["hm-bladder-ca"] }),

    C("hm-penile-ca", "Penile cancer", "Squamous cell carcinoma of the penis.",
      "Older uncircumcised man with HPV/phimosis + painless glans ulcer not healing = biopsy.", [
        ["cause", "HPV, phimosis and tobacco", "These are the main risk factors."],
        ["sx", "Painless lump or non-healing ulcer on the glans", "Because it is visible, most are found early."],
        ["dx", "Biopsy if no infection signs, or if not healed after 6 weeks of treatment", "Infection is treated first when it looks infected."],
        ["test", "Palpable inguinal nodes get FNA; non-palpable get CT", "Nodes decide stage and extra therapy."]
      ], { g: "pen" }),

    C("hm-seminoma", "Seminoma", "Pure germ cell testicular tumor; less aggressive.",
      "Young man + uniform hypoechoic testicular mass + high PLAP, normal AFP = seminoma.", [
        ["img", "Well-defined, uniform hypoechoic solid mass with increased flow", "Uniform sheets of cells look homogeneous."],
        ["labs", "PLAP up, β-hCG may be up, AFP NORMAL", "An elevated AFP rules out pure seminoma."],
        ["buzz", "Slower growing, less aggressive", "It is made of primitive germ cells."]
      ], { g: "test", x: ["hm-nonseminoma", "hm-testis-ca"] }),

    C("hm-nonseminoma", "Nonseminoma", "Mixed germ cell tumor: yolk sac, choriocarcinoma, embryonal, teratoma.",
      "Irregular, heterogeneous testicular mass with microcalcifications + high AFP = nonseminoma.", [
        ["img", "Irregular, heterogeneous mass with cystic areas and microcalcifications", "Mixed tissue types look uneven."],
        ["labs", "AFP elevated (β-hCG high with choriocarcinoma)", "Yolk sac elements make AFP."],
        ["buzz", "Aggressive: grows and invades fast", "It is a mix of cell types."]
      ], { g: "test", x: ["hm-seminoma", "hm-testis-ca"] }),

    C("hm-testis-ca", "Testicular cancer", "The most common solid cancer in men 15-40.",
      "Young man + painless firm testicular lump = cancer: scrotal US, inguinal orchiectomy, never scrotal biopsy.", [
        ["who", "Men 15-40; cryptorchidism is the key risk factor", "Undescended testes carry higher risk."],
        ["sx", "Painless nodule or swelling of one testis", "Most are painless; acute pain is uncommon."],
        ["dx", "Scrotal ultrasound", "It is the gold standard."],
        ["tx", "Radical inguinal orchiectomy (offer sperm banking)", "It diagnoses and treats."],
        ["avoid", "Biopsy through the scrotum", "It can spread tumor cells."]
      ], { g: "test", x: ["hm-seminoma", "hm-nonseminoma"] }),

    C("hm-hydrocele", "Hydrocele", "Fluid around the testis that mimics a mass.",
      "Scrotal swelling that lights up with a penlight = hydrocele.", [
        ["exam", "Transilluminates", "Light passes through clear fluid."],
        ["img", "Anechoic fluid on ultrasound", "Fluid is black on ultrasound."],
        ["buzz", "A look-alike for testicular cancer", "It is on the deck's differential for a scrotal mass."]
      ], { g: "test" }),

    C("hm-prostate-ca", "Prostate adenocarcinoma", "The most common cancer in men; usually slow.",
      "Older or Black man + abnormal PSA, often a normal DRE = prostate cancer: urology for biopsy.", [
        ["who", "Over 65, Black men, first-degree relative, BRCA or Lynch", "These raise risk."],
        ["sx", "Usually silent, found on screening", "Symptoms usually mean advanced disease."],
        ["danger", "Bone metastases", "Bone is the most common site of spread."],
        ["dx", "TRUS- or MRI-guided biopsy, graded by Gleason score", "Higher Gleason means more aggressive."],
        ["tx", "Androgen deprivation therapy for advanced disease", "Androgens feed the cancer."]
      ], { g: "pros" }),

    C("hm-psa-rules", "Abnormal PSA", "The screening result that triggers repeat or referral.",
      "PSA 4-10: repeat in 8 weeks; > 10 or rising: urology; on finasteride add 2.", [
        ["cutoff", "PSA over 10, or 4-10 still high on repeat, goes to urology", "These are the deck's referral rules."],
        ["test", "On finasteride or dutasteride, add 2 to the result", "5-ARIs lower PSA, hiding cancer."],
        ["timing", "Start at 50 (40-45 with risk factors), every 1-2 years", "Stop around 70-75 or with under 10 years of life expectancy."]
      ], { g: "pros", x: ["hm-prostate-ca"] }),

    C("hm-post-tx-psa", "PSA after prostate cancer treatment", "Following PSA for recurrence.",
      "Detectable PSA after prostatectomy = recurrence; after radiation, > 2 above nadir.", [
        ["test", "Any detectable PSA after prostatectomy", "With the gland gone, PSA should be undetectable."],
        ["test", "Rise more than 2 above the nadir after radiation", "Benign tissue remains, so some PSA is expected."],
        ["timing", "PSA every 6-12 months", "This is the deck's surveillance interval."]
      ], { g: "pros", x: ["hm-prostate-ca", "hm-psa-rules"] })
  ], {});
}());
