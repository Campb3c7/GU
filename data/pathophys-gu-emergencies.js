/* Pathophysiology list: GU Emergencies (Marriott). Core diseases only (114 across the course); see data/pathophys.js. */
Pathophys.lecture("gu-emergencies", {
  by: "Marriott",
  deck: "Genitourinary Emergencies deck (slide 2 lists every emergency; each one's differential adds more)",
  groups: [
    Pathophys.G("Scrotum and testis", [
      ["Testicular torsion"],
      ["Torsion of the appendix testis","blue dot sign"],
      ["Scrotal abscess"],
      ["Fournier's gangrene"],
      ["Orchitis"],
      ["Epididymitis"],
      ["Hydrocele"],
      ["Varicocele"],
      ["Spermatocele"],
      ["Scrotal edema"]
    ]),
    Pathophys.G("Prostate and urethra", [
      ["Acute bacterial prostatitis"],
      ["Urethritis","gonorrhea, chlamydia"]
    ]),
    Pathophys.G("Foreskin and glans", [
      ["Phimosis"],
      ["Paraphimosis"],
      ["Balanitis and balanoposthitis"]
    ]),
    Pathophys.G("Injuries and constriction", [
      ["Hair tourniquet"],
      ["Zipper injury"],
      ["Penile fracture"],
      ["Urethral rupture","incl. straddle injury"],
      ["GU foreign bodies"]
    ]),
    Pathophys.G("Penis, semen and retention", [
      ["Priapism"],
      ["Hematospermia"],
      ["Acute urinary retention"]
    ]),
    Pathophys.G("Hernias", [
      ["Groin hernias","indirect, direct, femoral; incarcerated and strangulated"]
    ])
  ]
});
