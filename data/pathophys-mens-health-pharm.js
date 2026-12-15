/* Pathophysiology list: Men's Health & Pharmacology (Palmer). Names only for now; see data/pathophys.js. */
Pathophys.lecture("mens-health-pharm", {
  by: "Palmer",
  deck: "Men's Health with Pharm deck: hypogonadism (the UpToDate cause tables on slides 8 and 10), sexual dysfunction and ED",
  groups: [
    Pathophys.G("Hypogonadism", [
      ["Male hypogonadism"],
      ["Primary hypogonadism", "testis failure, high LH and FSH"],
      ["Secondary hypogonadism", "hypothalamus or pituitary, low or normal LH and FSH"],
      ["Prepubertal-onset hypogonadism", "eunuchoid proportions, failed puberty"],
      ["Adult-onset hypogonadism", "after puberty"],
      ["Low testosterone in the older man"]
    ]),
    Pathophys.G("Causes of primary hypogonadism", [
      ["Klinefelter syndrome", "47,XXY, bolded congenital cause"],
      ["Other chromosomal abnormalities"],
      ["Cryptorchidism"],
      ["Varicocele"],
      ["Myotonic dystrophy"],
      ["LH and FSH receptor mutations"],
      ["Disorders of androgen synthesis"],
      ["Mumps orchitis"],
      ["HIV/AIDS"],
      ["Testicular trauma"],
      ["Testicular torsion"],
      ["Orchiectomy"],
      ["Radiation or chemotherapy damage to the testis"],
      ["Drug-induced primary hypogonadism", "glucocorticoids, ketoconazole"],
      ["Autoimmune testicular damage"],
      ["Chronic systemic illness", "cirrhosis, chronic kidney disease, AIDS"],
      ["Nutritional deficiency"]
    ]),
    Pathophys.G("Causes of secondary hypogonadism", [
      ["Constitutional delay of growth and puberty", "most common congenital cause"],
      ["Isolated GnRH deficiency"],
      ["Kallmann syndrome", "GnRH deficiency with anosmia"],
      ["Prader-Willi syndrome"],
      ["Laurence-Moon-Biedl syndrome"],
      ["Pituitary adenoma"],
      ["Craniopharyngioma and other sellar tumors"],
      ["Hyperprolactinemia"],
      ["Hemochromatosis"],
      ["Granulomatous and infiltrative disease", "histiocytosis"],
      ["Head trauma"],
      ["Pituitary apoplexy"],
      ["Functional gonadotropin deficiency", "acute illness, malnutrition, anorexia nervosa"],
      ["Cushing's disease"],
      ["Hypothyroidism"],
      ["Obesity and type 2 diabetes"],
      ["Opioid-induced hypogonadism"],
      ["Post-anabolic steroid hypogonadism", "post-androgen abuse"]
    ]),
    Pathophys.G("Testosterone therapy problems", [
      ["Erythrocytosis", "hematocrit over 50%"],
      ["Gynecomastia"],
      ["Worsened sleep apnea"],
      ["Secondary testosterone exposure in children", "gel transfer, boxed warning"],
      ["Pulmonary oil microembolism", "POME, long-acting injection"],
      ["Venous thromboembolism"],
      ["Prostate cancer", "contraindication"],
      ["Breast cancer", "contraindication"],
      ["Uncontrolled heart failure", "contraindication"]
    ]),
    Pathophys.G("Sexual dysfunction", [
      ["Erectile dysfunction"],
      ["Vasculogenic erectile dysfunction"],
      ["Neurogenic erectile dysfunction"],
      ["Psychogenic erectile dysfunction"],
      ["Hormonal (endocrine) erectile dysfunction"],
      ["Drug-induced erectile dysfunction"],
      ["Venous leak"],
      ["Peyronie disease"],
      ["Cavernous fibrosis"],
      ["Penile fracture"],
      ["Decreased libido"],
      ["Premature ejaculation"],
      ["Delayed ejaculation"],
      ["Anejaculation"],
      ["Retrograde ejaculation"],
      ["Obstructive azoospermia"]
    ]),
    Pathophys.G("ED treatment complications", [
      ["PDE-5 inhibitor and nitrate hypotension"],
      ["Priapism", "from injected alprostadil"],
      ["Penile plaques and fibrosis at injection sites"],
      ["Penile prosthesis infection"]
    ])
  ]
});
