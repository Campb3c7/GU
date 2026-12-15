/* Pathophysiology list: GU History & Physical (Marriott). Core diseases only (114 across the course); see data/pathophys.js. */
Pathophys.lecture("gu-history-physical", {
  by: "Marriott",
  deck: "GU H&P deck: the 'may indicate' lists for each symptom and the abnormal exam findings",
  groups: [
    Pathophys.G("Congenital findings", [
      ["Hypospadias"],
      ["Epispadias"],
      ["Cryptorchidism","undescended testis"]
    ]),
    Pathophys.G("Genital infections seen on exam", [
      ["Syphilis","chancre"],
      ["Genital herpes"],
      ["Genital warts","condylomata acuminata"]
    ]),
    Pathophys.G("Anus and rectum", [
      ["Hemorrhoids"],
      ["Anal fissure"],
      ["Perianal abscess and anal fistula"]
    ])
  ]
});
