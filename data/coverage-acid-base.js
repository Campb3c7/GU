/* Coverage map: Acid-Base Disorders (Lark handout, 145 pages; "slides" = handout pages). Objectives verbatim;
   sub-objectives = exam-testable points. The formulas and normal values are needed to work a gas (LO 7).
   Only append sub-objectives (ids are progress keys). */
(function () {
  "use strict";
  var O = QuestionsHub.O, U = QuestionsHub.U;
  QuestionsHub.lecture({
    id: "acid-base", title: "Acid-Base Disorders", short: "Acid-Base", by: "Lark",
    decks: { "": "acid-base" },
    objectives: [
      O(1, "Discuss the normal physiologic maintenance of a neutral body pH.", [
        U(1, "Normal pH 7.4 (7.35-7.45); Henderson-Hasselbalch ties pH to the HCO3:CO2 ratio (about 20:1)", "2-3, 19"),
        U(2, "Metabolism makes acid daily; the bicarbonate reserve buffers it", "4"),
        U(3, "Carbonic acid equation CO2 + H2O ⇌ H2CO3 ⇌ H+ + HCO3- is reversible (carbonic anhydrase)", "5-6"),
        U(4, "Three systems keep pH normal: buffers (seconds), lungs (minutes-hours), kidneys (hours-days)", "7-8"),
        U(5, "CO2 transport: mostly as bicarbonate via RBCs, some as carbaminohemoglobin (Haldane effect), only about 5% dissolved", "9-12"),
        U(6, "Lungs remove CO2 (the acid side); kidneys reabsorb HCO3 and excrete H+", "13-15"),
        U(7, "Why CO2 lowers pH (forms carbonic acid, releases H+) and why HCO3 raises pH (accepts H+)", "16-19")
      ]),
      O(2, "List the symptoms and signs of acidemia and alkalemia and recognize the clinical consequences of each.", [
        U(1, "Acidemia: confusion/coma, myocardial depression with hypotension and arrhythmias, systemic vasodilation, pulmonary vasoconstriction, hyperventilation", "20, 41"),
        U(2, "Acidemia shifts K out of cells (hyperkalemia, about 0.6 per 0.1 pH drop), causes insulin resistance and blunts response to catecholamines/pressors", "20, 41"),
        U(3, "Alkalemia: cerebral vasoconstriction, headache, confusion, seizures, tetany; arrhythmias when severe; hypoventilation", "20"),
        U(4, "Alkalemia lowers K, Mg, Ca and phosphate", "20"),
        U(5, "Metabolic acidosis symptoms: headache, N/V, abdominal pain, weakness, dyspnea, confusion; tachypnea/Kussmaul breathing as compensation (often the first sign of critical illness)", "39-40, 42"),
        U(6, "Respiratory acidosis: hypercapnia causes cerebral vasodilation, high ICP, confusion, somnolence, coma", "107-108")
      ]),
      O(3, "Describe the common situations predisposing to and pathophysiology of development for respiratory acidosis, respiratory alkalosis, metabolic alkalosis, and metabolic acidosis.", [
        U(1, "Four primary disorders defined by pH plus HCO3 (metabolic) or pCO2 (respiratory)", "28-29"),
        U(2, "Compensation uses the other system and never overcorrects; minute ventilation = tidal volume × rate", "30-33"),
        U(3, "Metabolic acidosis = gain of acid (ketoacids, lactate, salicylates, toxic alcohols, uremia, distal RTA) or loss of HCO3 (diarrhea, proximal RTA, renal failure)", "36-38"),
        U(4, "Metabolic alkalosis = loss of H+, gain of HCO3, or compensation for chronic hypercapnia", "89"),
        U(5, "Respiratory acidosis causes: CNS depressants (opioids, alcohol, benzodiazepines), COPD/asthma, brainstem or spinal lesions, neuromuscular disease (GBS, ALS, MS, myasthenia)", "107, 109"),
        U(6, "More respiratory acidosis causes: pneumonia, pneumothorax, edema, PE, upper airway obstruction, kyphoscoliosis, obesity hypoventilation, OSA, hypothyroidism, low K/phos, myopathy", "110"),
        U(7, "Respiratory acidosis treatment: treat the cause, BiPAP, repeat gas", "119"),
        U(8, "Respiratory alkalosis causes: lung (pneumonia, PE, HF, asthma), brain (meningitis, TBI, stroke), metabolic (thyrotoxicosis, pregnancy, cirrhosis, sepsis), toxins (salicylates, beta agonists, alcohol withdrawal), anxiety, pain, altitude", "121-123"),
        U(9, "Always check oxygenation in respiratory alkalosis: hypoxic → chest workup; not hypoxic → pain, anxiety, toxins", "124"),
        U(10, "Respiratory alkalosis treatment: treat the underlying problem", "129")
      ]),
      O(4, "Compare and contrast the etiologies and clinical picture of patients with saline responsive metabolic alkalosis to those with saline unresponsive metabolic alkalosis and detail the treatment strategies to be used in each.", [
        U(1, "Saline-responsive (chloride-depleted): volume depletion, vomiting/NG suction, loop and thiazide diuretics", "90"),
        U(2, "Contraction alkalosis: losing Na/Cl fluid but not HCO3 concentrates HCO3; without chloride the kidney can't excrete HCO3", "91"),
        U(3, "Other saline-responsive causes: post-hypercapnia, chronic diarrhea or laxative abuse, cystic fibrosis sweat losses", "92"),
        U(4, "Saline-unresponsive: severe hypokalemia (K <2) and how it drives HCO3 reabsorption and H+ secretion; always check Mg", "93"),
        U(5, "Exogenous alkali: calcium carbonate, sodium bicarbonate tablets, citrate from massive transfusion, acetate in TPN", "94"),
        U(6, "Milk-alkali syndrome triad: hypercalcemia, metabolic alkalosis, AKI (calcium carbonate antacids/supplements)", "95"),
        U(7, "Mineralocorticoid excess: primary hyperaldosteronism, secondary causes (renin tumor, RAS, malignant HTN, HF or cirrhosis on diuretics), Cushing; hypokalemia with volume expansion", "96"),
        U(8, "Workup: urine chloride <10 = saline responsive, >30 = unresponsive; Mg, phosphate; aldosterone/renin ratio", "97"),
        U(9, "Saline-responsive picture (dry, hypovolemic) and treatment: 0.9% saline and replace K, Mg, phosphate; post-hypercapnic needs nothing", "98"),
        U(10, "Saline-unresponsive treatment: treat the cause, replace electrolytes, stop calcium; if hypervolemic give acetazolamide", "99"),
        U(11, "Potassium replacement pearls: about 0.1 rise per 10 mEq, check Mg, IV max 10 mEq/h peripheral and 20 mEq/h central, caution in CKD", "102")
      ]),
      O(5, "Discuss the utility of the anion gap and list the common causes of non-anion gap and high anion gap metabolic acidosis. Discuss the utility of the delta gap and the osmolar gap.", [
        U(1, "Anion gap = Na − (Cl + HCO3); normal 8-12; calculate it only for metabolic acidosis", "43, 49"),
        U(2, "Measured vs unmeasured cations and anions; NAGMA has high chloride", "44-45"),
        U(3, "Unmeasured anions: β-hydroxybutyrate, lactate, glycols, formic acid, phosphates/sulfates (renal failure), hippuric acid (toluene); need extra tests", "46-47"),
        U(4, "Low albumin falsely lowers the gap: add 2.5 per 1 g/dL below 4; myeloma lowers it too", "48"),
        U(5, "AGMA causes: MUDPILES (methanol, uremia, ketoacidosis, propylene glycol, iron/isoniazid, lactic, ethylene glycol, salicylates)", "50"),
        U(6, "AGMA causes: GOLDMARK (glycols, oxoproline from chronic acetaminophen, L- and D-lactate, methanol, aspirin, renal failure, ketoacidosis)", "51"),
        U(7, "Lactic acidosis: lactate >2 high, >4 concerning; cleared mostly by liver; failure to clear with fluids suggests ischemia", "52-53"),
        U(8, "Type A (hypoperfusion: shock, seizure, severe anemia, hypoxemia, limb or mesenteric ischemia) vs type B (liver failure, thiamine deficiency, malignancy, beta agonists, metformin, NRTIs, alcohols)", "54-55"),
        U(9, "D-lactic acidosis from gut bacteria in short bowel; thiamine deficiency blocks pyruvate dehydrogenase (give thiamine before glucose, watch refeeding)", "56-57"),
        U(10, "NAGMA causes: GI HCO3 loss (diarrhea, ileostomy, ureterosigmoidostomy, pancreatic/biliary fistula), RTA, early renal failure", "69"),
        U(11, "NAGMA drugs: acetazolamide, cholestyramine, normal saline, TPN; DURHAAM mnemonic incl. Addison disease", "70-71"),
        U(12, "Normal saline's chloride (154) causes hyperchloremic NAGMA and renal vasoconstriction; compare LR and Plasma-Lyte", "72-74"),
        U(13, "RTA: type 1 distal (can't excrete H+, urine pH >5.5), type 2 proximal (HCO3 wasting), type 4 (low aldosterone effect, hyperkalemia)", "75-76"),
        U(14, "Urine anion gap = (U Na + U K) − U Cl: positive → renal loss (RTA), negative → GI loss (diarrhea)", "77"),
        U(15, "Osmolar gap = measured − calculated osm (2Na + glucose/18 + BUN/2.8 + EtOH/4.6); >10 suggests toxic alcohols or glycols", "65"),
        U(16, "Delta/delta = (AG − 12)/(24 − HCO3): <1 AGMA + NAGMA, 1-2 pure AGMA, >2 AGMA + metabolic alkalosis", "67"),
        U(17, "An unexplained AGMA can kill: always find the anion", "68")
      ]),
      O(6, "Review the common situations in which the following might cause metabolic acidosis: carbon monoxide, cyanide, ethylene glycol, salicylates, and methanol, with regards to signs, symptoms, and emergent treatment indicated. List other medications that can potentially cause metabolic acidosis.", [
        U(1, "Salicylates (aspirin, wintergreen oil, bismuth subsalicylate): early respiratory alkalosis then AGMA; GI upset, tinnitus, tachypnea, hyperthermia, AMS", "58"),
        U(2, "Salicylate treatment: charcoal if within 2 h, urine alkalinization with IV sodium bicarbonate (watch K), dextrose for AMS even with normal serum glucose, hemodialysis if no improvement", "58-59"),
        U(3, "Carbon monoxide (fires, exhaust, heaters): binds Hb far more than O2 → lactic AGMA; headache to coma; diagnose with CO-oximetry (pulse ox misleads); 100% O2, hyperbaric if severe", "60"),
        U(4, "Cyanide (house fires with plastics, nitroprusside, fruit pits, cassava): blocks oxidative phosphorylation → lactic AGMA; bitter almond odor; treat with hydroxocobalamin", "61-62"),
        U(5, "Methanol (windshield fluid, solvents, bootleg alcohol) → formic acid; delayed 6-24 h; triad: vision loss ('snowfield'), CNS depression, AGMA", "63"),
        U(6, "Ethylene glycol (antifreeze): looks drunk; oxalic acid → hypocalcemia and calcium oxalate crystals in urine → AKI; AGMA", "64"),
        U(7, "Toxic alcohol treatment: fomepizole (or ethanol) blocks alcohol dehydrogenase; hemodialysis if severe; high osmolar gap is a clue", "63-65"),
        U(8, "Other drugs causing acidosis: metformin, propylene glycol in IV drugs (lorazepam, diazepam, phenytoin, esmolol), isoniazid, iron, NRTIs, chronic acetaminophen (oxoproline), acetazolamide, beta agonists", "50-51, 54, 70")
      ]),
      O(7, "If given a set of blood gas results and a clinical problem, be able to work through the acid-base disturbance.", [
        U(1, "Workup needs a blood gas (pH, pCO2) and a BMP (HCO3, anion gap)", "21-22"),
        U(2, "The BMP 'CO2' is total CO2, essentially bicarbonate; BMP HCO3 is more accurate than the calculated gas value", "23-25, 83"),
        U(3, "VBG vs ABG: VBG pH a bit lower and pCO2 a bit higher; VBG PaO2 is unreliable", "26"),
        U(4, "Normal and panic values: pH 7.35-7.45 (panic <7.2, >7.6); pCO2 35-45 (<20, >70); HCO3 22-26 (<10, >40); rule of 4s for BMP normals", "27, 139"),
        U(5, "Step 1 pH; step 2 which value moved (HCO3 same direction as pH = metabolic; pCO2 opposite = respiratory); step 3 compensation", "131-134"),
        U(6, "Winters formula for metabolic acidosis: expected pCO2 = 1.5 × HCO3 + 8 ± 2; higher = added respiratory acidosis, lower = added respiratory alkalosis", "79-82"),
        U(7, "Metabolic alkalosis: expected pCO2 = 40 + 0.7 × (HCO3 − 24) ± 2; compensation limited by hypoxia drive", "100-101"),
        U(8, "Respiratory acidosis: HCO3 rises 1 per 10 pCO2 acutely, 4 per 10 chronically (chronic CO2 retainers like COPD have high bicarbonate on the BMP)", "112-117"),
        U(9, "Respiratory alkalosis: HCO3 falls 2 per 10 pCO2 acutely, 4 per 10 chronically", "125-128"),
        U(10, "Metabolic acidosis workup add-ons: lactate, ketones, tox screen (ethanol, salicylate), CK, UA, LFTs", "78"),
        U(11, "Full metabolic acidosis sequence: AG → delta/delta → osmolar gap if toxic alcohol suspected → Winters → workup → treat cause", "84"),
        U(12, "Worked cases: AGMA with compensation, diarrhea with mixed AGMA + NAGMA, acute vs chronic respiratory disorders, metabolic alkalosis on the BMP", "81, 85, 113-114, 126-127, 141-144")
      ])
    ]
  });
})();
