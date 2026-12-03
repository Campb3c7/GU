/* Brain maps: Electrolytes K, Mg, Cl, Phos (Wireman), 166 slides. Facts are from the deck; anything else is marked
   (standard teaching). Doses appear only where the LOs ask for them. Map ids and box positions are progress keys:
   add boxes at the END of a kids list. */
(function () {
  "use strict";
  var N = BrainMaps.N;

  BrainMaps.lecture("gu-nephrology", {
    id: "electrolytes",
    title: "Electrolytes: K, Mg, Cl, Phos",
    short: "Electrolytes",
    by: "Wireman",
    slides: 166,
    maps: [

      /* ------------------------------------------------------------ whole lecture */
      {
        id: "big", title: "The whole lecture on one page", icon: "🧠", lo: ["All LOs"], layout: "spine",
        ask: "For any electrolyte: too much in, shifted, not cleared, or diluted? And what does it do to the heart and muscles?",
        center: "Every abnormal level has 3 explanations", centerI: "⚖️", centerS: "19-20",
        centerD: "High = too much ion, shift out of cells, or relative fluid loss. Low = depletion, shift into cells, or relative fluid gain. Fast changes cause worse symptoms; correct about as fast as it developed.",
        branches: [
          N("Where ions live", { i: "🧫", col: "gray", go: "compartments", s: "10-18" }),
          N("Potassium: regulation", { i: "🍌", col: "orange", go: "k-reg", s: "21-29" }),
          N("Hypokalemia", { i: "⬇️", col: "blue", go: "hypok", s: "30-49" }),
          N("Hyperkalemia", { i: "⬆️", col: "red", go: "hyperk", s: "50-65" }),
          N("Magnesium: the orphan + low Mg", { i: "🥜", col: "teal", go: "hypomg", s: "66-85" }),
          N("High Mg", { i: "💉", col: "violet", go: "hypermg", s: "86-96" }),
          N("Chloride", { i: "🧂", col: "gold", go: "chloride", s: "97-115" }),
          N("Phosphate: regulation", { i: "🦴", col: "green", go: "phos-reg", s: "116-123" }),
          N("Low phosphate", { i: "🔋", col: "pink", go: "hypophos", s: "124-144" }),
          N("High phosphate", { i: "🧱", col: "red", go: "hyperphos", s: "145-159" })
        ]
      },

      /* ------------------------------------------------------------ LO 1 compartments */
      {
        id: "compartments", title: "Where the ions live (and what a blood draw sees)", icon: "🧫", lo: ["LO 1"], layout: "tree",
        ask: "Draw it: which ions sit inside cells and which outside, and why is a serum level only a peek?",
        tree: N("Total body water ≈ 60% of weight", { i: "💧", d: "Less with more body fat.", s: "11, 13" }, [
          N("Intracellular: 2/3", { a: "inside", col: "orange", k: "key", l: ["K⁺", "Mg²⁺", "phosphate", "proteins"], s: "12-14" }),
          N("Extracellular: 1/3", { a: "outside", col: "blue", k: "key", l: ["Na⁺ (most abundant ECF cation)", "Cl⁻", "HCO₃⁻"], s: "2, 12-14" }, [
            N("Interstitial 4/5", { a: "split", s: "13" }),
            N("Plasma 1/5 = what we measure", { a: "split", k: "key", d: "A blood draw samples only the plasma: 1/5 of 1/3 of the body's water.", s: "15" })
          ]),
          N("Ordering", { a: "labs", col: "gold", d: "BMP: Na, K, Cl, CO₂ (bicarb), BUN, Cr, glucose ± Ca. CMP adds albumin, protein, LFTs. Mg and phos are SEPARATE orders. Urine electrolytes show whether the kidney is wasting or keeping (24-h more accurate than spot).", s: "16-18" })
        ])
      },

      /* ------------------------------------------------------------ LO 2-3 K regulation */
      {
        id: "k-reg", title: "Potassium: where it is and who controls it", icon: "🍌", lo: ["LO 2", "LO 3"], layout: "tree",
        ask: "98% of K is inside cells. What keeps it there, and how do the kidneys get rid of the rest?",
        tree: N("K⁺: the main intracellular cation", { i: "🍌", d: "98% inside cells, mostly muscle. From fruits and vegetables; ~90% absorbed passively in the small intestine. Serum 3.7-5.2.", s: "22-23" }, [
          N("Na-K-ATPase pump", { a: "holds K in", col: "orange", d: "3 Na out / 2 K in (standard teaching): sets the membrane potential for nerves and muscle and prevents cell swelling.", s: "26-28" }),
          N("Kidneys: 90% of excretion", { a: "removes it", col: "blue", d: "Reabsorbed in the PCT and loop of Henle, secreted in the DCT/collecting duct in exchange for Na. Always waste a minimum.", s: "24-25" }, [
            N("Adaptation", { a: "and", k: "key", d: "Eat more K → excrete more K. Intake alone rarely causes hyperkalemia unless it's sudden.", s: "24, 51" })
          ]),
          N("Aldosterone", { a: "signals", col: "violet", k: "key", d: "Keep Na, waste K.", s: "26" }),
          N("Shifts in and out of cells", { a: "moves it", col: "red", vs: true, s: "33, 53" }, [
            N("INTO cells (K falls)", { l: ["insulin", "β₂-agonists, catecholamines", "alkalosis"], s: "33" }),
            N("OUT of cells (K rises)", { l: ["acidosis (+0.7 per 0.1 pH drop)", "insulin deficiency", "β-blockers, digoxin", "cell breakdown"], s: "53" })
          ])
        ])
      },

      /* ------------------------------------------------------------ hypokalemia */
      {
        id: "hypok", title: "Hypokalemia (K < 3.5)", icon: "⬇️", lo: ["LO 4", "LO 5", "LO 6", "LO 7", "LO 8", "LO 9"], layout: "tree",
        ask: "Shift, gut or kidney? How low is dangerous, and why is K never pushed?",
        tree: N("K < 3.5 (critical < 2.5)", { i: "⬇️", s: "31" }, [
          N("Causes", { a: "why", col: "blue", s: "32-38" }, [
            N("Drugs: #1 in the US", { a: "1", k: "key", d: "Loop/thiazide diuretics, β₂-agonists, insulin, theophylline, caffeine.", s: "37-38" }),
            N("Shift into cells", { a: "2", l: ["insulin", "β-agonists / catecholamines", "alkalosis", "hypothermia", "periodic paralysis"], s: "33, 35" }),
            N("Gut / sweat loss", { a: "3", d: "Diarrhea is the top cause worldwide. Poor intake only adds to other causes.", s: "34" }),
            N("Kidney loss", { a: "4", l: ["diuretics", "Cushing, Conn (aldosterone)", "Gitelman, Bartter, Liddle"], s: "38" }),
            N("Low magnesium", { a: "5", k: "key", d: "Opens K channels → urine K loss; K won't correct until Mg does.", s: "36, 77" })
          ]),
          N("Symptoms (usually < 3.0)", { a: "shows", col: "orange", d: "< 3.0: N/V, constipation, weakness, cramps. < 2.5: hyporeflexia, rhabdo, confusion. < 2.0: flaccid paralysis, respiratory failure.", s: "39-40" }),
          N("ECG: flat wide T, U waves", { a: "heart", col: "red", k: "bad", d: "Long QT, ectopy → VT; worst in the elderly, heart disease, antiarrhythmics.", s: "41" }),
          N("Workup if unclear", { a: "find cause", col: "gold", d: "Urine K < 20 = non-renal (diarrhea); > 40 = renal (mineralocorticoid excess). Plus acid-base, Mg, ECG.", s: "42-43" }),
          N("Treat", { a: "fix", col: "green", k: "good", s: "44-48" }, [
            N("Mild 3.0-3.5: oral KCl", { a: "mild", d: "10-20 mEq 2-4×/day; 10 mEq raises K ~0.1. K bicarbonate if acidotic. Food: figs, avocado, potato, banana.", s: "45-46" }),
            N("Severe < 3.0 or symptoms: IV", { a: "severe", d: "KCl in saline by pump, NEVER > 10 mEq/h peripherally, never a push (KCl stops the heart); continuous ECG; recheck often.", s: "47-48" }),
            N("Always fix Mg; stop the culprit drug", { a: "and", s: "44" })
          ])
        ])
      },

      /* ------------------------------------------------------------ hyperkalemia */
      {
        id: "hyperk", title: "Hyperkalemia (K > 5.5)", icon: "⬆️", lo: ["LO 4", "LO 5", "LO 6", "LO 10", "LO 11"], layout: "tree",
        ask: "Is it real? What's the ECG ladder? Then the three pillars: stabilize, shift, remove.",
        tree: N("K > 5.5 (critical > 6.5)", { i: "⬆️", s: "51" }, [
          N("Is it real?", { a: "first", col: "gray", k: "key", d: "Pseudohyperkalemia is the most common cause overall: hemolyzed draw, tight tourniquet + fist clenching, old sample, very high platelets/WBCs. Repeat it.", s: "52, 58" }),
          N("True causes", { a: "why", col: "red", s: "53-55" }, [
            N("Kidney failure: #1 true cause", { a: "1", k: "key", s: "55" }),
            N("Drugs that block excretion", { a: "2", l: ["K-sparing diuretics (spironolactone, eplerenone, amiloride, triamterene)", "ACEi / ARB", "NSAIDs", "trimethoprim (Bactrim)", "heparin"], s: "55" }),
            N("Shift out", { a: "3", l: ["acidosis", "insulin deficiency", "β-blockers, digoxin", "tissue breakdown"], s: "53" }),
            N("Load", { a: "4", l: ["supplements", "old blood", "hemolysis", "tumor lysis"], s: "54" })
          ]),
          N("ECG ladder", { a: "heart", col: "orange", k: "bad", d: "> 6: peaked T → > 7.5: long PR, wide QRS → > 9: sine wave → VF/asystole. Symptoms (paresthesia, ascending weakness) start ~6.", s: "56-57" }),
          N("Severe: 3 pillars", { a: "treat", col: "green", s: "59-62" }, [
            N("1. Stabilize the heart: calcium", { a: "first", k: "good", d: "Calcium gluconate 10% 30 mL over 10 min, or calcium chloride 10% 10 mL (stronger, central line).", s: "60" }),
            N("2. Shift K into cells", { a: "then", d: "Regular insulin 10 units WITH glucose (D10 infusion or D50 first); albuterol 10 mg nebulized; ± bicarbonate.", s: "61" }),
            N("3. Remove K", { a: "then", d: "IV furosemide, GI binder (patiromer), dialysis (especially AKI/CKD).", s: "62" })
          ]),
          N("Mild + prevention", { a: "also", col: "blue", d: "Low-K diet, stop the cause (e.g. Septra), diuretic or binder. Check K within a week of starting/raising ACEi/ARB. ESRD: low-K diet, avoid fasting, IV dextrose if NPO.", s: "63-64" })
        ])
      },

      /* ------------------------------------------------------------ Mg + hypoMg */
      {
        id: "hypomg", title: "Magnesium the orphan, and hypomagnesemia", icon: "🥜", lo: ["LO 12", "LO 13", "LO 14", "LO 15", "LO 16", "LO 17", "LO 18", "LO 19", "LO 20", "LO 21"], layout: "tree",
        ask: "No hormone guards Mg. So what lowers it, and why do low K and low Ca refuse to fix until Mg is back?",
        tree: N("Mg: the \"orphan\"", { i: "🥜", d: "No hormone or enzyme directly controls it; bone stores take weeks to equilibrate. Kidney is the main regulator (mostly loop of Henle). From fiber foods: nuts, seeds, greens, legumes. Serum 1.5-2.5.", s: "67-70" }, [
          N("Low Mg < 1.5 (critical < 0.5)", { a: "if low", col: "teal", s: "72" }, [
            N("Causes", { a: "why", rail: true, s: "73-75" }, [
              N("Alcoholism", { d: "Poor diet, GI loss, renal wasting, ketoacidosis.", s: "73" }),
              N("Diarrhea, malabsorption (Crohn's, celiac)", { s: "73" }),
              N("Diabetes (glucose diuresis), elderly", { s: "74" }),
              N("Drugs: PPI > 1 yr, loop/thiazide, aminoglycosides, amphotericin B, cisplatin, cyclosporine", { s: "75" })
            ]),
            N("Low Mg → PTH resistance → low Ca", { a: "causes", k: "key", d: "And low vitamin D. Refractory until Mg is normal.", s: "76" }),
            N("Low Mg → renal K wasting → low K", { a: "causes", k: "key", d: "Refractory until Mg is normal.", s: "77" }),
            N("Symptoms + ECG", { a: "shows", k: "bad", d: "Weakness, tingling, cramps, seizures, arrhythmias. Long QT → TORSADES de pointes.", s: "78, 80" }),
            N("Workup", { a: "check", d: "Mg, Ca, K, kidney function; 24-h urine Mg > 30 mg/day = renal wasting; PTH, vitamin D.", s: "79" })
          ]),
          N("Treat", { a: "fix", col: "green", k: "good", s: "81-85" }, [
            N("Mild, chronic: oral", { a: "mild", d: "Sustained-release Mg (Slo-Mag, Mag-Delay, magnesium oxide), divided doses.", s: "81" }),
            N("Severe/symptomatic: IV Mg sulfate on a monitor", { a: "severe", d: "Unstable (torsades): 1-2 g IV over 2-15 min. Stable: 1-2 g over 5-60 min, then 4-8 g over 12-24 h.", s: "82-83" }),
            N("Renal failure: halve the dose, check before each", { a: "caution", k: "bad", s: "84" }),
            N("K-sparing diuretics help the kidney keep Mg", { a: "also", s: "85" })
          ])
        ])
      },

      /* ------------------------------------------------------------ hyperMg */
      {
        id: "hypermg", title: "Hypermagnesemia (Mg > 2.5)", icon: "💉", lo: ["LO 22", "LO 23", "LO 24"], layout: "tree",
        ask: "Mg acts like a calcium-channel blocker. What happens as it climbs, and how does GFR pick the treatment?",
        tree: N("Mg > 2.5: rare", { i: "💉", d: "The kidney dumps excess easily, so think kidney failure or a big Mg load.", s: "87" }, [
          N("Causes", { a: "why", col: "violet", l: ["renal insufficiency (#1)", "IV Mg for pre-eclampsia", "Epsom salts", "Mg laxatives / enemas / antacids (avoid in renal failure)"], s: "88-89" }),
          N("Blocks nerve + muscle + Ca channels", { a: "does", col: "red", k: "bad", s: "90-93" }, [
            N("4-6: nausea, flushing, lethargy, ↓ DTRs", { a: "1", s: "91" }, [
              N("6-10: absent DTRs, hypotension, bradycardia, low Ca, long PR/QRS/QT", { a: "2", k: "key", d: "Prolonged PR is the classic ECG answer; low Ca because Mg suppresses PTH.", s: "90, 92, 164" }, [
                N("> 10: paralysis, apnea, complete heart block, arrest", { a: "3", k: "bad", d: "Breathing usually fails before the heart.", s: "93" })
              ])
            ])
          ]),
          N("Treat by GFR", { a: "fix", col: "green", s: "94-95" }, [
            N("GFR > 45: stop Mg ± loop diuretic", { a: "normal", s: "94" }),
            N("GFR 15-45: stop Mg + IV saline + loop", { a: "impaired", s: "95" }),
            N("GFR < 15: IV calcium, then dialysis", { a: "severe", k: "key", s: "95" })
          ])
        ])
      },

      /* ------------------------------------------------------------ chloride */
      {
        id: "chloride", title: "Chloride", icon: "🧂", lo: ["LO 25", "LO 26", "LO 27", "LO 28"], layout: "tree",
        ask: "Chloride follows sodium and water. So what drops it, and what one thing usually raises it?",
        tree: N("Cl⁻: main ECF anion", { i: "🧂", d: "From salty food; 90% leaves in urine; reabsorbed in the proximal tubule alongside Na and water; part of gastric acid; helps balance pH. Normal 97-107. It's a concentration: fluid shifts move it.", s: "98-100" }, [
          N("Low < 97", { a: "if low", col: "blue", d: "Rarely alone (usually with low Na).", s: "102" }, [
            N("#1: volume loss", { a: "most common", k: "key", l: ["excess diuresis", "vomiting", "NG suction"], s: "102" }),
            N("Other causes", { a: "also", rail: true, s: "103-108" }, [
              N("GI: fistulas, burns", { s: "103" }),
              N("Kidney: diuretic abuse, salt-losing nephropathy, AIN, adrenal insufficiency", { s: "104" }),
              N("Dilution: CHF, cirrhosis, nephrotic, SIADH, water drinking, hypothyroid", { s: "105-106" }),
              N("Metabolic alkalosis; compensated resp acidosis", { s: "107" }),
              N("Genetic: cystic fibrosis, Bartter's", { k: "key", s: "107, 163" }),
              N("Drugs: loop/thiazide, steroids, ACTH, bicarbonate, laxatives", { s: "108" })
            ]),
            N("Treat: cause + stop diuretic + IV NS ± KCl", { a: "fix", k: "good", d: "Symptoms are nonspecific (dehydration, shallow breathing, twitching). Workup: BMP, pH, CO₂, osm, ABG, 24-h urine.", s: "109-111" })
          ]),
          N("High > 107", { a: "if high", col: "red", k: "key", d: "Usually too much IV normal saline: be mindful with fluids.", s: "113" })
        ])
      },

      /* ------------------------------------------------------------ phos regulation */
      {
        id: "phos-reg", title: "Phosphate: where it is and who controls it", icon: "🦴", lo: ["LO 29", "LO 30", "LO 31"], layout: "tree",
        ask: "Kidney, gut, bone; PTH, calcitriol, FGF23: who pushes phosphate which way?",
        tree: N("Phosphate", { i: "🦴", d: "Most abundant intracellular anion; 85% in bone + teeth bound to calcium. From processed food, soda and protein. Serum 2.5-4.5 (higher in kids).", s: "117-118" }, [
          N("Gut absorbs it", { a: "in", col: "green", d: "Calcitriol increases absorption; antacids (Al, Ca, Mg) and binders decrease it.", s: "118, 122" }),
          N("Kidney: main regulator", { a: "out", col: "blue", d: "Reabsorbed in the PCT; can keep nearly 100% when needed.", s: "121" }),
          N("Bone: in/out balance", { a: "store", col: "gray", s: "122" }),
          N("Hormones", { a: "controlled by", col: "violet", s: "123" }, [
            N("PTH", { a: "1", k: "key", d: "Pulls phos from bone, makes the kidney WASTE it, and stimulates calcitriol.", s: "123" }),
            N("Calcitriol", { a: "2", d: "More absorption from gut and bone.", s: "123" }),
            N("FGF23 (phosphatonin)", { a: "3", d: "Regulates bone turnover; lowers calcitriol (standard teaching: also makes the kidney excrete phos).", s: "123" })
          ])
        ])
      },

      /* ------------------------------------------------------------ hypophos */
      {
        id: "hypophos", title: "Hypophosphatemia (< 2.5 mg/dL)", icon: "🔋", lo: ["LO 32", "LO 33", "LO 34", "LO 35", "LO 36", "LO 37"], layout: "tree",
        ask: "No phosphate means no ATP. What pulls it into cells, what wastes it, and how far do you replace it?",
        tree: N("Phos < 2.5 (critical < 1)", { i: "🔋", s: "125" }, [
          N("Shift into cells", { a: "1", col: "orange", d: "Glycolysis uses phosphate to make ATP.", s: "126-128" }, [
            N("Insulin surges", { a: "e.g.", k: "key", d: "DKA treatment; REFEEDING the malnourished, alcoholic or anorexic (starvation itself doesn't lower it).", s: "127, 130" }),
            N("Respiratory alkalosis", { a: "e.g.", d: "Hyperventilation speeds glycolysis.", s: "128" }),
            N("Hungry bone", { a: "e.g.", d: "After parathyroidectomy.", s: "128" })
          ]),
          N("Less absorbed", { a: "2", col: "gold", d: "Poor intake + chronic diarrhea/malabsorption; heavy antacid or binder use; high-dose niacin.", s: "129, 131" }),
          N("Kidney wastes it", { a: "3", col: "blue", d: "Hyperparathyroidism, vitamin D deficiency (→ secondary HPT), Fanconi (myeloma), osmotic diuresis, IV iron.", s: "132-133" }),
          N("Dialysis/CRRT removes it", { a: "4", col: "gray", s: "134" }),
          N("Symptoms < 1: no ATP", { a: "does", col: "red", k: "bad", l: ["confusion → seizures, coma", "weak muscles, diaphragm (can't wean vent)", "rhabdo, hemolysis", "platelet + WBC dysfunction", "osteomalacia, rickets"], s: "135-137" }),
          N("Urine phos tells renal vs not", { a: "workup", col: "violet", d: "> 100 mg/day (24 h) or ≥ 5% (spot) = renal wasting; lower = appropriate kidney response.", s: "138-139" }),
          N("Treat by level", { a: "fix", col: "green", k: "good", s: "140-143" }, [
            N("Mild 2.0-2.5: treat the cause (e.g. vitamin D)", { a: "mild", s: "140, 162" }),
            N("Moderate 1.0-2.0: oral Na-K-phosphate", { a: "moderate", s: "141" }),
            N("Severe < 1: IV Na-phosphate", { a: "severe", d: "Careful: can precipitate with Ca → hypocalcemia, arrhythmias. Switch to PO at 1.5; stop at ≥ 2.0; fix Mg too.", s: "142-143" })
          ])
        ])
      },

      /* ------------------------------------------------------------ hyperphos */
      {
        id: "hyperphos", title: "Hyperphosphatemia (> 4.5 mg/dL)", icon: "🧱", lo: ["LO 38", "LO 39", "LO 40", "LO 41"], layout: "tree",
        ask: "What overwhelms the kidney's ability to clear phosphate, and why do the symptoms look like low calcium?",
        tree: N("Phos > 4.5", { i: "🧱", d: "Ask: what is overwhelming the kidney? Usually: the kidneys are failing.", s: "146-147" }, [
          N("Can't clear it", { a: "1", col: "red", k: "key", d: "Advanced CKD (GFR < 20) is #1; also AKI, hypoparathyroidism, acromegaly, bisphosphonates, vitamin D toxicity.", s: "148" }),
          N("Acute load", { a: "2", col: "orange", d: "Exogenous: phosphate enemas/laxatives, IV phosphate, vitamin D toxicity. Endogenous: massive cell breakdown (tumor lysis, rhabdo, hemolysis; standard teaching examples).", s: "149" }),
          N("Shift out: metabolic acidosis", { a: "3", col: "violet", d: "Slower glycolysis leaves phosphate sitting in the ECF.", s: "150" }),
          N("Pseudo (lab interference)", { a: "4", col: "gray", d: "Myeloma/high globulins, high lipids or bilirubin; amphotericin B, heparin, tPA.", s: "151" }),
          N("Phos binds Ca → hypocalcemia", { a: "so", col: "blue", k: "bad", d: "Also lowers vitamin D; long-term, calcium phosphate deposits in tissues.", s: "152" }, [
            N("Symptoms = low Ca", { a: "shows", l: ["cramps, tetany", "Chvostek (tap facial nerve)", "Trousseau (BP cuff → carpal spasm)", "hyperreflexia, perioral tingling"], s: "153-154" })
          ]),
          N("Treat", { a: "fix", col: "green", k: "good", s: "156-158" }, [
            N("Acute + kidneys OK: saline", { a: "acute", d: "Resolves in hours; dialysis if kidneys impaired.", s: "156" }),
            N("Chronic CKD: low-phos diet → binder WITH meals", { a: "chronic", d: "Sevelamer preferred (no calcium); calcium carbonate/acetate if also hypocalcemic, but avoid hypercalcemia.", s: "157-158" })
          ])
        ])
      }
    ]
  });
})();
