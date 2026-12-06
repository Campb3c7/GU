/* Chronic Urinary Retention (Palmer, "Urologic Conditions with Pharm", Mon 12/7; part of the Urology Disorders class).
   Learn/Test/Apply, one section per syllabus objective, from the deck (source-material/text/urology-disorders.md,
   slides 119-136). Anything not on the slides is marked "(standard teaching)". The PVR cutoffs are tested because they
   define CUR (LO 2). No doses. Objective ids are progress keys: never rename. Only append questions. */
(function () {
  "use strict";
  function q(prompt, answer, wrong, why, card) {
    var o = { prompt: prompt, choices: [answer].concat(wrong), correct: 0, explanation: why };
    if (card != null) o.card = card;
    return o;
  }

  window.GU_OBJECTIVES = window.GU_OBJECTIVES || {};
  window.GU_OBJECTIVES["chronic-urinary-retention"] = [
    /* ------------------------------------------------------------ 1 */
    {
      id: "01-recognize-the-factors-that-increase-a",
      title: "1. Who gets chronic urinary retention",
      description: "Recognize the factors that increase a patient’s risk for developing chronic urinary retention.",
      cards: [
        { title: "Two causes: weak pump or blocked pipe", highYield: true, html:
          "<p>Chronic urinary retention (CUR) = urine accumulates from <b>incomplete or inadequate emptying</b>. The two common causes are <b>detrusor underactivity</b> and <b>obstruction</b> (sound familiar? the same two as overflow incontinence).</p>" +
          "<p>Normal voiding: the <b>pontine micturition center</b> triggers relaxation of the external sphincter and pelvic floor → urethral pressure drops → the <b>detrusor contracts</b>. CUR is a failure anywhere along that path.</p>" },
        { title: "Detrusor underactivity risk factors", highYield: true, html:
          "<ul><li><b>Aging</b>: detrusor strength, flow rate and bladder sensation fall (but PVR itself doesn't correlate with age)</li>" +
          "<li><b>Diabetes mellitus</b>: voiding and storage problems</li>" +
          "<li><b>Neurologic disorders</b> (the lesion's level sets the pattern): <b>multiple sclerosis, spinal cord injury, diabetic autonomic neuropathy, disc herniation/compression</b></li>" +
          "<li><b>Anticholinergic medications</b>: antihistamines, TCAs, antispasmodics, antiparkinsonian drugs, antipsychotics, vertigo drugs, bronchodilators, <b>overactive bladder drugs</b></li></ul>" },
        { title: "Obstruction risk factors (men more than women)", highYield: true, html:
          "<table><tr><th>Anatomic</th><th>Examples</th></tr>" +
          "<tr><td>Urethral distortion</td><td><b>Pelvic organ prolapse</b>, BPH kinking the urethra</td></tr>" +
          "<tr><td>External compression</td><td><b>Fibroids, BPH, constipation, malignancy</b></td></tr>" +
          "<tr><td>Intrinsic urethral lesions</td><td><b>Strictures</b>, diverticula, caruncles</td></tr></table>" +
          "<p><b>Functional</b> obstruction (needs <b>urodynamics</b> to diagnose): dysfunctional voiding, <b>detrusor sphincter dyssynergia</b>, Fowler's syndrome, bladder neck obstruction.</p>" }
      ],
      test: [
        q("What are the two common causes of chronic urinary retention?", "Detrusor underactivity and obstruction", ["Detrusor overactivity and stress leaks", "UTI and stones", "Polyuria and diuretics"], "The bladder either can't squeeze or can't push past a blockage.", 0),
        q("Where is the voiding reflex triggered?", "The pontine micturition center", ["The cerebellum", "The sacral dorsal root ganglion", "The hypothalamus"], "The pons coordinates sphincter relaxation and detrusor contraction.", 0),
        q("Which happens first in normal voiding?", "The sphincter and pelvic floor relax, then the detrusor contracts", ["The detrusor contracts against a closed sphincter", "The ureters contract", "The prostate relaxes last"], "Urethral pressure drops before the bladder squeezes.", 0),
        q("How does aging contribute to chronic retention?", "Detrusor strength, flow rate and bladder sensation decrease", ["The bladder becomes overactive", "The urethra widens", "Urine production stops"], "An aging detrusor empties less well.", 1),
        q("Does the PVR correlate with age?", "No", ["Yes, it rises 10 mL each year", "Yes, it falls with age", "Only in women"], "The deck says PVR isn't correlated with age.", 1),
        q("Which neurologic conditions cause detrusor underactivity?", "MS, spinal cord injury, diabetic autonomic neuropathy, disc herniation", ["Migraine, epilepsy, Bell's palsy", "Parkinson's tremor only", "Essential tremor and restless legs"], "Each damages the nerves that drive the bladder.", 1),
        q("Which medication property is the main drug risk for chronic retention?", "Anticholinergic effects", ["Beta-blocking effects", "Antiplatelet effects", "Statin effects"], "Anticholinergics weaken the detrusor.", 1),
        q("Which sex is more affected by bladder outlet obstruction?", "Men", ["Women", "Equal", "Only children"], "The prostate makes BOO more common in men.", 2),
        q("Which is an intrinsic urethral cause of obstruction?", "Urethral stricture", ["Fibroids", "Constipation", "Pelvic organ prolapse"], "Strictures narrow the urethra from within.", 2),
        q("Which is an external compression cause of obstruction?", "Fibroids or constipation", ["Urethral caruncle", "Urethral diverticulum", "Stricture"], "These press on the urethra from outside.", 2),
        q("How is functional bladder outlet obstruction diagnosed?", "Urodynamics", ["Urinalysis", "CT scan", "Physical exam alone"], "Functional obstruction shows only on pressure-flow testing.", 2),
        q("Which is a functional cause of obstruction?", "Detrusor sphincter dyssynergia", ["BPH", "Fibroids", "Urethral stricture"], "The sphincter fails to relax when the bladder contracts.", 2)
      ],
      apply: [
        q("A 74-year-old on diphenhydramine, oxybutynin and amitriptyline has a PVR of 420 mL. Which risk factor is most fixable?", "His anticholinergic medications", ["His age", "His sex", "His height"], "Stopping anticholinergics can restore emptying.", 1),
        q("A 52-year-old woman with a large uterine fibroid strains to void and has a PVR of 350 mL. Mechanism?", "External compression obstruction", ["Detrusor underactivity from age", "Detrusor overactivity", "Intrinsic urethral lesion"], "Fibroids compress the urethra.", 2),
        q("A 45-year-old with long-standing type 1 diabetes and gastroparesis has incomplete emptying. Likely cause?", "Diabetic autonomic neuropathy causing detrusor underactivity", ["BPH", "Urethral caruncle", "Fowler's syndrome"], "Autonomic neuropathy weakens the bladder.", 1),
        q("A 60-year-old woman needs to push up a vaginal bulge to start her stream. Likely cause of her retention?", "Pelvic organ prolapse distorting the urethra", ["Diabetic neuropathy", "MS", "Anticholinergics"], "Prolapse kinks the urethra.", 2),
        q("A young woman has retention with normal neuro exam and anatomy; urodynamics show her urethral sphincter doesn't relax. Category?", "Functional obstruction", ["Anatomic obstruction", "Detrusor overactivity", "Stress incontinence"], "Failure of urethral relaxation is a functional cause.", 2)
      ]
    },

    /* ------------------------------------------------------------ 2 */
    {
      id: "02-given-a-clinical-vignette-identify-chronic",
      title: "2. Recognize CUR and the general treatment plan",
      description: "Given a clinical vignette, identify chronic urinary retention based on clinical presentation and the general retention treatment plan.",
      cards: [
        { title: "How it presents", highYield: true, html:
          "<ul><li>Partial or slow voiding, or unable to void at all</li><li><b>Usually NOT painful</b> (the contrast with acute retention)</li>" +
          "<li>Sensation: <b>feeling of incomplete emptying</b>, <b>reduced urge</b> to void</li><li>Stream: <b>slow or intermittent</b></li>" +
          "<li>Voiding: <b>hesitancy, straining</b>, needing to <b>splint</b> (reduce a vaginal bulge) to start</li>" +
          "<li>With little or no detrusor function: <b>overflow incontinence</b></li><li>A <b>gradual</b> process, not acute or post-op retention</li></ul>" },
        { title: "Diagnosis: the PVR", highYield: true, html:
          "<table><tr><th>PVR</th><th>Meaning</th></tr><tr><td><b>50-100 mL</b></td><td>Normal</td></tr><tr><td><b>100-200 mL</b></td><td>Needs clinical correlation</td></tr>" +
          "<tr><td><b>Over 200 mL</b></td><td>Abnormal</td></tr><tr><td><b>Over 300 mL, persisting 6 months or more, on 2+ occasions</b></td><td>AUA definition of CUR</td></tr></table>" +
          "<ul><li>Measure <b>within 10 minutes</b> of voiding; <b>repeat an abnormal result</b> (one test isn't reliable)</li>" +
          "<li><b>Bladder scan</b>: less invasive and more comfortable than catheterization; <b>less accurate in obesity</b></li>" +
          "<li>Also: <b>UA and culture</b> (rule out UTI), <b>renal ultrasound</b> if upper-tract back-up is a concern, pelvic/GU exam and a <b>focused neuro exam</b></li></ul>" +
          "<p>No single PVR value defines CUR in everyone: what matters is retention that would cause harm without treatment.</p>" },
        { title: "Treatment plan: treat two things", highYield: true, html:
          "<p><b>1. The retention</b> and <b>2. its cause</b>.</p>" +
          "<ul><li><b>Office</b>: treat what you find (UTI, <b>pessary</b> for prolapse), then usually <b>refer to urology</b>. <b>ER/inpatient</b>: treat the acute need, then consult urology</li>" +
          "<li><b>Can't void at all</b> → <b>catheterize</b>: indwelling, clean intermittent self-cath, or suprapubic</li>" +
          "<li><b>Incomplete emptying</b> → <b>clean intermittent self-catheterization (CISC)</b>: protects the detrusor and keeps high pressure off the kidneys; needs enough <b>cognition and mobility</b>. <b>Observation</b> is OK with low filling pressures and no upper-tract injury on imaging</li>" +
          "<li><b>Detrusor underactivity</b>: no universally effective treatment; CISC; urology may try <b>sacral neuromodulation</b> or an intraurethral valve-pump. <b>Medications and straining don't work</b></li>" +
          "<li><b>Anatomic obstruction</b> (prolapse, stricture, mass, foreign body): retention usually <b>resolves when the obstruction is corrected</b>, especially in women with good detrusor function</li>" +
          "<li>Urology may order urodynamics, cystourethroscopy, video urodynamics, pelvic floor EMG</li></ul>" }
      ],
      test: [
        q("Is chronic urinary retention usually painful?", "No", ["Yes, always severe", "Only at night", "Only in women"], "Painless retention contrasts with acute retention.", 0),
        q("How does CUR develop compared with acute retention?", "Gradually", ["Suddenly over minutes", "Only after surgery", "Only after a UTI"], "CUR is a slow process.", 0),
        q("What does splinting mean in a woman with CUR?", "Reducing a vaginal bulge to start the urine stream", ["Holding the abdomen while coughing", "Lying down to void", "Pressing on the flank"], "Lifting the prolapse unkinks the urethra.", 0),
        q("How is CUR diagnosed?", "By confirming an elevated post-void residual", ["By urine cytology", "By PSA", "By a bladder stress test"], "PVR measures what stays behind.", 1),
        q("What is a normal PVR?", "50-100 mL", ["200-300 mL", "Over 300 mL", "500 mL"], "A healthy bladder leaves little behind.", 1),
        q("Which PVR is clearly abnormal?", "Over 200 mL", ["Under 50 mL", "50-100 mL", "Exactly 100 mL"], "Over 200 mL is abnormal.", 1),
        q("What does a PVR of 100-200 mL need?", "Clinical correlation", ["Immediate surgery", "Nothing, always normal", "Always a Foley"], "It's a gray zone.", 1),
        q("What is the AUA definition of CUR?", "PVR over 300 mL persisting at least 6 months on 2 or more occasions", ["Any PVR over 100 mL once", "PVR over 50 mL for 1 week", "Inability to void for 1 day"], "The AUA uses a persistent high residual.", 1),
        q("Within how long after voiding should a PVR be measured?", "10 minutes", ["1 hour", "24 hours", "Before voiding"], "Waiting longer lets the bladder refill.", 1),
        q("Why repeat an abnormal PVR?", "A single test is not highly reliable", ["To check for a UTI", "To measure prostate size", "Insurance requires it"], "Confirm before labeling CUR.", 1),
        q("What is the limitation of a bladder scan?", "Less accurate in obese patients", ["It is very painful", "It needs general anesthesia", "It causes UTIs"], "Body habitus distorts the ultrasound estimate.", 1),
        q("What two things need treatment in CUR?", "The retention and the cause of the retention", ["The pain and the fever", "The PSA and the prostate", "Only the cause"], "Drain the bladder and fix why it won't empty.", 2),
        q("What is done for a patient with CUR who can't void at all?", "Bladder catheterization", ["Bethanechol alone", "Observation", "Kegels"], "Complete retention needs drainage.", 2),
        q("What is preferred for a patient with incomplete emptying who is mobile and cognitively intact?", "Clean intermittent self-catheterization", ["Lifelong indwelling Foley", "Antimuscarinic", "Observation always"], "CISC protects the bladder and kidneys.", 2),
        q("Which CUR patients can be observed?", "Low filling pressures and no upper-tract injury on imaging", ["High pressures and hydronephrosis", "Recurrent UTIs", "Rising creatinine"], "Safe pressures and normal kidneys allow watching.", 2),
        q("Which treatments are ineffective for detrusor underactivity?", "Medications and increasing abdominal pressure", ["Clean intermittent catheterization", "Sacral neuromodulation", "Urology referral"], "No drug reliably makes a weak detrusor contract.", 2),
        q("What usually happens to retention when an anatomic obstruction is corrected?", "It resolves, especially in women with good detrusor function", ["It always worsens", "It never changes", "It turns into stress incontinence"], "Remove the blockage and the bladder empties.", 2)
      ],
      apply: [
        q("A 78-year-old man has a slow stream and feels he never empties. He has no pain. His PVR is 380 mL on two visits 6 months apart. Diagnosis?", "Chronic urinary retention", ["Acute urinary retention", "Stress incontinence", "Overactive bladder"], "A painless, persistently high PVR is CUR.", 1),
        q("A 70-year-old woman has a PVR of 160 mL once and no symptoms. Next step?", "Correlate clinically and repeat the PVR", ["Insert a Foley for life", "Refer for surgery today", "Start bethanechol"], "100-200 mL is a gray zone and one test isn't reliable.", 1),
        q("A 75-year-old with suspected CUR has nitrites and leukocytes on UA. What do you do first in the office?", "Treat the UTI, then refer to urology", ["Start oxybutynin", "Ignore the UA", "Order a CT head"], "Treat what you find, then refer.", 2),
        q("A 66-year-old woman with CUR has a large prolapse. Office treatment while she waits for urology?", "A pessary", ["Oxybutynin", "Mirabegron", "Indwelling Foley forever"], "Supporting the prolapse can relieve the obstruction.", 2),
        q("A 40-year-old with MS has incomplete emptying (PVR 450 mL), good hand function and normal cognition. Best treatment of the retention?", "Clean intermittent self-catheterization", ["Indwelling Foley", "Bethanechol alone", "Observation"], "CISC suits capable patients with incomplete emptying.", 2),
        q("An 88-year-old with advanced dementia has CUR and can't self-catheterize. Option?", "Indwelling or suprapubic catheter", ["Clean intermittent self-catheterization", "Observation with hydronephrosis", "Kegels"], "Self-cath needs cognition and mobility.", 2),
        q("A woman with detrusor underactivity asks for a pill to make her bladder stronger. What does the deck say?", "Medications aren't effective; CISC and urology (possible sacral neuromodulation)", ["Bethanechol cures it", "Oxybutynin will help", "Pushing harder will fix it"], "There is no universally effective drug for detrusor underactivity.", 2),
        q("A 58-year-old woman with CUR from a urethral stricture has normal detrusor function. What is the outlook after stricture repair?", "Retention will likely resolve", ["She will need lifelong catheters", "She will develop overflow", "Repair won't change it"], "Correcting anatomic obstruction usually resolves retention.", 2),
        q("A 72-year-old with CUR has a creatinine rise. Which imaging?", "Renal ultrasound", ["Chest X-ray", "MRI brain", "Bone scan"], "Look for upper-tract back-up of urine.", 1)
      ]
    },

    /* ------------------------------------------------------------ 3 */
    {
      id: "03-recall-the-potential-complications-associated-with",
      title: "3. Complications of chronic urinary retention",
      description: "Recall the potential complications associated with chronic urinary retention.",
      cards: [
        { title: "Two complications, one end point", highYield: true, html:
          "<ul><li><b>Infection</b>: stagnant urine breeds bacteria</li><li><b>Elevated bladder pressures</b></li></ul>" +
          "<p>Both lead to <b>upper-tract injury</b> (hydronephrosis, reflux) and <b>impaired renal function</b>.</p>" +
          "<div class=\"box-hy\"><span class=\"lbl\">Why CISC</span>Catheterizing reduces <b>detrusor injury</b> and stops <b>high bladder pressure</b> from reaching the kidneys.</div>" +
          "<p>Also: overflow incontinence when the detrusor barely works, and possible bladder decompensation (standard teaching).</p>" }
      ],
      test: [
        q("What are the two main complications of chronic urinary retention?", "Infection and elevated bladder pressure", ["Stones and cancer", "Hypertension and stroke", "Stress incontinence and prolapse"], "Stagnant urine infects and pressure builds.", 0),
        q("Why does CUR cause infection?", "Retained, stagnant urine lets bacteria grow", ["The prostate releases bacteria", "Catheters are never used", "High pressure kills white cells"], "Urine that sits becomes a culture medium.", 0),
        q("Where do infection and high bladder pressure eventually cause damage?", "The upper tract and kidneys", ["The liver", "The lungs", "The testes"], "Pressure and infection travel up to the kidneys.", 0),
        q("What renal outcome can CUR cause?", "Impaired renal function", ["Polycystic kidneys", "Renal cell carcinoma", "Nephrotic syndrome"], "Back-pressure injures the kidneys.", 0),
        q("How does clean intermittent catheterization prevent complications?", "It reduces detrusor injury and prevents high pressure reaching the upper tract", ["It sterilizes the urine permanently", "It shrinks the prostate", "It strengthens the detrusor"], "Regular drainage keeps pressures low.", 0)
      ],
      apply: [
        q("A 76-year-old with untreated CUR now has bilateral hydronephrosis and a creatinine of 2.1. What explains it?", "High bladder pressure injuring the upper tract", ["Prostate cancer spreading to the kidneys", "Dehydration only", "Contrast nephropathy"], "Retention pressure backs up into the kidneys.", 0),
        q("A woman with CUR has had 4 UTIs this year. Why?", "Stagnant retained urine promotes infection", ["She drinks too much water", "Her pessary is too small", "She has stress incontinence"], "Incomplete emptying breeds infection.", 0),
        q("Why start CISC in a patient with CUR, high filling pressures and early hydronephrosis?", "To lower bladder pressure and protect the kidneys", ["To cure the underlying neuropathy", "To treat stress leaks", "To lower PSA"], "Draining regularly protects the upper tract.", 0)
      ]
    }
  ];
})();
