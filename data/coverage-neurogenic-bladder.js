/* Coverage map: Neurogenic Bladder (Palmer, "Urologic conditions with Pharm", slides 51-61). Objective verbatim;
   sub-objectives = exam-testable points. Only append sub-objectives (ids are progress keys). */
(function () {
  "use strict";
  var O = QuestionsHub.O, U = QuestionsHub.U;
  QuestionsHub.lecture({
    id: "neurogenic-bladder", title: "Neurogenic Bladder", short: "Neurogenic bladder", by: "Palmer",
    decks: { "": "urology-disorders" },
    objectives: [
      O(1, "Recognize the types and symptoms of neurogenic bladder, the indicated workup, and the first-line treatment of neurogenic bladder.", [
        U(1, "Flaccid (high volume, low pressure) versus spastic (low volume, high pressure, involuntary contractions); central, peripheral or both", "52"),
        U(2, "History and symptoms: neurologic disorder, recurrent UTIs, leakage, retention, loss of fullness sensation", "53-54"),
        U(3, "Detrusor sphincter dyssynergia raises bladder pressure and can damage the upper tracts", "55"),
        U(4, "Exam: neuro exam; in SCI rectal sensation, tone and bulbocavernosus reflex", "56"),
        U(5, "Work-up: UA, culture, cytology, BUN/creatinine, PVR, cystoscopy; neurology for new onset without a cause", "57"),
        U(6, "First-line care: catheters (Foley mainstay, suprapubic in SCI, intermittent for young capable patients)", "58"),
        U(7, "Surgery by leak type, including bladder augmentation", "59"),
        U(8, "Drugs: anticholinergics, alpha agonists, bethanechol for hypotonic bladder, alpha-blockers, off-label TCAs", "60-61")
      ])
    ]
  });
})();
