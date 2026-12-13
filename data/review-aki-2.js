/* Exam review · AKI (Gulczinski, Part II) · LOs 8-14 + sections. */
(function () {
  "use strict";
  var Q = Review.Q, S = Review.S, P = Review.P, K = "aki";

  Review.lo(K, 8, [
    Q("What is renal failure?", "Failure to remove wastes and regulate fluid, electrolytes and pH", ["Any rise in blood pressure from the kidney", "Loss of the ability to make erythropoietin only", "Any amount of protein in the urine"], "AKI is often reversible; CKD rarely is."),
    Q("How is most AKI discovered?", "On labs in an asymptomatic patient", ["By severe flank pain", "By gross hematuria", "By seizures"], "Rising creatinine or abnormal UA."),
    Q("KDIGO AKI: creatinine criterion within 48 hours?", "Rise of ≥0.3 mg/dL", ["Rise of ≥1.0 mg/dL", "Rise of ≥0.1 mg/dL", "Any rise at all"], "Or ≥1.5× baseline within 7 days."),
    Q("KDIGO AKI: creatinine criterion within 7 days?", "≥1.5 times baseline", ["≥3 times baseline", "≥1.1 times baseline", "≥10 times baseline"], "Or the 48-hour rise of 0.3."),
    Q("KDIGO AKI: urine output criterion?", "<0.5 mL/kg/h for more than 6 hours", ["<1 mL/kg/h for 1 hour", "<100 mL in 24 hours only", "<2 L/day"], "Oliguria."),
    Q("Creatinine 1.0 → 1.35 over 36 hours. AKI by KDIGO?", "Yes: rise ≥0.3 in 48 h", ["No: needs ≥1.5× baseline", "No: needs urine output change", "Only if symptomatic"], "0.35 rise within 48 h meets criteria."),
    Q("Why does AKI matter even if reversible?", "It raises in-hospital morbidity and mortality and can lead to ESRD", ["It never affects outcomes", "It always resolves within a day", "It only affects children"], "Not benign."),
    Q("What is prerenal azotemia?", "Less blood delivered for filtration without kidney injury", ["Direct tubular damage", "Obstruction below the kidney", "Glomerular inflammation"], "Fix perfusion and it reverses."),
    Q("Which are prerenal causes?", "Volume loss, shock, HF, cirrhosis, nephrotic syndrome, NSAIDs, ACEi/ARB", ["Aminoglycosides, contrast, rhabdomyolysis", "BPH, stones, pelvic tumors", "Vasculitis, GN, AIN"], "Low effective perfusion."),
    Q("Why do HF and cirrhosis cause prerenal AKI despite edema?", "Low effective circulating volume to the kidney", ["Too much blood flow to the glomeruli", "Direct toxin damage to the tubules", "Urinary obstruction from edema"], "Total body overloaded, kidney underfilled."),
    Q("Most common intrinsic AKI?", "Acute tubular necrosis (ATN)", ["Glomerulonephritis", "Acute interstitial nephritis", "Renal artery stenosis"], "About 85% of intrinsic AKI."),
    Q("Two main causes of ATN?", "Ischemia and nephrotoxins", ["Obstruction and stones", "Infection and fever", "Dehydration and vomiting only"], "Prolonged prerenal → ischemic ATN."),
    Q("Besides ATN, which intrinsic causes are listed?", "Glomerulonephritis and acute interstitial nephritis", ["BPH and stones", "Heart failure and cirrhosis", "Dehydration and NSAIDs"], "Glomerular and interstitial."),
    Q("What is postrenal AKI?", "Obstruction anywhere past the kidney", ["Low blood flow to the kidney", "Tubular cell death", "Glomerular inflammation"], "Both kidneys or a single kidney must be blocked."),
    Q("Which are postrenal causes?", "Stones, BPH, tumors, strictures, catheter problems", ["NSAIDs and ACE inhibitors", "Aminoglycosides and contrast", "Lupus and vasculitis"], "Bilateral ureteral or bladder outlet."),
    Q("Why must postrenal obstruction be bilateral (or in a single kidney) to cause AKI?", "One working kidney can compensate", ["Ureters can't be blocked one at a time", "Creatinine only rises with stones", "Unilateral obstruction always causes anuria"], "Normal contralateral kidney keeps creatinine near normal."),
    Q("Postrenal management?", "Image, then relieve obstruction quickly (Foley, stent, nephrostomy)", ["Give IV fluids and wait for the obstruction to pass", "Start dialysis first, then decide on imaging later", "Biopsy the kidney to confirm obstructive injury"], "Function recovers after relief.")
  ]);

  Review.lo(K, 9, [
    Q("First history question in AKI?", "Prior creatinine: is this new or chronic?", ["Family history of cancer", "Vaccination history", "Travel history only"], "Baseline matters."),
    Q("Which history points to prerenal AKI?", "Hypotension, blood loss, diarrhea, recent surgery with narcotics", ["Hesitancy and weak stream", "Rash and fever after penicillin", "Hemoptysis and sinusitis"], "Volume and perfusion."),
    Q("Which history points to postrenal AKI?", "Hesitancy, retention, frequency", ["Diarrhea and vomiting", "Fever, rash, arthralgias", "Recent contrast CT"], "Obstruction symptoms."),
    Q("Which drugs must you review in every AKI?", "Diuretics, ACEi/ARB, contrast, NSAIDs, metformin, vancomycin, aminoglycosides", ["Statins, aspirin, PPIs and multivitamins, which are the main culprits", "Antihistamines and SSRIs, which commonly cause kidney injury", "Vitamins and supplements only; prescription drugs rarely matter"], "Nephrotoxins and perfusion drugs."),
    Q("Positive orthostatic vitals?", "SBP drop >20, DBP >10, or HR rise ≥30", ["SBP drop >5 or HR rise >5", "SBP rise >20", "HR drop ≥30"], "Volume depletion."),
    Q("Volume exam findings to check in AKI?", "JVD, rales, edema, daily weights", ["Reflexes and pupils", "Skin turgor only", "Hair and nails"], "Over- vs under-filled."),
    Q("Exam findings of urinary retention?", "Palpable bladder, enlarged prostate, post-void residual >200-250 mL", ["CVA tenderness, fever and pyuria on the urinalysis", "Rales, JVD and pitting edema of both legs", "Livedo reticularis and blue toes after a catheter"], "Postrenal."),
    Q("AKI symptoms when present?", "Low urine output, flank pain, discolored urine, edema, HTN", ["Hair loss, rash, oral ulcers and joint pain", "Polyuria, thirst and weight loss only", "Weight loss, diarrhea and abdominal cramps"], "Often none."),
    Q("Fever, arthralgias and lung lesions with AKI suggest?", "Vasculitis: urgent biopsy", ["Prerenal dehydration", "BPH", "Contrast nephropathy"], "Don't miss."),
    Q("Recent aortic catheterization with livedo reticularis and AKI suggests?", "Cholesterol emboli", ["Contrast ATN only", "Aminoglycoside toxicity", "Prerenal azotemia"], "Plaque showers to the kidney."),
    Q("When do CKD symptoms typically start?", "Around stage 3b: fatigue, anorexia, nausea, slowed thinking", ["Stage 1: polyuria, thirst and flank pain", "Only after starting dialysis: itching alone", "Never; CKD stays silent until transplant"], "Anemia and uremia.")
  ]);

  Review.lo(K, 10, [
    Q("Typical labs in renal failure?", "High creatinine and BUN, high K, high phosphate, low bicarbonate", ["Low creatinine, low K, high bicarbonate", "High sodium and high calcium", "Low BUN and high albumin"], "Retained waste and acid."),
    Q("Normal BUN:Cr ratio?", "About 15:1", ["About 5:1", "About 40:1", "About 1:1"], "Prerenal >20:1."),
    Q("BUN:Cr ratio in prerenal AKI?", ">20:1", ["<10:1", "Exactly 15:1", "<5:1"], "Extra urea reabsorbed with water."),
    Q("Why is BUN:Cr >20 in prerenal AKI?", "Slow tubular flow lets more urea be reabsorbed", ["Creatinine is secreted more", "The liver makes less urea", "Protein intake falls"], "Urea follows water."),
    Q("BUN:Cr ratio in intrinsic AKI?", "Near 15:1", [">20:1", ">40:1", "<5:1"], "Tubules can't concentrate."),
    Q("BUN 60, Cr 2.0. Ratio and meaning?", "30:1, prerenal pattern", ["15:1, intrinsic pattern", "10:1, postrenal pattern", "60:1, liver failure"], "60/2 = 30."),
    Q("Anuria suggests?", "Obstruction", ["Prerenal dehydration", "Mild ATN", "Diabetes insipidus"], "Complete blockage."),
    Q("Oliguria is less than?", "400 mL/day", ["1000 mL/day", "100 mL/day", "2000 mL/day"], "Anuria is near zero."),
    Q("Urine sediment in prerenal AKI?", "Hyaline or fine granular casts", ["Muddy brown granular casts", "RBC casts", "WBC casts"], "Bland."),
    Q("Urine sediment in ATN?", "Muddy brown granular casts and tubular epithelial cells", ["Hyaline casts only, with a bland sediment", "RBC casts with dysmorphic red cells", "Oval fat bodies and fatty casts"], "Sloughed tubular cells."),
    Q("Prerenal urine indices?", "Urine Na <20, osm >500, FeNa <1%", ["Urine Na >40, osm <350, FeNa >2%", "Urine Na 100, osm 300, FeNa 10%", "No difference from ATN"], "Tubules work and hold Na."),
    Q("ATN urine indices?", "Urine Na >40, osm <350, FeNa >2%", ["Urine Na <20, osm >500, FeNa <1%", "Urine Na 0, osm 1200", "FeNa exactly 1%"], "Damaged tubules can't hold Na or concentrate."),
    Q("FeNa formula?", "(Urine Na × Plasma Cr)/(Plasma Na × Urine Cr) × 100", ["(Plasma Na × Urine Cr)/(Urine Na × Plasma Cr) × 100", "Urine Na/Plasma Na × 100", "BUN/Cr × 100"], "Fraction of filtered Na excreted."),
    Q("Urine Na 10, plasma Na 140, urine Cr 100, plasma Cr 2. FeNa?", "About 0.14%: prerenal", ["About 2.8%: ATN", "About 14%: ATN", "About 1.4%: indeterminate"], "(10 × 2)/(140 × 100) × 100 = 0.14%."),
    Q("Urine Na 60, plasma Na 140, urine Cr 30, plasma Cr 4. FeNa?", "About 5.7%: ATN", ["About 0.57%: prerenal", "About 57%: lab error", "About 1%: indeterminate"], "(60 × 4)/(140 × 30) × 100 = 5.7%."),
    Q("Why is FeNa high in ATN?", "Injured tubules can't reabsorb sodium", ["The glomerulus filters more sodium", "Aldosterone is too high", "The patient ate salt"], "Loss of tubular function."),
    Q("When is imaging indicated in AKI?", "Suspected obstruction, or to tell acute from chronic without a baseline", ["Every AKI, before any labs are drawn or reviewed", "Only when the patient has a fever with the AKI", "Never; imaging doesn't help in kidney injury"], "Ultrasound or CT."),
    Q("Imaging when obstruction is unlikely and no abdominal pain?", "Renal ultrasound", ["Non-contrast CT", "Contrast CT", "MRI with gadolinium"], "Size and hydronephrosis."),
    Q("Imaging when obstruction is suspected?", "Non-contrast CT", ["Contrast CT", "Renal ultrasound only", "Plain KUB"], "Per the lecture."),
    Q("Small kidneys on ultrasound mean?", "Late chronic kidney disease", ["Acute ATN", "Prerenal azotemia", "Acute obstruction"], "Chronic scarring."),
    Q("When is renal biopsy indicated in AKI?", "Suspected GN/vasculitis, unexplained AKI that doesn't improve, oliguria >4 weeks", ["Every AKI at admission, before any other testing is done", "Every prerenal AKI that responds to IV fluids within a day", "Any creatinine above 2, regardless of the history or urinalysis"], "When the cause is unclear and treatment depends on it.")
  ]);

  Review.lo(K, 11, [
    Q("Which tubule segments are most vulnerable in ATN?", "Straight proximal tubule and thick ascending limb", ["Glomerulus and Bowman space", "Collecting duct only", "Renal pelvis"], "High metabolic demand."),
    Q("ATN mechanisms?", "Tubular cell dysfunction, back-leak, Na/K-ATPase damage, sloughed cells, less NO, free radicals", ["Immune complexes and complement deposited in the glomeruli with neutrophil invasion", "Bladder outlet obstruction raising pressure back up into both renal pelves", "Excess ADH causing water retention and dilution of the tubular fluid"], "Muddy brown casts."),
    Q("Three phases of ATN?", "Initiation, maintenance, recovery", ["Acute, subacute, chronic", "Prerenal, intrinsic, postrenal", "Oliguric, anuric, polyuric only"], "GFR low 1-2 weeks in maintenance."),
    Q("What happens in the recovery phase of ATN?", "Diuresis with salt and water loss", ["Worsening oliguria", "Permanent anuria", "No urine change"], "Watch for dehydration and low K."),
    Q("Ischemic ATN comes from?", "Severe prerenal state: shock, sepsis, dehydration, major surgery", ["Aminoglycosides given at therapeutic levels", "Iodinated contrast in a patient with CKD", "Myoglobin released in rhabdomyolysis"], "Prolonged hypoperfusion."),
    Q("Aminoglycoside ATN: timing and pattern?", "5-10 days in; mild and non-oliguric", ["Within 1 hour; anuric", "Years later; nephrotic", "Only after stopping the drug"], "Even at therapeutic levels."),
    Q("Who is at risk for aminoglycoside ATN?", "Elderly and CKD patients", ["Healthy young adults only", "Children only", "Pregnant women only"], "Stop drug and hydrate."),
    Q("How do NSAIDs cause ATN?", "Block vasodilating prostaglandins in patients dependent on them", ["Form crystals that obstruct the tubules", "Cause rhabdomyolysis that releases myoglobin", "Obstruct the ureter with sloughed papillae"], "Afferent constriction."),
    Q("Who depends on prostaglandins (NSAID AKI risk)?", "CKD 3+, volume depletion, HFrEF, nephrotic syndrome, cirrhosis, hypercalcemia", ["Healthy athletes and young adults with normal kidney function", "Young adults taking occasional ibuprofen for headaches", "Patients with normal kidneys and normal blood pressure only"], "Low effective perfusion."),
    Q("NSAID ATN course?", "Improves 3-7 days after stopping", ["Never improves", "Requires lifelong dialysis", "Improves in 1 hour"], "Stop the NSAID."),
    Q("Which NSAID kidney problem comes with nephrotic-range proteinuria?", "AIN", ["Prerenal azotemia", "Obstruction", "Contrast ATN"], "Some NSAIDs cause AIN plus nephrotic protein."),
    Q("What is acute interstitial nephritis?", "T-cell allergic reaction to a drug in the interstitium", ["Immune complex deposition in the glomerulus", "Crystal obstruction of the renal tubules", "Ischemic death of tubular cells from shock"], "Rash, fever, eosinophils sometimes."),
    Q("Drugs that cause AIN?", "Penicillins, cephalosporins, sulfa, fluoroquinolones, NSAIDs, allopurinol, PPIs", ["Statins, beta-blockers, calcium channel blockers and aspirin", "Insulin, metformin, sulfonylureas and DPP-4 inhibitors", "Levothyroxine, SSRIs, antihistamines and oral contraceptives"], "Plus rifampin, phenytoin, diuretics."),
    Q("Contrast ATN timing?", "24-96 h after iodinated contrast; recovers 7-10 days", ["Within minutes of contrast", "Weeks later", "Only with MRI contrast"], "No specific treatment."),
    Q("Contrast ATN risk factors?", "CKD 3+, diabetes, age >65, low volume, large or repeated doses", ["Young healthy adults", "Single small dose in normal kidneys", "Low-salt diet"], "Prevention matters."),
    Q("Cyclosporine kidney injury: why biopsy?", "To tell toxicity from transplant rejection", ["To confirm stones", "To check for cancer only", "It is never biopsied"], "Treatment differs."),
    Q("Rhabdomyolysis clues?", "Muscle pain, dark urine, dipstick blood positive with no RBCs, very high CK", ["RBC casts and cola urine with low CK", "Painless hematuria", "Fever and rash"], "Myoglobin."),
    Q("Why is the urine dipstick positive for blood but no RBCs in rhabdo?", "The dipstick detects myoglobin's heme", ["RBCs dissolve in the bladder", "Lab error always", "Protein causes it"], "Heme pigment."),
    Q("Rhabdo electrolyte pattern?", "High K, high phosphate, high uric acid", ["Low K, low phosphate", "High sodium only", "Low calcium and high magnesium only"], "Cell breakdown."),
    Q("Rhabdo treatment?", "High-rate IV fluids, sometimes bicarbonate; follow UO, CK, creatinine", ["Fluid restriction to prevent pulmonary edema", "Loop diuretic alone without any IV fluid", "NSAIDs for muscle pain and early discharge"], "Flush the pigment."),
    Q("Hemoglobin ATN comes from?", "Massive hemolysis overwhelming haptoglobin", ["Rhabdomyolysis releasing myoglobin", "Iodinated contrast in diabetics", "Aminoglycosides at high levels"], "Transfusion reaction."),
    Q("Uric acid ATN occurs in?", "Tumor lysis after chemo for lymphoma or ALL", ["Gout flares in patients on allopurinol", "Low-purine diets in older adults", "Contrast CT in patients with diabetes"], "Crystals block tubules."),
    Q("Tumor lysis syndrome labs?", "High K, high phosphate, high uric acid, low calcium", ["Low K, low phosphate, low uric acid", "High calcium and low phosphate", "Normal electrolytes"], "Phosphate binds calcium."),
    Q("TLS prevention?", "Hydration plus allopurinol or rasburicase", ["Fluid restriction", "Loop diuretics alone", "Calcium supplements"], "Before chemo."),
    Q("Myeloma kidney mechanism?", "Light chains plug the tubules", ["Immune complex GN", "Renal artery stenosis", "Obstruction by prostate"], "Cast nephropathy."),
    Q("Why does the UA dipstick miss myeloma light chains?", "Dipstick detects albumin, not light chains", ["Light chains are too large to filter", "Light chains turn the dipstick red", "Light chains only appear in blood"], "Order SPEP/UPEP.")
  ]);

  Review.lo(K, 12, [
    Q("General ATN prevention?", "Recognize high-risk patients, correct electrolytes, hydrate, avoid nephrotoxins", ["Give NSAIDs for comfort and restrict fluids before procedures", "Restrict all fluids and use loop diuretics in every patient", "Use maximum contrast doses so scans never need repeating"], "Anticipate."),
    Q("Contrast nephropathy prevention?", "Less contrast, 0.45% saline before and after, hold nephrotoxins 24-48 h", ["More contrast for better images", "NSAIDs before the scan", "Fluid restriction before the scan"], "N-acetylcysteine benefit is inconsistent."),
    Q("Caution with pre-contrast hydration?", "Heart failure patients can be overloaded", ["It causes hyperkalemia", "It causes hypoglycemia", "No caution needed"], "Balance."),
    Q("General ATN management?", "Gentle hydration, avoid nephrotoxins, nutrition, prevent overload and hyperkalemia", ["Aggressive fluid loading regardless of volume", "High-potassium diet", "Daily NSAIDs"], "Supportive."),
    Q("Tools to prevent volume overload and hyperkalemia in ATN?", "Fluid restriction and loop diuretics", ["IV potassium and saline", "ACE inhibitors and NSAIDs", "Spironolactone"], "Manage intake and output."),
    Q("Drug dosing in ATN?", "Adjust doses for renal function", ["Double all doses", "Stop all drugs", "No changes needed"], "Avoid accumulation."),
    Q("When to transfuse anemia in ATN?", "Only if symptomatic (volume overload risk)", ["Always when hemoglobin is below 12", "Never, under any circumstances", "Weekly, to keep hemoglobin normal"], "Avoid overload."),
    Q("Most common cause of death in ATN?", "Infection", ["Hyperkalemia", "Bleeding", "Stroke"], "Guard against infections."),
    Q("Usual ATN course?", "Oliguria 1-2 weeks, then diuresis heralds recovery", ["Anuria for months, then sudden recovery", "Never recovers", "Recovers in 1 day"], "Prognosis depends on the cause."),
    Q("Long-term effects after ATN recovery?", "May keep a lower GFR and poor concentrating ability", ["Always returns fully to normal function", "Always progresses to end-stage disease", "Ends with a higher GFR than before"], "Follow up.")
  ]);

  Review.lo(K, 13, [
    Q("When can an AKI patient be discharged?", "When eGFR has substantially improved (not always to baseline)", ["Only when creatinine is fully normal", "As soon as urine output starts", "Before any improvement"], "Follow-up labs needed."),
    Q("Follow-up labs after AKI discharge?", "Chemistry panel 3-5 days later, result to the PCP", ["No labs needed once she feels better", "A creatinine once a year at her physical", "Labs only if new symptoms appear"], "Confirm recovery."),
    Q("Discharge teaching for a patient with low vision?", "Accessible format and teach-back; confirm lab location, reviewer, med changes, return precautions", ["A standard small-print handout and ask her to call with any questions", "Skip teaching and give the instructions to a family member instead", "Tell her to read her results in the patient portal when they post"], "Adapt to the barrier."),
    Q("What is teach-back?", "The patient explains the plan back in her own words", ["The clinician repeats the plan twice", "Giving a written handout", "A pharmacist calls later"], "Confirms understanding.")
  ]);

  Review.lo(K, 14, [
    Q("Most deadly lab abnormality in renal failure?", "Hyperkalemia", ["Hyperphosphatemia", "High BUN", "Low bicarbonate"], "Arrhythmias."),
    Q("How fast does BUN rise in AKI?", "About 10-20 per day", ["About 1 per week", "About 100 per day", "It never rises"], "Uremic symptoms above about 80."),
    Q("Acidosis tolerated while bicarbonate stays above?", "15", ["22", "5", "30"], "Below that, act."),
    Q("Phosphorus treated above?", "5.5", ["3.5", "8.5", "2.5"], "With binders."),
    Q("Three most deadly uremic complications?", "Volume overload, metabolic acidosis, hyperkalemia", ["Itching, fatigue, anorexia", "Anemia, bone pain, gout", "Hypertension, headache, nausea"], "Also pericarditis, encephalopathy."),
    Q("Uremic complications besides the deadly three?", "Pericarditis, encephalopathy, seizures, coagulopathy, itching", ["Hyperthyroidism, acne, hair loss and heat intolerance", "Kidney stones, gout, back pain and hematuria", "Hair loss, rash, oral ulcers and photosensitivity"], "Uremic toxins."),
    Q("Urgent HD indications?", "Refractory volume overload, hyperkalemia or acidosis; uremic pericarditis, confusion, seizures, bleeding", ["Any creatinine above 2.0 or any rise of 0.3 within 48 hours of admission", "Any BUN above 30 with a BUN:creatinine ratio above 20 on two checks", "Mild fatigue, poor appetite and nausea without any lab abnormalities"], "AEIOU idea (standard teaching)."),
    Q("BUN target with dialysis in ATN?", "Keep under 80", ["Keep under 20", "Keep over 100", "No target"], "Prevent uremic symptoms."),
    Q("AKI patient with a pericardial friction rub. Next?", "Urgent hemodialysis (uremic pericarditis)", ["NSAIDs and discharge", "Steroids", "Antibiotics"], "Uremic indication."),
    Q("AKI with K 7.1 despite calcium, insulin and albuterol. Next?", "Urgent hemodialysis", ["Repeat albuterol and wait", "Oral potassium", "Discharge"], "Refractory hyperkalemia.")
  ]);

  Review.add(K, "tx", [
    Q("Prerenal AKI from vomiting, orthostatic. Plan?", "IV isotonic fluids; hold ACEi/ARB, NSAIDs, diuretics", ["IV loop diuretic to restore urine flow", "Fluid restriction to protect the heart", "Start an ACE inhibitor for kidney protection"], "Restore perfusion.", 8),
    Q("AKI with hydronephrosis from BPH. Plan?", "Foley catheter to relieve obstruction", ["IV fluids only to flush the kidneys", "Dialysis first, then a catheter", "Renal biopsy to look for damage"], "Postrenal.", 8),
    Q("Bilateral hydronephrosis from pelvic tumor. Plan?", "Ureteral stents or nephrostomy tubes", ["Foley catheter only", "IV fluids only", "Dialysis only"], "Relieve the ureters.", 8),
    Q("ATN on day 4, oliguric, volume overloaded. Plan?", "Fluid restriction, loop diuretic, avoid nephrotoxins, dose drugs renally", ["Aggressive IV fluids regardless of volume status", "NSAIDs for pain and a high-potassium diet", "Start an ACE inhibitor and add spironolactone"], "Supportive.", 12),
    Q("Rhabdo with CK 50,000 after a crush injury. Plan?", "High-rate IV fluids, consider bicarbonate, follow UO/CK/creatinine", ["Fluid restriction to protect the heart from overload", "Loop diuretic alone to flush the myoglobin out", "NSAIDs for muscle pain and observation at home"], "Flush myoglobin.", 11),
    Q("Patient starting chemo for Burkitt lymphoma. Prevent TLS with?", "Aggressive hydration plus allopurinol or rasburicase", ["Fluid restriction plus a loop diuretic", "Calcium supplements plus vitamin D", "Potassium supplements plus NSAIDs"], "Before chemo.", 11),
    Q("CKD 3 patient needs a contrast CT. Prevention?", "Minimize contrast, 0.45% saline before and after, hold nephrotoxins 24-48 h", ["Double the contrast dose so the study never needs repeating", "Give an NSAID before the scan to protect the kidneys", "Restrict fluids before the scan to concentrate the contrast"], "Lower risk.", 12),
    Q("Aminoglycoside ATN. Plan?", "Stop the drug and hydrate", ["Increase the dose", "Add NSAIDs", "Start dialysis right away"], "Usually non-oliguric and mild.", 11),
    Q("NSAID-induced AKI in HFrEF. Plan?", "Stop the NSAID; expect improvement in 3-7 days", ["Switch to another NSAID", "Add a COX-2 inhibitor", "Increase the diuretic only"], "Remove the cause.", 11),
    Q("Drug-induced AIN from omeprazole. Plan?", "Stop the PPI", ["Increase the PPI", "Add an NSAID", "Start an aminoglycoside"], "Remove the trigger.", 11),
    Q("Myeloma cast nephropathy. Plan?", "Treat the myeloma and hydrate", ["Fluid restriction", "NSAIDs", "Contrast CT"], "Reduce light chain load.", 11),
    Q("AKI with refractory pulmonary edema. Plan?", "Urgent hemodialysis", ["More IV fluids", "Fluid bolus", "Wait 48 hours"], "Volume overload indication.", 14),
    Q("Massive hemolysis from a transfusion reaction. Plan?", "Stop the transfusion, treat the cause, hydrate", ["Continue the transfusion slowly", "Fluid restriction", "NSAIDs"], "Protect the tubules.", 11),
    Q("Discharge after AKI. Follow-up?", "BMP in 3-5 days, result to the PCP, review med changes", ["No follow-up needed once creatinine improves", "Recheck kidney function in a year", "Labs only if symptoms come back"], "Confirm recovery.", 13)
  ]);

  Review.add(K, "wu", [
    Q("Creatinine rose. First step?", "Compare with a prior creatinine (acute vs chronic)", ["Order a renal biopsy to find the cause", "Start dialysis until the cause is clear", "Order an MRI with gadolinium contrast"], "Baseline matters.", 9),
    Q("BUN 80, Cr 2.5, urine Na 10, FeNa 0.4%. Category?", "Prerenal", ["ATN", "Postrenal", "AIN"], "Ratio 32, low FeNa.", 10),
    Q("BUN 45, Cr 3.0, urine Na 55, FeNa 3%, muddy brown casts. Category?", "ATN", ["Prerenal", "Postrenal", "GN"], "Ratio 15, high FeNa.", 10),
    Q("AKI with anuria and a distended bladder. First test?", "Bladder scan or catheterize for post-void residual", ["Renal biopsy to look for glomerular disease", "Contrast CT to look for a pelvic mass", "ANCA and anti-GBM to look for vasculitis"], "Postrenal.", 9),
    Q("AKI with suspected obstruction. Imaging?", "Non-contrast CT (or ultrasound)", ["Contrast CT", "MRI with gadolinium", "No imaging"], "Look for hydronephrosis.", 10),
    Q("AKI, no baseline creatinine. How to tell chronic?", "Renal ultrasound: small kidneys mean chronic", ["FeNa: below 1% means chronic disease", "BUN:Cr ratio: above 20 means chronic", "Urine culture: growth means chronic"], "Size reflects chronicity.", 10),
    Q("Dark urine, dipstick blood +3, no RBCs on micro. Next test?", "CK", ["Troponin", "Lipase", "ANCA"], "Rhabdomyolysis.", 11),
    Q("AKI in an older patient with anemia and back pain. Test?", "SPEP and UPEP", ["Urine dipstick protein only", "Lipid panel", "TSH"], "Light chains.", 11),
    Q("AKI with fever, arthralgias, hemoptysis. Next?", "Urgent nephrology and biopsy (vasculitis)", ["Wait 4 weeks for spontaneous recovery", "Antibiotics for pneumonia and recheck", "Discharge with outpatient follow-up"], "Don't miss.", 9),
    Q("AKI after aortic catheterization with mottled skin. Think?", "Cholesterol emboli", ["Contrast ATN only", "Prerenal", "AIN"], "Livedo reticularis.", 9),
    Q("AKI with rash, fever, eosinophils after a cephalosporin. Think?", "Acute interstitial nephritis", ["Acute tubular necrosis", "Prerenal azotemia", "Glomerulonephritis"], "Allergic.", 11),
    Q("Unexplained AKI not improving after 4 weeks of oliguria. Next?", "Renal biopsy", ["More fluids", "Repeat ultrasound only", "Discharge"], "Biopsy indication.", 10)
  ]);

  Review.add(K, "lhf", [
    Q("Normal GFR, roughly?", "~125 mL/min", ["~60 mL/min", "~250 mL/min", "~30 mL/min"], "Age and size vary.", 1),
    Q("Efferent constriction effect?", "↑ GFR", ["↓ GFR", "No change", "↓ pressure"], "Exit blocked.", 1),
    Q("Glucose renal threshold?", "~160-180 mg/dL", ["~70-100 mg/dL", "~250-300 mg/dL", "~400-500 mg/dL"], "Spills in DM.", 2),
    Q("Loop diuretic site?", "Thick ascending limb", ["DCT", "PCT", "Collecting duct"], "Na-K-2Cl.", 3),
    Q("Thiazide site?", "DCT", ["Thick ascending limb", "PCT", "Collecting duct"], "NaCl.", 3),
    Q("Kidneys' share of cardiac output?", "20-25%", ["5%", "50%", "1%"], "For filtration.", 4),
    Q("Vitamin D 1-hydroxylation site?", "Kidney", ["Liver", "Skin", "Gut"], "Calcitriol.", 7),
    Q("KDIGO 48-h creatinine rise?", "≥0.3 mg/dL", ["≥1.0 mg/dL", "≥0.1 mg/dL", "≥2.0 mg/dL"], "Or 1.5× in 7 days.", 8),
    Q("Oliguria cutoff?", "<400 mL/day", ["<1 L", "<100 mL", "<2 L"], "Per the lecture.", 10),
    Q("Prerenal BUN:Cr?", ">20:1", ["15:1", "<10:1", "5:1"], "Urea reabsorbed.", 10),
    Q("Prerenal FeNa?", "<1%", [">2%", "5%", "10%"], "Tubules hold Na.", 10),
    Q("ATN FeNa?", ">2%", ["<1%", "0%", "0.1%"], "Can't hold Na.", 10),
    Q("ATN casts?", "Muddy brown granular", ["RBC casts", "Hyaline only", "WBC casts"], "Sloughed cells.", 10),
    Q("Intrinsic AKI, most common type?", "ATN", ["GN", "AIN", "Vasculitis"], "About 85%.", 8),
    Q("ATN: leading cause of death?", "Infection", ["Hyperkalemia", "Bleeding", "MI"], "Prevent infections.", 12),
    Q("Contrast ATN onset?", "24-96 h", ["Minutes", "Weeks", "Months"], "Recovers 7-10 days.", 11),
    Q("Aminoglycoside ATN onset?", "5-10 days", ["Hours", "Months", "Years"], "Non-oliguric.", 11),
    Q("Nitrofurantoin avoided below CrCl?", "60", ["30", "15", "90"], "Still CrCl-based.", 6),
    Q("TLS calcium?", "Low", ["High", "Normal", "Variable"], "Phosphate binds it.", 11),
    Q("ATN dialysis BUN goal?", "<80", ["<20", "<150", "None"], "Prevent uremia.", 14)
  ]);

  Review.patient(K, P("Post-op with low urine output", "A 72-year-old man on lisinopril had hip surgery yesterday with blood loss. Today: urine 15 mL/h for 8 hours, BP 96/60, HR 108. He received ketorolac for pain.", [
    S("Diagnosis", "Creatinine 1.0 → 1.6.", "AKI by KDIGO?", "Yes: creatinine rise ≥0.3 in 48 h and low urine output", ["No: creatinine must double", "No: needs anuria", "Only if symptomatic"], "Both criteria met."),
    S("Category", "BUN 48, BUN:Cr 30. FeNa 0.5%. Hyaline casts.", "Category?", "Prerenal", ["ATN", "Postrenal", "AIN"], "High ratio, low FeNa, bland sediment."),
    S("Contributors", "", "Which drugs worsen it?", "Lisinopril and ketorolac", ["Acetaminophen and ondansetron", "Heparin and docusate", "Cefazolin and famotidine"], "Efferent dilation plus afferent constriction."),
    S("Treatment", "", "Plan?", "IV fluids or blood, hold the ACE inhibitor and NSAID", ["IV furosemide to restore urine output", "Fluid restriction to protect his heart", "Urgent hemodialysis tonight"], "Restore perfusion."),
    S("Complication", "Three days later: urine Na 50, FeNa 3%, muddy brown casts.", "What happened?", "Progression to ischemic ATN", ["Recovered prerenal", "Obstruction", "GN"], "Prolonged hypoperfusion."),
    S("Course", "", "What signals recovery?", "A diuretic phase with salt and water loss", ["Worsening oliguria for another week", "A steadily rising potassium level", "New RBC casts in the urine sediment"], "Watch K and volume.")
  ], 10));

  Review.patient(K, P("Found down after a party", "A 24-year-old was found on the floor after 18 hours. His thigh is swollen and tender; urine is dark brown.", [
    S("Work-up", "Dipstick 3+ blood; microscopy 0-2 RBCs.", "What explains the dipstick?", "Myoglobin from rhabdomyolysis", ["Gross hematuria from a stone", "Lab error", "Bilirubin"], "Heme pigment without RBCs."),
    S("Results", "CK 85,000. K 6.4, phosphate 7.2, uric acid high, creatinine 2.8.", "Electrolyte pattern explained by?", "Muscle cell breakdown", ["Renal tubular acidosis", "Hyperaldosteronism", "SIADH"], "Released from cells."),
    S("Treatment", "", "Kidney treatment?", "High-rate IV fluids, consider bicarbonate; follow UO, CK, creatinine", ["Fluid restriction and a low-salt diet", "NSAIDs for pain and early mobilization", "Loop diuretic alone without IV fluids"], "Flush pigment."),
    S("Escalation", "Despite treatment: K 7.2 with wide QRS after calcium and insulin; anuric.", "Next?", "Urgent hemodialysis", ["More albuterol only", "Oral patiromer", "Wait"], "Refractory hyperkalemia.")
  ], 11));

  Review.patient(K, P("Can't pee", "A 78-year-old man has suprapubic pain and has dribbled small amounts for 2 days. Creatinine 3.4 (baseline 1.1).", [
    S("Exam", "Distended, tender bladder; enlarged prostate.", "Category?", "Postrenal (bladder outlet obstruction)", ["Prerenal (volume depletion)", "Intrinsic (acute tubular necrosis)", "Intrinsic (glomerulonephritis)"], "Retention."),
    S("Work-up", "", "Quick bedside test?", "Bladder scan for post-void residual", ["Renal biopsy for glomerular disease", "ANCA and anti-GBM serologies", "Contrast CT of the abdomen"], "PVR >200-250 mL confirms retention."),
    S("Treatment", "PVR 1100 mL.", "Treatment?", "Foley catheter", ["IV fluids only", "Dialysis", "Loop diuretic"], "Relieve the obstruction."),
    S("Course", "", "What to watch after relief?", "Post-obstructive diuresis and electrolytes", ["Worsening oliguria", "Hypernatremia from no urine", "Nothing"], "Big urine output.")
  ], 8));

  Review.patient(K, P("Chemo and a rising creatinine", "A 19-year-old with Burkitt lymphoma started chemotherapy 2 days ago. Urine output is falling.", [
    S("Results", "K 6.8, phosphate 8.0, uric acid 15, calcium 6.9, creatinine 2.9.", "Diagnosis?", "Tumor lysis syndrome", ["Rhabdomyolysis", "Contrast ATN", "Prerenal azotemia"], "High K, phos, urate; low Ca."),
    S("Mechanism", "", "Kidney mechanism?", "Uric acid crystals block the tubules", ["Myoglobin casts block the tubules", "Immune complexes inflame the glomeruli", "Light chains plug the tubules"], "Crystal nephropathy."),
    S("Treatment", "", "Treatment?", "Aggressive hydration plus rasburicase (or allopurinol)", ["Fluid restriction plus a loop diuretic", "Calcium supplements plus phosphate binders", "NSAIDs plus potassium supplements"], "Lower uric acid."),
    S("Prevention", "", "What should have been done before chemo?", "Hydration and allopurinol or rasburicase", ["Nothing", "Potassium supplements", "Contrast CT"], "Prevent TLS.")
  ], 11));
})();
