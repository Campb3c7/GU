/* Pathophysiology list: Benign Prostatic Hyperplasia (Palmer, Urologic Conditions with Pharm deck slides 62-118). Names only for now; see data/pathophys.js. */
Pathophys.lecture("bph", {
  by: "Palmer",
  deck: "Urologic Conditions with Pharm deck, BPH slides",
  groups: [
    Pathophys.G("BPH", [
      ["Benign prostatic hyperplasia"],
      ["Lower urinary tract symptoms", "voiding and storage"],
      ["Median lobe enlargement", "surgery preferred"],
      ["Drug-induced LUTS", "alpha agonists, anticholinergics, diuretics, alcohol"]
    ]),
    Pathophys.G("Complications of BPH", [
      ["Acute urinary retention"],
      ["Recurrent urinary tract infections"],
      ["Hydronephrosis"],
      ["Kidney failure from obstruction"],
      ["Bladder stones"],
      ["Hematuria from BPH"]
    ]),
    Pathophys.G("BPH look-alikes", [
      ["Urethral stricture"],
      ["Bladder neck contracture"],
      ["Prostate cancer"],
      ["Acute prostatitis"],
      ["Urinary tract infection"],
      ["Neurogenic bladder", "multiple sclerosis"],
      ["Bladder cancer"]
    ]),
    Pathophys.G("Treatment complications", [
      ["Intraoperative floppy iris syndrome", "tamsulosin"],
      ["Orthostatic hypotension from alpha blockers"],
      ["Sexual side effects of 5-alpha reductase inhibitors"],
      ["Retrograde ejaculation", "after TURP"],
      ["TURP syndrome", "post-prostatectomy syndrome"],
      ["Urethral stricture after TURP"],
      ["Incontinence after prostate surgery"],
      ["Bleeding after TURP"]
    ])
  ]
});
