/* Brain maps: AKI & CKD Part I (Gulczinski), normal renal physiology, 57 slides, 7 LOs. Facts are from the deck;
   anything else is marked "(standard teaching)". Map ids and box positions are progress keys: add boxes at the END. */
(function () {
  "use strict";
  var N = BrainMaps.N;

  BrainMaps.lecture("gu-nephrology", {
    id: "aki-part-1",
    title: "AKI Part I: Renal physiology",
    short: "AKI Part I",
    by: "Gulczinski",
    slides: 57,
    maps: [

      /* ------------------------------------------------------------ whole lecture */
      {
        id: "big", title: "The whole lecture on one page", icon: "🧠", lo: ["All LOs"], layout: "tree",
        ask: "What does a healthy kidney do, minute by minute, and which of those jobs show up on the labs when it fails?",
        tree: N("The normal kidney in one story", { i: "🫘", d: "Part I is the physiology that Parts II-IV break. Each box is a job; each ↗ map shows how it works and what fails.", s: "2-3" }, [
          N("Blood arrives: 20-25% of cardiac output", { i: "🩸", a: "it starts when", go: "flow", d: "Most of it is there to be cleaned, not to feed the kidney. The kidney holds that flow steady itself (autoregulation, JGA, prostaglandins).", s: "28-34" }, [
            N("Glomerulus filters ~125 mL/min", { i: "🫧", a: "then the", go: "glomerulus", d: "A high-pressure bed between two arterioles. Afferent and efferent tone set the pressure and so the GFR.", s: "4-7" }, [
              N("Tubule reabsorbs + secretes", { i: "🔄", a: "the filtrate enters the", go: "segments", d: "~124 of every 125 mL is taken back; each segment has its own job, and each diuretic blocks one of them.", s: "8-23" }, [
                N("Hormones fine-tune it", { i: "🎛️", a: "and", vs: true, s: "24-27" }, [
                  N("ADH: water", { col: "teal", go: "adh", d: "Aquaporin-2 channels in the collecting duct.", s: "24-26" }),
                  N("Aldosterone: Na⁺ in, K⁺ out", { col: "orange", go: "adh", d: "Late distal tubule + collecting duct.", s: "22, 27" })
                ]),
                N("~1 mL/min becomes urine (~60 mL/h)", { i: "💧", a: "so only", k: "key", s: "10" })
              ])
            ])
          ]),
          N("Other jobs", { i: "🛠️", a: "plus", rail: true, s: "36-46" }, [
            N("Acid-base: keep HCO₃⁻, dump H⁺", { go: "wastes", s: "36-37" }),
            N("Clear wastes: urea, creatinine, uric acid, drugs", { go: "wastes", s: "38-41" }),
            N("Endocrine: renin, EPO, active vitamin D", { go: "endocrine", s: "42-46" })
          ]),
          N("How we measure it: creatinine → eGFR / CrCl", { i: "📏", a: "and to check it", go: "measure", k: "key", d: "Race-free 2021 CKD-EPI eGFR for staging; CrCl (Cockcroft-Gault) still doses some drugs. Creatinine only tells the truth at steady state.", s: "47-57" }),
          N("When function falls", { i: "📈", a: "if it fails", k: "bad", l: ["urea ↑", "creatinine ↑", "phosphorus ↑", "potassium ↑"], d: "Exactly the things the kidney should be clearing.", s: "2" })
        ])
      },

      /* ------------------------------------------------------------ LO 1 glomerulus */
      {
        id: "glomerulus", title: "The glomerulus and the two arterioles", icon: "🫧", lo: ["LO 1"], layout: "tree",
        ask: "Squeeze the afferent: what happens to glomerular pressure and GFR? Squeeze the efferent?",
        tree: [
          N("Afferent arteriole", { i: "➡️", col: "red", d: "Blood in.", s: "4" }, [
            N("Glomerulus: high-pressure capillaries", { a: "into the", k: "key", d: "Pressure is kept extraordinarily high for a capillary bed, so fluid and solutes are forced out along its entire length (passive).", s: "3-4" }, [
              N("Bowman's space: glomerular filtrate", { a: "pushed into", d: "Like plasma but almost no protein: proteins are too big to cross the glomerular basement membrane.", s: "5-6" }, [
                N("GFR ≈ 125 mL/min", { a: "the rate is", k: "num", d: "Ranges from a few mL/min to 200; estimated with the race-free CKD-EPI equation.", s: "6" })
              ]),
              N("Efferent arteriole", { a: "blood leaves by the", s: "4, 8" }, [
                N("Peritubular capillaries: LOW pressure", { a: "becomes", d: "Built for reabsorption, not filtration; they wrap the whole tubule.", s: "8" })
              ])
            ])
          ]),
          N("Turn the taps", { i: "🎚️", col: "gold", vs: true, d: "The two arterioles regulate filtration pressure and GFR.", s: "7" }, [
            N("Constrict AFFERENT", { col: "blue", d: "Less blood gets in.", s: "7" }, [
              N("Glomerular pressure ↓", { a: "so", s: "7" }, [
                N("GFR ↓", { k: "bad", a: "so", d: "Examples: shock/sympathetic tone, or NSAIDs removing the prostaglandins that keep it open (standard teaching tie-in).", s: "7, 34" })
              ])
            ]),
            N("Constrict EFFERENT", { col: "orange", d: "Blood backs up in the glomerulus.", s: "7" }, [
              N("Glomerular pressure ↑", { a: "so", s: "7" }, [
                N("GFR ↑", { k: "good", a: "so", d: "Angiotensin II does this to protect GFR; that's why ACE inhibitors/ARBs can drop GFR when perfusion is low (standard teaching).", s: "7, 33" })
              ])
            ])
          ])
        ]
      },

      /* ------------------------------------------------------------ LO 2 clearance */
      {
        id: "clearance", title: "Clearance, transport maximum, renal threshold", icon: "🚰", lo: ["LO 2"], layout: "spine",
        ask: "Why does glucose show up in the urine at a blood sugar of about 160?",
        center: "Three words", centerI: "🚰", centerS: "11-13",
        centerD: "Clearance is how much plasma gets cleaned; transport maximum is how much the tubule can take back; renal threshold is when the excess spills into urine.",
        branches: [
          N("Renal clearance", { i: "🧽", col: "blue", d: "Volume of plasma completely cleared of a substance each minute. Depends on how well it is filtered and whether the tubule reabsorbs or secretes it. Every substance has its own.", s: "11" }, [
            N("Creatinine clearance → dose some drugs", { a: "used for", k: "key", go: "measure", s: "11, 52" })
          ]),
          N("Transport maximum (Tm)", { i: "🚚", col: "green", d: "The most the tubule can reabsorb per minute.", s: "12" }, [
            N("Set by the number of carrier proteins", { a: "because", s: "12" }, [
              N("Normally enough to keep everything 'valuable'", { k: "good", a: "so", s: "12" })
            ])
          ]),
          N("Renal threshold", { i: "🌊", col: "red", d: "The plasma level at which a substance appears in the urine: the dam overflows.", s: "13" }, [
            N("Uncontrolled diabetes", { a: "example", k: "case", s: "13" }, [
              N("Filtered glucose > Tm (~320 mg/min)", { a: "so", s: "13" }, [
                N("Glucose in urine at serum ≥ ~160 mg/dL", { k: "bad", a: "so", d: "And the glucose drags water with it (osmotic diuresis).", s: "13, 35" })
              ])
            ])
          ])
        ]
      },

      /* ------------------------------------------------------------ LO 3,5 segments + diuretics */
      {
        id: "segments", title: "Nephron segments and where diuretics hit", icon: "🧭", lo: ["LO 3", "LO 5"], layout: "tree",
        ask: "Walk down the tubule: what does each segment take back, and which diuretic blocks it?",
        tree: N("Filtrate leaves Bowman's capsule", { i: "💧", s: "9" }, [
          N("Proximal tubule: the workhorse", { col: "blue", a: "1", d: "~65% of all reabsorption and secretion. Almost all glucose, amino acids, lactate, water-soluble vitamins; 65-80% of Na, K, Cl, HCO₃. Na and water leave in equal proportion (water follows solute).", s: "14-15, 18" }, [
            N("Secretes organic acids/bases + protein-bound drugs", { a: "also", rail: true, d: "Protein-bound compounds aren't filtered, so they must be secreted.", s: "16" }, [
              N("Wastes: urate, oxalate", { s: "16" }),
              N("Drugs: penicillin, aspirin, morphine", { s: "16" })
            ]),
            N("Thin descending limb: water OUT", { col: "teal", a: "2", d: "Highly permeable to water: water leaves into the salty interstitium, so filtrate is most concentrated at the elbow of the loop.", s: "17, 19" }, [
              N("Thin ascending limb: salt out, water stays", { col: "teal", a: "3", d: "Impermeable to water.", s: "17, 20" }, [
                N("Thick ascending limb: Na-K-2Cl", { col: "red", a: "4", k: "key", d: "Heavy active Na, K, Cl reabsorption; passive Ca and Mg. Water can't follow → the DILUTING segment, which lets the body excrete free water.", s: "17, 20" }, [
                  N("LOOP diuretics block it", { k: "bad", a: "drug", l: ["furosemide (Lasix)", "torsemide (Demadex)", "bumetanide (Bumex)"], d: "Block Na/K/2Cl: the most powerful diuretics.", s: "18" }),
                  N("Early distal tubule: NaCl (~5%), Ca²⁺ via PTH", { col: "violet", a: "5", s: "21" }, [
                    N("THIAZIDES block NaCl here", { k: "bad", a: "drug", s: "21" }),
                    N("Late distal tubule + collecting duct", { col: "green", a: "6", k: "key", d: "Principal cells: Na in, K out (aldosterone), water in (ADH). Intercalated cells: acid-base. Main site of K⁺ regulation.", s: "21-22" }, [
                      N("ALDOSTERONE ANTAGONISTS act here", { k: "bad", a: "drug", d: "Block aldosterone's Na⁺ uptake and K⁺ secretion: spironolactone is the classic (standard teaching).", s: "22" })
                    ])
                  ])
                ])
              ])
            ])
          ])
        ])
      },

      /* ------------------------------------------------------------ ADH + aldosterone */
      {
        id: "adh", title: "ADH and aldosterone: water vs salt", icon: "🎛️", lo: ["LO 3", "LO 5"], layout: "spine",
        ask: "What makes the body release ADH, and how does it concentrate the urine? What does aldosterone do to Na⁺ and K⁺?",
        center: "Fine-tuning at the end of the nephron", centerI: "🎛️", centerS: "22, 24-27",
        centerD: "The late distal tubule and collecting duct decide the final water and salt content of the urine.",
        branches: [
          N("Serum osmolality ↑ (blood too 'salty')", { i: "🧂", col: "teal", d: "Sodium is the main extracellular cation, so osmolality ≈ how salty the blood is. Brain osmoreceptors watch it.", s: "24-25" }, [
            N("Posterior pituitary releases ADH", { a: "so", d: "ADH is also released for low effective circulating volume, whatever the osmolality (plus angiotensin II and sympathetic stimulation).", s: "25" }, [
              N("Aquaporin-2 channels inserted", { a: "ADH causes", k: "key", s: "26" }, [
                N("Free water reabsorbed", { a: "so", s: "26" }, [
                  N("Small volume of concentrated urine; serum osm ↓", { k: "good", a: "so", s: "26" })
                ])
              ])
            ])
          ]),
          N("No ADH", { i: "🚫", col: "blue", s: "26" }, [
            N("Collecting duct NOT water-permeable", { a: "so", s: "26" }, [
              N("Large volume of dilute urine", { k: "bad", a: "so", d: "Low ADH is one cause of polyuria and nocturia (H&P lecture).", s: "26" })
            ])
          ]),
          N("Aldosterone present", { i: "🧪", col: "orange", d: "Acts on the late distal tubule and cortical collecting duct.", s: "22, 27" }, [
            N("Almost all Na⁺ reabsorbed", { a: "so", s: "27" }, [
              N("Urine nearly sodium-free; K⁺ secreted into urine", { k: "key", a: "and", s: "27" })
            ])
          ]),
          N("Aldosterone absent", { i: "⬇️", col: "red", s: "27" }, [
            N("Virtually no distal Na⁺ reabsorbed", { a: "so", d: "And less K⁺ is secreted, so potassium can rise (standard teaching).", s: "27" })
          ])
        ]
      },

      /* ------------------------------------------------------------ LO 4 flow */
      {
        id: "flow", title: "Renal blood flow: autoregulation, JGA, prostaglandins", icon: "🩸", lo: ["LO 4"], layout: "spine",
        ask: "How does the kidney keep GFR steady, and why can shock or NSAIDs push it into AKI?",
        center: "Renal blood flow", centerI: "🩸", centerS: "28",
        centerD: "1000-1300 mL/min, 20-25% of cardiac output. About 15% is there to be cleaned; only about 5% feeds the kidney itself.",
        branches: [
          N("Autoregulation", { i: "📈", col: "green", d: "Local hormones keep glomerular perfusion constant across a wide range of blood pressures (flat between a MAP of about 60 and 160).", s: "29" }, [
            N("Protects GFR from high BP", { k: "good", a: "so", s: "29" }),
            N("MAP falls below the range (shock)", { a: "but if", k: "bad", s: "30" }, [
              N("Perfusion pressure + GFR fall steeply", { k: "bad", a: "so", d: "The set-up for prerenal AKI (Part II).", s: "30" })
            ])
          ]),
          N("Juxtaglomerular complex", { i: "📡", col: "blue", d: "Senses afferent arteriole stretch, distal tubule stretch, and urine sodium (macula densa senses Cl⁻).", s: "31-32" }, [
            N("Senses GFR ↓ or urine Na ↓", { a: "if it", s: "33" }, [
              N("Renin released → RAAS", { a: "so", k: "key", s: "33" }, [
                N("Angiotensin II: vasoconstriction", { a: "makes", s: "33" }, [
                  N("Aldosterone: Na + water reabsorbed", { a: "and", s: "33" }, [
                    N("Blood pressure durably ↑", { k: "good", a: "so", s: "33" })
                  ])
                ])
              ])
            ])
          ]),
          N("Sympathetic nerves", { i: "⚡", col: "orange", d: "Constrict the arterioles in strong stimulation (shock), cutting flow and GFR (standard teaching link to the Anatomy lecture).", s: "34" }),
          N("Prostaglandins", { i: "🛡️", col: "violet", d: "Not major in normal flow, but PROTECT the kidney against SNS and angiotensin II vasoconstriction.", s: "34" }, [
            N("NSAIDs block prostaglandins", { a: "so", s: "34" }, [
              N("Renal blood flow + GFR ↓ → AKI", { k: "bad", a: "so", d: "Most dangerous when the kidney is already relying on prostaglandins: volume depletion, heart failure (standard teaching).", s: "34" })
            ])
          ]),
          N("High glucose or protein in blood", { i: "🍬", col: "pink", s: "35" }, [
            N("Osmotic diuresis → less Na reaches the distal tubule", { a: "so", s: "35" }, [
              N("GFR ↑ (hyperfiltration)", { a: "so", k: "key", d: "Explains the supra-normal GFRs calculated in uncontrolled diabetes.", s: "35" })
            ])
          ])
        ]
      },

      /* ------------------------------------------------------------ LO 5 pH and wastes */
      {
        id: "wastes", title: "pH, urea, creatinine, uric acid, drugs", icon: "🗑️", lo: ["LO 5"], layout: "spine",
        ask: "Which wastes does the kidney clear, where do they come from, and what happens when they build up?",
        center: "What the kidney gets rid of", centerI: "🗑️", centerS: "36-41",
        centerD: "Acid, nitrogen waste, muscle waste, purine waste and drugs. Each has its own source and its own problem when retained.",
        branches: [
          N("Acid (H⁺)", { i: "⚗️", col: "red", d: "Only the kidney can actually remove H⁺ from the body; blood buffers and the lungs can't.", s: "36" }, [
            N("Needs urine buffers", { a: "to excrete H⁺ it", l: ["bicarbonate", "phosphate (HPO₄²⁻)", "ammonia (NH₃)"], s: "36" }),
            N("Regenerates HCO₃⁻ at a fixed daily rate", { a: "and", k: "key", d: "HCO₃⁻ + H⁺ → H₂O + CO₂ (lungs blow off CO₂). The kidney makes a preset amount each day and is SLOW to change it.", s: "37" })
          ]),
          N("Nitrogen: ammonia → urea (BUN)", { i: "🥩", col: "orange", d: "Protein breakdown makes ammonia; the liver converts it to safer urea, which the kidney excretes as BUN.", s: "38" }, [
            N("Not excreted → encephalopathy", { a: "if retained", k: "bad", d: "Metabolic acidosis > 24-48 h speeds ammonia production and worsens it.", s: "38-39" })
          ]),
          N("Creatinine", { i: "💪", col: "blue", d: "End product of muscle breakdown; filtered AND secreted. Frail elderly with little muscle have a very low creatinine.", s: "39" }, [
            N("Used to estimate GFR", { a: "so", go: "measure", s: "47" })
          ]),
          N("Uric acid", { i: "💎", col: "violet", d: "From purine metabolism; filtered, then reabsorbed and secreted in the proximal tubule to stay constant.", s: "40" }, [
            N("Too much", { a: "if", vs: true, d: "Production rises with high cell turnover: malignancy, chemotherapy.", s: "40" }, [
              N("In blood → gout", { k: "bad", s: "40" }),
              N("In urine → kidney stones", { k: "bad", s: "40" })
            ])
          ]),
          N("Drugs", { i: "💊", col: "teal", d: "Only drugs NOT bound to plasma protein are filtered; others are secreted. Many are weak acids/bases, so changing urine pH can speed their elimination.", s: "41" }, [
            N("Kidney failure → adjust doses (eGFR or CrCl)", { k: "key", a: "so", s: "52" })
          ])
        ]
      },

      /* ------------------------------------------------------------ LO 7 endocrine */
      {
        id: "endocrine", title: "The endocrine kidney: renin, EPO, vitamin D", icon: "🧬", lo: ["LO 7"], layout: "spine",
        ask: "Which three hormones does the kidney make or activate, and what breaks in CKD?",
        center: "Kidney as an endocrine organ", centerI: "🧬", centerS: "42",
        centerD: "It makes chemical messengers that act far away: renin (blood pressure), erythropoietin (red cells) and active vitamin D (calcium).",
        branches: [
          N("Renin → RAAS", { i: "🩺", col: "red", go: "flow", d: "Controls blood pressure.", s: "42" }),
          N("Erythropoietin", { i: "🩸", col: "pink", d: "Most EPO comes from the kidney; it drives the marrow to make RBCs.", s: "43" }, [
            N("Tissue hypoxia triggers it", { a: "made when", l: ["anemia", "high altitude", "smoking", "heart or lung disease"], s: "43" }),
            N("CKD: kidney can't make EPO", { a: "but in", k: "bad", s: "44" }, [
              N("Anemia of CKD", { k: "bad", a: "so", s: "44" }, [
                N("Treat: recombinant EPO", { k: "good", a: "so", s: "44" })
              ])
            ])
          ]),
          N("Vitamin D activation", { i: "☀️", col: "gold", d: "Not from a gland, but acts like a hormone.", s: "45" }, [
            N("Skin (UV) or diet", { a: "starts in", s: "46" }, [
              N("Liver → 25-hydroxy", { a: "1st hydroxylation", s: "46" }, [
                N("Kidney → 1,25-dihydroxy (active)", { a: "2nd hydroxylation", k: "key", d: "Raises GI calcium absorption, regulates bone calcium deposition, weak boost to renal Ca reabsorption.", s: "45-46" }, [
                  N("ESRD: can't activate → give calcitriol", { k: "bad", a: "if it fails", d: "Needed to keep bones mineralized.", s: "46" })
                ])
              ])
            ])
          ])
        ]
      },

      /* ------------------------------------------------------------ LO 6 measure */
      {
        id: "measure", title: "Measuring kidney function: creatinine, CrCl, eGFR", icon: "📏", lo: ["LO 6"], layout: "tree",
        ask: "When does creatinine lie, why use race-free CKD-EPI, and when does CrCl change the decision?",
        tree: [
          N("Creatinine", { i: "💪", d: "Made at a constant rate from muscle creatine (and meat). Freely filtered, not reabsorbed or metabolized.", s: "48" }, [
            N("Moves with muscle + diet", { a: "but", l: ["↑ after a meat meal, athletes, pregnancy (CrCl)", "↓ vegetarian, malnutrition, amputation, frail elderly"], s: "48, 50" }),
            N("Two ways to turn it into function", { a: "convert with", vs: true, s: "47" }, [
              N("eGFR: race-free 2021 CKD-EPI", { col: "green", k: "key", d: "On every chemistry panel; used to stage CKD and dose most drugs. Normal ≈ 130 (men) / 120 (women) mL/min/1.73 m². Old race coefficients delayed CKD recognition in Black patients.", s: "47, 51-52" }),
              N("CrCl: Cockcroft-Gault", { col: "orange", d: "Plasma cleared of creatinine per minute; 24-h urine is cumbersome so it's calculated. Still used to dose some drugs.", s: "47, 49-50, 52" }, [
                N("Overestimates true GFR by 10-20%+", { a: "but", k: "key", d: "Because the tubule secretes some creatinine: CrCl is the UPPER limit of GFR.", s: "51" })
              ])
            ])
          ]),
          N("When creatinine misleads", { i: "⚠️", col: "red", d: "Use caution.", s: "53-55" }, [
            N("Steady state", { a: "only valid in", d: "With stable function, a rise in creatinine almost always means GFR fell → AKI.", s: "53" }),
            N("Not steady (rapid change)", { a: "invalid in", d: "Creatinine hasn't had time to accumulate or clear.", s: "55" }),
            N("On dialysis", { a: "invalid", d: "Dialysis removes creatinine.", s: "55" }),
            N("Lose half the nephrons ≠ half the GFR", { a: "and", k: "key", d: "Remaining nephrons hyperfilter, so creatinine can look nearly normal despite big losses.", s: "54" })
          ]),
          N("When the two numbers disagree", { i: "⚖️", col: "violet", rail: true, s: "56-57" }, [
            N("Sally, 89: eGFR 78 but CrCl 48", { k: "case", d: "The pharmacist refused nitrofurantoin (Macrobid): small, elderly patients have low CrCl even with an OK eGFR, and drugs labeled by CrCl must use it.", s: "56" }),
            N("Jordan: CrCl 31 by birth sex, 38 by gender identity", { k: "case", d: "The levofloxacin (Levaquin) dose band changes with the choice: the deck uses this to show the equations have limits and the choice must be reasoned.", s: "57" })
          ])
        ]
      }
    ]
  });
}());
