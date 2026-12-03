/* Brain maps: Acid-Base (Lark), 145 handout pages (text only, no slide pictures). Facts are from the handout;
   picture-only pages were summarized with standard teaching. Map ids and box positions are progress keys:
   add boxes at the END of a kids list. */
(function () {
  "use strict";
  var N = BrainMaps.N;

  BrainMaps.lecture("gu-nephrology", {
    id: "acid-base",
    title: "Acid-Base",
    short: "Acid-Base",
    by: "Lark",
    slides: 145,
    maps: [

      /* ------------------------------------------------------------ whole lecture */
      {
        id: "big", title: "The whole lecture on one page", icon: "🧠", lo: ["All LOs"], layout: "spine",
        ask: "Lungs move CO₂, kidneys move HCO₃. Which one broke, and how is the other one covering?",
        center: "pH 7.4", centerI: "⚖️", centerS: "2-4, 21",
        centerD: "Three numbers tell the whole story: pH (acid or base?), pCO₂ = the lungs = acid (normal 40), HCO₃ = the kidneys = base (normal 24).",
        branches: [
          N("How the body holds 7.4", { i: "🛡️", col: "teal", go: "systems", l: ["buffers (seconds)", "lungs (minutes)", "kidneys (hours-days)"], s: "7-19" }),
          N("CO₂ is an acid in disguise", { i: "🫧", col: "gray", go: "co2", s: "5, 9-13, 17" }),
          N("Too acid / too basic: what it does", { i: "🤒", col: "pink", go: "symptoms", s: "20, 39-41, 107-108" }),
          N("Read any gas in 3 steps", { i: "🔢", col: "blue", go: "read", s: "21-34, 131-139" }),
          N("Metabolic acidosis → anion gap", { i: "🧪", col: "red", go: "metacid", s: "35-51, 69-87" }),
          N("Metabolic alkalosis", { i: "🧂", col: "orange", go: "malk", s: "88-105" }),
          N("Respiratory acidosis", { i: "🫁", col: "violet", go: "racid", s: "106-119" }),
          N("Respiratory alkalosis", { i: "💨", col: "green", go: "ralk", s: "120-129" }),
          N("Compensation formulas", { i: "🧮", col: "gold", go: "comp", s: "33, 80, 100-101, 112-115, 125-128, 136-138" })
        ]
      },

      /* ------------------------------------------------------------ LO 1 systems */
      {
        id: "systems", title: "Three systems keep pH at 7.4", icon: "🛡️", lo: ["LO 1"], layout: "tree",
        ask: "Metabolism makes acid all day. Which three systems neutralize it, and how fast is each?",
        tree: N("Metabolism makes LOTS of acid", { i: "🔥", d: "Carbonic (CO₂), lactic, keto, and sulfuric/phosphoric/uric acids from protein. The body keeps a reserve of HCO₃ (20:1 HCO₃ to carbonic acid) so blood stays slightly basic at 7.4.", s: "4, 16, 19" }, [
          N("1. Buffers: first line", { a: "seconds", col: "teal", d: "Intra- and extracellular: proteins (hemoglobin), phosphate, bicarbonate. HCO₃ is the primary base in the body.", s: "8, 18" }),
          N("2. Lungs: breathe out CO₂", { a: "minutes", col: "violet", go: "co2", d: "Faster breathing blows off CO₂ (pH ↑); slower breathing keeps it (pH ↓).", s: "13-14" }),
          N("3. Kidneys: keep and make HCO₃, dump H⁺", { a: "hours-days", col: "blue", s: "15" }, [
            N("Proximal tubule reabsorbs HCO₃", { a: "1", d: "So bicarb isn't urinated out.", s: "15" }),
            N("Make new HCO₃", { a: "2", s: "15" }),
            N("Excrete H⁺", { a: "3", d: "By ATP proton pump and ammoniagenesis (NH₃ + H⁺ → NH₄⁺, urinated out).", s: "15" }, [
              N("Normal urine pH ≈ 5.5 (acidic)", { a: "so", k: "key", s: "15" })
            ])
          ]),
          N("pH < 7.2 is deadly", { a: "if they fail", col: "red", k: "bad", d: "Panic values: pH < 7.2 or > 7.6; pCO₂ < 20 or > 70; HCO₃ < 10 or > 40.", s: "16, 27" })
        ])
      },

      /* ------------------------------------------------------------ LO 1 CO2 */
      {
        id: "co2", title: "Why CO₂ makes blood acidic", icon: "🫧", lo: ["LO 1"], layout: "tree",
        ask: "CO₂ isn't an acid. So how does holding your breath drop the pH?",
        tree: N("Cells make CO₂", { i: "🔥", s: "9" }, [
          N("CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻", { a: "in the RBC", col: "gray", k: "key", d: "Carbonic anhydrase speeds step 1; carbonic acid is weak and splits fast. The reaction is reversible: one of the most important parts of acid-base balance.", s: "5-6, 9, 17" }, [
            N("H⁺ lowers pH", { a: "so", k: "bad", s: "17" }),
            N("HCO₃ leaves RBC for plasma (chloride shift)", { a: "and", d: "Plasma is the HCO₃ reservoir; the RBC is where CO₂ is converted.", s: "9-10" })
          ]),
          N("How CO₂ rides to the lungs", { a: "carried as", col: "blue", rail: true, s: "11-12" }, [
            N("75% as plasma HCO₃", { s: "11" }),
            N("20% on hemoglobin (carbamino-Hb)", { d: "Binds best when deoxygenated; high O₂ in the lungs releases it (Haldane effect).", s: "12" }),
            N("5% dissolved = the pCO₂ on a gas", { k: "key", s: "11" })
          ]),
          N("Lungs' job: BREATHE OUT CO₂", { a: "then", col: "violet", s: "13" }, [
            N("Don't exhale → CO₂ builds → acidosis", { a: "if not", k: "bad", go: "racid", s: "13" })
          ])
        ])
      },

      /* ------------------------------------------------------------ LO 2 symptoms */
      {
        id: "symptoms", title: "What acidemia and alkalemia do to the body", icon: "🤒", lo: ["LO 2"], layout: "tree",
        ask: "Name what each extreme does to the brain, heart, vessels and potassium.",
        tree: N("pH off target", { i: "⚖️", s: "20" }, [
          N("Acidosis (pH < 7.4)", { a: "too acid", col: "red", s: "20, 39-41" }, [
            N("Brain: confusion, coma", { a: "1", d: "In respiratory acidosis, high CO₂ dilates cerebral vessels → ↑ ICP.", s: "20, 108" }),
            N("Heart: weak squeeze (pH < 7.2)", { a: "2", d: "↓ cardiac output, arrhythmias, hypotension; catecholamines bind less, so pressors may fail.", s: "41" }),
            N("Lungs: tachypnea / Kussmaul", { a: "3", d: "Compensation: blowing off CO₂ raises pH. Often the first sign of critical illness.", s: "39-40" }),
            N("Hyperkalemia", { a: "4", k: "key", d: "Cells take in H⁺ and push out K⁺ to stay electroneutral: K rises ~0.6 per 0.1 drop in pH.", s: "41" }),
            N("Vessels: systemic vasodilation, pulmonary vasoconstriction", { a: "5", s: "20, 41" })
          ]),
          N("Alkalosis (pH > 7.4)", { a: "too basic", col: "blue", s: "20" }, [
            N("Brain: cerebral vasoconstriction → confusion, HA, seizures", { a: "1", s: "20" }),
            N("Muscles: tetany, spasms", { a: "2", s: "20" }),
            N("Heart: contractility ↑ then fails > 7.7; refractory V-arrhythmias", { a: "3", k: "bad", s: "20" }),
            N("Lungs: hypoventilation", { a: "4", s: "20" }),
            N("Hypokalemia", { a: "5", k: "key", d: "K moves into cells as H⁺ comes out.", s: "93" })
          ])
        ])
      },

      /* ------------------------------------------------------------ LO 7 read */
      {
        id: "read", title: "Reading any blood gas in 3 steps", icon: "🔢", lo: ["LO 7"], layout: "tree",
        ask: "Given a gas and a BMP, how do you name the primary disorder and check for a second one?",
        tree: N("Order 2 tests", { i: "🧪", d: "1) ABG or VBG: pH + pCO₂ (dissolved). 2) BMP: HCO₃ (the BMP \"CO₂\" IS bicarb) + the anion gap pieces. The BMP bicarb is more accurate; the gas calculates its own.", s: "22-25" }, [
          N("Step 1: pH", { a: "then", col: "blue", d: "< 7.4 acidosis, > 7.4 alkalosis. A VBG pH runs a little lower (pCO₂ a little higher); ABG is more reliable.", s: "26, 132" }, [
            N("Step 2: which value moved with it?", { a: "then", col: "violet", s: "133-134", j: N("Step 3: compensation", { a: "then", col: "gold", go: "comp", d: "The OTHER system corrects, never overcorrects. Measured ≠ predicted (± 2) = a second disorder.", s: "30, 33, 135" }, [
              N("Metabolic acidosis only: anion gap", { a: "plus", go: "metacid", d: "AG high → delta/delta and osmolar gap.", s: "131" }, [
                N("Treat the underlying cause", { a: "finally", k: "good", s: "34" })
              ])
            ]) }, [
              N("HCO₃ SAME direction as pH = metabolic", { a: "if", k: "key", d: "Low/low = metabolic acidosis; high/high = metabolic alkalosis.", s: "133-134" }),
              N("pCO₂ OPPOSITE direction to pH = respiratory", { a: "if", k: "key", d: "High pCO₂ + low pH = respiratory acidosis; low pCO₂ + high pH = respiratory alkalosis.", s: "133-134" })
            ])
          ]),
          N("Rule of 4s", { a: "know the normals", col: "gray", k: "num", d: "Na 140, Cl 104, HCO₃ 24, pH 7.4, pCO₂ 40, K 4, PO₄ 4, albumin 4.", s: "139" })
        ])
      },

      /* ------------------------------------------------------------ LO 3, 5 metabolic acidosis */
      {
        id: "metacid", title: "Metabolic acidosis: gap or no gap", icon: "🧪", lo: ["LO 3", "LO 5", "LO 7"], layout: "tree",
        ask: "pH low, HCO₃ low. How does the anion gap split the causes, and what do you check next?",
        tree: N("pH < 7.4 + HCO₃ < 24", { i: "🧪", d: "Gain of acid, or loss of HCO₃. Symptoms: HA, N/V, abdominal pain, weakness, dyspnea, confusion, tachypnea.", s: "36-39" }, [
          N("Anion gap = Na − (Cl + HCO₃)", { a: "calculate", col: "gold", k: "key", d: "Only for metabolic acidosis. Normal 8-12. Low albumin falsely lowers it: add 2.5 per 1 g/dL below 4 (myeloma can lower it too).", s: "43, 48-49" }, [
            N("AG > 12 = AGMA", { a: "high", col: "red", go: "agma", d: "Extra unmeasured anions (ketones, lactate, toxins, phosphates/sulfates).", s: "45-46, 49" }, [
              N("Delta/delta = (AG − 12) / (24 − HCO₃)", { a: "then", k: "key", d: "< 1 = AGMA + NAGMA; 1-2 = pure AGMA; > 2 = AGMA + metabolic alkalosis.", s: "67" }),
              N("Toxic alcohol? Osmolar gap", { a: "if", go: "toxins", d: "Measured − calculated osm (2Na + glucose/18 + BUN/2.8 + EtOH/4.6). > 10 = unmeasured osmoles like methanol, ethylene glycol.", s: "65-66" })
            ]),
            N("AG 8-12 = NAGMA (hyperchloremic)", { a: "normal", col: "blue", go: "nagma", d: "Lost HCO₃ is replaced by Cl, so chloride is high.", s: "45, 69" })
          ]),
          N("Winters: predicted pCO₂ = 1.5 × HCO₃ + 8 ± 2", { a: "check", col: "violet", go: "comp", d: "Shortcut: pCO₂ ≈ the two digits after 7. in the pH.", s: "80-82" }),
          N("An unexplained AGMA can KILL: investigate", { a: "never forget", col: "red", k: "bad", s: "68" })
        ])
      },

      /* ------------------------------------------------------------ AGMA causes */
      {
        id: "agma", title: "AGMA causes: MUDPILES and GOLDMARK", icon: "💀", lo: ["LO 5", "LO 6"], layout: "spine",
        ask: "Which unmeasured anion is behind each cause of a high anion gap?",
        center: "Anion gap > 12", centerI: "🧪", centerS: "46, 50-51",
        centerD: "Order lactate, serum ketones, ethanol and a tox screen to find which unmeasured anion it is.",
        branches: [
          N("Ketoacidosis", { i: "🍬", col: "orange", d: "β-hydroxybutyrate from fat breakdown: diabetic, alcoholic or starvation.", s: "46, 50" }),
          N("Lactic acidosis", { i: "🏃", col: "red", go: "lactic", d: "Usually lactate > 4.", s: "50, 52" }),
          N("Uremia / renal failure", { i: "🫘", col: "blue", d: "Failing kidneys can't excrete phosphates and sulfates.", s: "46, 50" }),
          N("Methanol", { i: "🪟", col: "violet", go: "toxins", d: "→ formic acid.", s: "46, 50" }),
          N("Ethylene glycol", { i: "🧊", col: "teal", go: "toxins", d: "Antifreeze, brake fluid → glycolic and oxalic acid.", s: "46, 50" }),
          N("Propylene glycol", { i: "💉", col: "gray", d: "In IV lorazepam, diazepam, phenytoin, etomidate, esmolol.", s: "50-51" }),
          N("Salicylates", { i: "💊", col: "pink", go: "toxins", s: "50, 58" }),
          N("Iron, isoniazid", { i: "⚙️", col: "gray", s: "50" }),
          N("Oxoproline", { i: "🧾", col: "gold", d: "Chronic acetaminophen use (the O in GOLDMARK).", s: "51" }),
          N("D-lactate", { i: "🦠", col: "green", d: "Gut bacteria ferment undigested carbs: short bowel syndrome.", s: "51, 56" })
        ]
      },

      /* ------------------------------------------------------------ lactic */
      {
        id: "lactic", title: "Lactic acidosis", icon: "🏃", lo: ["LO 5", "LO 6"], layout: "tree",
        ask: "Why does lactate build up, and what does a lactate that won't clear tell you?",
        tree: N("Pyruvate → lactate instead of Krebs", { i: "⚙️", d: "Made in RBCs and muscle; cleared mostly by the liver (70%), also the kidney. High > 2, very concerning > 4.", s: "52-53" }, [
          N("Type A: hypoperfusion / hypoxia", { a: "too little O₂", col: "red", s: "54" }, [
            N("Global", { a: "e.g.", l: ["shock", "cardiac arrest", "seizure", "severe anemia", "hypoxemia"], s: "54" }),
            N("Regional: ischemic limb or bowel", { a: "e.g.", k: "bad", d: "Lactate that won't clear with fluids = something is dying. Clues: pain out of proportion (bowel), the 6 Ps (limb).", s: "53-55" })
          ]),
          N("Type B: cells can't use O₂ / can't clear lactate", { a: "O₂ OK", col: "orange", rail: true, s: "54" }, [
            N("Liver failure", { s: "52, 54" }),
            N("Thiamine deficiency", { d: "Pyruvate dehydrogenase needs thiamine. Alcohol, gastric bypass, malnutrition, TPN. Always give thiamine BEFORE glucose.", s: "57" }),
            N("Lymphoma / leukemia", { s: "54" }),
            N("Drugs: β₂-agonists, metformin, APAP, NRTIs, propofol, nitroprusside", { s: "54" }),
            N("Alcohols, cyanide, CO, iron, cocaine, amphetamines", { s: "54" })
          ])
        ])
      },

      /* ------------------------------------------------------------ LO 6 toxins */
      {
        id: "toxins", title: "Toxins that cause an AGMA", icon: "☠️", lo: ["LO 6"], layout: "tree",
        ask: "For each poison: how does it make acid, how do you spot it, and what is the emergent fix?",
        tree: N("Poison → acid", { i: "☠️", s: "58-65" }, [
          N("Block oxygen use", { a: "lactic", col: "red", s: "60-61" }, [
            N("Carbon monoxide", { a: "1", d: "Exhaust, fire, bad heaters. Binds Hb 250× > O₂ → carboxyhemoglobin. Dx CO-oximetry. Tx 100% O₂ by non-rebreather or HFNC, ± hyperbaric.", s: "60" }),
            N("Cyanide", { a: "2", d: "House fires (plastics), nitroprusside, fruit pits, poorly processed cassava. Blocks oxidative phosphorylation: hypoxic cells despite good O₂. Cherry-red skin, bitter almond odor. Tx hydroxocobalamin.", s: "61-62" })
          ]),
          N("Alcohol dehydrogenase makes the toxin", { a: "toxic alcohols", col: "violet", s: "63-65" }, [
            N("Methanol", { a: "1", d: "Windshield fluid, paint remover, bootleg alcohol. → formaldehyde → formic acid. 6-24 h delay. Triad: vision loss (\"snowfield\"), CNS depression, AGMA.", s: "63" }),
            N("Ethylene glycol", { a: "2", d: "Sweet antifreeze. Looks drunk. → oxalic acid binds Ca: hypocalcemia + calcium oxalate crystals in urine → AKI.", s: "64" }),
            N("Tx: fomepizole or ethanol ± HD", { a: "both", k: "good", d: "They compete for alcohol dehydrogenase so less toxin is made.", s: "63-64" }),
            N("Clue: high osmolar gap", { a: "spot", k: "key", d: "Early, before the alcohol becomes acid; as it's metabolized the osmolar gap falls and the anion gap rises.", s: "65-66" })
          ]),
          N("Salicylates (aspirin, Pepto-Bismol, wintergreen)", { a: "mixed", col: "pink", s: "58-59" }, [
            N("First: respiratory alkalosis", { a: "1", d: "Stimulates the medullary respiratory center.", s: "58" }, [
              N("Then: AGMA", { a: "2", d: "Mitochondrial block → lactate, plus ketones and inorganic acids. Tinnitus, hyperthermia, N/V, confusion.", s: "58" })
            ]),
            N("Tx", { a: "fix", k: "good", l: ["charcoal if < 2 h", "IV NaHCO₃ to urine pH > 7.5", "dextrose if AMS (brain can be hypoglycemic)", "watch K", "HD if no better"], s: "58-59" })
          ])
        ])
      },

      /* ------------------------------------------------------------ NAGMA */
      {
        id: "nagma", title: "Non-gap acidosis and RTA", icon: "💧", lo: ["LO 5", "LO 7"], layout: "tree",
        ask: "The gap is normal. Is the bicarb leaking out the gut or the kidney?",
        tree: N("NAGMA: AG 8-12, Cl high", { i: "💧", d: "DURHAAM: Diarrhea, Ureteral diversion, RTA, Hyperalimentation (TPN), Acetazolamide, Addison's, (Misc: saline).", s: "69-71" }, [
          N("Lose HCO₃ from the gut", { a: "GI", col: "orange", l: ["diarrhea, high-output ileostomy", "ureterosigmoidostomy (colon trades Cl for HCO₃)", "pancreatic / biliary fistula"], s: "69" }),
          N("Kidney can't dump H⁺ / keep HCO₃", { a: "renal", col: "blue", s: "69, 75" }, [
            N("RTA: tubules broken, GFR preserved", { a: "e.g.", s: "75-76" }, [
              N("Type 1 distal", { a: "1", d: "Can't excrete H⁺; urine pH > 5.5; low K; stones (standard teaching).", s: "75-76" }),
              N("Type 2 proximal", { a: "2", d: "Can't reabsorb HCO₃ → bicarb in urine; low K.", s: "75-76" }),
              N("Type 4", { a: "4", d: "Low aldosterone or resistance → HYPERkalemia.", s: "75-76" })
            ]),
            N("Early CKD", { a: "or", s: "69" })
          ]),
          N("Too much chloride", { a: "drugs", col: "red", s: "70-74" }, [
            N("Normal saline", { a: "1", k: "key", d: "154 Cl is far above plasma; the body drops HCO₃ to stay electroneutral. Hyperchloremia also constricts renal vessels → AKI. LR and Plasmalyte cause less.", s: "72-74" }),
            N("Acetazolamide, cholestyramine, TPN", { a: "2", d: "Acetazolamide blocks carbonic anhydrase so HCO₃ isn't reabsorbed; cholestyramine and TPN load chloride.", s: "70" })
          ]),
          N("GI or kidney? Urine anion gap", { a: "tell apart", col: "gold", k: "key", d: "(UNa + UK) − UCl. Positive = renal loss (RTA); negative = GI loss (diarrhea).", s: "77" })
        ])
      },

      /* ------------------------------------------------------------ LO 4 metabolic alkalosis */
      {
        id: "malk", title: "Metabolic alkalosis: saline-responsive or not", icon: "🧂", lo: ["LO 3", "LO 4"], layout: "tree",
        ask: "High pH, high HCO₃. How does the urine chloride decide whether saline will fix it?",
        tree: N("pH > 7.4 + HCO₃ > 24", { i: "🧂", d: "Lose H⁺, gain HCO₃, or compensation for chronic respiratory acidosis (COPD). Labs: often low K, low Cl, ± high Ca, low Mg/PO₄.", s: "89, 97" }, [
          N("Urine Cl < 10: saline-RESPONSIVE", { a: "check urine Cl", col: "blue", s: "90-92, 97" }, [
            N("Causes", { a: "from", rail: true, s: "90-92" }, [
              N("Vomiting / NG suction (lose HCl)", { s: "90" }),
              N("Loop + thiazide diuretics", { s: "90" }),
              N("Volume depletion (\"contraction\")", { d: "Lose Na/Cl fluid but keep HCO₃, so its concentration rises; RAAS reabsorbs NaHCO₃.", s: "90-91" }),
              N("Post-hypercapnia, laxatives, CF sweat", { s: "92" })
            ]),
            N("Looks DRY → 0.9% saline + fix K, Mg, PO₄", { a: "treat", k: "good", d: "Without chloride the kidney can't excrete HCO₃; giving Cl lets it. Post-hypercapnic alkalosis corrects itself.", s: "91, 98" })
          ]),
          N("Urine Cl > 30: saline-UNRESPONSIVE", { a: "check urine Cl", col: "orange", s: "93-97" }, [
            N("Causes", { a: "from", rail: true, s: "93-96" }, [
              N("Severe hypokalemia (K < 2)", { d: "K shifts into cells, H⁺ out; kidney secretes H⁺ to save K. Always check Mg.", s: "93" }),
              N("Exogenous alkali", { d: "Calcium carbonate (milk-alkali: high Ca + alkalosis + AKI), bicarb tabs, citrate in massive transfusion, acetate in TPN.", s: "94-95" }),
              N("Mineralocorticoid excess", { d: "Primary/secondary hyperaldosteronism, Cushing, fludrocortisone, black licorice: Na in, K + H⁺ out, high BP, may look overloaded. Check renin + aldosterone.", s: "96-97" })
            ]),
            N("Treat the cause, replete K/Mg, stop calcium", { a: "treat", k: "good", d: "Overloaded? Acetazolamide makes the kidney dump HCO₃.", s: "99" })
          ]),
          N("Weak compensation: pCO₂ = 40 + 0.7 × (HCO₃ − 24)", { a: "lungs", col: "gold", d: "You can only hypoventilate until hypoxia drives breathing again.", s: "100-101" })
        ])
      },

      /* ------------------------------------------------------------ resp acidosis */
      {
        id: "racid", title: "Respiratory acidosis", icon: "🫁", lo: ["LO 3", "LO 7"], layout: "tree",
        ask: "Anywhere from brainstem to alveolus can trap CO₂. Where, and how do acute and chronic look different?",
        tree: N("Can't exhale CO₂", { i: "🫁", d: "pH < 7.4 + pCO₂ > 40 (hypercapnia). Tachypnea first, then confusion, agitation, somnolence, coma. Only a gas shows pCO₂.", s: "107" }, [
          N("Causes along the breathing path", { a: "from", col: "violet", rail: true, s: "109-111" }, [
            N("Drive: opioids, EtOH, benzos; brainstem lesion", { s: "109" }),
            N("Nerves/muscle: cord injury, GBS, phrenic, ALS, MS, NMJ, myopathy", { s: "109-110" }),
            N("Airways: COPD, asthma, foreign body, angioedema, epiglottitis", { s: "109-110" }),
            N("Lungs: pneumonia, PTX, edema, effusion, PE, ILD", { s: "110" }),
            N("Wall/other: kyphoscoliosis, obesity hypoventilation, OSA, hypothyroid, low K/PO₄", { s: "110" })
          ]),
          N("Body effects", { a: "so", col: "red", k: "bad", d: "CO₂ dilates brain vessels → ↑ ICP; acidosis weakens the heart → hypotension; hyperkalemia.", s: "108" }),
          N("Kidneys keep HCO₃", { a: "compensate", col: "gold", vs: true, s: "112-116" }, [
            N("Acute: +1 HCO₃ per 10 pCO₂", { d: "pH still clearly acidotic.", s: "112-113" }),
            N("Chronic: +4 per 10", { d: "Over days; pH near normal. COPD retainers carry a high BMP bicarb (e.g. 34-35).", s: "112, 114, 116-117" })
          ]),
          N("Treat cause + BiPAP, repeat gas", { a: "treat", col: "green", k: "good", s: "119" })
        ])
      },

      /* ------------------------------------------------------------ resp alkalosis */
      {
        id: "ralk", title: "Respiratory alkalosis", icon: "💨", lo: ["LO 3", "LO 7"], layout: "tree",
        ask: "Someone is blowing off CO₂. What's driving the breathing, and what do you check first?",
        tree: N("Hyperventilation", { i: "💨", d: "pH > 7.4 + pCO₂ < 40. Kidneys compensate by excreting HCO₃.", s: "121" }, [
          N("ALWAYS check O₂ first", { a: "first", col: "gold", k: "key", s: "124" }, [
            N("SpO₂ < 90%: hypoxic", { a: "if low", d: "Look in the lungs: CXR, CT chest.", s: "124" }),
            N("Not hypoxic", { a: "if normal", d: "Look for pain, anxiety, toxins.", s: "124" })
          ]),
          N("Causes", { a: "from", col: "green", rail: true, s: "122-123" }, [
            N("Lung: pneumonia, PE, CHF, asthma, ILD", { d: "CXR, BNP, D-dimer, CTA.", s: "122" }),
            N("Brain: meningitis, TBI, tumor, stroke", { d: "LP, CT, MRI.", s: "122" }),
            N("Metabolic: thyrotoxicosis, pregnancy, cirrhosis, sepsis", { d: "Progesterone drives breathing in pregnancy.", s: "122" }),
            N("Toxins: salicylates, β-agonists, alcohol withdrawal", { s: "123" }),
            N("Anxiety, pain, high altitude", { s: "123" })
          ]),
          N("Kidneys dump HCO₃", { a: "compensate", col: "gold", vs: true, s: "125-128" }, [
            N("Acute: −2 HCO₃ per 10 pCO₂", { d: "E.g. pneumonia 8 h: pH 7.55, pCO₂ 25, HCO₃ 21.", s: "125-126" }),
            N("Chronic: −4 per 10", { d: "E.g. stable cirrhosis: pH 7.48, pCO₂ 30, HCO₃ 21.", s: "125, 127" })
          ]),
          N("Treat the underlying problem", { a: "treat", k: "good", s: "129" })
        ])
      },

      /* ------------------------------------------------------------ compensation */
      {
        id: "comp", title: "Compensation: expected vs measured", icon: "🧮", lo: ["LO 7"], layout: "tree",
        ask: "For each primary disorder, what should the other value be, and what does a miss mean?",
        tree: N("Compensation = the OTHER system", { i: "🧮", d: "Metabolic problem → lungs change pCO₂. Respiratory problem → kidneys change HCO₃. Never overcorrects. Allow ± 2.", s: "30, 33" }, [
          N("Metabolic primary → predict pCO₂", { a: "lungs", col: "red", s: "136" }, [
            N("Acidosis: 1.5 × HCO₃ + 8 (Winters)", { a: "1", s: "80" }),
            N("Alkalosis: 40 + 0.7 × (HCO₃ − 24)", { a: "2", s: "100" }),
            N("Measured pCO₂ too HIGH = + resp acidosis; too LOW = + resp alkalosis", { a: "miss", k: "key", s: "80, 101" })
          ]),
          N("Respiratory primary → predict HCO₃", { a: "kidneys", col: "blue", s: "137-138" }, [
            N("Acidosis: +1 acute / +4 chronic per 10", { a: "1", s: "115" }),
            N("Alkalosis: −2 acute / −4 chronic per 10", { a: "2", s: "128" }),
            N("Measured HCO₃ too HIGH = + met alkalosis; too LOW = + met acidosis", { a: "miss", k: "key", s: "115, 128" })
          ]),
          N("Worked: 80 y diarrhea + fever", { a: "example", col: "gray", k: "case", d: "pH 7.29, pCO₂ 30, HCO₃ 14, Na 128, Cl 94. Winters 29 ≈ 30 ✓. AG 20 → AGMA. Delta/delta 8/10 = 0.8 → plus a NAGMA.", s: "85" })
        ])
      }
    ]
  });
})();
