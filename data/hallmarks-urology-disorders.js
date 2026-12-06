/* Hallmarks: Urology Disorders (Palmer, "Urologic conditions with Pharm"). Source: source-material/text/urology-disorders.md.
   Every condition the Incontinence, Neurogenic Bladder, BPH and Chronic Urinary Retention LOs name, with its hallmarks.
   No doses or statistics. Ids hm-uro-* (some plain names exist in other lectures). Only APPEND hallmarks; never rename an id. */
(function () {
  "use strict";
  var C = window.Hallmarks.C;
  window.Hallmarks.lecture("urology-disorders", "Urology Disorders", [

    /* ---------------- incontinence */
    C("hm-uro-stress", "Stress incontinence", "Leakage when abdominal pressure beats a weak urethral closure.",
      "Small spurt with cough, sneeze or lifting + no urge = stress: Kegels first, sling later.", [
        ["story", "Leaks a small amount with coughing, sneezing, laughing or lifting", "A rise in abdominal pressure overcomes the outlet."],
        ["cause", "Urethral hypermobility or intrinsic sphincter deficiency in women", "Weak pelvic support or a weak sphincter lets urine escape."],
        ["cause", "Radical prostatectomy is the most common male cause", "Removing the prostate can damage the sphincter."],
        ["who", "Vaginal delivery and obesity raise the risk", "Both weaken the pelvic floor."],
        ["test", "Leak at the moment of a cough on the bladder stress test", "A synchronous cough leak confirms stress incontinence."],
        ["tx", "Pelvic floor (Kegel) exercises first", "Strengthening the pelvic floor improves closure."],
        ["avoid", "No FDA-approved drug; alpha agonists no longer recommended", "Drug options are off label and limited."]
      ], { g: "inc", x: ["hm-uro-mixed"] }),

    C("hm-uro-urgency", "Urgency incontinence", "Leakage from involuntary detrusor contractions after a sudden urge.",
      "Strong sudden urge + can't make it to the toilet = urgency: behavior, then antimuscarinic or mirabegron.", [
        ["story", "Sudden strong urge, then leaks before reaching the toilet", "The detrusor contracts without permission."],
        ["cause", "Detrusor overactivity", "Involuntary bladder contractions drive the leak."],
        ["who", "More common in older adults", "Detrusor overactivity rises with age."],
        ["ua", "Check a UA to rule out UTI", "Infection irritates the bladder and mimics urgency."],
        ["tx", "Bladder training first, then an antimuscarinic or mirabegron", "Behavior is first line and drugs are second line."],
        ["buzz", "Leaks on the way to the bathroom or with the key in the door", "Triggered urges are classic for urgency."]
      ], { g: "inc", x: ["hm-uro-oab", "hm-uro-mixed"] }),

    C("hm-uro-oab", "Overactive bladder (OAB)", "Urgency with frequency and nocturia, with or without leakage.",
      "Urgency, frequency, nocturia, maybe no leaks = OAB: treat like urgency incontinence.", [
        ["dx", "Urgency with or without incontinence, usually with frequency and nocturia", "OAB is defined by urgency, not by leaking."],
        ["tx", "Treated the same way as urgency incontinence", "Both come from detrusor overactivity."],
        ["avoid", "Rule out retention with a PVR before an antimuscarinic", "An antimuscarinic can worsen retention."]
      ], { g: "inc", x: ["hm-uro-urgency"] }),

    C("hm-uro-overflow", "Overflow incontinence", "Leakage from a bladder that never empties.",
      "Constant dribbling + weak stream + full feeling + high PVR = overflow: fix the outlet or the squeeze.", [
        ["story", "Constant dribbling with a weak stream and a full feeling", "The overfull bladder spills over."],
        ["cause", "Detrusor underactivity or bladder outlet obstruction", "Either the squeeze or the outlet fails."],
        ["test", "High post-void residual", "Urine left behind proves incomplete emptying."],
        ["danger", "Can mimic stress or urgency leaks", "An overfull bladder leaks with cough or urge too."],
        ["tx", "Relieve the obstruction; catheterize for underactivity", "Emptying the bladder stops the overflow."]
      ], { g: "inc" }),

    C("hm-uro-mixed", "Mixed incontinence", "Stress and urgency leaks in the same patient.",
      "Leaks with cough AND with urge = mixed: treat the most bothersome part first.", [
        ["story", "Leaks with both coughing and urgency", "Both mechanisms are present."],
        ["tx", "Treat the most bothersome component first", "Urgency-dominant gets behavior and drugs first."],
        ["danger", "Sling success rates are lower", "The urgency part persists after a sling."]
      ], { g: "inc" }),

    C("hm-uro-functional", "Functional incontinence", "The bladder works, but the person can't get to the toilet in time.",
      "Normal bladder + mobility or cognitive barrier = functional incontinence.", [
        ["cause", "Mobility, dexterity or cognitive limits", "The barrier is getting to or using the toilet (standard teaching)."],
        ["who", "Frail elders, arthritis, dementia", "These limit timely toileting."],
        ["tx", "Scheduled toileting and easier access", "Removing the barrier stops the leaks (standard teaching)."]
      ], { g: "inc" }),

    C("hm-uro-prolapse", "Pelvic organ prolapse (cystocele)", "Pelvic organs, often the bladder, bulge into the vagina.",
      "Vaginal bulge + leaks or straining to void = prolapse: pessary or referral.", [
        ["exam", "Bulge at or past the hymen on pelvic exam", "Prolapse past the hymen is a referral reason."],
        ["cause", "Advanced prolapse can kink the urethra", "A kinked urethra obstructs and causes overflow."],
        ["tx", "A pessary supports the prolapse", "Pessaries are used more for prolapse than for stress leaks."]
      ], { g: "inc" }),

    /* ---------------- drug effects */
    C("hm-uro-anticholinergic-retention", "Drug-induced retention (anticholinergics)", "Drugs that block muscarinic receptors weaken the detrusor.",
      "Older adult on diphenhydramine, a TCA or an antipsychotic + new retention = anticholinergic effect.", [
        ["cause", "Antihistamines, tricyclics, antipsychotics, antiparkinson drugs", "All have anticholinergic effects on the detrusor."],
        ["sx", "Dry mouth, constipation, blurry vision, confusion", "Muscarinic blockade acts everywhere."],
        ["tx", "Stop or swap the offending drug", "Removing the drug restores detrusor function."]
      ], { g: "drug" }),

    C("hm-uro-alpha-retention", "Drug-induced outlet obstruction (alpha agonists)", "Alpha agonists tighten the bladder neck and prostate.",
      "Man with BPH + cold medicine + can't void = alpha agonist tightened the outlet.", [
        ["cause", "Pseudoephedrine and other decongestants", "Alpha-1 stimulation raises outlet resistance."],
        ["who", "Men with BPH", "An already narrow outlet tips into retention."],
        ["tx", "Avoid decongestants in BPH", "Prevention is easier than catheterization."]
      ], { g: "drug" }),

    /* ---------------- neurogenic */
    C("hm-uro-flaccid", "Flaccid (hypotonic) neurogenic bladder", "A nerve-damaged bladder that barely contracts.",
      "Sacral or peripheral nerve injury + big floppy bladder + overflow = flaccid: catheterize.", [
        ["buzz", "High volume, low pressure, minimal contractions", "The detrusor has lost its nerve drive."],
        ["cause", "Sacral cord or peripheral nerve injury, diabetic neuropathy", "The reflex arc to the bladder is cut."],
        ["tx", "Catheterization; bethanechol may help emptying", "Bethanechol stimulates the muscarinic receptors."]
      ], { g: "neuro", x: ["hm-uro-detrusor-under"] }),

    C("hm-uro-spastic", "Spastic (hypertonic) neurogenic bladder", "A nerve-damaged bladder that contracts on its own at high pressure.",
      "Suprasacral cord injury or MS + small high-pressure bladder = spastic: antimuscarinic.", [
        ["buzz", "Normal or low volume, high pressure, involuntary contractions", "Upper motor neuron damage removes inhibition."],
        ["cause", "Spinal cord injury above the sacrum, MS, stroke", "Lesions above the sacral center cause spasticity."],
        ["tx", "Antimuscarinics to calm the detrusor", "Blocking M3 reduces involuntary contractions."]
      ], { g: "neuro" }),

    C("hm-uro-dsd", "Detrusor sphincter dyssynergia", "The detrusor contracts while the sphincter clamps shut.",
      "Cord injury + bladder and sphincter fighting = DSD: protect the kidneys.", [
        ["cause", "Spinal cord injury between the brainstem and sacral cord", "Coordination of bladder and sphincter is lost."],
        ["danger", "High pressure backs up into the kidneys", "Contraction against a closed outlet damages the upper tracts."],
        ["tx", "Alpha-blocker to relax the outlet and catheterization", "Lowering outlet resistance lowers bladder pressure."]
      ], { g: "neuro" }),

    C("hm-uro-detrusor-under", "Detrusor underactivity", "A weak bladder squeeze that leaves urine behind.",
      "Diabetes, MS or anticholinergics + high PVR + weak stream = detrusor underactivity: CISC.", [
        ["cause", "Diabetic neuropathy, MS, Parkinson's, cord problems", "Nerve damage weakens the detrusor."],
        ["cause", "Drugs with anticholinergic properties", "These are the main drug cause."],
        ["timing", "Leaks often at night or with position change", "The overfull bladder spills when pressure shifts."],
        ["tx", "Clean intermittent self-catheterization; urology may try sacral neuromodulation", "Medications are generally ineffective."]
      ], { g: "neuro" }),

    /* ---------------- BPH and its look-alikes */
    C("hm-uro-bph", "Benign prostatic hyperplasia (BPH)", "Nonmalignant growth of the transitional zone that squeezes the urethra.",
      "Older man + weak stream, nocturia + smooth rubbery symmetric prostate = BPH.", [
        ["exam", "Smooth, rubbery, symmetric enlargement on DRE", "Benign nodules enlarge the gland evenly."],
        ["cause", "Aging plus testicular androgens (DHT)", "Both are essential for BPH."],
        ["buzz", "Grows in the transitional zone around the urethra", "Location, not size, causes symptoms."],
        ["test", "IPSS: 0-7 mild, 8-19 moderate, 20-35 severe", "The score grades bother and guides treatment."],
        ["tx", "Alpha-1 blocker for quick relief; 5-ARI for a large gland", "Relax the smooth muscle, then shrink the gland."],
        ["danger", "Untreated can cause retention, stones, UTI and renal failure", "Chronic obstruction harms the bladder and kidneys."]
      ], { g: "bph", x: ["hm-uro-prostate-ca"] }),

    C("hm-uro-prostate-ca", "Prostate cancer (BPH look-alike)", "Malignancy usually in the peripheral zone.",
      "Hard nodule or asymmetry on DRE or a fast-rising PSA = refer for possible cancer.", [
        ["exam", "Hard nodule or asymmetry on DRE", "Cancer feels firm and irregular."],
        ["labs", "Rising PSA, especially a rapid jump", "PSA velocity suggests malignancy."],
        ["sx", "Often no urinary symptoms early", "Peripheral zone tumors don't squeeze the urethra early."],
        ["tx", "Refer to urology", "Biopsy decisions belong to urology."]
      ], { g: "bph" }),

    C("hm-uro-prostatitis", "Acute prostatitis (BPH look-alike)", "Bacterial infection of the prostate.",
      "LUTS + fever + exquisitely tender prostate = prostatitis, not BPH.", [
        ["exam", "Exquisitely tender prostate", "Inflamed tissue is very painful."],
        ["sx", "Perineal or suprapubic pain with infection symptoms", "Infection causes pain and fever."],
        ["test", "UA and urine culture", "These separate infection from BPH."]
      ], { g: "bph" }),

    C("hm-uro-stricture", "Urethral stricture", "Scar narrowing of the urethra.",
      "Prior urethral trauma, catheter or STI + thin spraying stream = stricture.", [
        ["story", "History of urethral trauma, instrumentation or STI", "Injury heals with scar."],
        ["sx", "Thin or spraying stream", "A narrow urethra disrupts the stream."],
        ["test", "Cystoscopy shows the stricture", "Direct view confirms it."],
        ["cause", "Late complication of TURP", "Instrumentation can scar the urethra."]
      ], { g: "bph" }),

    C("hm-uro-bladder-neck", "Bladder neck contracture", "Scarring of the bladder neck after surgery or radiation.",
      "Prior prostate surgery or radiation + new obstruction = bladder neck contracture.", [
        ["story", "Prior urologic surgery or prostate radiation", "Healing scar narrows the bladder neck."],
        ["sx", "Obstructive voiding symptoms", "The narrowed neck blocks outflow."],
        ["test", "Cystoscopy", "Direct view shows the contracture."]
      ], { g: "bph" }),

    C("hm-uro-bladder-ca", "Bladder cancer (BPH look-alike)", "Urothelial tumor that can mimic BPH symptoms.",
      "Smoker + painless gross hematuria = bladder cancer until proven otherwise.", [
        ["sx", "Painless gross hematuria", "Tumors bleed without pain."],
        ["who", "Smokers", "Smoking is the main risk factor."],
        ["test", "Urine cytology and cystoscopy", "These find urothelial cancer."]
      ], { g: "bph" }),

    C("hm-uro-bladder-stones", "Bladder stones", "Stones forming in a bladder that doesn't empty.",
      "BPH + hematuria + interrupted stream = bladder stones.", [
        ["cause", "Stasis from incomplete emptying", "Retained urine lets crystals form."],
        ["sx", "Hematuria with incomplete emptying", "Stones irritate and bleed."],
        ["tx", "Open prostatectomy may be chosen when stones accompany BPH", "Both can be fixed in one operation."]
      ], { g: "bph" }),

    /* ---------------- procedures */
    C("hm-uro-retrograde", "Retrograde ejaculation", "Semen goes back into the bladder because the bladder neck stays open.",
      "Dry orgasm + cloudy urine after TURP or on an alpha-blocker = retrograde ejaculation.", [
        ["cause", "Most common TURP complication", "Resecting the bladder neck leaves it open."],
        ["sx", "Dry orgasm, cloudy urine afterward", "Semen enters the bladder."],
        ["avoid", "TUIP or MIST help preserve antegrade ejaculation", "They leave the bladder neck more intact."]
      ], { g: "proc" }),

    C("hm-uro-turp-syndrome", "TURP syndrome", "Hyponatremia and fluid overload from irrigation fluid absorbed during monopolar TURP.",
      "Confusion and low sodium during or after monopolar TURP = TURP syndrome; bipolar avoids it.", [
        ["cause", "Absorbed hypotonic irrigation fluid in monopolar TURP", "Dilutional hyponatremia follows (standard teaching)."],
        ["sx", "Confusion, nausea, low sodium", "Hyponatremia affects the brain (standard teaching)."],
        ["avoid", "Bipolar TURP uses saline and avoids it", "Saline irrigation doesn't dilute sodium."]
      ], { g: "proc" }),

    C("hm-uro-ifis", "Intraoperative floppy iris syndrome", "The iris billows during cataract surgery in men on alpha-blockers.",
      "Man on tamsulosin + cataract surgery = warn the eye surgeon.", [
        ["cause", "Alpha-1 blockers, especially tamsulosin", "Alpha-1 blockade relaxes the iris dilator."],
        ["timing", "Shows up during cataract surgery", "The floppy iris complicates the operation."],
        ["avoid", "Tell the ophthalmologist before eye surgery", "The surgeon can plan for it."]
      ], { g: "proc" }),

    /* ---------------- chronic retention */
    C("hm-uro-cur", "Chronic urinary retention", "A bladder that slowly stops emptying fully.",
      "Painless, PVR over 300 mL twice over 6 months = chronic urinary retention: CISC and treat the cause.", [
        ["cutoff", "PVR over 300 mL on 2 occasions for at least 6 months", "This is the AUA definition."],
        ["cutoff", "Normal PVR 50-100 mL; over 200 abnormal; 100-200 correlate", "Borderline values need clinical context."],
        ["story", "Usually painless, with slow stream and incomplete emptying", "Slow onset avoids the pain of acute retention."],
        ["danger", "Infection and high pressure can injure the upper tracts", "Stasis and pressure harm the kidneys."],
        ["test", "Measure PVR within 10 minutes of voiding and repeat", "The bladder refills and one value can mislead."],
        ["tx", "Clean intermittent self-catheterization plus treat the cause", "Empty the bladder and fix what blocks or weakens it."]
      ], { g: "cur" }),

    C("hm-uro-aur", "Acute urinary retention (contrast)", "Sudden, painful inability to void.",
      "Sudden painful inability to void = acute retention: catheterize now.", [
        ["story", "Sudden onset with suprapubic pain", "A rapidly distended bladder hurts."],
        ["tx", "Immediate catheter drainage", "The bladder must be emptied now."],
        ["cause", "Refractory episodes are a BPH surgery indication", "Recurrent retention means medical therapy failed."]
      ], { g: "cur" })
  ], {});
}());
