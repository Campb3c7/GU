/* Urologic Procedures (Gardner), slide by slide. Slide text: data/slide-text-gu-procedures.js (generated).
   Pictures: images/proc-slides/. Question ids "gu-procedures|s<slide>|<i>", "gu-procedures|<lo>|r|<i>": only append. */
(function () {
  "use strict";
  var S = SlideStudy.S, Q = SlideStudy.Q;

  SlideStudy.lecture({
    id: "gu-procedures",
    title: "GU Procedures",
    short: "GU Procedures",
    by: "Gardner",
    img: "images/proc-slides/slide-{nnn}.webp",
    los: [
      {
        id: "lo1", label: "LO 1, 3", title: "Catheters: types, indications and orders",
        objective: "Write appropriate urinary catheter orders. Describe the indications for the genitourinary procedures discussed.",
        slides: [
          S(1, "Title: Urologic procedures", {
            why: "<p>Catheters (types, indications, orders, risks), suprapubic catheters, cystoscopy, ureteral stents, nephrostomy tubes, VCUG, ileal conduit, renal Lasix scan, renal biopsy, then which tests show anatomy versus function.</p>"
          }),
          S(2, "Indwelling (Foley) catheters", {
            why: "<p>Used to <b>drain the bladder</b> or <b>track urine output</b>. Often placed without a good reason or left too long. <b>Assess the need daily</b>. Alternatives: <b>external (condom) catheter, peri-wick, suprapubic, intermittent cath</b>.</p>",
            q: [
              Q("How often should the need for a Foley be reassessed?", "Daily", ["Weekly", "Monthly", "Only at discharge"], "Every day a catheter stays in adds infection risk, because bacteria climb along the tube into the bladder. Reassessing daily means it comes out as soon as there is no longer a real indication."),
              Q("Which is an alternative to an indwelling urethral catheter?", "Intermittent catheterization", ["Nephrostomy tube", "Ureteral stent", "Ileal conduit"], "Intermittent catheterization drains the bladder and then comes out, so no tube sits in the urethra between drainages. That greatly lowers infection risk compared with an indwelling catheter; nephrostomies and stents drain the kidney, not the bladder.")
            ]
          }),
          S(3, "Catheter types", {
            pic: "<ul><li>Drawings: an intermittent straight catheter passed into the bladder; a suprapubic catheter through the lower abdominal wall; a Foley catheter with its balloon in the bladder draining to a leg bag (Foley, Cath-Secure holder, connector, drainage tube, collection bag).</li></ul>",
            why: "<p>Straight cath (in and out), <b>Foley</b> (balloon holds it), <b>suprapubic</b> (through the abdominal wall), and the bag system.</p>",
            q: [
              Q("Which catheter is placed and removed in one go to drain the bladder?", "Intermittent straight catheter", ["Foley", "Suprapubic", "Nephrostomy"], "An intermittent straight catheter has no balloon, so it is passed, drains the bladder and is removed right away. A Foley and a suprapubic catheter stay in place."),
              Q("What keeps a Foley catheter in the bladder?", "An inflated balloon", ["A suture", "A string", "Adhesive tape only"], "After the tip is in the bladder, a balloon near the tip is filled with sterile water. The inflated balloon sits against the bladder neck and keeps the catheter from sliding out.")
            ]
          }),
          S(4, "Indwelling catheter parts", {
            pic: "<ul><li>Labeled Foley: size printed in French scale and millimeters, urine drainage port, balloon port (balloon volume marked), balloon, bladder opening at the tip. Photo of a 3-way catheter. Drainage bag with measuring meter, hook, clip, tamper-resistant seal and needleless urine specimen port.</li></ul>",
            why: "<p>Size is in <b>French</b>; the <b>balloon volume</b> is printed on the balloon port. Speaker notes: <b>smaller is not always better</b>; note the distance from balloon to tip; urine is measured on the bag's meter.</p>",
            q: [
              Q("In what unit is catheter size marked?", "French", ["Gauge", "Inches", "Liters"], "Catheter size is given in French units, where 1 French equals one-third of a millimeter in outer diameter. Gauge is used for needles and IV catheters."),
              Q("Where is the recommended balloon volume found?", "Printed on the balloon port", ["On the bag", "In the chart only", "It is always 50 mL"], "The balloon volume is printed on the balloon port so the right amount is used. Under-filling lets the catheter fall out and over-filling can rupture the balloon."),
              Q("Where is a urine sample taken from a catheter system?", "The needleless specimen port", ["The bottom of the bag", "By disconnecting the tubing", "The balloon port"], "The needleless specimen port lets you draw fresh urine without opening the closed system. Urine in the bag has sat and grown bacteria, and disconnecting the tubing lets germs in.")
            ]
          }),
          S(5, "Indications: monitoring", {
            why: "<p><b>Urine output</b> in the critically ill (hourly to every shift) and during <b>surgery</b> (long cases, big fluid volumes, laparoscopy) to judge fluids and prevent overdistention.</p>",
            q: [
              Q("Which surgical situation is an indication for a Foley?", "Prolonged surgery with large fluid infusion", ["A 10-minute skin biopsy", "Dental extraction", "Cataract surgery"], "Long operations with large fluid infusions need accurate urine output to judge fluid status, and an anesthetized patient cannot void. A Foley allows monitoring and prevents bladder overdistention.")
            ]
          }),
          S(6, "Ordering urine output", {
            why: "<p>Order <b>hourly to every shift</b>. <b>Never q day or q 24 h.</b> Match the <b>nurse:patient ratio</b>. Hourly UOP needs a <b>catheter</b> and a measuring device.</p>",
            q: [
              Q("Which urine output order should never be written?", "Every 24 hours", ["Every hour", "Every 4 hours", "Every shift"], "A daily total comes too late to act on a drop in urine output, which can signal AKI or shock. Output in critical patients is ordered hourly up to every shift."),
              Q("An order for hourly urine output requires what?", "A catheter in the bladder", ["A urinal at bedside", "A diaper weigh", "Nothing"], "Measuring urine every hour requires a catheter that collects all urine into a measured system. Urinals and diaper weights miss volume and are not accurate enough.")
            ]
          }),
          S(7, "Indications: \"I can't pee\"", {
            why: "<p>GU or nearby surgery (urologic, gynecologic, colorectal, pelvic abscess), <b>urinary retention</b> ± outlet obstruction, <b>hematuria with clots</b> (irrigating catheter), <b>neurogenic bladder</b>.</p>",
            q: [
              Q("Which catheter is used for hematuria with clots?", "A special irrigating catheter", ["A condom catheter", "A straight cath", "A nephrostomy"], "Clots can block a regular catheter and cause retention. An irrigating (3-way) catheter flushes saline in and out to wash clots away and keep the catheter draining."),
              Q("Which bladder disorder is a catheter indication?", "Neurogenic bladder", ["Overactive bladder on first visit", "Simple cystitis", "Interstitial cystitis"], "In neurogenic bladder, nerve damage stops the bladder from emptying properly. A catheter drains it to prevent retention, infection and back pressure on the kidneys.")
            ]
          }),
          S(8, "Indications: hygiene", {
            why: "<p><b>Immobilized</b> (stroke, pelvic fracture); <b>open sacral or perineal wounds</b> with incontinence; <b>end-of-life comfort</b>; incontinence only after <b>conservative, behavioral, drug and surgical</b> therapy fail.</p>",
            q: [
              Q("When is a catheter justified for urinary incontinence alone?", "After conservative, behavioral, drug and surgical therapy fail", ["At the first complaint", "For nurse convenience", "Never"], "Catheters carry real risks like infection and trauma, so they are a last resort for incontinence. They are justified only after conservative, behavioral, drug and surgical options fail."),
              Q("Which immobilized patient is a catheter candidate on the slide?", "A patient with a pelvic fracture", ["A walking post-op patient", "A patient with a sprained ankle", "A patient with a cold"], "A pelvic fracture or stroke can leave a patient unable to get up to void safely. A catheter keeps them dry and protects the skin while they are immobilized.")
            ]
          }),
          S(9, "Indications: therapy", {
            why: "<p><b>Intravesical drugs for bladder cancer</b> and <b>irrigation after surgery</b> to remove clots.</p>",
            q: [
              Q("Which cancer treatment is given through a bladder catheter?", "Intravesical therapy for bladder cancer", ["Prostate brachytherapy", "Testicular chemo", "Kidney radiation"], "Intravesical therapy instills drugs like chemotherapy or BCG directly into the bladder through a catheter. That treats bladder cancer locally with fewer whole-body side effects.")
            ]
          }),
          S(10, "Continuous bladder irrigation", {
            pic: "<ul><li>Drawing of a man in bed with a bag of irrigation solution running into a three-way catheter and out to a drainage bag.</li></ul>",
            why: "<p><b>3-way catheter + sterile saline</b> flushes clots in <b>frank hematuria</b>. <b>UOP can't be measured reliably</b>. Clamp it and it works like a normal Foley. The patient can't feel it.</p>",
            q: [
              Q("What fluid is used for continuous bladder irrigation?", "Sterile saline", ["Sterile water with dextrose", "Lactated Ringer's with potassium", "Tap water"], "Continuous bladder irrigation uses sterile saline because it is isotonic and safe if absorbed. Sterile water could be absorbed and cause hemolysis and hyponatremia."),
              Q("What happens when CBI is clamped?", "The catheter works like a normal Foley", ["It must be removed", "The balloon deflates", "Urine stops draining"], "Clamping the irrigation only stops the inflow of saline. The catheter still drains urine through its outflow port, so it works like a normal Foley.")
            ]
          })
        ],
        review: [
          Q("A post-op ICU patient on vasopressors needs close fluid monitoring. Which order is correct?", "Foley with urine output every hour", ["Urine output every 24 hours", "Straight cath once a day", "No catheter, weigh daily"], "A critically ill patient on vasopressors needs urine output checked often to judge perfusion and fluid needs. A Foley with hourly output allows quick changes; daily totals or weights are too slow."),
          Q("A patient with frank hematuria and clots needs a catheter. Which setup?", "3-way catheter with continuous saline irrigation", ["2-way Foley to gravity", "Condom catheter", "Suprapubic only"], "Frank hematuria with clots can block a regular catheter. A 3-way catheter with continuous saline irrigation keeps flushing the bladder so clots cannot obstruct outflow."),
          Q("Which is NOT a good reason for a Foley?", "Nurse convenience in a continent, mobile patient", ["Urinary retention", "Sacral wound with incontinence", "Comfort at end of life"], "A Foley in a continent, mobile patient adds infection risk with no benefit. Retention, a sacral wound with incontinence and end-of-life comfort are real indications.")
        ]
      },
      {
        id: "lo2", label: "LO 2-3", title: "Catheter risks, contraindications and tricks",
        objective: "Discuss the risks of bladder catheters. Describe the contraindications for the genitourinary procedures discussed.",
        slides: [
          S(11, "Catheter contraindications", {
            why: "<p><b>Absolute: urethral injury</b> (pelvic trauma); clues are <b>blood at the meatus</b> or gross hematuria after trauma. <b>Relative: stricture, recent urethral/bladder surgery, artificial sphincter.</b></p>",
            q: [
              Q("Which trauma is typically linked to urethral injury?", "Pelvic trauma", ["Head trauma", "Hand injury", "Chest trauma"], "Pelvic fractures can shear or tear the urethra where it is fixed near the pubis, especially in men. That urethral injury is the only absolute contraindication to a urethral catheter."),
              Q("Recent bladder surgery is what kind of contraindication to a urethral catheter?", "Relative", ["Absolute", "Not a contraindication", "An indication"], "Recent bladder surgery calls for caution but does not ban a catheter, so it is a relative contraindication. Only urethral injury is absolute.")
            ]
          }),
          S(12, "How catheters go wrong", {
            why: "<p><b>Infection (most common)</b>, balloon malfunction, <b>balloon expanded in the urethra</b>, obstruction, bleeding, <b>false passages</b>.</p>",
            q: [
              Q("What is a false passage?", "A new track torn in the urethra by the catheter", ["A normal urethral path", "A kidney stone path", "A fistula to the bowel always"], "A false passage is a new track created when a catheter is forced and tears through the urethral wall instead of following the lumen. It causes bleeding and can lead to strictures."),
              Q("Which complication comes from inflating the balloon too early?", "Urethral injury from balloon expansion in the urethra", ["Kidney stones", "Hypertension", "Hyperkalemia"], "If the balloon is inflated before the tip reaches the bladder, it expands inside the narrow urethra and tears it. Urine must flow first to confirm the tip is in the bladder.")
            ]
          }),
          S(13, "Suspected urethral injury", {
            why: "<p><b>Consult urology</b>: they place a <b>suprapubic</b> catheter or use <b>cystoscopy</b> to place a urethral catheter.</p>",
            q: [
              Q("A urethral injury is suspected. Which two options can urology offer?", "Suprapubic catheter or cystoscopic placement", ["Larger Foley or Coudé", "Nephrostomy or stent", "Condom catheter or diaper"], "Blindly passing a catheter through an injured urethra can worsen the tear. A suprapubic catheter bypasses the urethra, and cystoscopy lets urology see the injury and place a catheter over a wire.")
            ]
          }),
          S(14, "When to remove", {
            why: "<p><b>When it is no longer needed</b>; evaluate <b>daily</b> in the hospital.</p>",
            q: [
              Q("When should a hospital Foley come out?", "As soon as it is no longer needed", ["On day 7 routinely", "Only at discharge", "After a urine culture"], "Each extra catheter day raises the risk of catheter-associated UTI. So a hospital Foley comes out as soon as it is no longer needed, checked daily.")
            ]
          }),
          S(15, "Tips and tricks", {
            pic: "<ul><li>Photo of a Coudé tip catheter: the tip is angled upward beyond the balloon.</li></ul>",
            why: "<p>Hard to place? <b>Coudé tip</b>, <b>cystoscopy over a guidewire</b>, or <b>suprapubic</b>.</p>",
            q: [
              Q("What makes a Coudé catheter different?", "A curved, angled tip", ["No balloon", "Three ports", "It is made of metal"], "A Coudé catheter has a curved, angled tip that can ride over the bump of an enlarged prostate. That helps it pass where a straight Foley catches.")
            ]
          })
        ],
        review: [
          Q("A trauma patient with a pelvic fracture has blood at the meatus. What do you do about bladder drainage?", "Consult urology for suprapubic or cystoscopic placement", ["Place a Foley", "Place a Coudé", "Wait 24 hours"], "Blood at the meatus after a pelvic fracture suggests urethral injury, an absolute contraindication to blind urethral catheterization. Urology places a suprapubic or cystoscopic catheter instead."),
          Q("What is the most common complication of a Foley?", "Infection", ["False passage", "Balloon malfunction", "Bleeding"], "Bacteria travel along the catheter into the bladder, so infection (CAUTI) is the most common Foley complication. The longer it stays, the higher the risk."),
          Q("A Foley won't pass in a man with BPH. What is the first trick?", "Coudé tip catheter", ["Force it", "Larger balloon", "Remove the prostate"], "An enlarged prostate kinks the urethra, so a straight catheter catches on it. A Coudé tip curves up over the prostate; forcing a catheter risks a false passage.")
        ]
      },
      {
        id: "lo3", label: "LO 3", title: "Suprapubic catheters and cystoscopy",
        objective: "Describe the indications and contraindications for the genitourinary procedures discussed.",
        slides: [
          S(16, "Suprapubic catheters", {
            why: "<p>Placed <b>intraoperatively or percutaneously</b>. Versus chronic urethral catheters: <b>no urethral trauma or stricture</b>, <b>less bacteriuria</b> (at least temporarily), <b>more satisfaction</b>, can <b>try to void</b>, <b>less interference with sex</b>.</p>",
            q: [
              Q("Why might a patient prefer a suprapubic over a chronic urethral catheter?", "Less interference with sexual activity", ["It is invisible", "It never needs changing", "No procedure is needed"], "A suprapubic catheter goes through the abdominal wall, leaving the urethra free. That lets the patient be sexually active and avoids urethral irritation and strictures from a long-term urethral catheter."),
              Q("Can a patient with a suprapubic catheter try to void normally?", "Yes, without needing recatheterization", ["No, never", "Only after removal", "Only with a Foley too"], "Because the urethra stays open, a patient with a suprapubic catheter can try to void normally by clamping it. If voiding fails, the catheter is still there, so no new catheterization is needed.")
            ]
          }),
          S(17, "Seldinger technique", {
            pic: "<ul><li>Five panels: A needle into the bladder aspirating urine, B guidewire through the needle, C needle removed with wire in place, D dilator over the wire, E catheter in the bladder.</li></ul>",
            why: "<p><b>Seldinger</b>: ultrasound finds the bladder → needle, aspirate urine → <b>guidewire</b> → remove needle → <b>dilator</b> → catheter over the wire.</p>",
            q: [
              Q("In the Seldinger technique, what is passed through the needle?", "A guidewire", ["The catheter", "A balloon", "A scalpel"], "In the Seldinger technique, a guidewire is passed through the needle into the bladder. The needle is then removed while the wire holds the tract, so a dilator and catheter can follow over it."),
              Q("What widens the opening before the suprapubic catheter goes in?", "A dilator", ["The needle", "A balloon", "A finger"], "A dilator slides over the guidewire to widen the tract through the abdominal wall. That makes room for the catheter, which is larger than the needle.")
            ]
          }),
          S(18, "Percutaneous suprapubic placement", {
            pic: "<ul><li>Three drawings: trocar through the abdominal wall above the pubic symphysis into a full bladder; catheter placed through the trocar sheath; trocar removed, balloon inflated, catheter secured.</li></ul>",
            why: "<p>Sterile technique, local anesthesia ± sedation. <b>Ultrasound verifies a full bladder</b> and <b>no overlying bowel</b>.</p>",
            q: [
              Q("Why must the bladder be full before a percutaneous suprapubic catheter?", "So it rises above the pubis away from bowel", ["To dilute contrast", "To measure capacity", "To stop bleeding"], "A full bladder rises above the pubic bone and pushes bowel out of the way. That makes it a safe target for the needle (standard teaching for why)."),
              Q("What anesthesia is used for percutaneous suprapubic placement?", "Local, with sedation if needed", ["Always general", "None", "Spinal only"], "Percutaneous suprapubic placement is a short bedside procedure through the lower abdomen. Local anesthesia numbs the site, with sedation added only if needed.")
            ]
          }),
          S(19, "Cystoscopy", {
            why: "<p>Looks at the <b>urethra and bladder</b>, often for <b>hematuria</b>. Outpatient by urology. <b>Flexible</b>: dorsal lithotomy + anesthetic gel. <b>Rigid</b>: <b>general anesthesia</b>, more often in <b>women</b>.</p>",
            q: [
              Q("Which patients more often have a rigid cystoscopy?", "Women", ["Men", "Children only", "Nobody"], "The female urethra is short and straight, so a rigid scope passes easily. In men, the longer curved urethra makes a flexible scope more comfortable."),
              Q("What numbs the urethra for a flexible cystoscopy?", "Anesthetic gel", ["General anesthesia", "Spinal block", "Nothing"], "A flexible scope is thin and bends with the urethra, so topical anesthetic gel is enough to numb it. No general or spinal anesthesia is needed.")
            ]
          }),
          S(20, "Cystoscopy technique", {
            pic: "<ul><li>Patient in stirrups with the image on a video monitor; cross-section of a woman's pelvis with the cystoscope through the urethra into the bladder.</li></ul>",
            why: "<p>The scope examines the urethra on the way in. <b>Sterile saline distends the bladder</b> so the walls can be inspected; images go to a <b>video screen</b>.</p>",
            q: [
              Q("Why is saline put into the bladder during cystoscopy?", "To distend it so the walls can be seen", ["To treat infection", "To measure GFR", "To dissolve stones"], "A collapsed bladder hides lesions in its folds. Filling it with sterile saline stretches the walls flat so they can be inspected fully.")
            ]
          }),
          S(21, "What cystoscopy can do", {
            pic: "<ul><li>Cystoscopic photo of a bladder lesion; drawing of a flexible cystoscope in a man's urethra and bladder.</li></ul>",
            why: "<p><b>Evacuate clots</b>, remove <b>polyps and stones</b>, <b>biopsy</b> lesions, <b>dilate strictures</b>. About <b>5-10 minutes</b>.</p>",
            q: [
              Q("Which of these can be done during cystoscopy?", "Biopsy of a bladder mass", ["Kidney transplant", "Nephrostomy", "Prostatectomy"], "Instruments passed through the cystoscope can biopsy masses, remove stones and clots and dilate strictures. A nephrostomy, transplant or prostatectomy needs other approaches."),
              Q("How long does a typical cystoscopy last?", "5-10 minutes", ["1-2 hours", "1 minute", "A whole day"], "Cystoscopy is a quick look at the urethra and bladder and usually takes only 5-10 minutes. That is why it is often done in the office.")
            ]
          })
        ],
        review: [
          Q("A woman with gross hematuria needs her bladder examined under general anesthesia. Which scope?", "Rigid cystoscope", ["Flexible cystoscope with gel only", "Colonoscope", "Ureteroscope"], "A rigid scope is used under general anesthesia and more often in women because their urethra is short and straight. It allows larger instruments for biopsy or clot removal."),
          Q("Before a bedside suprapubic catheter, what must ultrasound show?", "A full bladder with no bowel in front of it", ["An empty bladder", "Hydronephrosis", "A kidney stone"], "Ultrasound must show a full bladder with no bowel loops in front of it before a needle is placed. Otherwise the needle could puncture the bowel."),
          Q("A man with a long-term urethral catheter keeps getting strictures. What catheter avoids this?", "Suprapubic", ["Larger urethral Foley", "Coudé", "3-way"], "A long-term urethral catheter rubs and irritates the urethra, causing strictures. A suprapubic catheter goes through the abdomen, so it avoids urethral trauma.")
        ]
      },
      {
        id: "lo4", label: "LO 3", title: "Ureteral stents and nephrostomy tubes",
        objective: "Describe the indications and contraindications for the genitourinary procedures discussed.",
        slides: [
          S(22, "Ureteral stents", {
            pic: "<ul><li>A double-J (pigtail) stent and a drawing of the stent running from the renal pelvis down the ureter into the bladder.</li></ul>",
            why: "<p>A soft tube in the ureter that drains urine to the bladder despite <b>partial obstruction</b>: stones, tumors (inside or outside), <b>retroperitoneal fibrosis</b>, ureteral damage, clots. Placed at <b>cystoscopy under general anesthesia</b> over a guidewire up to the renal pelvis.</p>",
            q: [
              Q("What kind of obstruction does a ureteral stent bypass?", "Partial obstruction", ["Complete obstruction only", "Urethral obstruction", "Bowel obstruction"], "A ureteral stent is a tube that keeps a channel open past a partial obstruction, like a stone or tumor, so urine can still reach the bladder. A complete blockage may need a nephrostomy."),
              Q("Which fibrotic process can obstruct the ureters and need a stent?", "Retroperitoneal fibrosis", ["Pulmonary fibrosis", "Cystic fibrosis", "Liver fibrosis"], "Retroperitoneal fibrosis wraps scar tissue around the ureters and squeezes them from outside. A stent holds them open so urine can drain."),
              Q("How far up does a ureteral stent reach?", "The renal pelvis", ["The adrenal gland", "The glomerulus", "Only the bladder"], "A ureteral stent runs from the renal pelvis down the ureter into the bladder. Curled ends hold it in place at both ends (double-J).")
            ]
          }),
          S(23, "Stent timing and removal", {
            pic: "<ul><li>Abdominal x-ray with a stent coiled in the left renal pelvis and running down to the bladder.</li></ul>",
            why: "<p>Also placed under <b>fluoroscopy</b>. Usually left about <b>a week</b> to heal; longer → <b>exchange every 3 months</b>. Some have <b>strings</b> for removal without a procedure; others need cystoscopy.</p>",
            q: [
              Q("How long is a ureteral stent generally left in place?", "About a week", ["About a year", "One hour", "Permanently"], "A stent is usually left about a week to let swelling or injury in the ureter heal. If it must stay longer, it is exchanged every 3 months."),
              Q("How is a stent without a string removed?", "Cystoscopy", ["Pulling it out the back", "It dissolves", "Surgery through the flank"], "A stent without a string has no way to be pulled out from the urethra. A cystoscope is passed into the bladder to grab the lower end and remove it.")
            ]
          }),
          S(24, "Percutaneous nephrostomy", {
            pic: "<ul><li>Normal kidney beside a hydronephrotic kidney with a stone blocking the ureter, distended renal pelvis and calyces.</li></ul>",
            why: "<p>PCN <b>decompresses an obstructed ureter</b>. Obstruction by <b>stone, tumor, pregnancy or abscess</b> causes <b>hydronephrosis</b> and loss of function.</p>",
            q: [
              Q("What happens to a kidney above a ureteral obstruction?", "It dilates (hydronephrosis) and loses function", ["It shrinks immediately", "It makes more urine", "Nothing"], "Urine backs up above a blocked ureter, raising pressure and dilating the renal pelvis and calyces (hydronephrosis). Prolonged pressure damages the kidney and it loses function."),
              Q("Which condition is listed as a cause of ureteral obstruction needing PCN?", "Pregnancy", ["Hypertension", "Diabetes", "Gout"], "In pregnancy, the enlarging uterus can compress the ureters, especially the right, causing obstruction. A nephrostomy drains the kidney if needed.")
            ]
          }),
          S(25, "What PCN does", {
            pic: "<ul><li>Drawing of a nephrostomy tube from the back into the kidney draining to a bag; close-up of the tube coiled in the renal pelvis through the skin.</li></ul>",
            why: "<p>The tube in the <b>renal pelvis</b> drains urine, <b>lowers infection risk</b>, and lets the patient get a procedure to fix the obstruction.</p>",
            q: [
              Q("Where does the tip of a nephrostomy tube sit?", "The renal pelvis", ["The bladder", "The ureter at the bladder", "The urethra"], "A nephrostomy tube goes through the back into the renal pelvis, so it drains urine directly from the kidney. It bypasses any blockage in the ureter."),
              Q("Which benefit of a nephrostomy tube is on the slide?", "It lowers the risk of infection", ["It removes the stone", "It cures cancer", "It measures GFR"], "Draining stagnant urine above an obstruction removes where bacteria grow. That lowers the risk of infection and urosepsis.")
            ]
          }),
          S(26, "PCN technique", {
            pic: "<ul><li>Photo of a Malecot tube (orange flared tip) and a pigtail tube (coiled tip).</li></ul>",
            why: "<p>With <b>ultrasound, fluoroscopy or CT</b>, a needle goes through the <b>back</b> to the renal pelvis; confirm with <b>urine aspiration and contrast</b>; dilate; place the tube by <b>Seldinger</b> and suture it. Tubes: <b>Malecot or pigtail</b>.</p>",
            q: [
              Q("Through which body area is a nephrostomy needle passed?", "The back", ["The front of the abdomen", "The urethra", "The groin"], "The kidney sits in the back, so the nephrostomy needle is passed through the back toward the renal pelvis. That avoids the abdominal organs."),
              Q("How is the needle position confirmed in PCN?", "Aspirating urine and injecting contrast", ["Feeling a pop", "Checking the pulse", "Measuring BP"], "Aspirating urine confirms the needle is in the collecting system. Injecting contrast then outlines the renal pelvis on fluoroscopy to confirm the position."),
              Q("Which two tube types are used for nephrostomy?", "Malecot and pigtail", ["Coudé and Foley", "Double-J and string", "Swan-Ganz and arterial"], "Malecot and pigtail tubes have tips that open or curl inside the renal pelvis to hold them in place. Coudé and Foley are bladder catheters.")
            ]
          }),
          S(27, "PCN risks", {
            pic: "<ul><li>Fluoroscopy image of contrast filling the renal collecting system through a nephrostomy tube.</li></ul>",
            why: "<p><b>Bleeding is the most significant risk</b>. Manipulation can cause <b>bacteremia and urosepsis</b>, so give <b>antibiotics before and for 24 h after</b>.</p>",
            q: [
              Q("Why are antibiotics given around nephrostomy placement?", "To prevent bacteremia and urosepsis", ["To prevent bleeding", "To dissolve stones", "To treat pain"], "Manipulating an obstructed, often infected kidney can push bacteria into the bloodstream. Antibiotics before and after the procedure prevent bacteremia and urosepsis."),
              Q("When are antibiotics for PCN started?", "Before the procedure", ["A week after", "Only if fever", "Never"], "Antibiotics are started before nephrostomy placement so they are in the blood when bacteria may be released. They are continued for about 24 hours after.")
            ]
          })
        ],
        review: [
          Q("A man with a 7 mm obstructing stone and a fever has hydronephrosis. Which two drainage options exist?", "Ureteral stent or percutaneous nephrostomy", ["Foley or suprapubic", "VCUG or Lasix scan", "Ileal conduit or cystectomy"], "A ureteral stent or a percutaneous nephrostomy both relieve upper tract obstruction. With fever, draining the infected kidney is urgent, and either option works."),
          Q("A stent placed 4 months ago was never removed. What is the concern?", "It needs exchange every 3 months", ["Nothing, stents are permanent", "It dissolved", "It moved to the kidney forever"], "Stents left too long can crust over, block or become infected. They need exchange every 3 months, so a 4-month-old stent is overdue."),
          Q("After PCN, the patient has rigors and BP 82/50. What is likely?", "Urosepsis", ["Bleeding only", "Allergy to the tube", "Normal reaction"], "Rigors and hypotension after nephrostomy mean bacteria were pushed into the blood during manipulation. That is urosepsis, which needs urgent treatment.")
        ]
      },
      {
        id: "lo5", label: "LO 3-4", title: "VCUG and ileal conduit",
        objective: "Describe the indications for the genitourinary procedures discussed. Correlate anatomy and function with the examinations.",
        slides: [
          S(28, "VCUG", {
            why: "<p>Shows the <b>bladder and urethra while voiding</b>. Catheter, contrast under <b>fluoroscopy</b>. Contrast going up the ureters = <b>vesicoureteral reflux</b>. Also shows <b>diverticula</b> and <b>filling defects</b> (masses).</p>",
            q: [
              Q("How is contrast given in a VCUG?", "Through a bladder catheter", ["IV", "By mouth", "Through a nephrostomy"], "In a VCUG, contrast is put into the bladder through a catheter so the bladder fills like it does naturally. IV contrast would show the kidneys, not bladder function."),
              Q("What does a filling defect in the contrast-filled bladder suggest?", "A mass", ["Reflux", "Normal bladder", "Diverticulum"], "Contrast fills the bladder evenly, so a mass shows up as a gap where contrast is pushed aside. That filling defect suggests a mass.")
            ]
          }),
          S(29, "VCUG: voiding phase", {
            why: "<p>Catheter out, contrast stays in; the patient <b>voids under fluoroscopy</b>. <b>Reflux is most likely during voiding</b> (bladder under pressure). Also checks <b>emptying</b>, urethral diverticula, strictures, masses.</p>",
            q: [
              Q("Why is reflux most likely seen during voiding?", "The bladder is under pressure", ["The catheter is in", "The bladder is empty", "Contrast is diluted"], "During voiding the bladder squeezes hard, raising its pressure. If the valve at the ureter is weak, that pressure pushes contrast up the ureter, so reflux is most likely seen then."),
              Q("Which urethral problem can the voiding phase of VCUG show?", "Stricture", ["Kidney stone", "Prostate cancer grade", "GFR"], "As the patient voids, contrast flows through and outlines the urethra. A narrowed section shows a stricture.")
            ]
          }),
          S(30, "VCUG images", {
            pic: "<ul><li>Three VCUG films: normal (contrast only in the bladder), reflux (contrast up a ureter into the kidney), and severe hydronephrosis from reflux (dilated tortuous ureter and calyces).</li></ul>",
            why: "<p>Normal: contrast stays in the bladder. Reflux: contrast up the ureter. Severe reflux can cause <b>hydronephrosis</b>.</p>",
            q: [
              Q("A VCUG shows contrast in the bladder and up a dilated, tortuous ureter into swollen calyces. What is it?", "Severe reflux with hydronephrosis", ["Normal VCUG", "Bladder tumor", "Urethral stricture"], "Contrast running up a dilated, tortuous ureter into swollen calyces shows urine is refluxing into the kidney. That chronic back pressure has caused hydronephrosis.")
            ]
          }),
          S(31, "Ileal conduit", {
            why: "<p>A <b>urostomy</b> after <b>radical cystectomy</b>: a piece of <b>ileum</b> is removed and the bowel rejoined; the ureters are sewn to the segment; one end closed, the other a <b>stoma</b>.</p>",
            q: [
              Q("When is an ileal conduit created?", "After the bladder is removed", ["For kidney stones", "For BPH", "For UTI"], "An ileal conduit is made when the bladder is removed, usually by radical cystectomy for cancer. It gives urine a new way out of the body."),
              Q("What is attached to the ileal segment?", "The ureters", ["The urethra", "The renal arteries", "The colon"], "The ureters are sewn into a short segment of ileum. Urine drains from the kidneys through the ureters into the ileal segment and out a stoma.")
            ]
          }),
          S(32, "Ileal conduit diagram", {
            pic: "<ul><li>Mayo drawing: harvested portion of small bowel (left), and the kidneys and ureters draining into an ileal conduit that opens on the right lower abdomen (right).</li></ul>",
            why: "<p>The stoma usually sits in the <b>right lower abdomen</b> (standard teaching).</p>",
            q: [
              Q("Where is an ileal conduit stoma usually placed?", "Right lower abdomen", ["Left chest", "Back", "Perineum"], "An ileal conduit stoma usually sits in the right lower abdomen, near where the ileum lies. Urine drains into a bag there.")
            ]
          }),
          S(33, "Living with an ileal conduit", {
            pic: "<ul><li>Drawing of the ureters joined to a segment of intestine ending at a stoma; photo of an ostomy bag on the abdomen; one-piece and two-piece ostomy bags with flange, skin barrier and drainable bag.</li></ul>",
            why: "<p>An <b>ostomy bag</b> collects the urine that drips from the stoma. Because there is a stoma, the <b>urine always has bacteria</b>.</p>",
            q: [
              Q("A urine culture from an ileal conduit grows bacteria. Why is this expected?", "A stoma always lets bacteria in", ["The kidneys are infected", "The lab contaminated it", "Ileum makes bacteria"], "A stoma opens the urinary tract to skin bacteria, so conduit urine is always colonized. A positive culture without symptoms is expected, not an infection.")
            ]
          })
        ],
        review: [
          Q("A child with recurrent febrile UTIs needs a test for reflux. Which phase of the VCUG is most likely to show it?", "Voiding", ["Filling with the catheter", "Before contrast", "After the study is over"], "Reflux happens when bladder pressure pushes urine up a weak ureteral valve. Voiding raises pressure the most, so reflux is most likely seen during the voiding phase."),
          Q("A man with an ileal conduit has bacteria on a routine culture and feels well. What does this mean?", "Expected colonization", ["Urosepsis", "Conduit failure", "Kidney cancer"], "An ileal conduit opens the urinary tract to the outside, so bacteria always colonize it. A positive culture in a well patient is expected and does not need antibiotics."),
          Q("After radical cystectomy, how does urine leave the body with an ileal conduit?", "Through a stoma into an ostomy bag", ["Through the urethra", "Through a nephrostomy", "It is reabsorbed"], "After radical cystectomy, the ureters drain into an ileal segment that opens as a stoma on the abdomen. Urine drips into an ostomy bag.")
        ]
      },
      {
        id: "lo6", label: "LO 3-4", title: "Renal Lasix scan",
        objective: "Describe the indications for the genitourinary procedures discussed. Correlate anatomy and function with the examinations.",
        slides: [
          S(34, "Renal Lasix scan", {
            why: "<p>Renal scintigraphy / nuclear renogram in a <b>well-hydrated</b> patient: blood flow, function and drainage of <b>each kidney</b>. Problems with <b>perfusion</b> (RAS?), <b>drainage</b> (obstruction, hydronephrosis), <b>filtration</b> (CKD, scarring, mass).</p>",
            q: [
              Q("What must the patient be before a renal Lasix scan?", "Well hydrated", ["Fasting and dry", "On dialysis", "Catheterized only"], "The tracer must be filtered and flow through the kidneys to be measured. Good hydration ensures enough urine flow so drainage can be judged accurately."),
              Q("Which perfusion problem can a Lasix scan suggest?", "Renal artery stenosis", ["Prostate cancer", "Bladder stones", "Urethral stricture"], "A Lasix scan shows how much tracer reaches each kidney. Poor uptake on one side suggests reduced blood flow, as from renal artery stenosis.")
            ]
          }),
          S(35, "Gamma camera", {
            why: "<p>A <b>gamma camera</b> over the patient continuously records filtration and excretion of the tracer from each kidney.</p>",
            q: [
              Q("What detects the tracer in a renal Lasix scan?", "A gamma camera", ["An x-ray tube", "An ultrasound probe", "A cystoscope"], "A Lasix scan is nuclear medicine: a radioactive tracer is injected and a gamma camera picks up its radiation as it moves through each kidney. X-ray and ultrasound use different signals.")
            ]
          }),
          S(36, "Reading the Lasix scan", {
            why: "<p>Poor uptake, especially with Lasix = <b>filtration</b> problem. <b>No excretion or washout = obstruction</b>. Reported as <b>split function</b> (right 82%, left 18%).</p>",
            q: [
              Q("On a Lasix scan, tracer enters a kidney but won't wash out even after Lasix. What does it mean?", "Obstruction", ["Normal kidney", "Renal artery stenosis only", "Overhydration"], "Lasix boosts urine flow, which should wash tracer out of a dilated but open system. If tracer stays trapped even after Lasix, something is blocking the outflow, meaning obstruction."),
              Q("A Lasix scan reports right 50% and left 50%. What does it mean?", "Equal function", ["Right kidney failure", "Left kidney failure", "Bladder obstruction"], "Split function shows each kidney's share of total filtration. A 50%/50% split means both kidneys are doing equal work.")
            ]
          })
        ],
        review: [
          Q("A child has a dilated left renal pelvis on ultrasound. Which test tells whether it is truly obstructed?", "Renal Lasix scan", ["VCUG", "Cystoscopy", "Renal biopsy"], "A dilated renal pelvis may be truly blocked or just roomy. On a Lasix scan, tracer washes out of a non-obstructed system after Lasix but stays trapped if obstructed, which ultrasound alone cannot tell."),
          Q("Before a nephrectomy for a tumor, the surgeon wants to know how much the other kidney does. Which test?", "Renal Lasix scan", ["Urinalysis", "Cystoscopy", "VCUG"], "Removing one kidney leaves the patient relying on the other. A Lasix scan gives split function, showing how much the remaining kidney contributes, so the surgeon can predict kidney function after surgery.")
        ]
      },
      {
        id: "lo7", label: "LO 3", title: "Percutaneous renal biopsy",
        objective: "Describe the indications and contraindications for the genitourinary procedures discussed.",
        slides: [
          S(37, "Renal biopsy technique", {
            pic: "<ul><li>Patient prone; ultrasound transducer locating the kidney and a biopsy needle entering the lower pole; inset cross-section of the needle in the kidney.</li></ul>",
            why: "<p>Site found with <b>ultrasound</b>; local anesthesia; core taken with a <b>16 G needle</b>.</p>",
            q: [
              Q("What size needle is used for a percutaneous renal biopsy?", "16 gauge", ["30 gauge", "8 French", "22 gauge spinal"], "A 16-gauge core needle takes a tissue core large enough for the pathologist to see glomeruli and tubules. Smaller needles yield too little tissue."),
              Q("What guides a percutaneous renal biopsy?", "Ultrasound", ["Cystoscopy", "Palpation only", "Fluoroscopy with contrast only"], "Ultrasound shows the kidney and its lower pole in real time, so the needle can be aimed safely away from large vessels. Palpation alone cannot locate it.")
            ]
          }),
          S(38, "Renal biopsy: who and risk", {
            pic: "<ul><li>CT showing a large perinephric hematoma around the kidney after biopsy.</li></ul>",
            why: "<p>Usually <b>interventional radiology</b>. <b>Bedrest 6-8 h</b>. <b>Bleeding is the major complication</b> (on CT in 57-91%). Infection and organ perforation are very rare.</p>",
            q: [
              Q("How often is bleeding seen on CT after renal biopsy?", "57-91%", ["Under 1%", "About 10%", "100%"], "Some bleeding after a kidney biopsy is very common, seen on CT in 57-91% of patients, because the kidney is highly vascular. Most is small and stops on its own."),
              Q("Who usually performs percutaneous renal biopsy?", "Interventional radiology", ["Urology through cystoscopy", "Cardiology", "Dermatology"], "Percutaneous renal biopsy needs imaging guidance to aim the needle, so interventional radiology usually performs it. Urology works through cystoscopy, which does not reach the kidney tissue.")
            ]
          }),
          S(39, "Renal biopsy indications", {
            why: "<p><b>Proteinuria 1-2 g/day</b> (unless DM or HTN), <b>new idiopathic nephrotic syndrome</b> (no DM, HTN, amyloid, cancer), <b>acute nephritic syndrome</b>, <b>AKI with no identifiable cause</b>.</p>",
            q: [
              Q("A diabetic with long-standing HTN has 1.5 g/day of proteinuria. Is a biopsy indicated by the slide?", "No, DM or HTN explains it", ["Yes, always", "Yes, any proteinuria", "Only if creatinine is normal"], "In a diabetic with long-standing HTN, proteinuria of 1-2 g/day is explained by diabetic or hypertensive kidney disease. A biopsy would not change management, so the slide excludes them."),
              Q("Which syndrome is an indication for renal biopsy?", "Acute nephritic syndrome", ["Simple cystitis", "Kidney stone", "BPH"], "Acute nephritic syndrome (hematuria, RBC casts, rising creatinine) has many causes with different treatments. A biopsy identifies the type, guiding therapy.")
            ]
          }),
          S(40, "Renal biopsy contraindications", {
            why: "<p><b>Bleeding diathesis</b>, <b>uncontrolled HTN</b> (until corrected), <b>multiple bilateral cysts</b>, tumor?, horseshoe kidney?, <b>skin or kidney infection</b>, solitary kidney?, <b>small hyperechoic kidneys</b> (irreversible disease).</p>",
            q: [
              Q("Why are small hyperechoic kidneys a contraindication to biopsy?", "They signal irreversible disease", ["They are too hard to find", "They are always cancer", "They bleed less"], "Small, bright (hyperechoic) kidneys are scarred, end-stage kidneys. A biopsy would only show irreversible damage, not change treatment, and scarred kidneys bleed more easily."),
              Q("Which skin condition over the flank is a contraindication to renal biopsy?", "Skin infection at the site", ["A tattoo", "A freckle", "Dry skin"], "A needle through infected skin could carry bacteria into the kidney. So infection at the biopsy site is a contraindication.")
            ]
          }),
          S(41, "Why biopsy", {
            why: "<p>Shows <b>activity and chronicity</b>, guides <b>prognosis and therapy</b>, and confirms kidney involvement in <b>SLE, RA, amyloidosis, multiple myeloma</b>.</p>",
            q: [
              Q("Which systemic disease's kidney involvement can a biopsy confirm?", "Lupus", ["Asthma", "Migraine", "Osteoarthritis"], "Lupus often affects the kidneys, and a biopsy shows the class and activity of lupus nephritis. That guides immunosuppressive treatment.")
            ]
          })
        ],
        review: [
          Q("A patient with lupus has new hematuria, RBC casts and rising creatinine. What test guides therapy?", "Renal biopsy", ["VCUG", "Cystoscopy", "Lasix scan"], "Hematuria, RBC casts and rising creatinine in lupus suggest active lupus nephritis. A renal biopsy shows the class, activity and chronicity, which decides how aggressive therapy should be."),
          Q("A patient on warfarin with INR 3.5 is scheduled for renal biopsy. What is the problem?", "Bleeding diathesis must be corrected first", ["Nothing", "Needs a VCUG first", "Needs a Foley"], "Bleeding is the major risk of renal biopsy, and an INR of 3.5 means the blood will not clot well. Anticoagulation must be corrected first."),
          Q("After renal biopsy, how long should the patient stay in bed?", "6-8 hours", ["15 minutes", "2 weeks", "No restriction"], "Lying flat for 6-8 hours lets the puncture site clot and reduces pressure on the kidney. That lowers the risk of bleeding, the main complication.")
        ]
      },
      {
        id: "lo8", label: "LO 4", title: "Anatomy vs function",
        objective: "Correlate the assessment of anatomy and function of the GU system with the examinations discussed.",
        slides: [
          S(42, "Tests of function", {
            why: "<p><b>Function</b>: BUN/creatinine, urinalysis, urine output.</p>",
            q: [
              Q("Which test is a pure measure of kidney function?", "BUN/creatinine", ["Cystoscopy", "Renal biopsy", "VCUG"], "BUN and creatinine reflect how well the kidneys filter waste, which is function. Cystoscopy, biopsy and VCUG show structure.")
            ]
          }),
          S(43, "Tests of anatomy", {
            why: "<p><b>Anatomy</b>: cystoscopy, renal biopsy.</p>",
            q: [
              Q("Which test is a pure look at anatomy?", "Renal biopsy", ["Urine output", "Urinalysis", "Renal Lasix scan"], "A renal biopsy looks at the kidney tissue itself under the microscope, which is pure anatomy. Urine output, urinalysis and a Lasix scan measure function.")
            ]
          }),
          S(44, "Tests of both", {
            why: "<p><b>CT with IV contrast</b>: anatomy &gt; function. <b>VCUG</b>: anatomy = function. <b>Renal Lasix scan</b>: function &gt; anatomy.</p>",
            q: [
              Q("Which test gives equal anatomy and function information?", "VCUG", ["CT with IV contrast", "Renal Lasix scan", "Urinalysis"], "A VCUG shows the anatomy of the bladder and urethra and how they work during voiding, like reflux. So it gives equal anatomy and function information."),
              Q("Which test leans more toward anatomy than function?", "CT with IV contrast", ["Renal Lasix scan", "Urine output", "BUN"], "CT with IV contrast shows detailed structure, with some function from how contrast is excreted. So it leans toward anatomy; a Lasix scan leans toward function.")
            ]
          })
        ],
        review: [
          Q("Rank these from most function to most anatomy: Lasix scan, VCUG, CT with contrast.", "Lasix scan, VCUG, CT with contrast", ["CT, VCUG, Lasix scan", "VCUG, Lasix, CT", "All equal"], "A Lasix scan is mostly function with some anatomy, a VCUG is equal, and CT with contrast is mostly anatomy with some function. That orders them from most function to most anatomy."),
          Q("Which group lists only functional tests?", "BUN/creatinine, urinalysis, urine output", ["Cystoscopy, biopsy, VCUG", "CT, VCUG, Lasix scan", "Biopsy, BUN, CT"], "BUN/creatinine, urinalysis and urine output all measure what the kidney does, not what it looks like. Cystoscopy, biopsy and CT show structure.")
        ]
      }
    ]
  });
})();
