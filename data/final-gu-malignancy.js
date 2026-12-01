/* GU Malignancy Final test: one whole-deck test, new questions (not repeats of the slide questions),
   each tied to the slide it tests, every LO covered. F(slide, prompt, answer, [3 wrong], why).
   Ids "gu-malignancy|final|<i>": only append. */
(function () {
  "use strict";
  var F = SlideStudy.F;
  SlideStudy.final("gu-malignancy", [
    /* rcc */
    F(4, "Which kidney cancer is described as rare and arising from blood vessels or connective tissue?", "Renal sarcoma", ["Clear cell RCC", "Wilms tumor", "Urothelial carcinoma"], "Sarcomas start in connective tissue."),
    F(5, "Black and white patients have what relative prevalence of RCC?", "Equal", ["Black patients 3 times higher", "White patients 3 times higher", "RCC never affects Black patients"], "The slide says equal prevalence."),
    F(5, "Which syndrome causes multiple benign and malignant tumors across body systems along with RCC?", "Von Hippel-Lindau", ["Lynch syndrome", "Klinefelter syndrome", "Peutz-Jeghers"], "VHL tumors occur in many systems."),
    F(6, "What has happened to RCC mortality as incidence rose?", "Stable or slightly decreased", ["Doubled", "Tripled", "Dropped to zero"], "More cases are found early."),
    F(7, "A patient asks if her daily glass of wine raises her RCC risk. What does the deck say?", "Modest alcohol is linked to lower risk", ["Any alcohol doubles risk", "Alcohol causes RCC directly", "Alcohol has no data"], "Up to 2 drinks a day is listed as reducing risk."),
    F(8, "Why are most RCCs asymptomatic at diagnosis?", "They are found incidentally on imaging", ["They never grow", "They always cause pain first", "They are found by urine tests"], "Imaging done for other reasons finds them."),
    F(9, "Which endocrine paraneoplastic syndrome can RCC cause?", "Cushing syndrome", ["Addison disease", "Diabetes insipidus", "Graves disease"], "Cushing syndrome is on the list."),
    F(10, "What does the radiologist describe on the RCC CT?", "Size, consistency, location, enhancement and extension", ["Only the color", "PSA level", "Bone density only"], "CT characterizes and stages the mass."),
    F(11, "Why is a CT-guided needle biopsy usually skipped before RCC surgery?", "Tissue is obtained at nephrectomy", ["Biopsy is always negative", "CT can't see the kidney", "It requires general anesthesia"], "The presumptive diagnosis goes straight to resection."),
    F(12, "Which patients with localized RCC get adjuvant immunotherapy?", "Those with over 30% 5-year recurrence risk", ["Everyone after nephrectomy", "Only those with VHL", "Nobody"], "Adjuvant Keytruda is for higher-risk patients."),
    F(13, "Why does the stage at diagnosis matter so much in RCC?", "Survival is high when found early and low once metastatic", ["RCC is always cured", "Stage does not affect survival", "Only grade matters"], "Most RCC is now found early, often incidentally."),
    /* wilms */
    F(14, "Which Wilms tumor symptom besides a mass might be present?", "Hypertension", ["Gynecomastia", "Bone pain", "Night blindness"], "Abdominal pain, hematuria, N/V, fever and HTN may be present."),
    F(14, "Which syndrome is linked to Wilms tumor?", "WAGR syndrome (11p deletion)", ["Von Hippel-Lindau", "Down syndrome", "Klinefelter syndrome"], "Some Wilms tumors occur with WAGR malformations."),
    F(15, "How is the definitive diagnosis of Wilms tumor made?", "Tissue pathology from biopsy or surgery", ["Ultrasound alone", "Urine catecholamines", "CXR"], "Pathology confirms it."),
    F(15, "Which CT is ordered for a Wilms tumor?", "Abdominal CT with and without contrast", ["Head CT without contrast", "CT angiogram of the chest only", "No CT"], "It assesses extension and nodes."),
    /* bladder */
    F(18, "What is the usual age range at bladder cancer diagnosis?", "50-70", ["20-30", "2-5", "Over 90"], "Bladder cancer peaks at 50-70."),
    F(19, "Why can urothelial cancer arise in the ureter as well as the bladder?", "Both are lined by transitional epithelium", ["The ureter is made of bladder muscle", "Urine is carcinogenic only in the ureter", "It cannot"], "The same lining runs from renal pelvis to urethra."),
    F(20, "Which immunosuppressant chemotherapy is a bladder cancer risk factor?", "Cyclophosphamide", ["Tacrolimus", "Prednisone", "Methotrexate"], "Cyclophosphamide is listed."),
    F(20, "Which infection-related factor raises bladder cancer risk in the US?", "Chronic bladder infections", ["One treated UTI", "Strep throat", "Influenza"], "Chronic infection is listed."),
    F(21, "Which conditions overlap clinically with bladder cancer?", "UTI, stones, BPH and prostatitis", ["Migraine and asthma", "Gout and lupus", "Anemia and hypothyroidism"], "All can cause hematuria or irritative voiding."),
    F(22, "Urine cytology is positive but no bladder lesion is seen. Where should you look next?", "The upper urinary tract", ["The colon", "The lungs", "The testes"], "The UpToDate chart sends positive cytology without a bladder lesion to upper tract evaluation."),
    F(23, "How does TURBT help with treatment?", "It removes the visible tumor", ["It delivers systemic chemo", "It removes the bladder", "It drains the kidney"], "Resection is both diagnostic and therapeutic."),
    F(25, "Which CT protocol already includes images with and without contrast?", "CT urography", ["Non-contrast stone CT", "CT angiogram", "Head CT"], "CT urography evaluates the upper tract."),
    F(26, "A bladder tumor reaches the perivesical fat. Which group is it?", "Muscle-invasive (T3)", ["Non-muscle invasive", "Carcinoma in situ", "Ta"], "T3 is beyond the muscle."),
    F(27, "How many intravesical chemotherapy instillations does every NMIBC patient get right after surgery?", "One", ["None", "Six weekly", "Daily for life"], "A single post-op instillation is given to all."),
    F(28, "Why does MIBC need more aggressive management than NMIBC?", "It risks nodal and distant spread", ["It is always benign", "It never recurs", "It only affects women"], "Muscle invasion opens the way to spread."),
    F(29, "What follows neoadjuvant chemotherapy in MIBC?", "Radical cystectomy", ["TURBT only", "Observation", "Intravesical BCG only"], "Chemo then cystectomy is the gold standard."),
    F(30, "Which bladder cancer stage has the best prognosis?", "Carcinoma in situ", ["Localized muscle-invasive", "Regional", "Metastatic"], "Survival falls as the cancer spreads."),
    /* penile */
    F(33, "Where in the world is penile cancer 10-20% of male cancers?", "Resource-limited countries", ["The US", "Western Europe", "Japan"], "It is far more common where resources are limited."),
    F(34, "Which possible risk factor for penile cancer is marked with a question mark on the slide?", "HIV", ["HPV", "Phimosis", "Tobacco"], "HIV has suggested but uncertain evidence."),
    F(35, "Why is penile cancer usually found early?", "Its visible location", ["Routine PSA testing", "It always hurts", "Urine screening"], "Patients see the lesion."),
    F(36, "Which signs mean an infectious cause should be treated first for a penile lesion?", "Erythema, edema, discharge and warmth", ["A painless hard lump", "A lesion for 6 months", "Inguinal nodes"], "Signs of infection get treated first."),
    F(37, "Which test samples a palpable inguinal node in penile cancer?", "Fine-needle aspiration", ["CT scan", "Ultrasound only", "PET only"], "Palpable LAD gets FNA."),
    F(38, "Which treatment is for a larger penile tumor with higher recurrence risk?", "Total penectomy", ["Laser ablation", "Partial excision only", "Topical cream"], "Larger tumors need penile amputation."),
    F(39, "Why is early biopsy of a penile lesion important?", "Survival drops sharply once it spreads", ["Penile cancer never spreads", "It is always benign", "Biopsy is never needed"], "Localized penile cancer does much better than distant disease."),
    /* testis */
    F(42, "What is the main emphasis in testicular cancer care?", "Early detection with self-examination", ["Routine CT screening", "Yearly PSA testing", "Routine tumor markers in all men"], "It is rare but highly treatable when found early."),
    F(43, "Which testicular tumor is made of pure primitive germ cells?", "Seminoma", ["Teratoma", "Embryonal carcinoma", "Yolk sac tumor"], "Seminomas are pure germ cells."),
    F(44, "Which testicular tumor shows a microcystic pattern with vacuoles on histology?", "Yolk sac tumor", ["Seminoma", "Teratoma", "Choriocarcinoma"], "Figure B shows the yolk sac microcystic pattern."),
    F(45, "Which prenatal exposure has suggested evidence for testicular cancer?", "Exogenous estrogen in utero", ["Folic acid", "Iron", "Vitamin D"], "In-utero estrogen exposure is listed."),
    F(46, "Which breast finding can occasionally occur with testicular cancer?", "Gynecomastia", ["Nipple discharge from infection", "Breast cancer", "Mastitis"], "Gynecomastia is uncommon but listed."),
    F(47, "What is a hydrocele?", "Fluid collection around the testicle", ["Enlarged scrotal veins", "Twisted spermatic cord", "Inflamed epididymis"], "Hydroceles are fluid around the testis."),
    /* testis workup */
    F(48, "Which ultrasound finding called microlithiasis suggests a nonseminoma?", "Calcifications", ["Anechoic fluid", "Absent blood flow", "Uniform texture"], "Microlithiasis means tiny calcifications."),
    F(52, "Which tumor marker is elevated in seminomas?", "PLAP", ["AFP", "PSA", "CA 19-9"], "PLAP is the seminoma marker."),
    F(52, "A pure seminoma can raise which two markers besides PLAP?", "β-hCG and LDH", ["AFP and PSA", "CEA and CA-125", "AFP only"], "β-hCG and LDH rise in either GCT."),
    F(53, "Before orchiectomy, which specialist referral does the deck recommend?", "Fertility specialist", ["Cardiology", "Dermatology", "Psychiatry only"], "Sperm cryopreservation is discussed first."),
    F(54, "When is cisplatin-based chemotherapy added for testicular cancer?", "When staging shows advanced disease", ["Before any imaging", "For every stage I tumor", "Never"], "Advanced disease gets chemo."),
    F(55, "A man is diagnosed with stage I testicular cancer. What is his outlook?", "Excellent, nearly always cured", ["Poor", "About half survive", "Untreatable"], "Localized testicular cancer is highly curable."),
    F(56, "What does the TSE poster say to do if you feel something?", "Say something and see a doctor promptly", ["Wait a year", "Ignore it if painless", "Squeeze it harder"], "Early reporting saves lives."),
    /* prostate */
    F(59, "At what age is prostate cancer rarely diagnosed?", "Under 40", ["Over 65", "Over 70", "Over 80"], "It is mostly diagnosed over 65."),
    F(60, "Which urinary symptoms can prostate cancer occasionally cause?", "Lower urinary tract symptoms", ["Polyuria from diabetes", "Pneumaturia", "Dark urine from liver disease"], "LUTS, hematuria and hematospermia are listed."),
    F(61, "Why can PSA screening cause anxiety and extra procedures?", "Frequent false positives lead to biopsies", ["PSA is a painful test", "PSA causes cancer", "PSA requires anesthesia"], "False positives are a key harm."),
    F(62, "A 45-year-old Black man asks when to start PSA screening. What does the deck say?", "Now (40-45 for men with risk factors)", ["At 50", "At 65", "Never"], "Risk factors move screening earlier."),
    F(63, "A man's PSA is 7. What is the next step?", "Repeat PSA in 8 weeks", ["Immediate biopsy", "Normal, no action", "Start ADT"], "PSA 4-10 is repeated before referral."),
    /* prostate tx */
    F(64, "Who decides on prostate biopsy after an abnormal PSA?", "The urologist with the patient", ["The lab", "The PCP alone", "The radiologist alone"], "Shared decision with urology."),
    F(66, "What risk group is Gleason 8?", "High", ["Low", "Very low", "Intermediate favorable"], "Gleason 8 is grade group 4, high risk."),
    F(67, "Which external option treats localized prostate cancer with radiation beams?", "External beam radiation", ["Brachytherapy", "TURP", "Finasteride"], "External beam is one definitive option."),
    F(67, "Which option besides ADT is listed for metastatic prostate cancer?", "Chemotherapy, immunotherapy or palliative care", ["Partial nephrectomy", "Intravesical chemo", "Active surveillance"], "Advanced disease gets systemic therapy."),
    F(69, "In which situation is ADT combined with radiation?", "High-risk localized cancer", ["Low-risk cancer", "BPH", "After a normal PSA"], "Neoadjuvant ADT improves radiation in high risk."),
    F(70, "After radiation, the PSA nadir was 0.5. Which PSA signals relapse?", "Over 2.5", ["0.6", "Any detectable PSA", "Under 0.1"], "A rise of more than 2 above nadir is relapse."),
    F(71, "How does prostate cancer survival compare between localized and metastatic disease?", "Localized is nearly 100%; metastatic varies widely", ["Both are under 10%", "Both are nearly 100%", "Metastatic is better"], "Spread is what drives prostate cancer mortality.")
  ]);
})();
