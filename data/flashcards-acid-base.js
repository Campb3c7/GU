/* Flashcards: Acid-Base Disorders (Lark handout). One set per LO, LO 5 and LO 7 split in two. Facts from the
   handout; anything else is marked "(standard teaching)". No doses. Only append cards. */
(function () {
  "use strict";
  var F = Flashcards.F, CE = Flashcards.CE, VS = Flashcards.VS, S = Flashcards.set;
  Flashcards.lecture({
    id: "acid-base", lecture: "acid-base", title: "Acid-Base Disorders", short: "Acid-Base", by: "Lark",
    sets: [
      S("s1", "Keeping pH at 7.4", "LO 1: Normal physiologic maintenance of a neutral body pH.", [
        F("number", "Normal blood pH range?", "7.35-7.45 (7.4)", "Below 7.35 is acidemia, above 7.45 is alkalemia.", ["7.25-7.35 (7.3)", "7.45-7.55 (7.5)", "7.30-7.50 (7.4)"]),
        F("number", "Normal HCO3 to CO2 ratio that keeps pH at 7.4?", "About 20:1", "pH depends on the RATIO, not either number alone (Henderson-Hasselbalch).", ["About 1:1", "About 10:1", "About 40:1"]),
        F("formula", "The carbonic acid equation?", "CO2 + H2O ⇌ H2CO3 ⇌ H+ + HCO3-", "It runs both ways (carbonic anhydrase), so changing CO2 or HCO3 shifts the H+."),
        VS("buffer", "Which pH defense acts in SECONDS?", "Chemical buffers (the bicarbonate reserve)", "Buffers are instant but limited.", ["The lungs", "The kidneys", "The liver"]),
        VS("buffer", "Which pH defense acts in MINUTES to HOURS?", "The lungs (change CO2)", "Breathing faster or slower changes CO2 quickly.", ["Chemical buffers", "The kidneys", "The liver"]),
        VS("buffer", "Which pH defense acts over HOURS to DAYS?", "The kidneys (reabsorb HCO3, excrete H+)", "Slow but powerful: the only way to get rid of fixed acid.", ["Chemical buffers", "The lungs", "The liver"]),
        F("why", "How is most CO2 carried in the blood?", "As bicarbonate (made in red cells)", "Only about 5% is dissolved; some rides on hemoglobin (carbaminohemoglobin)."),
        CE("effect", "CO2 rises. What happens to pH, and why?", "pH falls: CO2 forms carbonic acid, which releases H+", "CO2 is an acid in disguise."),
        CE("effect", "HCO3 rises. What happens to pH, and why?", "pH rises: bicarbonate accepts H+", "Bicarbonate is the base that mops up acid."),
        F("why", "Which organ handles the ACID side (CO2), and which the BASE side (HCO3)?", "Lungs remove CO2; kidneys reabsorb HCO3 and excrete H+", "Lungs = respiratory side; kidneys = metabolic side.")
      ]),
      S("s2", "What acidemia and alkalemia do to the body", "LO 2: Symptoms and signs of acidemia and alkalemia and their clinical consequences.", [
        VS("emia", "Myocardial depression with hypotension, systemic vasodilation, confusion. Acidemia or alkalemia?", "Acidemia", "Acid weakens the heart and opens the vessels.", ["Alkalemia", "Neither", "Only respiratory alkalosis"]),
        VS("emia", "Cerebral vasoconstriction, headache, seizures, tetany. Acidemia or alkalemia?", "Alkalemia", "Alkalosis clamps brain vessels and makes nerves twitchy.", ["Acidemia", "Neither", "Only metabolic acidosis"]),
        CE("effect", "Acidemia. Which way does potassium move?", "Out of cells: hyperkalemia", "H+ goes into cells and K comes out to trade."),
        CE("effect", "Alkalemia. What happens to K, Mg, Ca and phosphate?", "They all fall", "Low ionized Ca is why alkalosis causes tetany and tingling."),
        CE("effect", "Severe acidemia. How do pressors and insulin work?", "Poorly: catecholamine response is blunted and insulin resistance rises", "Acid blunts the drugs you need most in shock."),
        CE("effect", "Metabolic acidosis. How does breathing change?", "Fast deep breathing (Kussmaul): blowing off CO2", "Tachypnea is often the first sign of critical illness."),
        F("list", "Symptoms of metabolic acidosis?", "Headache, nausea/vomiting, abdominal pain, weakness, dyspnea, confusion", "Vague symptoms plus fast breathing: check a gas."),
        CE("effect", "CO2 rises (respiratory acidosis). Effect on the brain?", "Cerebral vasodilation, high ICP: confusion, somnolence, coma", "CO2 dilates brain vessels: 'CO2 narcosis'."),
        CE("effect", "Acidemia's effect on pulmonary vessels?", "Pulmonary vasoconstriction", "Systemic vessels open, lung vessels clamp."),
        CE("effect", "Alkalemia's effect on breathing?", "Hypoventilation (the body holds on to CO2)", "Breathing slows to bring pH back down.")
      ]),
      S("s3", "The four primary disorders and their causes", "LO 3: Situations predisposing to and pathophysiology of respiratory acidosis, respiratory alkalosis, metabolic alkalosis and metabolic acidosis.", [
        VS("disorder", "pH low, HCO3 low?", "Metabolic acidosis", "HCO3 moves the same way as pH: metabolic."),
        VS("disorder", "pH high, HCO3 high?", "Metabolic alkalosis", "Same direction = metabolic."),
        VS("disorder", "pH low, pCO2 high?", "Respiratory acidosis", "pCO2 moves opposite to pH: respiratory."),
        VS("disorder", "pH high, pCO2 low?", "Respiratory alkalosis", "Opposite direction = respiratory."),
        F("rule", "Does compensation ever bring pH all the way back to normal or past it?", "No: it never overcorrects", "If pH is normal with abnormal values, suspect a mixed disorder.", ["Yes, always back to 7.4", "Yes, it usually overshoots", "Only in respiratory disorders"]),
        F("list", "Two ways to get a metabolic acidosis?", "Gain acid, or lose bicarbonate", "Add acid (ketones, lactate, toxins) or lose base (diarrhea, proximal RTA)."),
        F("list", "Three ways to get a metabolic alkalosis?", "Lose H+, gain HCO3, or compensate for chronic high CO2", "Vomiting loses acid; antacids add base."),
        VS("cause", "Opioid overdose with slow breathing. Which disorder?", "Respiratory acidosis", "Hypoventilation keeps CO2 in."),
        VS("cause", "COPD flare, obesity hypoventilation or myasthenia crisis. Which disorder?", "Respiratory acidosis", "Can't move air → CO2 builds."),
        VS("cause", "Anxiety, pain, high altitude or early pregnancy. Which disorder?", "Respiratory alkalosis", "Breathing too fast blows off CO2."),
        VS("cause", "Pulmonary embolism with tachypnea and hypoxemia. Which disorder?", "Respiratory alkalosis", "Hypoxia drives fast breathing."),
        VS("cause", "Vomiting or NG suction. Which disorder?", "Metabolic alkalosis", "Stomach acid (HCl) lost."),
        VS("cause", "Diarrhea. Which disorder?", "Metabolic acidosis (non-gap)", "Gut fluid below the stomach is rich in bicarbonate."),
        F("rule", "Respiratory alkalosis: what must you always check?", "Oxygenation: hypoxic → look for lung causes; not hypoxic → pain, anxiety, toxins", "Hypoxia is the dangerous reason to hyperventilate.", ["The urine chloride", "The anion gap", "The serum osmolality"]),
        F("mgmt", "Respiratory acidosis treatment?", "Treat the cause, BiPAP, repeat the gas", "Help them ventilate and fix what's stopping them."),
        F("mgmt", "Respiratory alkalosis treatment?", "Treat the underlying problem", "There's no drug for breathing too fast; fix the reason.")
      ]),
      S("s4", "Saline-responsive vs saline-unresponsive metabolic alkalosis", "LO 4: Etiologies, clinical picture and treatment of saline-responsive vs saline-unresponsive metabolic alkalosis.", [
        VS("salt", "Vomiting, NG suction, loop or thiazide diuretics. Which type?", "Saline-responsive", "Lost chloride and volume: give it back.", ["Saline-unresponsive", "Metabolic acidosis", "Respiratory alkalosis"]),
        VS("salt", "Primary hyperaldosteronism, Cushing or severe hypokalemia (K <2). Which type?", "Saline-unresponsive", "The problem is hormones or potassium, not chloride.", ["Saline-responsive", "Metabolic acidosis", "Respiratory alkalosis"]),
        VS("salt", "Urine chloride <10. Which type?", "Saline-responsive", "The kidney is hoarding chloride because the body is low.", ["Saline-unresponsive", "Metabolic acidosis", "Respiratory alkalosis"]),
        VS("salt", "Urine chloride >30. Which type?", "Saline-unresponsive", "Plenty of chloride; something else (aldosterone, low K) is driving the alkalosis.", ["Saline-responsive", "Metabolic acidosis", "Respiratory alkalosis"]),
        VS("salt", "Dry, hypovolemic patient with metabolic alkalosis. Which type?", "Saline-responsive", "Volume depletion is the classic saline-responsive picture.", ["Saline-unresponsive", "Metabolic acidosis", "Respiratory alkalosis"]),
        VS("salt", "Hypertensive, volume-expanded, hypokalemic patient with metabolic alkalosis. Which type?", "Saline-unresponsive", "Mineralocorticoid excess holds salt and wastes K and H+.", ["Saline-responsive", "Metabolic acidosis", "Respiratory alkalosis"]),
        CE("effect", "Losing Na/Cl-rich fluid but not HCO3. What happens to HCO3?", "It concentrates: contraction alkalosis", "Same bicarbonate in less water = higher concentration."),
        CE("effect", "Without chloride, what can't the kidney do?", "Excrete bicarbonate", "It needs Cl to trade for HCO3; that's why saline fixes it."),
        CE("effect", "Severe hypokalemia. Effect on acid-base?", "Metabolic alkalosis (more HCO3 reabsorbed, more H+ secreted)", "Low K drives H+ into cells and urine; always check Mg too."),
        F("mgmt", "Saline-responsive metabolic alkalosis treatment?", "0.9% saline, plus replace K, Mg and phosphate", "Give back the salt and volume that were lost.", ["Acetazolamide", "Spironolactone only", "Stop all fluids"]),
        F("mgmt", "Saline-unresponsive metabolic alkalosis treatment?", "Treat the cause, replace electrolytes, stop calcium; acetazolamide if hypervolemic", "Saline won't help; acetazolamide makes the kidney dump HCO3.", ["0.9% saline infusion", "Sodium bicarbonate", "Loop diuretic and saline"]),
        F("list", "Milk-alkali syndrome triad?", "Hypercalcemia, metabolic alkalosis, AKI", "Too many calcium carbonate antacids: calcium + base + kidney hit."),
        F("list", "Sources of exogenous alkali?", "Calcium carbonate, bicarbonate tablets, citrate from massive transfusion, acetate in TPN", "Each one is metabolized to bicarbonate."),
        F("test", "Saline-unresponsive alkalosis: which hormone test?", "Aldosterone/renin ratio", "Separates primary aldosteronism from other causes.", ["Serum cortisol only", "TSH", "Plasma metanephrines"]),
        F("mgmt", "Post-hypercapnic metabolic alkalosis: treatment?", "None needed", "The kidney held HCO3 for chronic high CO2; once CO2 normalizes it dumps it on its own.")
      ]),
      S("s5a", "Anion gap and the high-gap causes", "LO 5 (part 1): Utility of the anion gap; causes of high anion gap metabolic acidosis.", [
        F("formula", "Anion gap formula?", "Na − (Cl + HCO3)", "Measured cation minus measured anions; the 'gap' is the unmeasured anions."),
        F("number", "Normal anion gap?", "8-12", "Above 12 means an extra, unmeasured acid is present.", ["3-6", "14-18", "20-24"]),
        F("rule", "When should you calculate the anion gap?", "Only in metabolic acidosis", "It sorts metabolic acidosis into gap vs non-gap.", ["In every BMP", "Only in respiratory acidosis", "Only in metabolic alkalosis"]),
        CE("effect", "Albumin is low. Effect on the anion gap?", "It falsely lowers it: add 2.5 for every 1 g/dL below 4", "Albumin is the biggest unmeasured anion; lose it and a real gap hides."),
        F("list", "MUDPILES?", "Methanol, Uremia, DKA/ketoacidosis, Propylene glycol, Iron/Isoniazid, Lactic acidosis, Ethylene glycol, Salicylates", "The classic high-gap list."),
        F("list", "GOLDMARK?", "Glycols, Oxoproline, L-lactate, D-lactate, Methanol, Aspirin, Renal failure, Ketoacidosis", "The newer high-gap list; oxoproline = chronic acetaminophen."),
        F("number", "Lactate level that is high, and that is concerning?", ">2 high, >4 concerning", "Lactate that won't clear with fluids suggests ischemia.", [">1 high, >2 concerning", ">4 high, >8 concerning", ">10 high, >20 concerning"]),
        VS("lactic", "Shock, seizure, severe anemia, hypoxemia, mesenteric ischemia. Lactic acidosis type?", "Type A (hypoperfusion)", "A = Anoxia: tissues lack oxygen.", ["Type B (no hypoperfusion)", "D-lactic acidosis", "Not a lactic acidosis"]),
        VS("lactic", "Liver failure, thiamine deficiency, malignancy, metformin, beta agonists. Lactic acidosis type?", "Type B (no hypoperfusion)", "B = Blood flow is fine; the cell machinery or clearance is broken.", ["Type A (hypoperfusion)", "D-lactic acidosis", "Not a lactic acidosis"]),
        VS("lactic", "Short bowel syndrome, high gap acidosis, confusion after a carb-heavy meal. Which acidosis?", "D-lactic acidosis (gut bacteria)", "Bacteria ferment the carbs into D-lactate, which the usual lactate test misses (standard teaching).", ["Type A lactic acidosis", "Type B lactic acidosis", "Diabetic ketoacidosis"]),
        CE("effect", "Thiamine deficiency. Why lactic acidosis?", "It blocks pyruvate dehydrogenase, so pyruvate becomes lactate", "Give thiamine BEFORE glucose (and watch for refeeding)."),
        F("rule", "An unexplained high anion gap acidosis: what is the rule?", "Always find the anion: it can kill", "A gap is a missing acid; name it before you move on.", ["Give bicarbonate and recheck", "Watch and repeat tomorrow", "Assume it is lactate"]),
        F("list", "Workup add-ons for metabolic acidosis?", "Lactate, ketones, tox screen (ethanol, salicylate), CK, UA, LFTs", "Hunt the unmeasured anion.")
      ]),
      S("s5b", "Non-gap acidosis, RTA, urine gap, delta and osmolar gaps", "LO 5 (part 2): Causes of non-anion gap metabolic acidosis; utility of the delta gap and the osmolar gap.", [
        F("why", "In a non-gap metabolic acidosis, which anion replaces the lost bicarbonate?", "Chloride (hyperchloremic acidosis)", "Lose HCO3, gain Cl: the gap stays normal."),
        F("list", "DURHAAM (non-gap causes)?", "Diarrhea, Ureteral diversion, RTA, Hyperalimentation (TPN), Acetazolamide, Addison disease", "Non-gap = lose bicarb or can't excrete acid."),
        CE("effect", "Large-volume 0.9% normal saline. Acid-base effect?", "Hyperchloremic non-gap metabolic acidosis", "NS has 154 Cl, far above blood; the body drops HCO3 to stay neutral."),
        CE("effect", "Hyperchloremia from normal saline. Effect on the kidney?", "Renal vasoconstriction, which can cause AKI", "One more reason to prefer LR or Plasma-Lyte for big volumes."),
        CE("effect", "Acetazolamide. Acid-base effect?", "Non-gap metabolic acidosis (blocks carbonic anhydrase, HCO3 lost in urine)", "That's why it is used to treat a hypervolemic metabolic alkalosis."),
        VS("rta", "Can't excrete H+; urine pH stays >5.5. Which RTA?", "Type 1 (distal)", "Distal tubule can't acidify the urine.", ["Type 2 (proximal)", "Type 4 (hypoaldosteronism)", "Not an RTA"]),
        VS("rta", "Proximal tubule can't reabsorb HCO3, so it wastes in the urine. Which RTA?", "Type 2 (proximal)", "Proximal = bicarb Wasting (2 sounds like 'too much bicarb out').", ["Type 1 (distal)", "Type 4 (hypoaldosteronism)", "Not an RTA"]),
        VS("rta", "Low aldosterone effect with HYPERkalemia. Which RTA?", "Type 4", "Type 4 is the high-K RTA (think Addison, diabetic hyporeninemia).", ["Type 1 (distal)", "Type 2 (proximal)", "Not an RTA"]),
        F("formula", "Urine anion gap formula?", "(Urine Na + Urine K) − Urine Cl", "Used only to tell gut from kidney bicarbonate loss."),
        VS("uag", "Non-gap acidosis with a NEGATIVE urine anion gap?", "GI bicarbonate loss (diarrhea)", "'neGUTive': healthy kidneys pump out acid as NH4Cl, so urine Cl is high.", ["Renal loss (RTA)", "Toxic alcohol", "Lactic acidosis"]),
        VS("uag", "Non-gap acidosis with a POSITIVE urine anion gap?", "Renal bicarbonate loss (RTA)", "The kidney can't excrete acid, so urine Cl stays low.", ["GI loss (diarrhea)", "Toxic alcohol", "Lactic acidosis"]),
        F("formula", "Delta/delta formula?", "(AG − 12) ÷ (24 − HCO3)", "Compares the rise in gap to the fall in bicarbonate."),
        VS("delta", "Delta/delta <1?", "High-gap acidosis PLUS a non-gap acidosis", "HCO3 fell more than the gap explains: a second, non-gap process.", ["Pure high-gap acidosis", "High-gap acidosis plus metabolic alkalosis", "Respiratory alkalosis"]),
        VS("delta", "Delta/delta 1-2?", "Pure high-gap acidosis", "The gap and the bicarbonate moved together.", ["High-gap plus non-gap acidosis", "High-gap acidosis plus metabolic alkalosis", "Respiratory acidosis"]),
        VS("delta", "Delta/delta >2?", "High-gap acidosis PLUS metabolic alkalosis", "HCO3 is higher than expected: something added base (e.g., vomiting).", ["Pure high-gap acidosis", "High-gap plus non-gap acidosis", "Respiratory acidosis"]),
        F("formula", "Calculated serum osmolality?", "2Na + glucose/18 + BUN/2.8 (+ ethanol/4.6)", "Sodium counts double because of its partner anion."),
        F("number", "Osmolar gap that suggests a toxic alcohol?", ">10", "Measured osm higher than calculated = an unmeasured osmole (methanol, ethylene glycol).", [">2", ">30", ">100"])
      ]),
      S("s6", "Poisons: CO, cyanide, toxic alcohols, salicylates", "LO 6: Carbon monoxide, cyanide, ethylene glycol, salicylates and methanol: situations, signs, symptoms and emergent treatment; other drugs that cause metabolic acidosis.", [
        VS("tox", "Tinnitus, vomiting, fast breathing, fever; first respiratory alkalosis, then a high gap acidosis?", "Salicylate (aspirin) poisoning", "Aspirin stimulates breathing first, then poisons metabolism.", ["Methanol", "Carbon monoxide", "Ethylene glycol"]),
        VS("tox", "Drank windshield fluid; 6-24 hours later blurry 'snowfield' vision, CNS depression, high gap acidosis?", "Methanol", "Methanol → formic acid → optic nerve damage.", ["Ethylene glycol", "Salicylate", "Cyanide"]),
        VS("tox", "Drank antifreeze; looks drunk, low calcium, calcium oxalate crystals in urine, AKI?", "Ethylene glycol", "Oxalate binds calcium and crystallizes in the kidney.", ["Methanol", "Salicylate", "Carbon monoxide"]),
        VS("tox", "Family found with headaches in winter with a space heater running; pulse ox reads normal?", "Carbon monoxide", "CO binds Hb far more than O2, and the pulse ox can't tell the difference.", ["Cyanide", "Methanol", "Salicylate"]),
        VS("tox", "House fire with burning plastics; lactic acidosis and bitter almond odor?", "Cyanide", "Cyanide blocks oxidative phosphorylation, so cells can't use oxygen.", ["Carbon monoxide only", "Methanol", "Salicylate"]),
        VS("antidote", "Antidote for methanol and ethylene glycol?", "Fomepizole (or ethanol): blocks alcohol dehydrogenase", "Stop the liver from making the toxic acids; dialyze if severe.", ["Hydroxocobalamin", "100% oxygen", "Sodium bicarbonate only"]),
        VS("antidote", "Antidote for cyanide?", "Hydroxocobalamin", "Binds cyanide to make vitamin B12 (cyanocobalamin) (standard teaching).", ["Fomepizole", "100% oxygen only", "N-acetylcysteine"]),
        VS("antidote", "Treatment for carbon monoxide?", "100% oxygen (hyperbaric if severe)", "Oxygen pushes CO off hemoglobin.", ["Hydroxocobalamin", "Fomepizole", "Urine alkalinization"]),
        VS("antidote", "Key treatment for salicylate toxicity?", "Urine alkalinization with IV sodium bicarbonate (watch K); dialysis if no improvement", "Alkaline urine traps salicylate so it is excreted.", ["Fomepizole", "Hydroxocobalamin", "100% oxygen"]),
        F("test", "How do you diagnose carbon monoxide poisoning?", "CO-oximetry (carboxyhemoglobin)", "Standard pulse oximetry misreads COHb as oxygenated Hb.", ["Pulse oximetry", "Chest x-ray", "Serum lactate alone"]),
        F("mgmt", "Salicylate patient with altered mental status but normal blood glucose?", "Give dextrose anyway", "Brain glucose can be low even when serum glucose is normal."),
        F("mgmt", "Salicylate ingestion within 2 hours?", "Activated charcoal", "Bind what's still in the gut."),
        F("list", "Other drugs that cause metabolic acidosis?", "Metformin, propylene glycol (IV lorazepam, diazepam, phenytoin), isoniazid, iron, NRTIs, chronic acetaminophen, acetazolamide, beta agonists", "Know which ones raise the gap (most) vs acetazolamide (non-gap)."),
        F("why", "Which acid causes the eye damage of methanol?", "Formic acid", "Methanol → formaldehyde → formic acid.", ["Oxalic acid", "Lactic acid", "Acetoacetic acid"]),
        F("why", "Why does ethylene glycol cause low calcium?", "Its oxalic acid binds calcium (calcium oxalate)", "The same crystals clog the tubules.")
      ]),
      S("s7a", "Reading a blood gas step by step", "LO 7 (part 1): Work through a blood gas: the steps and compensation rules.", [
        F("number", "Normal pCO2?", "35-45 mmHg", "Above 45 = respiratory acidosis side; below 35 = alkalosis side.", ["22-26 mmHg", "45-55 mmHg", "80-100 mmHg"]),
        F("number", "Normal HCO3?", "22-26 mEq/L", "Below 22 = metabolic acidosis side; above 26 = alkalosis side.", ["35-45 mEq/L", "8-12 mEq/L", "14-18 mEq/L"]),
        F("why", "What is the 'CO2' on a BMP?", "Total CO2, essentially the bicarbonate", "Don't confuse it with pCO2 on the gas."),
        F("why", "VBG vs ABG: what differs?", "VBG pH is a bit lower and pCO2 a bit higher; VBG PaO2 is unreliable", "Use a VBG for acid-base, an ABG for oxygen."),
        F("list", "First three steps of a blood gas?", "Look at pH, find which value moved with it, then check compensation", "Acid or base? Respiratory or metabolic? Compensated as expected?"),
        F("formula", "Winters formula (expected pCO2 in metabolic acidosis)?", "1.5 × HCO3 + 8 (± 2)", "If the real pCO2 doesn't match, there's a second respiratory problem."),
        VS("winters", "Metabolic acidosis; pCO2 HIGHER than Winters predicts?", "Added respiratory acidosis", "The lungs aren't blowing off enough CO2.", ["Added respiratory alkalosis", "Appropriate compensation", "Added metabolic alkalosis"]),
        VS("winters", "Metabolic acidosis; pCO2 LOWER than Winters predicts?", "Added respiratory alkalosis", "Breathing even faster than compensation (e.g., salicylates, sepsis).", ["Added respiratory acidosis", "Appropriate compensation", "Added metabolic alkalosis"]),
        F("formula", "Expected pCO2 in metabolic alkalosis?", "40 + 0.7 × (HCO3 − 24) (± 2)", "The lungs hold CO2, but hypoxia limits how much."),
        VS("comp", "Acute respiratory acidosis: HCO3 rises how much per 10 pCO2?", "1", "Acute = buffers only: 1 per 10.", ["4", "2", "5"]),
        VS("comp", "Chronic respiratory acidosis: HCO3 rises how much per 10 pCO2?", "4", "Chronic = kidneys have had days: 4 per 10 (COPD retainers have high HCO3).", ["1", "2", "0.5"]),
        VS("comp", "Acute respiratory alkalosis: HCO3 falls how much per 10 pCO2?", "2", "Acute alkalosis: down 2 per 10.", ["4", "1", "5"]),
        VS("comp", "Chronic respiratory alkalosis: HCO3 falls how much per 10 pCO2?", "4", "Chronic alkalosis: down 4 per 10 (some teach 5).", ["2", "1", "0.5"]),
        F("list", "Full metabolic acidosis sequence?", "Anion gap → delta/delta → osmolar gap if toxic alcohol → Winters → workup → treat", "Gap, delta, osmoles, lungs, then the cause.")
      ]),
      S("s7b", "Practice gases", "LO 7 (part 2): Given a blood gas and a clinical problem, work through the disturbance.", [
        VS("disorder", "pH 7.25, pCO2 28, HCO3 12; Winters predicts 26 ± 2. Diagnosis?", "Metabolic acidosis with appropriate respiratory compensation", "1.5 × 12 + 8 = 26, and 28 is inside 24-28."),
        VS("disorder", "pH 7.30, pCO2 40, HCO3 18. What is wrong with the compensation?", "Metabolic acidosis with a respiratory acidosis (pCO2 too high)", "Winters predicts 35 ± 2; a 'normal' 40 is too high in this setting."),
        VS("disorder", "pH 7.50, pCO2 48, HCO3 36 after days of vomiting. Diagnosis?", "Metabolic alkalosis with respiratory compensation", "Expected pCO2 = 40 + 0.7 × 12 ≈ 48: right on target."),
        VS("disorder", "pH 7.28, pCO2 60, HCO3 26 after an opioid overdose. Diagnosis?", "Acute respiratory acidosis", "pCO2 up 20 but HCO3 up only about 2: acute (1 per 10)."),
        VS("disorder", "pH 7.36, pCO2 60, HCO3 32 in a long-time COPD patient. Diagnosis?", "Chronic (compensated) respiratory acidosis", "HCO3 up 8 for a 20 rise: chronic (4 per 10)."),
        VS("disorder", "pH 7.55, pCO2 25, HCO3 22 during a panic attack. Diagnosis?", "Acute respiratory alkalosis", "pCO2 down 15, HCO3 down 2-3: acute (2 per 10)."),
        VS("disorder", "Diarrhea patient: Na 140, Cl 115, HCO3 15. Gap and diagnosis?", "Gap 10: non-gap (hyperchloremic) metabolic acidosis", "140 − (115 + 15) = 10, normal gap; diarrhea loses bicarbonate."),
        VS("disorder", "DKA: Na 135, Cl 100, HCO3 10. Gap and diagnosis?", "Gap 25: high anion gap metabolic acidosis", "135 − (100 + 10) = 25: ketoacids are the unmeasured anions."),
        VS("disorder", "DKA patient who has also been vomiting: AG 24, HCO3 20. What does delta/delta show?", "Gap acidosis PLUS metabolic alkalosis (delta/delta = 3)", "(24 − 12) ÷ (24 − 20) = 12/4 = 3: the bicarbonate is higher than the gap explains, because vomiting added base.", ["Pure high-gap acidosis", "High-gap plus non-gap acidosis", "Respiratory alkalosis only"])
      ])
    ]
  });
})();
