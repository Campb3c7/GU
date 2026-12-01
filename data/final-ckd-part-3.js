/* CKD Part III Final test: one whole-deck test, new questions (not repeats of the slide questions),
   each tied to the slide it tests, every LO covered. F(slide, prompt, answer, [3 wrong], why).
   Ids "ckd-part-3|final|<i>": only append. */
(function () {
  "use strict";
  var F = SlideStudy.F;
  SlideStudy.final("ckd-part-3", [
    /* lo1: definition, epidemiology, staging */
    F(2, "Which word pair best describes CKD on the deck?", "Progressive and irreversible", ["Acute and reversible", "Self-limited and benign", "Episodic and curable"], "CKD keeps going and usually ends in ESRD."),
    F(3, "CKD ranks as which leading cause of death in the US?", "9th", ["1st", "3rd", "20th"], "The deck lists CKD as the 9th leading cause of death."),
    F(3, "About what share of people with hypertension have CKD?", "20-25%", ["1-2%", "60-70%", "Over 90%"], "CKD affects 20-25% of hypertensives."),
    F(4, "Women have slightly more CKD, so why are most ESRD patients men?", "Men progress to kidney failure more often", ["Women are never diagnosed", "Men get more transplants", "Women have more nephrons"], "Men make up 57% of ESRD even though women have more CKD."),
    F(5, "About how many people in the US start ESRD treatment each day?", "More than 360", ["About 10", "About 50", "About 5,000"], "The deck says over 360 a day start ESRD treatment."),
    F(7, "A patient has kidney damage on imaging and an eGFR of 95. What G stage is this?", "G1", ["G2", "G3a", "Not CKD at all"], "G1 is kidney damage with a GFR over 90."),
    F(7, "A patient has an eGFR of 12 and is not on dialysis. What G stage is this?", "G5", ["G4", "G3b", "G2"], "G5 is a GFR under 15 or on dialysis."),
    F(8, "A patient has an eGFR of 50 and an ACR of 120 mg/g. What is the full stage?", "G3aA2", ["G3bA3", "G2A1", "G3aA1"], "eGFR 45-59 is G3a and ACR 30-300 is A2."),
    F(8, "How many positive albuminuria tests over 3 months mark kidney damage?", "Two", ["One", "Five", "Ten"], "Two positive tests 3 or more months apart confirm albuminuria."),
    /* lo4: treating albuminuria */
    F(9, "A diabetic with normal BP has an ACR of 18 mg/g. Which drug class fits the deck's A1 plan?", "SGLT-2 inhibitor such as empagliflozin (Jardiance)", ["ACE inhibitor plus ARB", "Loop diuretic", "No drug ever"], "A1 with diabetes gets an SGLT-2 inhibitor."),
    F(10, "Besides a diuretic, which two simple measures ease edema from heavy albuminuria?", "Compression hose and leg elevation", ["Bed rest and fluid loading", "Salt tablets and heat packs", "Diet high in sodium and potassium"], "The deck lists compression hose and elevating the feet."),
    F(11, "Two patients both have a GFR of 50. Which one has the worse prognosis?", "The one with an ACR of 400 mg/g", ["The one with an ACR of 10 mg/g", "They are identical", "The younger one, always"], "More albuminuria raises risk at the same GFR."),
    /* lo1b: causes */
    F(12, "Which recreational drug is listed as a cause of CKD?", "Heroin", ["Cannabis", "Caffeine", "Nicotine"], "Heroin is on the deck's drug list."),
    F(12, "An older man with CKD has a large prostate and a distended bladder. Which category of CKD cause is this?", "Obstruction", ["Glomerular disease", "Vascular disease", "Infection"], "Prostate enlargement causes obstructive kidney disease."),
    F(13, "What share of US ESRD is caused by hypertension?", "About 26%", ["About 5%", "About 50%", "About 80%"], "The pie chart gives hypertension 26%."),
    F(14, "When do most CKD patients first develop symptoms?", "Stage 3b or 4", ["Stage 1", "Only at dialysis", "Never"], "CKD is usually silent until stage 3b or 4."),
    /* lo2: symptoms, natural history */
    F(15, "A CKD patient has constant hiccups. What is the likely cause?", "Uremia", ["Hypocalcemia from vitamin D excess", "Pneumonia", "Anxiety only"], "Hiccups are on the deck's uremic GI list."),
    F(16, "Which neurologic sign of uremia involves rhythmic muscle jerking when a tendon is stretched?", "Clonus", ["Babinski reflex", "Ptosis", "Nystagmus"], "Clonus and asterixis are listed under neuro findings."),
    F(17, "What happens inside the surviving nephrons as CKD progresses?", "They hyperfilter under high pressure and scar", ["They shrink and filter less", "They regenerate new nephrons", "They stop making urine"], "Hyperfiltration raises glomerular pressure and causes sclerosis."),
    F(18, "Why is a late CKD patient with edema also hyponatremic?", "Water is retained more than sodium, diluting it", ["Sodium is lost in diarrhea", "Too much salt intake", "Low ADH"], "Hyponatremia in CKD is dilutional from hypervolemia."),
    /* lo4b: slowing CKD, referral */
    F(19, "Which is NOT one of the four goals of conservative CKD care?", "Reverse established CKD", ["Slow progression", "Treat complications", "Prepare for RRT"], "CKD is irreversible, so the goals are to slow, fix, treat and prepare."),
    F(20, "Which nutrient besides sodium and potassium is restricted in CKD?", "Phosphorus", ["Vitamin C", "Fiber", "Calcium supplements are encouraged"], "Sodium, potassium and phosphorus are restricted."),
    F(21, "A CKD patient's BP is 142/88 on lisinopril. What is the goal?", "130/80 or lower", ["150/90", "160/100", "120/60 or lower only with dialysis"], "The deck sets the CKD goal at 130/80 or lower."),
    F(22, "A CKD patient's creatinine jumps after a new kidney stone blocks one ureter. Which reversible cause is this?", "Obstruction", ["Nephrotoxin", "Hypertension", "Hyperfiltration"], "Obstruction is on the deck's reversible causes list."),
    F(23, "A stage 3b patient's eGFR is 41. What should happen now?", "Refer to nephrology", ["Start dialysis", "List for transplant today", "Stop all BP drugs"], "Referral is due as GFR approaches 40."),
    F(25, "A stage 4 patient is progressing. Which two referrals does the deck recommend?", "Vascular surgery for access and a transplant center", ["Cardiology and GI", "Urology and oncology", "Physical therapy and dietitian only"], "Access and transplant planning start in stage 4."),
    /* lo7: RRT when, which, outcomes */
    F(26, "A stage 5 patient has K 6.3 despite binders and diet changes. What does this mean?", "An indication to start dialysis", ["Increase potassium in the diet", "Stop all diuretics forever", "Nothing, this is normal"], "K over 5.5 resistant to therapy is an ESRD manifestation that prompts RRT."),
    F(26, "Which symptom of uremia is an indication to start dialysis?", "Uremic pericarditis", ["Mild fatigue", "Hiccups once", "Pale nails"], "Encephalopathy and pericarditis prompt RRT."),
    F(27, "What share of people needing RRT have a transplant?", "About 31%", ["About 5%", "About 70%", "About 99%"], "The deck says 31% have a transplant."),
    F(28, "About how many Americans have ESRD?", "About 880,000", ["About 8,000", "About 80,000", "About 8 million"], "The deck gives 880,000."),
    F(29, "What share of HD patients die in the first year?", "20-25%", ["1-2%", "50-60%", "Over 90%"], "One in four to five die in year one on HD."),
    /* lo5: access */
    F(31, "A patient is in the ICU with a new tunneled HD catheter. What problem worries you most over the next months?", "Bacteremia", ["Steal syndrome", "Aneurysm of the fistula", "Failure to mature"], "Infection is the major complication of catheters."),
    F(34, "A patient overdosed on lithium and needs a couple of HD treatments. Which access fits?", "Non-tunneled temporary catheter", ["AV fistula", "AV graft", "PD catheter"], "Non-tunneled lines are for a few treatments in emergencies."),
    F(35, "Why are tunneled femoral HD catheters so long?", "They must reach the right atrium", ["They loop around the thigh", "They hold a larger cuff", "They end in the aorta"], "The tip must reach the right atrium from the groin."),
    F(36, "Which structure does an AV graft bypass?", "The capillary bed", ["The heart", "The aorta", "The kidney"], "Blood shunts straight from artery to vein."),
    F(39, "A patient with an AV graft has a cold, painful hand during dialysis. What is this?", "Vascular steal", ["Graft infection", "Aneurysm", "Thrombosis of the vein"], "Steal shunts blood away from the hand."),
    F(40, "How is an AV fistula created?", "The patient's vein is sewn directly to an artery", ["A plastic tube joins artery and vein", "A catheter is placed in the jugular vein", "A tube is placed in the abdomen"], "A fistula uses the patient's own vein."),
    F(43, "Once an AV fistula matures, how does it behave over time?", "It tends to keep working with little secondary failure", ["It fails within a month", "It must be replaced yearly", "It becomes infected often"], "Fistulas have high primary failure but little secondary failure."),
    F(45, "A stage 4 patient needs a blood draw. Where should it NOT be taken?", "From the arm saved for future access", ["From the other arm", "From a hand vein of the other arm", "From a fingerstick"], "The access arm is protected from sticks and IVs."),
    F(46, "A patient's first fistula is planned. Where should it go?", "As far distal as the vessels allow", ["As close to the heart as possible", "In the leg first", "In the neck"], "Starting distal saves proximal sites for later."),
    /* lo6: how HD works */
    F(47, "Which blood component is too big to cross the dialysis membrane?", "Albumin", ["Urea", "Potassium", "Creatinine"], "The pores are smaller than albumin."),
    F(50, "A dialysis patient tends to run high potassium. What can be changed in the dialysate?", "Use less potassium in the dialysate", ["Add albumin to the dialysate", "Run the dialysate the same direction as the blood", "Stop using a filter"], "Dialysate potassium and bicarbonate are adjustable."),
    F(52, "What drives convection in the dialysis filter?", "Positive blood pressure versus negative dialysate pressure", ["Equal pressure on both sides", "Gravity alone", "The patient's heartbeat only"], "Transmembrane pressure pushes water and solutes across."),
    F(53, "Which process moves solutes along with water rather than by concentration gradient?", "Convection", ["Diffusion", "Osmosis only", "Active transport"], "Convection is solvent drag across the membrane."),
    /* lo7b: in-center and home HD */
    F(54, "An HD patient drinks 3 L a day and gains 5 kg between sessions. What advice fits?", "Limit fluids to about 1200 mL a day", ["Drink more to protect the kidney", "No fluid limit is needed", "Drink only at night"], "HD patients limit fluids to 1200 mL a day to gain only 2-3 kg."),
    F(55, "How often does a typical in-center HD patient come for dialysis?", "Three times a week", ["Once a month", "Every day for an hour", "Only when symptomatic"], "Patients come on a fixed three-day schedule."),
    F(57, "A patient with no car and no bus line is choosing dialysis. Which in-center drawback matters most?", "Getting to the unit three times a week", ["Two needle sticks", "Strict diet", "Nurses doing the treatment"], "Transportation is a major barrier for in-center HD."),
    F(59, "Why do home HD patients need fewer BP and phosphorus medicines?", "Shorter, more frequent sessions clear fluid and phosphorus better", ["They eat no phosphorus", "Home machines are stronger", "They have no kidney disease"], "Daily dialysis controls volume and phosphorus better."),
    F(61, "A patient on HD gets lower leg cramps near the end of every session. Why?", "Rapid fluid and electrolyte shifts", ["Low iron", "Too little fluid removed", "Infection of the access"], "Big shifts during HD cause cramps and hypotension."),
    /* lo6b: PD */
    F(62, "A PD patient exchanges fluid by hand four times during the day. Which type is this?", "CAPD", ["CCPD", "Home HD", "In-center HD"], "CAPD is manual exchanges through the day."),
    F(64, "In PD, where does waste come from as it enters the dialysate?", "Peritoneal capillaries", ["The bladder", "The stomach", "The renal tubules"], "Waste diffuses from peritoneal capillaries into the fluid."),
    F(65, "A PD patient is fluid overloaded. Which solution change removes more water?", "A higher glucose concentration", ["A lower glucose concentration", "Adding potassium", "Removing bicarbonate"], "Higher glucose raises osmolality and pulls more water."),
    F(67, "Why is PD often better for a very frail older patient than HD?", "It is gentle with no big fluid shifts or needles", ["It removes more toxins per hour", "It needs no training", "It never causes infection"], "PD is very gentle and needle-free."),
    F(68, "Why can PD patients become malnourished?", "PD removes a lot of albumin", ["They are not allowed to eat", "Glucose blocks digestion", "The catheter damages the bowel"], "Albumin loss in the dialysate needs nutrition monitoring."),
    F(70, "What are the two most common adverse events of peritoneal dialysis?", "Catheter-associated peritonitis and hernia", ["Fistula thrombosis and steal syndrome", "Air embolism and hemolysis", "Hypoglycemia and seizures"], "Peritonitis is also the most common reason patients switch to HD."),
    F(71, "A PD patient's effluent has 450 WBC/µL with 80% neutrophils. What is the diagnosis?", "PD peritonitis", ["Normal effluent", "Hernia", "Pleural leak"], "Over 100 WBC with over 50% neutrophils diagnoses peritonitis."),
    F(72, "Besides intraperitoneal antibiotics, what is given to a patient with PD peritonitis?", "Fluconazole or nystatin to prevent fungal peritonitis", ["Heparin to prevent clots", "Steroids to reduce inflammation", "Nothing else"], "Antibiotics raise the risk of a secondary fungal infection."),
    F(73, "Where is mupirocin (Bactroban) applied in PD patients?", "The skin around the exit site", ["On the catheter itself", "Inside the peritoneum", "In the nose only"], "The deck says around the exit site, not on the catheter."),
    F(74, "A PD patient has a new painful bulge at the belly button that won't push back in. What is the worry?", "Incarcerated umbilical hernia", ["PD peritonitis", "Exit site infection", "Pleural effusion"], "Raised abdominal pressure causes hernias that can incarcerate."),
    /* lo8: SDOH planning */
    F(75, "Armando prefers Spanish and has limited health literacy. Who should interpret during the dialysis talk?", "A professional medical interpreter", ["His nurse daughter", "A bilingual stranger in the waiting room", "No interpreter, speak slowly"], "Professional interpreters avoid errors and role conflicts (standard teaching)."),
    F(76, "Why does CCPD fit Dana's life?", "It runs at night with no trained partner needed", ["It needs her wife present each time", "It requires three trips a week", "It needs two needles each night"], "Night PD lets her work and needs no partner."),
    /* lo9: transplant */
    F(77, "A living kidney donor must have what match with the recipient?", "ABO blood group compatibility", ["Same sex", "Same age", "Same race"], "Living donors must be ABO compatible."),
    F(78, "Which group waits longest for a kidney transplant in the US?", "Black patients", ["White patients", "Children", "Patients on PD"], "The median wait for Black patients is about 5 years, a major disparity."),
    F(80, "A patient on the transplant list is found to have active colon cancer. What happens?", "Transplant is contraindicated until treated", ["Transplant proceeds as planned", "Transplant is done faster", "Only living donors are allowed"], "Active malignancy is a contraindication."),
    F(81, "Why is a transplanted kidney easy to biopsy?", "It sits in the lower pelvis near the surface", ["It is placed under the ribs", "It is in the chest", "It replaces the native kidney"], "The iliac fossa site is easy to reach."),
    /* lo10: costs */
    F(83, "Who pays for dialysis for most people with ESRD in the US?", "Medicare, regardless of age", ["Only private insurance", "The patient pays most of it", "Only Medicaid"], "Medicare covers 80% and supplemental coverage usually pays the rest."),
    F(84, "Which kidney replacement option costs the least over time?", "Kidney transplant", ["In-center hemodialysis", "Home hemodialysis", "They all cost the same"], "A transplant costs less per year than ongoing hemodialysis."),
    /* lo11: no treatment */
    F(85, "A patient with dementia and ESRD is said to refuse dialysis. Who should take part in the discussion?", "The medical decision maker", ["Nobody, refusal ends it", "Only the nephrologist", "The hospital lawyer alone"], "Without capacity, the discussion is with the medical decision maker."),
    F(86, "A patient stops dialysis and enters hospice. Which is allowed under comfort care?", "Hydration", ["Daily labs", "All prior medications", "Emergency dialysis on request by staff"], "The deck says hydration is okay while labs and some medications stop.")
  ]);
})();
