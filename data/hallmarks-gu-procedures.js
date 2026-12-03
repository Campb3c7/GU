/* Hallmarks: GU Procedures (Gardner). Source: source-material/text/gu-procedures.md. Items are the conditions and
   procedures the LOs test (indications, contraindications, risks). Only APPEND hallmarks; never rename an id. */
(function () {
  "use strict";
  var C = window.Hallmarks.C;
  window.Hallmarks.lecture("gu-procedures", "GU Procedures", [

    C("hm-urethral-injury", "Suspected urethral injury", "The one absolute contraindication to a urethral catheter.",
      "Pelvic trauma + blood at the meatus = NO Foley: call urology.", [
        ["exam", "Blood at the urethral meatus after trauma", "It signals a torn urethra."],
        ["cause", "Pelvic fracture or other pelvic trauma", "The urethra is injured with the pelvis."],
        ["avoid", "Blind urethral catheter placement", "It is the only absolute contraindication to a urethral catheter."],
        ["tx", "Urology: suprapubic catheter or cystoscopic placement over a wire", "These avoid passing a catheter through the injury."]
      ], { g: "cath" }),

    C("hm-foley-indication", "Indwelling (Foley) catheter", "A bladder catheter left in place.",
      "Foley only for monitoring, retention, hygiene or therapy; remove ASAP.", [
        ["who", "Hourly urine output in the critically ill or long surgery", "Monitoring is one of the four indications."],
        ["who", "Urinary retention, hematuria with clots, neurogenic bladder", "The \"I can't pee\" indications."],
        ["danger", "Infection", "It is the most common catheter complication."],
        ["timing", "Reassess daily and remove when no longer needed", "Every catheter day adds risk."]
      ], { g: "cath" }),

    C("hm-cbi", "Continuous bladder irrigation", "Saline flushed through a 3-way catheter.",
      "Frank hematuria with clots = 3-way catheter + CBI.", [
        ["who", "Frank hematuria with clots", "Flushing keeps clots from blocking outflow."],
        ["test", "Urine output can't be measured reliably during CBI", "Irrigation fluid mixes with urine."],
        ["buzz", "Three-way catheter", "The third port carries the irrigation."]
      ], { g: "cath" }),

    C("hm-hard-cath", "Catheter won't pass", "A difficult urethral catheterization.",
      "Can't pass a Foley past the prostate = Coudé tip, then cysto over a wire, then suprapubic.", [
        ["tx", "Coudé tip catheter", "The angled tip rides over the obstruction."],
        ["tx", "Cystoscopy with placement over a guidewire", "Seeing the urethra lets urology pass it safely."],
        ["cause", "Urethral stricture, recent urethral surgery or artificial sphincter", "These are relative contraindications that make it hard or risky."]
      ], { g: "cath" }),

    C("hm-suprapubic", "Suprapubic catheter", "A catheter through the abdominal wall into the bladder.",
      "Long-term catheter that spares the urethra = suprapubic.", [
        ["who", "Long-term drainage, or when the urethra can't be used", "It avoids urethral trauma and stricture."],
        ["dx", "Ultrasound confirms a full bladder and no bowel in the path first", "This makes percutaneous placement safe."],
        ["buzz", "Seldinger technique: needle, wire, dilator, catheter", "The deck's placement steps."],
        ["sx", "Lets the patient try to void and interferes less with sex", "Patients are often more satisfied than with a chronic urethral catheter."]
      ], { g: "cath" }),

    C("hm-cystoscopy", "Cystoscopy", "A scope to look directly at the urethra and bladder.",
      "Hematuria workup = cystoscopy to see the bladder.", [
        ["who", "Hematuria workup", "It shows the bladder lining directly."],
        ["tx", "Remove clots, polyps and stones; biopsy masses; dilate strictures", "The scope can treat as well as look."],
        ["test", "Flexible: awake with gel; rigid: general anesthesia", "Rigid scopes are used more often in women."]
      ], { g: "look" }),

    C("hm-ureteral-stent", "Ureteral stent", "A double-J tube from renal pelvis to bladder.",
      "Partially obstructed ureter from inside = stent at cystoscopy.", [
        ["who", "Partial ureteral obstruction from stone, tumor, fibrosis or clot", "It keeps urine flowing past the block."],
        ["timing", "About a week; exchange every 3 months if long term", "Stents encrust over time."],
        ["test", "Placed at cystoscopy under general anesthesia over a guidewire", "It is pushed up from below."]
      ], { g: "upper" }),

    C("hm-nephrostomy", "Percutaneous nephrostomy", "A tube through the back into an obstructed kidney.",
      "Obstructed, dilated kidney = drain from the back: watch for bleeding.", [
        ["who", "Obstructed ureter with hydronephrosis", "Decompression saves kidney function and lowers infection risk."],
        ["danger", "Bleeding", "It is the most significant risk."],
        ["tx", "Antibiotics before and for 24 hours after", "Manipulation can cause bacteremia and urosepsis."]
      ], { g: "upper" }),

    C("hm-vcug-vur", "VCUG showing vesicoureteral reflux", "Contrast refluxes up the ureter on voiding.",
      "Contrast climbing the ureter on VCUG = vesicoureteral reflux.", [
        ["img", "Contrast refluxing from the bladder into the ureter", "This makes the diagnosis."],
        ["timing", "Most likely while voiding", "The bladder is under the most pressure then."],
        ["danger", "Severe reflux can cause hydronephrosis", "Pressure is transmitted back to the kidney."]
      ], { g: "look" }),

    C("hm-ileal-conduit", "Ileal conduit", "A piece of ileum used as a urine channel after cystectomy.",
      "No bladder → ureters into a loop of ileum → stoma; urine is always colonized.", [
        ["who", "Radical cystectomy", "The bladder has been removed."],
        ["test", "Urine is always \"dirty\" (bacterial growth)", "The stoma means bacteria always colonize it."],
        ["buzz", "Urine drips from a stoma into an ostomy bag", "There is no reservoir to hold it."]
      ], { g: "upper" }),

    C("hm-lasix-scan", "Renal Lasix scan", "Nuclear scan of each kidney's perfusion, function and drainage.",
      "Which kidney does how much work, and is it obstructed? = Lasix scan.", [
        ["test", "Split function, e.g. right 82% / left 18%", "Results divide the work between the kidneys."],
        ["img", "Tracer that won't wash out after Lasix", "That pattern means obstruction."],
        ["who", "Suspected renal artery stenosis, obstruction or scarring", "It tests perfusion, drainage and filtration."]
      ], { g: "look" }),

    C("hm-renal-biopsy", "Percutaneous renal biopsy", "A core of kidney tissue under ultrasound.",
      "Unexplained nephrotic/nephritic syndrome or AKI = biopsy; bedrest after for bleeding.", [
        ["who", "New idiopathic nephrotic syndrome, acute nephritic syndrome, unexplained AKI", "Tissue guides diagnosis and therapy."],
        ["danger", "Bleeding; bedrest 6-8 hours after", "Bleeding is the major complication."],
        ["avoid", "Bleeding diathesis, uncontrolled HTN, small hyperechoic kidneys", "Small echogenic kidneys mean irreversible disease."]
      ], { g: "look" })
  ], {});
}());
