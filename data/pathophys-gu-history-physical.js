/* Pathophysiology list: GU History & Physical (Marriott). Names only for now; see data/pathophys.js. */
Pathophys.lecture("gu-history-physical", {
  by: "Marriott",
  deck: "GU H&P deck: the 'may indicate' lists for each symptom and the abnormal exam findings",
  groups: [
    Pathophys.G("Urinary symptoms point to", [
      ["Cystitis"],
      ["Urethritis"],
      ["Prostatitis"],
      ["Vulvovaginitis"],
      ["Bladder or urethral stones"],
      ["Urinary retention"],
      ["Urinary incontinence", "stress, urge, overflow, functional, mixed"],
      ["Benign prostatic hyperplasia"],
      ["Urethral stricture"],
      ["Uncontrolled diabetes", "polyuria and nocturia"],
      ["Decreased ADH secretion", "polyuria"],
      ["Dehydration", "oliguria"],
      ["Kidney failure", "oliguria"],
      ["GU tumors", "hematuria"]
    ]),
    Pathophys.G("Flank pain points to", [
      ["Pyelonephritis"],
      ["Ureteral stones"],
      ["Ureteral blood clots"]
    ]),
    Pathophys.G("STIs and penile lesions", [
      ["Gonococcal urethritis", "gonorrhea"],
      ["Disseminated gonorrhea", "rash, tenosynovitis, monoarthritis"],
      ["Nongonococcal urethritis", "chlamydia"],
      ["Syphilis", "chancre"],
      ["Genital herpes", "HSV"],
      ["Condylomata acuminata", "HPV, genital warts"],
      ["Trichomoniasis"],
      ["HIV"],
      ["Hepatitis B and C"],
      ["Penile carcinoma"],
      ["Scabies"],
      ["Pubic lice", "pediculosis pubis, crabs"],
      ["Fungal infection of the groin", "erythema and mild excoriation"]
    ]),
    Pathophys.G("Penis and foreskin", [
      ["Phimosis"],
      ["Paraphimosis"],
      ["Balanitis"],
      ["Balanoposthitis"],
      ["Hypospadias", "congenital, ventral meatus"],
      ["Epispadias", "congenital, dorsal meatus"],
      ["Peyronie disease"],
      ["Priapism"]
    ]),
    Pathophys.G("Scrotum, testes and cord", [
      ["Cryptorchidism", "undescended testicle"],
      ["Scrotal edema"],
      ["Epidermoid cysts of the scrotum"],
      ["Hydrocele"],
      ["Hydrocele of the spermatic cord"],
      ["Varicocele"],
      ["Testicular cancer"],
      ["Orchitis", "including mumps"],
      ["Acute epididymitis"],
      ["Testicular torsion"],
      ["Chronic infection of the vas deferens", "thickened, beaded vas"],
      ["Strangulated inguinal hernia"]
    ]),
    Pathophys.G("Groin hernias", [
      ["Direct inguinal hernia"],
      ["Indirect inguinal hernia"],
      ["Femoral hernia"]
    ]),
    Pathophys.G("Anus, rectum and prostate", [
      ["Hemorrhoids"],
      ["Perianal or perirectal abscess"],
      ["Anal fistula"],
      ["Anal skin tags"],
      ["Anal condylomas"],
      ["Anal fissure"],
      ["Pruritus ani"],
      ["Rectal cancer"],
      ["Sphincter laxity from S2-S4 cord lesions"],
      ["Prostate cancer", "hard prostate nodule on DRE"]
    ])
  ]
});
