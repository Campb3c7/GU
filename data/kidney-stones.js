/* Kidney Stones (Raaf). Learn/Test/Apply by section, from the deck (source-material/text/kidney-stones.md).
   The syllabus lists no objectives for this lecture; the sections follow the deck's own outline (slide 2),
   written as objectives in source-material/objectives.md. No doses or statistics are tested; size cutoffs
   that decide management are. Every drug is named by generic AND brand. Anything not in the deck is
   marked "(standard teaching)".
   q(prompt, answer, [3 wrong], why, card) builds a question with the answer first; app.js shuffles choices.
   Objective ids are progress keys: never rename. Only append questions. */
(function () {
  "use strict";
  function q(prompt, answer, wrong, why, card) {
    var o = { prompt: prompt, choices: [answer].concat(wrong), correct: 0, explanation: why };
    if (card != null) o.card = card;
    return o;
  }
  window.GU_OBJECTIVES = window.GU_OBJECTIVES || {};
  window.GU_OBJECTIVES["kidney-stones"] = [
    /* ------------------------------------------------------------ 1 */
    {
      id: "01-formation-and-types",
      title: "1. How stones form and the four stone types",
      description: "Describe how kidney stones form and the four stone types (calcium, struvite, uric acid, cystine) with their causes and clues.",
      cards: [
        { title: "How a stone forms", highYield: true, html:
          "<p>Urine = solutes (calcium, oxalate, phosphate, uric acid…) dissolved in water.</p>" +
          "<p><b>More solute</b> (hypercalciuria, high oxalate or uric acid) or <b>less solvent</b> (dehydration) → <b>supersaturation</b> → crystals <b>precipitate</b> → crystals grow into a <b>stone</b>.</p>" +
          "<p><b>Randall's plaque</b>: calcification on injured papillary tissue that anchors calcium oxalate stones (the starting point for most of them).</p>" +
          "<p>Risk: men more than women, <b>obesity, diabetes</b>, gout, low fluid, high animal protein, family history, and above all a <b>prior stone</b> (recurrence is common).</p>" +
          "<div class=\"box-hy\"><span class=\"lbl\">Key point</span>Stones = metabolic imbalance + dehydration.</div>" },
        { title: "The four stone types", highYield: true, html:
          "<table><tr><th>Type</th><th>Cause</th><th>Urine pH</th><th>Clue</th><th>X-ray</th></tr>" +
          "<tr><td><b>Calcium</b> (oxalate > phosphate), most common</td><td>Hyperparathyroidism, immobilization, absorptive or renal hypercalciuria, low dietary calcium</td><td>Any</td><td>Randall's plaque</td><td>Radiopaque</td></tr>" +
          "<tr><td><b>Struvite</b> (Mg-ammonium-phosphate)</td><td>Urea-splitting bacteria: <b>Proteus</b>, Providencia, Klebsiella, Staph; women with recurrent UTI</td><td><b>Alkaline (>7)</b></td><td><b>Coffin-lid</b> crystals, <b>staghorn</b></td><td>Faint</td></tr>" +
          "<tr><td><b>Uric acid</b></td><td><b>Gout</b>, purines (beer, shellfish, red meat)</td><td><b>Acidic</b></td><td>Stone seen on CT, not on x-ray</td><td><b>Radiolucent</b></td></tr>" +
          "<tr><td><b>Cystine</b> (rare)</td><td><b>Cystinuria</b>: autosomal recessive proximal tubule defect; children</td><td>Acidic favors</td><td><b>Hexagonal</b> crystals</td><td>Faint</td></tr></table>" +
          "<div class=\"box-hy\"><span class=\"lbl\">Mnemonic</span><b>Coffin lid</b> = struvite (an infection stone can be deadly); <b>Hex</b>agon = cystine (\"six letters, six sides\"); uric acid is the <b>invisible</b> one.</div>" },
        { title: "The low-calcium paradox", highYield: true, html:
          "<p>Dietary calcium binds oxalate in the gut → insoluble calcium oxalate leaves in the <b>stool</b>. A <b>low-calcium diet</b> leaves oxalate free to be absorbed → <b>more urine oxalate → more stones</b>.</p>" +
          "<p>Two routes, one endpoint: <b>direct</b> (hypercalciuria floods the urine) and <b>indirect</b> (low dietary calcium → high urine oxalate) both end in calcium oxalate supersaturation.</p>" +
          "<div class=\"box-hy\"><span class=\"lbl\">Key point</span>Do <b>not</b> restrict calcium. Normal calcium, low sodium, low animal protein beat a low-calcium diet.</div>" },
        { title: "Struvite and staghorn", highYield: false, html:
          "<p>Urease from Proteus and friends splits urea → ammonia → <b>alkaline urine</b> → phosphate precipitates as struvite.</p>" +
          "<p>Often <b>no typical colic</b>: UTI, mild flank pain, hematuria, pH over 7, struvite crystals.</p>" +
          "<p>Struvite is the <b>most common cause of staghorn calculi</b>. Antibiotics penetrate poorly → persistent infection, <b>urosepsis</b> risk and loss of renal function → most need <b>surgery (PCNL)</b>.</p>" }
      ],
      test: [
        q("What process turns concentrated urine into crystals?", "Supersaturation then precipitation", ["Filtration", "Secretion", "Hemolysis"], "Solutes come out of solution once urine is supersaturated.", 0),
        q("Which stone type is the most common?", "Calcium oxalate", ["Struvite", "Uric acid", "Cystine"], "Calcium stones are by far the most common, mostly oxalate.", 1),
        q("Which stone forms in alkaline urine from urea-splitting bacteria?", "Struvite", ["Uric acid", "Cystine", "Calcium oxalate from dehydration"], "Urease makes ammonia and raises pH.", 1),
        q("Which stone is radiolucent on KUB?", "Uric acid", ["Calcium oxalate", "Calcium phosphate", "Struvite"], "Uric acid contains no calcium.", 1),
        q("Which crystal shape points to cystinuria?", "Hexagonal", ["Coffin lid", "Envelope", "Needle-shaped only"], "Cystine crystals are hexagonal.", 1),
        q("Why does a low-calcium diet increase calcium oxalate stones?", "More oxalate is absorbed when less calcium binds it in the gut", ["It raises PTH and bone loss only", "It alkalinizes the urine", "It increases urine volume"], "Dietary calcium normally traps oxalate in stool.", 2),
        q("What is the most common cause of a staghorn calculus?", "Struvite", ["Cystine", "Uric acid", "Calcium phosphate"], "Infection stones grow into casts of the pelvis.", 3),
        q("Which condition causes calcium stones through bone turnover?", "Immobilization", ["Gout", "Cystinuria", "Proteus UTI"], "Bone resorption raises urine calcium.", 1)
      ],
      apply: [
        q("A woman with recurrent UTIs has urine pH 8, coffin-lid crystals and a branching renal stone. What is the stone and what does it need?", "Struvite staghorn needing surgical removal", ["Uric acid stone needing potassium citrate (Urocit-K) only", "Cystine stone needing a low-calcium diet", "Calcium oxalate stone needing observation"], "Infected staghorn stones are removed because antibiotics cannot clear them.", 3),
        q("A man with gout has severe colic; CT shows a ureteral stone that is not seen on KUB. Which stone?", "Uric acid", ["Calcium oxalate", "Struvite", "Calcium phosphate"], "Gout plus a radiolucent stone means uric acid.", 1),
        q("A 10-year-old whose brother has stones has hexagonal urine crystals. What is the cause?", "Cystinuria, an autosomal recessive tubule defect", ["Primary hyperparathyroidism", "Proteus infection", "High purine diet"], "Hexagonal crystals in a child mean cystinuria.", 1),
        q("A calcium oxalate stone former cut out all dairy and now forms more stones. Why?", "Low dietary calcium raised her urine oxalate", ["Dairy protects only against uric acid stones", "She now has struvite stones", "Dairy raises urine pH"], "Without gut calcium, oxalate is absorbed.", 2),
        q("A woman with recurrent calcium stones has high serum calcium and kidney stones since her 40s. What should you look for?", "Primary hyperparathyroidism", ["Cystinuria", "Gout", "Proteus UTI"], "High PTH drives hypercalciuria.", 1)
      ]
    },
    /* ------------------------------------------------------------ 2 */
    {
      id: "02-pain-function-passage",
      title: "2. Pain, kidney function and stone passage",
      description: "Explain why stones cause pain, how obstruction affects kidney function, and what determines spontaneous passage.",
      cards: [
        { title: "Why it hurts", highYield: true, html:
          "<p>Stone <b>obstructs</b> the ureter → urine backs up (<b>hydronephrosis</b>) → kidney stretches against <b>Gerota's fascia</b> → flank pain. A moving stone also hurts.</p>" +
          "<p>An <b>isolated, nonobstructing intrarenal stone does not hurt</b>.</p>" +
          "<p><b>Kidney function:</b> one blocked kidney rarely raises creatinine because the other <b>compensates</b>. A rising creatinine → think <b>solitary kidney</b> or preexisting renal disease. Ureteral stones rarely obstruct completely, so <b>observation up to 4 weeks</b> is reasonable.</p>" },
        { title: "Will it pass?", highYield: true, html:
          "<p>Depends on <b>size, shape, location, degree of obstruction</b>. Size and location are the strongest predictors.</p>" +
          "<table><tr><th>Likely to pass</th><th>Unlikely to pass</th></tr>" +
          "<tr><td><b>4 mm or smaller</b><br>Smooth<br>Distal ureter</td><td><b>Over 10 mm</b><br>Irregular or sharp edges<br>Proximal ureter</td></tr></table>" +
          "<p>Most stones that pass do so <b>within 4 weeks</b>. Stones look larger on x-ray and smaller on CT.</p>" },
        { title: "Where stones get stuck", highYield: true, html:
          "<ol><li><b>UPJ</b> (ureteropelvic junction): the renal pelvis narrows into the ureter.</li>" +
          "<li><b>Pelvic brim</b>: the ureter crosses over the iliac vessels.</li>" +
          "<li><b>UVJ</b> (ureterovesical junction): <b>most common site</b>, the most constricted part, where the ureter tunnels through the bladder muscle.</li></ol>" +
          "<div class=\"box-hy\"><span class=\"lbl\">Mnemonic</span>Top to bottom: <b>U</b>p, <b>P</b>elvis, <b>V</b>esicle → UPJ, pelvic brim, UVJ (the last is the tightest).</div>" }
      ],
      test: [
        q("What does an obstructed kidney press against to cause flank pain?", "Gerota's fascia", ["The liver capsule", "The diaphragm", "The psoas tendon"], "Hydronephrosis stretches the surrounding fascia.", 0),
        q("Which stone usually causes no pain?", "A nonobstructing intrarenal stone", ["A UVJ stone", "A migrating ureteral stone", "A UPJ stone"], "Pain needs obstruction or movement.", 0),
        q("Why does creatinine usually stay normal with one obstructed kidney?", "The other kidney compensates", ["Obstruction lowers creatinine", "Creatinine is not filtered", "The stone absorbs creatinine"], "One working kidney clears enough creatinine.", 0),
        q("What is the most common site of stone obstruction?", "UVJ", ["UPJ", "Pelvic brim", "Bladder neck"], "The UVJ is the narrowest point.", 2),
        q("Stones of what size or smaller usually pass on their own?", "4 mm", ["10 mm", "15 mm", "2 cm"], "Small stones pass most often.", 1),
        q("Stones larger than what are unlikely to pass?", "10 mm", ["2 mm", "4 mm", "6 mm"], "Large stones usually need help.", 1),
        q("Which two features best predict spontaneous passage?", "Size and location", ["Age and sex", "Urine pH and color", "Pain and nausea"], "Small distal stones pass best.", 1)
      ],
      apply: [
        q("A patient with a unilateral 5 mm ureteral stone has a creatinine double his baseline. What should you ask about?", "Whether he has only one kidney or prior kidney disease", ["His calcium intake", "His alcohol intake", "His last colonoscopy"], "A healthy second kidney would prevent the rise.", 0),
        q("Two patients have 7 mm stones, one at the UPJ and one at the UVJ. Which is more likely to pass?", "The UVJ stone", ["The UPJ stone", "Both equally", "Neither can pass"], "Distal stones pass more readily.", 1),
        q("A 3 mm smooth distal ureteral stone with controlled pain and normal labs. What is reasonable?", "Observation for passage, up to 4 weeks", ["Emergent PCNL", "Open surgery", "Nephrectomy"], "Small distal stones usually pass.", 1),
        q("A 14 mm jagged proximal ureteral stone. How likely is spontaneous passage?", "Unlikely", ["Very likely within a day", "Certain", "Size does not matter"], "Large, irregular and proximal all lower passage.", 1)
      ]
    },
    /* ------------------------------------------------------------ 3 */
    {
      id: "03-presentation-mimics",
      title: "3. Clinical presentation, mimics and DDx",
      description: "Recognize the clinical presentation of nephrolithiasis, its important mimics and differential diagnosis, and risk factors for a poor outcome.",
      cards: [
        { title: "The classic patient", highYield: true, html:
          "<ul><li><b>Flank pain radiating to the groin</b>, crampy and intermittent; \"colic\" is a misnomer because it varies in intensity rather than going away.</li>" +
          "<li><b>Restless, writhing</b>, cannot get comfortable (an acute abdomen lies still with a board-like belly).</li>" +
          "<li><b>Nausea and vomiting.</b> <b>Hematuria</b> in most (gross or microscopic).</li>" +
          "<li>CVA or lower quadrant tenderness. Unilateral CVA pain + abrupt onset + hematuria = a stone is very likely.</li>" +
          "<li>History: <b>prior stones</b> (most important), family history, low fluid, high animal protein, gout, hyperparathyroidism.</li></ul>" },
        { title: "Symptoms by location", highYield: true, html:
          "<table><tr><th>Location</th><th>Symptoms</th></tr>" +
          "<tr><td>Kidney (nonobstructing)</td><td>Painless; gross hematuria (more often a <b>cancer</b> clue)</td></tr>" +
          "<tr><td><b>Proximal/upper ureter</b></td><td>Flank/CVA pain, may radiate to the abdomen</td></tr>" +
          "<tr><td><b>Mid-ureter</b></td><td>Lower quadrant pain</td></tr>" +
          "<tr><td><b>Distal ureter/UVJ</b></td><td>Urgency, frequency, dysuria: <b>mimics cystitis</b></td></tr>" +
          "<tr><td>Bladder / urethra</td><td>Frequency, weak stream, retention / pain on passing</td></tr></table>" },
        { title: "Red flags and mimics", highYield: true, html:
          "<p><b>Watch for infection:</b> fever/chills, nitrites, leukocyte esterase, WBCs, or <b>sepsis</b> (hypotension, tachycardia, leukocytosis) → superimposed UTI behind the stone: culture it.</p>" +
          "<p><b>Ruptured AAA</b>: a ruptured AAA is most often misdiagnosed as a stone; flank pain to the groin, but <b>stones do not cause hypotension</b>. Get a <b>CT</b>.</p>" +
          "<p><b>Renal artery infarction</b>: occluded renal artery → flank pain, hematuria, proteinuria, low function; <b>noncontrast CT may miss it</b> early.</p>" +
          "<p><b>DDx:</b> vascular (dissection, AAA, renal embolism), renal (pyelonephritis, RCC, infarct, hemorrhage), ureter (clot, stricture, tumor), bladder (tumor, cystitis), GI (biliary colic, pancreatitis, appendicitis, hernia, diverticulitis, obstruction), gyn (<b>ectopic</b>, <b>ovarian torsion</b>, endometriosis), GU (<b>testicular torsion</b>, epididymitis).</p>" },
        { title: "Risk factors for a poor outcome", highYield: false, html:
          "<table><tr><th>Renal function at risk</th><th>Hard prior stones</th><th>Infection</th></tr>" +
          "<tr><td>Diabetes, hypertension, renal insufficiency, <b>single kidney</b>, horseshoe kidney, <b>transplanted kidney</b>, <b>bilateral obstruction</b></td><td>Extractions, stents, ureterostomy tubes, lithotripsy</td><td>Fever, hypotension, systemic illness, UTI</td></tr></table>" }
      ],
      test: [
        q("How does a stone patient typically behave on exam?", "Restless and writhing", ["Lying perfectly still", "Asleep", "Confused"], "Colic makes patients move to find comfort.", 0),
        q("Which history item matters most for a suspected stone?", "Prior kidney stones", ["Childhood asthma", "Recent dental work", "Vaccination history"], "A past stone strongly predicts another.", 0),
        q("A distal ureteral stone can mimic what?", "Cystitis", ["Pneumonia", "Gastritis", "Migraine"], "Bladder irritation causes urgency, frequency and dysuria.", 1),
        q("Painless gross hematuria without colic is more associated with what?", "Malignancy", ["An obstructing ureteral stone", "Dehydration", "Exercise"], "Painless hematuria needs a cancer workup.", 1),
        q("What is the most dangerous misdiagnosis in a patient labeled with a stone?", "Ruptured AAA", ["Cystitis", "Muscle strain", "Constipation"], "Missing an AAA can be fatal.", 2),
        q("Which vital sign is NOT caused by a simple stone?", "Hypotension", ["Tachycardia from pain", "Mild hypertension from pain", "Normal temperature"], "Hypotension means something else, like AAA or sepsis.", 2),
        q("Which kidney situation raises the risk of a poor stone outcome?", "Single or transplanted kidney", ["Two normal kidneys", "Normal creatinine", "No prior stones"], "No backup kidney means function is at risk.", 3)
      ],
      apply: [
        q("A 72-year-old smoker has first-time left flank pain to the groin and BP 84/50. What next?", "Emergent CT for ruptured AAA", ["Ketorolac (Toradol) and discharge", "Tamsulosin (Flomax) trial", "Urine culture and wait"], "Hypotension does not fit a stone.", 2),
        q("A 24-year-old woman has right lower quadrant pain radiating to the groin and hematuria. Which test cannot be skipped?", "Urine pregnancy test", ["Lipid panel", "Thyroid panel", "Hemoglobin A1c"], "Ectopic pregnancy is on the differential.", 2),
        q("A stone patient has a temperature of 39 °C, HR 118, BP 92/58 and WBC 18. What is going on?", "Infected obstructing stone with sepsis", ["Uncomplicated renal colic", "Uric acid stone", "Pain-related fever only"], "Infection behind obstruction causes sepsis.", 2),
        q("A patient with atrial fibrillation has flank pain, hematuria and a normal noncontrast CT. What should you consider?", "Renal artery infarction", ["Uric acid stone only", "Cystitis", "Normal finding, discharge"], "Emboli can infarct the kidney and early noncontrast CT can miss it (standard teaching for the AF link).", 2),
        q("A man has frequency, urgency and dysuria with colicky groin pain and a normal culture. Where is the stone?", "Distal ureter near the bladder", ["Upper pole of the kidney", "UPJ", "Renal pelvis"], "Distal stones irritate the bladder.", 1)
      ]
    },
    /* ------------------------------------------------------------ 4 */
    {
      id: "04-diagnostic-workup",
      title: "4. Diagnostic workup",
      description: "Describe the diagnostic workup: labs and the choice of imaging.",
      cards: [
        { title: "Labs", highYield: true, html:
          "<p>Suspect a stone with <b>hematuria</b>; <b>imaging confirms</b>.</p>" +
          "<p>Labs look for <b>infection, kidney dysfunction and pregnancy</b>:</p>" +
          "<ul><li><b>UA</b> + <b>culture and sensitivities</b>. Hematuria supports the diagnosis, but <b>no hematuria does not exclude</b> a stone.</li>" +
          "<li><b>CBC, BMP</b> (creatinine).</li>" +
          "<li><b>Urine hCG</b> in every female of childbearing potential; positive → think <b>ectopic</b>.</li></ul>" },
        { title: "Imaging choice", highYield: true, html:
          "<table><tr><th>Test</th><th>When</th><th>Strengths</th><th>Limits</th></tr>" +
          "<tr><td><b>Noncontrast CT abd/pelvis</b></td><td><b>Gold standard</b>; suspected first-time stone</td><td>Very sensitive and specific; size, location, hydronephrosis, fat stranding; finds other pathology; fast</td><td>Radiation; no renal function; misses some vascular causes (AAA detail, infarct), appendicitis, abscess</td></tr>" +
          "<tr><td><b>Ultrasound</b> kidneys and bladder</td><td><b>Pregnancy</b>, children, not a CT candidate</td><td>No radiation; hydronephrosis; Doppler flow</td><td>Misses small stones; less accurate for size and location; operator-dependent; obesity</td></tr>" +
          "<tr><td><b>KUB</b></td><td><b>Follow</b> a radiopaque stone already seen on CT</td><td>Low radiation</td><td>Not sensitive or specific enough to diagnose; misses uric acid (radiolucent)</td></tr></table>" +
          "<div class=\"box-hy\"><span class=\"lbl\">Key point</span>CT finds it, ultrasound for pregnancy and kids, KUB follows it.</div>" }
      ],
      test: [
        q("What is the gold standard imaging for a kidney stone?", "Noncontrast CT abdomen/pelvis", ["KUB", "Ultrasound", "MRI"], "CT finds nearly all stones and shows obstruction.", 1),
        q("Which imaging is preferred in pregnancy?", "Renal ultrasound", ["Noncontrast CT", "KUB", "CT with contrast"], "Ultrasound avoids radiation.", 1),
        q("What is KUB used for in stone care?", "Following a known radiopaque stone", ["Diagnosing a first stone", "Ruling out a stone", "Seeing uric acid stones"], "KUB tracks stones already seen on CT.", 1),
        q("What can noncontrast CT not assess?", "Renal function", ["Stone size", "Hydronephrosis", "Stone location"], "Function needs contrast.", 1),
        q("Which three things do labs evaluate in a stone patient?", "Infection, kidney dysfunction and pregnancy", ["Lipids, glucose and thyroid", "Liver, heart and pancreas", "Iron, B12 and folate"], "These change management.", 0),
        q("Does a normal UA without blood rule out a stone?", "No", ["Yes, always", "Only in men", "Only in children"], "Some stone patients have no hematuria.", 0)
      ],
      apply: [
        q("A 40-year-old man has his first episode of flank pain to the groin with hematuria. Which imaging?", "Noncontrast CT abdomen/pelvis", ["KUB alone", "MRI", "CT angiogram only"], "Suspected first stones are imaged with CT.", 1),
        q("A woman of childbearing age with renal colic has not had imaging yet. What lab comes first?", "Urine hCG", ["Lipase", "Troponin", "TSH"], "Pregnancy changes imaging and raises ectopic concern.", 0),
        q("A patient with a 6 mm radiopaque ureteral stone seen on CT returns in a week. How can you follow it with less radiation?", "KUB", ["Repeat CT every day", "Cystoscopy", "MRI with gadolinium"], "KUB follows visible stones.", 1),
        q("A stone patient's UA shows nitrites and WBCs. What else must be sent?", "Urine culture and sensitivities", ["Stool culture", "Throat swab", "Sputum culture"], "Infection behind a stone needs targeted therapy.", 0)
      ]
    },
    /* ------------------------------------------------------------ 5 */
    {
      id: "05-medical-treatment",
      title: "5. Medical treatment: pain, nausea, admission and MET",
      description: "Describe treatment: pain and nausea control, who is admitted, and medical expulsion therapy.",
      cards: [
        { title: "Pain control", highYield: true, html:
          "<p>Goals: relieve <b>pain</b>, assess <b>kidney function</b>, judge <b>likelihood of passage</b>.</p>" +
          "<p><b>NSAIDs first line</b> when kidney function allows: inhibit <b>prostaglandin synthesis</b> acting directly on the ureter; fewer rescue meds and <b>less vomiting</b> than opioids.</p>" +
          "<p><b>Ketorolac (Toradol)</b> IV (faster than IM/PO). Avoid in <b>age over 65, pregnancy</b>, and with diabetes, <b>CKD</b> or GI bleed.</p>" +
          "<p><b>Opioids</b> (morphine, hydromorphone (Dilaudid), oxycodone (Percocet), hydrocodone (Vicodin)) only when <b>NSAIDs are contraindicated, GFR is under 30</b>, or relief is inadequate.</p>" +
          "<p><b>IV fluids</b> correct a deficit only: extra hydration does not improve pain or passage.</p>" },
        { title: "Nausea control", highYield: true, html:
          "<table><tr><th>Drug</th><th>Notes</th></tr>" +
          "<tr><td><b>Ondansetron (Zofran)</b></td><td>Commonly used</td></tr>" +
          "<tr><td><b>Metoclopramide (Reglan)</b></td><td>Only antiemetic studied in renal colic; <b>blocks CNS dopamine receptors</b>; less sedating; pain relief equal to narcotics</td></tr></table>" +
          "<div class=\"box-hy\"><span class=\"lbl\">Key point</span>Both prolong the <b>QT</b>.</div>" },
        { title: "Who is admitted", highYield: true, html:
          "<p>Admit for <b>fever or other signs of infection</b>, or <b>renal insufficiency</b>. Also hospitalize for <b>intractable pain</b>, worsening renal function, <b>irregular or proximal</b> stones, or <b>return ED visits</b> for pain.</p>" +
          "<p>Infected: IV antibiotics such as <b>cefepime</b>, <b>piperacillin-tazobactam (Zosyn)</b> or <b>ciprofloxacin</b> (Cipro).</p>" },
        { title: "Medical expulsion therapy (MET)", highYield: true, html:
          "<p><b>Alpha-blockers relax ureteral smooth muscle</b> → faster passage, less pain, fewer hospitalizations.</p>" +
          "<p><b>Tamsulosin (Flomax)</b> daily for <b>up to 4 weeks</b>; most used alpha-blocker.</p>" +
          "<ul><li><b>Strong</b> recommendation: stones <b>10 mm or smaller in the distal ureter</b> (best for stones over 5 mm).</li>" +
          "<li><b>Conditional</b>: mid or proximal ureter.</li>" +
          "<li>Side effect: <b>orthostatic hypotension</b>, but trials show no significant adverse effects over placebo.</li></ul>" }
      ],
      test: [
        q("What is first-line pain control for renal colic with normal kidneys?", "NSAIDs", ["Opioids", "Acetaminophen alone", "Gabapentin"], "NSAIDs relieve colic best with less vomiting.", 0),
        q("How do NSAIDs relieve ureteral colic?", "They inhibit prostaglandin synthesis", ["They block dopamine", "They relax skeletal muscle", "They dissolve stones"], "Prostaglandins drive ureteral pain.", 0),
        q("Below what GFR are opioids used instead of NSAIDs?", "30", ["90", "60", "120"], "Severe kidney impairment rules out NSAIDs.", 0),
        q("Which antiemetic blocks CNS dopamine receptors and also relieves colic?", "Metoclopramide (Reglan)", ["Ondansetron (Zofran)", "Meclizine (Antivert)", "Scopolamine (Transderm Scop)"], "Metoclopramide was studied in renal colic.", 1),
        q("Which stone patients are admitted?", "Those with fever/infection or renal insufficiency", ["All patients with stones", "Only patients over 80", "Only uric acid stones"], "These are the admission criteria.", 2),
        q("How does tamsulosin (Flomax) help a stone pass?", "It relaxes ureteral smooth muscle", ["It dissolves calcium", "It raises urine output", "It treats infection"], "Alpha-blockade relaxes the ureter.", 3),
        q("Which stones have a strong recommendation for MET?", "Distal ureteral stones 10 mm or smaller", ["Staghorn stones", "Renal stones over 2 cm", "Nonobstructing kidney stones"], "MET works best for small distal stones.", 3),
        q("Does aggressive IV hydration speed stone passage?", "No", ["Yes, always", "Only for uric acid stones", "Only with diuretics"], "Fluids only correct a deficit.", 0)
      ],
      apply: [
        q("A 30-year-old with a 7 mm distal ureteral stone, normal creatinine, no fever, pain controlled. What do you prescribe?", "NSAID plus tamsulosin (Flomax), with a strainer and urology follow-up", ["IV antibiotics and admission", "Emergent PCNL", "Opioids only and no follow-up"], "Uncomplicated distal stones get pain control and MET.", 3),
        q("A 70-year-old with CKD stage 4 has renal colic. Which pain medicine?", "Hydromorphone (Dilaudid)", ["Ketorolac (Toradol)", "Ibuprofen (Motrin)", "Naproxen (Aleve)"], "Age and low GFR rule out NSAIDs.", 0),
        q("A stone patient is vomiting and has a prolonged QT on ECG. What caution applies to the usual antiemetics?", "Ondansetron (Zofran) and metoclopramide (Reglan) both prolong the QT", ["Neither has cardiac effects", "Only metoclopramide (Reglan) is safe", "Both shorten the QT"], "Both carry QT risk.", 1),
        q("A stone patient has a fever and positive UA. Which plan fits?", "Admit and give IV antibiotics such as piperacillin-tazobactam (Zosyn)", ["Discharge with tamsulosin (Flomax)", "Oral NSAIDs and a strainer", "Low-calcium diet"], "Infection with a stone is admitted.", 2),
        q("A man on tamsulosin (Flomax) for a stone feels dizzy when he stands up. Why?", "Orthostatic hypotension from alpha-blockade", ["Hypoglycemia", "Hyperkalemia", "Stone migration"], "Alpha-blockers lower blood pressure on standing.", 3)
      ]
    },
    /* ------------------------------------------------------------ 6 */
    {
      id: "06-surgery-and-disposition",
      title: "6. Surgery, disposition and follow-up",
      description: "Describe surgical options and when each is used, discharge, and follow-up.",
      cards: [
        { title: "The procedures", highYield: true, html:
          "<table><tr><th>Procedure</th><th>How</th><th>Best for / notes</th></tr>" +
          "<tr><td><b>Shock wave lithotripsy (SWL)</b></td><td>Shock waves from outside break the stone; fragments pass in urine</td><td><b>Least invasive</b>. <b>Contraindicated in pregnancy and coagulopathy</b>; less effective in obesity</td></tr>" +
          "<tr><td><b>Ureteroscopy (URS)</b></td><td>Scope up urethra → bladder → ureter; <b>laser</b> + <b>basket</b></td><td>Most stones removed painlessly; often a <b>stent</b> after (swelling, solitary kidney, injury, abnormal anatomy)</td></tr>" +
          "<tr><td><b>PCNL</b></td><td>Small <b>flank incision</b>, nephroscope into the kidney; drain/stent may be left</td><td><b>Over 2 cm</b>, <b>staghorn</b>, lower pole</td></tr>" +
          "<tr><td><b>Open surgery</b></td><td>Rare</td><td>Failed endoscopy, complex staghorn, complex anatomy, morbid obesity</td></tr></table>" +
          "<p>SWL and URS are the most common.</p>" },
        { title: "Choosing by size (AUA)", highYield: true, html:
          "<table><tr><th>Stone</th><th>Choice</th></tr>" +
          "<tr><td>10 mm or less, ureter</td><td>Try <b>tamsulosin (Flomax)</b> up to 4 weeks; SWL/URS if pain or infection</td></tr>" +
          "<tr><td>Under 1 cm, any renal location</td><td>SWL or URS</td></tr>" +
          "<tr><td>1-2 cm, not lower pole</td><td>SWL or URS</td></tr>" +
          "<tr><td>1-2 cm, <b>lower pole</b></td><td>URS or <b>PCNL (preferred)</b></td></tr>" +
          "<tr><td><b>Over 2 cm</b> or staghorn</td><td><b>PCNL</b> first line</td></tr></table>" +
          "<p>Lower pole stones clear poorly because fragments must travel upward.</p>" },
        { title: "Emergencies and rules of thumb", highYield: true, html:
          "<p><b>Emergent surgery:</b> obstructing stone + <b>confirmed UTI</b>, or <b>bilateral obstruction + AKI</b>.</p>" +
          "<p><b>Infection or sepsis with obstruction → urgent drainage first</b>; remove the stone later. Concurrent UTI → treat it first.</p>" +
          "<p>No surgery for <b>asymptomatic stones under 5 mm</b>.</p>" +
          "<div class=\"box-hy\"><span class=\"lbl\">Key point</span>Infected + obstructed = drain it now, stone later.</div>" },
        { title: "Disposition and follow-up", highYield: true, html:
          "<p><b>Home:</b> most stones <b>under 6 mm</b> without renal impairment or infection.</p>" +
          "<p><b>Hospitalize:</b> intractable pain, infection, worsening renal function, irregular or proximal stones, return ED visits for pain.</p>" +
          "<p><b>At discharge:</b> a <b>strainer</b> (stone analysis guides prevention), an NSAID plus an oral opioid, and return precautions: <b>fever, vomiting, intractable pain</b>.</p>" +
          "<p><b>Urology within 7 days</b>. Hematuria with no stone on imaging also needs urology.</p>" }
      ],
      test: [
        q("Which stone procedure is the least invasive?", "Shock wave lithotripsy", ["Ureteroscopy", "PCNL", "Open surgery"], "SWL works from outside the body.", 0),
        q("Shock wave lithotripsy is contraindicated in which two situations?", "Pregnancy and coagulopathy", ["Gout and diabetes", "Age over 50 and hypertension", "Small stones and men"], "These are the listed contraindications.", 0),
        q("What is the first-line procedure for a stone over 2 cm?", "PCNL", ["SWL", "URS", "Tamsulosin (Flomax)"], "PCNL clears large stones best.", 1),
        q("Which two situations need emergent stone surgery?", "Obstruction with confirmed UTI, or bilateral obstruction with AKI", ["Any 5 mm stone or any hematuria", "Pain alone or nausea alone", "Uric acid stone or gout"], "Infection or loss of both kidneys is an emergency.", 2),
        q("A septic patient with an obstructing stone needs what first?", "Urgent drainage", ["Shock wave lithotripsy", "Laser ureteroscopy", "A low-calcium diet"], "Decompress infected urine before treating the stone.", 2),
        q("How soon should a discharged stone patient see urology?", "Within 7 days", ["Within 6 months", "Only if pain returns", "Never"], "Early follow-up works up the cause.", 3),
        q("Why is a strainer given at discharge?", "To catch the stone for analysis", ["To measure urine output", "To prevent passage", "To test for blood"], "Stone type guides prevention.", 3)
      ],
      apply: [
        q("A 1.6 cm lower pole renal stone needs treatment. Which procedure is preferred?", "PCNL", ["SWL", "Tamsulosin (Flomax)", "Observation"], "Lower pole 1-2 cm stones favor PCNL.", 1),
        q("A pregnant patient's stone needs a procedure. Which should not be used?", "Shock wave lithotripsy", ["Ureteroscopy", "Ureteral stent", "Observation with analgesia"], "SWL is contraindicated in pregnancy.", 0),
        q("A patient has bilateral obstructing stones and a creatinine three times baseline. What is needed?", "Emergent surgical intervention", ["Tamsulosin (Flomax) and discharge", "Repeat imaging in 4 weeks", "Low-sodium diet only"], "Bilateral obstruction with AKI is emergent.", 2),
        q("A 5 mm distal stone, normal creatinine, no fever, pain controlled. What is the disposition?", "Home with a strainer, pain medicines and urology within 7 days", ["Admit for antibiotics", "Emergent ureteroscopy", "Discharge with no follow-up"], "Small uncomplicated stones go home.", 3),
        q("A stone patient returns to the ED for the third time with uncontrolled pain. What now?", "Hospitalize", ["Discharge again with the same plan", "Stop all pain medicine", "Start a low-calcium diet"], "Return visits for pain are an admission criterion.", 3),
        q("After ureteroscopy in a patient with a solitary kidney, what is usually placed?", "A ureteral stent", ["A chest tube", "Nothing", "A nephrectomy drain"], "A single kidney cannot risk blocked drainage.", 0)
      ]
    },
    /* ------------------------------------------------------------ 7 */
    {
      id: "07-prevention",
      title: "7. Recurrent stones and prevention",
      description: "Describe the evaluation of recurrent stones and prevention by diet and by medication for each stone type.",
      cards: [
        { title: "Diet and fluids", highYield: true, html:
          "<p>Drink enough to make <b>2 liters of urine a day</b>.</p>" +
          "<p><b>Low sodium, normal calcium</b>, less <b>nondairy animal protein</b>, less <b>sucrose and fructose</b> (soda).</p>" +
          "<p>Limit: <b>oxalate</b> foods (spinach, beets, nuts, chocolate), <b>salt</b>, <b>cola</b>, <b>animal protein</b> (purines, acidifies urine).</p>" +
          "<p>Uric acid stones: limit <b>purines</b> (beer, shellfish, red meat).</p>" },
        { title: "Recurrent stones: metabolic workup", highYield: true, html:
          "<p>Any patient with <b>recurrent stones</b> gets a <b>metabolic evaluation</b> (renal deterioration is more likely):</p>" +
          "<ul><li><b>Stone composition analysis</b></li><li><b>24-hour urine</b></li><li>Calcium, phosphorus, BUN/Cr, albumin; abnormal calcium → <b>intact PTH and vitamin D</b></li><li>Uric acid stones → <b>serum uric acid</b></li></ul>" },
        { title: "Drugs by stone type", highYield: true, html:
          "<table><tr><th>Drug</th><th>For</th><th>Why it works</th></tr>" +
          "<tr><td><b>Thiazide diuretic</b> (hydrochlorothiazide (Microzide))</td><td>Calcium stones with <b>high urine calcium</b></td><td>Lowers urine calcium (standard teaching: more distal calcium reabsorption)</td></tr>" +
          "<tr><td><b>Potassium citrate</b> (Urocit-K)</td><td>Calcium stones with <b>low urine citrate</b>; <b>first line for uric acid and cystine</b></td><td>Raises urine pH; citrate binds calcium</td></tr>" +
          "<tr><td><b>Allopurinol</b> (Zyloprim)</td><td>Calcium oxalate stones with <b>high urine uric acid</b></td><td>Lowers uric acid production (standard teaching: xanthine oxidase inhibitor)</td></tr></table>" +
          "<div class=\"box-hy\"><span class=\"lbl\">Mnemonic</span><b>T</b>hiazide for <b>T</b>oo much calcium; <b>Cit</b>rate for <b>Cit</b>rate-low, uric acid and <b>cys</b>tine (\"citrate alkalinizes\"); <b>Allo</b>purinol for <b>all</b> that uric acid.</div>" }
      ],
      test: [
        q("What urine output goal prevents stones?", "About 2 liters a day", ["About 500 mL a day", "About 8 liters a day", "No goal"], "Dilute urine prevents supersaturation.", 0),
        q("Which diet is recommended for calcium stone prevention?", "Low sodium, normal calcium, less nondairy animal protein", ["Low calcium, high sodium", "High protein, low fluid", "No dairy at all"], "This diet lowers urine calcium and oxalate.", 0),
        q("Which patients need a metabolic evaluation for stones?", "Recurrent stone formers", ["Everyone with one small stone", "Only children", "Only women"], "Recurrence raises the risk of kidney damage.", 1),
        q("Which drug treats calcium stones with high urine calcium?", "Thiazide diuretic", ["Allopurinol (Zyloprim)", "Tamsulosin (Flomax)", "Furosemide (Lasix)"], "Thiazides lower urine calcium.", 2),
        q("What is first-line prevention for cystine stones?", "Potassium citrate (Urocit-K)", ["Thiazide diuretic", "Allopurinol (Zyloprim)", "Low-calcium diet"], "Alkaline urine dissolves cystine better.", 2),
        q("Which drug prevents calcium oxalate stones in a patient with high urine uric acid?", "Allopurinol (Zyloprim)", ["Thiazide diuretic", "Potassium citrate (Urocit-K) only for cystine", "Ondansetron (Zofran)"], "It lowers uric acid.", 2)
      ],
      apply: [
        q("A man has his third calcium stone. What should be ordered?", "Stone analysis and a 24-hour urine", ["Cystoscopy only", "Renal biopsy", "No workup needed"], "Recurrent stones need a metabolic evaluation.", 1),
        q("A recurrent stone former has a high serum calcium on the metabolic workup. What next?", "Intact PTH and vitamin D", ["TSH", "Serum lipase", "Cortisol"], "Hypercalcemia suggests hyperparathyroidism.", 1),
        q("A 24-hour urine shows low citrate in a calcium stone former. Which drug?", "Potassium citrate (Urocit-K)", ["Allopurinol (Zyloprim)", "Thiazide diuretic", "Tamsulosin (Flomax)"], "Citrate replaces what is missing.", 2),
        q("A man with gout forms uric acid stones. Which diet change and drug fit best?", "Limit beer, shellfish and red meat; potassium citrate (Urocit-K)", ["Limit milk; thiazide diuretic", "Limit water; tamsulosin (Flomax)", "Limit fruit; furosemide (Lasix)"], "Less purine and alkaline urine prevent uric acid stones.", 2),
        q("A 24-hour urine shows high calcium in a calcium oxalate stone former. Which drug?", "Thiazide diuretic", ["Potassium citrate (Urocit-K) for cystine only", "Allopurinol (Zyloprim)", "Loop diuretic"], "Thiazides lower urine calcium.", 2)
      ]
    },
    /* ------------------------------------------------------------ 8 */
    {
      id: "08-pregnancy",
      title: "8. Kidney stones in pregnancy",
      description: "Describe the presentation, imaging and treatment of kidney stones in pregnancy.",
      cards: [
        { title: "Stones in pregnancy", highYield: true, html:
          "<p>Most present in the <b>second or third trimester</b>, with a presentation <b>like nonpregnant</b> patients (flank pain, hematuria).</p>" +
          "<p><b>Ultrasound</b> is the study of choice, but most pregnant patients have <b>physiologic hydronephrosis</b>, so it is harder to read.</p>" +
          "<p>Not enough? <b>Low-dose CT or MRI</b> with <b>urology and OB</b>; ACOG accepts CT in emergencies.</p>" +
          "<table><tr><th>Use</th><th>Avoid</th></tr>" +
          "<tr><td><b>Narcotics</b> (most used)<br><b>Alpha-blockers</b> (acceptable)</td><td><b>NSAIDs</b> such as ketorolac (Toradol)<br><b>Shock wave lithotripsy</b></td></tr></table>" }
      ],
      test: [
        q("What is the imaging study of choice for a stone in pregnancy?", "Ultrasound", ["Noncontrast CT", "KUB", "CT urogram with contrast"], "Ultrasound avoids radiation.", 0),
        q("Why is hydronephrosis hard to interpret in pregnancy?", "Most pregnant patients have physiologic hydronephrosis", ["The kidneys are hidden by the uterus always", "Hydronephrosis never occurs in pregnancy", "Ultrasound cannot be used"], "The ureters dilate normally in pregnancy.", 0),
        q("Which pain medicine class is avoided for stones in pregnancy?", "NSAIDs", ["Opioids", "Acetaminophen", "Local anesthetics"], "NSAIDs are not used in pregnancy.", 0),
        q("Are alpha-blockers acceptable for a stone in pregnancy?", "Yes", ["No, never", "Only after 36 weeks", "Only with NSAIDs"], "The deck lists them as acceptable.", 0)
      ],
      apply: [
        q("A 28-week pregnant woman has right flank pain and hematuria. Ultrasound is unclear. What next?", "Low-dose CT or MRI after urology and OB input", ["Standard CT with contrast without discussion", "Shock wave lithotripsy", "Discharge without imaging"], "These are acceptable after ultrasound.", 0),
        q("A pregnant woman with a 5 mm distal stone needs pain control and help passing it. Which plan?", "Opioid analgesia and tamsulosin (Flomax)", ["Ketorolac (Toradol) and tamsulosin (Flomax)", "Ibuprofen (Motrin) and lithotripsy", "No treatment"], "NSAIDs are avoided; alpha-blockers are acceptable.", 0),
        q("A pregnant patient's stone fails to pass and needs removal. Which procedure is contraindicated?", "Shock wave lithotripsy", ["Ureteroscopy", "Ureteral stent", "Nephrostomy"], "SWL is contraindicated in pregnancy.", 0)
      ]
    }
  ];
})();
