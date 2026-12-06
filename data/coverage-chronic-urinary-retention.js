/* Coverage map: Chronic Urinary Retention (Palmer, "Urologic conditions with Pharm", slides 119-135). Objectives
   verbatim; sub-objectives = exam-testable points. Only append sub-objectives (ids are progress keys). */
(function () {
  "use strict";
  var O = QuestionsHub.O, U = QuestionsHub.U;
  QuestionsHub.lecture({
    id: "chronic-urinary-retention", title: "Chronic Urinary Retention", short: "Retention", by: "Palmer",
    decks: { "": "urology-disorders" },
    objectives: [
      O(1, "Recognize the factors that increase a patient’s risk for developing chronic urinary retention.", [
        U(1, "Two causes: detrusor underactivity and bladder outlet obstruction; normal voiding physiology", "120, 122"),
        U(2, "Detrusor underactivity risks: anticholinergic drugs (incl. vertigo drugs, bronchodilators), neurologic disease, diabetes", "123"),
        U(3, "Anatomic obstruction: distortion (prolapse, BPH), compression (fibroids, constipation), intrinsic (stricture, diverticulum)", "124, 126-127"),
        U(4, "Functional obstruction needs urodynamics to diagnose", "125")
      ]),
      O(2, "Given a clinical vignette, identify chronic urinary retention based on clinical presentation and the general retention treatment plan.", [
        U(1, "Presentation: painless, slow or intermittent stream, incomplete emptying, splinting, overflow", "128"),
        U(2, "AUA definition (PVR over 300 mL twice over 6 months); normal 50-100, over 200 abnormal, 100-200 correlate", "121"),
        U(3, "PVR within 10 minutes, repeat it, less accurate in obesity; UA and culture; renal ultrasound if upper tract concern", "130"),
        U(4, "Office next steps: treat found causes (UTI, pessary), then refer", "131"),
        U(5, "Treat the retention (catheterization; CISC if able; observation if low pressure and no upper tract injury) and the cause", "132-133"),
        U(6, "Detrusor underactivity: CISC, urology may try sacral neuromodulation; medications ineffective; fixing obstruction often resolves retention", "134-135")
      ]),
      O(3, "Recall the potential complications associated with chronic urinary retention.", [
        U(1, "Infection from stagnant urine and high bladder pressure lead to upper tract injury and impaired renal function", "129")
      ])
    ]
  });
})();
