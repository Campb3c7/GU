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
              Q("How often should the need for a Foley be reassessed?", "Daily", ["Weekly", "Monthly", "Only at discharge"], "Daily review reduces complications."),
              Q("Which is an alternative to an indwelling urethral catheter?", "Intermittent catheterization", ["Nephrostomy tube", "Ureteral stent", "Ileal conduit"], "Intermittent, external and suprapubic catheters are alternatives.")
            ]
          }),
          S(3, "Catheter types", {
            pic: "<ul><li>Drawings: an intermittent straight catheter passed into the bladder; a suprapubic catheter through the lower abdominal wall; a Foley catheter with its balloon in the bladder draining to a leg bag (Foley, Cath-Secure holder, connector, drainage tube, collection bag).</li></ul>",
            why: "<p>Straight cath (in and out), <b>Foley</b> (balloon holds it), <b>suprapubic</b> (through the abdominal wall), and the bag system.</p>",
            q: [
              Q("Which catheter is placed and removed in one go to drain the bladder?", "Intermittent straight catheter", ["Foley", "Suprapubic", "Nephrostomy"], "A straight cath drains then comes out."),
              Q("What keeps a Foley catheter in the bladder?", "An inflated balloon", ["A suture", "A string", "Adhesive tape only"], "The balloon sits at the bladder neck.")
            ]
          }),
          S(4, "Indwelling catheter parts", {
            pic: "<ul><li>Labeled Foley: size printed in French scale and millimeters, urine drainage port, balloon port (balloon volume marked), balloon, bladder opening at the tip. Photo of a 3-way catheter. Drainage bag with measuring meter, hook, clip, tamper-resistant seal and needleless urine specimen port.</li></ul>",
            why: "<p>Size is in <b>French</b>; the <b>balloon volume</b> is printed on the balloon port. Speaker notes: <b>smaller is not always better</b>; note the distance from balloon to tip; urine is measured on the bag's meter.</p>",
            q: [
              Q("In what unit is catheter size marked?", "French", ["Gauge", "Inches", "Liters"], "Catheters are sized in French."),
              Q("Where is the recommended balloon volume found?", "Printed on the balloon port", ["On the bag", "In the chart only", "It is always 50 mL"], "The slide notes the volume is marked on the port."),
              Q("Where is a urine sample taken from a catheter system?", "The needleless specimen port", ["The bottom of the bag", "By disconnecting the tubing", "The balloon port"], "The bag system has a dedicated specimen port.")
            ]
          }),
          S(5, "Indications: monitoring", {
            why: "<p><b>Urine output</b> in the critically ill (hourly to every shift) and during <b>surgery</b> (long cases, big fluid volumes, laparoscopy) to judge fluids and prevent overdistention.</p>",
            q: [
              Q("Which surgical situation is an indication for a Foley?", "Prolonged surgery with large fluid infusion", ["A 10-minute skin biopsy", "Dental extraction", "Cataract surgery"], "Long cases and big fluid loads need monitoring.")
            ]
          }),
          S(6, "Ordering urine output", {
            why: "<p>Order <b>hourly to every shift</b>. <b>Never q day or q 24 h.</b> Match the <b>nurse:patient ratio</b>. Hourly UOP needs a <b>catheter</b> and a measuring device.</p>",
            q: [
              Q("Which urine output order should never be written?", "Every 24 hours", ["Every hour", "Every 4 hours", "Every shift"], "Daily totals are too slow to act on."),
              Q("An order for hourly urine output requires what?", "A catheter in the bladder", ["A urinal at bedside", "A diaper weigh", "Nothing"], "Accurate hourly volumes need a catheter.")
            ]
          }),
          S(7, "Indications: \"I can't pee\"", {
            why: "<p>GU or nearby surgery (urologic, gynecologic, colorectal, pelvic abscess), <b>urinary retention</b> ± outlet obstruction, <b>hematuria with clots</b> (irrigating catheter), <b>neurogenic bladder</b>.</p>",
            q: [
              Q("Which catheter is used for hematuria with clots?", "A special irrigating catheter", ["A condom catheter", "A straight cath", "A nephrostomy"], "Irrigation clears clots."),
              Q("Which bladder disorder is a catheter indication?", "Neurogenic bladder", ["Overactive bladder on first visit", "Simple cystitis", "Interstitial cystitis"], "Neurogenic bladder may not empty.")
            ]
          }),
          S(8, "Indications: hygiene", {
            why: "<p><b>Immobilized</b> (stroke, pelvic fracture); <b>open sacral or perineal wounds</b> with incontinence; <b>end-of-life comfort</b>; incontinence only after <b>conservative, behavioral, drug and surgical</b> therapy fail.</p>",
            q: [
              Q("When is a catheter justified for urinary incontinence alone?", "After conservative, behavioral, drug and surgical therapy fail", ["At the first complaint", "For nurse convenience", "Never"], "Catheters are a last resort for incontinence."),
              Q("Which immobilized patient is a catheter candidate on the slide?", "A patient with a pelvic fracture", ["A walking post-op patient", "A patient with a sprained ankle", "A patient with a cold"], "Stroke and pelvic fracture are listed.")
            ]
          }),
          S(9, "Indications: therapy", {
            why: "<p><b>Intravesical drugs for bladder cancer</b> and <b>irrigation after surgery</b> to remove clots.</p>",
            q: [
              Q("Which cancer treatment is given through a bladder catheter?", "Intravesical therapy for bladder cancer", ["Prostate brachytherapy", "Testicular chemo", "Kidney radiation"], "Drugs are instilled into the bladder.")
            ]
          }),
          S(10, "Continuous bladder irrigation", {
            pic: "<ul><li>Drawing of a man in bed with a bag of irrigation solution running into a three-way catheter and out to a drainage bag.</li></ul>",
            why: "<p><b>3-way catheter + sterile saline</b> flushes clots in <b>frank hematuria</b>. <b>UOP can't be measured reliably</b>. Clamp it and it works like a normal Foley. The patient can't feel it.</p>",
            q: [
              Q("What fluid is used for continuous bladder irrigation?", "Sterile saline", ["Sterile water with dextrose", "Lactated Ringer's with potassium", "Tap water"], "The slide specifies sterile saline."),
              Q("What happens when CBI is clamped?", "The catheter works like a normal Foley", ["It must be removed", "The balloon deflates", "Urine stops draining"], "Clamping stops the inflow only.")
            ]
          })
        ],
        review: [
          Q("A post-op ICU patient on vasopressors needs close fluid monitoring. Which order is correct?", "Foley with urine output every hour", ["Urine output every 24 hours", "Straight cath once a day", "No catheter, weigh daily"], "Hourly UOP with a catheter fits the critically ill."),
          Q("A patient with frank hematuria and clots needs a catheter. Which setup?", "3-way catheter with continuous saline irrigation", ["2-way Foley to gravity", "Condom catheter", "Suprapubic only"], "CBI prevents clot obstruction."),
          Q("Which is NOT a good reason for a Foley?", "Nurse convenience in a continent, mobile patient", ["Urinary retention", "Sacral wound with incontinence", "Comfort at end of life"], "Catheters need a real indication.")
        ]
      },
      {
        id: "lo2", label: "LO 2-3", title: "Catheter risks, contraindications and tricks",
        objective: "Discuss the risks of bladder catheters. Describe the contraindications for the genitourinary procedures discussed.",
        slides: [
          S(11, "Catheter contraindications", {
            why: "<p><b>Absolute: urethral injury</b> (pelvic trauma); clues are <b>blood at the meatus</b> or gross hematuria after trauma. <b>Relative: stricture, recent urethral/bladder surgery, artificial sphincter.</b></p>",
            q: [
              Q("Which trauma is typically linked to urethral injury?", "Pelvic trauma", ["Head trauma", "Hand injury", "Chest trauma"], "Pelvic fractures can tear the urethra."),
              Q("Recent bladder surgery is what kind of contraindication to a urethral catheter?", "Relative", ["Absolute", "Not a contraindication", "An indication"], "Relative contraindications need caution, not a ban.")
            ]
          }),
          S(12, "How catheters go wrong", {
            why: "<p><b>Infection (most common)</b>, balloon malfunction, <b>balloon expanded in the urethra</b>, obstruction, bleeding, <b>false passages</b>.</p>",
            q: [
              Q("What is a false passage?", "A new track torn in the urethra by the catheter", ["A normal urethral path", "A kidney stone path", "A fistula to the bowel always"], "Forcing a catheter can create a false channel."),
              Q("Which complication comes from inflating the balloon too early?", "Urethral injury from balloon expansion in the urethra", ["Kidney stones", "Hypertension", "Hyperkalemia"], "The balloon must be in the bladder before inflation.")
            ]
          }),
          S(13, "Suspected urethral injury", {
            why: "<p><b>Consult urology</b>: they place a <b>suprapubic</b> catheter or use <b>cystoscopy</b> to place a urethral catheter.</p>",
            q: [
              Q("A urethral injury is suspected. Which two options can urology offer?", "Suprapubic catheter or cystoscopic placement", ["Larger Foley or Coudé", "Nephrostomy or stent", "Condom catheter or diaper"], "Both avoid blind passage through an injured urethra.")
            ]
          }),
          S(14, "When to remove", {
            why: "<p><b>When it is no longer needed</b>; evaluate <b>daily</b> in the hospital.</p>",
            q: [
              Q("When should a hospital Foley come out?", "As soon as it is no longer needed", ["On day 7 routinely", "Only at discharge", "After a urine culture"], "Each extra day raises infection risk.")
            ]
          }),
          S(15, "Tips and tricks", {
            pic: "<ul><li>Photo of a Coudé tip catheter: the tip is angled upward beyond the balloon.</li></ul>",
            why: "<p>Hard to place? <b>Coudé tip</b>, <b>cystoscopy over a guidewire</b>, or <b>suprapubic</b>.</p>",
            q: [
              Q("What makes a Coudé catheter different?", "A curved, angled tip", ["No balloon", "Three ports", "It is made of metal"], "The bent tip helps pass the prostatic urethra.")
            ]
          })
        ],
        review: [
          Q("A trauma patient with a pelvic fracture has blood at the meatus. What do you do about bladder drainage?", "Consult urology for suprapubic or cystoscopic placement", ["Place a Foley", "Place a Coudé", "Wait 24 hours"], "Urethral injury is an absolute contraindication to blind placement."),
          Q("What is the most common complication of a Foley?", "Infection", ["False passage", "Balloon malfunction", "Bleeding"], "CAUTI is most common."),
          Q("A Foley won't pass in a man with BPH. What is the first trick?", "Coudé tip catheter", ["Force it", "Larger balloon", "Remove the prostate"], "The angled tip passes the enlarged prostate.")
        ]
      },
      {
        id: "lo3", label: "LO 3", title: "Suprapubic catheters and cystoscopy",
        objective: "Describe the indications and contraindications for the genitourinary procedures discussed.",
        slides: [
          S(16, "Suprapubic catheters", {
            why: "<p>Placed <b>intraoperatively or percutaneously</b>. Versus chronic urethral catheters: <b>no urethral trauma or stricture</b>, <b>less bacteriuria</b> (at least temporarily), <b>more satisfaction</b>, can <b>try to void</b>, <b>less interference with sex</b>.</p>",
            q: [
              Q("Why might a patient prefer a suprapubic over a chronic urethral catheter?", "Less interference with sexual activity", ["It is invisible", "It never needs changing", "No procedure is needed"], "Leaving the urethra free helps sexual function."),
              Q("Can a patient with a suprapubic catheter try to void normally?", "Yes, without needing recatheterization", ["No, never", "Only after removal", "Only with a Foley too"], "The urethra stays open for voiding trials.")
            ]
          }),
          S(17, "Seldinger technique", {
            pic: "<ul><li>Five panels: A needle into the bladder aspirating urine, B guidewire through the needle, C needle removed with wire in place, D dilator over the wire, E catheter in the bladder.</li></ul>",
            why: "<p><b>Seldinger</b>: ultrasound finds the bladder → needle, aspirate urine → <b>guidewire</b> → remove needle → <b>dilator</b> → catheter over the wire.</p>",
            q: [
              Q("In the Seldinger technique, what is passed through the needle?", "A guidewire", ["The catheter", "A balloon", "A scalpel"], "The wire keeps access while the needle is removed."),
              Q("What widens the opening before the suprapubic catheter goes in?", "A dilator", ["The needle", "A balloon", "A finger"], "The dilator expands the tract.")
            ]
          }),
          S(18, "Percutaneous suprapubic placement", {
            pic: "<ul><li>Three drawings: trocar through the abdominal wall above the pubic symphysis into a full bladder; catheter placed through the trocar sheath; trocar removed, balloon inflated, catheter secured.</li></ul>",
            why: "<p>Sterile technique, local anesthesia ± sedation. <b>Ultrasound verifies a full bladder</b> and <b>no overlying bowel</b>.</p>",
            q: [
              Q("Why must the bladder be full before a percutaneous suprapubic catheter?", "So it rises above the pubis away from bowel", ["To dilute contrast", "To measure capacity", "To stop bleeding"], "A distended bladder is a safe target (standard teaching for why)."),
              Q("What anesthesia is used for percutaneous suprapubic placement?", "Local, with sedation if needed", ["Always general", "None", "Spinal only"], "The slide lists local plus optional sedation.")
            ]
          }),
          S(19, "Cystoscopy", {
            why: "<p>Looks at the <b>urethra and bladder</b>, often for <b>hematuria</b>. Outpatient by urology. <b>Flexible</b>: dorsal lithotomy + anesthetic gel. <b>Rigid</b>: <b>general anesthesia</b>, more often in <b>women</b>.</p>",
            q: [
              Q("Which patients more often have a rigid cystoscopy?", "Women", ["Men", "Children only", "Nobody"], "The slide notes rigid scopes are used more in women."),
              Q("What numbs the urethra for a flexible cystoscopy?", "Anesthetic gel", ["General anesthesia", "Spinal block", "Nothing"], "Flexible cystoscopy uses topical gel.")
            ]
          }),
          S(20, "Cystoscopy technique", {
            pic: "<ul><li>Patient in stirrups with the image on a video monitor; cross-section of a woman's pelvis with the cystoscope through the urethra into the bladder.</li></ul>",
            why: "<p>The scope examines the urethra on the way in. <b>Sterile saline distends the bladder</b> so the walls can be inspected; images go to a <b>video screen</b>.</p>",
            q: [
              Q("Why is saline put into the bladder during cystoscopy?", "To distend it so the walls can be seen", ["To treat infection", "To measure GFR", "To dissolve stones"], "A collapsed bladder hides lesions.")
            ]
          }),
          S(21, "What cystoscopy can do", {
            pic: "<ul><li>Cystoscopic photo of a bladder lesion; drawing of a flexible cystoscope in a man's urethra and bladder.</li></ul>",
            why: "<p><b>Evacuate clots</b>, remove <b>polyps and stones</b>, <b>biopsy</b> lesions, <b>dilate strictures</b>. About <b>5-10 minutes</b>.</p>",
            q: [
              Q("Which of these can be done during cystoscopy?", "Biopsy of a bladder mass", ["Kidney transplant", "Nephrostomy", "Prostatectomy"], "Cystoscopy can biopsy, remove stones and dilate strictures."),
              Q("How long does a typical cystoscopy last?", "5-10 minutes", ["1-2 hours", "1 minute", "A whole day"], "It is brief.")
            ]
          })
        ],
        review: [
          Q("A woman with gross hematuria needs her bladder examined under general anesthesia. Which scope?", "Rigid cystoscope", ["Flexible cystoscope with gel only", "Colonoscope", "Ureteroscope"], "Rigid cystoscopy uses general anesthesia and is used more in women."),
          Q("Before a bedside suprapubic catheter, what must ultrasound show?", "A full bladder with no bowel in front of it", ["An empty bladder", "Hydronephrosis", "A kidney stone"], "Safe access needs distension and no bowel."),
          Q("A man with a long-term urethral catheter keeps getting strictures. What catheter avoids this?", "Suprapubic", ["Larger urethral Foley", "Coudé", "3-way"], "Suprapubic catheters prevent urethral trauma and stricture.")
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
              Q("What kind of obstruction does a ureteral stent bypass?", "Partial obstruction", ["Complete obstruction only", "Urethral obstruction", "Bowel obstruction"], "The slide highlights partial obstruction."),
              Q("Which fibrotic process can obstruct the ureters and need a stent?", "Retroperitoneal fibrosis", ["Pulmonary fibrosis", "Cystic fibrosis", "Liver fibrosis"], "It squeezes the ureters from outside."),
              Q("How far up does a ureteral stent reach?", "The renal pelvis", ["The adrenal gland", "The glomerulus", "Only the bladder"], "It spans from renal pelvis to bladder.")
            ]
          }),
          S(23, "Stent timing and removal", {
            pic: "<ul><li>Abdominal x-ray with a stent coiled in the left renal pelvis and running down to the bladder.</li></ul>",
            why: "<p>Also placed under <b>fluoroscopy</b>. Usually left about <b>a week</b> to heal; longer → <b>exchange every 3 months</b>. Some have <b>strings</b> for removal without a procedure; others need cystoscopy.</p>",
            q: [
              Q("How long is a ureteral stent generally left in place?", "About a week", ["About a year", "One hour", "Permanently"], "A week allows healing."),
              Q("How is a stent without a string removed?", "Cystoscopy", ["Pulling it out the back", "It dissolves", "Surgery through the flank"], "Stringless stents need cystoscopic retrieval.")
            ]
          }),
          S(24, "Percutaneous nephrostomy", {
            pic: "<ul><li>Normal kidney beside a hydronephrotic kidney with a stone blocking the ureter, distended renal pelvis and calyces.</li></ul>",
            why: "<p>PCN <b>decompresses an obstructed ureter</b>. Obstruction by <b>stone, tumor, pregnancy or abscess</b> causes <b>hydronephrosis</b> and loss of function.</p>",
            q: [
              Q("What happens to a kidney above a ureteral obstruction?", "It dilates (hydronephrosis) and loses function", ["It shrinks immediately", "It makes more urine", "Nothing"], "Back pressure dilates the collecting system."),
              Q("Which condition is listed as a cause of ureteral obstruction needing PCN?", "Pregnancy", ["Hypertension", "Diabetes", "Gout"], "The gravid uterus can compress the ureter.")
            ]
          }),
          S(25, "What PCN does", {
            pic: "<ul><li>Drawing of a nephrostomy tube from the back into the kidney draining to a bag; close-up of the tube coiled in the renal pelvis through the skin.</li></ul>",
            why: "<p>The tube in the <b>renal pelvis</b> drains urine, <b>lowers infection risk</b>, and lets the patient get a procedure to fix the obstruction.</p>",
            q: [
              Q("Where does the tip of a nephrostomy tube sit?", "The renal pelvis", ["The bladder", "The ureter at the bladder", "The urethra"], "It drains the collecting system directly."),
              Q("Which benefit of a nephrostomy tube is on the slide?", "It lowers the risk of infection", ["It removes the stone", "It cures cancer", "It measures GFR"], "Draining stagnant urine reduces infection.")
            ]
          }),
          S(26, "PCN technique", {
            pic: "<ul><li>Photo of a Malecot tube (orange flared tip) and a pigtail tube (coiled tip).</li></ul>",
            why: "<p>With <b>ultrasound, fluoroscopy or CT</b>, a needle goes through the <b>back</b> to the renal pelvis; confirm with <b>urine aspiration and contrast</b>; dilate; place the tube by <b>Seldinger</b> and suture it. Tubes: <b>Malecot or pigtail</b>.</p>",
            q: [
              Q("Through which body area is a nephrostomy needle passed?", "The back", ["The front of the abdomen", "The urethra", "The groin"], "The kidney is reached from the flank and back."),
              Q("How is the needle position confirmed in PCN?", "Aspirating urine and injecting contrast", ["Feeling a pop", "Checking the pulse", "Measuring BP"], "Urine and contrast confirm the pelvis."),
              Q("Which two tube types are used for nephrostomy?", "Malecot and pigtail", ["Coudé and Foley", "Double-J and string", "Swan-Ganz and arterial"], "Both have tips that hold in the pelvis.")
            ]
          }),
          S(27, "PCN risks", {
            pic: "<ul><li>Fluoroscopy image of contrast filling the renal collecting system through a nephrostomy tube.</li></ul>",
            why: "<p><b>Bleeding is the most significant risk</b>. Manipulation can cause <b>bacteremia and urosepsis</b>, so give <b>antibiotics before and for 24 h after</b>.</p>",
            q: [
              Q("Why are antibiotics given around nephrostomy placement?", "To prevent bacteremia and urosepsis", ["To prevent bleeding", "To dissolve stones", "To treat pain"], "Manipulating infected urine can seed the blood."),
              Q("When are antibiotics for PCN started?", "Before the procedure", ["A week after", "Only if fever", "Never"], "Pre-procedure antibiotics continue 24 hours.")
            ]
          })
        ],
        review: [
          Q("A man with a 7 mm obstructing stone and a fever has hydronephrosis. Which two drainage options exist?", "Ureteral stent or percutaneous nephrostomy", ["Foley or suprapubic", "VCUG or Lasix scan", "Ileal conduit or cystectomy"], "Both relieve upper tract obstruction."),
          Q("A stent placed 4 months ago was never removed. What is the concern?", "It needs exchange every 3 months", ["Nothing, stents are permanent", "It dissolved", "It moved to the kidney forever"], "Long-term stents are exchanged every 3 months."),
          Q("After PCN, the patient has rigors and BP 82/50. What is likely?", "Urosepsis", ["Bleeding only", "Allergy to the tube", "Normal reaction"], "Manipulation can cause bacteremia and urosepsis.")
        ]
      },
      {
        id: "lo5", label: "LO 3-4", title: "VCUG and ileal conduit",
        objective: "Describe the indications for the genitourinary procedures discussed. Correlate anatomy and function with the examinations.",
        slides: [
          S(28, "VCUG", {
            why: "<p>Shows the <b>bladder and urethra while voiding</b>. Catheter, contrast under <b>fluoroscopy</b>. Contrast going up the ureters = <b>vesicoureteral reflux</b>. Also shows <b>diverticula</b> and <b>filling defects</b> (masses).</p>",
            q: [
              Q("How is contrast given in a VCUG?", "Through a bladder catheter", ["IV", "By mouth", "Through a nephrostomy"], "Contrast fills the bladder through a catheter."),
              Q("What does a filling defect in the contrast-filled bladder suggest?", "A mass", ["Reflux", "Normal bladder", "Diverticulum"], "A mass displaces contrast.")
            ]
          }),
          S(29, "VCUG: voiding phase", {
            why: "<p>Catheter out, contrast stays in; the patient <b>voids under fluoroscopy</b>. <b>Reflux is most likely during voiding</b> (bladder under pressure). Also checks <b>emptying</b>, urethral diverticula, strictures, masses.</p>",
            q: [
              Q("Why is reflux most likely seen during voiding?", "The bladder is under pressure", ["The catheter is in", "The bladder is empty", "Contrast is diluted"], "Voiding pressure pushes contrast up refluxing ureters."),
              Q("Which urethral problem can the voiding phase of VCUG show?", "Stricture", ["Kidney stone", "Prostate cancer grade", "GFR"], "Contrast outlines the urethra while voiding.")
            ]
          }),
          S(30, "VCUG images", {
            pic: "<ul><li>Three VCUG films: normal (contrast only in the bladder), reflux (contrast up a ureter into the kidney), and severe hydronephrosis from reflux (dilated tortuous ureter and calyces).</li></ul>",
            why: "<p>Normal: contrast stays in the bladder. Reflux: contrast up the ureter. Severe reflux can cause <b>hydronephrosis</b>.</p>",
            q: [
              Q("A VCUG shows contrast in the bladder and up a dilated, tortuous ureter into swollen calyces. What is it?", "Severe reflux with hydronephrosis", ["Normal VCUG", "Bladder tumor", "Urethral stricture"], "Reflux dilates the ureter and kidney.")
            ]
          }),
          S(31, "Ileal conduit", {
            why: "<p>A <b>urostomy</b> after <b>radical cystectomy</b>: a piece of <b>ileum</b> is removed and the bowel rejoined; the ureters are sewn to the segment; one end closed, the other a <b>stoma</b>.</p>",
            q: [
              Q("When is an ileal conduit created?", "After the bladder is removed", ["For kidney stones", "For BPH", "For UTI"], "It diverts urine after radical cystectomy."),
              Q("What is attached to the ileal segment?", "The ureters", ["The urethra", "The renal arteries", "The colon"], "Ureters drain into the conduit.")
            ]
          }),
          S(32, "Ileal conduit diagram", {
            pic: "<ul><li>Mayo drawing: harvested portion of small bowel (left), and the kidneys and ureters draining into an ileal conduit that opens on the right lower abdomen (right).</li></ul>",
            why: "<p>The stoma usually sits in the <b>right lower abdomen</b> (standard teaching).</p>",
            q: [
              Q("Where is an ileal conduit stoma usually placed?", "Right lower abdomen", ["Left chest", "Back", "Perineum"], "The drawing shows the stoma on the lower right.")
            ]
          }),
          S(33, "Living with an ileal conduit", {
            pic: "<ul><li>Drawing of the ureters joined to a segment of intestine ending at a stoma; photo of an ostomy bag on the abdomen; one-piece and two-piece ostomy bags with flange, skin barrier and drainable bag.</li></ul>",
            why: "<p>An <b>ostomy bag</b> collects the urine that drips from the stoma. Because there is a stoma, the <b>urine always has bacteria</b>.</p>",
            q: [
              Q("A urine culture from an ileal conduit grows bacteria. Why is this expected?", "A stoma always lets bacteria in", ["The kidneys are infected", "The lab contaminated it", "Ileum makes bacteria"], "Conduit urine is always colonized.")
            ]
          })
        ],
        review: [
          Q("A child with recurrent febrile UTIs needs a test for reflux. Which phase of the VCUG is most likely to show it?", "Voiding", ["Filling with the catheter", "Before contrast", "After the study is over"], "Reflux occurs most under voiding pressure."),
          Q("A man with an ileal conduit has bacteria on a routine culture and feels well. What does this mean?", "Expected colonization", ["Urosepsis", "Conduit failure", "Kidney cancer"], "Urine from a stoma always grows bacteria."),
          Q("After radical cystectomy, how does urine leave the body with an ileal conduit?", "Through a stoma into an ostomy bag", ["Through the urethra", "Through a nephrostomy", "It is reabsorbed"], "The conduit empties into a bag.")
        ]
      },
      {
        id: "lo6", label: "LO 3-4", title: "Renal Lasix scan",
        objective: "Describe the indications for the genitourinary procedures discussed. Correlate anatomy and function with the examinations.",
        slides: [
          S(34, "Renal Lasix scan", {
            why: "<p>Renal scintigraphy / nuclear renogram in a <b>well-hydrated</b> patient: blood flow, function and drainage of <b>each kidney</b>. Problems with <b>perfusion</b> (RAS?), <b>drainage</b> (obstruction, hydronephrosis), <b>filtration</b> (CKD, scarring, mass).</p>",
            q: [
              Q("What must the patient be before a renal Lasix scan?", "Well hydrated", ["Fasting and dry", "On dialysis", "Catheterized only"], "Hydration ensures good urine flow."),
              Q("Which perfusion problem can a Lasix scan suggest?", "Renal artery stenosis", ["Prostate cancer", "Bladder stones", "Urethral stricture"], "Poor flow to one kidney suggests RAS.")
            ]
          }),
          S(35, "Gamma camera", {
            why: "<p>A <b>gamma camera</b> over the patient continuously records filtration and excretion of the tracer from each kidney.</p>",
            q: [
              Q("What detects the tracer in a renal Lasix scan?", "A gamma camera", ["An x-ray tube", "An ultrasound probe", "A cystoscope"], "It is a nuclear medicine test.")
            ]
          }),
          S(36, "Reading the Lasix scan", {
            why: "<p>Poor uptake, especially with Lasix = <b>filtration</b> problem. <b>No excretion or washout = obstruction</b>. Reported as <b>split function</b> (right 82%, left 18%).</p>",
            q: [
              Q("On a Lasix scan, tracer enters a kidney but won't wash out even after Lasix. What does it mean?", "Obstruction", ["Normal kidney", "Renal artery stenosis only", "Overhydration"], "Lack of washout points to obstruction."),
              Q("A Lasix scan reports right 50% and left 50%. What does it mean?", "Equal function", ["Right kidney failure", "Left kidney failure", "Bladder obstruction"], "Split function shows each kidney's share.")
            ]
          })
        ],
        review: [
          Q("A child has a dilated left renal pelvis on ultrasound. Which test tells whether it is truly obstructed?", "Renal Lasix scan", ["VCUG", "Cystoscopy", "Renal biopsy"], "Washout after Lasix separates obstruction from simple dilation."),
          Q("Before a nephrectomy for a tumor, the surgeon wants to know how much the other kidney does. Which test?", "Renal Lasix scan", ["Urinalysis", "Cystoscopy", "VCUG"], "Split function shows each kidney's contribution.")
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
              Q("What size needle is used for a percutaneous renal biopsy?", "16 gauge", ["30 gauge", "8 French", "22 gauge spinal"], "The slide gives a 16 G core needle."),
              Q("What guides a percutaneous renal biopsy?", "Ultrasound", ["Cystoscopy", "Palpation only", "Fluoroscopy with contrast only"], "Ultrasound localizes the best site.")
            ]
          }),
          S(38, "Renal biopsy: who and risk", {
            pic: "<ul><li>CT showing a large perinephric hematoma around the kidney after biopsy.</li></ul>",
            why: "<p>Usually <b>interventional radiology</b>. <b>Bedrest 6-8 h</b>. <b>Bleeding is the major complication</b> (on CT in 57-91%). Infection and organ perforation are very rare.</p>",
            q: [
              Q("How often is bleeding seen on CT after renal biopsy?", "57-91%", ["Under 1%", "About 10%", "100%"], "Some bleeding is very common."),
              Q("Who usually performs percutaneous renal biopsy?", "Interventional radiology", ["Urology through cystoscopy", "Cardiology", "Dermatology"], "IR does it under imaging.")
            ]
          }),
          S(39, "Renal biopsy indications", {
            why: "<p><b>Proteinuria 1-2 g/day</b> (unless DM or HTN), <b>new idiopathic nephrotic syndrome</b> (no DM, HTN, amyloid, cancer), <b>acute nephritic syndrome</b>, <b>AKI with no identifiable cause</b>.</p>",
            q: [
              Q("A diabetic with long-standing HTN has 1.5 g/day of proteinuria. Is a biopsy indicated by the slide?", "No, DM or HTN explains it", ["Yes, always", "Yes, any proteinuria", "Only if creatinine is normal"], "The proteinuria indication excludes DM and HTN."),
              Q("Which syndrome is an indication for renal biopsy?", "Acute nephritic syndrome", ["Simple cystitis", "Kidney stone", "BPH"], "Nephritic syndrome needs tissue diagnosis.")
            ]
          }),
          S(40, "Renal biopsy contraindications", {
            why: "<p><b>Bleeding diathesis</b>, <b>uncontrolled HTN</b> (until corrected), <b>multiple bilateral cysts</b>, tumor?, horseshoe kidney?, <b>skin or kidney infection</b>, solitary kidney?, <b>small hyperechoic kidneys</b> (irreversible disease).</p>",
            q: [
              Q("Why are small hyperechoic kidneys a contraindication to biopsy?", "They signal irreversible disease", ["They are too hard to find", "They are always cancer", "They bleed less"], "Biopsy won't change management of end-stage scarring."),
              Q("Which skin condition over the flank is a contraindication to renal biopsy?", "Skin infection at the site", ["A tattoo", "A freckle", "Dry skin"], "Infection could be carried into the kidney.")
            ]
          }),
          S(41, "Why biopsy", {
            why: "<p>Shows <b>activity and chronicity</b>, guides <b>prognosis and therapy</b>, and confirms kidney involvement in <b>SLE, RA, amyloidosis, multiple myeloma</b>.</p>",
            q: [
              Q("Which systemic disease's kidney involvement can a biopsy confirm?", "Lupus", ["Asthma", "Migraine", "Osteoarthritis"], "SLE, RA, amyloidosis and myeloma are listed.")
            ]
          })
        ],
        review: [
          Q("A patient with lupus has new hematuria, RBC casts and rising creatinine. What test guides therapy?", "Renal biopsy", ["VCUG", "Cystoscopy", "Lasix scan"], "Biopsy shows activity and chronicity of lupus nephritis."),
          Q("A patient on warfarin with INR 3.5 is scheduled for renal biopsy. What is the problem?", "Bleeding diathesis must be corrected first", ["Nothing", "Needs a VCUG first", "Needs a Foley"], "Bleeding is the major biopsy risk."),
          Q("After renal biopsy, how long should the patient stay in bed?", "6-8 hours", ["15 minutes", "2 weeks", "No restriction"], "Bedrest lowers bleeding risk.")
        ]
      },
      {
        id: "lo8", label: "LO 4", title: "Anatomy vs function",
        objective: "Correlate the assessment of anatomy and function of the GU system with the examinations discussed.",
        slides: [
          S(42, "Tests of function", {
            why: "<p><b>Function</b>: BUN/creatinine, urinalysis, urine output.</p>",
            q: [
              Q("Which test is a pure measure of kidney function?", "BUN/creatinine", ["Cystoscopy", "Renal biopsy", "VCUG"], "Labs show function, not structure.")
            ]
          }),
          S(43, "Tests of anatomy", {
            why: "<p><b>Anatomy</b>: cystoscopy, renal biopsy.</p>",
            q: [
              Q("Which test is a pure look at anatomy?", "Renal biopsy", ["Urine output", "Urinalysis", "Renal Lasix scan"], "The deck lists biopsy and cystoscopy as anatomy.")
            ]
          }),
          S(44, "Tests of both", {
            why: "<p><b>CT with IV contrast</b>: anatomy &gt; function. <b>VCUG</b>: anatomy = function. <b>Renal Lasix scan</b>: function &gt; anatomy.</p>",
            q: [
              Q("Which test gives equal anatomy and function information?", "VCUG", ["CT with IV contrast", "Renal Lasix scan", "Urinalysis"], "VCUG shows structure and voiding together."),
              Q("Which test leans more toward anatomy than function?", "CT with IV contrast", ["Renal Lasix scan", "Urine output", "BUN"], "CT shows detailed structure.")
            ]
          })
        ],
        review: [
          Q("Rank these from most function to most anatomy: Lasix scan, VCUG, CT with contrast.", "Lasix scan, VCUG, CT with contrast", ["CT, VCUG, Lasix scan", "VCUG, Lasix, CT", "All equal"], "Lasix: function > anatomy; VCUG equal; CT: anatomy > function."),
          Q("Which group lists only functional tests?", "BUN/creatinine, urinalysis, urine output", ["Cystoscopy, biopsy, VCUG", "CT, VCUG, Lasix scan", "Biopsy, BUN, CT"], "These measure what the kidney does.")
        ]
      }
    ]
  });
})();
