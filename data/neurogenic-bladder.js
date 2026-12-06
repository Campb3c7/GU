/* Neurogenic Bladder (Palmer, "Urologic Conditions with Pharm", Mon 12/7; part of the Urology Disorders class).
   Learn/Test/Apply from the deck (source-material/text/urology-disorders.md, slides 51-61). The single syllabus objective
   is split into two sections (types and symptoms; work-up and treatment). Anything not on the slides is marked
   "(standard teaching)". No doses. Brand + generic names for drugs.
   Objective ids are progress keys: never rename. Only append questions. */
(function () {
  "use strict";
  function q(prompt, answer, wrong, why, card) {
    var o = { prompt: prompt, choices: [answer].concat(wrong), correct: 0, explanation: why };
    if (card != null) o.card = card;
    return o;
  }
  var OBJ = "Recognize the types and symptoms of neurogenic bladder, the indicated workup, and the first-line treatment of neurogenic bladder.";

  window.GU_OBJECTIVES = window.GU_OBJECTIVES || {};
  window.GU_OBJECTIVES["neurogenic-bladder"] = [
    /* ------------------------------------------------------------ 1a */
    {
      id: "01-recognize-the-types-and-symptoms-of",
      title: "1a. Neurogenic bladder: types and symptoms",
      description: OBJ,
      cards: [
        { title: "What neurogenic bladder is", highYield: true, html:
          "<p><b>Bladder dysfunction caused by a neurologic disorder</b>: spinal cord or CNS abnormalities, <b>trauma</b>, or the after-effects of <b>pelvic surgery</b>. The detrusor becomes <b>overactive or underactive</b>.</p>" +
          "<p>Normally the bladder sends fullness signals up afferent nerves; the brain decides whether voiding is socially OK and the <b>pontine micturition center</b> lets the reflex go (slide notes).</p>" },
        { title: "Flaccid vs spastic bladder", highYield: true, html:
          "<table><tr><th></th><th>Flaccid</th><th>Spastic</th></tr>" +
          "<tr><th>Volume</th><td><b>High</b></td><td>Normal or <b>low</b></td></tr>" +
          "<tr><th>Pressure</th><td><b>Low</b></td><td><b>High</b></td></tr>" +
          "<tr><th>Contractions</th><td><b>Minimal</b></td><td><b>Involuntary</b></td></tr>" +
          "<tr><th>Looks like</th><td>Retention with overflow, loss of fullness sensation</td><td>Urgency, frequency, reflex leaking</td></tr>" +
          "<tr><th>Lesion (SCI)</th><td>Lower motor neuron: <b>cauda equina, conus medullaris</b>; acute spinal shock</td><td>Upper motor neuron above the sacral cord (standard teaching)</td></tr></table>" +
          "<div class=\"box-mnemonic\"><span class=\"lbl\">Hook</span>Flaccid = floppy balloon (big, quiet, overflows). Spastic = small angry bladder (squeezes on its own).</div>" },
        { title: "Symptoms", highYield: true, html:
          "<ul><li><b>Recurrent UTIs</b></li><li><b>Urine leakage</b>, overactive bladder, <b>frequent urination</b></li>" +
          "<li><b>Urinary retention</b>, underactive bladder</li><li><b>Loss of the feeling that the bladder is full</b></li></ul>" },
        { title: "Spinal cord injury patterns (big picture only)", html:
          "<p>The deck says specifics aren't required, but the ideas help:</p>" +
          "<ul><li><b>Detrusor hyperactivity</b> → reflex emptying → over time a <b>smaller bladder</b></li>" +
          "<li><b>Sphincter hyperactivity</b> → incomplete emptying</li>" +
          "<li><b>Detrusor sphincter dyssynergia</b>: the bladder contracts <b>against a closed sphincter</b> → high pressures and <b>vesicoureteral reflux</b></li>" +
          "<li><b>Flaccidity</b>: lower motor neuron injury (cauda equina, conus) or acute spinal shock → <b>chronic retention with overflow</b></li></ul>" }
      ],
      test: [
        q("What is neurogenic bladder?", "Bladder dysfunction caused by a neurologic disorder", ["Bladder dysfunction caused by BPH", "Bladder dysfunction caused by a UTI", "Leakage from a weak pelvic floor"], "The nerves controlling the bladder are damaged.", 0),
        q("Which causes does the deck list for neurogenic bladder?", "Spinal cord or CNS disease, trauma, and pelvic surgery sequelae", ["BPH, fibroids and prolapse", "Caffeine, alcohol and diuretics", "UTIs, stones and tumors"], "All three injure bladder innervation.", 0),
        q("Which bladder is high volume, low pressure, with minimal contractions?", "Flaccid bladder", ["Spastic bladder", "Overactive bladder", "Normal bladder"], "A flaccid bladder fills and doesn't squeeze.", 1),
        q("Which bladder is normal or low volume, high pressure, with involuntary contractions?", "Spastic bladder", ["Flaccid bladder", "Atonic bladder", "Overflow bladder"], "A spastic bladder squeezes on its own.", 1),
        q("Which spinal injuries produce a flaccid bladder?", "Lower motor neuron injuries of the cauda equina or conus medullaris", ["Cervical cord injury years later", "Brain stem stroke", "Frontal lobe tumor"], "Sacral lower motor neuron damage removes the voiding reflex.", 1),
        q("What happens in detrusor sphincter dyssynergia?", "The bladder contracts against a closed sphincter", ["The sphincter is permanently open", "The bladder never contracts", "The urethra is blocked by the prostate"], "Uncoordinated contraction raises pressure.", 3),
        q("What can detrusor sphincter dyssynergia cause upstream?", "Elevated bladder pressure and vesicoureteral reflux", ["Polyuria", "Hypercalcemia", "Testicular atrophy"], "High pressure pushes urine back toward the kidneys.", 3),
        q("Which symptom list fits neurogenic bladder?", "Recurrent UTIs, leakage, frequency, retention and loss of fullness sensation", ["Hematuria, flank pain and fever only", "Painful erections and discharge", "Dysuria only"], "Both over- and underactive patterns appear.", 2),
        q("What does a flaccid bladder from spinal shock lead to?", "Chronic urinary retention with overflow incontinence", ["Stress incontinence", "A small, high-pressure bladder", "Polyuria"], "A bladder that can't contract overfills.", 3)
      ],
      apply: [
        q("A 34-year-old with a cauda equina injury has a huge bladder on scan and dribbles constantly. Which type of neurogenic bladder?", "Flaccid bladder", ["Spastic bladder", "Stress incontinence", "Mixed incontinence"], "Lower motor neuron injury causes a high-volume, low-pressure bladder.", 1),
        q("A 40-year-old with multiple sclerosis has frequent small-volume voids with sudden reflex leaks. Which bladder type?", "Spastic bladder", ["Flaccid bladder", "Overflow from BPH", "Functional incontinence"], "Involuntary high-pressure contractions with low volumes are spastic.", 1),
        q("A 28-year-old paraplegic has recurrent UTIs and hydronephrosis; urodynamics show the bladder contracting against a closed sphincter. What is this?", "Detrusor sphincter dyssynergia", ["Stress incontinence", "Flaccid bladder", "Urethral stricture"], "Dyssynergia drives high pressures and reflux.", 3),
        q("A diabetic patient says she no longer feels when her bladder is full and has repeated UTIs. What does this suggest?", "Neurogenic (underactive) bladder", ["Stress incontinence", "Interstitial cystitis", "Urethral diverticulum"], "Loss of fullness sensation and UTIs suggest a neurogenic bladder.", 2)
      ]
    },

    /* ------------------------------------------------------------ 1b */
    {
      id: "02-neurogenic-bladder-workup-and-treatment",
      title: "1b. Neurogenic bladder: history, exam, work-up and first-line treatment",
      description: OBJ,
      cards: [
        { title: "History and exam", highYield: true, html:
          "<p><b>History</b>: the <b>neurologic disorder</b>, prior GU conditions, surgeries, voiding history, urinary complaints, <b>medications</b>.</p>" +
          "<p><b>Exam</b>: GU/pelvic exam plus a <b>neurologic exam</b> (mental status, reflexes, strength, sensation, spinal levels, cognition, coordination). Spinal cord injury: extent of injury, <b>rectal sensation, rectal tone, bulbocavernosus reflex</b>.</p>" },
        { title: "Work-up", highYield: true, html:
          "<ul><li><b>Neuro work-up</b> depends on the cause: start it or <b>refer to neurology</b> if new onset</li>" +
          "<li><b>Urinalysis and urine culture</b></li><li><b>Urine cytology</b></li><li><b>Kidney function</b> (serum creatinine and BUN)</li>" +
          "<li><b>Post-void residual</b> and <b>cystoscopy</b></li><li>A urologist may order <b>urodynamics</b></li></ul>" },
        { title: "First-line treatment: drain it safely", highYield: true, html:
          "<ul><li><b>Absorbent products</b></li><li><b>Catheters</b>:<ul>" +
          "<li><b>Indwelling Foley</b>: the <b>mainstay</b> treatment for bladder dysfunction</li>" +
          "<li><b>Suprapubic</b>: spinal cord injury with a malfunctioning bladder</li>" +
          "<li><b>Intermittent (self-cath)</b>: preferred in <b>younger patients</b> who are physically and mentally able</li></ul></li></ul>" +
          "<p><b>Surgery</b> depends on stress vs urge pattern: periurethral bulking, slings, artificial sphincter, sacral neuromodulation, Botox, bladder augmentation.</p>" },
        { title: "Medications: match the drug to the problem", highYield: true, html:
          "<table><tr><th>Problem</th><th>Drug</th><th>Why</th></tr>" +
          "<tr><td>Overactive, spastic bladder</td><td><b>Anticholinergics</b> (oxybutynin (Ditropan))</td><td>Lower bladder tone, suppress contractions, less frequency and leakage</td></tr>" +
          "<tr><td>Sphincter pathologically relaxed</td><td><b>Alpha-adrenergic agonists</b></td><td>Tighten the outlet to store more</td></tr>" +
          "<tr><td>Hypotonic bladder that won't empty</td><td><b>Cholinergic: bethanechol (Urecholine)</b></td><td>Stimulates the detrusor to empty completely</td></tr>" +
          "<tr><td>High pressures from a tight sphincter</td><td><b>Alpha-blockers</b> (tamsulosin (Flomax))</td><td>Relax the sphincter, lower voiding pressures</td></tr>" +
          "<tr><td>Off label</td><td><b>TCAs</b> (amitriptyline)</td><td>Anticholinergic and muscle-relaxant effects on the bladder</td></tr></table>" }
      ],
      test: [
        q("Which reflex is checked in a spinal cord injury patient with neurogenic bladder?", "Bulbocavernosus reflex", ["Cremasteric reflex", "Patellar reflex only", "Gag reflex"], "It tests the sacral reflex arc that serves the bladder.", 0),
        q("Besides the bulbocavernosus reflex, what does the SCI exam check?", "Extent of injury, rectal sensation and rectal tone", ["Visual fields", "Thyroid size", "Carotid bruits"], "These map the sacral cord function.", 0),
        q("Which lab tests are part of the bladder work-up for neurogenic bladder?", "UA, urine culture, urine cytology, creatinine and BUN", ["CBC and lipid panel only", "PSA only", "TSH and A1c only"], "These screen infection, cancer and kidney damage.", 1),
        q("Which bedside or procedural tests complete the neurogenic bladder work-up?", "Post-void residual and cystoscopy", ["Bladder stress test and Q-tip test", "Uroflow only", "Testicular ultrasound"], "They measure emptying and look inside the bladder.", 1),
        q("Who usually orders urodynamics for neurogenic bladder?", "The urologist", ["Every primary care provider at the first visit", "The emergency department", "Nobody, it isn't used"], "Urodynamics is a specialist test.", 1),
        q("Which catheter does the deck call the mainstay of treatment for bladder dysfunction?", "Indwelling Foley catheter", ["Condom catheter", "Nephrostomy tube", "Ureteral stent"], "The deck names the indwelling Foley as mainstay.", 2),
        q("Which catheter suits spinal cord injury with a malfunctioning bladder?", "Suprapubic catheter", ["Condom catheter", "Ureteral stent", "Nephrostomy"], "Suprapubic catheters suit long-term SCI drainage.", 2),
        q("Who is the best candidate for intermittent self-catheterization?", "A younger patient who is physically and mentally capable", ["Any patient with dementia", "A patient with severe hand arthritis", "Only ICU patients"], "Self-cath needs dexterity and cognition.", 2),
        q("Which drug helps a hypotonic bladder empty completely?", "Bethanechol (Urecholine)", ["Oxybutynin (Ditropan)", "Pseudoephedrine (Sudafed)", "Finasteride (Proscar)"], "A cholinergic agonist stimulates the detrusor.", 3),
        q("Which drug class increases storage when the sphincter is pathologically relaxed?", "Alpha-adrenergic agonists", ["Alpha-blockers", "Cholinergics", "5-alpha reductase inhibitors"], "Alpha stimulation tightens the outlet.", 3),
        q("Why use an alpha-blocker in neurogenic bladder?", "To relax the sphincter and lower bladder pressure during contraction", ["To strengthen the detrusor", "To reduce urine production", "To tighten the sphincter"], "Lower outlet resistance protects the bladder and kidneys.", 3),
        q("Which antidepressant class is used off label for bladder dysfunction?", "Tricyclic antidepressants", ["SSRIs", "MAOIs", "Bupropion"], "TCAs have anticholinergic and muscle-relaxant bladder effects.", 3)
      ],
      apply: [
        q("A 25-year-old with a new T10 spinal cord injury has neurogenic bladder with retention and good hand function. Best long-term drainage?", "Clean intermittent self-catheterization", ["Lifelong indwelling Foley as first choice", "Diapers only", "Alpha agonist alone"], "Intermittent catheterization is preferred in capable young patients.", 2),
        q("A 60-year-old with longstanding SCI and a malfunctioning bladder can't self-cath. Which catheter suits him long term?", "Suprapubic catheter", ["Condom catheter", "Ureteral stent", "Nephrostomy tubes"], "Suprapubic drainage suits SCI patients who need long-term catheters.", 2),
        q("A patient with MS has urgency and reflex leakage from detrusor overactivity. Which drug class fits?", "Anticholinergics such as oxybutynin (Ditropan)", ["Bethanechol (Urecholine)", "Alpha-adrenergic agonists", "Diuretics"], "Anticholinergics suppress involuntary contractions.", 3),
        q("A patient with a diabetic hypotonic bladder can't empty well. Which drug may help complete emptying?", "Bethanechol (Urecholine)", ["Oxybutynin (Ditropan)", "Mirabegron (Myrbetriq)", "Pseudoephedrine (Sudafed)"], "Cholinergic stimulation helps the detrusor contract.", 3),
        q("A 52-year-old develops new leg weakness and urinary retention over a week. Besides the bladder work-up, what is needed?", "A neurologic work-up or neurology referral", ["Prostate biopsy", "A pessary", "Kegel exercises only"], "New neurologic bladder symptoms need the cause found.", 1),
        q("Which bladder tests should you order for a new patient with neurogenic bladder from a stroke?", "UA, culture, cytology, BUN/creatinine, PVR", ["Testicular ultrasound and AFP", "Bladder stress test only", "No tests, refer only"], "These are the deck's bladder work-up.", 1)
      ]
    }
  ];
})();
