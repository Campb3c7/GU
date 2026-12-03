/* Brain maps: GU Malignancy (Wireman), 73 slides, 5 lessons. Facts are from the deck; anything else is marked
   "(standard teaching)". No survival statistics (the LOs don't ask for them). Map ids and box positions are progress
   keys: add boxes at the END of a kids list. */
(function () {
  "use strict";
  var N = BrainMaps.N;

  BrainMaps.lecture("gu-nephrology", {
    id: "gu-malignancy",
    title: "GU Malignancy",
    short: "Malignancy",
    by: "Wireman",
    slides: 73,
    maps: [

      /* ------------------------------------------------------------ whole lecture */
      {
        id: "big", title: "The whole lecture on one page", icon: "🧠", lo: ["All lessons"], layout: "spine",
        ask: "For each of the five cancers: what cell type, who gets it, how it shows up, the key test and the main treatment?",
        center: "Five GU cancers", centerI: "🎗️", centerS: "2",
        centerD: "Same five questions for each: cell type → who/risk → presentation → gold-standard test → treatment. Tap a branch's ↗ for the full map.",
        branches: [
          N("Kidney: RCC", { i: "🫘", col: "orange", go: "rcc", l: ["clear cell", "50-70 y, M 2:1", "smoking, obesity", "incidental on CT", "nephrectomy"], d: "Most found incidentally on imaging; classic triad is rare.", s: "4-13" }),
          N("Bladder: urothelial", { i: "🎈", col: "red", go: "bladder", l: ["urothelial 90%", "smoking #1", "PAINLESS hematuria", "cystoscopy", "TURBT"], d: "The most common GU-tract malignancy.", s: "18-30" }),
          N("Penis: squamous cell", { i: "🍆", col: "pink", go: "penile", l: ["SCC 95%", "> 60 y", "HPV, phimosis", "painless lesion", "biopsy if no infection / > 6 wk"], s: "33-39" }),
          N("Testis: germ cell", { i: "🥚", col: "blue", go: "testis", l: ["GCT 95%", "15-40 y", "cryptorchidism", "painless lump", "scrotal US", "inguinal orchiectomy"], d: "Most common solid cancer in young men; very treatable.", s: "42-56" }),
          N("Prostate: adenocarcinoma", { i: "🌰", col: "violet", go: "prostate", l: ["most common male cancer", "> 65 y, Black men", "found by screening", "PSA → biopsy", "Gleason decides"], s: "59-71" }),
          N("Kids: Wilms tumor", { i: "🧒", col: "green", go: "wilms", l: ["2-5 y", "abdominal mass", "US first"], s: "14-15" }),
          N("Which sign → which cancer?", { i: "🔀", col: "gold", go: "signs", d: "Hematuria, a lump, a lesion or a lab number: how each points to a cancer.", s: "8, 21, 35, 46, 60" })
        ]
      },

      /* ------------------------------------------------------------ signs */
      {
        id: "signs", title: "From sign to cancer", icon: "🔀", lo: ["All lessons"], layout: "tree",
        ask: "A patient has painless hematuria, a testicular lump, a penile sore or a high PSA: where does each lead?",
        tree: [
          N("Hematuria", { i: "🩸", col: "red", d: "The most common sign of BOTH kidney and bladder cancer.", s: "8, 21" }, [
            N("How else does it come?", { a: "ask", vs: true, s: "8, 21" }, [
              N("Painless, intermittent ± irritative voiding; normal exam", { col: "red", s: "21" }, [
                N("Bladder cancer → cystoscopy", { k: "key", go: "bladder", d: "Especially a smoker or chemical worker.", s: "20-22" })
              ]),
              N("+ flank pain, flank mass (rarely all 3)", { col: "orange", s: "8" }, [
                N("RCC → CT with and without contrast", { k: "key", go: "rcc", s: "10" })
              ])
            ])
          ]),
          N("Painless testicular nodule/swelling", { i: "🥚", col: "blue", d: "A firm solid testicular mass is cancer until proven otherwise.", s: "46" }, [
            N("Scrotal ultrasound (gold standard)", { a: "order", k: "key", go: "testis", s: "48" })
          ]),
          N("Painless penile lump or non-healing ulcer", { i: "📍", col: "pink", s: "35" }, [
            N("Signs of infection?", { a: "ask", vs: true, s: "36" }, [
              N("Yes → treat infection first", { s: "36" }),
              N("No, or not better in 6 wk → biopsy", { k: "key", go: "penile", s: "36" })
            ])
          ]),
          N("No symptoms, abnormal PSA", { i: "🧪", col: "violet", d: "Prostate cancer is usually silent and found on screening; DRE is more often normal.", s: "60" }, [
            N("Repeat or refer by the PSA rules", { k: "key", go: "prostate-psa", s: "63" })
          ]),
          N("Child with an abdominal mass", { i: "🧒", col: "green", s: "14" }, [
            N("Wilms → ultrasound first", { k: "key", go: "wilms", s: "15" })
          ])
        ]
      },

      /* ------------------------------------------------------------ RCC */
      {
        id: "rcc", title: "Renal cell carcinoma", icon: "🫘", lo: ["Renal 1-8"], layout: "tree",
        ask: "Who gets RCC, why is it called the great mimicker, and how is it diagnosed and treated?",
        tree: N("Kidney cancer types", { i: "🫘", d: "RCC is the most common. Others: transitional cell (urothelial) of the renal pelvis (acts like bladder cancer), Wilms (children), renal sarcoma (rare).", s: "4" }, [
          N("Who", { a: "RCC", rail: true, s: "5-7" }, [
            N("Usually 50-70 y, men 2:1", { s: "5" }),
            N("Highest incidence: Hispanic + Native American", { s: "5" }),
            N("Hereditary ~4%: von Hippel-Lindau (multiple tumors; RCC drives short life expectancy)", { k: "key", s: "5" }),
            N("Risk ↑: SMOKING, obesity (esp. women), HTN, long-term dialysis, family history", { k: "key", s: "7" }),
            N("Risk ↓: modest alcohol, plant-based diet, fatty fish", { s: "7" })
          ]),
          N("How it shows up", { a: "presents", s: "8-9" }, [
            N("Usually asymptomatic → incidental on imaging", { k: "key", s: "5, 8" }),
            N("Classic triad: hematuria + flank pain + palpable mass (few have all 3)", { s: "8" }),
            N("Most common sign: hematuria", { s: "8" }),
            N("'Great mimicker': paraneoplastic syndromes", { k: "key", l: ["Stauffer: liver dysfunction WITHOUT liver mets", "erythrocytosis", "hypercalcemia", "Cushing", "HTN", "high ESR"], s: "9" })
          ]),
          N("Workup", { a: "then", s: "10-11" }, [
            N("US first (optional) → CT with + without contrast = gold standard", { k: "key", d: "Size, consistency, enhancement, extension; accurate staging. MRI if CT is inconclusive.", s: "10" }, [
              N("Tissue usually from the nephrectomy, not a needle biopsy", { a: "confirm", s: "11" }, [
                N("Subtypes", { a: "histology", l: ["clear cell 75% (VHL)", "papillary 15%", "other 10% (chromophobe, oncocytoma)"], s: "11" })
              ])
            ])
          ]),
          N("Treatment", { a: "treat", vs: true, s: "12" }, [
            N("Localized", { col: "green", d: "Radical nephrectomy (partial for small or bilateral). Adjuvant pembrolizumab (Keytruda) for 1 year if high recurrence risk.", s: "12" }),
            N("Advanced / metastatic", { col: "red", d: "Biopsy a metastatic site to confirm; clinical trials; targeted + immunotherapy combinations (e.g. pembrolizumab + axitinib).", s: "12" })
          ])
        ])
      },

      /* ------------------------------------------------------------ Wilms */
      {
        id: "wilms", title: "Wilms tumor (nephroblastoma)", icon: "🧒", lo: ["Renal 9"], layout: "tree",
        ask: "What age, what genetic link, what histology matters, and what is the workup order?",
        tree: N("Most common childhood kidney tumor", { i: "🧒", d: "Usually diagnosed at 2-5 years, mostly in healthy children.", s: "14" }, [
          N("Genetics: 10% with malformations (WAGR / 11p deletion)", { a: "link", k: "key", s: "14" }),
          N("Histology decides prognosis", { a: "and", vs: true, s: "14" }, [
            N("Favorable: most curable", { col: "green", s: "14" }),
            N("Anaplastic (10%): poor prognosis", { col: "red", s: "14" })
          ]),
          N("Asymptomatic abdominal mass", { a: "most common sign", k: "key", d: "Found by a family member or at a well-child check. May add pain, hematuria, anorexia, N/V, fever, HTN.", s: "14" }, [
            N("Ultrasound first", { a: "1", d: "Can tell it apart from other masses.", s: "15" }, [
              N("Then ALL of: abdominal CT (w + w/o), CXR for lung mets, tissue diagnosis", { a: "2", s: "15" }, [
                N("Clinical trial; surgery + chemo ± radiation", { k: "good", a: "treat", s: "15" })
              ])
            ])
          ])
        ])
      },

      /* ------------------------------------------------------------ bladder */
      {
        id: "bladder", title: "Bladder cancer", icon: "🎈", lo: ["Bladder 1-8"], layout: "tree",
        ask: "Who gets it, what is the gold-standard test, and what splits treatment into two paths?",
        tree: N("Most common GU-tract malignancy", { i: "🎈", d: "Urothelial (transitional cell) carcinoma ~90% in the US/Europe. Usually 50-70 y, men 3:1, but women do worse (diagnosed later). Most common in White patients; Black patients present more advanced.", s: "18" }, [
          N("Risk factors", { a: "who", rail: true, s: "20" }, [
            N("TOBACCO (#1)", { k: "key", s: "20" }),
            N("Chemical, textile, rubber, printing work", { s: "20" }),
            N("Chronic bladder infections", { s: "20" }),
            N("Analgesic abuse (acetaminophen, non-aspirin NSAIDs)", { s: "20" }),
            N("Cyclophosphamide", { s: "20" }),
            N("Schistosomiasis (Africa, Middle East)", { s: "20" })
          ]),
          N("PAINLESS hematuria ± irritative voiding, intermittent; exam normal", { a: "presents", k: "key", d: "DDx: UTI, cystitis, prostatitis, stones, BPH, renal cancer.", s: "21" }, [
            N("UA (RBCs, rule out UTI) + cytology", { a: "1", d: "Cytology: poor sensitivity, good specificity.", s: "22" }, [
              N("Cystoscopy = gold standard", { a: "2", k: "key", s: "22" }, [
                N("TURBT", { a: "lesion seen →", d: "Removes the tumor (diagnostic AND therapeutic): pathology gives type, grade, depth, margins.", s: "23-24" }, [
                  N("CT urography (or CT A/P w + w/o)", { a: "3", d: "Images the upper tract to rule out a second primary. MRI works too; IVP is old.", s: "25" }, [
                    N("Has it invaded MUSCLE?", { a: "the fork", vs: true, k: "key", s: "26" }, [
                      N("NMIBC (Tis, Ta, T1)", { col: "green", d: "Everyone gets one post-op intravesical chemo instillation; then risk-stratify (low/intermediate/high) for more intravesical therapy or cystectomy; lifelong surveillance.", s: "26-27" }),
                      N("MIBC (T2+)", { col: "red", d: "Risk of nodes + mets → chest imaging (± bone scan, PET). Gold standard: neoadjuvant chemo → radical cystectomy. Metastatic: chemo + immunotherapy.", s: "26, 28-29" })
                    ])
                  ])
                ])
              ])
            ])
          ])
        ])
      },

      /* ------------------------------------------------------------ penile */
      {
        id: "penile", title: "Penile cancer", icon: "📍", lo: ["Penile 1-4"], layout: "tree",
        ask: "When do you biopsy a penile lesion, how do you check the nodes, and how does size change the surgery?",
        tree: N("Squamous cell carcinoma (95%)", { i: "📍", d: "Rare in the US, common in resource-limited countries; higher in Hispanic men; usually > 60 y.", s: "33" }, [
          N("Risk factors", { a: "who", l: ["HPV / genital warts", "phimosis", "tobacco", "obesity", "HIV?"], s: "34" }),
          N("Painless lump or non-healing ulcer, often the glans", { a: "presents", k: "key", d: "Visible, so most are found early; inguinal nodes sometimes; distant mets rare.", s: "35" }, [
            N("Erythema, edema, discharge, warmth?", { a: "first ask", vs: true, s: "36" }, [
              N("Yes → treat infection (antibacterial/antifungal)", { col: "orange", s: "36" }, [
                N("Not resolved in 6 weeks → biopsy", { s: "36" })
              ]),
              N("No → biopsy (incisional or excisional)", { col: "red", k: "key", s: "36" })
            ]),
            N("Check the nodes", { a: "then", vs: true, s: "37" }, [
              N("Palpable inguinal nodes → FNA", { s: "37" }),
              N("No palpable nodes → CT", { s: "37" })
            ]),
            N("Treat by size + risk", { a: "then", rail: true, s: "38" }, [
              N("Small, low recurrence risk → organ-preserving (excision, laser, local radiation, partial penectomy)", { s: "38" }),
              N("Larger, higher risk → total penectomy", { s: "38" }),
              N("Invasive / + inguinal nodes → add chemo or radiation", { s: "38" })
            ])
          ])
        ])
      },

      /* ------------------------------------------------------------ testis */
      {
        id: "testis", title: "Testicular cancer", icon: "🥚", lo: ["Testicular 1-11"], layout: "tree",
        ask: "Seminoma vs nonseminoma: how do they differ on ultrasound and markers, and why never biopsy the testis?",
        tree: N("Most common solid cancer in men 15-40", { i: "🥚", d: "Rare and highly treatable when caught early; most often White men (rising in Black and Hispanic men). Teach monthly self-exams.", s: "42, 56" }, [
          N("Risk factors", { a: "who", rail: true, s: "45" }, [
            N("Cryptorchidism", { k: "key", s: "45" }),
            N("Hypospadias", { s: "45" }),
            N("Prior / family testicular cancer", { s: "45" }),
            N("Klinefelter, Down, Peutz-Jeghers", { s: "45" }),
            N("Suggested: heavy marijuana, in-utero estrogen, HIV", { s: "45" })
          ]),
          N("Painless nodule or swelling of one testis", { a: "presents", k: "key", d: "30% dull ache/heaviness; acute pain < 10%; rarely gynecomastia; supraclavicular node = mets.", s: "46" }, [
            N("Scrotal ultrasound (gold standard)", { a: "1", k: "key", s: "48" }, [
              N("What the US shows", { a: "read it", rail: true, s: "48-51" }, [
                N("Black (anechoic), well defined, no flow → benign cyst", { s: "48-49" }),
                N("Well-defined, uniform hypoechoic, solid, ↑ flow → seminoma", { s: "48, 50" }),
                N("Irregular, heterogeneous, cystic bits, microcalcifications → nonseminoma", { s: "48, 51" })
              ]),
              N("Tumor markers", { a: "2", d: "Help diagnose and stage, most useful for monitoring after treatment. NORMAL MARKERS DON'T RULE IT OUT.", s: "52" }, [
                N("Which marker", { a: "match", vs: true, s: "52" }, [
                  N("Seminoma", { col: "blue", l: ["PLAP ↑", "β-hCG may ↑", "AFP normal"], s: "52" }),
                  N("Nonseminoma", { col: "red", l: ["AFP ↑", "β-hCG ↑ (choriocarcinoma)", "LDH either"], s: "52" })
                ]),
                N("CT abdomen/pelvis + chest imaging for spread", { a: "3", s: "53" }, [
                  N("Radical INGUINAL orchiectomy = diagnosis + treatment", { a: "4", k: "key", d: "Never biopsy through the scrotum: it can spread cells. Offer sperm banking first.", s: "53" }, [
                    N("Advanced stage → cisplatin-based chemo", { a: "5", s: "54" })
                  ])
                ])
              ])
            ])
          ]),
          N("Two germ cell families (95%)", { a: "types", vs: true, s: "43-44" }, [
            N("Seminoma", { col: "blue", d: "Pure primitive germ cells: less aggressive, slower.", s: "43" }),
            N("Nonseminoma", { col: "red", l: ["yolk sac", "choriocarcinoma", "embryonal", "teratoma"], d: "A mix: aggressive, grows and invades fast.", s: "43" })
          ])
        ])
      },
      {
        id: "scrotal-ddx", title: "Testicular mass: the look-alikes", icon: "❓", lo: ["Testicular 4"], layout: "spine",
        ask: "What else can feel like a testicular mass, and which feature sends you to ultrasound?",
        center: "Lump or swelling in the scrotum", centerI: "❓", centerS: "46-47",
        centerD: "A firm, solid TESTICULAR mass is cancer until proven otherwise; most look-alikes are fluid, veins, inflammation or outside the testis.",
        branches: [
          N("Fluid", { i: "💧", col: "teal", rail: true, s: "47" }, [
            N("Hydrocele: fluid around the testis (transilluminates)", { s: "47" }),
            N("Epididymal cyst / spermatocele (sperm-filled cyst on the epididymis)", { s: "47" })
          ]),
          N("Vessels", { i: "🪱", col: "blue", rail: true, s: "47" }, [
            N("Varicocele: enlarged scrotal veins", { s: "47" }),
            N("Torsion: twisted cord (painful emergency)", { k: "bad", s: "47" })
          ]),
          N("Inflammation", { i: "🔥", col: "orange", rail: true, s: "47" }, [
            N("Orchitis", { s: "47" }),
            N("Epididymitis", { s: "47" })
          ]),
          N("From elsewhere", { i: "↘️", col: "gray", rail: true, s: "47" }, [
            N("Inguinal hernia", { s: "47" }),
            N("Referred renal colic", { s: "47" }),
            N("Sebaceous cyst, lipoma", { s: "47" })
          ]),
          N("Solid + in the testis + painless", { i: "🎗️", col: "red", k: "bad", go: "testis", s: "46" }, [
            N("Scrotal ultrasound now", { k: "key", s: "48" })
          ])
        ]
      },

      /* ------------------------------------------------------------ prostate PSA */
      {
        id: "prostate-psa", title: "Prostate cancer: who, screening, reading the PSA", icon: "🌰", lo: ["Prostate 1-7"], layout: "tree",
        ask: "When do you start PSA screening, and what do you do with each PSA result (including on finasteride)?",
        tree: [
          N("Most common male cancer (~1 in 10 men)", { i: "🌰", col: "violet", d: "Slow-growing adenocarcinoma; most men die of something else. Usually > 65 y, rare < 40.", s: "59" }, [
            N("Risk", { a: "who", l: ["first-degree relative", "Black men (highest incidence)", "BRCA, Lynch"], s: "59" }),
            N("Usually silent → found by screening", { a: "presents", k: "key", d: "Sometimes LUTS, hematuria, hematospermia; bone pain if metastatic (bone = most common site). DRE: asymmetry or nodule, but often normal.", s: "60" })
          ]),
          N("Screening trade-off", { i: "⚖️", col: "gold", vs: true, s: "61" }, [
            N("Benefits", { col: "green", d: "Fewer metastatic/late cancers and deaths; a simple blood draw.", s: "61" }),
            N("Risks", { col: "red", d: "False positives, biopsies, anxiety, treating a cancer that never would have mattered.", s: "61" })
          ]),
          N("PSA every 1-2 years", { i: "📅", col: "blue", s: "62" }, [
            N("Start", { a: "when", vs: true, s: "62" }, [
              N("Average risk: 50", { s: "62" }),
              N("Risk factor(s): 40-45", { s: "62" })
            ]),
            N("Stop ~70-75 or life expectancy < 10 years", { s: "62" })
          ]),
          N("Read the result", { i: "🧪", col: "red", k: "key", s: "63" }, [
            N("Rules", { a: "PSA (ng/mL)", rail: true, s: "63" }, [
              N("< 4: normal", { s: "63" }),
              N("4-10: repeat in 8 weeks; still > 4 → urology", { s: "63" }),
              N("> 10: urology", { s: "63" }),
              N("Rise ≥ 0.75: urology", { s: "63" }),
              N("On finasteride/dutasteride: ADD 2 to the result (they lower PSA); rise ≥ 0.5 → urology", { k: "key", s: "63" })
            ])
          ])
        ]
      },

      /* ------------------------------------------------------------ prostate treat */
      {
        id: "prostate", title: "Prostate cancer: Gleason, treatment, ADT, follow-up", icon: "🧬", lo: ["Prostate 8-10"], layout: "tree",
        ask: "How does the Gleason score choose the treatment, what does ADT do, and how is PSA followed afterwards?",
        tree: N("Urology: biopsy? (shared decision)", { i: "🔬", d: "TRUS- or MRI-guided biopsy → histopathology; specialists add MRI, PET, bone scan, genetics.", s: "64" }, [
          N("Gleason score", { a: "grade it", k: "key", d: "Higher = less like normal glands = more aggressive.", s: "64-66" }, [
            N("Low-intermediate (Gleason ≤ 7, localized)", { col: "green", d: "≤ 6 = low (grade group 1); 7 (3+4) favorable, 7 (4+3) unfavorable intermediate.", s: "66-67" }, [
              N("Shared decision: active surveillance OR prostatectomy / brachytherapy / external radiation", { a: "treat", k: "good", s: "67-68" })
            ]),
            N("High (Gleason 8-10, localized)", { col: "red", s: "66-67" }, [
              N("Radical prostatectomy + node dissection, OR radiation + neoadjuvant ADT", { a: "treat", s: "67" })
            ]),
            N("Advanced / metastatic", { col: "violet", s: "67" }, [
              N("Systemic: ADT, chemo, immunotherapy, palliative care", { a: "treat", s: "67" })
            ])
          ]),
          N("Androgen deprivation therapy", { a: "why ADT works", col: "orange", d: "Androgens feed prostate cancer; lowering testosterone slows or shrinks it. Surgical (orchiectomy) or medical. With radiation in high-risk; primary therapy in metastatic disease.", s: "69" }),
          N("Surveillance: PSA every 6-12 months", { a: "after treatment", col: "blue", s: "70" }, [
            N("After what?", { a: "read it by", vs: true, s: "70" }, [
              N("Prostatectomy", { d: "PSA should be undetectable (< 0.1); any detectable PSA = persistent/recurrent disease.", s: "70" }),
              N("Radiation", { d: "Benign tissue remains, so harder to read; rise > 2 above the lowest value (nadir) = relapse.", s: "70" })
            ])
          ])
        ])
      }
    ]
  });
}());
