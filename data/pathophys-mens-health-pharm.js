/* Pathophysiology list: Men's Health & Pharmacology (Palmer). Core diseases only (114 across the course); see data/pathophys.js. */
Pathophys.lecture("mens-health-pharm", {
  by: "Palmer",
  deck: "Men's Health with Pharm deck: hypogonadism (the UpToDate cause tables on slides 8 and 10), sexual dysfunction and ED",
  groups: [
    Pathophys.G("Hypogonadism", [
      ["Hypogonadism","primary vs secondary, prepubertal vs adult onset"],
      ["Klinefelter syndrome","bolded congenital cause of primary hypogonadism"],
      ["Kallmann syndrome","most common congenital cause of secondary hypogonadism"]
    ]),
    Pathophys.G("Sexual dysfunction", [
      ["Erectile dysfunction","vascular, neurogenic, hormonal, psychogenic, drug causes"],
      ["Peyronie disease"],
      ["Ejaculatory disorders","premature, delayed and retrograde ejaculation; low libido"]
    ])
  ]
});
