/* Exam review · GU Malignancy (Wireman) · LOs 22-42: testicular and prostate, plus sections and patients. No doses. */
(function () {
  "use strict";
  var Q = Review.Q, S = Review.S, P = Review.P, G = "gu-malignancy";

  Review.lo(G, 22, [
    Q("Testicular cancer is the most common solid malignancy in?", "Men aged 15-40", ["Men over 70", "Boys under 5", "Women aged 40-60"], "It's a young man's cancer, which is why self-exams are taught to adolescents. Older men with a testicular mass are more likely to have lymphoma (standard teaching)."),
    Q("How treatable is testicular cancer?", "Highly treatable, even when advanced", ["Rarely curable at any stage", "Only curable if found at birth", "Not treatable with chemo"], "Germ cell tumors respond extremely well to surgery and cisplatin chemo. Even metastatic disease is often cured."),
    Q("Testicular cancer is most common in?", "White men", ["Black men", "Asian men", "Native American men"], "White men have the highest incidence, though rates are rising in Black and Hispanic men. Prostate cancer is the one highest in Black men."),
    Q("Testicular cancer trend in Black and Hispanic men?", "Rising", ["Falling to zero", "Unchanged and very high", "Never reported"], "Incidence remains highest in white men, but the lecture notes rising rates in Black and Hispanic men.")
  ]);

  Review.lo(G, 23, [
    Q("Almost all testicular cancers are?", "Germ cell tumors", ["Leydig cell tumors", "Sertoli cell tumors", "Lymphomas"], "Germ cell tumors arise from sperm-forming cells and make up nearly all testicular cancers. Stromal tumors and lymphoma are rare."),
    Q("Two germ cell tumor groups?", "Seminoma and nonseminoma", ["Clear cell and papillary", "Urothelial and squamous", "Favorable and anaplastic"], "This split drives markers, imaging and treatment. The other pairs belong to RCC, bladder and Wilms."),
    Q("Seminoma is?", "Pure primitive germ cells; slower and less aggressive", ["Mixed tissue types; fast and aggressive", "A benign fluid-filled cyst", "A tumor of Leydig cells"], "Seminomas are made of one primitive cell type and grow more slowly. Nonseminomas are mixed and aggressive."),
    Q("Nonseminoma is?", "Mixed types (yolk sac, chorio, embryonal, teratoma); aggressive", ["Pure primitive germ cells; slow-growing", "A benign epididymal cyst", "A Leydig cell tumor"], "Nonseminomas combine several germ cell elements and behave aggressively. Yolk sac elements explain the AFP."),
    Q("Which subtype includes choriocarcinoma?", "Nonseminoma", ["Seminoma", "Leydig cell tumor", "Lymphoma"], "Choriocarcinoma is one of the nonseminoma elements and makes very high beta-hCG.")
  ]);

  Review.lo(G, 24, [
    Q("Strongest classic risk factor for testicular cancer?", "Cryptorchidism (undescended testis)", ["Vasectomy", "Prior mumps vaccine", "Circumcision"], "An undescended testis carries higher cancer risk even after it's brought down. Vasectomy doesn't raise risk."),
    Q("Testicular cancer risk factors?", "Cryptorchidism, hypospadias, prior or family testicular cancer", ["Smoking, obesity and hypertension", "HPV, phimosis and tobacco", "Dye, rubber and printing chemicals"], "These are the lecture's main risks. The other lists belong to RCC, penile and bladder cancer."),
    Q("Syndromes linked to testicular cancer?", "Klinefelter, Down, Peutz-Jeghers", ["Von Hippel-Lindau and WAGR", "Lynch and BRCA", "Kallmann and Turner"], "These syndromes raise germ cell tumor risk in the lecture. VHL and WAGR are kidney syndromes; Lynch and BRCA are prostate."),
    Q("Suggested (less certain) testicular cancer risks?", "Heavy marijuana use, in-utero estrogen, HIV", ["Coffee, tea and chocolate", "Exercise and cycling", "Vasectomy and hernia repair"], "These are associations the lecture lists as suggested rather than proven."),
    Q("Man had cancer in the left testis. Risk to the right?", "Higher than average", ["Zero", "Lower than average", "Unrelated"], "A prior testicular cancer raises the risk of a new tumor in the other testis. Teach self-exam of the remaining testis.")
  ]);

  Review.lo(G, 25, [
    Q("Most common testicular cancer presentation?", "Painless testicular nodule or swelling", ["Sudden severe testicular pain", "Fever and urethral discharge", "Hematuria and flank pain"], "Most present as a painless lump. Sudden severe pain suggests torsion."),
    Q("Pain pattern with testicular cancer?", "Dull ache or heaviness; acute pain uncommon", ["Always sudden severe pain", "Colicky flank pain", "Burning with urination"], "Men often feel heaviness rather than pain. Acute pain can happen with bleeding into the tumor but is unusual."),
    Q("Why can testicular cancer cause gynecomastia?", "Tumor beta-hCG stimulates estrogen production", ["Tumor makes prolactin that grows breast tissue", "High PSA acts directly on breast tissue", "Low calcium from bone metastases"], "hCG acts like LH, boosting aromatase and estrogen relative to testosterone. It's uncommon but classic."),
    Q("Supraclavicular node with a testicular mass means?", "Metastatic spread", ["A benign reactive node", "A hernia", "Epididymitis"], "Testicular cancer drains to retroperitoneal nodes and can travel up the thoracic duct to the left supraclavicular area."),
    Q("A solid, firm testicular mass is?", "Cancer until proven otherwise", ["Always a benign cyst", "Usually epididymitis", "Usually a hydrocele"], "Any solid intratesticular mass needs urgent ultrasound. Cysts and hydroceles are fluid-filled."),
    Q("Differential for a scrotal mass?", "Epididymal cyst, hydrocele, varicocele, hernia, spermatocele", ["Appendicitis, cholecystitis, pancreatitis", "BPH, prostatitis, cystitis", "Kidney stone, RCC, Wilms"], "These are the common benign look-alikes; torsion, orchitis, epididymitis and referred colic are also on the list. Ultrasound sorts them."),
    Q("Scrotal mass that transilluminates and surrounds the testis?", "Hydrocele", ["Seminoma", "Nonseminoma", "Varicocele"], "Fluid lets light through. A solid tumor doesn't transilluminate (standard teaching).")
  ]);

  Review.lo(G, 26, [
    Q("First-line test for a testicular mass?", "Scrotal ultrasound", ["CT abdomen", "Testicular biopsy", "MRI pelvis"], "Ultrasound is the gold standard: it tells cyst from solid and intratesticular from extratesticular. Biopsy is avoided."),
    Q("After an ultrasound shows a solid mass?", "Tumor markers and CT for spread", ["Testicular needle biopsy", "Repeat ultrasound in 1 year", "Antibiotics and recheck"], "Markers and staging CT come next, then orchiectomy. A biopsy through the scrotum risks spreading tumor."),
    Q("Why is testicular biopsy avoided?", "It risks spreading tumor", ["It's too painful to tolerate", "It's never diagnostic", "Ultrasound replaces surgery"], "Cutting through the scrotum can seed tumor into a new lymphatic route. Diagnosis comes from inguinal orchiectomy.")
  ]);

  Review.lo(G, 27, [
    Q("Ultrasound of a benign testicular cyst?", "Well-defined, anechoic, avascular", ["Hypoechoic solid mass with high flow", "Heterogeneous mass with calcifications", "Irregular mass with cystic parts and flow"], "Simple fluid is black (anechoic) with no blood flow. Tumors are solid and vascular."),
    Q("Ultrasound of a seminoma?", "Well-defined hypoechoic solid mass, more blood flow", ["Anechoic, avascular, well-defined", "Heterogeneous, calcified, cystic parts", "Normal testis with a hydrocele"], "Seminomas are uniform solid tumors, so they look homogeneous and dark with increased flow and no cystic areas."),
    Q("Ultrasound of a nonseminoma?", "Irregular heterogeneous mass with calcifications and cystic parts", ["Well-defined anechoic avascular lesion", "Uniform hypoechoic mass without cysts", "Normal testicular echotexture"], "The mixed tissue types make a messy-looking mass with calcium and cystic spaces. Seminomas are uniform."),
    Q("Anechoic, avascular, well-defined testicular lesion. Diagnosis?", "Benign cyst", ["Seminoma", "Nonseminoma", "Choriocarcinoma"], "No echoes and no flow means fluid. Both tumor types have increased vascularity."),
    Q("Uniform hypoechoic solid mass with increased flow, no cysts. Diagnosis?", "Seminoma", ["Benign cyst", "Nonseminoma", "Hydrocele"], "Homogeneous solid tissue fits pure germ cells. Calcifications and cysts would point to nonseminoma.")
  ]);

  Review.lo(G, 28, [
    Q("AFP is elevated in?", "Nonseminoma (never pure seminoma)", ["Pure seminoma only", "Benign epididymal cysts", "Hydroceles and varicoceles"], "AFP comes from yolk sac elements, which pure seminomas don't have. An elevated AFP means a nonseminomatous component."),
    Q("Patient with 'seminoma' on pathology has a high AFP. Meaning?", "There is a nonseminoma component", ["Normal for seminoma", "Lab error only", "Liver cancer, not testicular"], "Pure seminomas never make AFP, so the tumor must contain nonseminoma elements and is treated as such."),
    Q("Beta-hCG is elevated in?", "Either type; highest with choriocarcinoma", ["Only pure seminoma", "Only benign cysts", "Neither germ cell type"], "Some seminomas and many nonseminomas make hCG; choriocarcinoma makes the most."),
    Q("PLAP is elevated in?", "Seminoma", ["Nonseminoma only", "Wilms tumor", "RCC"], "Placental alkaline phosphatase is a seminoma marker in the lecture."),
    Q("Least specific testicular tumor marker?", "LDH", ["AFP", "Beta-hCG", "PLAP"], "LDH rises with many tissue injuries and tumor bulk in either type. It helps with tumor burden more than diagnosis."),
    Q("Tumor markers are most useful for?", "Monitoring after treatment", ["Ruling out cancer when normal", "Replacing ultrasound", "Screening all young men"], "Falling markers show response and rising ones show relapse. They are not good enough to diagnose or exclude."),
    Q("Solid testicular mass, normal AFP, hCG and LDH. Next?", "Still treat as cancer: orchiectomy", ["Reassure; normal markers rule it out", "Repeat markers in a year", "Biopsy through the scrotum"], "Normal markers do NOT rule out cancer; many tumors make none. The solid mass drives the plan.")
  ]);

  Review.lo(G, 29, [
    Q("Imaging for testicular cancer spread?", "Contrast CT abdomen/pelvis + chest x-ray or CT", ["Bone scan as the only staging test", "Brain MRI as the only staging test", "Renal ultrasound as the only staging test"], "Testicular cancer spreads first to retroperitoneal nodes, then lungs. Abdominal/pelvic CT and chest imaging cover both."),
    Q("Why image the retroperitoneum in testicular cancer?", "Testicular lymphatics drain to para-aortic nodes", ["It drains to inguinal nodes", "It spreads to the bladder", "It never spreads"], "The testis develops near the kidneys and keeps that lymphatic route. Inguinal nodes drain the scrotal skin instead (standard teaching).")
  ]);

  Review.lo(G, 30, [
    Q("Definitive diagnosis and treatment of testicular cancer?", "Radical inguinal orchiectomy", ["Transscrotal needle biopsy", "Partial scrotal excision", "Chemo before any surgery"], "Removing the testis through the groin gives the diagnosis and is the primary treatment. A scrotal approach risks spread."),
    Q("Why is orchiectomy inguinal, not scrotal?", "To avoid seeding a new lymphatic drainage route", ["It is quicker and needs no anesthesia", "It spares the testis for later fertility", "It leaves a smaller, hidden scar"], "The scrotal skin drains to inguinal nodes, a route the testis doesn't use; violating it can spread tumor (standard teaching)."),
    Q("What should be offered before orchiectomy if desired?", "Sperm cryopreservation and fertility referral", ["Testosterone injections", "Vasectomy", "Nothing; fertility is unaffected"], "Surgery, chemo and radiation can impair fertility, and these are young men. Banking sperm first protects future options."),
    Q("Testicular biopsy before orchiectomy?", "Skip it", ["Always do it", "Do it scrotally", "Do it twice"], "Biopsy risks spreading tumor and adds nothing; orchiectomy gives the diagnosis.")
  ]);

  Review.lo(G, 31, [
    Q("How is testicular cancer staged?", "Pathology, imaging and tumor markers", ["Symptoms and exam alone", "PSA level and DRE", "Urine cytology and cystoscopy"], "Staging combines the orchiectomy specimen, CT/chest imaging and post-op marker levels."),
    Q("Advanced testicular cancer treatment adds?", "Cisplatin-based combination chemotherapy", ["Androgen deprivation therapy", "Intravesical BCG", "Pembrolizumab + axitinib"], "Germ cell tumors are very sensitive to cisplatin combinations, which cure many advanced cases. ADT is for prostate cancer.")
  ]);

  Review.lo(G, 32, [
    Q("Who should be taught testicular self-exam?", "Adolescents and young men", ["Only men over 65", "Only women", "Only infants"], "Testicular cancer peaks at 15-40, so the habit should start in adolescence."),
    Q("Why teach testicular self-exam?", "Easy and free; finds cancer early when most curable", ["It replaces the need for an ultrasound", "It prevents testicular cancer from forming", "It's required yearly by law for teens"], "Self-exam doesn't prevent cancer but helps men notice a lump early."),
    Q("Patient finds a new firm lump on self-exam. Advice?", "Get it checked promptly; ultrasound", ["Wait 6 months to see", "Ignore if painless", "Apply heat"], "A painless firm lump is the classic cancer presentation; prompt ultrasound is the next step.")
  ]);

  Review.lo(G, 33, [
    Q("Most common cancer diagnosis in men?", "Prostate cancer", ["Bladder cancer", "Testicular cancer", "Renal cell carcinoma"], "Prostate cancer is the most common male cancer diagnosis. Bladder cancer is the most common GU-tract malignancy."),
    Q("Prostate cancer histology and behavior?", "Usually slow-growing adenocarcinoma", ["Fast-growing squamous carcinoma", "Germ cell tumor", "Transitional cell carcinoma"], "Most are glandular cancers that grow slowly. Many men die of something else."),
    Q("Why do most men with prostate cancer die of other causes?", "It is usually slow-growing", ["It's always cured instantly", "It never spreads", "Men don't get it"], "Slow growth and older age at diagnosis mean competing illnesses usually win. That's why overtreatment is a concern.")
  ]);

  Review.lo(G, 34, [
    Q("Usual age at prostate cancer diagnosis?", "After 65; rare before 40", ["Ages 15-40; peaks at 25", "Under 10; peaks at 2-5", "Ages 20-30; rare after 50"], "Risk climbs steeply with age. Young men with a GU mass more likely have testicular cancer."),
    Q("Highest prostate cancer incidence by race?", "African American men", ["White men", "Asian men", "Hispanic men"], "African American men have the highest incidence, which is why screening starts earlier for them.")
  ]);

  Review.lo(G, 35, [
    Q("Prostate cancer risk factors?", "First-degree relative, African American, BRCA or Lynch", ["Vasectomy, circumcision and cycling", "Smoking and obesity as the main risks", "HPV infection and phimosis"], "Family history, Black race and these hereditary syndromes raise risk. HPV and phimosis belong to penile cancer."),
    Q("Which hereditary mutations raise prostate cancer risk?", "BRCA and Lynch syndrome", ["VHL and WAGR", "Kallmann and Klinefelter", "Peutz-Jeghers and Down"], "BRCA and Lynch mutations raise prostate cancer risk. VHL and WAGR are kidney cancer syndromes.")
  ]);

  Review.lo(G, 36, [
    Q("Usual findings in prostate cancer?", "None; found by screening", ["Severe bone pain at diagnosis", "Fever and dysuria", "Painless testicular lump"], "Most are found by PSA before symptoms. LUTS, hematuria or hematospermia occur sometimes."),
    Q("Most common metastatic site of prostate cancer?", "Bone", ["Liver", "Brain", "Skin"], "Prostate cancer favors bone, causing pain. New back pain in an older man with prostate cancer is concerning."),
    Q("DRE finding concerning for prostate cancer?", "Asymmetric enlargement or a nodule", ["Smooth, symmetric, rubbery enlargement", "Boggy, tender prostate", "Normal prostate always rules it out"], "A hard nodule or asymmetry suggests cancer. Smooth rubbery enlargement is BPH and boggy tenderness is prostatitis."),
    Q("Normal DRE in prostate cancer?", "Common; a normal DRE doesn't rule it out", ["Impossible; cancer is always felt", "Means the cancer has been cured", "Means the PSA rise is benign"], "Many cancers are small or in areas the finger can't reach.")
  ]);

  Review.lo(G, 37, [
    Q("Benefits of prostate cancer screening?", "Less metastatic disease and mortality; simple blood test", ["Prevents prostate cancer from forming", "No false positives", "Avoids all biopsies"], "PSA screening finds cancer earlier, lowering metastatic disease and death."),
    Q("Risks of prostate cancer screening?", "False positives, biopsies, anxiety, overdiagnosis, overtreatment", ["Radiation exposure and contrast allergy", "Colon perforation", "Kidney failure"], "Many cancers found would never harm the man, so treating them causes side effects without benefit. False positives lead to biopsies."),
    Q("Why discuss screening as a shared decision?", "Benefits and harms are balanced", ["It has no benefit", "It has no harms", "It's required by law"], "The trade-offs depend on a man's values and risk.")
  ]);

  Review.lo(G, 38, [
    Q("PSA screening start for average risk?", "Age 50, every 1-2 years", ["Age 30, yearly", "Age 70 only", "Never"], "Average-risk men start at 50 in the lecture."),
    Q("PSA screening start for men with risk factors?", "Age 40-45", ["Age 60", "Age 75", "Age 20"], "African American men and those with family history or BRCA start earlier."),
    Q("When to stop PSA screening?", "Around 70-75 or life expectancy under 10 years", ["Never; continue screening for life", "At age 50, after one normal PSA", "At 60, regardless of health status"], "Slow cancers rarely kill men with less than 10 years to live."),
    Q("PSA screening interval?", "Every 1-2 years", ["Every month", "Every 10 years", "Once in a lifetime"], "The lecture gives 1-2 years.")
  ]);

  Review.lo(G, 39, [
    Q("PSA under 4 ng/mL means?", "Normal; continue routine screening", ["Refer to urology now", "Biopsy immediately", "Start ADT"], "Below 4 is the lecture's normal cutoff."),
    Q("PSA 4-10 ng/mL. Next?", "Repeat in 8 weeks; refer if still >4", ["Prostate biopsy at today's visit", "Start androgen deprivation therapy", "No action; recheck in 5 years"], "Infection, ejaculation or BPH can raise PSA temporarily, so repeat first."),
    Q("PSA over 10 ng/mL. Next?", "Refer to urology", ["Repeat in a year", "Reassure", "Start finasteride"], "Above 10 the chance of cancer is high enough to refer directly."),
    Q("PSA rise that warrants referral?", "≥0.75 ng/mL", ["≥0.01 ng/mL", "≥10 ng/mL", "Any decrease"], "A rapid rise suggests cancer even when PSA is under 4."),
    Q("Why adjust PSA in men on finasteride or dutasteride?", "5-ARIs lower PSA", ["They raise PSA", "They have no effect", "They make PSA undetectable forever"], "5-alpha reductase inhibitors shrink prostate tissue and lower PSA, which can hide cancer."),
    Q("How does the lecture adjust PSA on a 5-ARI?", "Add 2 to the result", ["Subtract 2", "Halve it", "Ignore it"], "The slide's rule is to add 2. Without adjustment a worrying PSA could look normal."),
    Q("PSA rise that warrants referral in a man on a 5-ARI?", "≥0.5 ng/mL", ["≥0.75 ng/mL", "≥2 ng/mL", "≥10 ng/mL"], "Because 5-ARIs suppress PSA, a smaller rise is significant."),
    Q("Who decides on prostate biopsy?", "The urologist", ["The patient alone", "Radiology", "The lab"], "Primary care refers; urology decides."),
    Q("How is prostate cancer diagnosed?", "TRUS- or MRI-guided biopsy", ["PSA alone", "DRE alone", "Urine cytology"], "Tissue is needed. PSA and DRE only raise suspicion."),
    Q("Man on finasteride has PSA 3.0. Adjusted value?", "5.0", ["1.0", "3.0", "6.0"], "Using the lecture's add-2 rule, 3.0 becomes 5.0, which is in the 4-10 range: repeat and refer if still elevated.")
  ]);

  Review.lo(G, 40, [
    Q("Gleason ≤6 means?", "Low risk (less aggressive)", ["High risk (aggressive)", "Metastatic disease", "Benign tissue"], "Low Gleason scores are well-differentiated. Higher scores mean more aggressive."),
    Q("Gleason 7 means?", "Intermediate risk", ["Low risk", "High risk", "Benign"], "Gleason 7 is intermediate, split by which pattern dominates."),
    Q("Gleason 3+4 vs 4+3?", "3+4 favorable; 4+3 unfavorable", ["3+4 unfavorable; 4+3 favorable", "Both identical", "Both high risk"], "The first number is the most common pattern. 4+3 has more aggressive tissue."),
    Q("Gleason 8-10 means?", "High risk", ["Low risk", "Intermediate", "Benign"], "Poorly differentiated, aggressive tumors."),
    Q("Localized Gleason ≤7. Management?", "Shared decision: active surveillance or prostatectomy/radiation", ["Androgen deprivation therapy for life", "Cisplatin-based chemotherapy right away", "Radical cystectomy with node dissection"], "Many low-intermediate cancers can be watched safely."),
    Q("Localized Gleason 8-10. Management?", "Prostatectomy with node dissection or radiation + neoadjuvant ADT", ["Active surveillance with PSA every 6 months", "PSA recheck in 5 years, no other action", "Intravesical BCG with TURP"], "High-risk cancers need definitive treatment."),
    Q("Advanced/metastatic prostate cancer. Management?", "Systemic therapy: ADT, chemo, immunotherapy, palliative care", ["Radical prostatectomy alone, no other therapy", "Active surveillance with PSA every 6 months", "Partial nephrectomy and node dissection"], "Spread needs systemic treatment."),
    Q("Older man, localized Gleason 6, life expectancy limited. Good option?", "Active surveillance", ["Radical prostatectomy with nodes", "ADT plus chemo", "Cystectomy"], "Low-risk cancer in a man likely to die of other causes rarely needs aggressive treatment.")
  ]);

  Review.lo(G, 41, [
    Q("Why does ADT work in prostate cancer?", "Androgens feed prostate cancer; lowering testosterone slows it", ["It kills tumor cells with targeted radiation", "It raises PSA so cancer is easier to track", "It blocks estrogen that feeds the tumor"], "Most prostate cancers depend on androgens."),
    Q("Two ways to give ADT?", "Orchiectomy or medication", ["Nephrectomy or cystectomy", "BCG or mitomycin", "Radiation or laser"], "Removing the testes or using drugs that block testosterone both achieve castration levels."),
    Q("ADT's role with radiation?", "Added for high-risk localized disease", ["Never combined with radiation", "Added only for low-risk disease", "Used instead of radiation entirely"], "ADT with radiation improves outcomes in high-risk disease."),
    Q("Primary treatment for metastatic prostate cancer?", "ADT", ["Active surveillance", "Partial nephrectomy", "Intravesical chemo"], "ADT is the backbone of metastatic treatment.")
  ]);

  Review.lo(G, 42, [
    Q("PSA follow-up after definitive treatment?", "Every 6-12 months", ["Every day", "Never", "Once at 10 years"], "Regular PSA tracks recurrence."),
    Q("Expected PSA after radical prostatectomy?", "Undetectable (<0.1)", ["Around 4 ng/mL", "Around 10 ng/mL", "Unchanged from before"], "With the prostate gone, there should be almost no PSA."),
    Q("Detectable PSA after prostatectomy means?", "Persistent or recurrent cancer", ["Normal healing", "Lab error always", "BPH"], "There's no prostate left to make PSA."),
    Q("Why is PSA harder to interpret after radiation?", "Residual prostate tissue still makes PSA", ["Radiation raises PSA forever", "PSA can't be measured", "PSA becomes AFP"], "Radiation leaves tissue in place."),
    Q("Relapse definition after radiation?", "PSA rise >2 above the nadir", ["Any detectable PSA", "PSA under 0.1", "PSA falling"], "Because some PSA is expected, relapse is a rise of more than 2 above the lowest value.")
  ]);

  Review.add(G, "tx", [
    Q("Localized RCC treatment?", "Radical nephrectomy (partial if small/bilateral)", ["Systemic chemotherapy alone", "External beam radiation alone", "Observation with yearly CT"], "Surgery cures localized RCC; partial spares function when tumors are small or bilateral.", 7),
    Q("High-risk RCC after nephrectomy?", "Adjuvant pembrolizumab (Keytruda) for a year", ["Cisplatin-based chemotherapy for 3 cycles", "Androgen deprivation therapy for 2 years", "Intravesical BCG instillations weekly"], "Immunotherapy reduces recurrence. The others belong to other cancers.", 7),
    Q("Metastatic RCC?", "Biopsy a metastasis, then targeted/immunotherapy or trials", ["Radical nephrectomy alone, no systemic therapy", "Watchful waiting with yearly CT", "Androgen deprivation therapy with radiation"], "Confirm with tissue, then systemic therapy such as pembrolizumab + axitinib.", 8),
    Q("Wilms tumor treatment?", "Surgery and chemo, ± radiation", ["Observation until age 10", "Androgen deprivation", "Intravesical BCG"], "Multimodal therapy cures most children.", 9),
    Q("NMIBC after TURBT?", "Single intravesical chemo dose, then risk-based therapy and surveillance", ["Radical cystectomy for every patient", "Systemic cisplatin and radiation for all", "Discharge with no further follow-up"], "Intravesical chemo cuts recurrence; surveillance catches new tumors.", 16),
    Q("MIBC treatment?", "Neoadjuvant chemo then radical cystectomy", ["TURBT alone with yearly cystoscopy", "A single intravesical instillation", "Observation with urine cytology"], "Muscle invasion needs systemic and definitive therapy.", 17),
    Q("Small low-risk penile cancer?", "Organ-preserving excision, laser, radiation or partial penectomy", ["Total penectomy with bilateral node dissection", "Systemic cisplatin chemotherapy alone", "Observation with a recheck in a year"], "Low-risk lesions can be removed while keeping the penis.", 21),
    Q("Large high-risk penile cancer?", "Total penectomy", ["Laser only", "Topical cream", "Observation"], "Higher recurrence risk needs full removal; add chemo/radiation for node-positive disease.", 21),
    Q("Solid testicular mass on ultrasound?", "Radical inguinal orchiectomy (offer sperm banking)", ["Transscrotal needle biopsy of the mass", "Antibiotics and a repeat ultrasound", "Observation with self-exams monthly"], "Orchiectomy is diagnosis and treatment; bank sperm first.", 30),
    Q("Advanced testicular cancer?", "Cisplatin-based combination chemo", ["ADT", "BCG", "Pembrolizumab + axitinib"], "Germ cell tumors are very chemo-sensitive.", 31),
    Q("Localized low-risk prostate cancer?", "Active surveillance or prostatectomy/radiation (shared decision)", ["Lifelong androgen deprivation therapy", "Cisplatin-based combination chemotherapy", "Radical cystectomy with urinary diversion"], "Gleason ≤7 allows shared decision-making.", 40),
    Q("Localized high-risk prostate cancer?", "Prostatectomy + nodes, or radiation + neoadjuvant ADT", ["Active surveillance with PSA every 2 years", "Observation until symptoms appear", "Intravesical BCG after TURP"], "Gleason 8-10 needs definitive therapy.", 40),
    Q("Metastatic prostate cancer?", "ADT (± chemo, immunotherapy, palliative care)", ["Radical prostatectomy alone", "Active surveillance only", "Nephrectomy and node dissection"], "Androgen deprivation is the backbone of metastatic treatment.", 41)
  ]);

  Review.add(G, "wu", [
    Q("Renal mass not clearly benign on ultrasound?", "CT with and without contrast", ["IVP", "Bone scan", "Urine cytology"], "CT is the gold standard; MRI if inconclusive.", 5),
    Q("Child with an abdominal mass?", "Ultrasound, then CT and chest x-ray", ["PSA and a bone scan", "Cystoscopy and urine cytology", "Bone marrow biopsy first"], "Ultrasound confirms a renal mass, CT defines it, and the chest film looks for lung mets.", 9),
    Q("Painless hematuria in an older smoker?", "UA, cytology, cystoscopy, CT urography", ["PSA and DRE only", "Scrotal ultrasound and AFP", "Observation and repeat UA in a year"], "Cystoscopy is the gold standard; CT urography checks the upper tract.", 15),
    Q("MIBC staging?", "Chest imaging, then bone scan or PET as needed", ["Scrotal ultrasound and AFP", "PSA and DRE only", "Urine cytology alone"], "Look for lung and bone spread before treatment.", 17),
    Q("Penile lesion without infection?", "Biopsy (incisional or excisional)", ["Observe for 2 years", "Serum PSA and DRE", "Bone scan for spread"], "Tissue is needed; treat infection first if present.", 20),
    Q("Penile cancer node evaluation?", "Palpable → FNA; nonpalpable → CT", ["Always biopsy normal skin", "PSA", "No evaluation"], "Sample what you feel; image what you can't.", 20),
    Q("Painless testicular lump?", "Scrotal ultrasound", ["Testicular biopsy", "CT head", "PSA"], "First-line and gold standard.", 26),
    Q("Solid testicular mass confirmed. Next?", "AFP, beta-hCG, LDH and CT abdomen/pelvis + chest imaging", ["Transscrotal biopsy of the testicular mass", "Antibiotics for epididymitis and recheck", "Repeat ultrasound in one year only"], "Markers and staging before or with orchiectomy.", 29),
    Q("PSA 6.2 in an average-risk man?", "Repeat in 8 weeks; refer if still >4", ["Prostate biopsy at today's visit", "Start androgen deprivation therapy", "No action; recheck in 5 years"], "PSA 4-10 is repeated first.", 39),
    Q("PSA 14?", "Refer to urology", ["Repeat in a year", "Reassure", "Start finasteride"], "Over 10 goes straight to urology.", 39),
    Q("Detectable PSA after prostatectomy?", "Persistent or recurrent cancer; refer", ["Normal healing after surgery", "Benign hyperplasia regrowing", "Lab error; repeat in 5 years"], "PSA should be undetectable after the prostate is removed.", 42)
  ]);

  Review.add(G, "lhf", [
    Q("Most common renal cancer?", "RCC", ["Wilms", "TCC", "Sarcoma"], "RCC in adults; Wilms in children.", 1),
    Q("Most common RCC subtype?", "Clear cell", ["Papillary", "Chromophobe", "Collecting duct"], "Papillary is second.", 6),
    Q("Liver dysfunction without mets in RCC?", "Stauffer syndrome", ["Budd-Chiari", "Hepatorenal", "VHL"], "A paraneoplastic syndrome.", 4),
    Q("Wilms genetics?", "WAGR / 11p deletion", ["VHL / 3p", "BRCA", "Trisomy 21"], "Most Wilms cases are sporadic.", 9),
    Q("Most common GU tract malignancy?", "Bladder cancer", ["Prostate", "Kidney", "Testis"], "Prostate is the most common male cancer.", 10),
    Q("Most common US bladder histology?", "Urothelial", ["Squamous", "Adeno", "Small cell"], "Squamous where schistosomiasis is common.", 11),
    Q("Main bladder cancer risk?", "Tobacco", ["Alcohol", "Coffee", "Obesity"], "Carcinogens concentrate in urine.", 13),
    Q("Bladder cancer gold standard?", "Cystoscopy", ["Cytology", "Ultrasound", "IVP"], "Direct visualization.", 15),
    Q("Penile cancer type?", "Squamous cell", ["Adeno", "Urothelial", "Melanoma"], "HPV-related.", 18),
    Q("Testicular cancer age?", "15-40", ["50-70", "2-5", "Over 65"], "Most common solid tumor in young men.", 22),
    Q("AFP never elevated in?", "Pure seminoma", ["Nonseminoma", "Yolk sac", "Mixed GCT"], "AFP = nonseminoma component.", 28),
    Q("Marker highest in choriocarcinoma?", "Beta-hCG", ["AFP", "PLAP", "LDH"], "Can cause gynecomastia.", 28),
    Q("Testicular biopsy?", "Avoid", ["Always", "Scrotal", "First step"], "Risk of spread; do inguinal orchiectomy.", 30),
    Q("Most common male cancer?", "Prostate", ["Bladder", "Lung", "Testis"], "Usually slow-growing adenocarcinoma.", 33),
    Q("Prostate cancer highest incidence?", "African American men", ["White men", "Asian men", "Hispanic men"], "Screen earlier.", 34),
    Q("Prostate cancer mets site?", "Bone", ["Liver", "Brain", "Skin"], "Bone pain.", 36),
    Q("Normal PSA cutoff?", "<4", ["<10", "<1", "<20"], "4-10 repeat; >10 refer.", 39),
    Q("5-ARI PSA rule (lecture)?", "Add 2", ["Subtract 2", "Halve", "Ignore"], "Refer at a rise ≥0.5.", 39),
    Q("Gleason 4+3?", "Unfavorable intermediate", ["Favorable intermediate", "Low risk", "Benign"], "More of the aggressive pattern.", 40),
    Q("PSA after prostatectomy?", "Undetectable", ["<4", "<10", "Unchanged"], "Detectable = cancer.", 42)
  ]);

  Review.patient(G, P("Incidental kidney mass", "A 61-year-old Hispanic man who smokes has a CT for diverticulitis that shows a 4 cm solid left renal mass. Hemoglobin is high.", [
    S("Diagnosis", "", "Most likely?", "Renal cell carcinoma", ["Wilms tumor", "Simple renal cyst", "Transitional cell carcinoma"], "An incidental solid kidney mass in an older smoker is RCC until proven otherwise. Wilms is a childhood tumor and a simple cyst isn't solid."),
    S("Paraneoplastic", "", "Why is his hemoglobin high?", "Tumor-made erythropoietin", ["Dehydration only", "Iron overload", "Smoking alone"], "RCC can secrete EPO, a classic paraneoplastic syndrome."),
    S("Work-up", "", "Best imaging to characterize and stage?", "CT with and without contrast", ["Plain x-ray", "IVP", "Bone scan"], "Pre- and post-contrast CT is the gold standard."),
    S("Treatment", "No spread on staging.", "Treatment?", "Radical nephrectomy", ["Chemo alone", "Radiation alone", "Observation"], "Localized RCC is cured with surgery; tissue comes from the specimen."),
    S("Follow-up", "Pathology: clear cell RCC, high recurrence risk.", "Next?", "Adjuvant pembrolizumab (Keytruda)", ["Cisplatin-based chemotherapy", "Androgen deprivation therapy", "No further treatment needed"], "Immunotherapy lowers recurrence in high-risk disease.")
  ], 7));

  Review.patient(G, P("Painless hematuria", "A 66-year-old man with a 40 pack-year history, retired from a rubber factory, has painless gross hematuria for 2 weeks.", [
    S("Diagnosis", "", "Biggest concern?", "Bladder cancer", ["Kidney stone", "Pyelonephritis", "BPH alone"], "Painless hematuria plus smoking and rubber-industry exposure is bladder cancer until proven otherwise."),
    S("Labs", "UA: many RBCs, no nitrite or leukocytes; culture negative.", "Next?", "Cystoscopy", ["Antibiotics", "Reassure", "PSA only"], "Infection is ruled out; cystoscopy is the gold standard."),
    S("Upper tract", "Cystoscopy shows a bladder tumor.", "Additional imaging?", "CT urography", ["IVP", "Scrotal ultrasound", "No imaging"], "Urothelium lines the whole tract; look for a second primary."),
    S("Procedure", "", "How is it diagnosed and removed?", "TURBT", ["Radical cystectomy first", "Nephrectomy", "Needle biopsy through skin"], "TURBT gives type, grade and depth and removes the tumor."),
    S("Results", "Pathology: urothelial carcinoma invading the detrusor.", "Treatment?", "Staging, neoadjuvant chemo, radical cystectomy", ["Single intravesical dose only", "Observation", "BCG only"], "Muscle invasion = MIBC.")
  ], 15));

  Review.patient(G, P("Testicular lump", "A 24-year-old white man noticed a painless firm lump on his right testis. He had an undescended right testis as a child.", [
    S("Diagnosis", "", "Concern?", "Testicular cancer", ["Epididymitis", "Hydrocele", "Torsion"], "A painless firm lump in a young man with prior cryptorchidism is cancer until proven otherwise."),
    S("Work-up", "", "First test?", "Scrotal ultrasound", ["Biopsy", "CT head", "PSA"], "First-line and gold standard."),
    S("Imaging", "Ultrasound: irregular heterogeneous mass with calcifications and cystic areas, increased flow.", "Likely type?", "Nonseminoma", ["Seminoma", "Benign cyst", "Hydrocele"], "Messy mixed appearance fits nonseminoma."),
    S("Markers", "AFP and beta-hCG elevated.", "Does this fit?", "Yes; AFP means a nonseminoma component", ["No; AFP means seminoma", "No; markers mean benign", "Markers are irrelevant"], "AFP is never made by pure seminoma."),
    S("Treatment", "", "Before surgery offer?", "Sperm cryopreservation", ["Testosterone", "Vasectomy", "Nothing"], "Fertility can be affected by treatment."),
    S("Surgery", "", "Definitive diagnosis and treatment?", "Radical inguinal orchiectomy", ["Scrotal biopsy", "Partial excision", "Antibiotics"], "Inguinal approach avoids seeding.")
  ], 30));

  Review.patient(G, P("Rising PSA", "A 58-year-old African American man on finasteride for BPH has a screening PSA of 3.5.", [
    S("Interpret", "", "Adjusted PSA (lecture rule)?", "5.5", ["1.5", "3.5", "7.0"], "Add 2 for a 5-ARI: 3.5 → 5.5, in the 4-10 range."),
    S("Next step", "", "Next?", "Repeat in 8 weeks; refer if still elevated", ["Prostate biopsy at today's visit", "Start androgen deprivation therapy", "Stop screening; it's a 5-ARI effect"], "Repeat first for PSA 4-10."),
    S("Referral", "Repeat adjusted PSA 5.8.", "Next?", "Refer to urology", ["Recheck in 5 years", "Stop all screening", "Start chemo"], "Still >4; urology decides on biopsy."),
    S("Diagnosis", "MRI-guided biopsy: Gleason 3+4.", "Risk group?", "Favorable intermediate", ["Unfavorable high risk", "Very low risk", "Benign tissue"], "3+4 is favorable; 4+3 unfavorable."),
    S("Treatment", "Localized.", "Options?", "Shared decision: surveillance or prostatectomy/radiation", ["Lifelong androgen deprivation therapy", "Cisplatin-based combination chemo", "Radical cystectomy with diversion"], "Gleason ≤7 localized disease."),
    S("Follow-up", "He chooses prostatectomy.", "Expected PSA after surgery?", "Undetectable (<0.1)", ["Around 4 ng/mL", "Around 10 ng/mL", "Unchanged from before"], "Detectable PSA would mean persistent or recurrent cancer.")
  ], 39));
})();
