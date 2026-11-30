/* GU Procedures (Gardner; async, Thu 12/3). Learn/Test/Apply by objective, from the deck
   (source-material/text/gu-procedures.md). Anything not on the slides is marked "(standard teaching)".
   q(prompt, answer, [3 wrong], why, card) builds a question with the answer first; app.js shuffles choices.
   Objective ids are progress keys: never rename. Only append questions. */
(function () {
  "use strict";
  function q(prompt, answer, wrong, why, card) {
    var o = { prompt: prompt, choices: [answer].concat(wrong), correct: 0, explanation: why };
    if (card != null) o.card = card;
    return o;
  }
  window.GU_OBJECTIVES = window.GU_OBJECTIVES || {};
  window.GU_OBJECTIVES["gu-procedures"] = [
    /* ------------------------------------------------------------ 1 */
    {
      id: "01-catheter-orders-and-indications",
      title: "1. Urinary catheters: types, indications and orders",
      description: "Write appropriate urinary catheter orders. Describe the indications for the genitourinary procedures discussed.",
      cards: [
        { title: "Catheter types", highYield: true, html:
          "<table><tr><th>Indwelling (Foley)</th><td>Balloon holds it in the bladder; drains to a bag with a measuring meter</td></tr>" +
          "<tr><th>Intermittent straight cath</th><td>In and out; drains then removed</td></tr>" +
          "<tr><th>Suprapubic</th><td>Through the abdominal wall into the bladder</td></tr>" +
          "<tr><th>External (condom) / peri-wick</th><td>Non-invasive alternatives</td></tr>" +
          "<tr><th>3-way catheter</th><td>Extra port for <b>continuous bladder irrigation</b></td></tr>" +
          "<tr><th>Coudé tip</th><td>Curved tip for difficult passage (for example a big prostate)</td></tr></table>" +
          "<p>Size is in <b>French</b>; the balloon volume is printed on the balloon port. Smaller is not always better; note the distance from balloon to tip.</p>" },
        { title: "Indications", highYield: true, html:
          "<table><tr><th>Monitoring</th><td>Hourly to every-shift <b>urine output in the critically ill</b>; <b>surgery</b> (long cases, big fluid volumes, laparoscopy)</td></tr>" +
          "<tr><th>\"I can't pee\"</th><td>GU or nearby surgery; <b>urinary retention</b> ± outlet obstruction; <b>hematuria with clots</b> (irrigating catheter); <b>neurogenic bladder</b></td></tr>" +
          "<tr><th>Hygiene</th><td><b>Immobilized</b> (stroke, pelvic fracture); <b>open sacral or perineal wounds with incontinence</b>; <b>end-of-life comfort</b>; incontinence after failed conservative, behavioral, drug and surgical therapy</td></tr>" +
          "<tr><th>Therapy</th><td><b>Intravesical drugs for bladder cancer</b>; <b>irrigation</b> after surgery</td></tr></table>" },
        { title: "Writing the order", highYield: true, html:
          "<ul><li><b>Urine output</b> frequency: <b>hourly to every shift</b>; <b>never q day or q 24 h</b></li><li>Frequency must fit the <b>nurse:patient ratio</b></li><li>Hourly UOP needs a <b>catheter in the bladder</b> (a measuring device)</li><li>Re-evaluate <b>daily</b>; remove when no longer needed</li></ul>" +
          "<div class=\"callout\">Sample order (standard teaching): \"Insert 16 Fr Foley catheter, 10 mL balloon, to gravity drainage. Indication: urinary retention. Record urine output every 4 hours; notify provider if under 30 mL/hr for 2 hours. Reassess need daily.\"</div>" },
        { title: "Continuous bladder irrigation", html:
          "<ul><li><b>3-way catheter + sterile saline</b></li><li>Flushes the bladder so <b>clots don't obstruct</b> outflow in <b>frank hematuria</b></li><li><b>Urine output can't be measured reliably</b> during CBI</li><li>Clamp the irrigation and it works like a normal Foley</li><li>Looks uncomfortable, but the patient can't feel it</li></ul>" }
      ],
      test: [
        q("How often can urine output be ordered for a critically ill patient?", "Hourly to every shift", ["Once a day", "Every 24 hours", "Weekly"], "Never order q day or q 24 h urine output.", 2),
        q("What does an hourly urine output order require?", "A catheter in the bladder", ["A bedside commode", "A condom catheter", "Nothing extra"], "Hourly measurement needs a catheter and measuring device.", 2),
        q("What must a urine output order match besides the patient's needs?", "The nurse:patient ratio", ["The cafeteria schedule", "The lab's hours", "The patient's diet"], "Nurses must be able to carry out the order.", 2),
        q("What catheter is used for continuous bladder irrigation?", "A 3-way catheter", ["A straight cath", "A condom catheter", "A suprapubic only"], "The third port carries the irrigation fluid.", 3),
        q("Why is CBI used?", "To keep clots from blocking outflow in frank hematuria", ["To measure urine output", "To treat UTI", "To give chemotherapy"], "Flushing prevents clot retention.", 3),
        q("What can't be measured reliably during CBI?", "Urine output", ["Blood pressure", "Temperature", "Pulse"], "Irrigation fluid mixes with urine.", 3),
        q("Which is a monitoring indication for a Foley?", "Hourly urine output in a critically ill patient", ["A patient who wants convenience", "Routine post-op day 5 with no issues", "Stress incontinence before trying anything else"], "Monitoring the critically ill is a listed indication.", 1),
        q("Which hygiene indication justifies a Foley?", "Open sacral wound in an incontinent patient", ["Mild urge incontinence", "Nurse convenience", "Ambulatory patient with no wounds"], "Keeping urine off a sacral wound is listed.", 1)
      ],
      apply: [
        q("A septic ICU patient needs hourly urine output to guide fluids. What do you order?", "Foley catheter with hourly urine output", ["Daily urine output", "Condom catheter with q 24 h output", "Bedside urinal"], "Hourly UOP requires a catheter in the bladder.", 2),
        q("A man has gross hematuria with clots after a TURP and keeps clotting off his Foley. What do you order?", "3-way catheter with continuous bladder irrigation", ["Remove the catheter", "Straight cath once", "Condom catheter"], "CBI keeps clots from obstructing outflow.", 3),
        q("A nurse asks why the urine output on a CBI patient looks so high. What do you explain?", "Irrigation fluid makes UOP unreliable", ["He has diabetes insipidus", "He is overloaded", "The bag is broken"], "UOP can't be measured reliably during CBI.", 3),
        q("A patient on hospice is incontinent and uncomfortable with frequent linen changes. Is a Foley appropriate?", "Yes, for end-of-life comfort", ["No, never at end of life", "Only a suprapubic", "Only if infected"], "Comfort at end of life is a listed indication.", 1),
        q("A man with acute urinary retention from BPH can't pass a standard Foley. What catheter may pass?", "Coudé tip catheter", ["Smaller straight cath only", "Condom catheter", "3-way catheter"], "The curved Coudé tip rides over the prostate (standard teaching for why).", 0)
      ]
    },
    /* ------------------------------------------------------------ 2 */
    {
      id: "02-catheter-risks-and-contraindications",
      title: "2. Catheter risks, contraindications and alternatives",
      description: "Discuss the risks of bladder catheters. Describe the contraindications for the genitourinary procedures discussed.",
      cards: [
        { title: "Complications", highYield: true, html:
          "<ul><li><b>Infection</b>: the most common (CAUTI)</li><li>Balloon malfunction</li><li><b>Balloon inflated in the urethra</b></li><li>Obstruction</li><li>Bleeding</li><li><b>False passages</b> in the urethra</li></ul>" +
          "<div class=\"callout\">Catheters are often placed without a good reason or left too long. <b>Assess the need every day</b> and remove when no longer needed.</div>" },
        { title: "Contraindications", highYield: true, html:
          "<table><tr><th>Absolute</th><td><b>Urethral injury</b>, usually with <b>pelvic trauma</b>. Clues: <b>blood at the meatus</b>, gross hematuria after trauma</td></tr>" +
          "<tr><th>Relative</th><td><b>Urethral stricture</b>, <b>recent urethral or bladder surgery</b>, <b>artificial sphincter</b></td></tr></table>" +
          "<p>Urethral injury suspected: <b>consult urology</b> for a <b>suprapubic catheter</b> or <b>cystoscopic placement</b>.</p>" },
        { title: "Alternatives and tricks", html:
          "<ul><li><b>External (condom) catheter</b>, peri-wick</li><li><b>Intermittent catheterization</b></li><li><b>Suprapubic catheter</b></li><li>Hard to pass: <b>Coudé tip</b>, <b>cystoscopy over a guidewire</b>, suprapubic</li></ul>" }
      ],
      test: [
        q("What is the most common complication of indwelling catheters?", "Infection", ["Bleeding", "False passage", "Balloon rupture"], "CAUTI is the most common complication.", 0),
        q("What is the only absolute contraindication to a urethral catheter?", "Urethral injury", ["Urethral stricture", "Recent bladder surgery", "Artificial sphincter"], "Passing a catheter can worsen a torn urethra.", 1),
        q("Which finding suggests urethral injury after trauma?", "Blood at the meatus", ["Clear urine", "Normal prostate", "Abdominal bruising only"], "Meatal blood is a classic clue.", 1),
        q("Which is a RELATIVE contraindication to a urethral catheter?", "Artificial urinary sphincter", ["Urethral injury", "Pelvic fracture with blood at the meatus", "None exist"], "Strictures, recent surgery and sphincters are relative.", 1),
        q("Who should place a catheter when urethral injury is suspected?", "Urology", ["Any nurse", "The patient", "Nobody"], "Urology places a suprapubic or uses cystoscopy.", 1),
        q("When should an indwelling catheter be removed?", "As soon as it is no longer needed", ["After 30 days", "At discharge only", "Never"], "Daily review shortens catheter time.", 0),
        q("Which non-invasive alternative to a Foley can a man use?", "External (condom) catheter", ["Suprapubic catheter", "Nephrostomy", "Ureteral stent"], "External catheters avoid the urethra.", 2)
      ],
      apply: [
        q("A motorcyclist with a pelvic fracture has blood at the urethral meatus. The trauma team wants a Foley. What do you do?", "Do not place it; consult urology", ["Place a Foley gently", "Use a smaller Foley", "Use a Coudé tip"], "Suspected urethral injury is an absolute contraindication.", 1),
        q("A hospitalized patient's Foley was placed in the ED 4 days ago for no clear reason and he now walks to the bathroom. What next?", "Remove the catheter", ["Leave it until discharge", "Exchange it for a new one", "Add antibiotics"], "Catheters should come out when no longer needed.", 0),
        q("A catheterized patient develops fever and cloudy urine. What is the most likely cause?", "Catheter-associated UTI", ["Balloon malfunction", "False passage", "Obstruction only"], "Infection is the most common complication.", 0),
        q("After a difficult Foley insertion, a man has severe pain and bleeding when the balloon is inflated and no urine returns. What happened?", "Balloon inflated in the urethra", ["Normal placement", "Bladder rupture", "Kidney stone"], "The balloon was blown up before reaching the bladder.", 0),
        q("A man with a known urethral stricture needs drainage for retention. Which approach fits?", "Urology for cystoscopy over a guidewire or a suprapubic", ["Force a large Foley", "Condom catheter", "Wait and see"], "Stricture is a relative contraindication; use the tricks.", 2)
      ]
    },
    /* ------------------------------------------------------------ 3 */
    {
      id: "03-suprapubic-cystoscopy-stents-pcn",
      title: "3. Suprapubic catheters, cystoscopy, ureteral stents and nephrostomy tubes",
      description: "Describe the indications and contraindications for the genitourinary procedures discussed.",
      cards: [
        { title: "Suprapubic catheter", highYield: true, html:
          "<ul><li>Through the abdominal wall into the bladder, <b>intraoperatively or percutaneously</b></li><li>Pros vs long-term urethral: <b>no urethral trauma or stricture</b>, less bacteriuria (at least for a while), <b>more satisfaction</b>, can try to void, <b>less interference with sex</b></li><li>Percutaneous: sterile, local ± sedation; <b>ultrasound confirms a full bladder</b> and <b>no bowel in the way</b>; <b>Seldinger</b> (needle → urine → guidewire → dilator → catheter)</li></ul>" },
        { title: "Cystoscopy", highYield: true, html:
          "<ul><li>Looks directly at the <b>urethra and bladder</b>; often for <b>hematuria</b></li><li><b>Flexible</b>: outpatient, <b>dorsal lithotomy</b>, anesthetic gel</li><li><b>Rigid</b>: <b>general anesthesia</b>, more often in <b>women</b></li><li>Saline distends the bladder; walls inspected on a video screen</li><li>Can evacuate clots, remove polyps and stones, biopsy lesions, dilate strictures</li><li>Takes <b>5-10 minutes</b></li></ul>" },
        { title: "Ureteral stent vs nephrostomy", highYield: true, html:
          "<table><tr><th></th><th>Ureteral stent</th><th>Percutaneous nephrostomy (PCN)</th></tr>" +
          "<tr><th>What</th><td>Soft tube from renal pelvis to bladder, inside the ureter</td><td>Tube through the <b>back</b> into the <b>renal pelvis</b>, drains to a bag</td></tr>" +
          "<tr><th>Use</th><td><b>Partial</b> obstruction: stone, tumor, retroperitoneal fibrosis, ureteral damage, clot</td><td>Decompress an <b>obstructed</b> ureter (stone, tumor, pregnancy, abscess) with <b>hydronephrosis</b></td></tr>" +
          "<tr><th>How</th><td>At <b>cystoscopy</b> under general anesthesia over a guidewire, or fluoroscopy</td><td>Ultrasound, fluoroscopy or CT guidance; <b>Seldinger</b>; Malecot or pigtail tube</td></tr>" +
          "<tr><th>Time</th><td>About <b>a week</b>; longer → <b>exchange every 3 months</b>; some have strings</td><td>Until the obstruction is fixed</td></tr>" +
          "<tr><th>Main risk</th><td>(standard teaching: discomfort, infection, migration)</td><td><b>Bleeding</b>; bacteremia/urosepsis → antibiotics before and <b>24 h after</b></td></tr></table>" }
      ],
      test: [
        q("Which advantage does a suprapubic catheter have over a chronic urethral catheter?", "No urethral trauma or stricture", ["It never gets infected", "It needs no procedure", "It can't fall out"], "Bypassing the urethra protects it.", 0),
        q("What is ultrasound used for before a percutaneous suprapubic catheter?", "Confirm a full bladder and no overlying bowel", ["Measure prostate size", "Find kidney stones", "Check for hydronephrosis"], "A full bladder with no bowel in the way is safe to puncture.", 0),
        q("What is the Seldinger technique?", "Needle, then guidewire, then dilator, then tube over the wire", ["Open surgical incision", "Blind trocar only", "Laser ablation"], "The wire guides the tube into place.", 0),
        q("Which cystoscopy needs general anesthesia?", "Rigid", ["Flexible", "Neither", "Both always"], "Flexible cystoscopy uses anesthetic gel.", 1),
        q("In what position is a flexible cystoscopy done?", "Dorsal lithotomy", ["Prone", "Left lateral", "Standing"], "Legs up in stirrups.", 1),
        q("How long does a typical cystoscopy take?", "5-10 minutes", ["2 hours", "30 seconds", "Overnight"], "It is a quick outpatient procedure.", 1),
        q("How often must a long-term ureteral stent be exchanged?", "Every 3 months", ["Every week", "Every 5 years", "Never"], "Stents left longer are exchanged every 3 months.", 2),
        q("What is the most significant risk of nephrostomy tube placement?", "Bleeding", ["Infection", "Stent migration", "Stricture"], "The slide highlights bleeding.", 2),
        q("How long are antibiotics continued after PCN placement?", "24 hours", ["2 weeks", "None", "6 months"], "Pre-procedure antibiotics continue for 24 hours.", 2)
      ],
      apply: [
        q("A man with a spinal cord injury has had a urethral Foley for 2 years and now has urethral erosion. Which drainage is better long term?", "Suprapubic catheter", ["Bigger urethral Foley", "Condom catheter only", "Nephrostomy tubes"], "Suprapubic catheters prevent urethral trauma.", 0),
        q("A 65-year-old smoker has painless gross hematuria. Which procedure looks directly at the bladder?", "Cystoscopy", ["VCUG", "Renal Lasix scan", "Renal biopsy"], "Cystoscopy is used to work up hematuria.", 1),
        q("A pregnant woman with a stone blocking her ureter has hydronephrosis and fever. Which procedure drains the kidney through the back?", "Percutaneous nephrostomy", ["Suprapubic catheter", "Foley catheter", "VCUG"], "PCN decompresses an obstructed kidney.", 2),
        q("After a ureteroscopy for a stone, a stent is left with a string out the urethra. Why the string?", "So it can be pulled out without another procedure", ["To measure urine", "To irrigate the bladder", "To give antibiotics"], "Stents without strings need cystoscopy to remove.", 2),
        q("After PCN placement, a patient's Hgb drops from 12 to 9 and the tube drains bright red blood. What is the likely complication?", "Bleeding", ["Urosepsis", "Allergic reaction", "Stent migration"], "Bleeding is the most significant PCN risk.", 2)
      ]
    },
    /* ------------------------------------------------------------ 4 */
    {
      id: "04-vcug-conduit-lasix-scan-biopsy",
      title: "4. VCUG, ileal conduit, renal Lasix scan and renal biopsy",
      description: "Describe the indications and contraindications for the genitourinary procedures discussed.",
      cards: [
        { title: "VCUG", highYield: true, html:
          "<ul><li>Looks at the <b>bladder and urethra while voiding</b></li><li>Catheter → contrast into bladder under <b>fluoroscopy</b>; catheter removed; patient voids under fluoroscopy</li><li>Contrast going up the ureters = <b>vesicoureteral reflux</b>, most likely <b>during voiding</b> (bladder under pressure)</li><li>Also shows diverticula, filling defects (masses), emptying, urethral strictures</li><li>Severe reflux can cause <b>hydronephrosis</b></li></ul>" },
        { title: "Ileal conduit", highYield: true, html:
          "<ul><li>Urinary diversion (urostomy) after <b>radical cystectomy</b></li><li>A segment of <b>ileum</b> is removed (bowel rejoined); <b>ureters</b> sewn to it; one end closed, the other a <b>stoma</b></li><li>Ostomy bag collects urine</li><li><b>Urine always grows bacteria</b> (a stoma is never sterile), so don't treat a positive culture without symptoms (standard teaching)</li></ul>" },
        { title: "Renal Lasix scan", highYield: true, html:
          "<ul><li>Renal scintigraphy / nuclear renogram in a <b>well-hydrated</b> patient</li><li>IV tracer filtered and excreted; <b>gamma camera</b> records each kidney</li><li><b>Perfusion</b> (renal artery stenosis), <b>drainage</b> (obstruction, hydronephrosis), <b>filtration</b> (CKD, scarring, mass)</li><li>Poor uptake = filtration problem; <b>no washout after Lasix = obstruction</b></li><li>Reported as <b>split function</b>, for example right 82%, left 18%</li></ul>" },
        { title: "Percutaneous renal biopsy", highYield: true, html:
          "<ul><li><b>Ultrasound-guided</b>, local anesthesia, <b>16 G core needle</b>; usually <b>interventional radiology</b></li><li><b>Bedrest 6-8 hours</b>; <b>bleeding is the major complication</b> (seen on CT in 57-91%); infection and organ perforation are rare</li></ul>" +
          "<table><tr><th>Indications</th><td><b>Proteinuria 1-2 g/day</b> (unless DM or HTN explains it); <b>new idiopathic nephrotic syndrome</b>; <b>acute nephritic syndrome</b>; <b>AKI with no cause</b></td></tr>" +
          "<tr><th>Contraindications</th><td><b>Bleeding diathesis</b>, <b>uncontrolled HTN</b>, multiple bilateral cysts, tumor?, horseshoe kidney?, skin/kidney infection, solitary kidney?, <b>small hyperechoic kidneys</b> (irreversible disease)</td></tr></table>" +
          "<p>Biopsy shows activity vs chronicity and kidney involvement in SLE, RA, amyloidosis, myeloma.</p>" }
      ],
      test: [
        q("What does a VCUG diagnose when contrast flows up the ureters?", "Vesicoureteral reflux", ["Bladder cancer", "Renal artery stenosis", "Kidney stones"], "Backflow of contrast means reflux.", 0),
        q("When is vesicoureteral reflux most likely to show on VCUG?", "During voiding", ["Before contrast", "While the catheter is in", "Never"], "The bladder is under pressure while voiding.", 0),
        q("What imaging is used during a VCUG?", "Fluoroscopy", ["MRI", "Ultrasound only", "Nuclear camera"], "Real-time x-ray shows contrast moving.", 0),
        q("Which bowel segment forms an ileal conduit?", "Ileum", ["Colon", "Stomach", "Duodenum"], "A piece of ileum carries urine to a stoma.", 1),
        q("Why does urine from an ileal conduit always grow bacteria?", "The stoma is open to the skin", ["The patient has a UTI", "The kidneys are infected", "Lab error"], "A stoma is never sterile.", 1),
        q("What does a renal Lasix scan measure?", "Blood flow, function and drainage of each kidney", ["Bladder pressure", "Prostate size", "Urethral strictures"], "It is a nuclear test of each kidney's work.", 2),
        q("How are renal Lasix scan results reported?", "As each kidney's share of function", ["As a GFR only", "As a Gleason score", "As a T stage"], "For example right 82%, left 18%.", 2),
        q("What is the major complication of percutaneous renal biopsy?", "Bleeding", ["Infection", "Bowel perforation", "Stroke"], "Bleeding is seen on CT in 57-91%.", 3),
        q("How long should a patient stay on bedrest after renal biopsy?", "6-8 hours", ["30 minutes", "3 days", "No bedrest"], "Bedrest lowers bleeding risk.", 3),
        q("Which finding is a contraindication to renal biopsy?", "Small hyperechoic kidneys", ["New nephrotic syndrome", "Acute nephritic syndrome", "Unexplained AKI"], "Small bright kidneys mean irreversible disease.", 3)
      ],
      apply: [
        q("A 3-year-old has had three febrile UTIs. Which test looks for vesicoureteral reflux?", "VCUG", ["Renal biopsy", "Cystoscopy", "Lasix scan"], "VCUG shows contrast refluxing up the ureters.", 0),
        q("A man with an ileal conduit after cystectomy has a urine culture growing E. coli but no fever or pain. What do you do?", "No treatment, conduit urine always grows bacteria", ["IV antibiotics", "Remove the conduit", "Nephrostomy"], "Bacteria in conduit urine is expected (standard teaching for not treating).", 1),
        q("A child with hydronephrosis needs to know whether it is obstructive. Which test shows drainage after Lasix?", "Renal Lasix scan", ["VCUG", "Cystoscopy", "Renal biopsy"], "No washout after Lasix means obstruction.", 2),
        q("A 35-year-old has new nephrotic syndrome with no diabetes, HTN or cancer. What test establishes the cause?", "Renal biopsy", ["Renal Lasix scan", "VCUG", "Cystoscopy"], "New idiopathic nephrotic syndrome is a biopsy indication.", 3),
        q("A patient needs a renal biopsy but her BP is 210/120. What should happen first?", "Control the blood pressure", ["Biopsy now", "Give heparin", "Do a VCUG"], "Uncontrolled HTN is a contraindication until corrected.", 3),
        q("A Lasix scan shows the right kidney doing 82% of the work and the left 18%. What does this mean?", "The left kidney has poor function", ["Both are normal", "The right kidney is failing", "The bladder is obstructed"], "Split function shows the left contributes little.", 2)
      ]
    },
    /* ------------------------------------------------------------ 5 */
    {
      id: "05-anatomy-vs-function",
      title: "5. GU tests: anatomy vs function",
      description: "Correlate the assessment of anatomy and function of the GU system with the examinations discussed.",
      cards: [
        { title: "Which test shows what", highYield: true, html:
          "<table><tr><th>Function only</th><td><b>BUN/creatinine</b>, <b>urinalysis</b>, <b>urine output</b></td></tr>" +
          "<tr><th>Anatomy only</th><td><b>Cystoscopy</b>, <b>renal biopsy</b></td></tr>" +
          "<tr><th>Both</th><td><b>CT with IV contrast</b>: anatomy &gt; function<br><b>VCUG</b>: anatomy = function<br><b>Renal Lasix scan</b>: function &gt; anatomy</td></tr></table>" }
      ],
      test: [
        q("Which GU test shows function only?", "BUN and creatinine", ["Cystoscopy", "Renal biopsy", "CT with contrast"], "Labs show how well the kidney works, not what it looks like.", 0),
        q("Which GU test shows anatomy only?", "Cystoscopy", ["Urine output", "Urinalysis", "Renal Lasix scan"], "Cystoscopy shows structure.", 0),
        q("Which test shows anatomy and function equally?", "VCUG", ["CT with IV contrast", "Renal Lasix scan", "Urinalysis"], "VCUG shows structure and the act of voiding.", 0),
        q("Which test shows function more than anatomy?", "Renal Lasix scan", ["CT with IV contrast", "Cystoscopy", "Renal biopsy"], "The scan measures each kidney's work.", 0),
        q("Which test shows anatomy more than function?", "CT with IV contrast", ["Renal Lasix scan", "Urine output", "BUN"], "CT shows structure in detail with some excretion data.", 0)
      ],
      apply: [
        q("You want to know how much each kidney contributes before removing one. Which test fits?", "Renal Lasix scan", ["Cystoscopy", "Urinalysis", "VCUG"], "It reports split function.", 0),
        q("You want to see a bladder tumor's surface and biopsy it. Which test fits?", "Cystoscopy", ["BUN/creatinine", "Lasix scan", "Urine output"], "Cystoscopy shows anatomy directly.", 0),
        q("A post-op patient's kidneys are being followed hour by hour. Which measure of function is simplest?", "Urine output", ["Renal biopsy", "Cystoscopy", "CT with contrast"], "Urine output is a bedside function measure.", 0)
      ]
    }
  ];
})();
