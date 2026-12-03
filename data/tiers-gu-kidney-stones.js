/* GU Tiers: Kidney Stones (Raaf, 86 slides), all three tiers, story format.
   The syllabus gives no LOs for this lecture, so the chunks follow the deck's outline (pathophysiology, presentation, work-up,
   treatment and disposition, recurrence and prevention, pregnancy), like the Slide by slide blocks. Facts follow
   source-material/text/kidney-stones.md; anything not in the deck is marked "(standard teaching)". Drugs are named by generic
   AND brand (brands not on the slides are standard teaching). No doses or statistics are tested; the deck's size cutoffs for
   passage and procedures are, because management turns on them.
   Chunk ids are progress keys and question order is too: never rename a chunk, only append pages and questions. */
(function () {
  "use strict";
  var T = window.GU_TIERS;
  if (!T) return;
  var D = "stones";
  function Q(prompt, answer, wrong, why) { return { prompt: prompt, answer: answer, wrong: wrong, why: why }; }
  function mn(x) { return '<div class="box-mnemonic"><span class="lbl">Memory hook</span>' + x + "</div>"; }
  function std(x) { return '<div class="box-fix"><span class="lbl">Standard teaching</span>' + x + "</div>"; }

  /* =============================== TIER 1 · FOUNDATIONS =============================== */
  T.units["t1|kidney-stones"] = { chunks: [
    { id: "how-form", title: "How a stone forms", goal: "Urine is solutes (calcium, sodium, potassium, uric acid, phosphate, oxalate) dissolved in water. When solutes get too concentrated the urine is supersaturated; particles precipitate as crystals, which clump and grow into a stone. Two drivers: more solute (high calcium, oxalate or uric acid) or less solvent (dehydration). Stones = metabolic imbalance + dehydration. More common in men, and strongly tied to obesity and diabetes; recurrence is common.",
      pages: [
        { title: "Too much in too little", fig: { type: "slide", deck: D, n: 4 },
          html: "<p>Like sugar in iced tea: past a point it won't dissolve. Urine that is <strong>supersaturated</strong> drops crystals out of solution, and crystals build into a stone.</p>" },
        { title: "Two ways to get there", fig: { type: "vs", a: ["More solute", "bad", ["High urine calcium", "High oxalate", "High uric acid"]], b: ["Less solvent", "bad", ["Dehydration", "Low fluid intake"]] },
          html: "<p>The deck's summary: kidney stones are a <strong>metabolic imbalance combined with dehydration</strong>.</p>" },
        { title: "Crystal to stone", fig: { type: "flow", steps: ["Supersaturated urine", "Particles precipitate", "Crystals clump", "A detectable stone"], hi: 0 },
          html: "<p>Who gets them: <strong>men more than women</strong>, people with <strong>obesity and diabetes</strong>, and above all people who have had one before: stones recur often.</p>" }
      ],
      remember: ["Supersaturation → precipitation → crystals → stone.", "Drivers: more solute (Ca, oxalate, uric acid) or less solvent (dehydration).", "Men > women; obesity, diabetes; high recurrence."],
      check: [
        Q("What starts kidney stone formation?", "Supersaturated urine", ["Bacteria in the bladder", "Low blood pressure", "Too much urine output"], "Over-concentrated solutes precipitate as crystals."),
        Q("Which change makes stones more likely?", "Dehydration", ["Drinking more water", "A low-sodium diet", "Normal dietary calcium"], "Less solvent concentrates the solutes."),
        Q("Which pair of conditions is strongly associated with kidney stones?", "Obesity and diabetes", ["Asthma and eczema", "Migraine and anemia", "Hypothyroidism and gout only"], "The deck ties stones to obesity and diabetes.")
      ],
      bank: [Q("A stone forms from more solute or less what?", "Solvent (water)", ["Protein", "Bacteria", "Blood flow"], "Less water concentrates what's dissolved.")] },

    { id: "four-types", title: "Four kinds of stone", goal: "Calcium stones are by far the most common (calcium oxalate more than calcium phosphate). Struvite (magnesium ammonium phosphate) = infection stones. Uric acid stones = radiolucent, acidic urine, gout. Cystine stones = rare, inherited cystinuria. Stones can be mixed. Knowing the type guides prognosis and prevention.",
      pages: [
        { title: "Meet the four", fig: { type: "slide", deck: D, n: 9 },
          html: "<p><strong>Calcium</strong> (most), <strong>struvite</strong>, <strong>uric acid</strong>, <strong>cystine</strong> (rare). Identifying the type tells you how to prevent the next one.</p>" },
        { title: "One clue each", fig: { type: "grid", cols: ["Stone", "Made of", "Clue"], rows: [["Calcium", "calcium oxalate or phosphate", "most common"], ["Struvite", "magnesium ammonium phosphate", "UTI, alkaline urine, staghorn"], ["Uric acid", "uric acid", "gout, acidic urine, invisible on x-ray"], ["Cystine", "cystine", "inherited, hexagonal crystals"]], hiCol: 0 },
          html: "<p>Struvite is the <strong>infection stone</strong>; uric acid is the <strong>radiolucent</strong> one.</p>" + mn("<strong>C-SUC</strong>, from common to rare: <strong>C</strong>alcium, <strong>S</strong>truvite / <strong>U</strong>ric acid, <strong>C</strong>ystine.") }
      ],
      remember: ["Calcium stones are most common (oxalate > phosphate).", "Struvite = infection stone; uric acid = radiolucent, gout; cystine = inherited, rare.", "Stone type guides prevention."],
      check: [
        Q("What is the most common type of kidney stone?", "Calcium (calcium oxalate)", ["Struvite", "Uric acid", "Cystine"], "Calcium stones make up the large majority."),
        Q("Which stone is called the 'infection stone'?", "Struvite", ["Cystine", "Uric acid", "Calcium oxalate"], "Urea-splitting bacteria create struvite."),
        Q("Why does it matter which type of stone a patient has?", "It guides prognosis and prevention", ["It decides which kidney to remove", "It sets the opioid dose", "It doesn't matter"], "Each type has its own prevention plan.")
      ],
      bank: [Q("Which stone type is rare and inherited?", "Cystine", ["Calcium oxalate", "Struvite", "Calcium phosphate"], "Cystinuria is an inherited reabsorption defect.")] },

    { id: "classic-picture", title: "The classic presentation", goal: "Acute, crampy, intermittent flank pain radiating toward the groin; the patient writhes and can't get comfortable ('colic' is a misnomer: pain varies but rarely stops). Nausea and vomiting. Hematuria (gross or microscopic) in most. CVA or lower-quadrant tenderness. Contrast an acute abdomen, where patients lie rigid and still. Unilateral CVA pain, abrupt onset and hematuria make a stone very likely.",
      pages: [
        { title: "Can't sit still", fig: { type: "patient", icon: "👨", name: "Mr. Dorsey, 42", line: "Sudden right flank pain shooting to the groin an hour ago. Pacing, can't find a position. Vomited twice.", chips: [["UA", "blood +", "bad"], ["CVA tenderness", "right", "bad"], ["Temp", "98.8 °F", "good"]] },
          html: "<p>The classic renal colic patient is <strong>restless and writhing</strong>. That's the opposite of peritonitis, where patients lie still with a rigid abdomen.</p>" },
        { title: "Where it goes", fig: { type: "body", pins: [["flankR", "flank pain", "bad"], ["groinR", "radiates to groin", "bad"], ["stomach", "nausea, vomiting", "mid"], ["bladder", "hematuria", "bad"]] },
          html: "<p>Crampy, <strong>intermittent</strong> pain from flank to groin. 'Colic' is a misnomer: the pain waxes and wanes but usually doesn't fully go away.</p>" },
        { title: "Writhing vs rigid", fig: { type: "vs", a: ["Kidney stone", "blue", ["Writhing, constantly moving", "CVA or lower quadrant tenderness"]], b: ["Acute abdomen", "bad", ["Board-like rigidity", "Doesn't want to move"]] },
          html: "<p>Unilateral CVA pain + abrupt onset + hematuria: a stone is very likely.</p>" }
      ],
      remember: ["Sudden crampy flank pain radiating to the groin; writhing.", "Nausea/vomiting and hematuria.", "Acute abdomen lies still and rigid; stone patients move constantly."],
      check: [
        Q("Sudden left flank pain radiating to the groin, writhing, hematuria. Most likely?", "Kidney stone", ["Appendicitis", "Peritonitis", "Muscle strain"], "That is the classic renal colic picture."),
        Q("How does a stone patient's behavior differ from someone with peritonitis?", "The stone patient moves constantly; peritonitis patients lie still", ["Both lie perfectly still", "Stone patients have a rigid abdomen", "Peritonitis patients pace the room"], "Writhing points to colic, rigidity to peritonitis."),
        Q("Which urine finding is usually present with a stone?", "Hematuria", ["Glucose", "Ketones", "Bilirubin"], "Stones scrape the urinary lining.")
      ],
      bank: [Q("Why is 'colic' a misnomer for stone pain?", "The pain varies in intensity but rarely stops completely", ["The pain is always constant and mild", "It isn't painful", "It only occurs in children"], "The deck notes the pain doesn't fully subside.")] },

    { id: "why-pain", title: "Why a stone hurts", goal: "Pain comes from obstruction of the ureter: hydronephrosis stretches Gerota's fascia around the kidney → flank pain. A migrating non-obstructing stone can also hurt, but a stone sitting inside the kidney doesn't. During one-sided obstruction most patients' creatinine doesn't rise because the other kidney compensates; a creatinine rise suggests a solitary kidney or pre-existing kidney disease. Ureteral stones rarely obstruct completely, so observing for up to 4 weeks is reasonable.",
      pages: [
        { title: "Blocked and swelling", fig: { type: "tract", sex: "m", hi: ["kidney", "ureter"], block: "right", stone: ["right"] },
          html: "<p>A stone blocks the ureter, urine backs up (<strong>hydronephrosis</strong>), and the swollen kidney stretches <strong>Gerota's fascia</strong>: that stretch is the flank pain.</p>" },
        { title: "Normal vs hydronephrosis", fig: { type: "slide", deck: D, n: 22 },
          html: "<p>Left: urine flows normally. Right: a blocked ureter and a dilated collecting system.</p>" },
        { title: "Moving vs sitting still", fig: { type: "vs", a: ["Stone in the ureter", "bad", ["Obstructing or migrating", "Painful"]], b: ["Stone inside the kidney", "good", ["Isolated intrarenal stone", "Doesn't hurt"]] },
          html: "<p>A stone doesn't hurt until it <strong>dislodges</strong> and starts moving down the ureter.</p>" },
        { title: "Why creatinine usually stays normal", fig: { type: "flow", steps: ["One kidney blocked", "Other kidney picks up the work", "Creatinine stays normal", "Rising? Think solitary kidney or CKD"], hi: 3 },
          html: "<p>Ureteral stones rarely block completely, so watching for up to <strong>4 weeks</strong> is reasonable.</p>" }
      ],
      remember: ["Pain = ureteral obstruction → hydronephrosis → stretched Gerota's fascia.", "Intrarenal stones don't hurt; moving stones do.", "Creatinine rise with one-sided block → solitary kidney or prior kidney disease."],
      check: [
        Q("What structure's stretching causes stone flank pain?", "Gerota's fascia around the swollen kidney", ["The bladder wall", "The psoas muscle", "The diaphragm"], "Hydronephrosis distends the kidney and its fascia."),
        Q("A stone patient with one blocked ureter has a sharply rising creatinine. What should you suspect?", "A solitary kidney or pre-existing renal disease", ["Normal finding in every stone", "Dehydration only", "A lab error"], "Normally the other kidney compensates."),
        Q("Does a stone sitting quietly inside the kidney usually hurt?", "No", ["Yes, always severely", "Only at night", "Only in women"], "Pain begins when it dislodges and obstructs.")
      ],
      bank: [Q("What is hydronephrosis?", "Swelling of the kidney from blocked drainage", ["A kidney infection", "A kidney tumor", "A shrunken kidney"], "Urine backs up behind the obstruction.")] },

    { id: "diagnosis-core", title: "Making the diagnosis", goal: "Suspect a stone with hematuria; imaging confirms. Labs: UA (infection?) and culture, CBC, BMP, urine hCG in every woman who could be pregnant (positive → think ectopic). Hematuria helps but can't confirm or exclude a stone alone. Noncontrast CT abdomen/pelvis is the gold standard (size, location, hydronephrosis). Renal ultrasound first in pregnancy and children. Image suspected first-time stones.",
      pages: [
        { title: "The labs", fig: { type: "labs", title: "Suspected stone", rows: [["UA", "blood; infection?", "hi"], ["Urine culture", "if infection signs", "ok"], ["CBC", "WBC", "ok"], ["BMP", "creatinine", "ok"], ["Urine hCG", "all women who could be pregnant", "crit", "ectopic?"]] },
          html: "<p>Test <strong>every woman of childbearing potential</strong> for pregnancy: an ectopic pregnancy can mimic renal colic.</p>" },
        { title: "The gold standard", fig: { type: "slide", deck: D, n: 46 },
          html: "<p><strong>Noncontrast CT of the abdomen and pelvis</strong>: here a 6 mm stone in the upper left ureter. It shows size, location and hydronephrosis.</p>" },
        { title: "Which scan for whom", fig: { type: "vs", a: ["Noncontrast CT", "good", ["Gold standard", "Most adults"]], b: ["Renal ultrasound", "blue", ["First line in pregnancy", "First line in children"]] },
          html: "<p>Ultrasound avoids radiation for the patients who need it most.</p>" }
      ],
      remember: ["Labs: UA, culture, CBC, BMP, hCG in every woman who could be pregnant.", "Noncontrast CT abdomen/pelvis is the gold standard.", "Ultrasound first in pregnancy and children."],
      check: [
        Q("What is the gold-standard imaging for a suspected kidney stone?", "Noncontrast CT of the abdomen and pelvis", ["CT with IV contrast", "Plain KUB x-ray", "MRI"], "It detects nearly all stones and hydronephrosis."),
        Q("A pregnant woman has suspected renal colic. First imaging?", "Renal ultrasound", ["Noncontrast CT", "KUB x-ray", "IV pyelogram"], "Ultrasound avoids radiation in pregnancy."),
        Q("A 28-year-old woman has flank pain and hematuria. Which test must not be skipped?", "A pregnancy test", ["A lipid panel", "A TSH", "A chest x-ray"], "A positive test raises concern for ectopic pregnancy.")
      ],
      bank: [Q("Can a normal UA (no blood) rule out a stone?", "No; some stone patients have no hematuria", ["Yes, always", "Yes, in men", "Only if the patient is young"], "Hematuria alone can't confirm or exclude a stone.")] },

    { id: "pain-tx", title: "Pain and nausea", goal: "NSAIDs are the mainstay for renal colic when kidney function allows: they act on the ureter by blocking prostaglandins, relieve pain fast, need fewer rescue doses, and cause less vomiting than opioids. IV ketorolac (Toradol) is common; avoid it over 65 or in pregnancy, and in DM, CKD or GI bleed. Opioids (morphine, hydromorphone (Dilaudid), oxycodone (Percocet), hydrocodone (Vicodin)) are for NSAID contraindications, GFR < 30, or NSAID failure. Antiemetics: ondansetron (Zofran); metoclopramide (Reglan), the only one studied in renal colic, also relieves pain. Both prolong the QT. IV fluids correct deficits but don't speed passage.",
      pages: [
        { title: "NSAIDs first", fig: { type: "flow", steps: ["Stone stretches the ureter", "Prostaglandins drive pain", "NSAID blocks prostaglandins", "Faster relief, less vomiting"], hi: 2 },
          html: "<p>NSAIDs act <strong>directly on the ureter</strong>. Compared with opioids, patients need fewer rescue doses and vomit less.</p>" },
        { title: "Ketorolac (Toradol)", fig: { type: "vs", a: ["Good candidate", "good", ["Younger adult", "No diabetes, CKD or GI bleed"]], b: ["Avoid", "bad", ["Over 65", "Pregnant", "CKD, GI bleed"]] },
          html: "<p>IV works faster than IM or oral.</p>" },
        { title: "When to use opioids", fig: { type: "tiles", items: [["🚫", "NSAID contraindication", ""], ["🫘", "Severe kidney impairment", "GFR < 30"], ["😣", "NSAIDs not enough", ""]] },
          html: "<p>Options: morphine, hydromorphone (Dilaudid), oxycodone-acetaminophen (Percocet), hydrocodone-acetaminophen (Vicodin).</p>" },
        { title: "Settle the stomach", fig: { type: "vs", a: ["Ondansetron (Zofran)", "blue", ["Commonly used"]], b: ["Metoclopramide (Reglan)", "good", ["Only antiemetic studied in renal colic", "Blocks dopamine; also eases pain"]], mid: "both prolong QT" },
          html: "<p>IV fluids fix vomiting losses, but extra hydration doesn't improve pain or stone passage.</p>" }
      ],
      remember: ["NSAIDs (IV ketorolac, Toradol) are first line when kidneys allow.", "Opioids if NSAIDs contraindicated, GFR < 30, or not enough.", "Ondansetron (Zofran) or metoclopramide (Reglan); both prolong QT."],
      check: [
        Q("What is first-line pain control for renal colic with normal kidney function?", "An NSAID such as ketorolac (Toradol)", ["Oral acetaminophen alone", "IV morphine always first", "Tamsulosin alone"], "NSAIDs work on the ureter and cause less vomiting."),
        Q("A stone patient has GFR 22. Which analgesic class fits?", "Opioids", ["NSAIDs", "Ketorolac (Toradol)", "Ibuprofen"], "Severe kidney impairment rules out NSAIDs."),
        Q("Which antiemetic has been specifically studied in renal colic?", "Metoclopramide (Reglan)", ["Ondansetron (Zofran)", "Promethazine", "Prochlorperazine"], "The deck notes Reglan also relieves pain.")
      ],
      bank: [Q("Which ketorolac patient should NOT get it?", "A 70-year-old", ["A healthy 35-year-old", "A 40-year-old with no comorbidities", "A 28-year-old man"], "The deck says to avoid ketorolac over 65.")] },

    { id: "met", title: "Helping the stone pass", goal: "Medical expulsion therapy (MET): alpha-blockers relax ureteral smooth muscle so stones pass faster with less pain and fewer hospitalizations. Strongly recommended for stones ≤ 10 mm in the distal ureter (most effective > 5 mm); conditional for mid or proximal ureter. Tamsulosin (Flomax) is the usual choice, for up to 4 weeks; possible orthostatic hypotension. Most patients with stones < 6 mm and no renal impairment or infection go home with urology follow-up.",
      pages: [
        { title: "Relax the ureter", fig: { type: "flow", steps: ["Alpha-blocker", "Ureteral smooth muscle relaxes", "Stone slides down", "Faster passage, less pain"], hi: 1 },
          html: "<p>Alpha-blockers mean <strong>faster expulsion, less pain and fewer hospitalizations</strong>.</p>" },
        { title: "Tamsulosin (Flomax)", fig: { type: "tract", sex: "m", hi: ["ureter", "bladder"], stone: ["left"] },
          html: "<p>Strong recommendation for a <strong>distal ureteral stone ≤ 10 mm</strong>, used for up to 4 weeks. The main possible side effect is <strong>orthostatic hypotension</strong>.</p>" + mn("<strong>Flomax lets it flow</strong>: it relaxes the ureter so the stone floats down.") },
        { title: "Mr. Dorsey goes home", fig: { type: "patient", icon: "👨", name: "Mr. Dorsey, 42", line: "CT: 5 mm stone, distal right ureter, mild hydronephrosis. Pain controlled. No fever. Normal creatinine.", chips: [["Stone", "5 mm, distal", "ok"], ["Infection", "none", "good"]] },
          html: "<p>Discharge with an NSAID, tamsulosin (Flomax), a strainer and urology follow-up.</p>" }
      ],
      remember: ["MET: alpha-blockers relax the ureter: faster passage, less pain.", "Tamsulosin (Flomax): strong recommendation for distal ureteral stones ≤ 10 mm.", "Side effect: orthostatic hypotension."],
      check: [
        Q("How does tamsulosin (Flomax) help a ureteral stone pass?", "It relaxes ureteral smooth muscle", ["It dissolves the stone", "It increases urine calcium", "It kills bacteria"], "Alpha-blockade relaxes the ureter."),
        Q("For which stone is tamsulosin most strongly recommended?", "A 7 mm stone in the distal ureter", ["A 25 mm staghorn calculus", "A 2 mm stone in the kidney", "A 15 mm proximal stone with infection"], "MET is strongest for distal stones ≤ 10 mm."),
        Q("What side effect should a patient starting tamsulosin be warned about?", "Dizziness on standing (orthostatic hypotension)", ["Orange urine", "Tendon rupture", "Hyperkalemia"], "Alpha-blockers can drop BP on standing.")
      ],
      bank: [Q("What is tamsulosin's brand name?", "Flomax", ["Toradol", "Zofran", "Reglan"], "Tamsulosin is Flomax.")] },

    { id: "will-it-pass", title: "Will it pass?", goal: "Passage depends on size, shape, location and degree of obstruction. Likely to pass: ≤ 4 mm. Unlikely: > 10 mm, irregular or sharp edges, proximal ureter. Smaller and more distal stones pass more readily; size and location are the strongest predictors. Most that pass do so within 4 weeks. Common impaction sites: ureteropelvic junction (UPJ), pelvic brim (ureter crosses the iliac vessels), and the ureterovesical junction (UVJ), the narrowest and most common. Stones look larger on x-ray and smaller on CT.",
      pages: [
        { title: "Size decides", fig: { type: "ladder", steps: [["≤ 4 mm", "very likely to pass on its own", "good"], ["5-10 mm", "may pass; MET helps", "ok"], ["> 10 mm", "unlikely to pass", "bad"]] },
          html: "<p>Also less likely: <strong>irregular, sharp-edged</strong> stones and stones in the <strong>proximal ureter</strong>.</p>" },
        { title: "Three tight spots", fig: { type: "slide", deck: D, n: 27 },
          html: "<p><strong>UPJ</strong> (pelvis narrows into the ureter), <strong>pelvic brim</strong> (ureter crosses the iliac vessels) and <strong>UVJ</strong>, where the ureter tunnels through the bladder wall: the narrowest point and the most common site of obstruction.</p>" + mn("Stones get stuck at the <strong>U</strong>-turns: <strong>U</strong>PJ, the brim, and <strong>U</strong>VJ (the tightest).") },
        { title: "Small and low passes best", fig: { type: "vs", a: ["Passes more readily", "good", ["Small", "Smooth", "Distal (near the bladder)"]], b: ["Passes poorly", "bad", ["Large", "Irregular, sharp", "Proximal"]] },
          html: "<p>Most stones that pass on their own do so within <strong>4 weeks</strong>.</p>" }
      ],
      remember: ["≤ 4 mm likely passes; > 10 mm unlikely; irregular and proximal pass poorly.", "Size and location are the strongest predictors; most pass within 4 weeks.", "Impaction sites: UPJ, pelvic brim, UVJ (most common, narrowest)."],
      check: [
        Q("Which stone is most likely to pass on its own?", "A 3 mm smooth stone in the distal ureter", ["A 12 mm stone in the proximal ureter", "An 8 mm jagged stone at the UPJ", "A 25 mm staghorn calculus"], "Small, smooth and distal pass best."),
        Q("What is the most common site of stone obstruction?", "Ureterovesical junction (UVJ)", ["Ureteropelvic junction (UPJ)", "Pelvic brim", "Urethra"], "The UVJ is the narrowest point."),
        Q("Which two factors best predict spontaneous passage?", "Size and location", ["Color and age", "Pain level and gender", "Urine pH and BMI"], "The deck names size and location.")
      ],
      bank: [Q("Where does the ureter cross the iliac vessels, a common stone site?", "The pelvic brim", ["The UPJ", "The UVJ", "The renal hilum"], "The ureter narrows as it crosses the pelvis.")] },

    { id: "go-home", title: "Going home", goal: "Most patients with stones < 6 mm and no renal impairment or infection are discharged with urology follow-up. Admit for intractable pain, infection, worsening renal function, irregular or proximal stones, or repeat ED visits for pain. Give a urinary strainer to catch the stone for analysis. Return for fever, vomiting or intractable pain. NSAID plus an oral opioid for home. Urology within 7 days; hematuria with no stone on imaging also needs urology.",
      pages: [
        { title: "Home or admit", fig: { type: "vs", a: ["Discharge", "good", ["Stone < 6 mm", "Kidneys OK, no infection", "Pain controlled"]], b: ["Admit", "bad", ["Intractable pain", "Infection", "Worsening kidney function", "Irregular or proximal stone", "Repeat ED visits"]] },
          html: "<p>Most stone patients go home.</p>" },
        { title: "Catch the stone", fig: { type: "slide", deck: D, n: 79 },
          html: "<p>A <strong>urinary strainer</strong> saves the stone for analysis, which guides prevention. Small stones (5-6 mm) can take one to four weeks to pass.</p>" },
        { title: "Discharge checklist", fig: { type: "tiles", items: [["🧪", "Strainer", "save the stone"], ["💊", "NSAID + oral opioid", "home pain control"], ["🚨", "Return if", "fever, vomiting, intractable pain"], ["📅", "Urology", "within 7 days"]] },
          html: "<p>Hematuria with <strong>no stone</strong> on imaging still needs urology to find the cause.</p>" }
      ],
      remember: ["Stone < 6 mm, no renal impairment, no infection: discharge.", "Strainer, NSAID + oral opioid, return for fever/vomiting/pain.", "Urology within 7 days; hematuria without a stone also needs urology."],
      check: [
        Q("Why give a stone patient a urinary strainer?", "To catch the stone for analysis", ["To measure urine output", "To prevent infection", "To dissolve the stone"], "Stone composition guides prevention."),
        Q("Which finding should prompt admission for a stone?", "Fever or other signs of infection", ["A 3 mm distal stone", "Mild pain controlled with an NSAID", "Microscopic hematuria"], "Infection behind a stone is dangerous."),
        Q("A patient's CT shows no stone but they had hematuria. Follow-up?", "Urology referral to find the cause", ["No follow-up needed", "Repeat CT in a year", "Start tamsulosin"], "Unexplained hematuria needs evaluation.")
      ],
      bank: [Q("Within how long should a stone patient see urology?", "7 days", ["6 months", "1 year", "Only if pain returns"], "The deck recommends urology within a week.")] }
  ] };

  /* =============================== TIER 2 · STANDARD DETAILS =============================== */
  T.units["t2|kidney-stones"] = { chunks: [
    { id: "calcium", title: "Calcium stones", goal: "Calcium oxalate (most) or calcium phosphate. Urine calcium rises with primary hyperparathyroidism, immobilization (bone turnover), absorptive hypercalciuria (gut absorbs too much, the kidney dumps it) and renal hypercalciuria (renal leak). Randall's plaque, a calcification after small tissue injury on a papilla, anchors most calcium oxalate stones. Two mechanisms, same endpoint (urine supersaturated with calcium oxalate): direct (hypercalcemia floods the urine with calcium) and indirect (low dietary calcium leaves oxalate free in the gut, so urine oxalate rises).",
      pages: [
        { title: "Where the extra calcium comes from", fig: { type: "tiles", items: [["🦴", "Primary hyperparathyroidism", "PTH pulls Ca from bone"], ["🛏️", "Immobilization", "bone turnover"], ["🍽️", "Absorptive hypercalciuria", "gut absorbs too much"], ["🫘", "Renal hypercalciuria", "kidney leaks Ca"]] },
          html: "<p>Each one raises <strong>urine calcium</strong>.</p>" },
        { title: "An anchor", fig: { type: "slide", deck: D, n: 11 },
          html: "<p><strong>Randall's plaque</strong>: a small injury on a papilla calcifies and becomes an <strong>anchoring surface</strong> for calcium oxalate stones. It's the starting point for most of them.</p>" },
        { title: "Two roads, one stone", fig: { type: "slide", deck: D, n: 12 },
          html: "<p><strong>Direct</strong>: high blood calcium floods the urine. <strong>Indirect</strong>: a low-calcium diet removes the gut's oxalate 'sponge', so more oxalate reaches the urine. Both end in urine supersaturated with calcium oxalate.</p>" }
      ],
      remember: ["Calcium oxalate (most) or phosphate.", "Hypercalciuria: hyperparathyroidism, immobilization, absorptive, renal.", "Randall's plaque anchors Ca oxalate stones; direct vs indirect (low dietary Ca) mechanisms."],
      check: [
        Q("Which endocrine disorder raises urine calcium and causes stones?", "Primary hyperparathyroidism", ["Hypothyroidism", "Addison disease", "Diabetes insipidus"], "PTH releases calcium from bone."),
        Q("What is Randall's plaque?", "A papillary calcification that anchors calcium oxalate stones", ["A struvite staghorn", "A uric acid crystal", "Scar from lithotripsy"], "Stones grow on the anchor."),
        Q("How does a low-calcium diet cause calcium oxalate stones?", "Less gut calcium binds oxalate, so urine oxalate rises", ["It raises blood calcium", "It acidifies the urine", "It causes dehydration"], "Dietary calcium normally traps oxalate in the gut.")
      ],
      bank: [Q("Why does immobilization cause calcium stones?", "Bone turnover releases calcium into the urine", ["Immobile people drink more", "It alkalinizes urine", "It causes infection"], "Unloaded bone breaks down and releases calcium.")] },

    { id: "keep-calcium", title: "Don't cut the calcium", goal: "Should calcium stone formers limit dietary calcium? No: a low-calcium diet paradoxically increases calcium stones. Dietary calcium binds oxalate (spinach, beets, nuts, chocolate) in the gut into insoluble calcium oxalate that leaves in stool. A normal-calcium, low-sodium, low-animal-protein diet beats a low-calcium diet for preventing recurrence.",
      pages: [
        { title: "The gut sponge", fig: { type: "slide", deck: D, n: 14 },
          html: "<p>Calcium in food binds <strong>oxalate</strong> in the gut. The insoluble crystals leave in stool, so the oxalate <strong>never reaches the kidney</strong>.</p>" },
        { title: "The paradox", fig: { type: "vs", a: ["Low-calcium diet", "bad", ["Oxalate stays free in the gut", "More oxalate absorbed", "MORE stones"]], b: ["Normal calcium, low sodium, less animal protein", "good", ["Oxalate bound and excreted", "Fewer stones"]] },
          html: "<p>The deck's takeaway: <strong>no need for a low-calcium diet</strong> to prevent stones.</p>" + mn("<strong>Calcium is the sponge, oxalate is the spill.</strong> Take the sponge away and the spill reaches the kidney.") },
        { title: "Mrs. Lowe's question", fig: { type: "patient", icon: "👩", name: "Mrs. Lowe, 50", line: "Calcium oxalate stone last year. Stopped all dairy to 'protect her kidneys'. Eats spinach salads daily.", chips: [["Dairy", "none", "bad"], ["Oxalate", "high", "bad"]] },
          html: "<p>Advise her to <strong>restart normal dietary calcium</strong> (with meals, ideally (std)) and cut back on high-oxalate foods.</p>" }
      ],
      remember: ["Low-calcium diet paradoxically increases calcium oxalate stones.", "Dietary calcium binds oxalate in the gut; excreted in stool.", "Best: normal calcium, low sodium, less animal protein."],
      check: [
        Q("A calcium oxalate stone former asks about cutting out dairy. Advice?", "Keep normal dietary calcium", ["Cut all calcium", "Take high-dose calcium pills with no food", "Avoid water"], "Low calcium raises urine oxalate."),
        Q("Why does dietary calcium protect against calcium oxalate stones?", "It binds oxalate in the gut so it's excreted in stool", ["It dissolves stones in the kidney", "It acidifies the urine", "It blocks PTH"], "Bound oxalate never reaches the kidney."),
        Q("Which food is high in oxalate?", "Spinach", ["Milk", "Rice", "Apples"], "The deck lists spinach, beets, nuts and chocolate.")
      ],
      bank: [Q("Which diet best prevents recurrent calcium stones?", "Normal calcium, low sodium, low animal protein", ["Low calcium, high protein", "High sodium, low fluid", "No dairy, high oxalate"], "That diet beat the old low-calcium approach.")] },

    { id: "struvite", title: "Struvite: the infection stone", goal: "Struvite = magnesium ammonium phosphate. Seen mostly in women with recurrent UTIs, caused by urea-splitting bacteria (Proteus, Providencia, Klebsiella, Staph) that make ammonia and raise urine pH, so phosphate precipitates. Often few typical symptoms; suspect with UTI, mild flank pain, hematuria, alkaline urine (pH > 7) and 'coffin lid' crystals. Most common cause of staghorn calculi (branching casts of the renal pelvis); antibiotics penetrate poorly, urosepsis risk, kidney damage; most need surgery.",
      pages: [
        { title: "Bacteria build it", fig: { type: "flow", steps: ["UTI with urea-splitting bacteria (Proteus)", "Urea → ammonia", "Urine pH rises (> 7)", "Magnesium ammonium phosphate precipitates"], hi: 0 },
          html: "<p>Proteus, Providencia, Klebsiella and Staph are the urea-splitters.</p>" + mn("<strong>Proteus Pushes pH up</strong>: alkaline urine, struvite stone.") },
        { title: "Coffin lids", fig: { type: "slide", deck: D, n: 18 },
          html: "<p>Rectangular <strong>'coffin lid'</strong> crystals form only in <strong>alkaline</strong> urine.</p>" },
        { title: "Staghorn", fig: { type: "kidney", hi: "calyx" },
          html: "<p>Struvite is the most common cause of a <strong>staghorn calculus</strong>, a branching stone filling the renal pelvis and calyces. Antibiotics can't reach inside it, it risks urosepsis and kidney damage, and most patients need <strong>surgery</strong>.</p>" },
        { title: "A quiet presentation", fig: { type: "patient", icon: "👩", name: "Mrs. Fenn, 58", line: "Third UTI this year. Mild left flank ache, microscopic hematuria.", chips: [["Urine pH", "8.0", "bad"], ["Culture", "Proteus", "bad"], ["Crystals", "coffin lid", "bad"]] },
          html: "<p>Struvite stones often don't cause the classic colic. Recurrent UTI + alkaline urine + Proteus = suspect struvite.</p>" }
      ],
      remember: ["Struvite: Mg ammonium phosphate from urea-splitting bacteria (Proteus).", "Alkaline urine (pH > 7), coffin-lid crystals, women with recurrent UTIs.", "Most common cause of staghorn calculi; usually need surgery."],
      check: [
        Q("Which organism is classically behind struvite stones?", "Proteus", ["E. coli", "Enterococcus", "Chlamydia"], "Proteus splits urea and alkalinizes urine."),
        Q("A woman with recurrent UTIs has urine pH 8 and coffin-lid crystals. Stone type?", "Struvite", ["Uric acid", "Cystine", "Calcium oxalate"], "Coffin-lid crystals in alkaline urine mean struvite."),
        Q("Why do staghorn calculi usually need surgery?", "Antibiotics penetrate poorly and urosepsis risk persists", ["They always pass in a week", "They dissolve with water", "They are painless and harmless"], "The infected stone keeps reseeding infection.")
      ],
      bank: [Q("What is struvite made of?", "Magnesium ammonium phosphate", ["Calcium oxalate", "Uric acid", "Cystine"], "Struvite is magnesium ammonium phosphate.")] },

    { id: "uric-cystine", title: "Uric acid and cystine stones", goal: "Uric acid stones: linked to gout; radiolucent (no calcium, invisible on x-ray); urine typically acidic. Cystine stones: rare in adults, more common share in children; cystinuria is an autosomal recessive defect in proximal tubule cystine reabsorption; cystine is poorly soluble; hexagonal crystals on microscopy.",
      pages: [
        { title: "Invisible on x-ray", fig: { type: "vs", a: ["Calcium stones", "mid", ["Radiopaque", "Seen on KUB"]], b: ["Uric acid stones", "blue", ["Radiolucent: no calcium", "Invisible on x-ray, seen on CT"]] },
          html: "<p>Uric acid stones form in <strong>acidic urine</strong> and go with <strong>gout</strong>.</p>" + std("CT still shows uric acid stones; only plain x-ray misses them.") },
        { title: "Gout and stones", fig: { type: "patient", icon: "👨", name: "Mr. Kane, 55", line: "Gout flares, loves beer and shellfish. Renal colic; KUB is clear but CT shows a stone.", chips: [["Urine pH", "5.0", "bad"], ["KUB", "nothing seen", "mid"], ["CT", "7 mm stone", "bad"]] },
          html: "<p>A stone visible on CT but not on x-ray, acidic urine, gout: <strong>uric acid</strong>.</p>" },
        { title: "Cystine: inherited", fig: { type: "flow", steps: ["Autosomal recessive cystinuria", "Proximal tubule can't reabsorb cystine", "Cystine poorly soluble", "Stones; hexagonal crystals"], hi: 1 },
          html: "<p>Rare in adults but a bigger share of stones in <strong>children</strong>.</p>" + std("Think of cystinuria when a child or teen forms stones.") }
      ],
      remember: ["Uric acid: gout, acidic urine, radiolucent (invisible on x-ray).", "Cystine: autosomal recessive cystinuria, proximal tubule defect.", "Cystine crystals are hexagonal; more common in children."],
      check: [
        Q("Which stone is invisible on plain x-ray?", "Uric acid", ["Calcium oxalate", "Calcium phosphate", "Struvite with calcium"], "Uric acid contains no calcium."),
        Q("Hexagonal crystals on urine microscopy suggest which stone?", "Cystine", ["Struvite", "Uric acid", "Calcium oxalate"], "Cystine forms hexagons."),
        Q("What causes cystinuria?", "An inherited proximal tubule reabsorption defect", ["Urea-splitting bacteria", "High-purine diet", "Hyperparathyroidism"], "Autosomal recessive loss of cystine reabsorption.")
      ],
      bank: [Q("Uric acid stones usually form in urine of what pH?", "Acidic", ["Alkaline", "Neutral only", "pH doesn't matter"], "Uric acid crystallizes in acidic urine.")] },

    { id: "by-location", title: "Symptoms by stone location", goal: "Proximal/upper ureter: flank or CVA pain that may radiate to the abdomen. Mid-ureter: lower-quadrant pain. Near the bladder: urgency, frequency and dysuria (mimics cystitis). Non-obstructing stones may cause painless gross hematuria, which is more often malignancy than stone. Watch for fever, chills, infection on UA (nitrite, LE, WBCs) or sepsis: superimposed infection, send culture. History: prior stones, family history, low fluid, high animal protein, gout, primary hyperparathyroidism.",
      pages: [
        { title: "Stage by stage", fig: { type: "slide", deck: D, n: 33 },
          html: "<p>In the kidney: no pain until it dislodges. In the ureter: severe bouts of pain. In the bladder: frequency, weak stream, retention. Passing: pain at the urethra.</p>" },
        { title: "Location changes the story", fig: { type: "grid", cols: ["Stone in", "Symptoms"], rows: [["Upper ureter", "flank/CVA pain, may radiate to abdomen"], ["Mid-ureter", "lower-quadrant pain"], ["Near the bladder", "urgency, frequency, dysuria (mimics cystitis)"], ["Non-obstructing", "painless gross hematuria"]], hiCol: 1 },
          html: "<p>Painless gross hematuria is <strong>more often cancer than a stone</strong>.</p>" },
        { title: "Watch out for infection", fig: { type: "labs", title: "Stone + infection?", rows: [["Temp", "101.8 °F", "crit"], ["Nitrite", "positive", "hi"], ["Leukocyte esterase", "positive", "hi"], ["WBCs", "many", "hi"], ["Plan", "send culture", "crit"]] },
          html: "<p>Fever, chills or signs of sepsis with a stone = <strong>superimposed infection</strong>.</p>" },
        { title: "Ask about", fig: { type: "tiles", items: [["🔁", "Prior stones", "the biggest risk"], ["👪", "Family history", ""], ["💧", "Low fluid intake", ""], ["🥩", "High animal protein", ""], ["🦶", "Gout", ""], ["🦴", "Hyperparathyroidism", ""]] },
          html: "<p>A family history makes a stone more likely.</p>" }
      ],
      remember: ["Upper ureter: flank pain; distal: urgency, frequency, dysuria.", "Painless gross hematuria suggests cancer more than stone.", "Fever or infected UA with a stone: culture; superimposed infection."],
      check: [
        Q("A stone near the bladder can mimic which condition?", "Cystitis", ["Appendicitis", "Pneumonia", "Gallstones"], "Distal stones cause urgency, frequency and dysuria."),
        Q("Painless gross hematuria is more strongly associated with what?", "Malignancy", ["An obstructing stone", "Dehydration", "Exercise"], "The deck links painless gross hematuria to cancer."),
        Q("A stone patient has fever and positive nitrites. What does that suggest?", "A superimposed UTI", ["Normal stone passage", "Uric acid stone", "Dehydration only"], "Infection behind an obstruction is an emergency.")
      ],
      bank: [Q("Which history item is the strongest stone risk factor?", "A prior kidney stone", ["Coffee intake", "Being left-handed", "Recent travel"], "Stones recur often.")] },

    { id: "imaging-details", title: "Imaging, in detail", goal: "Noncontrast CT: gold standard, fast, no contrast, shows other pathology, and secondary signs of obstruction (ureteral dilation, perinephric fat stranding, collecting system dilation); but it doesn't assess renal function and is less sensitive for AAA, renal infarct, appendicitis, perinephric abscess. Ultrasound: for patients who can't have CT, preferred in pregnancy; may miss stones < 5 mm, less accurate for size/number/location; operator dependent; obesity hurts it; Doppler can assess flow. KUB: most stones are radiopaque, but uric acid is radiolucent and struvite/cystine are harder to see; not sensitive or specific enough to rule in or out; useful to follow a known visible stone.",
      pages: [
        { title: "CT's extra clues", fig: { type: "tiles", items: [["↔️", "Ureteral dilation", ""], ["🌫️", "Perinephric fat stranding", ""], ["💧", "Collecting system dilation", ""]] },
          html: "<p>Secondary signs of obstruction help even when the stone is hard to see.</p>" },
        { title: "CT vs ultrasound", fig: { type: "vs", a: ["Noncontrast CT", "good", ["Gold standard, fast", "Shows other pathology", "No renal function info", "Weaker for AAA, infarct, abscess"]], b: ["Ultrasound", "blue", ["Preferred in pregnancy", "May miss stones < 5 mm", "Operator dependent; obesity limits it", "Doppler shows flow"]] },
          html: "<p>Pick by the patient: most adults get CT; pregnant patients and those who can't have CT get ultrasound.</p>" },
        { title: "The KUB's one job", fig: { type: "flow", steps: ["CT finds the stone", "Is it visible on x-ray?", "Follow its progress with KUB"], hi: 2 },
          html: "<p>A KUB alone can't rule a stone in or out. Uric acid stones are radiolucent; struvite and cystine are hard to see.</p>" }
      ],
      remember: ["CT secondary signs: ureteral dilation, fat stranding, collecting system dilation.", "CT misses renal function and is weaker for AAA, infarct, abscess.", "US: pregnancy; misses < 5 mm, operator dependent. KUB: follow a known visible stone."],
      check: [
        Q("Which CT finding is a secondary sign of ureteral obstruction?", "Perinephric fat stranding", ["Gallbladder wall thickening", "Free air under the diaphragm", "Lung nodules"], "Inflammation around the obstructed kidney shows as stranding."),
        Q("What is a limitation of renal ultrasound for stones?", "It may miss stones smaller than 5 mm", ["It uses high radiation", "It needs IV contrast", "It can't see hydronephrosis"], "Small stones can hide on ultrasound."),
        Q("When is a KUB x-ray useful for stones?", "Following a known stone already seen on CT", ["Ruling out a stone in the ED", "Diagnosing uric acid stones", "Checking renal function"], "It's too insensitive to diagnose on its own.")
      ],
      bank: [Q("What can noncontrast CT NOT assess?", "Renal function", ["Stone size", "Hydronephrosis", "Stone location"], "Without contrast, kidney function isn't shown.")] },

    { id: "infected-stone", title: "The infected, obstructed kidney", goal: "Admit stone patients with fever or other signs of infection, or renal insufficiency; give IV antibiotics such as cefepime, piperacillin-tazobactam (Zosyn) or ciprofloxacin. Emergent surgery indications: an obstructing stone with a confirmed UTI, and bilateral obstruction with AKI. With infection or sepsis, urgent drainage comes first and stone removal is delayed; treat a concurrent UTI first.",
      pages: [
        { title: "Pus behind a dam", fig: { type: "tract", sex: "f", hi: ["kidney", "ureter"], block: "left", stone: ["left"] },
          html: "<p>Infected urine trapped behind a stone can't drain, so antibiotics alone won't fix it. This is an <strong>emergency</strong>.</p>" },
        { title: "Admit and treat", fig: { type: "monitor", bp: "96/60", hr: 118, uo: "↓", extra: [["Temp", "102.6", "°F"], ["Creatinine", "2.1", "mg/dL"]] },
          html: "<p>IV antibiotics: <strong>cefepime</strong>, <strong>piperacillin-tazobactam (Zosyn)</strong> or <strong>ciprofloxacin (Cipro)</strong>.</p>" + std("Maxipime (cefepime) and Cipro are standard brand names; the deck names Zosyn.") },
        { title: "Drain first, stone later", fig: { type: "ladder", steps: [["1", "Urgent drainage (stent or nephrostomy (std))", "bad"], ["2", "Treat the infection", "mid"], ["3", "Remove the stone later", "ok"]] },
          html: "<p>Emergent intervention: <strong>obstructing stone + confirmed UTI</strong>, or <strong>bilateral obstruction + AKI</strong>.</p>" }
      ],
      remember: ["Fever/infection or renal insufficiency with a stone: admit, IV antibiotics.", "IV options: cefepime, piperacillin-tazobactam (Zosyn), ciprofloxacin.", "Obstruction + infection: urgent drainage first, stone removal later."],
      check: [
        Q("An obstructing ureteral stone with fever and a positive culture. Priority?", "Urgent drainage of the kidney, then delayed stone removal", ["Tamsulosin and discharge", "Immediate lithotripsy", "Oral NSAIDs and follow-up"], "Infected urine must drain first."),
        Q("Which IV antibiotic is on the deck's list for an infected stone?", "Piperacillin-tazobactam (Zosyn)", ["Nitrofurantoin (Macrobid)", "Fosfomycin (Monurol)", "Phenazopyridine (Pyridium)"], "Broad IV coverage is needed."),
        Q("Which situation is an indication for emergent stone surgery?", "Bilateral obstruction with AKI", ["A 3 mm distal stone", "Mild controlled pain", "A stone that passed"], "Both kidneys blocked means no compensation.")
      ],
      bank: [Q("A stone patient has a concurrent UTI but no sepsis. What comes first?", "Treat the UTI", ["Lithotripsy", "Open surgery", "Stop all antibiotics"], "The deck's rule: treat a concurrent UTI first.")] },

    { id: "surgery", title: "Breaking and removing stones", goal: "Surgery is for pain, infection or stones that won't pass; asymptomatic stones < 5 mm generally don't need it. Shock wave lithotripsy (SWL): external shock waves break the stone, fragments pass; least invasive; contraindicated in pregnancy and coagulopathy; less effective in obesity. Ureteroscopy (URS): scope through urethra, bladder and ureter; laser and basket; a ureteral stent may follow (urinary tract abnormality, solitary kidney, ureteral injury, edema). Percutaneous nephrolithotomy (PCNL): flank tube into the kidney; for stones > 2 cm and staghorns. Open surgery is rare (failed endoscopy, complex stones or anatomy, BMI > 40).",
      pages: [
        { title: "From the outside", fig: { type: "slide", deck: D, n: 64 },
          html: "<p><strong>Shock wave lithotripsy</strong>: least invasive. Not in <strong>pregnancy</strong> or <strong>coagulopathy</strong>; less effective with obesity.</p>" },
        { title: "Through the urethra", fig: { type: "slide", deck: D, n: 65 },
          html: "<p><strong>Ureteroscopy</strong>: a scope goes up the urethra, bladder and ureter; a laser breaks the stone and a basket pulls it out.</p>" },
        { title: "Through the flank", fig: { type: "slide", deck: D, n: 67 },
          html: "<p><strong>Percutaneous nephrolithotomy</strong>: a tube through the flank into the kidney. The treatment of choice for <strong>stones > 2 cm</strong> and <strong>staghorn calculi</strong>.</p>" },
        { title: "A stent while it heals", fig: { type: "slide", deck: D, n: 66 },
          html: "<p>After URS, a <strong>ureteral stent</strong> keeps urine draining if there's a urinary tract abnormality, a solitary kidney, ureteral injury or swelling.</p>" }
      ],
      remember: ["SWL: external, least invasive; not in pregnancy or coagulopathy; worse with obesity.", "URS: scope + laser + basket; stent afterward when needed.", "PCNL: stones > 2 cm and staghorns; open surgery is rare."],
      check: [
        Q("Which stone procedure is contraindicated in pregnancy?", "Shock wave lithotripsy", ["Ureteroscopy", "Ureteral stent placement", "Tamsulosin"], "The deck lists pregnancy and coagulopathy."),
        Q("What is the treatment of choice for a staghorn calculus?", "Percutaneous nephrolithotomy (PCNL)", ["Tamsulosin", "Shock wave lithotripsy", "Observation"], "PCNL handles the largest stones."),
        Q("Why might a stent be left after ureteroscopy?", "To keep urine draining while the ureter heals", ["To dissolve remaining stones", "To prevent pregnancy", "To deliver antibiotics"], "Swelling could otherwise block the ureter.")
      ],
      bank: [Q("Which procedure is the least invasive?", "Shock wave lithotripsy", ["Percutaneous nephrolithotomy", "Open surgery", "Ureteroscopy"], "It works from outside the body.")] }
  ] };

  /* =============================== TIER 3 · THE WEEDS =============================== */
  T.units["t3|kidney-stones"] = { chunks: [
    { id: "mimics", title: "Dangerous mimics", goal: "A ruptured abdominal aortic aneurysm is often misdiagnosed as a kidney stone: unilateral flank pain to the groin, but stones don't cause hypotension; get a CT. Renal artery infarction (occlusion → ischemic necrosis): sudden flank or abdominal pain, reduced renal function, hematuria or proteinuria; early noncontrast CT may miss it because there's no contrast.",
      pages: [
        { title: "The killer mimic", fig: { type: "patient", icon: "👴", name: "Mr. Grant, 71", line: "Smoker. Sudden left flank pain to the groin, looks pale and sweaty.", chips: [["BP", "84/52", "bad"], ["HR", "126", "bad"], ["UA", "trace blood", "mid"]] },
          html: "<p>Flank pain plus <strong>hypotension</strong> in an older smoker: think <strong>ruptured AAA</strong>, not a stone. Stones don't cause hypotension. <strong>Get a CT.</strong></p>" },
        { title: "Stone vs AAA", fig: { type: "vs", a: ["Kidney stone", "blue", ["Writhing", "Normal or high BP", "Hematuria"]], b: ["Ruptured AAA", "bad", ["Older, vascular risk (std)", "HYPOTENSION", "Pulsatile mass (std)"]] },
          html: "<p>Nephrolithiasis is the most common misdiagnosis given to patients with a ruptured AAA.</p>" },
        { title: "Renal artery infarction", fig: { type: "flow", steps: ["Main renal artery occluded", "Ischemic necrosis", "Sudden flank pain, hematuria, protein", "Kidney function falls"], hi: 1 },
          html: "<p>Early on, a <strong>noncontrast</strong> CT may look normal, because it can't show blood flow.</p>" + std("Atrial fibrillation (embolism) is the classic setting for renal infarction.") }
      ],
      remember: ["Ruptured AAA mimics a stone; stones don't cause hypotension; get a CT.", "Renal artery infarction: sudden pain, hematuria, falling renal function.", "Noncontrast CT can miss infarction early."],
      check: [
        Q("A 70-year-old with 'renal colic' has BP 82/50. Which diagnosis must be excluded?", "Ruptured abdominal aortic aneurysm", ["Uric acid stone", "Simple cystitis", "Muscle strain"], "Stones don't cause hypotension."),
        Q("Why can early renal artery infarction be missed on the usual stone CT?", "Noncontrast CT doesn't show blood flow", ["CT can't see kidneys", "The pain is always mild", "It only affects children"], "Without contrast, the ischemia isn't visible."),
        Q("What is the best way to separate a stone from a ruptured AAA?", "CT scan", ["Urinalysis", "Pain score", "Response to NSAIDs"], "The deck says: get a CT.")
      ],
      bank: [Q("Which vital sign argues against a simple kidney stone?", "Hypotension", ["Mild tachycardia from pain", "Normal temperature", "High blood pressure from pain"], "Stones don't drop blood pressure.")] },

    { id: "ddx", title: "The wider differential", goal: "Vascular: aortic dissection, AAA, renal artery embolism. Renal: pyelonephritis, renal cell carcinoma, infarct, hemorrhage. Ureter: clot, stricture, tumor. Bladder: tumor, cystitis. GI: biliary colic, pancreatitis, appendicitis, inguinal hernia, diverticulitis, cancer, bowel obstruction. Gynecologic: ectopic pregnancy, ovarian torsion, endometriosis. Genitourinary: testicular torsion, epididymitis. Test every woman who could be pregnant.",
      pages: [
        { title: "By system", fig: { type: "grid", cols: ["System", "Consider"], rows: [["Vascular", "aortic dissection, AAA, renal artery embolism"], ["Renal", "pyelonephritis, RCC, infarct, hemorrhage"], ["Ureter / bladder", "clot, stricture, tumor; cystitis"], ["GI", "biliary colic, pancreatitis, appendicitis, hernia, diverticulitis, obstruction"], ["Gyn", "ectopic pregnancy, ovarian torsion, endometriosis"], ["GU (male)", "testicular torsion, epididymitis"]], hiCol: 0 },
          html: "<p>Flank-to-groin pain has many sources.</p>" },
        { title: "Two you can't miss in the young", fig: { type: "vs", a: ["Woman", "bad", ["Ectopic pregnancy", "Ovarian torsion"]], b: ["Man", "bad", ["Testicular torsion"]] },
          html: "<p>Check a pregnancy test, and examine the testicles in a young man with groin pain.</p>" + std("A testicular exam in any male with groin-radiating pain is standard teaching.") },
        { title: "Right lower quadrant pain", fig: { type: "patient", icon: "🧑", name: "Ava, 24", line: "Right lower quadrant pain and nausea. Last period 7 weeks ago.", chips: [["Urine hCG", "positive", "bad"], ["UA", "trace blood", "mid"]] },
          html: "<p>A positive pregnancy test with pain = <strong>ectopic pregnancy</strong> until proven otherwise.</p>" }
      ],
      remember: ["Vascular mimics: AAA, dissection, renal embolism.", "GI: biliary colic, appendicitis, pancreatitis, diverticulitis, obstruction.", "Gyn/GU: ectopic, ovarian or testicular torsion, epididymitis."],
      check: [
        Q("A young woman with flank pain has a positive hCG. Which diagnosis must be considered?", "Ectopic pregnancy", ["Uric acid stone", "BPH", "Prostatitis"], "Pregnancy plus pain demands ectopic be excluded."),
        Q("Which is a gynecologic mimic of renal colic?", "Ovarian torsion", ["Epididymitis", "Pancreatitis", "Aortic dissection"], "Torsion causes sudden lower abdominal pain."),
        Q("A 16-year-old boy has sudden groin pain with nausea. Which mimic is a surgical emergency?", "Testicular torsion", ["Simple cystitis", "Uric acid stone", "Constipation"], "Torsion must be excluded quickly.")
      ],
      bank: [Q("Which GI condition can mimic a right ureteral stone?", "Appendicitis", ["GERD", "Celiac disease", "Hemorrhoids"], "Right lower quadrant pain overlaps.")] },

    { id: "poor-outcome", title: "Who does badly", goal: "Risk factors for a poor outcome: kidneys at risk (diabetes, hypertension, renal insufficiency, single kidney, horseshoe kidney, transplanted kidney, bilateral obstruction); difficult prior stones (extractions, stents, ureterostomy tubes, lithotripsy); and infection or systemic illness (fever, hypotension, UTI symptoms).",
      pages: [
        { title: "Kidneys at risk", fig: { type: "tiles", items: [["1️⃣", "Single kidney", "no backup"], ["🐴", "Horseshoe kidney", ""], ["🎁", "Transplanted kidney", ""], ["↔️", "Bilateral obstruction", ""], ["🍬", "Diabetes, hypertension", ""], ["🫘", "Renal insufficiency", ""]] },
          html: "<p>When there's no healthy kidney to compensate, one stone can cause kidney failure.</p>" },
        { title: "Hard history, sick now", fig: { type: "vs", a: ["Difficult prior stones", "mid", ["Extractions, stents", "Ureterostomy tubes", "Lithotripsy"]], b: ["Infection, systemic illness", "bad", ["Fever", "Hypotension", "UTI symptoms"]] },
          html: "<p>Any of these lowers the bar for admission and urology.</p>" },
        { title: "One kidney, one stone", fig: { type: "patient", icon: "👨", name: "Mr. Ibsen, 49", line: "Kidney transplant 5 years ago. New right lower quadrant colic, less urine today.", chips: [["Creatinine", "2.8 (baseline 1.2)", "bad"], ["Urine output", "low", "bad"]] },
          html: "<p>A transplanted, solitary kidney with a rising creatinine: <strong>high risk</strong>, urgent urology.</p>" }
      ],
      remember: ["Kidney at risk: single, horseshoe, transplanted, bilateral obstruction, DM, HTN, CKD.", "Hard prior stones: extractions, stents, ureterostomy, lithotripsy.", "Fever, hypotension, UTI symptoms."],
      check: [
        Q("Which stone patient is at highest risk of a poor outcome?", "A patient with a single kidney", ["A healthy 30-year-old with a 3 mm stone", "A patient whose pain is controlled", "A patient with no fever and normal labs"], "No contralateral kidney can compensate."),
        Q("Which anatomic variant is a poor-outcome risk factor?", "Horseshoe kidney", ["Left-handedness", "Situs inversus of the heart only", "Short stature"], "Abnormal anatomy drains poorly."),
        Q("A stone patient has fever and hypotension. How do you classify the risk?", "High risk of a poor outcome", ["Low risk", "Normal for stones", "Only relevant in children"], "Systemic illness predicts complications.")
      ],
      bank: [Q("Which prior treatment marks a 'difficult' stone history?", "Prior lithotripsy", ["Taking vitamin C", "Prior negative CT", "Drinking more water"], "Past procedures predict difficult stones.")] },

    { id: "procedure-pick", title: "Choosing the procedure", goal: "AUA guidance by size: < 1 cm → tamsulosin (Flomax), SWL or URS. 1-2 cm → lower pole: URS or PCNL; not lower pole: SWL or URS. > 2 cm → PCNL. Lower-pole stones are harder to clear (fragments must travel upward). PCNL is first line for staghorns. Stones ≤ 10 mm: may trial 4 weeks of tamsulosin, or SWL/URS if significant pain or infection. Obstruction with infection: drain first.",
      pages: [
        { title: "Size picks the tool", fig: { type: "slide", deck: D, n: 70 },
          html: "<p>Save <strong>PCNL</strong> for the biggest stones, or ones hard to clear in the lower pole.</p>" },
        { title: "The AUA ladder", fig: { type: "ladder", steps: [["< 1 cm", "tamsulosin (Flomax), SWL or URS", "good"], ["1-2 cm, not lower pole", "SWL or URS", "ok"], ["1-2 cm, lower pole", "URS or PCNL", "mid"], ["> 2 cm or staghorn", "PCNL", "bad"]] },
          html: "<p>Lower-pole fragments have to travel <strong>upward</strong> to reach the renal pelvis, so they clear poorly.</p>" + mn("<strong>1 and 2 are the breakpoints</strong>: under 1 cm try to pass it, over 2 cm go in through the back.") },
        { title: "Lower pole", fig: { type: "kidney", hi: "calyx" },
          html: "<p>Gravity works against lower-pole stones. That's why a 1-2 cm lower-pole stone moves up to URS or PCNL instead of SWL.</p>" }
      ],
      remember: ["< 1 cm: Flomax, SWL or URS.", "1-2 cm: lower pole URS or PCNL; otherwise SWL or URS.", "> 2 cm or staghorn: PCNL."],
      check: [
        Q("A 2.5 cm renal stone. Which procedure?", "Percutaneous nephrolithotomy (PCNL)", ["Tamsulosin trial", "Shock wave lithotripsy", "Observation"], "Stones > 2 cm go to PCNL."),
        Q("A 1.5 cm stone in the lower pole. Options?", "Ureteroscopy or PCNL", ["Tamsulosin alone", "SWL only", "Observation"], "Lower-pole fragments clear poorly after SWL."),
        Q("Why are lower-pole stones harder to clear?", "Fragments must travel upward to the renal pelvis", ["They are always uric acid", "They are always infected", "The lower pole has no ureter"], "Gravity works against them.")
      ],
      bank: [Q("A 7 mm distal ureteral stone, pain controlled, no infection. First approach?", "Trial of tamsulosin (Flomax) for up to 4 weeks", ["Immediate PCNL", "Open surgery", "Nephrectomy"], "Stones ≤ 10 mm can trial MET.")] },

    { id: "prevention-diet", title: "Preventing the next one: diet", goal: "Dietary risks: high nondairy animal protein, high sugar and fructose (soda), high sodium, low fluid. Drink enough to make 2 L of urine a day. Low sodium, normal calcium, less nondairy animal protein. ACP: limit oxalate (chocolate, beets, nuts, spinach), sodium (salt, meat), fructose (cola) and purines (meat). Recurrent uric acid stones: limit high-purine foods (beer, shellfish, red meat).",
      pages: [
        { title: "Water first", fig: { type: "meter", label: "Daily urine output goal", value: 2, pin: "2 L", unit: "L", max: 3, bands: [[1, "too little", "bad"], [2, "better", "ok"], [3, "goal reached", "good"]] },
          html: "<p>Drink enough to make <strong>2 liters of urine a day</strong>: more solvent, less supersaturation.</p>" },
        { title: "What to limit", fig: { type: "slide", deck: D, n: 74 },
          html: "<p><strong>Oxalate</strong> (chocolate, beets, nuts, spinach), <strong>sodium</strong> (salt), <strong>fructose</strong> (cola), and meat (<strong>sodium, purines</strong>, and it makes urine acidic).</p>" },
        { title: "Diet by stone", fig: { type: "grid", cols: ["Everyone", "Uric acid stones add"], rows: [["2 L urine a day", "limit purines"], ["Low sodium", "less beer"], ["Normal calcium", "less shellfish"], ["Less nondairy animal protein, soda", "less red meat"]], hiCol: 1 },
          html: "<p>Sodium raises urine calcium, so cutting salt helps calcium stones.</p>" + std("High sodium intake increases urinary calcium excretion.") }
      ],
      remember: ["Drink enough for 2 L of urine daily.", "Low sodium, normal calcium, less nondairy animal protein and soda.", "Uric acid stones: limit purines (beer, shellfish, red meat)."],
      check: [
        Q("How much urine should a stone former aim to make daily?", "2 liters", ["500 mL", "1 liter", "5 liters"], "The deck's target is 2 L of urine a day."),
        Q("Which drink is specifically called out as a risk?", "Soda (fructose)", ["Water", "Milk", "Herbal tea"], "High fructose raises stone risk."),
        Q("Which foods should a patient with uric acid stones limit?", "Beer, shellfish and red meat", ["Milk and yogurt", "Rice and pasta", "Lettuce and cucumber"], "These are high in purines.")
      ],
      bank: [Q("Which mineral should stone formers keep at a NORMAL intake?", "Calcium", ["Sodium", "Oxalate", "Purines"], "Normal calcium binds oxalate in the gut.")] },

    { id: "recurrent-meds", title: "Recurrent stones: work-up and drugs", goal: "Any recurrent stone former needs a metabolic evaluation (recurrence damages kidneys): stone composition analysis, 24-hour urine, serum calcium, phosphorus, BUN/Cr, albumin; PTH and vitamin D if calcium is abnormal; serum uric acid for uric acid stones. Drugs by stone type and 24-h urine: thiazides for calcium stones with high urine calcium; potassium citrate for calcium stones with low urine citrate, and first line for uric acid and cystine stones (raises urine pH); allopurinol for calcium oxalate stones with high urine uric acid.",
      pages: [
        { title: "Find out why", fig: { type: "labs", title: "Recurrent stone work-up", rows: [["Stone analysis", "composition", "crit"], ["24-hour urine", "Ca, oxalate, citrate, uric acid (std)", "hi"], ["Serum Ca, phos, BUN/Cr, albumin", "", "ok"], ["PTH + vitamin D", "if Ca abnormal", "ok"], ["Serum uric acid", "uric acid stones", "ok"]] },
          html: "<p>Recurrent stones damage the kidneys, so every recurrent stone former gets a <strong>metabolic evaluation</strong>.</p>" },
        { title: "Match the drug to the defect", fig: { type: "grid", cols: ["Drug", "Use for"], rows: [["Hydrochlorothiazide (Microzide)", "calcium stones + high urine calcium"], ["Potassium citrate (Urocit-K)", "calcium stones + low urine citrate; 1st line uric acid and cystine"], ["Allopurinol (Zyloprim)", "calcium oxalate stones + high urine uric acid"]], hiCol: 1 },
          html: "<p>The 24-hour urine and the stone type choose the drug.</p>" + std("Urocit-K and Zyloprim are standard brand names.") },
        { title: "Why citrate works", fig: { type: "flow", steps: ["Potassium citrate", "Raises urine pH", "Uric acid and cystine dissolve better", "Citrate also blocks calcium crystals (std)"], hi: 1 },
          html: "<p>Alkalinizing the urine is the key for <strong>uric acid and cystine</strong> stones.</p>" + mn("<strong>T</strong>hiazide <strong>T</strong>akes calcium back; <strong>C</strong>itrate for <strong>C</strong>ystine (and uric acid); <strong>A</strong>llopurinol for uric <strong>A</strong>cid in the urine.") }
      ],
      remember: ["Recurrent stones: stone analysis, 24-h urine, serum labs; PTH if Ca abnormal.", "Thiazide: high urine Ca; potassium citrate: low citrate, uric acid, cystine.", "Allopurinol: Ca oxalate stones with high urine uric acid."],
      check: [
        Q("A recurrent calcium stone former has high urine calcium. Which drug?", "A thiazide diuretic", ["Allopurinol (Zyloprim)", "Tamsulosin (Flomax)", "Furosemide (Lasix)"], "Thiazides cut urinary calcium."),
        Q("First-line drug for uric acid stones?", "Potassium citrate (Urocit-K)", ["Thiazide", "Calcium supplements", "Ketorolac (Toradol)"], "It alkalinizes urine so uric acid dissolves."),
        Q("Which test is central to the recurrent stone work-up?", "24-hour urine collection", ["Chest x-ray", "Lipid panel", "Thyroid ultrasound"], "It shows which solute is high or citrate low.")
      ],
      bank: [Q("A calcium oxalate stone former has high urine uric acid. Which drug?", "Allopurinol (Zyloprim)", ["Thiazide", "Tamsulosin (Flomax)", "Potassium chloride"], "Lowering uric acid removes a nucleus for Ca oxalate.")] },

    { id: "pregnancy", title: "Stones in pregnancy", goal: "Most present in the second or third trimester with flank pain and hematuria, like non-pregnant patients. Ultrasound is the study of choice, but physiologic hydronephrosis is very common in pregnancy, which muddies it. If ultrasound isn't enough, low-dose CT or MRI with urology and OB (ACOG accepts CT in emergencies including stones). No NSAIDs; narcotics are most used; alpha-blockers are acceptable. SWL is contraindicated.",
      pages: [
        { title: "A pregnant patient with flank pain", fig: { type: "patient", icon: "🤰", name: "Mrs. Reyes, 28 weeks", line: "Sudden right flank pain and blood in her urine.", chips: [["Ultrasound", "right hydronephrosis", "mid"], ["Temp", "98.9 °F", "good"]] },
          html: "<p>Ultrasound first. But <strong>physiologic hydronephrosis</strong> (the right side especially (std)) is common in pregnancy, so it may not settle the question.</p>" },
        { title: "If ultrasound isn't enough", fig: { type: "flow", steps: ["Ultrasound", "Unclear?", "Low-dose CT or MRI", "With urology and OB"], hi: 2 },
          html: "<p>ACOG recognizes CT in emergencies in pregnancy, including nephrolithiasis.</p>" },
        { title: "Treatment changes", fig: { type: "vs", a: ["Avoid", "bad", ["NSAIDs (e.g. ketorolac (Toradol))", "Shock wave lithotripsy"]], b: ["OK", "good", ["Narcotic pain control (most used)", "Alpha-blockers (tamsulosin (Flomax))"]] },
          html: "<p>The deck: no NSAIDs, narcotics are most used, alpha-blockers are safe.</p>" + std("NSAIDs can cause premature closure of the ductus arteriosus late in pregnancy.") }
      ],
      remember: ["Pregnancy: ultrasound first; physiologic hydronephrosis confuses it.", "Then low-dose CT or MRI with urology and OB.", "No NSAIDs or SWL; narcotics and alpha-blockers are OK."],
      check: [
        Q("Which pain medicine should be avoided for stones in pregnancy?", "NSAIDs (ketorolac)", ["Opioids", "Acetaminophen", "None; all are fine"], "The deck says do not use NSAIDs."),
        Q("Why can ultrasound mislead in a pregnant stone patient?", "Physiologic hydronephrosis is common in pregnancy", ["Ultrasound can't see kidneys in pregnancy", "Stones are invisible on ultrasound", "It needs contrast"], "Dilation may be normal pregnancy, not a stone."),
        Q("Is tamsulosin (Flomax) acceptable in pregnancy for a stone?", "Yes, alpha-blockers are acceptable", ["No, never", "Only in the first trimester", "Only with NSAIDs"], "The deck lists alpha-blockers as safe.")
      ],
      bank: [Q("Which stone procedure is contraindicated in pregnancy?", "Shock wave lithotripsy", ["Ureteral stent", "Ureteroscopy", "Observation"], "Shock waves are contraindicated in pregnancy.")] },

    { id: "put-together", title: "Put it together", goal: "From the ED door: classic colic → labs (UA, culture, CBC, BMP, hCG) and noncontrast CT (ultrasound if pregnant) → NSAID ± antiemetic → decide: infection or sepsis = admit, IV antibiotics, drain first; small distal stone = tamsulosin, strainer, urology in 7 days; big stone = procedure by size. Then prevent by stone type.",
      pages: [
        { title: "The ED path", fig: { type: "flow", steps: ["Flank pain to groin, hematuria", "UA, culture, BMP, hCG", "Noncontrast CT (US if pregnant)", "NSAID ± antiemetic", "Infection? Size? Location?"], vertical: true },
          html: "<p>The last question decides the plan.</p>" },
        { title: "Four patients", fig: { type: "grid", cols: ["Patient", "Plan"], rows: [["4 mm distal stone, afebrile, normal Cr", "NSAID, Flomax, strainer, urology 7 days"], ["Obstructing stone + fever + positive culture", "admit, IV antibiotics, urgent drainage"], ["2.4 cm renal stone", "PCNL"], ["Pregnant, flank pain", "ultrasound; no NSAIDs; opioids, Flomax OK"]], hiCol: 1 },
          html: "<p>Each plan follows one rule from the lecture.</p>" },
        { title: "Then prevent by type", fig: { type: "grid", cols: ["Stone", "Prevention"], rows: [["Calcium, high urine Ca", "thiazide; normal Ca, low sodium"], ["Calcium, low citrate", "potassium citrate"], ["Uric acid", "potassium citrate; limit purines"], ["Cystine", "potassium citrate"], ["Struvite", "treat infection; remove stone"]], hiCol: 1 },
          html: "<p>Everyone: <strong>2 L of urine a day</strong>.</p>" + std("Struvite prevention by clearing infection and the whole stone is standard teaching; the deck stresses definitive surgery.") }
      ],
      remember: ["Classic colic → labs + noncontrast CT → NSAID.", "Infected + obstructed = admit, IV antibiotics, drain; small distal = Flomax and home.", "Procedure by size; prevent by stone type; 2 L urine daily."],
      check: [
        Q("A 4 mm distal ureteral stone, afebrile, normal creatinine, pain controlled. Plan?", "Discharge with NSAID, tamsulosin, strainer and urology follow-up", ["Admit for IV antibiotics", "Emergent PCNL", "Shock wave lithotripsy tonight"], "Small uncomplicated stones go home."),
        Q("A stone patient's CT shows a 2.4 cm renal stone. Procedure?", "PCNL", ["Tamsulosin trial", "Observation", "SWL alone"], "Stones over 2 cm go to PCNL."),
        Q("A recurrent cystine stone former. Prevention drug?", "Potassium citrate", ["Allopurinol", "Thiazide only", "Calcium supplements"], "Citrate alkalinizes urine to dissolve cystine.")
      ],
      bank: [Q("An obstructing stone with fever and sepsis. First step after antibiotics?", "Urgent drainage", ["Shock wave lithotripsy", "Tamsulosin trial", "Discharge"], "Infected obstructed urine must drain.")] }
  ] };
}());
