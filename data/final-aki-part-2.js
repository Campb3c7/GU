/* AKI Part II (acute kidney injury) Final test: one whole-deck test, new questions (not repeats of the slide questions),
   each tied to the slide it tests, every LO covered. F(slide, prompt, answer, [3 wrong], why).
   Ids "aki-part-2|final|<i>": only append. */
(function () {
  "use strict";
  var F = SlideStudy.F;
  SlideStudy.final("aki-part-2", [
    /* lo8: definition and types */
    F(2, "Which feature describes chronic kidney disease rather than AKI?", "Slowly progressive over years and rarely reversible", ["Develops within 48 hours", "Usually reversible", "Defined by a 0.3 rise in creatinine"], "Chronic failure progresses slowly and rarely reverses."),
    F(3, "Which symptom points directly to the kidney rather than being extrarenal?", "Flank pain", ["Edema", "Hypertension", "Uremic confusion"], "Gross hematuria and flank pain are kidney-specific; edema and HTN are extrarenal."),
    F(4, "Which statement about AKI in hospitalized patients is true?", "It independently raises the risk of death", ["It never affects long-term outcomes", "It only occurs in the ICU", "It always fully recovers"], "AKI is an independent risk factor for morbidity and mortality."),
    F(5, "A 150 lb patient makes 30 mL of urine an hour for 7 hours. Does this meet the KDIGO urine criterion?", "Yes, it is below about 35 mL/hr for more than 6 hours", ["No, it must last 24 hours", "No, urine output is never used", "Only if creatinine doubles"], "0.5 mL/kg/hr in a 150 lb person is about 35 mL/hr."),
    F(5, "Baseline creatinine 1.2 rises to 1.9 over 5 days. Does this meet KDIGO?", "Yes, it is more than 1.5 times baseline within 7 days", ["No, it must rise within 48 hours", "No, it must reach 3.0", "Only with oliguria"], "1.9 is over 1.5 times 1.2 and happened within 7 days."),
    F(6, "In pre-renal AKI, are the kidney's tubular cells injured?", "No, the kidney is under-perfused but intact", ["Yes, they are necrotic", "Yes, they are blocked by casts", "Only the glomerulus is destroyed"], "Pre-renal AKI reduces filtering flow without tubular injury."),
    F(8, "Glomerulonephritis is which type of AKI?", "Intrinsic", ["Pre-renal", "Post-renal", "Not a cause of AKI"], "It is one of the less common intrinsic causes."),
    F(9, "Can most AKI be diagnosed without a biopsy?", "Yes, with a good H&P and simple labs", ["No, every case needs a biopsy", "No, every case needs a CT", "Only with genetic testing"], "The slide says a good H&P and simple labs usually make the diagnosis."),
    /* lo9: H&P */
    F(10, "Which history finding helps decide whether kidney disease is new or old?", "Prior creatinine and GFR values", ["Family history of migraine", "Number of pregnancies", "Smoking history"], "Old labs establish the baseline."),
    F(11, "A post-op patient has large stool losses from C. difficile and AKI. Which type is most likely?", "Pre-renal", ["Post-renal", "AIN", "Light chain cast nephropathy"], "Large stool losses deplete volume."),
    F(12, "Which diabetes medication is on the slide's list of nephrotoxic agents to review?", "Metformin", ["Insulin glargine", "Glipizide", "Sitagliptin"], "The slide lists metformin among common agents to review."),
    F(13, "A patient with AKI has JVD, rales and anasarca. What does this mean?", "Fluid overload", ["Volume depletion", "Obstruction", "Rhabdomyolysis"], "These are signs of fluid overload."),
    F(14, "Why should you feel for the bladder in a restless, agitated elderly patient with AKI?", "Urinary retention can cause agitation and post-renal AKI", ["Agitation means pre-renal AKI", "It tests for light chains", "It checks for orthostasis"], "An overfull bladder can present as restlessness with overflow voiding."),
    F(14, "A bladder scan after voiding shows 400 mL. What does this indicate?", "Urinary retention", ["Normal emptying", "Pre-renal AKI", "Overhydration only"], "A residual above 200-250 mL meets the retention threshold."),
    F(15, "Which symptom of AKI is usually one-sided?", "Flank pain", ["Edema", "Hypertension", "Decreased urine output"], "The slide notes flank pain is usually unilateral."),
    F(16, "Which combination warrants an expedited renal biopsy?", "AKI with fever, arthralgias and lung lesions", ["AKI after vomiting with dry mucous membranes", "AKI with hydronephrosis", "AKI on day 7 of gentamicin"], "That triad suggests a systemic vasculitis."),
    F(17, "A patient with stage 3b CKD reports poor appetite, nausea and feeling less sharp. Why?", "Uremic symptoms begin around stage 3b", ["These are side effects of the eGFR equation", "They mean she has AKI on CKD", "They are unrelated to CKD"], "Symptoms such as anorexia, nausea and declining cognition start in stage 3b."),
    /* lo10: labs and workup */
    F(18, "Which lab pattern fits AKI?", "High creatinine, BUN, potassium and phosphorus with low bicarbonate", ["Low creatinine and low potassium", "High bicarbonate and low phosphorus", "Normal BUN with high calcium"], "Failing kidneys retain waste, K and phosphate and lose the ability to clear acid."),
    F(19, "In pre-renal AKI, by how many mechanisms does BUN rise compared with creatinine?", "Two for BUN, one for creatinine", ["One for each", "Two for creatinine, one for BUN", "Neither rises"], "Less filtration plus more urea reabsorption raise BUN."),
    F(20, "BUN 45 and creatinine 3.0 (ratio 15:1) after septic shock. Which type of AKI does the ratio favor?", "Intrinsic AKI", ["Pre-renal AKI", "Normal kidneys", "Pure volume depletion"], "A ratio near 15:1 fits tubular injury."),
    F(21, "Ketones in the urine are expected in:", "Fasting", ["Normal hydration", "UTI", "BPH"], "The slide says ketones appear during fasting."),
    F(21, "What does leukocyte esterase detect?", "An enzyme released by WBCs in the urine", ["Bacteria that make nitrites", "Glucose", "Bilirubin"], "Leukocyte esterase is a WBC enzyme."),
    F(22, "What is the upper limit of normal for RBCs in urine?", "Fewer than 2 per hpf", ["Fewer than 20 per hpf", "Fewer than 50 per hpf", "Any number is normal"], "More than about 2 RBCs per hpf is abnormal."),
    F(23, "Hyaline and fine granular casts with few cellular casts suggest:", "Pre-renal azotemia", ["Acute tubular necrosis", "Glomerulonephritis", "Pyelonephritis"], "Pre-renal sediment is fairly bland."),
    F(24, "Urine sodium of 55 and urine creatinine of 15 fit which diagnosis?", "Acute tubular necrosis", ["Pre-renal azotemia", "Dehydration with intact tubules", "Normal kidneys"], "High urine sodium and low urine creatinine fit ATN."),
    F(24, "Why is the FeNa high in ATN?", "Damaged tubules cannot reabsorb sodium", ["The glomerulus filters more sodium", "Aldosterone is too high", "The patient drinks salt water"], "Injured tubules lose their ability to hold onto sodium (speaker notes)."),
    F(25, "A patient with AKI has no abdominal pain and low suspicion of obstruction. Which imaging is preferred?", "Renal ultrasound", ["Non-contrast CT", "CT with contrast", "MRI"], "Ultrasound is preferred when obstruction seems unlikely."),
    F(26, "Which imaging finding shows the cause of a post-renal AKI?", "Hydronephrosis with a stone, mass or enlarged prostate", ["Small shrunken kidneys", "Normal kidneys", "Muddy brown casts"], "Obstruction shows dilation above a stone, mass or prostate."),
    F(29, "AKI does not improve with conservative care, and pre-renal and ATN causes seem unlikely. What is next?", "Renal biopsy", ["Discharge home", "Start an NSAID", "Repeat the UA in a year"], "Biopsy is indicated when the usual causes are unlikely and AKI persists."),
    /* lo14: urgent HD */
    F(30, "Above what potassium level does hyperkalemia become life-threatening on the slide?", "5.5 mEq/L", ["4.0 mEq/L", "5.0 mEq/L", "8.0 mEq/L"], "The slide says K+ over 5.5 becomes life-threatening."),
    F(31, "An AKI patient's bicarbonate falls to 17 mEq/L. Why?", "The kidneys cannot excrete the daily acid load", ["Vomiting", "Excess saline", "Hyperventilation"], "AKI causes a metabolic acidosis that is tolerated while bicarbonate stays above 15."),
    F(32, "Which uremic complication can cause bleeding?", "Coagulopathy", ["Itching", "Nausea", "Hypertension"], "Uremia causes a coagulopathy."),
    F(33, "A patient with AKI and a BUN of 110 has a GI bleed and nausea. Which urgent HD indication fits?", "Effects of uremia", ["Hyperkalemia", "Volume overload", "Metabolic acidosis"], "Uremic effects include coagulopathy, N/V and GI bleeding."),
    F(33, "Which mnemonic summarizes urgent dialysis indications?", "AEIOU", ["MUDPILES", "CRAB", "SAD CHILD"], "Acidosis, Electrolytes, Ingestions, Overload, Uremia (standard teaching)."),
    /* lo8b: etiologies */
    F(35, "Aleesha also has HFrEF. Why does that raise her AKI risk?", "Low effective circulating volume on top of dehydration", ["HFrEF causes obstruction", "HFrEF causes light chains", "HFrEF raises GFR"], "Heart failure already lowers renal perfusion."),
    F(36, "By the time pre-renal AKI shows up on labs, the drop in perfusion has often:", "Already been resolved or is being treated", ["Become permanent", "Turned into post-renal AKI", "Been caused by contrast"], "The slide says perfusion is often already restored or under treatment."),
    F(37, "Which pre-renal cause works by dilating the efferent arteriole?", "ACE inhibitors", ["NSAIDs", "Hemorrhage", "Burns"], "Blocking angiotensin II relaxes the efferent arteriole and lowers GFR (standard teaching)."),
    F(38, "Why was Ray's chemotherapy stopped?", "Hearing loss and falls", ["Kidney stones", "Rash", "Weight gain"], "Ototoxicity and falls led his oncologist to stop chemo."),
    F(40, "Which drug class can cause urinary retention and post-renal AKI?", "Anticholinergics", ["Statins", "PPIs", "Loop diuretics"], "Anticholinergics weaken bladder emptying (standard teaching)."),
    F(41, "After a blocked kidney is drained, what is needed for function to recover?", "Good supportive care", ["A renal biopsy", "Long-term dialysis", "Contrast CT"], "Function improves after relief with good supportive care."),
    F(42, "A ureteral stent runs between which two structures?", "The kidney and the bladder", ["The bladder and the urethra", "The kidney and the skin", "The aorta and the kidney"], "A stent keeps the ureter open from kidney to bladder."),
    /* lo11: ATN pathophysiology and ischemia */
    F(43, "A patient develops ATN after a hypotensive episode, and another after gentamicin. Which two categories of ATN cause do they show?", "Ischemia and toxins", ["Obstruction and dehydration", "Heart failure and cirrhosis", "Glomerulonephritis and vasculitis"], "Toxins can be exogenous like drugs or endogenous like myoglobin."),
    F(44, "Why are the straight proximal tubule and thick ascending limb most vulnerable?", "They do the most active transport in a low-oxygen area", ["They have no blood supply at all", "They are outside the kidney", "They filter protein"], "High energy use in the oxygen-poor medulla makes them fragile (standard teaching)."),
    F(45, "Which step of ATN pathophysiology happens when blood flow returns?", "Free radical damage", ["Back-leak of filtrate", "Loss of Na/K pumps", "Casts form"], "Free radicals cause the most damage at reperfusion."),
    F(46, "A patient in the maintenance phase of ATN has diuretics stopped too late. What risk does this add in recovery?", "Worse salt and water loss with hypovolemia", ["Hyperkalemia", "Volume overload", "Kidney stones"], "Diuretics used in maintenance worsen the recovery diuresis."),
    F(47, "Why do major surgeries cause ischemic ATN?", "Prolonged hypoperfusion worsened by vasodilating anesthetics and narcotics", ["Surgeons damage the kidney directly", "Anesthesia releases light chains", "Surgery blocks the ureters"], "Long low-flow periods plus vasodilating drugs starve the tubules."),
    F(48, "Why is prevention the main treatment of ischemic ATN?", "No drug reverses ATN once it happens", ["ATN always heals in an hour", "Dialysis cures it", "Steroids reverse it"], "With no effective cure, avoiding injury is key (standard teaching)."),
    /* lo11b: drugs and contrast */
    F(49, "AIN can be caused by drugs and also by which other types of disease?", "Connective tissue and infectious diseases", ["Only kidney stones", "Only heart failure", "Only dehydration"], "The slide lists connective tissue and infectious diseases as other causes."),
    F(50, "Amikacin belongs to which class?", "Aminoglycosides", ["Glycopeptides", "Fluoroquinolones", "Cephalosporins"], "Amikacin is an aminoglycoside (standard teaching)."),
    F(51, "Which patients are most vulnerable to aminoglycoside ATN?", "Older patients and those with CKD", ["Young athletes", "Pregnant women only", "Patients on PPIs"], "Age and pre-existing CKD raise the risk."),
    F(53, "Severe hypercalcemia makes a patient prostaglandin dependent mainly through:", "Volume depletion", ["Light chain casts", "Obstruction", "Allergy"], "The slide groups severe hypercalcemia with volume depletion."),
    F(54, "How long does NSAID-induced ATN take to resolve completely after stopping the drug?", "1-3 weeks", ["1-3 hours", "1-3 days", "1-3 years"], "Improvement in 3-7 days, full resolution in 1-3 weeks."),
    F(55, "Which gout drug is a cause of AIN?", "Allopurinol", ["Colchicine", "Probenecid", "Febuxostat"], "Allopurinol is on the slide's AIN list."),
    F(56, "Which imaging study does NOT carry a risk of iodinated contrast ATN?", "Non-contrast CT", ["CT angiography", "Cardiac catheterization", "Contrast CT of the abdomen"], "Contrast nephropathy needs iodinated dye."),
    F(57, "Large or repeated contrast doses raise contrast ATN risk. Which other volume factor raises it?", "Volume depletion or low effective circulating volume", ["Fluid overload", "High urine output", "Recent meal"], "Low ECV makes the kidney more vulnerable."),
    F(58, "Why does the slide warn about prehydration in heart failure patients?", "IV fluids can cause volume overload", ["Saline is toxic to the heart", "HF patients cannot get contrast", "Fluids raise contrast toxicity"], "HF patients may not tolerate extra fluid."),
    F(59, "Cyclosporine nephrotoxicity is usually:", "Dose dependent and improves when the dose is lowered or stopped", ["Permanent and dose independent", "Caused by obstruction", "Allergic"], "The slide says it is dose dependent and reversible."),
    /* lo11c: endogenous */
    F(60, "Where is myoglobin found?", "Striated and cardiac muscle cells", ["Red blood cells", "Liver cells", "Kidney tubules"], "Myoglobin is a small protein in muscle."),
    F(62, "A patient with rhabdomyolysis has peaked T waves. Which lab is most likely high?", "Potassium", ["Calcium", "Sodium", "Glucose"], "Muscle lysis releases potassium."),
    F(63, "Which IV solution does the slide give for alkaline hydration in rhabdomyolysis?", "Sodium bicarbonate in D5", ["Potassium chloride in NS", "3% saline", "Lactated Ringer's with calcium"], "Bicarb in D5 creates a protective alkalosis."),
    F(64, "What is the treatment of hemoglobin-induced AKI?", "Reverse the cause and hydrate vigorously", ["Give more blood quickly", "Restrict fluids", "Start an NSAID"], "Treat the hemolysis and flush the kidneys."),
    F(65, "Which lab changes worsen uric acid precipitation in the tubules?", "High phosphorus and high potassium", ["Low sodium and low glucose", "High calcium and low phosphorus", "High bicarbonate"], "The slide says hyperphosphatemia and hyperkalemia worsen precipitation."),
    F(66, "Why is calcium low in tumor lysis syndrome?", "Released phosphate binds calcium", ["Calcium is lost in vomit", "Tumors eat calcium", "Allopurinol lowers calcium"], "High phosphorus pulls calcium down (standard teaching)."),
    F(67, "A myeloma patient has AKI. What part of the antibody causes it?", "Light chains", ["Heavy chains", "The Fc receptor", "Complement"], "Filtered light chains plug the tubules."),
    F(68, "What does the classic myeloma tracing on protein electrophoresis show?", "A tall spike in the gamma region", ["A flat line", "A huge albumin peak only", "No proteins at all"], "A monoclonal protein makes an M spike (standard teaching)."),
    F(69, "Cyclosporine is in which group of ATN causes on the summary table?", "Exogenous", ["Endogenous", "AIN", "Post-renal"], "Cyclosporine is an outside drug toxin."),
    /* lo12: treatment and course */
    F(70, "Which diuretics are used to prevent volume overload in ATN?", "Loop diuretics, daily or as a drip", ["Thiazides only", "Potassium-sparing diuretics", "Osmotic diuretics only"], "The slide recommends loop diuretics."),
    F(71, "A patient with ATN has K+ 6.8 that does not respond to medical treatment. What is indicated?", "Hemodialysis", ["Observation", "Potassium supplement", "An ACE inhibitor"], "Life-threatening K+ not controlled medically is a dialysis indication."),
    F(72, "Why is careful drug dosing important in ATN?", "Many drugs build up when kidney function is low", ["Drugs raise GFR", "Kidney failure speeds drug clearance", "Dosing does not matter"], "Dosing drugs for kidney function avoids toxicity."),
    F(73, "What signals that a patient is recovering from ATN?", "A diuresis after the oliguric phase", ["Worsening oliguria", "Rising potassium", "New hematuria"], "Urine output rises as the tubules recover."),
    /* lo13: discharge */
    F(74, "Who receives the post-discharge chemistry result after AKI?", "The patient's PCP", ["Only the patient", "The pharmacy", "The radiologist"], "The result is sent to the PCP for follow-up."),
    F(75, "Which tool best confirms that a low-vision patient understands discharge instructions?", "Teach-back in an accessible format", ["A longer printed handout", "A signature on the form", "A yes-or-no question"], "Having her explain the plan back shows real understanding (speaker notes).")
  ]);
})();
