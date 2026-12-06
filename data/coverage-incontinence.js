/* Coverage map: Incontinence (Palmer, "Urologic conditions with Pharm", slides 1-50). Objectives verbatim;
   sub-objectives = exam-testable points. No doses or statistics. Only append sub-objectives (ids are progress keys). */
(function () {
  "use strict";
  var O = QuestionsHub.O, U = QuestionsHub.U;
  QuestionsHub.lecture({
    id: "incontinence", title: "Incontinence", short: "Incontinence", by: "Palmer",
    decks: { "": "urology-disorders" },
    objectives: [
      O(1, "Be able to recall and recognize the risk factors and most common causes of incontinence for both males and females.", [
        U(1, "Female risk factors: vaginal delivery, obesity, age, family history (especially urgency incontinence)", "4-5"),
        U(2, "Male risk factors: prostatectomy, pelvic radiation, BPH, sleep apnea, age", "6"),
        U(3, "Continence needs bladder storage plus urethral closure; the four types (stress, urgency, overflow, mixed)", "7, 16"),
        U(4, "Stress incontinence: leaks with abdominal pressure; women from urethral hypermobility or intrinsic sphincter deficiency; men most often after radical prostatectomy", "8"),
        U(5, "Urgency incontinence: detrusor overactivity, sudden urge with leak, more common with age; rule out UTI", "9-10"),
        U(6, "Overactive bladder is urgency with or without incontinence", "11")
      ]),
      O(2, "Recognize the requirements and proper times to complete a pelvic exam on a female with incontinence.", [
        U(1, "Typical symptoms can be treated without a pelvic exam", "24"),
        U(2, "Pelvic exam when symptoms are atypical, the diagnosis is uncertain or treatment failed; look for prolapse", "24"),
        U(3, "Detailed neurologic exam with sudden onset or neurologic symptoms", "24")
      ]),
      O(3, "List the most common medications associated with urinary retention and urinary leakage and how those incorporate into urologic condition management.", [
        U(1, "Alpha agonists (pseudoephedrine) tighten the outlet and cause retention", "20"),
        U(2, "Anticholinergic drugs (antihistamines, TCAs, antipsychotics), opioids and benzodiazepines cause retention", "20-21"),
        U(3, "Diuretics and caffeine increase volume and urgency; alpha-blockers can cause stress leaks in women", "21-22"),
        U(4, "Review and adjust offending drugs before adding treatment", "19-22, 49")
      ]),
      O(4, "Indicate an understanding of the reasons to refer an incontinent patient to a specialist.", [
        U(1, "Men: abnormal PSA or DRE, pelvic pain, hematuria", "28"),
        U(2, "Women: recurrent UTIs, prolapse past the hymen, prior pelvic surgery or radiation", "29"),
        U(3, "Elevated PVR and suspected overflow (especially with neurologic disease or diabetes)", "30")
      ]),
      O(5, "Recognize the clinical manifestations and physical exam findings of incontinence and be able to formulate a workup (labs/imaging), diagnosis, and treatment plan when given a clinical vignette. This includes knowledge of when to refer.", [
        U(1, "Screening questions and the bladder diary sort stress from urgency", "18-19"),
        U(2, "Exam focus: abdomen, neuro, GU; DRE in men; foreskin in uncircumcised men", "23"),
        U(3, "UA for everyone; renal function and cytology when indicated", "25"),
        U(4, "Bladder stress test confirms stress leaks; PVR when retention is possible; urodynamics not routine; Q-tip over 30 degrees", "26-27"),
        U(5, "Nonpharmacologic care: weight loss, bladder training, constipation treatment, vaginal estrogen, Kegels", "31-32"),
        U(6, "Pessary for stress leaks and prolapse", "33-34"),
        U(7, "No FDA-approved stress drug; duloxetine off label with depression; alpha agonists no longer recommended", "35"),
        U(8, "Male stress options: bulking (mild), perineal sling (moderate or poor dexterity), artificial urinary sphincter (severe or radiation)", "36-37"),
        U(9, "Female stress surgery: mid-urethral sling (after childbearing), bladder neck sling backup, bulking", "38-39")
      ]),
      O(6, "Recognize the method of action, adverse effects, and contraindications for anti-muscarinic and Mirabegron and be able to distinguish the differences between various anti-muscarinic effects.", [
        U(1, "Urgency ladder: behavior, then antimuscarinic or mirabegron, then Botox/PTNS/sacral neuromodulation, then indwelling catheter", "40, 48"),
        U(2, "Antimuscarinic names and brands: oxybutynin (Ditropan, Oxytrol), tolterodine (Detrol), trospium (Sanctura), fesoterodine (Toviaz), darifenacin (Enablex), solifenacin (Vesicare)", "41"),
        U(3, "Antimuscarinic mechanism (M3 blockade) and anticholinergic side effects", "42-43"),
        U(4, "Contraindications: uncontrolled tachyarrhythmia, myasthenia gravis, gastric retention, narrow-angle glaucoma; dementia risk", "44"),
        U(5, "Oxybutynin patch: less dry mouth, itching, OTC", "44"),
        U(6, "Solifenacin and tolterodine prolong QT; trospium renal adjustment only", "45"),
        U(7, "Mirabegron: beta-3 agonist; raises blood pressure; follow up 4-6 weeks, full effect 4-12 weeks", "46-47"),
        U(8, "Botox needs willingness to self-catheterize", "40, 48")
      ]),
      O(7, "Recognize the presenting symptoms for overflow incontinence and be able to order proper workup.", [
        U(1, "Overflow presentation: dribbling, weak stream, incomplete emptying; can mimic stress or urgency", "12"),
        U(2, "Work-up centers on a PVR (and renal function)", "26, 30")
      ]),
      O(8, "Recall the conditions associated with detrusor underactivity and bladder outlet obstruction causing overflow incontinence.", [
        U(1, "Detrusor underactivity: diabetic and other neuropathies, spinal conditions, drugs", "13"),
        U(2, "Outlet obstruction: BPH and stricture in men; prolapse and prior incontinence surgery in women", "14-15"),
        U(3, "Treat overflow by relieving obstruction or stopping drugs and catheterizing for underactivity", "49")
      ]),
      O(9, "Given a clinical vignette, identify mixed incontinence and how best to treat the dominant symptoms.", [
        U(1, "Mixed incontinence = stress plus urgency leaks", "17"),
        U(2, "Treat the most bothersome component first; slings work less well in mixed", "50")
      ]),
      O(10, "Recognize the different medications that can impact bladder function, per the PowerPoint listed medications which are based on provided UpToDate chart, and how they impact bladder function.", [
        U(1, "Allergy, analgesic and anticholinergic drugs on the chart and their effects", "20"),
        U(2, "Cardiology, psychiatric and other drugs on the chart (tamsulosin, duloxetine, diuretics, antiarrhythmics, antiparkinson drugs)", "21-22"),
        U(3, "Oral estrogen worsens continence; caffeine increases detrusor activity", "22")
      ])
    ]
  });
})();
