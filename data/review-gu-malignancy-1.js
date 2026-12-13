/* Exam review · GU Malignancy (Wireman) · LOs 1-21: renal, Wilms, bladder, penile. Epidemiology (age/race) is in the LOs; no doses. */
(function () {
  "use strict";
  var Q = Review.Q, G = "gu-malignancy";

  Review.lo(G, 1, [
    Q("Most common type of renal cancer?", "Renal cell carcinoma", ["Transitional cell carcinoma", "Wilms tumor", "Renal sarcoma"], "RCC arises from the renal tubular epithelium and makes up most adult kidney cancers. Transitional cell cancer of the renal pelvis behaves like bladder cancer, and Wilms is a childhood tumor."),
    Q("A transitional cell cancer of the renal pelvis behaves most like?", "Bladder cancer", ["Clear cell RCC", "Wilms tumor", "Prostate cancer"], "The renal pelvis is lined by the same urothelium as the bladder, so its cancers share risk factors and behavior. That is why the whole urinary tract is imaged in bladder cancer."),
    Q("Which renal tumor is seen mainly in children?", "Wilms tumor (nephroblastoma)", ["Clear cell renal cell carcinoma", "Transitional cell carcinoma", "Papillary renal cell carcinoma"], "Wilms arises from embryonic kidney tissue and peaks at ages 2-5. RCC is a disease of adults 50-70."),
    Q("How is most RCC found today?", "Incidentally, on imaging done for another reason", ["From the classic triad of hematuria, pain and mass", "On routine urine cytology screening", "By palpating a flank mass on exam"], "Widespread CT and ultrasound pick up small silent kidney masses. The classic triad is rare and usually means advanced disease."),
    Q("Peak age for RCC?", "50-70", ["20-35", "Under 10", "Over 90"], "RCC is a disease of later middle age. Under 10 suggests Wilms instead."),
    Q("Sex ratio in RCC?", "About 2:1 male", ["About 2:1 female", "Equal in men and women", "About 10:1 male"], "Men get RCC about twice as often, partly from higher smoking rates. Bladder cancer has an even larger male skew (3:1)."),
    Q("Which groups have the highest RCC incidence?", "Hispanic and Native American patients", ["Asian and Pacific Islander patients", "White patients only", "Black patients only"], "The lecture notes RCC incidence is highest in Hispanic and Native American patients, with Black and white patients about equal. It is easy to assume Black patients lead, as in prostate cancer, but RCC doesn't follow that pattern."),
    Q("RCC incidence in Black vs white patients?", "About equal", ["Much higher in Black patients", "Much higher in white patients", "Seen only in white patients"], "RCC occurs at about the same rate in Black and white patients. That contrasts with prostate cancer (highest in Black men) and bladder cancer (highest in white patients), so don't carry those patterns over.")
  ]);

  Review.lo(G, 2, [
    Q("What is von Hippel-Lindau syndrome?", "A hereditary syndrome of many benign and malignant tumors", ["A viral infection of the renal tubules", "An autoimmune glomerulonephritis", "A drug reaction causing renal cysts"], "VHL is inherited and causes tumors in many organs, including hemangioblastomas, pheochromocytomas and kidney cancers. It's not infectious or autoimmune."),
    Q("What limits life expectancy in VHL?", "Renal cell carcinoma", ["Pheochromocytoma crises", "Retinal hemangiomas", "Pancreatic cysts"], "RCC is the main cause of death in VHL, so these patients need kidney surveillance. Other tumors cause morbidity but RCC drives mortality."),
    Q("What share of RCC is hereditary?", "Only a small share", ["About half of all cases", "Nearly all cases", "None; it is never inherited"], "Hereditary syndromes like VHL cause only a small fraction of RCC; most cases are sporadic. Suspect a syndrome in young or bilateral disease."),
    Q("Young patient with bilateral kidney tumors and a cerebellar hemangioblastoma. Think?", "Von Hippel-Lindau syndrome", ["Wilms tumor with WAGR", "Klinefelter syndrome", "Lynch syndrome"], "Multiple organ tumors with bilateral RCC is the VHL pattern. WAGR is a childhood Wilms syndrome and Lynch raises colon and prostate risk.")
  ]);

  Review.lo(G, 3, [
    Q("Which factors increase RCC risk?", "Smoking, obesity, hypertension, long-term dialysis", ["Plant-based diet, fatty fish, light alcohol", "Regular exercise and normal weight", "Young age and female sex"], "Tobacco, obesity (especially in women), high blood pressure, long dialysis and family history all raise risk. The other list lowers or doesn't affect risk."),
    Q("Which tobacco forms raise RCC risk?", "Cigarettes, pipes and cigars", ["Cigarettes only", "Chewing tobacco only", "None; tobacco doesn't matter"], "All smoked tobacco raises RCC risk. It's the same carcinogen exposure filtered through the kidney."),
    Q("Obesity raises RCC risk most in?", "Women (BMI ≥30)", ["Men only", "Children only", "Underweight adults"], "The lecture flags obesity as a stronger risk factor in women. Obesity is defined as BMI 30 or more."),
    Q("Why does long-term dialysis raise RCC risk?", "Acquired cystic kidney disease develops in failed kidneys", ["Dialysate fluid contains known carcinogens", "Heparin given with dialysis causes tumors", "Dialysis lowers testosterone and raises risk"], "Native kidneys in long-term dialysis develop cysts that can turn malignant. That's why these patients are watched for RCC (standard teaching)."),
    Q("Which factors lower RCC risk?", "Modest alcohol, plant-based diet, fatty fish", ["Smoking, obesity, hypertension", "Dialysis and family history", "High-salt and processed meat diet"], "Up to about two drinks a day, a plant-based diet and long-term fatty fish are associated with lower risk in the lecture. The other lists raise risk or aren't protective."),
    Q("Patient asks what lifestyle factor most raises kidney cancer risk. Answer?", "Smoking", ["Coffee intake", "Light alcohol use", "Eating fish"], "Smoking is a major modifiable risk factor for both kidney and bladder cancer. Light alcohol and fish are associated with lower risk.")
  ]);

  Review.lo(G, 4, [
    Q("Most RCC is?", "Asymptomatic", ["Painful from the start", "Always palpable", "Found by hematuria in all"], "Most tumors cause no symptoms until large, which is why most are found incidentally. Symptoms often mean advanced disease."),
    Q("Classic RCC triad?", "Gross hematuria, flank pain, palpable mass", ["Fever, rash, joint pain", "Dysuria, frequency, urgency", "Weight gain, edema, proteinuria"], "This triad is famous but rare, seen in a small minority, and usually signals advanced disease. Don't wait for it."),
    Q("Most common sign of RCC?", "Hematuria (gross or microscopic)", ["A palpable flank mass", "Fever and night sweats", "New hypertension"], "Tumor bleeding into the collecting system causes hematuria, the most common sign. A palpable mass is less common."),
    Q("Why is RCC called the 'great mimicker'?", "Paraneoplastic syndromes cause symptoms far from the kidney", ["It looks like a stone on every image", "It always presents as a UTI", "It never causes any symptoms"], "RCC can secrete hormones and cytokines that cause erythrocytosis, hypercalcemia, Cushing, hypertension and high ESR. Patients can present with these instead of kidney symptoms."),
    Q("Why can RCC cause erythrocytosis?", "The tumor can make erythropoietin", ["It causes iron overload", "It lowers plasma volume", "It blocks hepcidin"], "Kidney tissue normally makes EPO, and some tumors overproduce it, raising red cell mass. It's one of RCC's paraneoplastic syndromes."),
    Q("Which paraneoplastic findings occur with RCC?", "Erythrocytosis, hypercalcemia, Cushing, HTN, high ESR", ["Hypoglycemia, myasthenia, SIADH", "Acanthosis nigricans and dermatomyositis", "Hyponatremia and Lambert-Eaton only"], "These come from tumor-made EPO, PTHrP, ACTH, renin and cytokines. SIADH and Lambert-Eaton are classic for small cell lung cancer."),
    Q("What is Stauffer syndrome?", "Liver dysfunction without liver metastases", ["Liver metastases from RCC", "Kidney failure from liver cirrhosis", "Bleeding from a renal vein"], "RCC can cause abnormal liver tests through cytokines, without spread to the liver. It often improves after nephrectomy (standard teaching)."),
    Q("RCC with abnormal LFTs and a normal liver on CT. Name?", "Stauffer syndrome", ["Budd-Chiari syndrome", "Hepatorenal syndrome", "Von Hippel-Lindau"], "Liver dysfunction without hepatic metastasis in RCC is Stauffer. Hepatorenal is kidney failure caused by liver disease.")
  ]);

  Review.lo(G, 5, [
    Q("A kidney mass is seen on ultrasound and isn't clearly benign. Next?", "CT", ["Repeat ultrasound in 5 years", "Needle biopsy first", "Urine cytology"], "Ultrasound can confirm a simple cyst; anything not clearly benign needs CT to characterize and stage it. Biopsy isn't the usual next step."),
    Q("Gold standard imaging for RCC?", "CT with and without contrast", ["Plain abdominal x-ray", "Intravenous pyelogram", "Bone scan"], "Pre- and post-contrast CT shows enhancement of a solid mass and stages spread. IVP is no longer used."),
    Q("When is MRI used for a renal mass?", "When CT is inconclusive", ["As the first test in all", "To screen the general public", "Instead of any CT ever"], "MRI helps when CT can't characterize the lesion or contrast can't be given. CT remains the gold standard."),
    Q("How is tissue diagnosis of localized RCC usually obtained?", "From the nephrectomy specimen", ["From a pre-op needle biopsy in all", "From urine cytology", "From a bone marrow biopsy"], "Imaging is accurate enough that surgery goes ahead, and pathology comes from the removed kidney. Pre-op biopsy is selective."),
    Q("Why is ultrasound useful first for a renal mass?", "It separates simple cysts from solid masses", ["It stages lymph nodes accurately", "It replaces CT for staging", "It gives the tissue diagnosis"], "Ultrasound easily shows a simple anechoic cyst, which is benign. Solid or complex lesions go to CT.")
  ]);

  Review.lo(G, 6, [
    Q("Most common histologic subtype of RCC?", "Clear cell", ["Papillary", "Chromophobe", "Collecting duct"], "Clear cell RCC is by far the most common subtype and is the type linked to VHL. Papillary is second."),
    Q("Second most common RCC subtype?", "Papillary", ["Clear cell", "Sarcomatoid", "Medullary"], "Papillary is second to clear cell. Knowing the top two is enough for this LO."),
    Q("RCC subtype linked with VHL?", "Clear cell", ["Papillary", "Chromophobe", "Oncocytoma"], "Loss of the VHL tumor suppressor gene drives clear cell RCC, both in VHL syndrome and in most sporadic clear cell tumors (standard teaching). Papillary RCC is tied to other genes (such as MET), and oncocytoma is benign.")
  ]);

  Review.lo(G, 7, [
    Q("Treatment of RCC localized to the kidney?", "Surgery", ["Chemotherapy alone", "Radiation alone", "Observation only"], "Localized RCC is curable with surgery and doesn't respond well to traditional chemo or radiation. Removal is the standard."),
    Q("Most common surgery for localized RCC?", "Radical nephrectomy", ["Partial cystectomy", "Renal artery embolization", "Radical prostatectomy"], "Removing the whole kidney with surrounding fat is the most common operation. Partial nephrectomy is for selected cases."),
    Q("When is partial nephrectomy chosen?", "Small or bilateral tumors", ["Large tumors invading the IVC", "Every tumor regardless of size", "Metastatic disease only"], "Partial nephrectomy spares kidney function, which matters with small tumors or tumors in both kidneys. Big or invasive tumors need radical surgery."),
    Q("Adjuvant therapy after nephrectomy for high-risk RCC?", "Pembrolizumab (Keytruda) for a year", ["Cisplatin-based chemotherapy", "Androgen deprivation therapy", "Intravesical BCG"], "Immunotherapy with pembrolizumab lowers recurrence when risk is high. Cisplatin is for testicular cancer and ADT for prostate."),
    Q("Patient with a solitary kidney has a small RCC. Surgery?", "Partial nephrectomy", ["Radical nephrectomy", "Bilateral nephrectomy", "No surgery ever"], "Removing his only kidney would put him on dialysis. Partial nephrectomy treats the cancer and preserves function.")
  ]);

  Review.lo(G, 8, [
    Q("How is RCC confirmed in metastatic disease?", "Biopsy of a metastatic site", ["Urine cytology alone", "Serum PSA level", "Serum AFP level"], "When cancer has spread, tissue from a metastasis confirms the diagnosis and type before systemic therapy. Urine cytology is for urothelial cancer."),
    Q("Metastatic RCC treatment approach?", "Targeted/immunotherapy combinations and clinical trials", ["Radical nephrectomy alone, then observation", "Intravesical chemotherapy instillations", "Androgen deprivation therapy with radiation"], "Combinations like pembrolizumab plus axitinib are used, and trials are encouraged. Surgery alone doesn't treat spread."),
    Q("Example of a metastatic RCC combination in the lecture?", "Pembrolizumab + axitinib", ["Cisplatin + etoposide", "Leuprolide + bicalutamide", "BCG + mitomycin"], "Pembrolizumab (immunotherapy) plus axitinib (targeted VEGF inhibitor) is the lecture example. The others are for testicular, prostate and bladder cancer.")
  ]);

  Review.lo(G, 9, [
    Q("Wilms tumor age peak?", "Ages 2-5", ["Ages 15-25", "Ages 50-70", "Newborns only"], "Wilms is the most common childhood kidney tumor and peaks in preschool years. RCC peaks at 50-70."),
    Q("Most common childhood renal tumor?", "Wilms tumor", ["Renal cell carcinoma", "Transitional cell carcinoma", "Neuroblastoma of the kidney"], "Wilms (nephroblastoma) is the classic pediatric kidney cancer. Neuroblastoma arises from the adrenal, not the kidney."),
    Q("Genetic association of Wilms tumor?", "WAGR syndrome / 11p deletion", ["Von Hippel-Lindau / 3p", "BRCA2 mutation", "Trisomy 21"], "WAGR (Wilms, aniridia, GU anomalies, intellectual disability) comes from an 11p deletion. Most Wilms tumors occur in otherwise healthy children."),
    Q("Do most children with Wilms have a syndrome?", "No; most are otherwise healthy", ["Yes; nearly all have WAGR", "Yes; all have VHL", "Only girls have syndromes"], "Syndromes like WAGR are a minority. Most Wilms tumors appear in healthy children."),
    Q("Wilms histology types?", "Favorable vs anaplastic", ["Clear cell vs papillary", "Seminoma vs nonseminoma", "Urothelial vs squamous"], "Anaplasia means a worse prognosis; favorable histology is very curable. The other pairs belong to RCC, testicular and bladder cancer."),
    Q("Wilms tumor with anaplasia means?", "Poorer prognosis", ["Better prognosis", "Benign lesion", "No treatment needed"], "Anaplastic histology responds less well to therapy. Most Wilms tumors are still curable."),
    Q("Classic Wilms presentation?", "Asymptomatic abdominal mass found by family or at a check-up", ["Painful hematuria with flank colic", "Testicular mass with gynecomastia", "Weight gain with Cushing features"], "A parent notices a firm belly mass during bathing or a doctor feels it at a well-child visit. Pain, hematuria, fever or HTN happen only sometimes."),
    Q("First imaging for a child's abdominal mass suspicious for Wilms?", "Ultrasound", ["PET scan", "Bone scan", "Cystoscopy"], "Ultrasound is quick, radiation-free and confirms a renal origin. CT follows for detail."),
    Q("After ultrasound, Wilms work-up includes?", "Abdominal CT, chest x-ray for lung mets, tissue diagnosis", ["PSA, bone scan and cystoscopy", "Testicular ultrasound and serum AFP", "Urine cytology and nothing else"], "CT defines the tumor, the chest film looks for lung metastases (the usual site), and tissue confirms. Treatment is surgery and chemo, ± radiation."),
    Q("Wilms treatment?", "Surgery and chemotherapy, ± radiation", ["Observation until age 10", "Androgen deprivation therapy", "Intravesical BCG instillation"], "Multimodal treatment cures most children. ADT and BCG belong to prostate and bladder cancer.")
  ]);

  Review.lo(G, 10, [
    Q("Most common malignancy of the GU tract?", "Bladder cancer", ["Renal cell carcinoma", "Testicular cancer", "Penile cancer"], "The lecture names bladder cancer the most common GU-tract malignancy. Prostate is the most common male cancer overall."),
    Q("Which lecture cancer is 'most common male cancer' vs 'most common GU tract cancer'?", "Prostate = male; bladder = GU tract", ["Bladder = male; prostate = GU tract", "Kidney = male; testis = GU tract", "Testis = male; kidney = GU tract"], "Prostate cancer is the most common cancer diagnosis in men, while bladder cancer is the most common malignancy of the urinary (GU) tract. The swap is the classic trap, so keep the two superlatives apart.")
  ]);

  Review.lo(G, 11, [
    Q("Most common bladder cancer histology in the US?", "Urothelial (transitional cell) carcinoma", ["Squamous cell carcinoma", "Adenocarcinoma", "Small cell carcinoma"], "Urothelial cancer dominates in the US and Europe. Squamous cell is more common where schistosomiasis is endemic."),
    Q("Where are non-urothelial bladder cancers more common?", "Outside the US and Europe", ["Only in US children", "Only in Europe", "Nowhere; they don't exist"], "Non-urothelial bladder cancers, especially squamous cell from chronic schistosomiasis, are much more common in parts of Africa and the Middle East (standard teaching). In the US and Europe nearly all bladder cancer is urothelial.")
  ]);

  Review.lo(G, 12, [
    Q("Bladder cancer age peak?", "50-70", ["15-40", "Under 10", "Over 90"], "Bladder cancer is mainly a disease of older adults. Ages 15-40 point to testicular cancer."),
    Q("Bladder cancer sex ratio?", "About 3:1 male", ["About 3:1 female", "Equal", "About 1:10 male"], "Men get bladder cancer about three times as often as women, largely from more smoking and occupational chemical exposure. Women get it less often but tend to be diagnosed later."),
    Q("Why do women do worse with bladder cancer?", "Diagnosis is delayed (hematuria blamed on UTI)", ["Their tumors are always a different type", "They can't have cystoscopy", "They don't respond to surgery"], "Hematuria in women is often blamed on a UTI and treated with antibiotics first, so the cancer is found later and at a more advanced stage. Their tumors are not a different type, and cystoscopy and surgery work the same."),
    Q("Highest bladder cancer incidence by race?", "White patients", ["Black patients", "Asian patients", "Hispanic patients"], "White patients have the highest incidence. Black patients get it less often but present at more advanced stages."),
    Q("Black patients with bladder cancer tend to?", "Present with more advanced disease", ["Have the highest incidence", "Never need surgery", "Have only benign tumors"], "Black patients have a lower incidence of bladder cancer but present with more advanced disease. The highest incidence is in white patients, so \"highest incidence\" is the tempting wrong answer.")
  ]);

  Review.lo(G, 13, [
    Q("Main risk factor for bladder cancer?", "Tobacco", ["Alcohol", "Coffee", "Obesity"], "Carcinogens from smoke are concentrated in urine and sit against the bladder lining. Smoking is the biggest single risk."),
    Q("Occupational bladder cancer risks?", "Dye, textile, rubber and printing chemicals", ["Office work and computer screens", "Farming with organic crops", "Teaching and healthcare"], "Aromatic amines used in dye, textile, rubber and printing work are absorbed, excreted in urine and damage the bladder lining while urine sits there. Office work or healthcare don't carry that chemical exposure."),
    Q("Which drug raises bladder cancer risk?", "Cyclophosphamide", ["Metformin", "Lisinopril", "Amoxicillin"], "Cyclophosphamide's metabolite acrolein irritates the bladder lining, causing hemorrhagic cystitis and raising bladder cancer risk (standard teaching for acrolein). Metformin, lisinopril and amoxicillin have no such effect."),
    Q("Infection that raises bladder cancer risk?", "Schistosomiasis", ["Mumps", "Hepatitis A", "Influenza"], "Chronic schistosome infection inflames the bladder and leads to squamous cell cancer. Mumps affects the testes."),
    Q("Other bladder cancer risks besides tobacco and chemicals?", "Chronic bladder infection and analgesic abuse", ["Regular exercise and fruit intake", "Light alcohol use", "Vasectomy"], "Chronic irritation from repeated bladder infections or catheters, and long-term analgesic overuse, are on the lecture's risk list besides tobacco and chemicals. Exercise and fruit are protective if anything, not risks.")
  ]);

  Review.lo(G, 14, [
    Q("Classic bladder cancer presentation?", "Painless hematuria", ["Painful hematuria with flank colic", "Fever and rigors", "Testicular mass"], "Painless gross or microscopic hematuria is the hallmark. Painful hematuria with colic suggests a stone."),
    Q("Other bladder cancer symptoms?", "Intermittent irritative voiding (frequency, urgency, dysuria)", ["Constant severe flank pain radiating to the groin", "Weight gain, edema and foamy urine", "Gynecomastia and a painless testicular lump"], "Tumors (especially carcinoma in situ) irritate the bladder, mimicking UTI. That's why persistent symptoms with negative cultures need work-up."),
    Q("Exam findings in bladder cancer?", "Usually normal", ["Always a palpable mass", "Always CVA tenderness", "Always an enlarged prostate"], "Most bladder cancers are found before they're big enough to feel. A normal exam doesn't rule it out."),
    Q("Differential for painless hematuria?", "UTI, stones, BPH, prostatitis, renal cancer", ["Asthma, eczema, migraine", "Hypothyroidism and anemia", "Gout and osteoarthritis"], "These all cause blood in the urine. Bladder cancer must be excluded in older smokers even when another cause seems likely."),
    Q("62-year-old smoker with painless gross hematuria, negative urine culture. Concern?", "Bladder cancer", ["Kidney stone", "Acute pyelonephritis", "Testicular torsion"], "Painless hematuria in an older smoker with no infection is bladder cancer until proven otherwise. Stones hurt.")
  ]);

  Review.lo(G, 15, [
    Q("First lab in suspected bladder cancer?", "Urinalysis (RBCs, rule out UTI)", ["Serum PSA and DRE", "Serum AFP and beta-hCG", "Serum calcium and PTH"], "UA confirms blood and looks for infection, which would change the plan. PSA and AFP are prostate and testis markers."),
    Q("Urine cytology characteristics?", "Poor sensitivity, good specificity", ["High sensitivity, poor specificity", "Perfect for screening everyone", "Useless in bladder cancer"], "A positive cytology is meaningful, but a negative one can miss low-grade tumors. It never replaces cystoscopy."),
    Q("Gold standard for diagnosing bladder cancer?", "Cystoscopy", ["Urine cytology", "Renal ultrasound", "Plain KUB film"], "Looking directly at the bladder lining finds and samples tumors. Cytology misses many."),
    Q("What does TURBT do?", "Removes visible tumor for diagnosis and treatment", ["Removes the entire bladder and nodes", "Removes the prostate through the urethra", "Places a ureteral stent to drain the kidney"], "Transurethral resection gives tissue for type, grade and depth (muscle invasion), and removes the tumor. Cystectomy removes the bladder."),
    Q("Most important thing TURBT tells you?", "Whether the tumor invades the muscle layer", ["Whether PSA is high", "Whether the kidney is enlarged", "Whether AFP is elevated"], "Muscle invasion divides NMIBC from MIBC, which have very different treatments. The resection must include muscle to answer this."),
    Q("Role of CT urography in bladder cancer?", "Evaluates the upper tract for a second primary", ["Replaces cystoscopy", "Screens for testicular cancer", "Measures bladder pressure"], "Urothelium lines the renal pelvis and ureters too, so a second tumor can be present upstream. CT urography images the whole tract."),
    Q("Which test is no longer used for upper-tract imaging?", "Intravenous pyelogram (IVP)", ["CT urography", "CT with and without contrast", "MRI urography"], "The intravenous pyelogram (IVP) has been replaced by CT urography, which shows the upper tract and the kidney itself more accurately. CT and MRI urography are the current options.")
  ]);

  Review.lo(G, 16, [
    Q("What separates NMIBC from MIBC?", "Invasion of the muscle layer (detrusor)", ["Tumor color on cystoscopy", "Patient age", "Presence of hematuria"], "Muscle invasion means the tumor can reach vessels and nodes. NMIBC is confined to the lining and lamina propria."),
    Q("After TURBT for NMIBC, what does every patient get?", "A single post-op intravesical chemo instillation", ["Radical cystectomy within a month", "Systemic cisplatin-based chemo", "Androgen deprivation therapy"], "One dose of chemo instilled into the bladder right after resection lowers recurrence. Cystectomy is only for high-risk cases."),
    Q("After the single instillation, NMIBC care is?", "Risk-stratified further intravesical therapy or cystectomy, plus surveillance", ["Discharge with no further cystoscopy needed", "Systemic chemotherapy and radiation for everyone", "Nephrectomy to remove the upper tract"], "After TURBT and the single chemo instillation, higher-risk tumors get more intravesical therapy (or cystectomy), and everyone needs ongoing cystoscopy because recurrence is common. Discharging without follow-up misses recurrences, and systemic chemo is for muscle-invasive disease."),
    Q("Why is NMIBC surveillance lifelong?", "Recurrence is common", ["It always spreads to bone", "It always becomes Wilms", "Surveillance is not needed"], "Bladder cancers often recur elsewhere in the bladder lining. Regular cystoscopy catches them early.")
  ]);

  Review.lo(G, 17, [
    Q("Why does MIBC need extra work-up?", "It can spread to nodes and distant sites", ["It is always benign", "It never spreads", "It only affects the kidney"], "Once in muscle, cancer reaches lymphatics and blood vessels. Staging looks for that spread."),
    Q("Additional imaging for MIBC?", "Chest imaging for lung mets, then bone scan or PET as needed", ["Scrotal ultrasound and testicular tumor markers", "Mammogram and pelvic ultrasound", "Echocardiogram and carotid Doppler"], "Muscle-invasive bladder cancer can spread to the lungs, so chest imaging is added, with a bone scan or PET when symptoms or labs suggest wider spread. Scrotal ultrasound and tumor markers are for testicular cancer."),
    Q("Treatment of MIBC?", "Neoadjuvant chemo then radical cystectomy", ["TURBT alone with yearly cystoscopy", "A single intravesical instillation", "Observation with urine cytology"], "Chemo first treats microscopic spread, then the bladder is removed. TURBT alone is not enough once muscle is invaded."),
    Q("Metastatic bladder cancer treatment?", "Chemotherapy and immunotherapy", ["Radical cystectomy alone", "Intravesical BCG alone", "Partial nephrectomy"], "Systemic disease needs systemic therapy. Local treatments don't reach metastases."),
    Q("TURBT shows tumor into the detrusor. Next?", "Staging imaging, then neoadjuvant chemo and cystectomy", ["One intravesical instillation and surveillance", "Repeat cytology in a year", "Nephrectomy"], "Detrusor invasion means MIBC, which needs staging and definitive therapy. The single instillation plan is for NMIBC.")
  ]);

  Review.lo(G, 18, [
    Q("Most common penile cancer type?", "Squamous cell carcinoma", ["Adenocarcinoma", "Transitional cell carcinoma", "Melanoma"], "Penile skin is squamous epithelium, so most cancers are SCC. HPV drives many of them."),
    Q("Where is penile cancer more common?", "Resource-limited countries", ["The United States", "Western Europe", "Japan and Korea"], "Penile cancer is rare in the US and more common in resource-limited countries, where HPV vaccination, circumcision and hygiene access are limited. Those risk factors explain the geographic gap."),
    Q("Usual age of penile cancer?", "Over 60", ["Under 20", "20-30", "Infancy"], "It mostly affects older men. Young men with a scrotal mass suggest testicular cancer instead."),
    Q("Penile cancer by race/ethnicity?", "Similar in Black and white; higher in Hispanic men", ["Highest in white men; rare in others", "Highest in Asian men; rare in others", "Seen almost only in Black men"], "The lecture notes similar penile cancer rates in Black and white men and a higher rate in Hispanic men. It isn't concentrated in any single group the way the wrong choices suggest.")
  ]);

  Review.lo(G, 19, [
    Q("Penile cancer risk factors?", "HPV/genital warts, phimosis, tobacco, obesity", ["Circumcision and vaccination", "Regular exercise", "Vasectomy"], "HPV infection, chronic inflammation under a tight foreskin, smoking and obesity raise risk; HIV possibly too. Circumcision and HPV vaccination lower it."),
    Q("Why does phimosis raise penile cancer risk?", "Chronic inflammation and retained smegma under the foreskin", ["It lowers testosterone", "It blocks urine flow to the kidney", "It causes testicular torsion"], "A non-retractable foreskin traps secretions and causes chronic inflammation. That irritation promotes cancer."),
    Q("Classic penile cancer presentation?", "Painless lump or non-healing ulcer on the glans", ["Painful scrotal swelling", "Flank pain and hematuria", "Urethral discharge with fever"], "Most start as a painless lesion on the glans or foreskin and are found early. Some present with inguinal nodes."),
    Q("Penile cancer is usually found?", "Early", ["Only after metastasis", "Only at autopsy", "Never during life"], "The lesion is visible, so most men present at an early stage. Embarrassment can still delay care.")
  ]);

  Review.lo(G, 20, [
    Q("Penile lesion with signs of infection. First step?", "Treat the infection first", ["Biopsy immediately", "Total penectomy", "CT chest"], "Infection can mimic or hide cancer, so treat it first. Biopsy if it persists."),
    Q("When to biopsy a penile lesion?", "No infection signs, or still present after 6 weeks", ["Only after 2 years", "Never; diagnose by sight", "Only if inguinal nodes are huge"], "Biopsy a penile lesion that shows no signs of infection, or one that is still there after about 6 weeks of treatment, because persistence suggests cancer. Waiting years or diagnosing by sight delays the diagnosis."),
    Q("Penile biopsy types?", "Incisional (punch, shave) or excisional", ["Needle core through the urethra", "Bone marrow biopsy", "Testicular biopsy"], "Penile lesions are sampled by incisional biopsy (punch or shave) for larger lesions or excisional biopsy for small ones. A needle through the urethra or a marrow biopsy doesn't sample the lesion."),
    Q("Penile cancer with palpable inguinal nodes. Next?", "Fine-needle aspiration of the nodes", ["CT only", "No evaluation", "Testicular ultrasound"], "Palpable nodes can be sampled directly to confirm spread. CT is for men without palpable nodes."),
    Q("Penile cancer without palpable nodes. Node evaluation?", "CT", ["FNA of normal skin", "Bone scan", "Nothing ever"], "When the groin nodes aren't palpable, CT can find enlarged nodes you can't feel. A bone scan looks for distant spread, not nodes, and doing nothing risks missing node disease.")
  ]);

  Review.lo(G, 21, [
    Q("Small, low-risk penile cancer. Management?", "Organ-preserving: excision, laser, local radiation, partial penectomy", ["Total penectomy in every case regardless of size", "Systemic chemotherapy only, no local treatment", "Observation only with a recheck in a year"], "Small low-risk tumors can be removed while saving the penis. Total penectomy is for larger tumors."),
    Q("Larger, higher-risk penile cancer. Management?", "Total penectomy", ["Laser ablation only", "Topical cream", "Observation"], "Larger, higher-risk penile cancers need complete removal by total penectomy to control the tumor. Laser ablation and topical cream are only for small, superficial lesions."),
    Q("Invasive penile cancer with positive nodes. Add?", "Chemotherapy and/or radiation", ["Intravesical BCG", "Androgen deprivation", "Nothing more"], "Node-positive penile cancer has spread beyond the penis, so chemotherapy and/or radiation are added to surgery. BCG treats bladder cancer, and androgen deprivation treats prostate cancer.")
  ]);
})();
