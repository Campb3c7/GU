/* AKI Part I (renal physiology) Final test: one whole-deck test, new questions (not repeats of the slide questions),
   each tied to the slide it tests, every LO covered. F(slide, prompt, answer, [3 wrong], why).
   Ids "aki-part-1|final|<i>": only append. */
(function () {
  "use strict";
  var F = SlideStudy.F;
  SlideStudy.final("aki-part-1", [
    /* lo1: glomerulus and filtration */
    F(2, "Which pair of labs climbs together as kidney function falls, along with BUN and creatinine?", "Phosphorus and potassium", ["Sodium and calcium", "Bicarbonate and chloride", "Albumin and glucose"], "The kidney normally removes excess phosphorus and potassium, so both build up."),
    F(3, "Which two steps of urine formation require energy?", "Tubular reabsorption and tubular secretion", ["Glomerular filtration and reabsorption", "Filtration and secretion", "Only filtration"], "Filtration is passive, while reabsorption and secretion are active."),
    F(4, "Why is glomerular pressure higher than in other capillary beds?", "Arterioles sit on both sides and the outflow vessel is narrower", ["The glomerulus has no endothelium", "The renal vein squeezes it", "Blood enters from the peritubular capillaries"], "Two high-resistance arterioles with a smaller efferent keep pressure high."),
    F(6, "A patient has heavy albumin in the urine. Which barrier has failed?", "The glomerular basement membrane", ["The collecting duct", "The ureteral wall", "The loop of Henle"], "Normally proteins are too large to cross the basement membrane."),
    F(7, "Angiotensin II mainly constricts the efferent arteriole. What does this do to GFR in a dehydrated patient?", "Helps hold GFR up", ["Drops GFR to zero", "Has no effect", "Converts filtration to secretion"], "Efferent constriction raises glomerular pressure and supports filtration (standard teaching)."),
    F(7, "A patient's afferent arteriole is strongly constricted by norepinephrine in shock. What happens to GFR?", "It falls", ["It rises", "It is unchanged", "It doubles"], "Less inflow lowers glomerular pressure and filtration (standard teaching)."),
    F(8, "Which vessels are built for reabsorption instead of filtration?", "Peritubular capillaries", ["Glomerular capillaries", "Afferent arterioles", "Renal arteries"], "Their low pressure favors fluid moving back into the blood."),
    F(10, "Glucose crosses the luminal membrane of the proximal tubule by riding with which ion?", "Sodium", ["Potassium", "Calcium", "Hydrogen"], "Glucose uses sodium cotransport powered by the Na/K-ATPase (speaker notes)."),
    /* lo2 */
    F(11, "Every filtered substance has its own clearance because clearance depends on:", "Filtration plus how much the tubule reabsorbs or secretes it", ["Only the patient's weight", "Only the urine color", "The liver's metabolism"], "Clearance reflects both glomerular filtration and tubular handling."),
    F(12, "If a patient had fewer tubular carrier proteins for a substance, what would happen to its transport maximum?", "It would fall", ["It would rise", "It would stay the same", "It would become infinite"], "Tm depends on the number of available carriers."),
    F(13, "A pregnant patient has glucose on her UA with a serum glucose of 120. Which term describes the plasma level where glucose spills?", "Renal threshold", ["Transport maximum", "Renal clearance", "Free water clearance"], "The renal threshold is the plasma level where a substance appears in urine."),
    F(13, "About what is the transport maximum for glucose?", "320 mg/min", ["32 mg/min", "160 mg/min", "3,200 mg/min"], "The slide gives about 320 mg/min."),
    /* lo3 */
    F(14, "Which segment reabsorbs nearly all the filtered amino acids?", "Proximal tubule", ["Thick ascending limb", "Distal convoluted tubule", "Collecting duct"], "Almost complete glucose and amino acid reabsorption happens proximally."),
    F(15, "Besides solutes and water, what does the proximal tubule secrete?", "Organic cations and anions", ["Aquaporins", "Aldosterone", "Albumin"], "The proximal tubule secretes organic acids and bases."),
    F(17, "Which loop segment is impermeable to water but still reabsorbs solutes?", "Thin ascending segment", ["Thin descending segment", "Proximal tubule", "Collecting duct with ADH"], "Solutes leave the thin ascending limb while water cannot."),
    F(18, "What does the loop of Henle reabsorb in greater amount, salt or water?", "More sodium and chloride than water", ["More water than salt", "Equal salt and water", "Neither"], "The loop as a whole takes back more salt than water."),
    F(18, "Torsemide is sold as which brand?", "Demadex", ["Lasix", "Bumex", "Microzide"], "Torsemide is Demadex."),
    F(20, "A question stem lists: reabsorption of Na+, Cl−, K+, Ca++, HCO3− and Mg++, and secretion of H+. A drug acting here is:", "Furosemide", ["Hydrochlorothiazide", "Spironolactone", "Acetazolamide"], "That box is the thick ascending limb, where loop diuretics act."),
    F(21, "A stem lists reabsorption of Na+, Cl−, Ca++ and Mg++ only. Which diuretic class acts at this site?", "Thiazide diuretics", ["Loop diuretics", "Aldosterone antagonists", "Osmotic diuretics"], "The early distal tubule box is where thiazides act."),
    F(22, "A stem describes principal cells secreting K+ and intercalated cells secreting H+. Which drug acts at this segment?", "Spironolactone", ["Furosemide", "Hydrochlorothiazide", "Bumetanide"], "That is the late distal tubule and collecting duct, where aldosterone antagonists act."),
    F(22, "Which cells in the collecting duct secrete H+?", "Intercalated cells", ["Principal cells", "Podocytes", "Macula densa cells"], "Intercalated cells reabsorb bicarbonate and secrete H+."),
    F(25, "Which vasopressin receptor constricts blood vessels?", "V1", ["V2", "Beta-1", "AT2"], "V1 acts on vessels, while V2 acts on the kidney."),
    F(26, "Which effect of ADH explains low serum sodium in a patient with high ADH?", "Free water is reabsorbed, diluting the blood", ["Sodium is secreted into urine", "Potassium is retained", "Glucose is lost"], "Extra water reabsorption lowers serum osmolality."),
    F(27, "Which hormone controls distal potassium secretion?", "Aldosterone", ["ADH", "PTH", "Erythropoietin"], "Potassium is secreted under aldosterone's influence."),
    /* lo4 */
    F(28, "Of the kidney's blood flow, about how much is used to perfuse the kidney tissue itself?", "About 5% of cardiac output", ["About 15% of cardiac output", "About 50% of cardiac output", "All of it"], "About 15% goes to be cleaned and 5% perfuses the kidney."),
    F(29, "A patient's MAP rises from 90 to 140 mmHg. What happens to renal blood flow?", "It stays about the same", ["It doubles", "It stops", "It falls by half"], "Autoregulation holds flow steady from about 60 to 160 mmHg."),
    F(32, "Which nerve system acts on the afferent arteriole and granular cells in the JG diagram?", "Sympathetic nerves", ["Parasympathetic vagal fibers", "Somatic motor nerves", "Phrenic nerve"], "Sympathetic nerve endings sit on the afferent arteriole."),
    F(33, "Which hormone in the RAAS is made by the adrenal gland?", "Aldosterone", ["Renin", "Angiotensin I", "ACE"], "The adrenal gland releases aldosterone in response to angiotensin II."),
    F(34, "Under normal conditions, how important are prostaglandins for renal blood flow?", "Not very important", ["Essential at all times", "The main regulator of GFR", "They stop all filtration"], "They matter mainly when vasoconstrictors are active."),
    F(35, "A patient with a glucose of 450 has a calculated GFR of 155. What explains it?", "Osmotic diuresis lowers distal sodium delivery and raises GFR", ["The lab is always wrong in diabetes", "Glucose is secreted into the tubule", "The patient has acute tubular necrosis"], "This hyperfiltration can give supra-physiologic GFR values."),
    /* lo5 */
    F(36, "Why does the kidney need urine buffers to excrete acid?", "H+ must combine with a buffer to be carried out in the urine", ["Buffers make the urine sweeter", "Buffers raise GFR", "Buffers bind potassium"], "The ability to excrete H+ depends on bicarbonate, phosphate and ammonia buffers."),
    F(37, "Why does renal compensation for acid-base problems take days?", "The kidney is slow to change its daily bicarbonate production", ["The kidney cannot make bicarbonate", "The lungs block it", "Bicarbonate is only made in the liver"], "The kidney makes a pre-set amount and adjusts slowly."),
    F(38, "Which compound carries nitrogen waste in the blood to the kidney?", "Urea", ["Creatinine", "Uric acid", "Bilirubin"], "The liver turns ammonia into urea, measured as BUN."),
    F(39, "Prolonged acidosis worsens which complication of kidney failure?", "Encephalopathy", ["Hypocalcemia", "Polycythemia", "Hypoglycemia"], "Acidosis speeds ammonia production, worsening encephalopathy."),
    F(40, "Excess uric acid in the urine can cause:", "Kidney stones", ["Hypokalemia", "Anemia", "Hyperglycemia"], "High urinary uric acid can form stones."),
    F(41, "A drug is 99% bound to albumin. How is it mainly removed by the kidney?", "Tubular secretion", ["Glomerular filtration", "Passive reabsorption", "It cannot be removed"], "Protein-bound drug is not filtered, so it must be secreted."),
    /* lo7 */
    F(42, "Through which system does the kidney control blood pressure as an endocrine organ?", "Renin-angiotensin-aldosterone system", ["Hypothalamic-pituitary-adrenal axis", "Thyroid axis", "Insulin-glucagon system"], "Renin release starts the RAAS."),
    F(43, "Where is the vast majority of erythropoietin produced?", "Kidney", ["Liver", "Bone marrow", "Spleen"], "The kidney makes most of the body's EPO."),
    F(44, "A CKD patient has a normocytic anemia and low reticulocytes. What is the main cause?", "Too little erythropoietin from the kidneys", ["Iron overload", "Hemolysis from uremia only", "Vitamin B12 deficiency always"], "Anemia of CKD comes from low EPO."),
    F(45, "Which effect of active vitamin D on the kidney is described as weak?", "Stimulating renal calcium absorption", ["Making erythropoietin", "Releasing renin", "Secreting potassium"], "Active vitamin D has only a weak effect on renal calcium uptake."),
    F(46, "Which hydroxylation happens in the liver?", "Vitamin D to 25-hydroxycholecalciferol", ["25-hydroxy to 1,25-dihydroxycholecalciferol", "Cholesterol to vitamin D", "Calcitriol to calcidiol"], "The liver does the first hydroxylation, the kidney the second."),
    /* lo6 */
    F(47, "Why was the race term removed from eGFR equations?", "It overestimated GFR in Black patients and delayed CKD diagnosis", ["It underestimated GFR in everyone", "It required genetic testing", "It only worked in children"], "Removing race makes CKD severity more accurate for Black patients."),
    F(48, "A vegetarian's creatinine is 0.6. What best explains the low value?", "Less dietary meat intake", ["Kidney hyperfunction", "High muscle mass", "Dehydration"], "Creatinine comes partly from dietary meat."),
    F(49, "Normal creatinine clearance in females is about:", "88-128 mL/min", ["20-40 mL/min", "97-137 mL/min", "150-180 mL/min"], "The slide gives 88-128 mL/min for females."),
    F(50, "Which patient will have the lowest creatinine clearance for the same serum creatinine?", "An 85-year-old woman weighing 45 kg", ["A 25-year-old male athlete", "A pregnant 30-year-old", "A 40-year-old man weighing 90 kg"], "Older age, female sex and low weight all lower Cockcroft-Gault CrCl."),
    F(51, "A patient's measured CrCl is 70 mL/min. What is their true GFR most likely to be?", "At or below 70 mL/min", ["Well above 70 mL/min", "Exactly 140 mL/min", "Unrelated to CrCl"], "CrCl overestimates GFR because creatinine is also secreted."),
    F(52, "Which factors change a normal person's GFR?", "Age, sex and body size", ["Eye color and height only", "Blood type", "Hair color"], "Normal GFR varies with age, sex and size."),
    F(54, "After losing one kidney, a donor's creatinine barely rises. Why?", "The remaining nephrons hyperfilter", ["The other kidney stops working", "Creatinine is no longer made", "The liver clears creatinine"], "Compensatory hyperfiltration keeps GFR fairly high."),
    F(55, "A patient became anuric 6 hours ago and the creatinine is still near baseline. What should you conclude?", "Creatinine has not had time to rise, so GFR is likely much lower than it looks", ["The kidneys are fine", "Anuria raises GFR", "Creatinine is falling because of dialysis"], "Out of steady state, creatinine lags behind the real GFR."),
    F(56, "For which kind of decision did Sally's CrCl matter more than her eGFR?", "Choosing whether a drug is safe and how to dose it", ["Staging her CKD", "Deciding if she has AKI", "Choosing a dialysis type"], "Some drugs, like Macrobid, are labeled by CrCl."),
    F(57, "Jordan's CrCl falls in a different Levaquin dose band depending on the sex used. What dose band does a CrCl of 38 fall into?", "750 mg every 48 hours", ["500 mg every 48 hours", "500 mg every 24 hours", "Levaquin is contraindicated"], "CrCl 35-50 gets 750 mg every 48 hours.")
  ]);
})();
