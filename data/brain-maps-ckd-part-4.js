/* Brain maps: AKI & CKD Part IV (Gulczinski), complications of uremia + CKD drugs, 65 slides. Facts are from the deck;
   blank class slides are answered with standard teaching. Drugs by brand AND generic; doses only where the LO asks.
   Map ids and box positions are progress keys: add boxes at the END of a kids list. */
(function () {
  "use strict";
  var N = BrainMaps.N;

  BrainMaps.lecture("gu-nephrology", {
    id: "ckd-part-4",
    title: "CKD Part IV: Complications of uremia and CKD drugs",
    short: "CKD Part IV",
    by: "Gulczinski",
    slides: 65,
    maps: [

      /* ------------------------------------------------------------ whole lecture */
      {
        id: "big", title: "The whole lecture on one page", icon: "🧠", lo: ["All LOs"], layout: "spine",
        ask: "Uremia touches every organ: what does it do to each, and what is the fix?",
        center: "Uremia: late G3 → G5", centerI: "🫘", centerS: "2",
        centerD: "Complications start in late stage III and worsen in IV-V. Four drivers: a pro-inflammatory state, electrolyte chaos, vascular stress from high BP, and waste build-up that makes tissues malfunction.",
        branches: [
          N("Heart: #1 killer", { i: "🫀", col: "red", go: "heart", l: ["accelerated CAD", "calcified valves", "HF", "uremic pericarditis"], s: "3-7" }),
          N("Blood", { i: "🩸", col: "pink", go: "blood", l: ["anemia (3 kinds)", "ESAs + iron", "platelet dysfunction"], s: "11-19" }),
          N("Bones + minerals", { i: "🦴", col: "gold", go: "shpt", l: ["PO₄ ↑, Ca ↓", "secondary HPT", "renal osteodystrophy"], s: "31-45" }),
          N("Potassium", { i: "⚡", col: "orange", go: "potassium", l: ["binders", "Ca gluconate", "insulin + glucose", "HD"], s: "46-48" }),
          N("Head to toe", { i: "🧍", col: "violet", go: "systems", l: ["brain + nerves", "gut", "skin", "hormones", "immunity", "metabolism"], s: "8-10, 20-25" }),
          N("Gadolinium danger: NSF", { i: "🧲", col: "teal", go: "nsf", s: "26-30" }),
          N("Prognosis", { i: "📉", col: "gray", d: "ESRD hits minority and low-income patients hardest (Black 3-4×, Native American + Hispanic 1.5×). Death: CVD first, then sepsis, then stroke. Hospitalized 3× more; ASCVD risk 5-10×.", s: "49-50" }),
          N("Apply it: Doug, Martin, Harlan", { i: "🧑‍⚕️", col: "blue", go: "cases", s: "51-65" })
        ]
      },

      /* ------------------------------------------------------------ LO 13 heart */
      {
        id: "heart", title: "Uremia and the heart", icon: "🫀", lo: ["LO 13"], layout: "tree",
        ask: "Why do CKD patients die of heart disease, and how does each heart problem start?",
        tree: N("Uremia", { i: "🫘", d: "CVD mortality 3.5× controls; CAD causes or contributes to death in > 50% of CKD patients.", s: "3" }, [
          N("Pro-inflammation + high TG + vascular stress", { a: "creates", col: "red", s: "3-4" }, [
            N("Severe, accelerated, recurrent coronary stenosis", { a: "so", k: "bad", d: "Made worse by comorbidities and by our reluctance to fully investigate and treat these patients.", s: "3-4" })
          ]),
          N("Secondary hyperparathyroidism", { a: "also", col: "gold", go: "shpt", s: "4" }, [
            N("Metastatic calcification of valves + pericardium", { a: "so", k: "bad", s: "4" })
          ]),
          N("Heart failure comes easily", { a: "and", col: "blue", s: "6" }, [
            N("Why", { a: "because of", rail: true, s: "4, 6" }, [
              N("Accelerated CAD", { s: "6" }),
              N("LV hypertrophy / dilation", { s: "6" }),
              N("Fluid overload + can't excrete fluid", { s: "6" }),
              N("Chronic anemia raises cardiac workload", { s: "4, 6" }),
              N("AV fistula/graft shunt + HD stress", { s: "4, 6" })
            ]),
            N("Treat: ACEi/ARB + diuretics", { a: "manage", k: "good", d: "Check K and Cr after every new med or dose change; diuretic doses must be higher in CKD; watch renally cleared drugs.", s: "7" })
          ]),
          N("Toxins inflame the pericardium", { a: "and", col: "violet", s: "5" }, [
            N("Uremic pericarditis ± effusion", { a: "so", k: "bad", s: "5" }, [
              N("Signs", { a: "spot it", l: ["sharp pleuritic chest pain, better leaning forward", "fever", "friction rub", "fluid overload"], d: "A friction rub in uremia = pericarditis; an indication for urgent dialysis.", s: "5, 55" })
            ])
          ])
        ])
      },

      /* ------------------------------------------------------------ LO 17-18 blood */
      {
        id: "blood", title: "Anemia, ESAs and uremic bleeding", icon: "🩸", lo: ["LO 17", "LO 18"], layout: "tree",
        ask: "Why are CKD patients anemic in three different ways, what Hgb do you aim for with ESAs, and why do they bleed?",
        tree: [
          N("Three anemias of uremia", { i: "🩸", col: "pink", s: "11-13" }, [
            N("Low EPO", { a: "1", d: "Failing kidney makes less EPO → hypoproliferative, normocytic anemia.", s: "12-13" }),
            N("Iron deficiency", { a: "2", d: "Blood loss + hepcidin blocking gut iron absorption.", s: "12-13" }),
            N("Anemia of chronic disease (hepcidin)", { a: "3", d: "Inflammation raises hepcidin and the kidney can't clear it → iron trapped in macrophages, EPO resistance. Cytokines suppress the marrow; RBCs live shorter.", s: "11-13" })
          ]),
          N("Treatment", { i: "💉", col: "green", s: "14-16" }, [
            N("ESA", { a: "replace EPO with an", l: ["epoetin alfa (Epogen, Procrit)", "darbepoetin alfa (Aranesp)"], d: "Often IV at the end of HD. Pulsatile erythropoiesis demands lots of iron.", s: "14-15" }, [
              N("Start Hgb < 10 · keep Hgb < 11", { a: "target", k: "key", d: "Exclude other causes first; Hgb weekly; iron studies before and during.", s: "12, 16" }, [
                N("Boxed warning: Hgb ≥ 11 → death, CV events, stroke", { a: "why the cap", k: "bad", d: "Use the lowest dose that avoids transfusion; raise Hgb slowly (thrombosis). Also a boxed warning for cancer progression/shortened survival.", s: "17" }),
                N("Raises BP; seizures", { a: "also", k: "bad", d: "Caution in HTN, hold in hypertensive urgency until controlled; caution with a seizure history.", s: "18" })
              ])
            ]),
            N("Iron", { a: "always add", d: "Overcomes hepcidin resistance and lowers ESA resistance.", s: "14" })
          ]),
          N("Uremic bleeding", { i: "🩹", col: "red", d: "Coagulopathy is from platelet DYSFUNCTION, not low count (count only mildly low).", s: "19" }, [
            N("High BUN → poor platelet adhesion + aggregation", { a: "because", k: "key", d: "Plus GI bleeding from gastritis/PUD.", s: "8, 19" })
          ])
        ]
      },

      /* ------------------------------------------------------------ LO 19-21 SHPT */
      {
        id: "shpt", title: "Secondary hyperparathyroidism and renal bone disease", icon: "🦴", lo: ["LO 19", "LO 20", "LO 21"], layout: "tree",
        ask: "Follow phosphate and calcium from the failing kidney to the bones, then climb the treatment ladder.",
        tree: [
          N("Failing kidney", { i: "🫘", col: "gold", vs: true, s: "31-32" }, [
            N("Keeps PO₄, wastes Ca", { a: "1", d: "CKD excretes calcium in place of phosphorus.", s: "31" }),
            N("Can't make 1,25-vitamin D", { a: "2", d: "So the gut absorbs less calcium.", s: "32" })
          ]),
          N("Serum PO₄ ↑ + Ca ↓", { a: "both cause", col: "orange", s: "31, 34" }, [
            N("PTH ↑ (parathyroids hyperplastic)", { a: "which drives", k: "key", d: "PTH pulls Ca from bone, but it never catches up as CKD worsens.", s: "31-32" }, [
              N("Labs", { a: "you see", l: ["Ca ↓ (correct for albumin)", "ionized Ca ↓", "PTH ↑", "PO₄ > 5.5"], s: "34" }),
              N("Renal osteodystrophy", { a: "bones pay", k: "bad", l: ["bone pain, osteomalacia", "spontaneous fractures (adynamic bone)", "muscle weakness", "calcified valves + vessels"], s: "33" })
            ])
          ]),
          N("Treatment ladder", { i: "🪜", col: "green", s: "35-41" }, [
            N("1 Low-phosphate diet (from late G3b)", { d: "Limit colas, beer, dairy, chocolate, organ meats, sardines, pizza.", s: "35" }, [
              N("2 Phosphate binders with meals", { k: "key", d: "Bind dietary phosphate in the gut so it passes out.", s: "36-37" }, [
                N("Which binder", { a: "choose", vs: true, s: "37" }, [
                  N("Calcium-based", { col: "orange", l: ["calcium acetate (PhosLo)"], s: "37" }),
                  N("Non-calcium", { col: "blue", l: ["sevelamer (Renvela, Renagel)", "lanthanum (Fosrenol), chewable", "sucroferric oxyhydroxide (Velphoro)"], s: "37" })
                ]),
                N("3 Normalize vitamin D", { s: "38-39" }, [
                  N("Options", { a: "use", rail: true, s: "38-39" }, [
                    N("Calcifediol (Rayaldee): prohormone; G3-4 only, NOT ESRD", { s: "38" }),
                    N("Calcitriol (Rocaltrol): active vitamin D", { k: "key", s: "39" }),
                    N("Doxercalciferol (Hectorol): liver-activated", { s: "39" }),
                    N("Paricalcitol (Zemplar): targets the parathyroid more than gut/bone", { s: "39" })
                  ]),
                  N("4 Cinacalcet (Sensipar)", { k: "key", d: "Calcimimetic: makes parathyroid Ca receptors more sensitive → PTH ↓. For persistent SHPT on HD.", s: "40" }, [
                    N("5 Parathyroidectomy", { d: "Remove 3½ glands, or all with a forearm autotransplant.", s: "41" })
                  ])
                ])
              ])
            ])
          ]),
          N("After surgery or transplant", { i: "⚠️", col: "red", vs: true, s: "42-45" }, [
            N("Tertiary HPT", { d: "After transplant, glands stimulated for years keep making PTH autonomously → Ca ↑, PO₄ ↓, diffuse calcification. Only fix: surgery.", s: "42-43" }),
            N("Hungry bones", { d: "After parathyroidectomy PTH drops, resorption stops but formation continues 7-10 days → recurrent low Ca: tingling, cramps, tetany, Chvostek/Trousseau, long QT, seizures.", s: "44-45" })
          ])
        ]
      },

      /* ------------------------------------------------------------ LO 3 potassium */
      {
        id: "potassium", title: "Hyperkalemia in CKD", icon: "⚡", lo: ["LO 3"], layout: "tree",
        ask: "K⁺ is high: what do you rule out first, and what do you give for mild vs dangerous levels?",
        tree: N("K⁺ > 5.5 or symptoms", { i: "⚡", d: "The kidney can't excrete potassium in late CKD; the most common sudden death in ESRD.", s: "46, 18" }, [
          N("Rule out hemolysis first", { a: "first", k: "key", d: "Pseudohyperkalemia: redraw without a tight tourniquet or fist clenching.", s: "46" }, [
            N("How high?", { a: "then", vs: true, s: "46-48" }, [
              N("Mild, no symptoms", { col: "orange", s: "46-47" }, [
                N("GI potassium binder", { a: "give a", rail: true, s: "47" }, [
                  N("Sodium polystyrene sulfonate (Kayexalate): oral or rectal, hours, colon, non-selective (binds Mg, Ca), cheap", { s: "47" }),
                  N("Sodium zirconium cyclosilicate (Lokelma): oral, selective, ~1 h, small + large bowel, costly", { s: "47" })
                ])
              ]),
              N("> 6 or symptomatic", { col: "red", s: "48" }, [
                N("IV calcium gluconate", { a: "1 protect the heart", k: "key", d: "Stabilizes cardiac membranes; doesn't lower K.", s: "48" }, [
                  N("Insulin + glucose (D50)", { a: "2 shift K into cells", d: "Temporary.", s: "48" }, [
                    N("Binder or hemodialysis", { a: "3 remove it", d: "Correcting acidemia also helps.", s: "48" })
                  ])
                ])
              ])
            ])
          ])
        ])
      },

      /* ------------------------------------------------------------ systems */
      {
        id: "systems", title: "Uremia head to toe", icon: "🧍", lo: ["LO 2", "LO 14", "LO 15"], layout: "spine",
        ask: "For each organ system, what does uremia cause, and what do you do about it?",
        center: "Uremic syndrome", centerI: "🧍", centerS: "8-10, 20-25",
        centerD: "Waste build-up and inflammation make every tissue malfunction.",
        branches: [
          N("Brain + nerves", { i: "🧠", col: "violet", s: "9-10" }, [
            N("Early", { a: "first", l: ["cognitive decline", "memory problems", "insomnia", "↓ DTRs + vibration → falls"], s: "9" }, [
              N("Late", { a: "then", l: ["irritability", "asterixis", "lethargy", "encephalopathy", "seizures"], s: "10" })
            ]),
            N("Neuropathy: stocking-glove, restless legs, foot drop, autonomic", { s: "10" })
          ]),
          N("Gut (early + frequent)", { i: "🤢", col: "orange", l: ["metallic taste", "N, anorexia", "weight loss", "gastritis, PUD", "GI bleeding"], s: "8" }),
          N("Skin", { i: "🖐️", col: "gold", l: ["yellow skin", "severe itching → excoriations", "brown distal nail bed, splinter hemorrhages, pale nails"], s: "25" }),
          N("Hormones", { i: "⚧", col: "pink", rail: true, s: "20, 23" }, [
            N("Women: ↓ estrogen/progesterone, anovulation; pregnancy rare + 50% fetal death", { s: "20" }),
            N("Men: ↓ testosterone → impotence, low libido", { s: "20" }),
            N("Hypothyroidism more common (and hard to diagnose)", { s: "23" })
          ]),
          N("Immunity", { i: "🦠", col: "red", d: "Humoral + cellular dysfunction: relatively immunosuppressed.", s: "21" }, [
            N("More + worse infections (sepsis = #2 ESRD death); weak vaccine response → keep flu, pneumococcal, hep B up to date", { k: "key", s: "21, 49" })
          ]),
          N("Metabolism", { i: "⚗️", col: "blue", rail: true, s: "22-24" }, [
            N("Insulin needs change: more resistance but less renal insulin clearance", { s: "22" }),
            N("Brittle diabetes: kidney no longer makes glucose → hypoglycemia", { k: "key", s: "22" }),
            N("High triglycerides → faster arteriosclerosis", { s: "23" }),
            N("Metabolic acidosis → oral sodium bicarbonate tablets", { s: "24" })
          ])
        ]
      },

      /* ------------------------------------------------------------ LO 16 NSF */
      {
        id: "nsf", title: "Nephrogenic systemic fibrosis", icon: "🧲", lo: ["LO 16"], layout: "tree",
        ask: "What causes NSF, what does it look like, and how do you prevent it?",
        tree: N("Gadolinium MRI contrast in a patient with low GFR", { i: "🧲", d: "Case reports from 1997-2000.", s: "26" }, [
          N("Gadolinium activates fibroblasts + macrophages", { a: "so", s: "30" }, [
            N("Fibrosis of skin (and muscle, fascia, lungs, heart)", { a: "causing", d: "First called nephrogenic fibrosing dermopathy, but deeper organs can scar too.", s: "26" }, [
              N("Look", { a: "on exam", rail: true, s: "27-29" }, [
                N("Symmetric, indurated papules/plaques/nodules ± redness", { s: "27" }),
                N("Starts at ankles, legs, feet, hands → moves proximal; head spared", { k: "key", s: "27" }),
                N("Edema first → mistaken for cellulitis", { s: "27" }),
                N("Woody peau d'orange skin; flexion contractures", { s: "28-29" })
              ]),
              N("Skin biopsy, weeks-months after exposure", { a: "diagnose", s: "30" }, [
                N("Chronic, unremitting, NO treatment", { k: "bad", a: "course", s: "30" })
              ])
            ])
          ]),
          N("Prevent: avoid gadolinium if GFR < 30-44", { a: "so", k: "good", d: "Some gadolinium agents are safer.", s: "30" })
        ])
      },

      /* ------------------------------------------------------------ cases */
      {
        id: "cases", title: "Putting it together: Doug, Martin, Harlan", icon: "🧑‍⚕️", lo: ["Review"], layout: "spine",
        ask: "For each patient, what type of AKI is it, what caused it, and what do you do?",
        center: "Three hospital cases", centerI: "🧑‍⚕️", centerS: "56-65",
        centerD: "Each case is one AKI type: a drug, a blood-pressure drop, and a sick patient with many possibilities.",
        branches: [
          N("Doug: knee replacement + gout", { i: "💊", col: "orange", k: "case", d: "47 y, ketorolac (Toradol) post-op, then indomethacin for gout. Creatinine 0.9 → 1.8 overnight.", s: "56-57" }, [
            N("NSAID AKI", { a: "it's", k: "key", d: "Blocked prostaglandins → afferent constriction (hemodynamic, pre-renal type); NSAIDs can also cause AIN.", s: "57" }, [
              N("Stop NSAIDs; gout → renal-dose colchicine or steroids; hydrate; avoid nephrotoxins; daily labs; delay discharge", { k: "good", a: "plan", s: "58" })
            ])
          ]),
          N("Martin: open cholecystectomy", { i: "🩸", col: "blue", k: "case", d: "82 y, SBP in the 70s several times + EBL 500 mL; POD 1 dizzy sitting up, BP 88/40.", s: "59-60" }, [
            N("Pre-renal AKI from hypotension + blood loss", { a: "it's", k: "key", d: "Expect BUN:Cr > 20, FeNa < 1%.", s: "61" }, [
              N("Orthostatics, UOP/bladder scan, stat BMP + CBC, I/Os; fluid boluses (blood if Hgb fell), stop nephrotoxins, hold antihypertensives", { k: "good", a: "plan", s: "60-61" })
            ])
          ]),
          N("Harlan: sick, short of breath", { i: "🫁", col: "red", k: "case", d: "77 y, DM 15 y + HTN 30 y (CKD risk), 3 weeks SOB, productive cough, fever 102.3, BP 98/62, sat 90%, rales, JVD, edema, dry mouth, daily alcohol.", s: "62-64" }, [
            N("Sepsis/pneumonia vs heart failure on top of likely CKD", { a: "think", d: "Low BP + infection → pre-renal or ischemic ATN risk.", s: "62-64" }, [
              N("CBC, BMP, UA + urine Na/Cr, lactate, cultures, procalcitonin, CXR, BNP, troponin, ECG, LFTs, echo; renal US if Cr high", { k: "good", a: "work-up", s: "65" })
            ])
          ]),
          N("Quick review answers", { i: "✅", col: "green", rail: true, s: "51-55" }, [
            N("Common AKI cause: hypotension; aminoglycosides", { s: "51-52" }),
            N("Common CKD cause: diabetes", { s: "53" }),
            N("Best HD access: AV fistula", { s: "54" }),
            N("Friction rub in uremia: pericarditis", { s: "55" })
          ])
        ]
      }
    ]
  });
}());
