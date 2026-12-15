/* Pathophysiology list: GU Procedures (Gardner). Names only for now; see data/pathophys.js. */
Pathophys.lecture("gu-procedures", {
  by: "Gardner",
  deck: "Urologic Procedures deck: what each procedure is for (indications), when not to do it, and what goes wrong",
  groups: [
    Pathophys.G("Why patients get catheters and drains", [
      ["Urinary retention"],
      ["Bladder outlet obstruction"],
      ["Gross hematuria with clots", "continuous bladder irrigation"],
      ["Urinary incontinence after failed treatment"],
      ["Immobilized patient", "stroke, pelvic fracture"],
      ["Ureteral obstruction", "stone, tumor, pregnancy, abscess, retroperitoneal fibrosis"],
      ["Hydronephrosis"],
      ["Bladder removal for cancer", "radical cystectomy, ileal conduit"]
    ]),
    Pathophys.G("Catheter problems and contraindications", [
      ["Urethral injury", "pelvic trauma, blood at the meatus"],
      ["Urethral stricture"],
      ["Catheter-associated urinary tract infection", "most common complication"],
      ["Catheter obstruction"],
      ["Catheter-related bleeding"],
      ["Bacteremia and urosepsis after nephrostomy"],
      ["Bleeding after nephrostomy or kidney biopsy"],
      ["Chronic bacteriuria with an ileal conduit"]
    ]),
    Pathophys.G("What the tests and scopes find", [
      ["Vesicoureteral reflux", "VCUG"],
      ["Reflux nephropathy with hydronephrosis"],
      ["Bladder diverticula"],
      ["Urethral diverticula"],
      ["Bladder stones"],
      ["Bladder tumors and polyps"],
      ["Renal artery stenosis", "renal Lasix scan: perfusion"],
      ["Urinary obstruction on renal scan", "no washout"],
      ["Chronic kidney disease and renal scarring"]
    ]),
    Pathophys.G("Why biopsy the kidney (and when not to)", [
      ["Unexplained proteinuria"],
      ["Idiopathic nephrotic syndrome"],
      ["Acute nephritic syndrome"],
      ["Unexplained acute kidney injury"],
      ["Kidney involvement of systemic disease", "SLE, RA, amyloidosis, multiple myeloma"],
      ["Bleeding diathesis", "contraindication"],
      ["Multiple bilateral kidney cysts", "contraindication"],
      ["Kidney tumor", "contraindication"],
      ["Skin or kidney infection", "contraindication"],
      ["Small echogenic kidneys", "irreversible disease, contraindication"]
    ])
  ]
});
