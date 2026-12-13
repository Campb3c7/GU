/* Exam review · AKI (Gulczinski, Parts I-II) · LOs 1-7 (renal physiology). */
(function () {
  "use strict";
  var Q = Review.Q, K = "aki";

  Review.lo(K, 1, [
    Q("Which three processes form urine?", "Filtration, tubular reabsorption, tubular secretion", ["Filtration, concentration, excretion", "Absorption, digestion, secretion", "Diffusion, osmosis, convection"], "Filtration is passive; reabsorption and secretion are active."),
    Q("Which step of urine formation is passive?", "Glomerular filtration", ["Tubular secretion", "Active reabsorption", "Hormonal concentration"], "Driven by pressure."),
    Q("What makes the glomerulus a high-pressure capillary bed?", "It sits between two arterioles, and the efferent is narrower", ["It sits between two veins", "It has a wide efferent arteriole", "It is fed directly by the aorta"], "The narrow exit keeps pressure up."),
    Q("How does glomerular filtrate differ from plasma?", "It has almost no protein", ["It has no sodium", "It has no glucose", "It has extra red cells"], "Proteins are too big for the basement membrane."),
    Q("Normal GFR?", "About 125 mL/min", ["About 25 mL/min", "About 500 mL/min", "About 60 mL/min"], "About 120-130 mL/min/1.73 m²."),
    Q("Which equation estimates GFR in this lecture?", "The race-free 2021 CKD-EPI equation", ["The race-based MDRD equation", "The Winters formula", "The Henderson-Hasselbalch equation"], "Race-free since 2021."),
    Q("Constricting the EFFERENT arteriole does what?", "Raises glomerular pressure and GFR", ["Lowers glomerular pressure and GFR", "Has no effect on GFR", "Raises GFR but lowers pressure"], "Blocking the exit raises pressure upstream."),
    Q("Constricting the AFFERENT arteriole does what?", "Lowers glomerular pressure and GFR", ["Raises glomerular pressure and GFR", "Has no effect", "Raises pressure but lowers GFR"], "Less blood in."),
    Q("Why do ACE inhibitors lower GFR in a dehydrated patient?", "They dilate the efferent arteriole, dropping glomerular pressure", ["They constrict the afferent arteriole", "They block prostaglandins", "They damage the tubules directly"], "Angiotensin II normally keeps the efferent constricted."),
    Q("Why do NSAIDs lower GFR in a dehydrated patient?", "They remove prostaglandin dilation of the afferent arteriole", ["They dilate the efferent arteriole", "They raise blood pressure", "They increase filtration"], "Less inflow."),
    Q("Where do the peritubular capillaries come from?", "The efferent arteriole", ["The afferent arteriole", "The renal vein", "The glomerulus directly"], "Low pressure, built for reabsorption."),
    Q("Why are peritubular capillaries low pressure?", "To favor reabsorption back into the blood", ["To favor filtration", "To store urine", "To make renin"], "Opposite of the glomerulus."),
    Q("Which substances are reabsorbed passively?", "Water and urea", ["Glucose and amino acids", "Sodium and potassium", "Calcium and phosphate"], "Others are active."),
    Q("Which substances are secreted into the tubule?", "H+, K+ and urate", ["Glucose and amino acids", "Albumin and globulins", "Red blood cells"], "Plus drugs and organic acids."),
    Q("Of 125 mL/min filtered, about how much becomes urine?", "About 1 mL/min", ["About 50 mL/min", "About 100 mL/min", "About 125 mL/min"], "The rest is reabsorbed.")
  ]);

  Review.lo(K, 2, [
    Q("What is renal clearance?", "Volume of plasma completely cleared of a substance per minute", ["Amount of urine made per day", "The plasma level where a substance spills into urine", "The most a tubule can reabsorb per minute"], "Depends on filtration, reabsorption and secretion."),
    Q("What is the transport maximum?", "The most a tubule can reabsorb per unit time", ["The plasma level at which a substance appears in urine", "Volume of plasma cleared per minute", "The highest GFR possible"], "Set by the number of carriers."),
    Q("What limits the transport maximum?", "Number of carrier proteins", ["Blood pressure", "Urine volume", "ADH level"], "Saturable carriers."),
    Q("What is the renal threshold?", "The plasma level at which a substance appears in the urine", ["The most a tubule can reabsorb", "The volume of plasma cleared", "The minimum GFR for life"], "Exceed it and it spills."),
    Q("At what glucose does glucose spill into the urine?", "About 160-180 mg/dL", ["About 70-100 mg/dL", "About 250-300 mg/dL", "About 400-500 mg/dL"], "Seen in uncontrolled diabetes."),
    Q("A diabetic has glucosuria. Which concept explains it?", "Glucose exceeded the renal threshold", ["Renal clearance of glucose is zero", "Transport maximum increased", "GFR fell"], "Carriers are saturated.")
  ]);

  Review.lo(K, 3, [
    Q("Stem: about 65% of filtrate reabsorbed, nearly all glucose and amino acids, Na and water in equal proportion, secretes drugs. Where?", "Proximal convoluted tubule", ["Thick ascending limb", "Distal convoluted tubule", "Cortical collecting duct"], "The workhorse segment."),
    Q("Which drugs does the proximal tubule secrete?", "Penicillin, aspirin, morphine", ["Insulin and heparin", "Albumin-bound drugs only", "Lithium and digoxin only"], "Organic acids and bases."),
    Q("Stem: water leaves, filtrate becomes most concentrated at the bend. Where?", "Thin descending limb", ["Thick ascending limb", "Proximal tubule", "Collecting duct"], "Permeable to water."),
    Q("Stem: impermeable to water, solutes reabsorbed, filtrate diluted. Where?", "Ascending limb (the diluting segment)", ["Thin descending limb of the loop", "Proximal convoluted tubule", "Glomerulus and Bowman capsule"], "Salt leaves, water stays."),
    Q("Stem: Na-K-2Cl reabsorption with passive Ca and Mg. Where?", "Thick ascending limb", ["Distal convoluted tubule", "Proximal tubule", "Collecting duct"], "Loop diuretic site."),
    Q("Stem: about 5% of NaCl reabsorbed, PTH-regulated calcium reabsorption. Where?", "Distal convoluted tubule", ["Thick ascending limb", "Proximal tubule", "Thin descending limb"], "Thiazide site."),
    Q("Stem: aldosterone drives Na in and K out; main site of K regulation; ADH inserts aquaporin-2. Where?", "Late distal tubule and cortical collecting duct", ["Proximal convoluted tubule", "Thin descending limb of the loop", "Thick ascending limb of the loop"], "Hormonal fine-tuning."),
    Q("Where do loop diuretics act?", "Na-K-2Cl in the thick ascending limb", ["NaCl in the distal tubule", "ENaC in the collecting duct", "Carbonic anhydrase in the proximal tubule"], "Furosemide, torsemide, bumetanide."),
    Q("Brand names: furosemide, torsemide, bumetanide?", "Lasix, Demadex, Bumex", ["Lasix, Bumex, Demadex", "Demadex, Lasix, Bumex", "Bumex, Demadex, Lasix"], "All loops."),
    Q("Where do thiazides act?", "NaCl reabsorption in the distal convoluted tubule", ["Na-K-2Cl in the thick ascending limb", "Aldosterone receptor in the collecting duct", "Glucose transport in the proximal tubule"], "Hence hyponatremia risk."),
    Q("Where do aldosterone antagonists act?", "Late distal tubule and cortical collecting duct", ["Proximal convoluted tubule", "Thin descending limb of the loop", "Thick ascending limb of the loop"], "Spironolactone, eplerenone."),
    Q("Why do loop diuretics waste calcium and magnesium?", "Ca and Mg are passively reabsorbed in the thick ascending limb", ["They bind Ca and Mg in plasma", "They raise PTH", "They block aldosterone"], "Blocking the gradient blocks their passive uptake."),
    Q("Why don't thiazides waste calcium the same way?", "The DCT reabsorbs calcium under PTH control", ["They have no effect on the tubule", "They act in the proximal tubule", "They raise vitamin D"], "Thiazides actually lower urine calcium.")
  ]);

  Review.lo(K, 4, [
    Q("What share of cardiac output do the kidneys receive?", "20-25%", ["5%", "50%", "1-2%"], "Mostly for filtration."),
    Q("Why do the kidneys get so much blood?", "For filtration, not their own metabolism", ["Because they use more oxygen than the brain", "To store blood", "To make red cells"], "High flow drives GFR."),
    Q("What does autoregulation do?", "Keeps glomerular perfusion steady across a wide BP range", ["Raises GFR in direct proportion as BP rises", "Stops urine production whenever BP drops", "Makes renin constantly regardless of BP"], "Fails in shock."),
    Q("When does autoregulation fail?", "When BP falls very low, as in shock", ["When BP is normal", "During sleep", "After a meal"], "Then GFR falls."),
    Q("What does the JG apparatus sense?", "Arteriolar stretch, distal tubule pressure and urine sodium", ["Blood glucose, insulin and glucagon levels", "Serum potassium and magnesium only", "Oxygen saturation and carbon dioxide"], "Low GFR or low urine Na triggers renin."),
    Q("Low GFR or low distal Na triggers what?", "Renin release and RAAS activation", ["ADH suppression", "Erythropoietin only", "Calcitriol release"], "To restore pressure."),
    Q("Angiotensin II's effects?", "Vasoconstriction; aldosterone release retains Na and water", ["Vasodilation and natriuresis", "Bronchodilation", "Insulin release"], "Raises BP."),
    Q("Strong sympathetic stimulation does what to the kidney?", "Constricts the afferent arteriole, lowering RBF and GFR", ["Dilates the afferent arteriole", "Raises GFR", "Has no effect"], "Blood diverted elsewhere."),
    Q("What do renal prostaglandins do?", "Protect against sympathetic and angiotensin II vasoconstriction", ["Constrict the afferent arteriole", "Block renin release", "Increase sodium wasting only"], "Afferent dilation."),
    Q("Why can NSAIDs cause AKI?", "They remove protective prostaglandin dilation", ["They directly destroy glomeruli", "They block ADH", "They raise GFR too much"], "Especially in volume-dependent patients."),
    Q("Why is GFR supranormal in uncontrolled diabetes?", "Osmotic diuresis lowers distal Na, signaling the JG to raise GFR", ["Insulin dilates the afferent arteriole directly", "Glucose constricts and damages the efferent arteriole", "Hyperglycemia blocks renin release from the JG cells"], "Hyperfiltration.")
  ]);

  Review.lo(K, 5, [
    Q("What do brain osmoreceptors mainly sense?", "Serum osmolality, mostly sodium", ["Blood pressure", "Potassium", "Oxygen"], "Triggers ADH."),
    Q("When is ADH released?", "High osmolality or low effective circulating volume", ["Low osmolality or high blood volume", "High blood pressure or high sodium intake", "High potassium or low blood glucose"], "Volume can override osmolality."),
    Q("What does ADH do in the collecting duct?", "Inserts aquaporin-2 channels", ["Blocks Na-K-2Cl", "Secretes potassium", "Reabsorbs glucose"], "Water reabsorbed."),
    Q("With ADH present, urine is?", "Small volume, concentrated", ["Large volume, dilute", "Large volume, concentrated", "No change"], "Water retained."),
    Q("Without ADH, urine is?", "Large volume, dilute", ["Small volume, concentrated", "Normal", "Bloody"], "Diabetes insipidus picture."),
    Q("Aldosterone's renal effect on sodium?", "Nearly all distal Na reabsorbed", ["Most distal Na wasted in urine", "No effect on sodium at all", "Sodium secreted into the tubule"], "And K secreted."),
    Q("How is potassium handled by the kidney?", "Filtered, reabsorbed, and secreted under aldosterone", ["Only filtered, never reabsorbed or secreted", "Only secreted in the proximal tubule", "Never excreted; it is stored in muscle"], "Distal secretion controls the balance."),
    Q("Which organ is the only one that removes H+ from the body?", "Kidneys", ["Lungs", "Liver", "Skin"], "Lungs remove CO2, not H+."),
    Q("Main urine buffers?", "Bicarbonate, phosphate, ammonia", ["Albumin and globulins", "Chloride and sodium", "Glucose and urea"], "Let more acid be excreted."),
    Q("How fast do kidneys adjust bicarbonate?", "Slowly; they make a fixed daily amount", ["Within seconds", "Instantly with each breath", "Never"], "Hours to days."),
    Q("Protein breakdown produces ammonia, which the liver turns into?", "Urea (measured as BUN)", ["Creatinine", "Uric acid", "Bilirubin"], "Kidney excretes it."),
    Q("Why is ammonia dangerous when it builds up?", "Encephalopathy", ["Kidney stones", "Hypertension", "Anemia"], "Acidosis over 24-48 h raises ammonia."),
    Q("Uric acid comes from?", "Purine breakdown", ["Muscle creatine", "Protein amino groups", "Heme breakdown"], "High in malignancy and chemo."),
    Q("Where is uric acid filtered, reabsorbed and secreted?", "Proximal tubule", ["Collecting duct", "Loop of Henle", "Glomerulus only"], "Hyperuricemia leads to gout and stones."),
    Q("Which drug fraction is filtered?", "Only the unbound fraction", ["Only the protein-bound fraction", "All of it", "None"], "Bound drug is too big."),
    Q("How can elimination of a weak acid be sped up?", "Alkalinize the urine to trap it", ["Acidify the urine", "Restrict fluids", "Give more of it"], "Ion trapping (e.g., salicylates).")
  ]);

  Review.lo(K, 6, [
    Q("Where does creatinine come from?", "Muscle creatine (and meat)", ["Liver urea", "Purine breakdown", "Red cell breakdown"], "Released at a steady rate."),
    Q("How is creatinine handled by the kidney?", "Freely filtered and also secreted", ["Only reabsorbed", "Only secreted", "Not handled"], "Secretion makes CrCl overestimate GFR."),
    Q("Which raises serum creatinine without kidney damage?", "A large meat meal", ["A vegetarian diet", "Amputation", "Muscle wasting"], "Meat adds creatine."),
    Q("Which lowers serum creatinine, hiding poor kidney function?", "Frailty and low muscle mass", ["Bodybuilding", "High-meat diet", "Creatine supplements"], "Elderly frail women."),
    Q("How is creatinine clearance measured?", "24-hour urine collection or Cockcroft-Gault", ["Single serum creatinine alone", "Urine dipstick", "Renal ultrasound"], "Clearance needs urine data or a formula."),
    Q("In whom is CrCl higher than expected?", "Athletes and pregnancy", ["Amputees", "Frail elderly", "Vegetarians"], "More muscle or higher GFR."),
    Q("Why does CrCl overestimate GFR?", "Creatinine is also secreted by the tubules", ["Creatinine is reabsorbed", "It is a lab artifact", "Creatinine isn't filtered"], "An upper limit of GFR."),
    Q("Why was the 2021 CKD-EPI equation made race-free?", "Race-based equations overestimated GFR in Black patients, delaying CKD care", ["Race had no effect on prior equations", "Race-free equations are cheaper", "To match Cockcroft-Gault"], "Better recognition of CKD severity."),
    Q("Which measure is used for most renal dose adjustments now?", "eGFR", ["BUN alone", "Urine output", "Serum potassium"], "CrCl still used for some drugs."),
    Q("Below what CrCl is nitrofurantoin (Macrobid) avoided?", "60 mL/min", ["15 mL/min", "30 mL/min", "90 mL/min"], "A drug still dosed by CrCl."),
    Q("Normal GFR depends on?", "Age, sex and body size", ["Hair color", "Blood type", "Time of day only"], "About 120-130 mL/min/1.73 m²."),
    Q("With stable kidney function, a creatinine rise means?", "Lower GFR", ["Higher GFR", "No change in GFR", "Better kidney function"], "Inverse relationship."),
    Q("Why don't nephron loss and GFR fall in step?", "Remaining nephrons hyperfilter", ["Creatinine is reabsorbed", "Nephrons regenerate", "GFR is fixed"], "Early loss is masked."),
    Q("When does creatinine NOT reflect GFR?", "When not in steady state (AKI) or once on dialysis", ["In healthy adults", "After an overnight fast", "During sleep"], "It lags behind sudden changes."),
    Q("Frail 85-year-old woman with 'normal' creatinine 0.9. What's the trap?", "Low muscle mass hides a low GFR; check eGFR/CrCl before dosing", ["Her kidneys must be normal", "Creatinine overestimates her muscle", "She needs no dose changes"], "Normal-looking creatinine isn't normal function.")
  ]);

  Review.lo(K, 7, [
    Q("The kidney's three endocrine roles?", "RAAS, vitamin D activation, erythropoietin", ["Insulin, glucagon, cortisol", "ADH, oxytocin, prolactin", "Thyroid hormone, PTH, calcitonin"], "BP, calcium, RBCs."),
    Q("What triggers erythropoietin release?", "Tissue hypoxia", ["High blood pressure", "High potassium", "High glucose"], "Anemia, altitude, smoking, heart/lung disease."),
    Q("Where is most erythropoietin made?", "Kidney", ["Liver", "Bone marrow", "Spleen"], "Peritubular cells."),
    Q("Cause of anemia in CKD?", "Low erythropoietin", ["Iron overload", "B12 excess", "Hemolysis from dialysis only"], "Treat with recombinant EPO."),
    Q("Treatment for anemia of CKD?", "Recombinant erythropoietin", ["Oral vitamin D", "Loop diuretic", "Allopurinol"], "Plus iron as needed."),
    Q("Where is vitamin D 25-hydroxylated?", "Liver", ["Kidney", "Skin", "Gut"], "Then 1-hydroxylated in the kidney."),
    Q("Where is vitamin D 1-hydroxylated to calcitriol?", "Kidney", ["Liver", "Skin", "Bone"], "Active form."),
    Q("What does active vitamin D do?", "Raises GI calcium absorption and regulates bone", ["Lowers calcium absorption", "Makes red cells", "Raises blood pressure"], "ESRD patients need calcitriol."),
    Q("Why do ESRD patients need calcitriol?", "Failed kidneys can't 1-hydroxylate vitamin D", ["Their liver can't 25-hydroxylate", "Their skin makes no vitamin D", "Calcitriol replaces EPO"], "Prevents hypocalcemia and bone disease.")
  ]);
})();
