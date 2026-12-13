/* Question rounds (Anna, 2026-12-13): Neurogenic Bladder, Round 1 (batch r1). From the Urology Disorders deck
   (Palmer). No doses or statistics; drugs by brand + generic. Only append questions. */
(function () {
  "use strict";
  var Q = QuestionsHub.Q;
  function C(s, p, a, w, y) { return Q(s, p, a, w, y, "Case"); }
  function T(s, p, a, w, y) { return Q(s, p, a, w, y, "Treatment"); }
  function W(s, p, a, w, y) { return Q(s, p, a, w, y, "Workup"); }
  function F(s, p, a, w, y) { return Q(s, p, a, w, y, "Fact"); }
  function M(s, p, a, w, y) { return Q(s, p, a, w, y, "Mechanism"); }
  var L = "neurogenic-bladder";

  QuestionsHub.add(L, "r1", [
    F(["o1-1"], "How does a flaccid neurogenic bladder differ from a spastic one?",
      "Flaccid is high volume, low pressure; spastic is low volume, high pressure", ["Flaccid is low volume, high pressure; spastic is high volume, low pressure", "Both are low volume and low pressure", "They differ only in the cause, not in pressure"],
      "A flaccid bladder can't contract, so it fills to large volumes at low pressure. A spastic bladder contracts involuntarily, so it holds little and builds high pressure."),
    C(["o1-1"], "A man with a cauda equina injury has a huge, painless bladder that doesn't contract. What type of neurogenic bladder is this?",
      "Flaccid (lower motor neuron)", ["Spastic (upper motor neuron)", "Normal bladder with BPH", "Overactive bladder"],
      "Damage to the sacral roots or peripheral nerves removes the signal to contract, giving a flaccid, high-volume bladder. Lesions above the sacral cord give a spastic bladder instead."),
    C(["o1-1", "o1-3"], "A woman with a cervical spinal cord injury has small, frequent involuntary voids. What type of neurogenic bladder is this?",
      "Spastic (upper motor neuron)", ["Flaccid (lower motor neuron)", "Overflow from BPH", "Stress incontinence"],
      "A lesion above the sacral cord leaves reflex detrusor contractions without brain control, so the bladder is small and high pressure. These patients are also at risk of detrusor sphincter dyssynergia."),
    C(["o1-2"], "A man with multiple sclerosis has had three UTIs this year, leaks, and says he no longer feels when his bladder is full. What should be suspected?",
      "Neurogenic bladder", ["Simple cystitis", "Kidney stones", "Prostate cancer"],
      "A neurologic disease plus recurrent UTIs, leakage, retention and loss of fullness sensation is the classic neurogenic bladder history. The UTIs come from incomplete emptying."),
    M(["o1-3"], "Why is detrusor sphincter dyssynergia dangerous?",
      "The bladder contracts against a closed sphincter, so high pressure can damage the kidneys", ["It causes the bladder to empty too fast", "It makes the bladder flaccid", "It only causes mild urgency"],
      "In DSD the detrusor and sphincter fire together, so pressure climbs with every contraction. That pressure backs up into the ureters and kidneys, causing hydronephrosis and renal damage."),
    W(["o1-4"], "In a patient with a spinal cord injury, which exam findings are part of evaluating neurogenic bladder?",
      "Rectal sensation, rectal tone and the bulbocavernosus reflex", ["Thyroid size", "Babinski only", "Pupil response"],
      "These test the sacral roots that also control the bladder. A neuro exam is part of every neurogenic bladder evaluation."),
    W(["o1-5"], "A 40-year-old has new neurogenic bladder symptoms with no known neurologic disease. Beyond urine studies, PVR and renal function, what is needed?",
      "A neurology referral to find the cause", ["Start oxybutynin and stop there", "A prostate biopsy", "No further work-up"],
      "The work-up includes UA, culture, cytology, BUN/creatinine, PVR and cystoscopy. New onset without a known cause needs neurology, since MS, a cord lesion or another disease may be the first sign."),
    T(["o1-6"], "A 25-year-old with spina bifida and a flaccid bladder has good hand function. What is the best way to manage her bladder?",
      "Clean intermittent self-catheterization", ["An indwelling Foley for life", "A suprapubic catheter", "No catheter; just timed voiding"],
      "Intermittent catheterization is preferred for young, capable patients because it has fewer infections than an indwelling catheter. A Foley is the mainstay otherwise, and suprapubic catheters are common in spinal cord injury."),
    T(["o1-6"], "A quadriplegic man can't catheterize himself and needs long-term drainage. Which catheter is commonly used in spinal cord injury?",
      "A suprapubic catheter", ["Intermittent self-catheterization", "A condom catheter alone", "No catheter"],
      "Suprapubic catheters are common in spinal cord injury when self-catheterization isn't possible, avoiding urethral damage. Intermittent catheterization is for capable patients."),
    T(["o1-7"], "A patient's spastic bladder holds very little at high pressure despite drugs. Which surgery enlarges it?",
      "Bladder augmentation", ["TURP", "Mid-urethral sling", "Artificial urinary sphincter"],
      "Augmentation uses bowel to enlarge the bladder and lower its pressure, protecting the kidneys. Surgery is chosen by leak type; slings and sphincters treat outlet weakness instead."),
    T(["o1-8"], "Which drug helps a hypotonic (flaccid) bladder contract?",
      "Bethanechol (Urecholine)", ["Oxybutynin (Ditropan)", "Tamsulosin (Flomax)", "Mirabegron (Myrbetriq)"],
      "Bethanechol is a cholinergic agonist that stimulates detrusor contraction. Oxybutynin and mirabegron relax the bladder, and tamsulosin relaxes the outlet."),
    T(["o1-8"], "A patient with a spastic, overactive neurogenic bladder leaks between catheterizations. Which drug class helps?",
      "Anticholinergics such as oxybutynin (Ditropan)", ["Bethanechol", "Alpha agonists alone", "Loop diuretics"],
      "Anticholinergics calm involuntary detrusor contractions so the bladder holds more at lower pressure. Alpha-blockers can relax the outlet, and off-label TCAs are another option."),
    M(["o1-2", "o1-1"], "Why do patients with a flaccid neurogenic bladder get recurrent UTIs?",
      "Urine stagnates because the bladder doesn't empty", ["The urine is too acidic", "The bladder wall is too thick to infect", "They drink too much water"],
      "Residual urine is a culture medium, so bacteria multiply between voids or catheterizations. Regular, complete emptying is the main prevention.")
  ]);
})();
