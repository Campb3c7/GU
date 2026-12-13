/* Exam review · CKD (Gulczinski, Parts III-IV) · LOs 1-11. Epidemiology and cost ranking are tested (LOs 1 and 10). */
(function () {
  "use strict";
  var Q = Review.Q, C = "ckd";

  Review.lo(C, 1, [
    Q("When does AKI become CKD?", "When kidney damage lasts more than 3 months", ["When creatinine doubles within a week", "When dialysis is needed for one session", "When the patient first has edema"], "CKD is defined by duration; it is progressive and usually irreversible."),
    Q("About what share of US adults have CKD?", "About 1 in 7 (15%)", ["About 1 in 50 (2%)", "About 1 in 3 (33%)", "About 1 in 100 (1%)"], "And most of them don't know it."),
    Q("Do most people with CKD know they have it?", "No, most are unaware", ["Yes, almost all are diagnosed", "Only children are unaware", "Only those on dialysis know"], "It is silent until late."),
    Q("Strongest predictor of CKD progression?", "Proteinuria", ["Serum potassium level", "Hemoglobin level", "Patient age at diagnosis"], "Albuminuria predicts decline."),
    Q("Which age group has the highest CKD incidence?", "Over 65", ["Under 18", "Ages 18-30", "Ages 30-45"], "Risk climbs with age."),
    Q("How much more ESRD do African Americans develop, and why mostly?", "About 3-4 times more, largely from hypertension", ["About the same, no difference by race", "About 10 times more, from diabetes alone", "Less, because of lower blood pressure"], "Disparity in ESRD."),
    Q("Sex differences in CKD?", "Women have more CKD, men progress to ESRD more", ["Men have more CKD and more ESRD", "Women have more ESRD than men", "No differences by sex"], "Per the lecture."),
    Q("eGFR stage G3a?", "45-59", ["60-89", "30-44", "15-29"], "G3b is 30-44."),
    Q("eGFR stage G3b?", "30-44", ["45-59", "15-29", "60-89"], "Symptoms start around here."),
    Q("eGFR stage G4?", "15-29", ["30-44", "Under 15", "45-59"], "Prepare for RRT."),
    Q("eGFR stage G5?", "Under 15 or on dialysis", ["15-29", "30-44", "Under 30 only"], "Kidney failure."),
    Q("From which stage is CKD clinically significant?", "Stage 3 and beyond", ["Stage 1 and beyond", "Stage 5 only", "Only on dialysis"], "Complications start late in stage 3."),
    Q("How is albuminuria staged?", "Spot albumin-to-creatinine ratio: A1, A2, A3", ["24-hour urine sodium: N1, N2, N3", "Serum albumin: low, medium, high", "Dipstick color only"], "Combined with G stage, e.g., G3aA2."),
    Q("Two most common causes of CKD in adults?", "Diabetes and hypertension", ["PKD and glomerulonephritis", "Stones and obstruction", "Lupus and vasculitis"], "Diabetes first."),
    Q("Two most common causes of CKD in children under 18?", "Polycystic kidney disease and glomerulonephritis", ["Diabetes and hypertension", "Kidney stones and UTIs", "Obesity and smoking"], "Different from adults."),
    Q("When is a kidney biopsy done in CKD?", "Only when the cause is unclear", ["In every CKD patient at diagnosis", "Only in stage 1", "Every year to stage it"], "Most causes are clinical."),
    Q("CKD and cardiovascular risk?", "CKD is an independent cardiovascular risk factor", ["CKD lowers cardiovascular risk", "CKD has no link to heart disease", "Only dialysis raises heart risk"], "Several-fold ASCVD risk."),
    Q("Most common cause of death in ESRD?", "Cardiovascular disease", ["Hyperkalemia", "Sepsis", "Stroke"], "Then sepsis and stroke."),
    Q("Which groups are disproportionately affected by ESRD?", "Minority and low-income patients", ["High-income patients", "Young adults only", "Rural white men only"], "Health disparities.")
  ]);

  Review.lo(C, 2, [
    Q("When do CKD symptoms usually begin?", "Around stage 3b-4, mild and nonspecific", ["At stage 1, with severe pain", "Only after dialysis starts", "At stage 2, with gross hematuria"], "Mostly silent before that."),
    Q("Early general and GI symptoms of uremia?", "Malaise, fatigue, anorexia, nausea, metallic taste, hiccups", ["Fever, rash, joint pain and red eyes", "Diarrhea, cramping and blood in stool", "Polyuria, polydipsia and weight gain"], "Nonspecific."),
    Q("Skin findings of uremia?", "Sallow yellow skin, easy bruising, severe itching", ["Malar rash and photosensitivity", "Erythema nodosum on the shins", "Silvery plaques on the elbows"], "Uremic pruritus."),
    Q("Neuro findings of uremia?", "Cognitive deficits, irritability, restless legs, clonus, asterixis", ["Resting tremor and cogwheel rigidity", "Unilateral weakness and aphasia", "Ptosis and fatigable weakness"], "Rarely coma."),
    Q("Cardiovascular findings of advanced CKD?", "Volume overload and pericarditis with friction rub", ["Bradycardia and heart block only", "Aortic dissection and tearing pain", "Mitral prolapse with a click"], "Rales, edema, cardiomegaly."),
    Q("Reproductive effects of CKD in women?", "Low estrogen and progesterone, anovulation, rare pregnancy", ["High estrogen and frequent twins", "Early menopause at 30 in all", "No reproductive effects"], "Hormonal disruption."),
    Q("Reproductive effects of CKD in men?", "Low testosterone and impotence", ["High testosterone and acne", "Gynecomastia only", "No effects"], "Uremia suppresses gonads."),
    Q("Why do CKD patients have more hypoglycemia on insulin?", "Less insulin clearance by the kidney", ["More insulin production", "Less glucose absorption", "More glucagon"], "Doses usually go down."),
    Q("Lipid change typical of CKD?", "High triglycerides", ["Very low triglycerides", "High HDL only", "Low LDL only"], "Part of the CV risk."),
    Q("How is worsening metabolic acidosis of CKD treated?", "Oral sodium bicarbonate", ["IV hydrochloric acid", "Loop diuretics alone", "Potassium chloride"], "Kidneys can't excrete acid."),
    Q("Why are CKD patients relatively immunosuppressed?", "Uremia impairs immune function", ["They take steroids routinely", "They have too many white cells", "They have high antibody levels"], "Infection risk.")
  ]);

  Review.lo(C, 3, [
    Q("Why do surviving nephrons eventually fail too?", "They hyperfilter; high glomerular pressure causes sclerosis", ["They stop filtering entirely", "They get infected from the failed nephrons", "They lose blood supply immediately"], "Progression mechanism."),
    Q("Why does advanced CKD cause metabolic acidosis?", "Kidneys can't make enough bicarbonate or excrete enough acid", ["Lungs stop removing CO2", "Too much bicarbonate is eaten", "Liver makes extra acid"], "Plus hyperkalemia and overload."),
    Q("Why does advanced CKD cause hyperkalemia?", "Kidneys can't excrete enough potassium", ["Cells make potassium", "Diet always increases", "Insulin levels rise"], "Excretion fails."),
    Q("Mechanism of hyponatremia in CKD?", "Dilution in hypervolemia", ["Salt wasting in stool", "SIADH from tumors", "Excess aldosterone"], "Can't excrete water."),
    Q("Edema management in CKD with albuminuria?", "Low-sodium diet, compression, leg elevation, diuretics", ["High-sodium diet and fluids", "Bed rest with legs down", "Stopping all diuretics"], "Watch for stasis ulcers."),
    Q("Hyperkalemia threshold of concern in CKD?", "Above 5.5 or symptomatic", ["Above 4.5", "Above 7.5 only", "Any level"], "Rule out hemolysis first."),
    Q("First step with an unexpected high K?", "Rule out a hemolyzed sample", ["Start dialysis", "Give calcium", "Stop all meds"], "Repeat the draw."),
    Q("Kayexalate: generic, mechanism, site?", "Sodium polystyrene sulfonate; nonselective binder in the colon", ["Sodium zirconium cyclosilicate; selective binder in the gut", "Patiromer; calcium binder in the stomach", "Sevelamer; phosphate binder in the colon"], "Cheap, slow."),
    Q("Lokelma: generic and features?", "Sodium zirconium cyclosilicate; selective, fast, costly", ["Sodium polystyrene; nonselective, slow, cheap", "Patiromer; selective, slow, cheap", "Calcium acetate; phosphate binder"], "Faster K binder."),
    Q("K 6.4 with ECG changes in CKD. First drug?", "IV calcium gluconate", ["Kayexalate", "Lokelma", "Oral bicarbonate"], "Stabilize the membrane."),
    Q("After calcium, what shifts K into cells?", "Insulin plus glucose", ["Kayexalate", "Calcium chloride", "Spironolactone"], "Then binder or HD."),
    Q("After shifting K, how is it removed in CKD?", "GI binder or hemodialysis", ["More insulin", "More calcium", "Potassium chloride"], "Removal step."),
    Q("How does correcting acidemia help hyperkalemia?", "Less H+ in plasma lets K move back into cells", ["It raises K excretion in stool", "It blocks K absorption", "It doesn't help"], "Shift effect.")
  ]);

  Review.lo(C, 4, [
    Q("First general step to slow CKD?", "Treat diseases causing albuminuria (DM, HTN, lupus)", ["Start dialysis early", "Restrict protein to zero", "Stop all medications"], "Treat the cause."),
    Q("A1 albuminuria with hypertension. Drug?", "RAAS inhibitor (ACEi or ARB)", ["SGLT2 inhibitor only", "Beta-blocker only", "No drug needed"], "If diabetic, add SGLT2i."),
    Q("A1 albuminuria with diabetes. Drug?", "SGLT2 inhibitor", ["Loop diuretic", "Beta-blocker", "Thiazide"], "Kidney protection."),
    Q("A2-A3 albuminuria. Drugs?", "Both RAAS inhibitor and SGLT2 inhibitor, regardless of HTN or DM", ["RAAS inhibitor only if hypertensive", "SGLT2 inhibitor only if diabetic", "Neither until stage 4"], "Both."),
    Q("Four goals of CKD care?", "Slow progression, fix reversible causes, treat complications, prepare for RRT", ["Cure CKD, stop meds, avoid labs, delay referral", "Dialyze early, transplant all, restrict all fluids", "Treat pain, avoid diet changes, monitor yearly"], "The framework."),
    Q("CKD diet restrictions?", "Sodium, potassium and phosphorus", ["Calcium, magnesium and fiber", "Carbohydrates only", "Vitamin D and iron"], "Plus fluid if overloaded."),
    Q("A1c goal in CKD per the lecture?", "7%", ["5%", "9%", "6%"], "Glycemic control."),
    Q("BP goal in CKD?", "≤130/80", ["≤150/90", "≤120/60", "≤140/90"], "Usually 2-3 drugs."),
    Q("Nephroprotective antihypertensives?", "ACE inhibitors and ARBs", ["Beta-blockers", "Calcium channel blockers", "Alpha-blockers"], "Lower intraglomerular pressure."),
    Q("Reversible causes of sudden CKD worsening?", "Low perfusion, obstruction, infection, nephrotoxins", ["Normal aging, which can't be reversed", "Weather changes and seasonal variation", "Nothing; CKD declines at a fixed rate"], "Including diuretics and ACEi/ARB."),
    Q("When to refer to nephrology?", "As GFR approaches 40 (stage 3b)", ["At GFR 90", "Only at GFR under 10", "Never; PCP manages all"], "Early planning."),
    Q("When to start the RRT conversation?", "Stage 4", ["Stage 1", "Stage 2", "Only once uremic"], "Plan access and transplant.")
  ]);

  Review.lo(C, 5, [
    Q("Tunneled central venous catheter: speed and main risk?", "Usable in hours; infection is the major complication", ["Needs 100 days; steal is the main risk", "Needs weeks; aneurysm is the main risk", "Usable immediately; never infected"], "Short-term only."),
    Q("What does the Dacron cuff on a tunneled catheter do?", "Blocks skin bacteria from tracking along the line", ["Anchors the needle to the vein", "Filters blood during dialysis", "Prevents clotting inside the catheter"], "Lowers infection risk."),
    Q("Non-tunneled temporary catheter is used when?", "A few emergent treatments or during bacteremia", ["Lifelong dialysis access", "Home hemodialysis", "Peritoneal dialysis"], "Highest infection risk."),
    Q("Which access has the highest infection risk?", "Non-tunneled temporary catheter", ["AV fistula", "AV graft", "Tunneled catheter"], "No cuff, short-term."),
    Q("Tunneled femoral catheter: role?", "Last resort; can fall out and bleed", ["First-line access", "Preferred for home HD", "Best long-term option"], "Avoid if possible."),
    Q("What is an AV graft?", "Synthetic PTFE tube between an artery and a vein", ["Native vein sewn directly to an artery", "Catheter tunneled under the chest skin", "Tube placed into the peritoneum"], "Usable within weeks."),
    Q("AV graft complications?", "Thrombosis, infection, steal, aneurysm", ["Peritonitis and hernia", "Pneumothorax only", "No complications"], "Higher failure than fistula."),
    Q("What is an AV fistula?", "A native vein sewn directly to an artery", ["A synthetic tube between artery and vein", "A catheter in the jugular vein", "A tube in the abdomen"], "By a vascular surgeon."),
    Q("How long does a fistula take to mature?", "About 100 days", ["About 1 day", "About 1 week", "About 1 year"], "Plan early."),
    Q("Fistula failure pattern?", "High primary failure, low secondary failure", ["Low primary, high secondary failure", "Always fails", "Never fails"], "Once it matures, it lasts."),
    Q("Best overall dialysis access?", "AV fistula", ["AV graft", "Tunneled catheter", "Femoral catheter"], "Lowest infection, cost, morbidity, mortality."),
    Q("What is vascular steal?", "Distal hand ischemia because blood is diverted through the access", ["Clot inside the access", "Bulging of the access wall", "Infection around the catheter"], "Cold, painful hand."),
    Q("What is an access aneurysm?", "Bulging dilation of the access wall", ["Diverted blood causing hand ischemia", "Infection of the graft", "Clot blocking flow"], "Repeated needle sticks."),
    Q("Access planning in stage 4?", "Protect the likely arm, vein mapping, place access as distal as possible", ["Use the dominant arm for IVs", "Place access as proximal as possible", "Wait until dialysis is urgent"], "Later accesses go proximal.")
  ]);

  Review.lo(C, 6, [
    Q("How much kidney work does a 4-hour HD session do?", "About 48-72 hours' worth", ["About 1 week's worth", "About 4 hours' worth", "About 24 hours' worth"], "Done three times a week."),
    Q("Blood path in HD?", "Out the arterial side, through the dialyzer, back the venous side", ["Into the abdomen and back", "Out the vein, into the artery", "Through the kidney transplant"], "Extracorporeal circuit."),
    Q("What is a dialyzer?", "Porous capillary tubes with pores smaller than albumin, dialysate outside", ["A pump that removes red cells and returns plasma", "A filter with large pores that removes protein", "A bag of fluid placed into the abdomen"], "Toxins diffuse out."),
    Q("Why use countercurrent flow?", "It keeps a gradient along the whole filter", ["It slows the blood", "It warms the dialysate", "It removes albumin"], "Maximizes clearance."),
    Q("Which dialysate components can be adjusted?", "Potassium and bicarbonate", ["Hemoglobin and albumin", "Glucose and insulin only", "Platelets and fibrinogen"], "Tailor to labs."),
    Q("What does transmembrane pressure add?", "Convection (solvent drag) on top of diffusion", ["Osmosis alone, with no solute removal", "Active transport by the dialyzer membrane", "Nothing; pressure has no effect"], "Removes fluid and solutes."),
    Q("Patient gained 3 kg since last HD. Fluid to remove?", "About 3 L", ["About 300 mL", "About 30 L", "About 1 L"], "1 kg = 1 L."),
    Q("Target weight gain between HD sessions?", "2-3 kg with a 1200 mL/day fluid limit", ["5-7 kg with no fluid limit", "0 kg with no fluid at all", "10 kg with 3 L/day"], "Avoid overload."),
    Q("CAPD vs CCPD?", "CAPD manual exchanges 4-6 times a day; CCPD machine cycles overnight", ["CAPD overnight by machine; CCPD manual exchanges", "Both are in-center hemodialysis", "Both use blood access"], "CCPD more common."),
    Q("What does PD require?", "A surgical PD catheter in the abdomen", ["An AV fistula", "A tunneled jugular catheter", "A femoral catheter"], "Peritoneal access."),
    Q("PD process?", "Instill dialysate, dwell, drain; wastes diffuse from peritoneal capillaries", ["Remove blood, filter it through a machine, return it", "Inject a drug, wait an hour, then urinate it out", "Instill blood into the abdomen, spin, then drain"], "Peritoneum is the membrane."),
    Q("Why use higher-glucose PD fluid (up to 4.25%)?", "To pull off more water", ["To lower blood sugar", "To remove potassium", "To fight infection"], "Some glucose is absorbed.")
  ]);

  Review.lo(C, 7, [
    Q("In-center HD schedule?", "3 times a week, 4-5 hours, two needle sticks", ["Daily, 30 minutes, no needles", "Once a month, overnight", "Twice a day, 1 hour"], "Fixed schedule."),
    Q("In-center HD drawbacks?", "Fixed schedule, transport, strict diet and fluid limits", ["Needs a trained partner at home for every session", "Peritonitis risk from the abdominal catheter", "No nurse support during any of the sessions"], "Help is close, though."),
    Q("Home HD schedule?", "1-2 hours, 5-7 days a week", ["4 hours, 3 times a week", "Once a week", "Overnight only"], "More frequent, shorter."),
    Q("Home HD requirements?", "Trained partner, weeks of training, storage space", ["No training at all", "A surgical abdominal catheter", "Living near a hospital only"], "Better BP and SHPT control."),
    Q("Common HD adverse effects?", "Leg cramps, hypotension, exhaustion after treatment", ["Peritonitis and hernias", "Hypertension and headache only", "Hyperglycemia"], "Fluid removal effects."),
    Q("PD advantages?", "Independence, fewer diet limits, keeps residual function, no needles", ["Nurses do all treatments", "Never needs training", "Best for patients with no home"], "Gentle; good for frail patients."),
    Q("Why does the PD membrane wear out?", "Repeated exposure to hypertonic glucose", ["Repeated needle sticks in the abdomen", "Blood clots forming on the membrane", "Low potassium in the dialysate"], "Fails over time."),
    Q("Two most common PD adverse events?", "Peritonitis and hernia", ["Steal and aneurysm", "Clotting and bleeding", "Hypoglycemia and seizures"], "Peritonitis is why many switch to HD."),
    Q("Main reason PD patients switch to HD?", "Peritonitis", ["Cost", "Leg cramps", "Hypertension"], "Recurrent infections."),
    Q("PD peritonitis diagnosis?", "Effluent WBC >100 with >50% neutrophils or positive culture", ["Serum WBC above 12 on its own", "Cloudy urine on a dipstick", "Fever alone, without other findings"], "Cloudy effluent."),
    Q("PD peritonitis treatment?", "Broad IV antibiotics covering Pseudomonas, then intraperitoneal 2-3 weeks, plus antifungal prophylaxis", ["Oral amoxicillin for 3 days", "Remove the catheter immediately in all cases", "Observation only"], "Plus fluconazole or nystatin."),
    Q("PD peritonitis prevention?", "Catheter training, home visits, mupirocin at exit site, antibiotics before colonoscopy", ["Swimming in lakes and hot tubs to keep the skin clean", "Skipping exit-site care to let the skin heal on its own", "Daily oral steroids to calm the peritoneal membrane"], "Technique matters."),
    Q("Non-hernia mechanical PD complication?", "Pleural effusion through a diaphragm defect", ["Vascular steal causing hand ischemia", "Aneurysm at the needle sites", "Arm swelling from venous stenosis"], "Fluid tracks up."),
    Q("Most common cause of sudden death on dialysis?", "Hyperkalemia", ["Stroke", "Sepsis", "Hypoglycemia"], "CVD is the most common cause overall.")
  ]);

  Review.lo(C, 8, [
    Q("Which social factors shape dialysis modality choice?", "Health literacy, language, support, transport, work, home space", ["Blood type, hair color and shoe size", "Favorite foods and music preferences", "Political views and religious holidays"], "Match modality to life."),
    Q("Patient without a car living 60 miles from a center. Consider?", "Home modality (PD or home HD) if feasible", ["In-center HD three times a week only", "No dialysis", "Weekly in-center sessions"], "Transport barrier."),
    Q("Patient with no home partner. Which modality is hardest?", "Home hemodialysis", ["In-center HD", "Transplant evaluation", "Conservative care"], "Home HD needs a trained partner."),
    Q("Inclusive counseling includes?", "Involving the patient's chosen support person and using correct spouse terms", ["Speaking only to the oldest family member", "Avoiding the partner", "Assuming family roles"], "Respect."),
    Q("Who decides HD vs PD vs transplant?", "Shared decision-making with the patient and nephrologist", ["The primary care clinician alone", "The insurance company's coverage rules", "The family alone, without the patient"], "Informed choice.")
  ]);

  Review.lo(C, 9, [
    Q("When to refer for transplant?", "GFR under 30", ["GFR under 90", "Only on dialysis", "GFR under 5"], "Wait time accrues at GFR under 20 or on dialysis."),
    Q("When does transplant wait time start to accrue?", "GFR under 20 or on dialysis", ["GFR under 60", "At diagnosis of CKD", "After 5 years of dialysis"], "Refer early."),
    Q("Barriers to transplant?", "Long waits (longer for Black patients), pre-screening, stress", ["No barriers exist", "Too many donors", "Transplant is always immediate"], "About 4 years."),
    Q("Best RRT for survival?", "Transplant", ["In-center HD", "PD", "Home HD"], "Lowest mortality."),
    Q("How long do grafts usually last?", "About 5-20 years", ["About 6 months", "Lifelong always", "About 50 years"], "Then back to dialysis."),
    Q("Transplant contraindications?", "Active infection, active cancer, short life expectancy, active substance abuse", ["Age over 40, a history of smoking, or any prior surgery", "Diabetes, hypertension or a BMI over 25", "Hypertension, high cholesterol or any heart murmur"], "Must be safe to immunosuppress."),
    Q("Where is the transplanted kidney placed?", "Lower pelvis (iliac fossa)", ["Replacing the native kidney in the flank", "Under the ribs", "In the chest"], "Easy to biopsy."),
    Q("Long-term issues after transplant?", "Lifelong anti-rejection drugs, immunosuppression, higher cancer risk", ["No medications needed once the graft takes", "Lower cancer risk than the general population", "No infection risk after the first month"], "Cyclosporine, mycophenolate."),
    Q("Tertiary hyperparathyroidism after transplant?", "Autonomous PTH with high calcium and low phosphate", ["Low PTH with low calcium", "High phosphate and low calcium", "Normal labs always"], "Parathyroids act alone."),
    Q("Treatment of tertiary hyperparathyroidism?", "Parathyroidectomy", ["Calcium supplements", "Phosphate binders", "Vitamin D"], "Only surgery works.")
  ]);

  Review.lo(C, 10, [
    Q("Most common RRT in the US?", "In-center hemodialysis", ["Peritoneal dialysis", "Home hemodialysis", "Transplant"], "Then PD, then few home HD."),
    Q("When to start RRT?", "GFR 10-15, or higher with ESRD manifestations", ["GFR 60, before any symptoms start", "GFR 45, at the first nephrology visit", "Only once GFR falls to about 2"], "Acidosis, overload, K, encephalopathy, pericarditis."),
    Q("ESRD manifestations that trigger RRT?", "pH <7.1, refractory overload or K, encephalopathy, pericarditis, severe GI symptoms", ["Mild fatigue only, with stable labs and normal potassium", "A creatinine of 2 found on routine labs", "Any anemia with a hemoglobin below 12"], "Uremic emergencies."),
    Q("Who pays for most ESRD care?", "Medicare, regardless of age", ["Private insurance only", "Patients out of pocket", "State Medicaid only"], "Medicare pays 80%."),
    Q("What share of costs does Medicare cover for ESRD?", "80%, with Medicaid or supplemental covering the rest", ["100%, so patients pay nothing at all", "50%, with patients paying the other half", "10%, with private insurance paying most"], "Per the lecture."),
    Q("ESRD and the Medicare budget?", "A small share of patients but a large share of spending", ["A large share of patients, small spending", "No effect on budget", "Paid only by Medicaid"], "Expensive care."),
    Q("Most expensive RRT per year?", "Hemodialysis", ["Transplant", "Peritoneal dialysis", "Conservative care"], "Center-based."),
    Q("Least expensive RRT over time?", "Transplant", ["Hemodialysis", "Peritoneal dialysis", "Home hemodialysis"], "Despite upfront costs.")
  ]);

  Review.lo(C, 11, [
    Q("Is declining dialysis a valid choice?", "Yes, after discussing options, benefits and drawbacks", ["No, dialysis is mandatory", "Only for patients over 90", "Only with court approval"], "Patient autonomy."),
    Q("Clinician's first responsibility when a patient declines dialysis?", "Confirm the patient has capacity to appreciate the consequences", ["Call security to keep the patient in the unit", "Start dialysis anyway because it saves life", "Transfer care to another clinician right away"], "Then respect the decision."),
    Q("What happens without RRT in ESRD?", "Death within days", ["Recovery within weeks", "Death after many years", "No change"], "Plan comfort care.")
  ]);
})();
