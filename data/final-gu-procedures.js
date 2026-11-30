/* GU Procedures Final test: one whole-deck test, new questions (not repeats of the slide questions),
   each tied to the slide it tests, every LO covered. F(slide, prompt, answer, [3 wrong], why).
   Ids "gu-procedures|final|<i>": only append. */
(function () {
  "use strict";
  var F = SlideStudy.F;
  SlideStudy.final("gu-procedures", [
    /* lo1 */
    F(2, "What are the two main uses of a bladder catheter?", "Bladder drainage and tracking urine output", ["Giving IV fluids and drawing blood", "Measuring bladder pressure and pH", "Treating kidney stones and UTIs"], "The deck lists drainage and urine output tracking."),
    F(2, "What is the deck's main complaint about how Foleys are used?", "Placed without a good reason or left in too long", ["Removed too early", "Too small in size", "Placed only by urology"], "Overuse and long duration drive complications."),
    F(4, "What do the speaker notes say about catheter size?", "Smaller is not always better", ["Always pick the smallest", "Always pick the largest", "Size never matters"], "The notes warn against assuming smaller is better."),
    F(5, "Why is a Foley placed during long laparoscopic surgery?", "To assess fluid status and prevent bladder overdistention", ["To prevent wound infection", "To give antibiotics", "To prevent DVT"], "Long cases with big fluid volumes need bladder drainage."),
    F(6, "A floor nurse has 6 patients. Why might an hourly urine output order be wrong?", "It must fit the nurse to patient ratio", ["Hourly orders are illegal", "Only doctors may measure urine", "Hourly orders need a 3-way catheter"], "The order has to be workable for the nurse."),
    F(7, "After a colorectal resection, why is a catheter reasonable?", "Surgery on structures next to the GU tract is an indication", ["Every surgery needs a Foley for a week", "It prevents ileus", "It replaces the need for a urinalysis"], "Adjacent pelvic surgery is a listed indication."),
    F(8, "A dying patient in hospice is uncomfortable from frequent wet linens. Is a catheter reasonable?", "Yes, for comfort at end of life", ["No, never in hospice", "Only if a UTI is present", "Only with a suprapubic tube"], "End of life comfort is a hygiene indication."),
    F(8, "An incontinent patient has an open sacral wound. Why is a Foley justified?", "To keep urine out of the wound", ["To measure hourly output", "To treat the wound infection", "To prevent pressure ulcers elsewhere"], "Perineal or sacral wounds in incontinent patients are an indication."),
    F(10, "During CBI, why can't you trust the urine output reading?", "Irrigation fluid mixes with the urine in the bag", ["The catheter is clamped", "The kidneys stop filtering", "The bag has no markings"], "Saline in and out masks the true urine volume."),
    F(10, "Does continuous bladder irrigation hurt the patient?", "No, the patient can't feel it", ["Yes, it needs sedation", "Yes, it needs an epidural", "Only when clamped"], "The slide says it looks uncomfortable but is not felt."),
    /* lo2 */
    F(11, "Which finding after pelvic trauma is a clue to urethral injury?", "Gross hematuria", ["Clear urine", "Low back pain alone", "A normal prostate exam"], "Blood at the meatus or gross hematuria with trauma suggests injury."),
    F(11, "A man has an artificial urinary sphincter. What kind of contraindication is that to a urethral catheter?", "Relative", ["Absolute", "None", "Only if infected"], "Artificial sphincters are a listed relative contraindication."),
    F(11, "Which is a relative contraindication to a urethral catheter?", "Urethral stricture", ["Urinary retention", "Neurogenic bladder", "Hourly output monitoring"], "Strictures make passage risky but not forbidden."),
    F(12, "A Foley balloon won't deflate for removal. What complication is this?", "Balloon malfunction", ["False passage", "Urethral stricture", "Bladder perforation"], "Balloon malfunction is on the complications list."),
    F(12, "A catheter stops draining and the bladder is distended on exam. Which listed complication fits?", "Obstruction", ["Balloon in the urethra", "False passage", "Infection"], "A blocked catheter can't drain the bladder."),
    F(13, "Who places the catheter when a urethral injury is present?", "Urology", ["The bedside nurse", "Respiratory therapy", "Physical therapy"], "Urethral injury calls for a urology consult."),
    F(15, "Which is a listed trick for a hard catheterization?", "Placement over a guide wire at cystoscopy", ["Using a larger balloon", "Forcing it with more pressure", "Inflating the balloon early"], "Guide wire placement under cystoscopy is on the tips slide."),
    /* lo3 */
    F(16, "How is a suprapubic catheter placed besides percutaneously?", "During another surgery", ["Through the urethra", "Through the flank", "Through the rectum"], "It can go in intraoperatively with another operation."),
    F(16, "What effect does a suprapubic catheter have on bacteriuria compared with a urethral catheter?", "Reduces it, at least for a while", ["Doubles it", "Has no effect", "Eliminates it forever"], "The slide says it lowers bacteriuria at least temporarily."),
    F(16, "Why might a sexually active patient prefer a suprapubic tube?", "It interferes less with sexual activity", ["It is invisible", "It never needs changing", "It prevents pregnancy"], "The tube exits the abdomen, not the urethra."),
    F(17, "In the Seldinger suprapubic technique, what confirms the needle is in the bladder?", "Urine is aspirated", ["Blood is aspirated", "Air is aspirated", "Contrast is seen in the ureters"], "Getting urine back shows the needle is in the bladder."),
    F(18, "Why does ultrasound look for bowel before a suprapubic catheter?", "To avoid puncturing a loop of bowel", ["To find kidney stones", "To measure the prostate", "To check for ascites only"], "Overlying bowel could be punctured by the needle."),
    F(19, "What is cystoscopy often used to work up?", "Hematuria", ["Hyperkalemia", "Proteinuria", "Hypertension"], "Direct look at the urethra and bladder finds bleeding sources."),
    F(19, "Who usually performs an outpatient cystoscopy?", "The urologist", ["Interventional radiology", "The nephrologist", "The primary care PA"], "The slide names the urologist."),
    F(20, "Where does the cystoscopy image appear during the procedure?", "On a video screen", ["On a CT console", "Only through the eyepiece", "On a gamma camera"], "Images are projected to a screen."),
    F(21, "A urethral stricture is found during cystoscopy. What can be done?", "Dilate it", ["Nothing during the scope", "Place a nephrostomy", "Order a Lasix scan"], "Strictures can be dilated at cystoscopy."),
    /* lo4 */
    F(22, "Under what anesthesia is a ureteral stent placed at cystoscopy?", "General", ["Local only", "None", "Spinal only"], "The slide says it is placed under general anesthesia."),
    F(22, "Which is a listed reason for a ureteral stent?", "Extrinsic tumor pressing on the ureter", ["Bladder overdistention", "Urethral stricture", "Prostatitis"], "Tumors inside or outside the ureter can block it."),
    F(23, "Besides cystoscopy, how else can a ureteral stent be placed?", "Under fluoroscopy", ["Under MRI", "Blindly at the bedside", "Through the urethra without imaging"], "The slide lists fluoroscopic placement."),
    F(23, "Why do some stents have a string hanging from the urethra?", "So they can be pulled without another procedure", ["To measure urine output", "To anchor the balloon", "To show the stent is infected"], "A string allows removal without cystoscopy."),
    F(24, "What is the main purpose of a percutaneous nephrostomy?", "Decompressing an obstructed kidney", ["Removing the bladder", "Biopsying the kidney", "Measuring split function"], "PCN drains urine above a blockage."),
    F(24, "A pregnant woman has an obstructed, swollen kidney. Which procedure drains it on the slide?", "Percutaneous nephrostomy", ["Ileal conduit", "Renal biopsy", "VCUG"], "Pregnancy is a listed cause of obstruction treated with PCN."),
    F(26, "Which imaging can guide a nephrostomy needle?", "Ultrasound, fluoroscopy or CT", ["MRI only", "Plain x-ray only", "No imaging"], "The slide lists all three."),
    F(26, "How is a nephrostomy tube secured once placed?", "With suture", ["With a balloon in the bladder", "With tape only", "With a stent"], "The slide says it is sutured in place."),
    F(27, "What is the most significant risk of nephrostomy tube placement?", "Bleeding", ["Stricture", "Hyperkalemia", "Urinary retention"], "Bleeding is named the main risk."),
    /* lo5 */
    F(28, "What does VCUG evaluate?", "The bladder and urethra while voiding", ["Kidney split function", "Renal artery flow", "Prostate size"], "It shows dynamic voiding."),
    F(28, "What real-time imaging is used during VCUG?", "Fluoroscopy", ["MRI", "Nuclear gamma camera", "CT"], "Contrast is watched under live x-ray."),
    F(28, "On VCUG, contrast fills an outpouching from the bladder wall. What is it?", "Bladder diverticulum", ["Vesicoureteral reflux", "Ureteral stent", "Hydronephrosis"], "Contrast lights up diverticula."),
    F(29, "What happens to the catheter before the voiding phase of VCUG?", "It is removed with contrast left in the bladder", ["It stays in during voiding", "It is clamped and left", "It is exchanged for a 3-way"], "The patient voids after the catheter is withdrawn."),
    F(29, "Besides reflux, what does the radiologist judge during voiding?", "How completely the bladder empties", ["Kidney split function", "Serum creatinine", "Prostate PSA"], "Completeness of emptying is assessed."),
    F(30, "What can severe untreated vesicoureteral reflux lead to?", "Severe hydronephrosis", ["Bladder cancer", "Urethral stricture", "Prostatitis"], "The slide shows hydronephrosis from reflux."),
    F(31, "What happens to the bowel after an ileal segment is taken for a conduit?", "The ileum is reconnected end to end", ["It is left open as a stoma", "The colon is removed", "Nothing, the bowel is not touched"], "An end-to-end anastomosis restores the bowel."),
    F(31, "What is another name for an ileal conduit?", "Urostomy", ["Nephrostomy", "Cystostomy", "Colostomy"], "The slide calls it a urostomy or urinary diversion."),
    F(33, "What collects urine from an ileal conduit?", "An ostomy appliance", ["A Foley bag", "A nephrostomy bag", "A condom catheter"], "Urine drips from the stoma into an appliance."),
    /* lo6 */
    F(34, "What are the other names for a renal Lasix scan?", "Renal scintigraphy or nuclear renogram", ["VCUG or cystogram", "IVP or KUB", "CT urogram"], "The slide lists scintigraphy and renogram."),
    F(34, "A Lasix scan shows poor uptake from scarring. Which category of problem is this?", "Filtration", ["Perfusion", "Drainage", "Anatomy only"], "CKD, scarring or mass affect filtration."),
    F(34, "What three things does a renal Lasix scan evaluate in each kidney?", "Blood flow, function and drainage", ["Size, shape and color", "Stones, cysts and tumors", "Sodium, potassium and calcium"], "The scan follows tracer flow, filtration and excretion."),
    F(36, "Tracer is poorly filtered by one kidney even with Lasix. What does it suggest?", "A filtration problem", ["Obstruction", "Reflux", "Normal kidney"], "Poor filtration of tracer points to filtration disease."),
    /* lo7 */
    F(37, "What anesthesia is used for a percutaneous renal biopsy?", "Local", ["General", "Spinal", "None"], "A core is taken after local anesthesia."),
    F(38, "Which complications of renal biopsy are very rare?", "Infection and perforation of other organs", ["Bleeding", "Hematoma on CT", "Pain at the site"], "The slide calls these very rare."),
    F(39, "A man has new idiopathic nephrotic syndrome with no diabetes, HTN or cancer. What test is indicated?", "Renal biopsy", ["Lasix scan", "VCUG", "Cystoscopy"], "New idiopathic nephrotic syndrome is a biopsy indication."),
    F(39, "A patient has acute renal failure with no cause found on workup. What does the deck suggest?", "Renal biopsy", ["Ileal conduit", "Ureteral stent", "Repeat creatinine in a year"], "Unexplained acute renal failure is an indication."),
    F(40, "A patient has multiple bilateral kidney cysts. Should you biopsy?", "No, it is a contraindication", ["Yes, always", "Only the larger kidney", "Only under general anesthesia"], "Multiple bilateral cysts are listed as a contraindication."),
    F(40, "Blood pressure is 210/120 on the morning of a planned renal biopsy. What now?", "Control the BP before the biopsy", ["Biopsy right away", "Switch to a Lasix scan", "Place a nephrostomy"], "Uncontrolled HTN must be corrected first."),
    F(41, "Which paraprotein disorder can a renal biopsy show in the kidney?", "Multiple myeloma", ["Hemophilia", "Sickle cell trait", "Iron deficiency"], "Paraprotein disorders like myeloma and amyloidosis are listed."),
    F(41, "Besides diagnosis, what does a renal biopsy tell you?", "Disease activity and chronicity", ["Split function", "Bladder emptying", "Ureteral reflux"], "Activity and chronicity guide prognosis and therapy."),
    /* lo8 */
    F(42, "Which of these is a functional GU test?", "Urinalysis", ["Cystoscopy", "Renal biopsy", "Ultrasound"], "UA, BUN/creatinine and urine output measure function."),
    F(43, "Which test is listed under anatomy only?", "Renal biopsy", ["Urine output", "BUN", "Lasix scan"], "Biopsy and cystoscopy show structure."),
    F(44, "Why is a CT with IV contrast listed as both anatomy and function?", "Contrast shows structure and how well the kidneys excrete", ["It measures creatinine", "It shows voiding", "It counts tracer"], "Contrast enhancement and excretion add some function to the anatomy picture.")
  ]);
})();
