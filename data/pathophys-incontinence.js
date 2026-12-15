/* Pathophysiology list: Incontinence (Palmer, Urologic Conditions with Pharm deck slides 1-50). Names only for now; see data/pathophys.js. */
Pathophys.lecture("incontinence", {
  by: "Palmer",
  deck: "Urologic Conditions with Pharm deck, incontinence slides",
  groups: [
    Pathophys.G("Types of incontinence", [
      ["Urinary incontinence"],
      ["Stress incontinence", "urethral hypermobility, intrinsic sphincter deficiency"],
      ["Stress incontinence after prostate surgery", "TURP, radical prostatectomy"],
      ["Urgency incontinence", "detrusor overactivity"],
      ["Overactive bladder"],
      ["Overflow incontinence", "incomplete emptying"],
      ["Mixed incontinence"],
      ["Functional incontinence"],
      ["Nocturnal enuresis from overflow", "men"]
    ]),
    Pathophys.G("Behind overflow incontinence", [
      ["Detrusor underactivity"],
      ["Bladder outlet obstruction"],
      ["Peripheral neuropathy", "diabetes, B12 deficiency, alcoholism"],
      ["Spinal cord disease", "multiple sclerosis, spinal stenosis"],
      ["Uterine fibroids"],
      ["Advanced pelvic organ prolapse"],
      ["Urethral overcorrection after pelvic floor surgery"],
      ["Urethral stricture"],
      ["Benign prostatic hyperplasia"],
      ["Uterine incarceration"]
    ]),
    Pathophys.G("Risk factors and related conditions", [
      ["Pelvic organ prolapse", "cystocele, rectocele, uterine prolapse"],
      ["Genitourinary syndrome of menopause", "vaginal atrophy"],
      ["Obesity"],
      ["Chronic cough"],
      ["Constipation"],
      ["Diabetes mellitus"],
      ["Stroke and neurologic disease"],
      ["Dementia and cognitive impairment"],
      ["Prostate disease"],
      ["Pelvic trauma"],
      ["Sleep apnea"]
    ]),
    Pathophys.G("Red flags that need a specialist", [
      ["Recurrent urinary tract infections"],
      ["Hematuria without infection"],
      ["Vesicovaginal fistula"],
      ["Urethral diverticulum"],
      ["Pelvic mass"],
      ["Abnormal prostate exam or elevated PSA"]
    ]),
    Pathophys.G("Drugs and the bladder", [
      ["Drug-induced urinary retention", "antihistamines, decongestants, opioids, benzodiazepines, antimuscarinics, TCAs"],
      ["Drug-induced urinary leakage", "alpha-1 blockers lower sphincter tone, diuretics"],
      ["Dementia risk with long-term antimuscarinics"]
    ])
  ]
});
