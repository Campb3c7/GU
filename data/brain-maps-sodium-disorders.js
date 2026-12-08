/* Brain maps: Sodium Disorders (Gulczinski), 145 slides. Facts are from the deck; anything else is marked (standard
   teaching). Numbers only where the LOs ask (correction rates, sodium bands, osmolality cutoffs).
   Map ids and box positions are progress keys: add boxes at the END of a kids list. */
(function () {
  "use strict";
  var N = BrainMaps.N;

  BrainMaps.lecture("gu-nephrology", {
    id: "sodium-disorders",
    title: "Sodium Disorders",
    short: "Sodium",
    by: "Gulczinski",
    slides: 145,
    maps: [

      /* ------------------------------------------------------------ whole lecture */
      {
        id: "big", title: "The whole lecture on one page", icon: "🧠", lo: ["All LOs"], layout: "spine",
        ask: "Is this a volume problem, a water problem, or both, and which way is the sodium going?",
        center: "Sodium and fluid balance", centerI: "💧", centerS: "2-4",
        centerD: "Volume is guarded by RAAS (sodium); osmolality is guarded by ADH (water). Most sodium disorders are water problems: too much water kept (hyponatremia) or too little water (hypernatremia).",
        branches: [
          N("Compartments and the rules", { i: "📦", col: "blue", go: "boxes", l: ["1 : 3 : 8", "osmotic beats hydrostatic"], s: "2-14" }),
          N("RAAS vs ADH", { i: "🎛️", col: "violet", go: "hormones", s: "15-16, 26-29" }),
          N("Low ECV, the vicious cycle", { i: "🔁", col: "red", go: "ecv", l: ["HFrEF", "cirrhosis", "nephrotic"], s: "17-25, 43-46" }),
          N("Hypovolemia", { i: "🏜️", col: "orange", go: "hypo", s: "30-42" }),
          N("Hyponatremia work-up", { i: "🧭", col: "gold", go: "workup", s: "56-90" }),
          N("Treat by cause", { i: "💊", col: "green", go: "treat", s: "91-122" }),
          N("Speed limits and ODS", { i: "🚦", col: "pink", go: "speed", s: "103, 109, 118, 123-126" }),
          N("Hypernatremia", { i: "🔥", col: "red", go: "hyper", s: "127-132" }),
          N("SIADH vs cerebral salt wasting", { i: "⚖️", col: "teal", go: "siadh", s: "133-140" })
        ]
      },

      /* ------------------------------------------------------------ LO 1 */
      {
        id: "boxes", title: "Three boxes of water and where fluids go", icon: "📦", lo: ["LO 1", "LO 5"], layout: "tree",
        ask: "You give a liter of water, NS or D5W. Which boxes fill?",
        tree: N("Total body water = 50-60% of weight", { i: "💧", s: "9-10" }, [
          N("Intracellular: 2/3 (box 8)", { a: "inside cells", col: "violet", d: "The biggest box. Only water crosses the cell membrane.", s: "3, 10" }, [
            N("Free water and D5W go mostly here", { a: "so", k: "key", d: "Free water spreads by box size, so most of it enters cells; only about 8% of D5W stays in vessels.", s: "8, 41" })
          ]),
          N("Extracellular: 1/3", { a: "outside cells", col: "blue", d: "Interstitial 75% (box 3) plus intravascular 25% (box 1). Water and sodium cross the vessel wall; protein does not.", s: "2-3, 10" }, [
            N("Sodium stays here", { a: "rule", k: "key", d: "Sodium is confined to the extracellular space, so isotonic saline stays extracellular too.", s: "14" }, [
              N("NS and LR fill the ECF; 25% stays in vessels", { a: "so", k: "good", d: "That is why NS or LR is the fluid for a hypotensive patient.", s: "41-42" })
            ]),
            N("Protein holds water in vessels", { a: "why vessels stay full", d: "Oncotic pressure from protein keeps water in the vasculature; lose albumin and water leaks out.", s: "12" })
          ])
        ])
      },

      /* ------------------------------------------------------------ LO 1 hormones */
      {
        id: "hormones", title: "Two dials: volume (RAAS) and osmolality (ADH)", icon: "🎛️", lo: ["LO 1"], layout: "tree",
        ask: "Which hormone answers to which sensor, where does it act, and what does it keep?",
        tree: N("Keep the body steady", { i: "⚖️", s: "4" }, [
          N("Low volume", { a: "baroreceptors sense", col: "orange", d: "Atria, pulmonary vessels, carotid sinus, aortic arch, juxtaglomerular apparatus.", s: "5, 10, 17" }, [
            N("Fast: tachycardia + vasoconstriction", { a: "seconds", s: "5" }),
            N("Slow: RAAS → aldosterone (12-24 h)", { a: "hours", d: "Aldosterone acts at the distal tubule: keeps sodium, water follows, loses K⁺ and H⁺.", s: "5, 15" }, [
              N("Volume restored", { a: "so", k: "good", s: "15" })
            ]),
            N("Volume down ≥ 10%: ADH anyway", { a: "extreme", k: "bad", d: "Volume wins over osmolality, which is how hypovolemic hyponatremia starts.", s: "29" })
          ]),
          N("High osmolality", { a: "osmoreceptors sense", col: "violet", d: "Osmoreceptors in the third ventricle.", s: "28" }, [
            N("ADH from the posterior pituitary", { a: "so", d: "Acts at the collecting duct; keeps free water only: urine concentrated, plasma diluted.", s: "16" }, [
              N("Osmolality falls back to normal", { a: "so", k: "good", s: "29" })
            ]),
            N("Thirst", { a: "and", d: "ADH turns on at a slightly lower osmolality than thirst.", s: "28" })
          ])
        ])
      },

      /* ------------------------------------------------------------ LO 2 */
      {
        id: "ecv", title: "Hypervolemic but intravascularly dry", icon: "🔁", lo: ["LO 2", "LO 10"], layout: "tree",
        ask: "Why does a swollen patient's kidney keep holding salt and water?",
        tree: N("HFrEF, cirrhosis, nephrotic syndrome", { i: "🫀", s: "19-20, 44" }, [
          N("Fluid leaves the vessels for the third space", { a: "because", d: "High hydrostatic pressure (weak heart, portal congestion) or low oncotic pressure (no albumin).", s: "18-20, 45" }, [
            N("Edema, ascites, effusions", { a: "you see", s: "18" }),
            N("Low effective circulating volume", { a: "but the arteries feel", k: "key", d: "ECF is high, ECV is low.", s: "18, 46" }, [
              N("Kidney sees 'hypovolemia'", { a: "so", d: "The kidney reads any hypoperfusion as volume loss.", s: "14, 23, 46" }, [
                N("RAAS + ADH: keep sodium and water", { a: "so", k: "bad", d: "More water than salt is kept, so these patients also become hyponatremic (hypervolemic hyponatremia).", s: "46, 74" }, [
                  N("More third spacing: cardiorenal / hepatorenal syndrome", { a: "cycle", k: "bad", d: "The kidney's response worsens the primary disease.", s: "21-25" })
                ])
              ])
            ])
          ])
        ])
      },

      /* ------------------------------------------------------------ LO 3-5 */
      {
        id: "hypo", title: "Hypovolemia: cause, look, fix", icon: "🏜️", lo: ["LO 3", "LO 4", "LO 5"], layout: "spine",
        ask: "How did the volume get lost, how sick does the patient look, and which fluid do you give?",
        center: "Hypovolemia", centerI: "🏜️", centerS: "30",
        centerD: "Negative fluid balance with cardiopulmonary, electrolyte and mental status changes. Most vulnerable: infants, the very elderly, people with conditions that lose volume.",
        branches: [
          N("Renal loss", { col: "orange", l: ["osmotic diuresis (DM)", "diuretics", "ATN, obstruction", "adrenal insufficiency", "nephrogenic DI"], s: "31" }),
          N("Extra-renal loss", { col: "red", l: ["fever, sweat, tachypnea", "vomiting, diarrhea, ileostomy"], s: "32" }),
          N("Low intake", { col: "gold", l: ["nausea", "painful swallowing", "can't sense thirst", "can't reach fluids"], s: "32" }),
          N("Fluid shift", { col: "violet", l: ["ascites, effusions", "burns, sepsis, pancreatitis", "bowel obstruction"], s: "33" }),
          N("Exam: mild → moderate → severe", { col: "blue", k: "key", d: "Alert → lethargic → obtunded; refill < 2 → 2-4 → > 4 s; BP normal → orthostatic → low; urine decreased → oliguria → anuria. Infants: tears, eyes, fontanel.", s: "36, 38" }),
          N("Labs: ↑ H&H, ↑ BUN, ± ↑ Cr, lactate", { col: "teal", s: "39" }),
          N("Fix: oral rehydration solution", { col: "green", k: "good", d: "Pedialyte-type ORS, not juice or soda (too much sugar, too little sodium).", s: "40" }),
          N("Hypotensive? NS or LR. Normal Na and BP? Hypotonic fluid", { col: "green", k: "good", d: "Isotonic fluid stays extracellular and restores pressure; a perfused patient just needs water.", s: "42" })
        ]
      },

      /* ------------------------------------------------------------ LO 6-10 */
      {
        id: "workup", title: "Hyponatremia: the three-step work-up", icon: "🧭", lo: ["LO 7", "LO 8", "LO 9", "LO 10"], layout: "tree",
        ask: "Serum osm first, volume second, urine third: where does this patient land?",
        tree: N("Na < 135", { i: "🧂", d: "Get serum Na, serum osm, urine Na, urine osm. Most hyponatremia is a water problem.", s: "56-59" }, [
          N("Serum osm > 295: hypertonic", { a: "osm high", col: "orange", d: "An extra osmole (glucose, mannitol) pulls water out of cells. Corrected Na = Na + 2 × (glucose − 100)/100.", s: "61-63" }, [
            N("Treat the glucose", { a: "fix", k: "good", s: "62-63" })
          ]),
          N("Serum osm 280-295: isotonic", { a: "osm normal", col: "teal", d: "Absorbed sodium-free glycine/sorbitol irrigation: TURP, hysteroscopy, laparoscopy.", s: "64-66" }, [
            N("0.9% NS", { a: "fix", k: "good", s: "65" })
          ]),
          N("Serum osm < 280: hypotonic", { a: "osm low", col: "blue", k: "key", d: "Now assess volume status.", s: "68-69" }, [
            N("Hypovolemic: low total body Na", { a: "dry", col: "orange", s: "70-71" }, [
              N("Urine Na < 10: gut (vomiting, diarrhea)", { a: "urine", s: "60, 71" }),
              N("Urine Na > 20: kidney (diuretics, ACEI, adrenal, CSW)", { a: "urine", s: "60, 71" })
            ]),
            N("Euvolemic", { a: "normal", col: "gold", d: "Urine tells you which: high Na and osm = SIADH; low Na and osm = polydipsia, beer potomania, tea and toast.", s: "78-90" }, [
              N("SIADH, post-op hypotonic fluids, hypothyroid, adrenal, exercise, ecstasy", { a: "causes", s: "79-88" })
            ]),
            N("Hypervolemic: high total body Na, low ECV", { a: "wet", col: "red", s: "74" }, [
              N("HFrEF, cirrhosis, nephrotic, advanced CKD", { a: "causes", s: "74" })
            ])
          ])
        ])
      },

      /* ------------------------------------------------------------ LO 11-12 */
      {
        id: "treat", title: "Treat hyponatremia by its cause", icon: "💊", lo: ["LO 11", "LO 12"], layout: "tree",
        ask: "Danger first, then match the tool to the cause.",
        tree: N("Risk stratify: severity, speed, symptoms", { i: "🚨", d: "Mild 130-134, moderate 121-129, severe ≤ 120. Outpatient only if chronic, mild and asymptomatic.", s: "92-95" }, [
          N("Severe symptoms or falling fast", { a: "danger", k: "bad", col: "red", s: "96" }, [
            N("3% saline 100 mL over 10 min, up to 3 boluses", { a: "now", k: "good", d: "Raise Na 4-6 mEq/L, then go slow.", s: "97-98, 109" })
          ]),
          N("Not in danger: fix the cause", { a: "otherwise", col: "green", d: "Stop thiazides, SSRIs, hypotonic fluids; replace thyroid or steroids.", s: "99" }, [
            N("Hypovolemic → 0.9% NS", { a: "dry", d: "Restoring volume switches off ADH; watch for overcorrection.", s: "71, 100, 117" }),
            N("SIADH → restrict, then salt tabs, urea or vaptan", { a: "euvolemic", d: "NS can make SIADH worse: the salt is excreted and the water kept.", s: "101-105, 120, 138" }),
            N("Low solute → restrict + salt tabs or urea", { a: "beer / tea and toast", d: "Urea is an osmolyte that pulls water into the urine.", s: "86, 102, 112" }),
            N("Hypervolemic → fluid + Na restriction, loop, vaptan", { a: "wet", d: "Salt tablets are contraindicated.", s: "75-76, 101, 114" })
          ])
        ])
      },

      /* ------------------------------------------------------------ LO 13-14 */
      {
        id: "speed", title: "Speed limits and osmotic demyelination", icon: "🚦", lo: ["LO 13", "LO 14"], layout: "tree",
        ask: "Why is going too fast the bigger danger in chronic hyponatremia?",
        tree: N("Chronic hyponatremia", { i: "🧠", s: "54" }, [
          N("Neurons extrude osmolytes (from day 1)", { a: "brain adapts", d: "They shrink back to near normal size.", s: "54, 123" }, [
            N("Correct too fast", { a: "if", k: "bad", s: "123" }, [
              N("Neurons shrink, myelin injured: ODS / central pontine myelinolysis", { a: "so", k: "bad", d: "2-6 days later: dysarthria, dysphagia, paralysis, seizures, coma. Often irreversible. Risk: pre-menopausal women, liver disease, malnourished, alcoholic, Na < 105.", s: "124-125" }, [
                N("Re-lower Na with D5W; prevention is the cure", { a: "fix", k: "good", d: "MRI may be normal for up to 4 weeks.", s: "126" })
              ])
            ]),
            N("Speed limits", { a: "so obey", k: "num", d: "0.5 mEq/L/h; max 8 (to 10) in 24 h and < 18 in 48 h. Urgent: 1-2/h to +4-6. Check Na every 4 h (hourly on 3%).", s: "103, 109, 118" })
          ])
        ])
      },

      /* ------------------------------------------------------------ LO 15 */
      {
        id: "hyper", title: "Hypernatremia: lost water", icon: "🔥", lo: ["LO 15"], layout: "tree",
        ask: "Where did the water go, and how fast may you put it back?",
        tree: N("Na > 145: usually water loss", { i: "🔥", s: "127" }, [
          N("Osmotic diuresis (HHS)", { a: "cause", col: "orange", s: "127" }),
          N("Insensible losses (fever, tachypnea, sweat)", { a: "cause", col: "red", s: "128" }),
          N("Diabetes insipidus: central or nephrogenic", { a: "cause", col: "violet", s: "128" }),
          N("Can't reach or sense water (elders, tube-fed, obtunded)", { a: "setup", col: "gold", s: "132, 141-142" }),
          N("Tachycardia, low BP; delirium, hyperthermia, coma", { a: "looks like", k: "key", d: "In elders any mental status change is ominous.", s: "129" }, [
            N("Hypotensive? NS first", { a: "step 1", k: "good", d: "BP matters more than the sodium.", s: "131" }, [
              N("Then free water, slowly", { a: "step 2", k: "good", d: "≤ 0.5 mEq/L/h, ≤ 10-12 per day, over about 48 h; Na every 2-3 h.", s: "130-131" }, [
                N("Too fast → cerebral edema, seizures", { a: "if rushed", k: "bad", s: "130" })
              ])
            ])
          ])
        ])
      },

      /* ------------------------------------------------------------ LO 16 */
      {
        id: "siadh", title: "SIADH vs cerebral salt wasting", icon: "⚖️", lo: ["LO 16", "LO 8"], layout: "tree",
        ask: "Both have hyponatremia and salty urine. What separates them, and why are the treatments opposite?",
        tree: N("Hyponatremia + high urine Na", { i: "🧂", s: "137, 139" }, [
          N("SIADH", { a: "euvolemic", col: "blue", d: "ADH without a stimulus; once ECF expands the kidney stops keeping sodium.", s: "133" }, [
            N("Causes: cancer, reset osmostat, surgery/pain, drugs, pituitary surgery POD 6-7, lung, HIV, DDAVP", { a: "from", d: "Drugs: SSRIs, TCAs, carbamazepine (Tegretol), chemo, MDMA, neuroleptics; potentiators cyclophosphamide, NSAIDs, amiodarone.", s: "134-136" }),
            N("Low BUN and uric acid; concentrated urine", { a: "labs", k: "key", s: "90, 137" }),
            N("Fix cause → restrict water → salt tabs", { a: "treat", k: "good", d: "NS makes it worse.", s: "120, 138" })
          ]),
          N("Cerebral salt wasting", { a: "hypovolemic", col: "orange", d: "After a CNS event (SAH); the proximal tubule wastes sodium.", s: "139" }, [
            N("Hypotension, poor turgor, high BUN", { a: "looks", k: "key", s: "140" }),
            N("Isotonic saline (sometimes 3%), salt tabs later", { a: "treat", k: "good", d: "Water restriction makes it worse.", s: "140" })
          ])
        ])
      }
    ]
  });
})();
