/* Brain maps: GU Infections, UTI and Pyelonephritis (Raaf), 102 slides. Facts are from the deck; anything else is
   marked (standard teaching). Drugs by brand AND generic; no doses. Map ids and box positions are progress keys:
   add boxes at the END of a kids list. */
(function () {
  "use strict";
  var N = BrainMaps.N;

  BrainMaps.lecture("gu-nephrology", {
    id: "urinary-tract",
    title: "GU Infections: UTI, pyelonephritis and hematuria",
    short: "GU Infections",
    by: "Raaf",
    slides: 102,
    maps: [

      /* ------------------------------------------------------------ whole lecture */
      {
        id: "big", title: "The whole lecture on one page", icon: "🧠", lo: ["All LOs"], layout: "spine",
        ask: "Where on the spectrum is this patient, and how does that decide testing, drug and setting?",
        center: "Gut flora climbs the urethra", centerI: "🦠", centerS: "4, 7",
        centerD: "Most UTIs are rectal/perineal flora (E. coli ~75%) entering through the urethra. How far up it gets, and how sick the host is, decides everything else.",
        branches: [
          N("Who gets it + what bug", { i: "🧍‍♀️", col: "pink", go: "risk", s: "5-9" }),
          N("The spectrum: ASB → simple → complicated → urosepsis", { i: "📈", col: "red", go: "spectrum", s: "3, 10-25, 71" }),
          N("Urine tests: dipstick, micro, culture", { i: "🧪", col: "gold", go: "tests", s: "26-41" }),
          N("Imaging + look-alikes", { i: "🖥️", col: "blue", go: "imaging", s: "42-47" }),
          N("Antibiotics", { i: "💊", col: "green", go: "drugs", s: "50-55, 60-61" }),
          N("Home or hospital?", { i: "🏥", col: "orange", go: "dispo", s: "56-59" }),
          N("Recurrent UTI + prevention", { i: "🔁", col: "teal", go: "recurrent", s: "63-70" }),
          N("Special patients", { i: "🤰", col: "violet", go: "special", l: ["catheter", "pregnant", "older adult", "child"], s: "72-86" }),
          N("Hematuria", { i: "🩸", col: "red", go: "hematuria", s: "87-100" })
        ]
      },

      /* ------------------------------------------------------------ LO 1-3 risk */
      {
        id: "risk", title: "Risk factors, bugs and asymptomatic bacteriuria", icon: "🧍‍♀️", lo: ["LO 1", "LO 2", "LO 3"], layout: "tree",
        ask: "Why are young women at risk, which bug is #1, and when do you treat bacteria without symptoms?",
        tree: N("Flora enters through the urethra", { i: "🦠", s: "4" }, [
          N("Who", { a: "risk", col: "pink", s: "5-6" }, [
            N("Female (short urethra)", { a: "1", d: "Young women far outnumber men; frequent sex, new partner, diaphragm + spermicide add risk. The gap narrows in old age with BPH and instrumentation in men.", s: "5" }),
            N("Host factors", { a: "2", l: ["diabetes", "postmenopause", "poor emptying: neurogenic bladder, prolapse, BPH", "incontinence", "obstruction: stone, prostate", "pregnancy"], s: "6" })
          ]),
          N("Bugs", { a: "which", col: "orange", s: "7" }, [
            N("E. coli: most common (~75%)", { a: "#1", k: "key", s: "7" }),
            N("Others", { a: "then", l: ["Staph", "Klebsiella", "Proteus", "Enterobacter", "Pseudomonas"], s: "7" })
          ]),
          N("Asymptomatic bacteriuria", { a: "if no symptoms", col: "gold", d: "≥ 10⁵ CFU/mL without symptoms. Common in nursing homes and nearly universal with a catheter > 1 month.", s: "8" }, [
            N("Usually DON'T treat", { a: "rule", k: "key", s: "3, 73" }),
            N("Screen + treat only 2 groups", { a: "except", k: "good", l: ["pregnant women", "before invasive urologic procedures"], s: "9" })
          ])
        ])
      },

      /* ------------------------------------------------------------ LO 4-5, 13, 19 spectrum */
      {
        id: "spectrum", title: "Simple, complicated, pyelonephritis, urosepsis", icon: "📈", lo: ["LO 4", "LO 5", "LO 13", "LO 19"], layout: "tree",
        ask: "What single idea makes a UTI complicated, and what signs tell you it has spread?",
        tree: N("Symptomatic UTI", { i: "🦠", s: "10-25" }, [
          N("Uncomplicated (simple cystitis)", { a: "bladder only", col: "green", d: "Afebrile woman or man, no systemic signs, no flank pain/CVA tenderness. A diabetic, a man or an older adult WITHOUT systemic signs is still simple.", s: "11, 24" }, [
            N("Irritative voiding", { a: "shows", l: ["dysuria (best predictor)", "frequency", "urgency", "hesitancy", "suprapubic pain", "± gross hematuria"], d: "Vaginal discharge/irritation points to vaginitis, cervicitis or PID instead.", s: "12-13" })
          ]),
          N("Complicated", { a: "beyond the bladder", col: "orange", d: "Higher risk of treatment failure and recurrence.", s: "15" }, [
            N("Signs", { a: "any one", k: "key", l: ["fever, chills, rigors, new fatigue", "flank pain / CVA tenderness", "N/V", "pelvic/perineal pain in men (prostate)"], s: "16, 23" }),
            N("Risk factors", { a: "who", l: ["neonate", "pregnancy", "abnormal tract or function", "nursing home", "resistant/atypical bug", "immunosuppressed", "recent instrumentation, catheter"], s: "17, 25" }),
            N("Pyelonephritis", { a: "e.g.", col: "red", d: "Infected renal parenchyma/pelvis; 95% from ascending cystitis, 5% blood-borne. Flank pain, fever, CVA tenderness, tachycardia, N/V; + UA + culture; pelvic exam to rule out PID.", s: "18-19" }, [
              N("Missed pyelo is dangerous", { a: "complications", k: "bad", l: ["urosepsis", "acute bacterial nephritis", "renal abscess", "emphysematous pyelonephritis"], s: "21" })
            ])
          ]),
          N("Urosepsis", { a: "worst", col: "red", k: "bad", d: "T > 100.4 or < 96.8 °F, HR > 90, RR > 20, WBC up. Severe: hypotension, organ dysfunction, lactic acidosis, oliguria, AMS. Admit, IV antibiotics.", s: "22, 57-58" })
        ])
      },

      /* ------------------------------------------------------------ LO 6-11 tests */
      {
        id: "tests", title: "Urine tests: what each one tells you", icon: "🧪", lo: ["LO 6", "LO 7", "LO 8", "LO 9", "LO 10"], layout: "tree",
        ask: "Dipstick, microscopy, culture: what does each prove, and when do you need the culture?",
        tree: N("Clean-catch midstream urine", { i: "🥤", d: "Lab within 2 h or refrigerate; few epithelial cells = good sample. Catheter specimen if can't void, too ill, immobile, obese, or a small child; avoid needless caths (infection). Collect BEFORE antibiotics.", s: "28-29, 60" }, [
          N("Dipstick (in office)", { a: "quick", col: "gold", s: "30-34" }, [
            N("Leukocyte esterase = pyuria", { a: "1", s: "30" }),
            N("Nitrite = bacteria that convert nitrate", { a: "2", k: "key", d: "Very specific, poorly sensitive: a negative nitrite does NOT rule out UTI. Positive: E. coli, Klebsiella, Enterobacter. Negative bugs: Enterococcus, Staph, Pseudomonas, Acinetobacter.", s: "31-32" }),
            N("Both positive = highly predictive", { a: "together", k: "good", s: "30" })
          ]),
          N("Microscopic UA", { a: "lab", col: "blue", d: "> 5 WBC/HPF in a symptomatic patient suggests infection; no pyuria → think of something else. Any bacteria correlate with culture (unless contaminated).", s: "35-36" }),
          N("Culture + sensitivity: gold standard", { a: "send out", col: "violet", d: "UTI = ≥ 10⁵ CFU/mL + symptoms.", s: "27, 38" }, [
            N("Skip it", { a: "not needed", d: "Typical simple cystitis with + LE or nitrite: treat empirically.", s: "39" }),
            N("Order it", { a: "needed", k: "key", l: ["complicated UTI", "every pregnant woman", "adult men", "relapse/reinfection, recurrent UTI", "sepsis"], s: "40" })
          ]),
          N("No single test or symptom decides", { a: "so", col: "gray", k: "key", d: "History + dipstick + UA together.", s: "37" })
        ])
      },

      /* ------------------------------------------------------------ imaging */
      {
        id: "imaging", title: "Resistance, imaging and look-alikes", icon: "🖥️", lo: ["LO 10", "LO 11"], layout: "tree",
        ask: "When do you worry about resistance, when do you image, and what else burns on urination?",
        tree: N("Not getting better, or high risk?", { i: "🤔" }, [
          N("Multidrug resistance risk (last 3 months)", { a: "suspect MDR", col: "red", l: ["inpatient stay", "prior MDR gram-negative or FQ-resistant Pseudomonas", "used FQ, TMP-SMX or broad β-lactam"], s: "42" }),
          N("Image?", { a: "decide", col: "blue", s: "43-46" }, [
            N("Healthy cystitis or pyelo: NO", { a: "usually", k: "good", s: "43, 20" }),
            N("Image at the start if", { a: "yes", k: "key", l: ["sepsis", "stone or obstruction", "GFR ≤ 40", "DM, pregnancy, immunocompromise, febrile man"], s: "43" }),
            N("No response in 72 h → image", { a: "yes", k: "key", d: "Persistent fever or leukocytosis on the right antibiotics.", s: "44" }),
            N("Which test", { a: "pick", d: "US: obstruction, hydronephrosis, retention (post-void residual). Non-contrast CT: stones. Contrast CT: abscess, gas, parenchyma.", s: "45-46" })
          ]),
          N("Not a UTI? Dysuria look-alikes", { a: "differential", col: "gray", l: ["young women: vaginitis, STI, interstitial cystitis", "older women: GU syndrome of menopause", "young men: urethritis (STI)", "older men: prostatitis, BPH"], s: "47" })
        ])
      },

      /* ------------------------------------------------------------ LO 15-18 drugs */
      {
        id: "drugs", title: "Antibiotics and dysuria relief", icon: "💊", lo: ["LO 15", "LO 16", "LO 18"], layout: "tree",
        ask: "First, second, third line for cystitis, and why do the first-line drugs fail for pyelonephritis?",
        tree: N("Uncomplicated cystitis (not pregnant)", { i: "💊", s: "50-52" }, [
          N("1st line", { a: "start", col: "green", s: "50" }, [
            N("Nitrofurantoin (Macrobid)", { a: "1", d: "Avoid: possible early pyelo, CrCl < 60, chronic lung disease.", s: "50, 60" }),
            N("TMP-SMX (Bactrim DS)", { a: "2", d: "Avoid: hyperkalemia, local resistance > 20%, used in last 3 months.", s: "50" }),
            N("Fosfomycin (Monurol, standard teaching)", { a: "3", d: "Single dose; pricey; avoid if early pyelo.", s: "50" }),
            N("Pivmecillinam", { a: "4", d: "Newer, less available in the US; useful if MDR.", s: "50" })
          ]),
          N("2nd line: β-lactams", { a: "allergy", col: "blue", d: "Amoxicillin-clavulanate (Augmentin), cefadroxil, cephalexin (Keflex). Less effective; OK with lower kidney function.", s: "51" }),
          N("3rd line: fluoroquinolones", { a: "last", col: "orange", d: "Ciprofloxacin (Cipro), levofloxacin (Levaquin). Very effective but resistance rising; tendon rupture, neuropathy, QT prolongation.", s: "52" }),
          N("Add for comfort", { a: "adjunct", col: "gold", d: "More fluids, frequent voiding.", s: "53" }, [
            N("Phenazopyridine (Pyridium, AZO)", { a: "dysuria", k: "key", d: "Local bladder anesthetic, 2-day course. Turns urine and tears orange (not blood!); spoils dipstick reads. Rare: AKI, hemolytic anemia, methemoglobinemia.", s: "53-54" })
          ])
        ])
      },

      /* ------------------------------------------------------------ LO 12, 14 disposition */
      {
        id: "dispo", title: "Home or hospital: treating complicated UTI and pyelo", icon: "🏥", lo: ["LO 12", "LO 14", "LO 15"], layout: "tree",
        ask: "Who goes home on pills, who gets admitted, and what do you give each?",
        tree: N("Complicated UTI / pyelonephritis", { i: "🔥", d: "Same drugs for both. Culture every one.", s: "55, 61" }, [
          N("Home", { a: "healthy + taking PO", col: "green", d: "Cipro or levofloxacin (the cystitis 3rd line, but longer). Not nitrofurantoin or fosfomycin: they don't reach kidney tissue. Most respond in 48 h; no routine imaging.", s: "20, 55-56, 61" }, [
            N("Come back if", { a: "warn", k: "key", l: ["more pain", "fever", "vomiting", "still sick after 72 h → image, rethink"], s: "56" })
          ]),
          N("Admit", { a: "if", col: "red", l: ["intractable vomiting", "urosepsis / sepsis", "stone with infection", "failed outpatient", "pregnant with pyelo"], s: "57" }, [
            N("IV broad gram-negative coverage", { a: "treat", k: "good", d: "3rd-gen cephalosporin, fluoroquinolone or aminoglycoside after blood + urine cultures; fluids, analgesia, antiemetics.", s: "58" }),
            N("Worse prognosis", { a: "watch", l: ["old age", "stones/obstruction", "instrumentation", "DM", "CKD", "sickle cell", "cancer", "immunocompromise"], s: "59" })
          ]),
          N("Rules of thumb", { a: "always", col: "gold", k: "key", l: ["culture before antibiotics", "de-escalate to the narrowest drug", "check kidney function", "look at last C&S", "obese may need higher doses"], s: "60-61" })
        ])
      },

      /* ------------------------------------------------------------ LO 17 recurrent */
      {
        id: "recurrent", title: "Recurrent UTI and prevention", icon: "🔁", lo: ["LO 17"], layout: "tree",
        ask: "When is it 'recurrent', and which prevention fits which patient?",
        tree: N("≥ 2 in 6 months or ≥ 3 in a year", { i: "🔁", d: "Culture every one: reinfection (new bug) or relapse (incomplete treatment)? Prevent if it disrupts life.", s: "40, 65" }, [
          N("Habits first", { a: "1", col: "green", l: ["wipe front to back", "void after sex", "no bubble baths (kids)", "drink ~1.5 L/day", "cranberry/probiotics: mixed evidence"], s: "63-64" }),
          N("Antibiotic prophylaxis", { a: "2", col: "orange", d: "Low-dose nitrofurantoin, TMP-SMX or cephalexin, continuous or after sex only (if UTIs follow sex). Works but risks side effects and resistance.", s: "65-66" }),
          N("Antibiotic-sparing", { a: "3", col: "teal", s: "67-68" }, [
            N("Methenamine hippurate (Hiprex, standard teaching)", { a: "any adult", d: "Becomes formaldehyde in urine; no resistance. Reassess at 3-6 months.", s: "67" }),
            N("Vaginal estrogen (Premarin cream)", { a: "postmenopausal", d: "For atrophic vaginitis/GU syndrome of menopause; also eases urgency and frequency.", s: "68" })
          ]),
          N("Refer to urology", { a: "if", col: "blue", l: ["obstruction on imaging", "high post-void residual", "painful bladder syndrome", "neuro cause (cord injury)"], d: "Send all cultures, antibiotic courses and imaging.", s: "69" })
        ])
      },

      /* ------------------------------------------------------------ LO 20 special */
      {
        id: "special", title: "Catheters, pregnancy, older adults, children", icon: "🤰", lo: ["LO 20"], layout: "spine",
        ask: "How does each special group change who you test, what you give and where you treat?",
        center: "Special patients", centerI: "👥", centerS: "72-86",
        branches: [
          N("Chronic catheter", { i: "🧷", col: "gray", d: "Bacteriuria is expected: don't screen or treat without symptoms. Prevent: avoid/remove catheters, sterile placement (coated catheters and prophylaxis don't help). Symptomatic CAUTI: new fever, rigors, AMS, flank pain, hematuria, pelvic pain.", s: "73-75" }),
          N("Pregnant", { i: "🤰", col: "pink", d: "Progesterone dilates ureters + uterus squeezes the bladder → stasis. Screen everyone early with a culture and TREAT bacteriuria (it can become pyelo → preterm birth). Use cephalexin, nitrofurantoin, amoxicillin (TMP-SMX last resort, not 1st trimester); NO fluoroquinolones or tetracyclines. Pyelo: admit, IV 3rd-gen cephalosporin until afebrile 48 h, test of cure.", s: "76-80" }),
          N("Older adult", { i: "🧓", col: "orange", d: "Confusion or decline instead of fever; dipstick less reliable (bacteriuria common). Weaker kidneys, more side effects: C. diff, and AKI/hyperkalemia with TMP-SMX.", s: "81-82" }),
          N("Child", { i: "👶", col: "blue", d: "Top bacterial infection in febrile young kids. Infants: fever, irritability, poor feeding. Collect by cath or suprapubic tap, never a bag. ≤ 5 y: ultrasound after first febrile UTI; look for VUR and constipation.", s: "83-86" })
        ]
      },

      /* ------------------------------------------------------------ LO 21-23 hematuria */
      {
        id: "hematuria", title: "Hematuria: from dipstick to cystoscopy", icon: "🩸", lo: ["LO 21", "LO 22", "LO 23"], layout: "tree",
        ask: "Blood on a dipstick: how do you confirm it, who might have cancer, and how far do you work it up?",
        tree: N("Blood in the urine", { i: "🩸", d: "Gross = visible. Microscopic = ≥ 3 RBC/HPF on microscopy (a + dipstick must be confirmed).", s: "88, 95" }, [
          N("Transient cause?", { a: "first ask", col: "gray", l: ["menses", "hard exercise", "sex", "recent catheter"], d: "Repeat micro UA in 2-6 weeks.", s: "93" }),
          N("Causes", { a: "think", col: "orange", l: ["UTI (most common)", "stone (colicky flank pain)", "BPH", "cancer", "GN (after URI, casts, protein)", "trauma", "anticoagulants", "beets/dyes = red but no RBCs"], s: "89-92, 98" }),
          N("Cancer risk (urothelial)", { a: "stratify", col: "red", k: "bad", l: ["smoking", "older (F ≥ 60, M ≥ 40)", "male", "family history", "pelvic radiation", "chemical/dye work", "painless after 50"], s: "91, 100" }, [
            N("Low risk → repeat UA in 6 mo", { a: "low", s: "96" }),
            N("Intermediate → renal/bladder US + cystoscopy", { a: "mid", s: "96" }),
            N("High → CT urography + cystoscopy", { a: "high", k: "key", s: "96-97" })
          ]),
          N("Labs + exam", { a: "also", col: "blue", d: "Micro UA (gold standard), BMP, CBC, PT/PTT if anticoagulated. Exam: HTN + edema (nephrotic), fever, palpable kidney/bladder/AAA, petechiae.", s: "94-95" }),
          N("Treat the cause", { a: "manage", col: "green", k: "key", d: "After a UTI, recheck micro UA to prove the blood is gone. ANY gross hematuria in an adult → prompt urology.", s: "99" })
        ])
      }
    ]
  });
})();
