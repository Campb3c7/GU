/* Flashcards: Acute Kidney Injury (Gulczinski, AKI & CKD Parts I-II). One set per LO, in syllabus order.
   Facts from the decks; anything else is marked "(standard teaching)". Only append cards. */
(function () {
  "use strict";
  var F = Flashcards.F, CE = Flashcards.CE, VS = Flashcards.VS, S = Flashcards.set;
  Flashcards.lecture({
    id: "aki", lecture: "aki", title: "Acute Kidney Injury (AKI)", short: "AKI", by: "Gulczinski",
    sets: [
      S("s1", "The glomerulus and the two arterioles", "LO 1: Physiology of the glomerulus and ultrafiltration; effect of afferent vs efferent constriction on glomerular pressure and GFR.", [
        F("step", "Urine is made in three steps. Which one is passive?", "Filtration at the glomerulus", "Pressure pushes fluid out; reabsorption and secretion in the tubules are the active, energy-using steps.", ["Tubular reabsorption", "Tubular secretion", "Water reabsorption in the collecting duct"]),
        F("why", "Why is the glomerulus a HIGH-pressure capillary bed?", "It sits between two arterioles, and the efferent is narrower than the afferent", "Wide pipe in, narrow pipe out: pressure builds up in the middle, like a thumb over a hose."),
        F("why", "Why does normal filtrate contain almost no protein?", "Proteins are too big to cross the glomerular basement membrane", "Filtrate = plasma minus the big stuff. Protein in the urine means the filter is damaged."),
        F("number", "Normal GFR (filtrate made per minute)?", "About 125 mL/min", "125 in, about 1 out: 124 mL/min is reabsorbed and about 1 mL/min becomes urine (about 60 mL/h).", ["About 12 mL/min", "About 60 mL/min", "About 500 mL/min"]),
        CE("arteriole", "The EFFERENT arteriole constricts. What happens to glomerular pressure and GFR?", "Both rise", "Squeeze the exit pipe and pressure backs up in the glomerulus, so more is filtered.", ["Both fall", "Pressure rises, GFR falls", "Neither changes"]),
        CE("arteriole", "The AFFERENT arteriole constricts. What happens to glomerular pressure and GFR?", "Both fall", "Squeeze the entry pipe and less blood reaches the filter, so pressure and GFR drop.", ["Both rise", "Pressure falls, GFR rises", "Neither changes"]),
        CE("arteriole", "The efferent arteriole DILATES (as with an ACE inhibitor). What happens to glomerular pressure and GFR?", "Both fall", "Opening the exit lets pressure out of the glomerulus; that's why ACEi/ARBs can raise creatinine (standard teaching).", ["Both rise", "Pressure rises, GFR falls", "Neither changes"]),
        F("vessel", "Which vessels come off the efferent arteriole and are low pressure, built for reabsorption?", "Peritubular capillaries", "High pressure to filter (glomerulus), low pressure to take things back (peritubular).", ["Glomerular capillaries", "Afferent arterioles", "Arcuate veins"]),
        VS("reab", "Glucose and amino acids: reabsorbed or secreted?", "Reabsorbed (actively)", "Valuable fuel gets pulled back; losing glucose in urine means the carriers are overwhelmed.", ["Secreted into the tubule", "Filtered and fully excreted", "Not filtered at all"]),
        VS("reab", "H+, K+ and urate: which way does the tubule move them?", "Secreted into the tubule", "Waste and excess acid get pushed OUT into the urine; K is the one that goes both ways.", ["Reabsorbed (actively)", "Not filtered at all", "Reabsorbed passively"]),
        VS("reab", "Water and urea: how are they reabsorbed?", "Passively", "They follow the gradients the sodium pumps create; no carrier of their own is spent.", ["By Na-K-2Cl carriers", "Actively, with their own pumps", "They are secreted"])
      ]),
      S("s2", "Clearance, transport maximum, renal threshold", "LO 2: Define transport maximum, renal threshold and renal clearance.", [
        F("term", "Volume of plasma completely cleared of a substance each minute?", "Renal clearance", "Think 'how many mL of plasma got scrubbed clean per minute'; every substance has its own."),
        F("term", "The MOST a tubule can reabsorb of a substance per unit time?", "Transport maximum", "It is set by the number of carrier proteins: once every carrier is busy, the rest spills."),
        F("term", "The plasma level at which a substance starts showing up in the urine?", "Renal threshold", "Threshold = the spill line. Above it, the carriers are past their transport maximum."),
        F("term", "Three things that set a substance's renal clearance?", "Filtration, tubular reabsorption and tubular secretion", "Clearance goes up with filtering and secreting, down with reabsorbing."),
        CE("effect", "Blood glucose climbs above about 160-180 mg/dL in uncontrolled diabetes. What happens?", "Glucose spills into the urine", "The glucose carriers hit their transport maximum, so glucose passes its renal threshold."),
        VS("term", "Glucose appears in urine at about 180 mg/dL. Transport maximum or renal threshold?", "Renal threshold (the level where it appears in urine)", "Threshold is a PLASMA LEVEL; transport maximum is a RATE of carrier work."),
        F("why", "What clinical use of renal clearance did the lecture name?", "Creatinine clearance to adjust drug doses", "Clearance tells you how fast the kidney removes a drug, so you dose to it.")
      ]),
      S("s3", "Where in the nephron? (whole boxes + diuretics)", "LO 3: Recall the nephron location when a whole colored box is given; site of loop diuretics, thiazides and aldosterone antagonists.", [
        F("segment", "About 65% of all reabsorption and secretion; almost all glucose, amino acids, lactate and water-soluble vitamins; Na, K, Cl and HCO3 65-80% reabsorbed; water follows; secretes organic acids/bases and drugs like penicillin, aspirin and morphine. Where?", "Proximal tubule", "Proximal = the bulk workhorse: most of everything, and the drug-secreting segment."),
        F("segment", "Highly permeable to water, moderately to urea and sodium; water leaves into the interstitium so the filtrate is most concentrated at the bend. Where?", "Thin descending limb of the loop of Henle", "Descending = 'water out'; the fluid is saltiest at the hairpin."),
        F("segment", "Impermeable to water; solutes are reabsorbed but water stays, so the filtrate gets more and more dilute. Where?", "Ascending limb of the loop of Henle (the diluting segment)", "Ascending = 'salt out, water stays' so the fluid gets dilute."),
        F("segment", "Heavy active reabsorption of Na, K and Cl (Na-K-2Cl) with passive but significant Ca and Mg reabsorption. Where?", "Thick ascending limb of the loop of Henle", "The Na-K-2Cl pump lives here, and it is where loop diuretics hit."),
        F("segment", "About 5% of filtered NaCl reabsorbed; calcium actively reabsorbed under parathyroid hormone. Where?", "Distal convoluted tubule", "DCT = 'a little salt plus PTH's calcium'; thiazides block its NaCl."),
        F("segment", "Aldosterone acts here to reabsorb Na and secrete K; the main site where the kidney regulates potassium excretion. Where?", "Late distal tubule and cortical collecting duct", "Aldosterone's home: Na in, K out, at the end of the line."),
        F("segment", "ADH inserts aquaporin-2 channels here so water can be reabsorbed. Where?", "Collecting duct", "No ADH: the duct is waterproof and you make lots of dilute urine."),
        F("segment", "Loop diuretics (furosemide/Lasix, torsemide/Demadex, bumetanide/Bumex) act where?", "Thick ascending limb (block Na-K-2Cl)", "LOOP diuretics act in the LOOP; that's why they are so strong."),
        F("segment", "Thiazide diuretics act where?", "Distal convoluted tubule (block NaCl reabsorption)", "Thiazide = DCT. Only about 5% of NaCl is taken back there, so they are weaker than loops."),
        F("segment", "Aldosterone antagonists (spironolactone) act where?", "Late distal tubule and cortical collecting duct", "They block aldosterone where it works, so K is kept (potassium-sparing)."),
        VS("segment", "The proximal tubule reabsorbs Na and water in equal proportion. What does the loop of Henle as a whole reabsorb more of?", "More NaCl than water", "That extra salt pulled out is how the loop builds a concentrated interstitium and dilute filtrate.")
      ]),
      S("s4", "Renal blood flow: sympathetics, prostaglandins, JG apparatus", "LO 4: Effect of sympathetic stimulation, prostaglandins and the juxtaglomerular apparatus on renal blood flow.", [
        F("number", "What share of cardiac output goes to the kidneys?", "20-25%", "Mostly to be filtered (cleaned), not to feed the kidney itself.", ["5%", "10%", "40-50%"]),
        F("term", "The kidney keeping glomerular perfusion constant across a wide BP range?", "Autoregulation", "It protects GFR from high BP, but fails when BP falls in shock."),
        CE("effect", "BP falls sharply in shock. What happens to GFR?", "GFR drops rapidly", "Autoregulation can't keep up at low pressures, so filtration falls with perfusion."),
        F("list", "Three things the juxtaglomerular complex senses?", "Arteriole stretch, distal tubule pressure and urine sodium", "It watches pressure in the pipe, pressure in the tubule and how salty the urine is."),
        CE("effect", "The JG complex senses low GFR or low urine sodium. What does it release?", "Renin (starts RAAS)", "Low flow or low salt = 'we're dry', so renin kicks off angiotensin II and aldosterone."),
        CE("effect", "What do angiotensin II and aldosterone each do to raise BP?", "Angiotensin II vasoconstricts; aldosterone retains Na and water", "Squeeze the pipes and fill the tank."),
        CE("effect", "Strong sympathetic stimulation. Effect on the afferent arteriole, RBF and GFR?", "Afferent constricts, so RBF and GFR fall", "Fight-or-flight steals blood from the kidneys for muscles and brain."),
        F("hormone", "Which local mediators protect the kidney from sympathetic and angiotensin II vasoconstriction?", "Prostaglandins (vasodilating)", "Prostaglandins hold the afferent door open when the body is clamping down."),
        CE("effect", "A volume-depleted patient takes ibuprofen. Why can AKI follow?", "NSAIDs block prostaglandins, so the afferent arteriole clamps down", "Take away the doorstop when the body is already squeezing, and GFR falls."),
        CE("effect", "Very high glucose (or protein) in the blood. What happens to GFR?", "It rises (osmotic diuresis lowers distal Na, so GFR goes up)", "That's why uncontrolled diabetes can show a supranormal GFR.")
      ]),
      S("s5", "How the kidney handles Na, water, K, pH and uric acid", "LO 5: Renal regulation of sodium, potassium, pH and uric acid.", [
        F("hormone", "Rising serum osmolality is sensed by the brain. Which hormone is released?", "ADH (vasopressin) from the posterior pituitary", "Salty blood = hold on to water."),
        F("hormone", "Besides high osmolality, what else releases ADH no matter the osmolality?", "Low effective circulating volume", "Volume beats tonicity: a dry patient keeps water even if the sodium is low."),
        VS("urine", "ADH present: what kind of urine?", "A small volume of concentrated urine", "ADH opens aquaporins, so water goes back to the blood.", ["A large volume of dilute urine", "A large volume of concentrated urine", "Urine with lots of glucose"]),
        VS("urine", "No ADH: what kind of urine?", "A large volume of dilute urine", "The collecting duct stays waterproof, so water is lost.", ["A small volume of concentrated urine", "No urine at all", "A small volume of dilute urine"]),
        CE("effect", "Aldosterone is present. What happens to distal sodium?", "Almost all of it is reabsorbed (urine nearly Na-free)", "Without aldosterone, virtually no distal Na is reabsorbed."),
        F("why", "Which organ is the only one that can actually remove H+ from the body?", "The kidneys", "Lungs blow off CO2, but only the kidney excretes fixed acid."),
        F("list", "Three urine buffers that let the kidney excrete acid?", "Bicarbonate, phosphate and ammonia", "They soak up H+ in the urine so more can be excreted."),
        F("why", "How quickly does the kidney adjust bicarbonate?", "Slowly: it makes a fixed amount each day", "Kidney compensation takes hours to days, unlike the lungs."),
        CE("effect", "Protein is broken down. What does the liver turn its ammonia into?", "Urea (measured as BUN), excreted by the kidney", "Kidneys fail, BUN builds, and ammonia/urea buildup causes encephalopathy."),
        F("segment", "Uric acid is filtered, reabsorbed and secreted in which segment?", "Proximal tubule", "Proximal tubule handles organic acids, including urate."),
        CE("effect", "High cell turnover (malignancy, chemotherapy). What happens to uric acid?", "It rises (gout and stones)", "More dying cells = more purines = more uric acid."),
        F("why", "Which drug fraction gets filtered by the glomerulus?", "Only the unbound (free) drug", "Protein-bound drug is too big; it needs tubular secretion instead.")
      ]),
      S("s6", "Creatinine, CrCl and eGFR", "LO 6: Clinical use of creatinine clearance and eGFR; why the race-free 2021 CKD-EPI is better.", [
        F("why", "Where does creatinine come from?", "Muscle creatine (and meat), released at a steady rate", "Steady muscle output makes it a handy GFR marker."),
        CE("creat", "Big muscle mass, a steak dinner, an athlete. Effect on serum creatinine?", "Creatinine runs higher", "More muscle or meat = more creatinine made, even with the same GFR.", ["Creatinine runs low (it can look 'normal' with poor kidneys)", "No effect on creatinine", "Creatinine can't be measured"]),
        CE("creat", "Frail elderly woman, amputee or vegetarian. Effect on serum creatinine?", "Creatinine runs low (it can look 'normal' with poor kidneys)", "Little muscle = little creatinine, so a 'normal' number can hide a low GFR.", ["Creatinine runs higher", "No effect on creatinine", "Creatinine can't be measured"]),
        F("why", "Two ways to get a creatinine clearance?", "A 24-hour urine collection or the Cockcroft-Gault equation", "CrCl is the old-school measure still used for some drug dosing."),
        F("why", "Why does creatinine clearance OVERESTIMATE true GFR?", "Creatinine is also secreted by the tubules", "Secretion adds creatinine to the urine that was never filtered, so CrCl is an upper limit."),
        F("why", "Why is the 2021 CKD-EPI equation race-free?", "Race-based equations overestimated GFR in Black patients and delayed CKD diagnosis", "Removing race makes the estimate fairer and catches CKD earlier."),
        VS("gfrtool", "Which is used for most renal dose adjustments today?", "eGFR", "eGFR is standard; CrCl is kept for a few drugs.", ["Creatinine clearance", "Serum BUN", "24-hour urine protein"]),
        VS("gfrtool", "Nitrofurantoin (Macrobid) is avoided below 60 of which measure?", "Creatinine clearance", "Some drug labels were written with Cockcroft-Gault CrCl, so you still calculate it.", ["eGFR", "Serum BUN", "Urine output"]),
        F("number", "About what is a normal GFR?", "About 120-130 mL/min/1.73 m²", "It varies with age, sex and body size.", ["About 60 mL/min/1.73 m²", "About 90 mL/min/1.73 m²", "About 200 mL/min/1.73 m²"]),
        F("why", "When does serum creatinine NOT reflect GFR?", "When it isn't in steady state (rapidly changing AKI) or once dialysis starts", "Creatinine lags behind a sudden injury, and dialysis removes it."),
        F("why", "Why can GFR look fine while nephrons are being lost?", "Surviving nephrons hyperfilter to compensate", "Nephron loss and GFR don't track exactly; the remaining ones work overtime.")
      ]),
      S("s7", "The kidney as an endocrine organ", "LO 7: Endocrine functions of the kidney for calcium and RBC mass.", [
        F("hormone", "Three endocrine jobs of the kidney?", "Renin (BP), vitamin D activation (calcium), erythropoietin (RBCs)", "Mnemonic: the kidney makes your blood PRESSURE, BONES and BLOOD."),
        F("hormone", "Which hormone does the kidney make in response to tissue hypoxia?", "Erythropoietin (EPO)", "Low oxygen → EPO → marrow makes more red cells."),
        F("list", "Name triggers for EPO release.", "Anemia, high altitude, smoking, heart or lung disease", "Anything that lowers oxygen delivery to tissue."),
        CE("effect", "The kidneys fail. Why does anemia follow?", "Too little erythropoietin", "No EPO factory, no signal to the marrow; treat with recombinant EPO."),
        F("segment", "Where are the two hydroxylations of vitamin D?", "25 in the liver, then 1 in the kidney (makes calcitriol)", "Liver first, kidney finishes: 1,25-dihydroxy vitamin D is the active form."),
        CE("effect", "Active vitamin D (calcitriol) rises. Effect on calcium?", "More calcium absorbed from the gut (and bone deposition regulated)", "Calcitriol is the gut's 'let calcium in' signal."),
        CE("effect", "ESRD patient: why do they need calcitriol?", "Failing kidneys can't do the final 1-hydroxylation", "No kidney step = no active vitamin D, so give it already active.")
      ]),
      S("s8", "AKI criteria and prerenal vs intrinsic vs postrenal", "LO 8: Diagnostic criteria and classification of AKI; etiologies of prerenal, intrinsic and postrenal azotemia.", [
        F("number", "KDIGO AKI by creatinine (short-term rule)?", "Rise of ≥0.3 mg/dL within 48 hours", "Small but fast: 0.3 in 2 days counts.", ["Rise of ≥0.1 mg/dL within 48 hours", "Rise of ≥0.3 mg/dL within 7 days", "Rise of ≥1.0 mg/dL within 24 hours"]),
        F("number", "KDIGO AKI by creatinine (one-week rule)?", "≥1.5 times baseline within 7 days", "1.5× in a week also counts.", ["≥1.2 times baseline within 7 days", "≥1.5 times baseline within 30 days", "≥3 times baseline within 48 hours"]),
        F("number", "KDIGO AKI by urine output?", "<0.5 mL/kg/h for more than 6 hours", "Half a mL per kg per hour, for 6 hours.", ["<1 mL/kg/h for more than 2 hours", "<0.5 mL/kg/h for more than 1 hour", "<400 mL in 24 hours only"]),
        F("why", "How is most AKI found?", "On routine labs (high creatinine, abnormal UA) in a patient with no symptoms", "AKI is usually silent; you catch it on the BMP."),
        VS("akitype", "Less blood is sent to be filtered, but the kidney itself is not injured. Which type?", "Prerenal", "PRE = before the kidney: a perfusion problem, reversible if you fix flow."),
        VS("akitype", "The kidney tissue itself is damaged. Which type?", "Intrinsic (renal)", "Inside the kidney: tubules (ATN), glomeruli (GN) or interstitium (AIN)."),
        VS("akitype", "Urine can't get out anywhere past the kidney. Which type?", "Postrenal (obstruction)", "POST = after the kidney: stones, BPH, tumor, stricture, blocked catheter."),
        VS("akitype", "Vomiting, diarrhea, bleeding or shock. Which AKI type?", "Prerenal", "Low volume or low BP means less blood to filter."),
        VS("akitype", "Heart failure, cirrhosis or nephrotic syndrome. Which AKI type?", "Prerenal (low effective circulating volume)", "The body may be overloaded, but the kidney 'sees' too little blood."),
        VS("akitype", "NSAIDs or ACE inhibitors/ARBs in a dry patient. Which AKI type?", "Prerenal", "They undo the arteriole adjustments that protect GFR."),
        VS("akitype", "Older man with BPH, now with no urine output. Which AKI type?", "Postrenal", "Bladder outlet obstruction blocks both kidneys at once."),
        F("percent", "What is the most common cause of intrinsic AKI?", "Acute tubular necrosis (about 85%)", "ATN from ischemia or nephrotoxins dominates intrinsic AKI.", ["Glomerulonephritis", "Acute interstitial nephritis", "Renal artery stenosis"]),
        F("list", "Three intrinsic AKI causes besides ATN?", "Glomerulonephritis and acute interstitial nephritis (and vascular causes)", "Think compartments: tubules, glomeruli, interstitium."),
        F("why", "Why must obstruction be bilateral (or a single kidney) to cause postrenal AKI?", "One working kidney can still clear wastes", "Block one side and the other picks up the slack (standard teaching)."),
        F("mgmt", "Postrenal AKI: what's the plan?", "Image, then relieve the obstruction fast (Foley, stent or nephrostomy)", "Kidney function usually recovers once urine can flow again.")
      ]),
      S("s9", "History and physical: what points to which AKI", "LO 9: H&P elements that point to the AKI etiology and type.", [
        F("why", "First thing to find in the history of a high creatinine?", "A prior creatinine (is it new or chronic?)", "A baseline separates AKI from CKD."),
        VS("akitype", "Recent surgery with anesthesia and narcotics. Which AKI does that predispose to?", "Prerenal (vasodilation, low BP)", "Anesthesia and opioids drop vascular tone and perfusion."),
        VS("akitype", "Hesitancy, urinary retention and frequency. Which AKI?", "Postrenal (obstruction)", "Voiding symptoms point below the kidney."),
        F("list", "Name nephrotoxic drugs to review in AKI.", "Diuretics, ACEi/ARB, iodinated contrast, NSAIDs, metformin, vancomycin, aminoglycosides", "Med review is half the AKI workup."),
        F("number", "Positive orthostatic vitals?", "SBP drop >20, DBP drop >10, or HR rise ≥30", "A positive tilt test means the patient is dry (prerenal).", ["SBP drop >10, DBP drop >5, or HR rise ≥10", "SBP drop >40 only", "HR rise ≥15 only"]),
        F("finding", "Exam signs of volume OVERLOAD in AKI?", "JVD, rales and edema (follow daily weights)", "AKI can't excrete water, so look for fluid backing up."),
        F("finding", "Exam findings of urinary retention?", "Palpable bladder, enlarged prostate, post-void residual >200-250 mL", "A big bladder = postrenal until proven otherwise."),
        F("finding", "Symptoms of AKI when present?", "Low or no urine, flank pain, discolored urine, edema/dyspnea, hypertension", "Usually silent, but these are the clues when it isn't."),
        VS("akitype", "Fever, arthralgias and lung lesions with AKI. Think?", "Vasculitis (urgent biopsy)", "Multi-organ inflammation + kidney = vasculitis until proven otherwise.", ["Cholesterol emboli", "Prerenal azotemia", "Contrast nephropathy"]),
        VS("akitype", "Recent aortic catheterization, then AKI with livedo reticularis. Think?", "Cholesterol emboli", "The catheter scrapes plaque that showers the kidneys and skin.", ["Vasculitis (urgent biopsy)", "Acute interstitial nephritis", "Prerenal azotemia"]),
        F("number", "Around what CKD stage do symptoms (fatigue, anorexia, nausea, slow thinking) start?", "Stage 3b", "Kidney disease stays silent until about two-thirds of function is gone.", ["Stage 1", "Stage 2", "Stage 3a"])
      ]),
      S("s10", "AKI labs: BUN:Cr, urine indices, FeNa, imaging, biopsy", "LO 10: Lab workup of AKI incl. FeNa; indications for imaging and renal biopsy.", [
        F("list", "Four lab abnormalities of renal failure besides creatinine and BUN?", "Hyperkalemia, hyperphosphatemia, metabolic acidosis (low HCO3), and the rising BUN/Cr", "Kidneys excrete K, phosphate and acid; when they fail those build up."),
        VS("akitype", "BUN:creatinine ratio >20:1. Which AKI?", "Prerenal", "A dry kidney reabsorbs extra urea along with water, so BUN climbs faster than creatinine."),
        VS("akitype", "BUN:creatinine ratio stays near 15:1 (normal). Which AKI?", "Intrinsic (ATN)", "Damaged tubules can't do the extra urea reabsorption."),
        VS("akitype", "Urine Na <20, urine osm >500, FeNa <1%. Which AKI?", "Prerenal", "Healthy tubules are hoarding salt and concentrating urine because they think you're dry."),
        VS("akitype", "Urine Na >40, urine osm <350, FeNa >2%. Which AKI?", "ATN", "Dead tubules can't reabsorb salt or concentrate, so salty, dilute urine leaks out."),
        F("formula", "FeNa formula?", "(Urine Na × Plasma Cr) ÷ (Plasma Na × Urine Cr) × 100", "'UP over PU': urine Na times plasma Cr on top, plasma Na times urine Cr on the bottom.", ["(Plasma Na × Urine Cr) ÷ (Urine Na × Plasma Cr) × 100", "(Urine Na × Urine Cr) ÷ (Plasma Na × Plasma Cr) × 100", "(Urine Na ÷ Plasma Na) × 100"]),
        VS("akitype", "Hyaline or fine granular casts. Which AKI?", "Prerenal", "Bland sediment: the tubules are fine."),
        VS("akitype", "Muddy brown granular casts and tubular epithelial cells. Which AKI?", "ATN", "Dead tubular cells slough off and clump into dirty brown casts."),
        F("number", "Oliguria is urine output below what?", "<400 mL/day", "About 'less than a can of soda a shift'; anuria (no urine) suggests obstruction.", ["<100 mL/day", "<1000 mL/day", "<50 mL/day"]),
        VS("akitype", "Complete anuria suggests what?", "Obstruction (postrenal)", "Kidneys almost never stop totally; a blocked outlet does."),
        F("why", "Two reasons to image in AKI?", "Suspected obstruction, or no baseline labs to tell acute from chronic", "Imaging shows hydronephrosis and kidney size."),
        VS("imaging", "Obstruction unlikely, no abdominal pain. First imaging?", "Renal ultrasound", "Ultrasound shows size and hydronephrosis without contrast or radiation.", ["Non-contrast CT", "CT with IV contrast", "MRI with gadolinium"]),
        VS("imaging", "Obstruction (stone) suspected. Which imaging?", "Non-contrast CT", "CT finds the stone and avoids contrast in a sick kidney.", ["Renal ultrasound", "CT with IV contrast", "Renal biopsy"]),
        CE("effect", "Ultrasound shows small kidneys. What does that suggest?", "Late (chronic) kidney disease", "Kidneys shrink with long-standing CKD; acute injury keeps normal size."),
        F("why", "When is a renal biopsy indicated in AKI?", "Suspected vasculitis/GN, AKI that isn't prerenal or ATN not improving, oliguria >4 weeks", "Biopsy when the cause is unclear or the course is wrong.")
      ]),
      S("s11", "Causes of ATN", "LO 11: Pathophysiology, symptoms and special tests for ischemia, aminoglycosides, NSAIDs/COX-2, contrast, myoglobin, hemoglobin, uric acid and light chains.", [
        F("segment", "Which tubule parts does ATN hit hardest?", "The straight proximal tubule and the thick ascending limb", "These segments burn the most energy, so they die first when oxygen runs low."),
        CE("effect", "Tubular cells die and slough. What shows up in the urine?", "Muddy brown granular casts", "Dead cells clump into casts in the tubule."),
        F("list", "Three phases of ATN?", "Initiation, maintenance, recovery", "Hit, plateau (low GFR 1-2 weeks), then recovery."),
        F("phase", "Which ATN phase has a big diuresis with salt and water loss?", "Recovery phase", "Tubules start filtering before they can reabsorb, so urine pours out: watch volume and K.", ["Initiation phase", "Maintenance phase", "Oliguric phase"]),
        VS("toxin", "Shock, sepsis, severe dehydration or major surgery progressing from prerenal to tubular injury. Which ATN cause?", "Ischemia", "Prerenal that goes on too long kills the tubules."),
        VS("toxin", "ATN appearing 5-10 days into therapy, mild and non-oliguric, even at therapeutic levels. Which drug?", "Aminoglycosides (e.g., gentamicin)", "Slow, sneaky, non-oliguric: stop the drug and hydrate."),
        VS("toxin", "AKI 24-96 hours after a CT with iodinated contrast, recovering in 7-10 days. Cause?", "Contrast nephropathy", "Timeline: 1-4 days after the scan, back to baseline in about a week."),
        VS("toxin", "Muscle pain, dark brown urine, dipstick positive for blood but no RBCs on microscopy, very high CK. Cause?", "Myoglobin (rhabdomyolysis)", "The dipstick reads myoglobin as 'blood', but there are no red cells."),
        VS("toxin", "AKI after a transfusion reaction with massive hemolysis. Cause?", "Hemoglobin (pigment nephropathy)", "Free hemoglobin overwhelms haptoglobin and clogs tubules."),
        VS("toxin", "AKI after chemo for lymphoma or ALL with high K, high phos, high uric acid and low Ca. Cause?", "Uric acid (tumor lysis syndrome)", "Dying tumor cells dump purines → uric acid crystals plug the tubules."),
        VS("toxin", "AKI in an older patient with bone pain and anemia; the UA protein is negative. Cause?", "Light chains (multiple myeloma cast nephropathy)", "Light chains plug the tubules, but the dipstick only detects albumin."),
        F("test", "Myeloma suspected: which test finds the light chains the UA misses?", "Serum and urine protein electrophoresis", "The urine dipstick sees albumin, not light chains.", ["Repeat urine dipstick for protein", "Serum creatine kinase", "Urine eosinophils"]),
        F("list", "Who is at risk for NSAID AKI?", "Prostaglandin-dependent kidneys: CKD 3+, volume depletion, HFrEF, cirrhosis, nephrotic syndrome, hypercalcemia", "These patients rely on prostaglandins to keep the afferent open."),
        F("why", "How fast does NSAID-induced AKI improve after stopping the drug?", "In 3-7 days", "Remove the block and prostaglandins come back."),
        F("list", "Risk factors for contrast nephropathy?", "CKD 3+, diabetes, age >65, low volume, large or repeated contrast doses", "Already-weak or dry kidneys + a contrast hit."),
        F("mgmt", "Treatment for rhabdomyolysis?", "High-rate IV fluids (sometimes bicarbonate to alkalinize urine); follow UOP, CK, creatinine", "Flush the myoglobin through before it plugs the tubules."),
        F("list", "Three lab abnormalities of rhabdomyolysis besides high CK?", "Hyperkalemia, hyperphosphatemia, hyperuricemia", "Broken muscle cells spill their insides: K, phosphate and purines."),
        F("mgmt", "How do you prevent tumor lysis AKI?", "Hydration plus allopurinol or rasburicase", "Keep urine flowing and stop (or break down) uric acid."),
        VS("akitype", "T-cell allergic reaction to a drug (penicillins, cephalosporins, sulfa, PPIs, NSAIDs, rifampin, allopurinol). Which kidney injury?", "Acute interstitial nephritis (AIN)", "An allergy in the interstitium, not tubular death."),
        F("drug", "Which drug-induced kidney injury needs a biopsy to tell it from transplant rejection?", "Cyclosporine toxicity", "Both look like a failing transplant; only biopsy separates them.", ["Aminoglycoside toxicity", "Contrast nephropathy", "NSAID-induced AKI"])
      ]),
      S("s12", "Preventing and treating ATN", "LO 12: Factors predisposing to ATN; general management of ATN.", [
        F("mgmt", "Four ways to prevent ATN?", "Know high-risk patients, correct electrolytes, hydrate, avoid nephrotoxins", "Most ATN is predictable; prevention beats treatment."),
        F("mgmt", "How to lower contrast nephropathy risk?", "Use less contrast, give 0.45% saline before and after, hold nephrotoxins 24-48 h", "Hydrate and limit the hit (careful with fluids in HF)."),
        F("mgmt", "What has inconsistent benefit for contrast nephropathy prevention?", "N-acetylcysteine", "The deck calls its benefit inconsistent; hydration is the mainstay."),
        F("mgmt", "General ATN care, in four parts?", "Gentle hydration, avoid nephrotoxins, nutrition, prevent volume overload and high K", "Support the patient while the tubules regrow."),
        F("mgmt", "In ATN, how do you prevent volume overload and hyperkalemia?", "Fluid restriction and loop diuretics", "The kidney can't excrete water or K, so limit intake and push it out."),
        F("why", "Why does ATN need careful nutrition?", "It is a catabolic state", "Patients break down protein fast, which raises BUN and K."),
        F("why", "Anemia in ATN: when to transfuse?", "Only if symptomatic (risk of volume overload)", "Each unit is volume a failing kidney can't remove."),
        F("cause", "Most common cause of death in ATN?", "Infection", "Uremia blunts immunity, and lines and catheters let bugs in.", ["Hyperkalemia", "Volume overload", "Bleeding"]),
        CE("effect", "An oliguric ATN patient suddenly makes lots of urine. What does it mean?", "Recovery is starting", "Diuresis heralds recovery (usually after 1-2 weeks of oliguria)."),
        F("why", "What can persist after ATN recovers?", "A lower GFR and poor urine-concentrating ability", "Some nephrons never fully come back.")
      ]),
      S("s13", "Discharge teaching (low vision)", "LO 13: Adapt AKI discharge teaching for a patient with low vision.", [
        F("mgmt", "When is an AKI patient ready for discharge?", "When eGFR has substantially improved (not always to baseline)", "Recovery is a trend, not a return to the old number."),
        F("mgmt", "What follow-up lab after AKI discharge, and when?", "A chemistry panel 3-5 days after discharge, sent to the PCP", "Catch a relapse early and make sure someone owns the result."),
        F("mgmt", "Adapting teaching for low vision?", "Accessible format (large print/audio), teach-back, confirm how she gets labs and who reviews them", "Teach-back proves she understood; logistics are the real barrier.")
      ]),
      S("s14", "Urgent dialysis", "LO 14: Indications for urgent hemodialysis; recognize them in a scenario.", [
        F("cause", "Which lab abnormality of renal failure is the most deadly?", "Hyperkalemia", "High K stops the heart.", ["High BUN", "Metabolic acidosis", "Hyperphosphatemia"]),
        F("number", "Above what K level is hyperkalemia dangerous?", ">5.5", "Above 5.5, watch the ECG and act.", [">4.5", ">5.0", ">7.5"]),
        F("number", "BUN above what level causes uremic symptoms?", "About 80", "In ATN, dialyze often enough to keep BUN under 80.", ["About 20", "About 40", "About 200"]),
        F("number", "Metabolic acidosis is tolerated while bicarbonate stays above what?", "15", "Below 15, the acidosis itself becomes dangerous.", ["22", "10", "5"]),
        F("hdindic", "Urgent dialysis indications in AKI?", "Volume overload, hyperkalemia or acidosis not responding to medical treatment, and uremic effects", "AEIOU minus the I: Acidosis, Electrolytes (K), Overload, Uremia (pericarditis, confusion, seizures, bleeding) (mnemonic is standard teaching)."),
        VS("hdindic", "AKI patient with K 7.1 and peaked T waves that doesn't respond to medical treatment. Dialyze?", "Yes: refractory hyperkalemia", "Medical therapy failed, so remove the K directly."),
        VS("hdindic", "AKI patient with crackles, hypoxia and edema despite high-dose diuretics. Dialyze?", "Yes: refractory volume overload", "If you can't diurese it off, you dialyze it off."),
        VS("hdindic", "AKI patient with a pericardial friction rub and confusion. Dialyze?", "Yes: uremic pericarditis and encephalopathy", "Uremic effects on the heart or brain are urgent indications."),
        VS("hdindic", "AKI patient with K 5.8, a normal ECG, responding to binders. Dialyze?", "No: medical treatment is working", "Dialysis is for problems medical treatment can't fix."),
        F("finding", "Uremic complications besides overload, acidosis and high K?", "Pericarditis, encephalopathy, seizures, coagulopathy/bleeding, itching", "Uremia poisons the heart lining, brain and platelets.")
      ])
    ]
  });
})();
