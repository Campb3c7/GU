/* Question rounds (Anna, 2026-12-13): Chronic Urinary Retention, Round 1 (batch r1). From the Urology Disorders
   deck (Palmer). No doses or statistics; PVR cutoffs are tested. Only append questions. */
(function () {
  "use strict";
  var Q = QuestionsHub.Q;
  function C(s, p, a, w, y) { return Q(s, p, a, w, y, "Case"); }
  function T(s, p, a, w, y) { return Q(s, p, a, w, y, "Treatment"); }
  function W(s, p, a, w, y) { return Q(s, p, a, w, y, "Workup"); }
  function F(s, p, a, w, y) { return Q(s, p, a, w, y, "Fact"); }
  function M(s, p, a, w, y) { return Q(s, p, a, w, y, "Mechanism"); }
  var L = "chronic-urinary-retention";

  QuestionsHub.add(L, "r1", [
    M(["o1-1"], "What are the two main causes of chronic urinary retention?",
      "Detrusor underactivity and bladder outlet obstruction", ["Detrusor overactivity and sphincter weakness", "Kidney failure and dehydration", "UTI and stones only"],
      "Normal voiding needs a detrusor that contracts and an outlet that opens. Retention means one of those fails: a weak bladder or a blocked outlet."),
    C(["o1-2"], "An older woman taking meclizine for vertigo and an inhaled anticholinergic for COPD develops retention. Why?",
      "Anticholinergic drugs weaken detrusor contraction", ["Both drugs tighten the urethra", "They cause kidney stones", "They increase urine production"],
      "Anticholinergic effects from vertigo drugs, bronchodilators and others blunt the detrusor. Neurologic disease and diabetes are other risks for detrusor underactivity."),
    C(["o1-3"], "A woman with large uterine fibroids and chronic constipation has incomplete emptying. What type of obstruction is this?",
      "Anatomic compression of the outlet", ["Functional obstruction", "Detrusor underactivity", "Intrinsic urethral stricture"],
      "Fibroids and stool compress the bladder neck or urethra from outside. Prolapse and BPH distort the outlet, and strictures or diverticula are intrinsic causes."),
    W(["o1-4"], "How is a functional (non-anatomic) bladder outlet obstruction diagnosed?",
      "Urodynamic testing", ["A renal ultrasound", "A urinalysis", "Physical exam alone"],
      "Functional obstruction, such as a sphincter that won't relax, has no visible blockage, so only pressure-flow urodynamics show it."),
    C(["o2-1"], "A woman has a slow, intermittent stream, needs to press on her lower abdomen to void and never feels empty, but has no pain. What is most likely?",
      "Chronic urinary retention", ["Acute urinary retention", "Cystitis", "Interstitial cystitis"],
      "Chronic retention is typically painless, with a slow or intermittent stream, incomplete emptying, splinting and sometimes overflow leaks. Acute retention is painful."),
    F(["o2-2"], "How does the AUA define chronic urinary retention?",
      "PVR over 300 mL on two occasions at least 6 months apart", ["Any PVR over 50 mL once", "PVR over 100 mL on one occasion", "Inability to void for 24 hours"],
      "The AUA uses a PVR over 300 mL measured twice over 6 months. A normal PVR is 50-100 mL, over 200 is abnormal, and 100-200 needs clinical correlation."),
    W(["o2-2"], "A man's PVR is 150 mL. How should it be interpreted?",
      "It needs clinical correlation", ["It is normal", "It meets the AUA definition of chronic retention", "It requires emergency catheterization"],
      "PVRs of 100-200 mL are a gray zone that depends on symptoms and the rest of the work-up. Over 200 is abnormal, and over 300 twice over 6 months meets the AUA definition."),
    W(["o2-3"], "How should a PVR be measured to be accurate?",
      "Within 10 minutes of voiding, and repeated", ["An hour after voiding, once", "Before voiding", "Only by CT"],
      "The bladder refills quickly, so the PVR should be measured within 10 minutes and repeated to confirm. Bladder scanners are less accurate in obesity. UA, culture and a renal ultrasound (if upper tract concern) round out the work-up."),
    T(["o2-4"], "A woman with chronic retention has a large prolapse and a UTI. What should be done in the office before referral?",
      "Treat the UTI and fit a pessary, then refer", ["Start bethanechol and stop there", "Place a permanent suprapubic catheter", "Order a CT and wait"],
      "Treatable causes found in the office (infection, prolapse) are treated first. Then she's referred to urology."),
    T(["o2-5"], "A capable man with chronic retention and rising bladder pressure needs drainage. What is preferred?",
      "Clean intermittent self-catheterization (CISC)", ["An indwelling Foley for life", "No drainage; observe", "Bethanechol alone"],
      "Retention is treated by draining the bladder, with CISC preferred when the patient can do it. Observation is only for low-pressure retention without upper tract injury."),
    T(["o2-6"], "A man's retention is from detrusor underactivity. Which statement is correct?",
      "CISC is the mainstay; medications are ineffective, and urology may try sacral neuromodulation", ["Bethanechol cures it", "Tamsulosin cures it", "A TURP always fixes it"],
      "No drug reliably makes an underactive detrusor contract, so CISC is the mainstay and urology may try sacral neuromodulation. When obstruction is the cause, fixing it often resolves the retention."),
    M(["o3-1"], "Why can untreated chronic urinary retention damage the kidneys?",
      "Stagnant urine causes infection and high bladder pressure backs up into the upper tracts", ["Retained urine becomes toxic to the bladder wall only", "It causes hypertension that damages the kidneys", "It doesn't; retention is harmless"],
      "Stagnant urine is a setup for infection, and high bladder pressure is transmitted up the ureters, causing hydronephrosis. Both can impair renal function over time."),
    C(["o1-3", "o1-1"], "A man with a history of gonorrhea and urethral trauma has a slow stream and a large PVR. What is the likely cause?",
      "Intrinsic obstruction from a urethral stricture", ["Detrusor underactivity", "Functional obstruction", "Compression from constipation"],
      "Prior infection or trauma scars the urethra, causing an intrinsic obstruction. Strictures and diverticula are the intrinsic causes, unlike distortion or compression from outside.")
  ]);
})();
