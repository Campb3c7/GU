/* CKD Part IV Final test: one whole-deck test, new questions (not repeats of the slide questions),
   each tied to the slide it tests, every LO covered. F(slide, prompt, answer, [3 wrong], why).
   Ids "ckd-part-4|final|<i>": only append. */
(function () {
  "use strict";
  var F = SlideStudy.F;
  SlideStudy.final("ckd-part-4", [
    /* lo13: heart */
    F(2, "Which is one of the deck's four reasons CKD complications develop?", "Build-up of waste products in tissues", ["Too much erythropoietin", "Low blood pressure", "Excess vitamin D"], "Waste build-up, inflammation, electrolytes and vascular stress drive complications."),
    F(3, "Which lipid change helps explain severe CAD in uremia?", "Hypertriglyceridemia", ["Very high HDL", "Low triglycerides", "Absent LDL"], "High triglycerides, inflammation and vascular stress speed CAD."),
    F(4, "Why does hemodialysis itself add to cardiac risk?", "It puts extra stress on the cardiovascular system", ["It lowers hemoglobin to zero", "It removes all potassium", "It cures anemia"], "The deck lists the added CV stress of HD."),
    F(5, "A uremic patient has fever, chest pain and signs of fluid overload. Which exam sound do you listen for?", "Pericardial friction rub", ["Opening snap", "Carotid bruit", "Wheezing only"], "A rub confirms uremic pericarditis."),
    F(6, "Which heart structure change from CKD raises HF risk?", "Left ventricular hypertrophy or dilation", ["Right atrial shrinkage", "Mitral valve prolapse only", "Smaller ventricles"], "LVH and dilation are on the deck's HF list."),
    F(7, "Why do drugs excreted by the kidney need extra caution in CKD with HF?", "They can build up to toxic levels", ["They stop working completely", "They lower potassium", "They speed kidney recovery"], "Reduced clearance raises drug levels."),
    /* lo15: GI */
    F(8, "Which GI effect of uremia comes from catabolism as well as poor intake?", "Weight loss", ["Metallic taste", "Gastritis", "Hiccups"], "Weight loss reflects low intake and catabolism."),
    /* lo14: nervous system */
    F(9, "A stage 4 patient's daughter says he forgets things and can't sleep. What does this reflect?", "Early CNS effects of uremia", ["Normal aging only", "Stroke", "Medication allergy"], "Memory problems and insomnia are early uremic CNS effects."),
    F(10, "Besides peripheral neuropathy, which other type of neuropathy can CKD cause?", "Autonomic neuropathy", ["Optic neuritis", "Bell palsy only", "Trigeminal neuralgia"], "The deck says autonomic neuropathy may be present."),
    F(10, "Which is a LATE CNS effect of uremia?", "Seizures", ["Mild insomnia", "Mild memory loss", "Reduced vibration sense"], "Seizures and encephalopathy come late."),
    /* lo17-18: anemia, ESAs, bleeding */
    F(11, "What do uremic inhibitors do on the deck's hematologic diagram?", "Blunt the bone marrow's response to EPO", ["Raise EPO production", "Increase iron absorption", "Lengthen red cell life"], "Uremic inhibitors block the marrow."),
    F(13, "Which inflammatory effect contributes to anemia in CKD?", "Cytokines suppress red cell production", ["Cytokines raise EPO", "Cytokines lengthen red cell life", "Cytokines release iron from macrophages"], "Inflammatory cytokines suppress erythropoiesis."),
    F(13, "Why do CKD patients develop true iron deficiency?", "Blood loss plus poor oral iron absorption", ["Too much iron in the diet", "Dialysis adds iron", "EPO destroys iron"], "Bleeding and hepcidin-blocked absorption deplete iron."),
    F(14, "What does the deck say ESAs cause in the marrow?", "Pulsatile red cell production with high iron demand", ["Steady white cell production", "Platelet production only", "Marrow shutdown"], "ESA-driven bursts of erythropoiesis use iron fast."),
    F(15, "What is the preferred route for ESAs in a dialysis patient?", "IV", ["Oral", "Inhaled", "Rectal"], "The deck lists IV as preferred, with SQ also possible."),
    F(15, "What is the usual ESA dose and frequency on the deck?", "50-100 units/kg three times a week", ["5 units once a year", "1000 units/kg daily", "10 mg twice daily by mouth"], "The deck gives 50-100 units/kg IV or SQ three times weekly."),
    F(16, "What must be done before starting an ESA for anemia in CKD?", "Exclude other causes of anemia", ["Start dialysis", "Give a transfusion", "Stop all iron"], "ESAs are started only after other causes are ruled out."),
    F(17, "Which dosing approach does the ESA boxed warning recommend?", "The lowest dose that reduces transfusions", ["The highest tolerated dose", "A dose to reach Hgb 15", "A fixed dose for everyone"], "Lowest effective dose limits death, CV events and stroke."),
    F(17, "A patient with active breast cancer and CKD anemia is considering an ESA. Which warning applies?", "Risk of tumor progression and shorter survival", ["Risk of hypoglycemia", "Risk of hearing loss", "No added risk"], "ESAs carry a boxed warning for cancer progression."),
    F(18, "A patient on Procrit has a history of seizures. What does the deck advise?", "Use the ESA with caution", ["The ESA prevents seizures", "Double the dose", "No concern"], "ESAs raise seizure risk."),
    F(19, "What is the deck's cause of poor platelet adhesiveness in uremia?", "High blood urea nitrogen", ["Low potassium", "High calcium", "Excess EPO"], "BUN impairs platelet adhesion and aggregation."),
    /* lo3m: endocrine, immune, metabolic */
    F(20, "Why are menstrual cycles often anovulatory in women with ESRD?", "Low estrogen and progesterone", ["High testosterone", "Excess prolactin from dialysis only", "Too much iron"], "Uremia lowers female sex hormones."),
    F(21, "Which arms of immunity are impaired in CKD?", "Both humoral and cellular", ["Neither", "Only humoral", "Only cellular"], "The deck says both humoral and cellular immunity are affected."),
    F(22, "Why might a diabetic with late CKD need MORE insulin?", "Increased tissue insulin resistance", ["Less renal insulin clearance", "The kidney makes extra insulin", "Dialysis adds insulin"], "Uremia raises tissue resistance even as clearance falls."),
    F(23, "Why is thyroid dysfunction hard to diagnose in late CKD?", "Kidney failure changes hormone metabolism", ["The thyroid is removed", "TSH can't be measured", "CKD cures thyroid disease"], "Worsening kidney function alters thyroid hormone metabolism."),
    F(24, "How does sodium bicarbonate correct CKD acidosis?", "Bicarbonate binds and neutralizes acid", ["It blocks acid production in the liver", "It makes the kidney excrete more acid", "It raises potassium"], "The tablets dissociate and bicarbonate neutralizes acid."),
    /* lo15b: skin */
    F(25, "Which nail finding can be seen in ESRD besides brown distal nail beds?", "Splinter hemorrhages", ["Koilonychia only", "Blue lunulae", "Clubbing"], "The deck lists splinter hemorrhages and pale nails."),
    /* lo16: NSF */
    F(26, "Which deeper tissues can NSF involve?", "Muscle, fascia, lungs and heart", ["Brain and spinal cord only", "Liver and spleen only", "Bone marrow only"], "Deeper fibrosis is why it was renamed systemic."),
    F(27, "Which description fits NSF skin lesions?", "Symmetric indurated plaques that spread proximally", ["One-sided blisters along a dermatome", "Scaly plaques on the elbows", "Painless ulcers on the face"], "NSF is bilateral and starts distally."),
    F(30, "How long after gadolinium do NSF lesions appear?", "Weeks to months", ["Within minutes", "Exactly one day", "Only after 20 years"], "The deck says lesions occur weeks to months later."),
    F(30, "What course does NSF usually follow?", "Chronic and unremitting", ["Resolves in a week", "Responds fully to steroids", "Heals after dialysis"], "Most patients have a chronic course with no known treatment."),
    /* lo19: SHPT, ROD, binders */
    F(31, "Besides high turnover from PTH, what bone turnover problem can CKD cause?", "Low or absent bone formation", ["Excess bone growth in the skull", "Bone marrow fibrosis only", "Increased height"], "The deck notes low bone turnover in CKD."),
    F(32, "Why can't hyperplastic parathyroid glands keep calcium normal in CKD?", "The kidney keeps excreting calcium", ["They stop making PTH", "Calcium is overabsorbed", "Phosphate is too low"], "Constant renal calcium loss outpaces PTH."),
    F(33, "Which symptom of renal osteodystrophy is not about bone?", "Muscle weakness", ["Bone pain", "Osteomalacia", "Spontaneous fracture"], "Muscle weakness is on the deck's list."),
    F(34, "Which calcium measure is low in secondary HPT besides total calcium?", "Ionized calcium", ["Urine calcium only", "Calcium in hair", "No other measure"], "The deck lists low ionized calcium."),
    F(35, "Which protein foods are high in phosphate?", "Oysters, organ meats and sardines", ["Chicken breast and egg whites", "Tofu and lentils only", "Apples and rice"], "The deck lists oysters, organ meats, caviar and sardines."),
    F(36, "When are phosphate binders added in CKD?", "When phosphate stays high despite diet", ["Before any diet change", "Only after transplant", "When phosphate is low"], "Diet first, then binders if phosphate persists."),
    F(37, "What is the dose of calcium acetate (PhosLo) on the deck?", "667 mg three times daily with meals", ["10 mg once daily at bedtime", "5 g once a week", "1 mg IV with dialysis"], "PhosLo is 667 mg tid with meals."),
    F(37, "What is the brand name of sucroferric oxyhydroxide?", "Velphoro", ["Fosrenol", "Renvela", "PhosLo"], "Velphoro is the iron-based non-calcium binder."),
    F(37, "Which of these phosphate binders is calcium-free?", "Renagel", ["PhosLo", "Eliphos", "Phoslyra"], "Renagel (sevelamer) contains no calcium."),
    /* lo20: vitamin D, cinacalcet, surgery, tertiary, hungry bones */
    F(38, "A patient on hemodialysis has low vitamin D. Why not use Rayaldee?", "It is not for ESRD (stage 5)", ["It is only for children", "It is a phosphate binder", "It raises potassium"], "Rayaldee is for CKD III-IV only."),
    F(39, "Which vitamin D analog has the least effect on gut and bone?", "Paricalcitol (Zemplar)", ["Calcitriol (Rocaltrol)", "Doxercalciferol (Hectorol)", "Calcifediol (Rayaldee)"], "Zemplar targets the parathyroid selectively."),
    F(39, "What is the brand name of doxercalciferol?", "Hectorol", ["Zemplar", "Rocaltrol", "Sensipar"], "Doxercalciferol is Hectorol."),
    F(40, "What drug class is Sensipar?", "Calcimimetic", ["Vitamin D analog", "Phosphate binder", "Bisphosphonate"], "Cinacalcet mimics calcium at the parathyroid receptor."),
    F(41, "When is parathyroid surgery considered for secondary HPT?", "After aggressive medical management fails", ["Before any drug is tried", "At CKD stage 1", "Only for hypocalcemia"], "Surgery follows failed medical treatment."),
    F(42, "In tertiary HPT, what is still high after calcium supplements are stopped?", "PTH", ["Phosphate", "Creatinine", "Potassium"], "The glands keep making PTH despite normal calcium."),
    F(43, "Why is tertiary hyperparathyroidism dangerous?", "Diffuse calcification of body tissues", ["Severe hypoglycemia", "Bone marrow failure", "Hyperkalemia"], "High calcium can calcify tissues widely."),
    F(44, "What falls rapidly right after parathyroidectomy in hungry bones?", "Bone resorption", ["Bone formation", "Serum phosphate absorption", "Kidney function"], "Resorption drops with PTH while formation continues."),
    F(45, "Why does the hungry bones period end after several days?", "PTH rises and restores calcium absorption", ["Bones stop needing calcium forever", "Dialysis removes the excess", "The patient stops eating"], "Rising PTH stimulates gut and kidney calcium absorption."),
    /* lo3: hyperkalemia */
    F(46, "Which patients have significant hyperkalemia even below 5.5?", "Symptomatic patients", ["Every dialysis patient", "Nobody", "Patients with low sodium"], "The deck counts symptoms as significant regardless of level."),
    F(47, "A patient starts Kayexalate. What side effect should they expect within 1-2 hours?", "A bowel movement", ["Hypoglycemia", "Seizure", "Rash"], "Kayexalate works in the colon and causes a BM."),
    F(47, "In which part of the gut does Kayexalate mainly work?", "The large intestine", ["The stomach", "The esophagus", "The duodenum only"], "The deck says it works mainly in the large intestine."),
    F(48, "What should follow IV calcium and insulin with D50 for K over 6?", "A potassium binder or hemodialysis", ["Nothing else", "IV potassium", "A second dose of D50 only"], "Shifted potassium must then be removed."),
    /* lo1c: prognosis */
    F(49, "Which group has a 1.5× higher rate of ESRD than whites?", "Hispanics", ["Asian Americans", "Whites", "No group"], "Native Americans and Hispanics are 1.5× more likely."),
    F(50, "Which comorbid conditions drive the high hospitalization rate in late CKD?", "HTN, CAD and PVD", ["Asthma and allergies", "Migraine and anxiety", "Acne and eczema"], "The deck names HTN, CAD and PVD."),
    /* cases */
    F(52, "Which antibiotic class from the review question is most nephrotoxic?", "Aminoglycosides", ["Penicillins", "Cephalosporins", "Macrolides"], "Aminoglycosides cause tubular toxicity."),
    F(54, "Which HD access from the review question has the highest infection risk?", "Tunneled HD catheter", ["AV fistula", "Synthetic graft", "PD catheter"], "Catheters carry the most infection risk."),
    F(56, "Which two drugs Doug received are NSAIDs?", "Ketorolac (Toradol) and indomethacin", ["Vicodin and indomethacin", "Toradol and Vicodin", "Vicodin and colchicine"], "Vicodin is an opioid with acetaminophen, not an NSAID."),
    F(57, "Doug's creatinine rose from 0.9 to 1.8 in a day. Does this meet AKI criteria?", "Yes, a rise of 0.3 or more in 48 hours is AKI", ["No, it must reach 4.0", "No, it must last 3 months", "Only if urine output is zero"], "A creatinine rise of 0.3 in 48 hours meets KDIGO AKI criteria."),
    F(59, "Why is Martin's age important in his AKI risk?", "Older kidneys tolerate hypotension poorly", ["Older patients make more urine", "Age protects the kidney", "Age doesn't matter"], "Older kidneys have less reserve (standard teaching)."),
    F(60, "Martin's BP falls from 103/60 lying to 88/40 sitting. What is this called?", "Orthostatic hypotension", ["Hypertensive urgency", "White coat hypertension", "Pulsus paradoxus"], "A BP drop on standing or sitting up is orthostatic hypotension."),
    F(61, "Martin's labs show BUN 48 and creatinine 1.6. What does the ratio suggest?", "Pre-renal AKI", ["Post-renal AKI", "Intrinsic ATN only", "Normal labs"], "A BUN:Cr ratio over 20 suggests pre-renal AKI (standard teaching)."),
    F(63, "Why is Harlan's low BP of concern in a febrile patient with cough?", "It suggests septic shock and low kidney perfusion", ["It is normal for his age", "It means he is well hydrated", "It rules out infection"], "Hypotension with infection threatens organ perfusion."),
    F(64, "Harlan has dry mucosa but also JVD and rales. What does that mix suggest?", "Sepsis with possible heart failure", ["Simple dehydration only", "Pure volume overload with no infection", "Normal exam"], "Dry mouth from fever but overload signs from HF."),
    F(65, "Which test shows whether Harlan's kidney injury is pre-renal?", "Urine sodium or FENa", ["Lipase", "TSH", "D-dimer"], "Low urine sodium or FENa under 1% points to pre-renal (standard teaching).")
  ]);
})();
