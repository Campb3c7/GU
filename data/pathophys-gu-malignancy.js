/* Pathophysiology list: GU Malignancy (Wireman). Names only for now; see data/pathophys.js. */
Pathophys.lecture("gu-malignancy", {
  by: "Wireman",
  deck: "Malignancy of the GU System deck (kidney, bladder, penis, testis, prostate) plus the Case Studies deck",
  groups: [
    Pathophys.G("Kidney cancers", [
      ["Renal cell carcinoma"],
      ["Clear cell renal cell carcinoma", "75%, VHL"],
      ["Papillary renal cell carcinoma"],
      ["Chromophobe renal cell carcinoma"],
      ["Renal oncocytoma"],
      ["Urothelial carcinoma of the renal pelvis", "transitional cell"],
      ["Renal sarcoma"],
      ["Metastatic renal cell carcinoma"],
      ["Von Hippel-Lindau syndrome"],
      ["Stauffer syndrome", "liver dysfunction without liver mets"],
      ["Paraneoplastic syndromes of RCC", "erythrocytosis, hypercalcemia, Cushing syndrome, hypertension"],
      ["Wilms tumor", "nephroblastoma"],
      ["WAGR syndrome", "11p deletion"]
    ]),
    Pathophys.G("Bladder cancer", [
      ["Bladder cancer", "urothelial carcinoma"],
      ["Non-urothelial bladder cancer"],
      ["Non-muscle-invasive bladder cancer"],
      ["Bladder carcinoma in situ"],
      ["Muscle-invasive bladder cancer"],
      ["Metastatic bladder cancer"],
      ["Upper tract urothelial cancer", "second primary"],
      ["Schistosomiasis", "risk factor"],
      ["Chronic bladder infection", "risk factor"],
      ["Analgesic abuse", "risk factor"],
      ["Cyclophosphamide exposure", "risk factor"]
    ]),
    Pathophys.G("Penile cancer", [
      ["Penile cancer", "squamous cell carcinoma"],
      ["Invasive penile cancer with inguinal nodes"],
      ["HPV and genital warts", "risk factor"],
      ["Phimosis", "risk factor"],
      ["Infectious penile lesions", "treat first, then biopsy if not healed in 6 weeks"]
    ]),
    Pathophys.G("Testicular cancer", [
      ["Testicular cancer", "germ cell tumors"],
      ["Seminoma"],
      ["Nonseminoma"],
      ["Embryonal carcinoma"],
      ["Yolk sac tumor"],
      ["Choriocarcinoma"],
      ["Teratoma"],
      ["Advanced testicular cancer"],
      ["Cryptorchidism", "risk factor"],
      ["Hypospadias", "risk factor"],
      ["Klinefelter syndrome", "risk factor"],
      ["Down syndrome", "risk factor"],
      ["Peutz-Jeghers syndrome", "risk factor"],
      ["Gynecomastia", "uncommon sign"]
    ]),
    Pathophys.G("Testicular mass look-alikes", [
      ["Benign testicular cyst", "anechoic, no flow"],
      ["Epididymal cyst"],
      ["Spermatocele"],
      ["Hydrocele"],
      ["Varicocele"],
      ["Orchitis"],
      ["Epididymitis"],
      ["Inguinal hernia"],
      ["Testicular torsion"],
      ["Renal colic referred to the testis"],
      ["Sebaceous cyst of the scrotum"],
      ["Scrotal lipoma"]
    ]),
    Pathophys.G("Prostate cancer", [
      ["Prostate adenocarcinoma"],
      ["Localized low to intermediate risk prostate cancer", "Gleason 7 or less"],
      ["High-risk prostate cancer", "Gleason 8-10"],
      ["Metastatic prostate cancer", "bone"],
      ["Recurrent prostate cancer", "detectable PSA after prostatectomy"],
      ["Elevated PSA", "including on finasteride or dutasteride"],
      ["BRCA mutation", "risk factor"],
      ["Lynch syndrome", "risk factor"],
      ["Hematospermia", "occasional sign"]
    ])
  ]
});
