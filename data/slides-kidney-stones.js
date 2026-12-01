/* Kidney Stones (Raaf), slide by slide. Slide text: data/slide-text-kidney-stones.js (generated from
   source-material/text/kidney-stones.md). Pictures: images/stones-slides/.
   The syllabus lists no objectives for this lecture, so the blocks follow the deck's own outline (slide 2);
   see source-material/objectives.md. No doses or statistics are tested (no LO asks for them); size cutoffs
   that decide management are. Drugs named by generic AND brand.
   Question ids "kidney-stones|s<slide>|<i>", "kidney-stones|<lo>|r|<i>": only append. */
(function () {
  "use strict";
  var S = SlideStudy.S, Q = SlideStudy.Q;

  SlideStudy.lecture({
    id: "kidney-stones",
    title: "Kidney Stones",
    short: "Stones",
    by: "Raaf",
    img: "images/stones-slides/slide-{nnn}.webp",
    los: [
      {
        id: "lo1", label: "Outline 1", title: "How kidney stones form",
        objective: "Describe how kidney stones form (supersaturation, precipitation, crystals) and the classic presentation and diagnosis in overview.",
        slides: [
          S(1, "Title: Kidney Stones", {
            pic: "<ul><li>Cartoon of a kidney with a \"kidney stone\" cartoon character.</li></ul>",
            why: "<p>Raaf's lecture walks pathophysiology → presentation → workup → treatment and disposition → prevention → pregnancy.</p>"
          }),
          S(2, "Today's outline", {
            why: "<p>The syllabus gives no separate objectives for this lecture, so the site uses these six outline topics as the objectives.</p>"
          }),
          S(3, "Section: Pathophysiology", {
            why: "<p>First: how stones form, the four stone types, why they hurt and what makes them pass.</p>"
          }),
          S(4, "How do kidney stones form?", {
            pic: "<ul><li>Beaker diagram: solvent (water) + solute = solution.</li></ul>",
            why: "<p>Urine is solutes dissolved in water. Too much solute or too little water → <b>supersaturation</b> → crystals <b>precipitate</b> → crystals grow into a <b>stone</b>.</p>",
            q: [
              Q("What urine state lets crystals precipitate and form a stone?", "Supersaturation", ["Dilution", "Alkaline pH alone", "Low specific gravity"], "When solutes are too concentrated they come out of solution as crystals."),
              Q("Which two changes push urine toward stone formation?", "More solute or less solvent (dehydration)", ["Less solute or more water", "More water and more urine flow", "Lower calcium intake and more fluids"], "Either extra solute or less water concentrates the urine.")
            ]
          }),
          S(5, "Urine contains many compounds", {
            pic: "<ul><li>Blob listing calcium, phosphate, potassium, sodium, oxalate and uric acid.</li><li>Side note: if these get too high, particles clump together and crystallize, and grow into a detectable stone.</li></ul>",
            why: "<p>Calcium, oxalate, phosphate and uric acid are the compounds that end up in stones.</p>",
            q: [
              Q("Which urine compound pairs with calcium in the most common stone?", "Oxalate", ["Sodium", "Potassium", "Chloride"], "Calcium oxalate is the most common stone.")
            ]
          }),
          S(6, "Stones = metabolic imbalance + dehydration", {
            why: "<p>Two arms: <b>increase in solute</b> (high urine calcium, oxalate or uric acid) and <b>decrease in solvent</b> (crystals precipitate out of the urine).</p>",
            q: [
              Q("Kidney stones are described as a metabolic imbalance combined with what?", "Dehydration", ["Infection", "Hypertension", "Obstruction"], "Less water plus more solute concentrates the urine.")
            ]
          }),
          S(7, "Epidemiology", {
            why: "<p>Who gets stones: <b>men more than women</b>, people with <b>obesity and diabetes</b>, and stones <b>recur often</b>, most in middle-aged white men.</p>",
            q: [
              Q("Which conditions are strongly associated with kidney stones?", "Obesity and diabetes", ["Asthma and eczema", "Hypothyroidism and anemia", "Migraine and epilepsy"], "Both are listed as strong associations."),
              Q("Why ask a stone patient about prior stones?", "Stones recur often", ["Stones never recur", "Only children recur", "Recurrence only follows surgery"], "Recurrence is common, so a past stone raises suspicion.")
            ]
          }),
          S(8, "Nephrolithiasis overview", {
            why: "<p>Classic: <b>acute flank pain radiating to the groin</b>, patient <b>restless and writhing</b>, ± nausea/vomiting. Diagnosis: hematuria + <b>noncontrast CT</b> (gold standard); <b>ultrasound first</b> in pregnancy and children.</p>",
            q: [
              Q("A patient with a stone is usually described how on exam?", "Restless, writhing, unable to get comfortable", ["Lying perfectly still", "Calm and pain-free", "Confused and drowsy"], "Colic makes patients move to find a position."),
              Q("Where does classic stone pain radiate?", "From the flank to the groin", ["From the chest to the jaw", "From the back to the shoulder", "From the umbilicus to the right lower quadrant"], "The pain follows the ureter down toward the groin.")
            ]
          })
        ],
        review: [
          Q("Hot weather, little water intake and a high-salt diet all raise stone risk by doing what?", "Concentrating the urine", ["Diluting the urine", "Killing urinary bacteria", "Lowering urine calcium"], "Less water and more solute lead to supersaturation."),
          Q("Which imaging is the gold standard for a suspected stone in a nonpregnant adult?", "Noncontrast CT abdomen/pelvis", ["CT with IV contrast", "KUB x-ray", "MRI"], "Noncontrast CT finds nearly all stones and shows obstruction."),
          Q("Which imaging comes first for a suspected stone in a child?", "Renal ultrasound", ["Noncontrast CT", "KUB", "IV pyelogram"], "Ultrasound avoids radiation in children and pregnancy.")
        ]
      },
      {
        id: "lo2", label: "Outline 1", title: "Stone types",
        objective: "Name the four stone types and, for each, what causes it and the clues that identify it.",
        slides: [
          S(9, "Types of calculi", {
            pic: "<ul><li>Photos of a calcium stone, uric acid stone, struvite stone and cystine stone.</li></ul>",
            why: "<p>Order of frequency: <b>calcium</b> (by far most common) > struvite and uric acid > <b>cystine</b> (rare). Stones can be mixtures. Knowing the type guides prognosis and prevention.</p>",
            q: [
              Q("Which type of kidney stone is the most common?", "Calcium", ["Struvite", "Uric acid", "Cystine"], "Calcium stones make up the large majority."),
              Q("Why does identifying the stone type matter?", "It guides prognosis and the best prevention", ["It decides whether to use CT", "It decides the pain medicine", "It is needed before any surgery can be done"], "Prevention differs by stone type.")
            ]
          }),
          S(10, "Calcium stones", {
            why: "<p>Calcium <b>oxalate</b> (most) or calcium <b>phosphate</b>. High urine calcium comes from <b>primary hyperparathyroidism</b>, <b>immobilization</b> (bone turnover), <b>absorptive hypercalciuria</b> (gut absorbs too much → kidney dumps it) and <b>renal hypercalciuria</b> (kidney leaks calcium).</p>",
            q: [
              Q("Which endocrine disorder causes calcium stones?", "Primary hyperparathyroidism", ["Hypothyroidism", "Addison disease", "Diabetes insipidus"], "High PTH raises serum and urine calcium."),
              Q("Why does prolonged immobilization cause calcium stones?", "Increased bone turnover releases calcium into the urine", ["Low urine output from bed rest alone", "Urinary stasis grows bacteria", "Muscle breakdown releases uric acid"], "Bone resorption raises urine calcium."),
              Q("What is absorptive hypercalciuria?", "The gut absorbs extra calcium, which the kidneys then excrete", ["The kidney leaks calcium", "Bone releases calcium", "Calcium is not absorbed at all"], "A transient serum rise is promptly excreted in urine.")
            ]
          }),
          S(11, "Randall's plaque", {
            pic: "<ul><li>Kidney cross-section with a plaque on a papilla; anchor icon.</li></ul>",
            why: "<p>Injured kidney tissue calcifies into <b>Randall's plaque</b>, an <b>anchoring surface</b> on which calcium oxalate stones grow; it is the starting point for most calcium oxalate stones.</p>",
            q: [
              Q("What is Randall's plaque?", "A calcification on injured kidney tissue that anchors calcium oxalate stones", ["A struvite cast of the renal pelvis", "A uric acid crystal in the bladder", "A clot in the ureter"], "It is the anchoring surface where calcium oxalate stones start.")
            ]
          }),
          S(12, "Two mechanisms of calcium stones", {
            pic: "<ul><li>Flowchart: hypercalcemia from metabolic disorders → hypercalciuria → stones (direct mechanism). Low dietary calcium → more oxalate in urine → stones (indirect mechanism: removes the gut's oxalate \"sponge\"). Same endpoint: urinary supersaturation with calcium oxalate.</li></ul>",
            why: "<p><b>Direct:</b> too much calcium floods the urine. <b>Indirect:</b> too little dietary calcium leaves oxalate free in the gut to be absorbed → high urine oxalate. Both end in calcium oxalate supersaturation.</p>",
            q: [
              Q("How can a low-calcium diet cause calcium oxalate stones?", "Less gut calcium leaves more oxalate free to be absorbed into the urine", ["It raises PTH and urine calcium directly", "It alkalinizes the urine", "It lowers urine volume"], "Dietary calcium normally binds oxalate in the gut.")
            ]
          }),
          S(13, "Should patients limit calcium?", {
            pic: "<ul><li>Picture of a milk jug.</li></ul>",
            why: "<p><b>No.</b> A low-calcium diet <b>paradoxically increases</b> stone formation. A <b>normal-calcium, low-sodium, low-animal-protein</b> diet beat a low-calcium diet in recurrent calcium oxalate stone formers.</p>",
            q: [
              Q("A man with calcium oxalate stones asks if he should cut out dairy. What do you tell him?", "No, keep normal calcium intake and cut sodium and animal protein", ["Yes, avoid all calcium", "Yes, take no calcium for a year", "Only drink milk with meals high in oxalate"], "Low calcium paradoxically raises stone risk."),
              Q("Which diet prevented recurrent calcium stones better than a low-calcium diet?", "Normal calcium, low sodium, low animal protein", ["Low calcium, high protein", "High sodium, low calcium", "Low fluid, low calcium"], "The study showed this diet was superior.")
            ]
          }),
          S(14, "Dietary calcium binds oxalate", {
            pic: "<ul><li>Dietary oxalate (spinach, beets, nuts, chocolate) + dietary calcium (sponge) = insoluble calcium oxalate crystals, excreted in stool and will not cause kidney stones. Takeaway: there is no need to do a low Ca diet to prevent stones.</li></ul>",
            why: "<p>Calcium eaten with oxalate binds it in the gut, so the oxalate leaves in <b>stool</b> and never reaches the kidney.</p>",
            q: [
              Q("Calcium oxalate formed in the gut from dietary calcium leaves the body how?", "In the stool", ["In the urine", "Through sweat", "It is stored in bone"], "Bound oxalate is not absorbed."),
              Q("Which foods are high in oxalate?", "Spinach, beets, nuts and chocolate", ["Milk, cheese and yogurt", "Rice, bread and pasta", "Apples, bananas and pears"], "These are the oxalate foods on the slide.")
            ]
          }),
          S(15, "Struvite stones (infection stones)", {
            why: "<p><b>Magnesium-ammonium-phosphate</b>. Most often in <b>women with recurrent UTIs</b>. Caused by <b>urea-splitting bacteria</b>: <b>Proteus</b>, Providencia, Klebsiella, Staphylococcus. They make ammonia and <b>raise urine pH</b>, so phosphate becomes insoluble.</p>",
            q: [
              Q("What are struvite stones made of?", "Magnesium ammonium phosphate", ["Calcium oxalate", "Uric acid", "Cystine"], "Struvite is magnesium-ammonium-phosphate."),
              Q("Which organism is the classic cause of struvite stones?", "Proteus", ["Escherichia coli", "Enterococcus", "Chlamydia"], "Proteus splits urea and alkalinizes the urine."),
              Q("How do urea-splitting bacteria cause struvite stones?", "They make ammonia and raise urine pH, which makes phosphate less soluble", ["They lower urine pH", "They raise urine calcium", "They block the ureter directly"], "Alkaline urine drives struvite precipitation.")
            ]
          }),
          S(16, "Struvite stones: when to suspect", {
            why: "<p>Often <b>no typical colic</b>. Suspect with UTI, mild flank pain, hematuria, <b>alkaline urine pH (>7)</b> and magnesium ammonium phosphate crystals in the sediment.</p>",
            q: [
              Q("A woman with recurrent UTIs has mild flank pain, hematuria and urine pH 8. Which stone?", "Struvite", ["Uric acid", "Cystine", "Calcium oxalate from dehydration"], "Infection plus alkaline urine points to struvite."),
              Q("Which urine pH suggests a struvite stone?", "Alkaline (above 7)", ["Acidic (below 5.5)", "Exactly 6", "pH is not useful"], "Urea-splitting bacteria make the urine alkaline.")
            ]
          }),
          S(17, "Struvite and staghorn calculi", {
            pic: "<ul><li>Picture of a branching coral shape.</li></ul>",
            why: "<p>Struvite is the <b>most common cause of staghorn calculi</b> (a large cast of the renal pelvis). Antibiotics penetrate poorly, so <b>urosepsis</b> risk persists while stone remains; untreated, renal function deteriorates. Most need <b>definitive surgery</b>.</p>",
            q: [
              Q("What is the most common cause of a staghorn calculus?", "Struvite stone", ["Cystine stone", "Uric acid stone", "Calcium phosphate from hyperparathyroidism"], "Struvite stones grow into casts of the renal pelvis."),
              Q("Why can't antibiotics alone cure a struvite staghorn stone?", "Antibiotics penetrate the stone poorly, so infection persists", ["Struvite is not caused by bacteria", "Antibiotics dissolve the stone too fast", "Staghorns are sterile"], "The stone shelters bacteria, so it must be removed.")
            ]
          }),
          S(18, "Struvite crystals", {
            pic: "<ul><li>Microscope picture of rectangular \"coffin lid\" crystals.</li></ul>",
            why: "<p>Urine sediment shows <b>\"coffin lid\"</b> crystals, which form only in <b>alkaline</b> urine.</p>",
            q: [
              Q("\"Coffin lid\" crystals on urine microscopy indicate which stone?", "Struvite", ["Cystine", "Uric acid", "Calcium oxalate"], "Coffin-lid crystals are magnesium ammonium phosphate.")
            ]
          }),
          S(19, "Uric acid stones", {
            pic: "<ul><li>Photo of a uric acid stone labeled radiolucent stones. Box: What foods can cause gout?</li></ul>",
            why: "<p>Seen in <b>gout</b>. Urine is usually <b>acidic</b>. No calcium, so they are <b>radiolucent</b> (invisible on x-ray). Purine-rich foods (beer, shellfish, red meat) feed them.</p>",
            q: [
              Q("Which stone is radiolucent on plain x-ray?", "Uric acid", ["Calcium oxalate", "Calcium phosphate", "Struvite"], "Uric acid stones contain no calcium."),
              Q("A man with gout has a stone not seen on KUB. Which type is it most likely?", "Uric acid", ["Calcium oxalate", "Struvite", "Calcium phosphate"], "Gout plus a radiolucent stone means uric acid."),
              Q("What urine pH favors uric acid stones?", "Acidic", ["Alkaline", "Neutral only", "pH does not matter"], "Uric acid precipitates in acidic urine.")
            ]
          }),
          S(20, "Cystine stones", {
            pic: "<ul><li>Photo of a cystine stone.</li></ul>",
            why: "<p>Rare in adults, relatively more common in <b>children</b>. Cause: <b>cystinuria</b>, an <b>autosomal recessive</b> defect in proximal tubule reabsorption of cystine, which is poorly soluble. <b>Hexagonal crystals</b> on microscopy.</p>",
            q: [
              Q("Hexagonal crystals on urine microscopy indicate which stone?", "Cystine", ["Struvite", "Uric acid", "Calcium oxalate"], "Hexagonal crystals are the cystine clue."),
              Q("What is the inheritance of cystinuria?", "Autosomal recessive", ["Autosomal dominant", "X-linked", "Mitochondrial"], "Cystinuria is an inherited recessive tubule defect."),
              Q("Where is the defect in cystinuria?", "Proximal tubule reabsorption of cystine", ["Collecting duct water reabsorption", "Loop of Henle sodium transport", "Gut oxalate absorption"], "Cystine is not reabsorbed, so it reaches the urine.")
            ]
          })
        ],
        review: [
          Q("A 12-year-old with a family history of stones has hexagonal urine crystals. What is the defect?", "Inherited failure to reabsorb cystine", ["Urea-splitting infection", "Gout", "Primary hyperparathyroidism"], "Cystinuria is autosomal recessive and causes stones in children."),
          Q("A bedbound patient after a spinal cord injury develops a stone. Which type is most likely?", "Calcium stone from bone turnover", ["Cystine stone", "Uric acid stone from gout", "Struvite stone from Proteus only"], "Immobilization raises urine calcium."),
          Q("A large branching stone fills the renal pelvis of a woman with recurrent Proteus UTIs. What will she need?", "Definitive surgical removal", ["Antibiotics alone", "Tamsulosin alone", "A low-calcium diet"], "Infected staghorn stones need removal."),
          Q("Which pairing of stone and urine pH is correct?", "Struvite with alkaline urine", ["Uric acid with alkaline urine", "Struvite with acidic urine", "Cystine with alkaline urine as the cause"], "Urea-splitting bacteria raise pH.")
        ]
      },
      {
        id: "lo3", label: "Outline 1", title: "Pain, kidney function and passage",
        objective: "Explain why stones cause pain, how obstruction affects kidney function, and what determines spontaneous passage.",
        slides: [
          S(21, "Pathophysiology of pain", {
            why: "<p>Pain comes from <b>obstruction</b> of the ureter → <b>hydronephrosis</b> → pressure against <b>Gerota's fascia</b> → flank pain. A migrating stone hurts too, but <b>isolated intrarenal stones do not</b>.</p>",
            q: [
              Q("Why does a ureteral stone cause flank pain?", "Obstruction causes hydronephrosis, stretching against Gerota's fascia", ["The stone cuts the kidney", "Infection of the stone", "Spasm of the bladder"], "Pressure from a dilated kidney causes the pain."),
              Q("Which stone usually causes no pain?", "An isolated, nonobstructing intrarenal stone", ["A stone at the UVJ", "A migrating ureteral stone", "A stone at the UPJ"], "Pain needs obstruction or movement.")
            ]
          }),
          S(22, "Normal kidney vs hydronephrosis", {
            pic: "<ul><li>Anatomy of the urinary tract (renal artery and vein, adrenal, kidney, ureter, bladder, urethra) and Gerota's fascia around the kidney.</li><li>Normal kidney with normal urine flow next to a kidney with a ureteral stone, blocked flow and a dilated pelvis (hydronephrosis).</li></ul>",
            why: "<p>A blocked ureter backs urine up into a dilated renal pelvis and calyces.</p>",
            q: [
              Q("What is hydronephrosis?", "Dilation of the renal pelvis and calyces from blocked urine flow", ["Infection of the kidney", "A stone in the bladder", "Shrinking of the kidney"], "Urine backs up behind the obstruction.")
            ]
          }),
          S(23, "Kidney function during obstruction", {
            why: "<p>One blocked kidney usually does <b>not raise creatinine</b> because the <b>other kidney compensates</b>. A creatinine rise suggests a <b>solitary kidney</b> or preexisting renal disease. Ureteral stones rarely obstruct completely, so <b>observation for up to 4 weeks</b> is reasonable.</p>",
            q: [
              Q("Why does creatinine usually stay normal with a unilateral stone?", "The other kidney compensates", ["Stones never obstruct", "Creatinine is made in the ureter", "The blocked kidney works harder"], "One healthy kidney can clear creatinine."),
              Q("A patient with a unilateral ureteral stone has a rising creatinine. What should you suspect?", "A solitary kidney or preexisting renal disease", ["Normal finding", "Dehydration only", "Lab error"], "A healthy contralateral kidney would prevent the rise."),
              Q("How long is it reasonable to observe a ureteral stone that is passing?", "Up to 4 weeks", ["Up to 24 hours", "Up to 1 year", "Never, all need surgery"], "Ureteral stones rarely block completely.")
            ]
          }),
          S(24, "Passage of stones", {
            why: "<p>Passage depends on <b>size, shape, location</b> and <b>degree of obstruction</b>.</p>",
            q: [
              Q("Which factors decide whether a stone passes on its own?", "Size, shape, location and degree of obstruction", ["Age, sex and race", "Stone color only", "Urine color and odor"], "These four are on the slide.")
            ]
          }),
          S(25, "Likelihood of passage", {
            why: "<p><b>Likely to pass:</b> stones <b>4 mm or smaller</b>. <b>Unlikely:</b> stones <b>larger than 10 mm</b>, irregular or sharp edges, and stones in the <b>proximal ureter</b>.</p>",
            q: [
              Q("Which stone is most likely to pass on its own?", "A 3 mm smooth distal ureteral stone", ["A 12 mm stone", "A jagged proximal ureteral stone", "A staghorn stone"], "Small, smooth, distal stones pass best."),
              Q("Above what size is a stone unlikely to pass on its own?", "10 mm", ["2 mm", "4 mm", "5 mm"], "Stones over 10 mm usually need help."),
              Q("A stone in which location is less likely to pass?", "Proximal ureter", ["Distal ureter", "Bladder", "Urethra"], "Proximal stones have farther to go.")
            ]
          }),
          S(26, "Common sites of obstruction", {
            why: "<p>Three narrow points: <b>UPJ</b> (renal pelvis narrows into the ureter), <b>pelvic brim</b> (ureter crosses the iliac arteries) and the <b>UVJ</b>, the <b>most common site</b> because it is the most constricted part where the ureter passes through the bladder muscle.</p>",
            q: [
              Q("What is the most common site of stone obstruction?", "Ureterovesical junction (UVJ)", ["Ureteropelvic junction (UPJ)", "Pelvic brim", "Urethra"], "The UVJ is the narrowest point."),
              Q("Why does a stone get stuck at the pelvic brim?", "The ureter crosses over the iliac arteries there", ["The ureter enters the bladder there", "The renal pelvis narrows there", "The ureter widens there"], "The crossing narrows the ureter.")
            ]
          }),
          S(27, "Major sites of stone impaction", {
            pic: "<ul><li>Drawing of kidneys and ureters with arrows at the ureteropelvic junction (UPJ), the crossing of the iliac artery and vein (pelvic brim) and the ureterovesical junction (UVJ, distal ureter).</li></ul>",
            why: "<p>From top to bottom: UPJ → pelvic brim → UVJ.</p>",
            q: [
              Q("From top to bottom, what are the three narrow points of the ureter?", "UPJ, pelvic brim, UVJ", ["UVJ, pelvic brim, UPJ", "Pelvic brim, UPJ, UVJ", "Urethra, UVJ, UPJ"], "The UPJ is at the kidney and the UVJ at the bladder.")
            ]
          }),
          S(28, "Stone passage", {
            why: "<p><b>Smaller and more distal</b> stones pass more readily; <b>size and location</b> are the strongest predictors. Most stones that pass do so <b>within 4 weeks</b>. Stones look larger on x-ray and smaller on CT.</p>",
            q: [
              Q("What are the strongest predictors of spontaneous stone passage?", "Size and location", ["Age and sex", "Pain severity", "Urine pH"], "Small distal stones pass most readily."),
              Q("Most stones that pass on their own do so within what time?", "4 weeks", ["24 hours", "6 months", "1 year"], "Passage usually happens within a month.")
            ]
          })
        ],
        review: [
          Q("A 6 mm stone sits in the distal ureter. Compared with a 6 mm proximal stone, it is what?", "More likely to pass", ["Less likely to pass", "Equally likely to pass", "Certain to need surgery"], "Distal location favors passage."),
          Q("A patient's renal ultrasound shows a 5 mm stone inside the kidney with no hydronephrosis. Why might it cause no pain?", "Nonobstructing intrarenal stones do not cause pain", ["Small stones always hurt", "Pain comes from the stone's crystals", "The ureter is blocked"], "Pain needs obstruction or movement."),
          Q("A man with one kidney has an obstructing stone. What lab change would you expect?", "Rising creatinine", ["Falling creatinine", "No change in creatinine", "Low potassium only"], "No second kidney can compensate.")
        ]
      },
      {
        id: "lo4", label: "Outline 2", title: "Clinical presentation, mimics and DDx",
        objective: "Recognize the clinical presentation of nephrolithiasis, its important mimics and differential diagnosis, and risk factors for a poor outcome.",
        slides: [
          S(29, "Section: Clinical presentation", {
            why: "<p>Next: the classic picture, red flags, symptoms by location, history, exam and what can mimic a stone.</p>"
          }),
          S(30, "Clinical features", {
            why: "<p><b>Flank pain radiating to the groin</b>, crampy and intermittent; patient <b>writhing</b>. \"Colic\" is a misnomer: pain varies in intensity rather than going away. <b>Nausea and vomiting.</b> <b>Hematuria</b> in most (gross or microscopic). Painless gross hematuria without colic is less typical.</p>",
            q: [
              Q("Why is \"renal colic\" a misnomer?", "The pain varies in intensity but rarely subsides completely", ["The pain is constant and never changes", "There is no pain", "The pain is only in the bladder"], "True colic would come and go fully."),
              Q("Which urine finding is present in most patients with a kidney stone?", "Hematuria", ["Glucosuria", "Proteinuria in nephrotic range", "Ketonuria"], "Hematuria is seen in most stones.")
            ]
          }),
          S(31, "Clinical features: watch out for", {
            pic: "<ul><li>Urine cup labeled \"Send for culture\": + nitrites, + leukocyte esterase, + WBCs.</li></ul>",
            why: "<p><b>Fever/chills</b>, signs of infection on UA (nitrites, leukocyte esterase, WBCs) or <b>sepsis</b> (hypotension, tachycardia, leukocytosis) may mean a <b>superimposed UTI</b>: send for culture.</p>",
            q: [
              Q("A patient with a ureteral stone has fever and positive nitrites. What should you worry about?", "A superimposed UTI behind the stone", ["A normal stone presentation", "Uric acid stone", "Dehydration only"], "Fever plus infection signs means an infected stone."),
              Q("Which signs suggest sepsis in a stone patient?", "Hypotension, tachycardia and leukocytosis", ["Bradycardia and hypertension", "Normal vitals and pain", "Hematuria alone"], "These are the sepsis signs listed.")
            ]
          }),
          S(32, "Presentation by stone location", {
            why: "<p><b>Proximal/upper ureter:</b> flank/CVA pain, may radiate to the abdomen. <b>Mid-ureter:</b> lower quadrant pain. <b>Distal (UVJ):</b> urgency, frequency and dysuria that <b>mimic cystitis</b>. <b>Nonobstructing:</b> painless gross hematuria, which is more often malignancy.</p>",
            q: [
              Q("A patient has urgency, frequency and dysuria plus colicky groin pain. Where is the stone likely?", "Distal ureter near the bladder", ["Upper pole of the kidney", "Proximal ureter", "Renal pelvis"], "A stone near the UVJ irritates the bladder and mimics cystitis."),
              Q("Which stone location causes flank or CVA pain?", "Proximal (upper) ureter", ["Distal ureter", "Bladder", "Urethra"], "Upper stones distend the kidney."),
              Q("Painless gross hematuria is more strongly associated with what?", "Malignancy", ["An obstructing stone", "Cystitis", "Exercise"], "Painless hematuria needs a cancer workup.")
            ]
          }),
          S(33, "Symptoms by stage", {
            pic: "<ul><li>Stage 1: a stone in the kidney doesn't cause pain until it dislodges. Stage 2: a stone in the ureter can set off severe bouts of pain. Stage 3: in the bladder, a stone may cause frequent urination, a weak urine stream and urinary retention. Stage 4: passing a stone may cause pain in the urethra.</li></ul>",
            why: "<p>Symptoms follow the stone down: painless in the kidney → severe colic in the ureter → bladder symptoms → urethral pain on passage.</p>",
            q: [
              Q("At which stage does a stone typically cause severe bouts of pain?", "When it is in the ureter", ["When it sits in the kidney", "After it has passed", "Before it forms"], "Ureteral stones obstruct and cause colic.")
            ]
          }),
          S(34, "Patient history", {
            pic: "<ul><li>Photo of red meat, fish and poultry.</li></ul>",
            why: "<p>Ask about <b>prior stones</b> (most important), <b>family history</b>, and risk factors: <b>low fluid intake, high animal protein, gout, primary hyperparathyroidism</b>.</p>",
            q: [
              Q("What is the most important history item for a suspected stone?", "A prior history of kidney stones", ["Recent travel", "Childhood vaccines", "Allergies to pollen"], "Past stones strongly predict another."),
              Q("Which history raises a patient's risk of stones?", "Gout and a high animal protein diet", ["High fluid intake", "Vegetarian diet with lots of water", "Regular exercise"], "Both raise urine uric acid and calcium.")
            ]
          }),
          S(35, "Physical exam", {
            why: "<p>Distressed patient, <b>writhing and constantly moving</b>; <b>CVA or lower quadrant tenderness</b>. Contrast <b>acute abdomen</b>: board-like rigidity, does not want to move. Unilateral CVA pain + abrupt onset + hematuria makes a stone very likely.</p>",
            q: [
              Q("How does a stone patient's exam differ from an acute abdomen?", "Stone patients move constantly; acute abdomen patients lie still with rigidity", ["Both lie still", "Both have board-like rigidity", "Stone patients have rebound everywhere"], "Peritonitis hurts with movement, colic does not."),
              Q("Which triad makes a kidney stone very likely?", "Unilateral CVA pain, abrupt onset and hematuria", ["Fever, rash and joint pain", "Polyuria, polydipsia and weight loss", "Chest pain, dyspnea and diaphoresis"], "This combination is the classic stone picture.")
            ]
          }),
          S(36, "Mimic: abdominal aortic aneurysm", {
            pic: "<ul><li>Drawing of an aortic aneurysm.</li></ul>",
            why: "<p>A <b>ruptured AAA</b> is the most dangerous misdiagnosis: it can cause unilateral flank pain to the groin. Stones do <b>not cause hypotension</b>. To tell them apart: <b>get a CT</b>.</p>",
            q: [
              Q("A 70-year-old with first-time flank pain radiating to the groin is hypotensive. What must you rule out?", "Ruptured abdominal aortic aneurysm", ["Simple kidney stone", "Cystitis", "Muscle strain"], "Stones do not cause hypotension."),
              Q("What is the best way to tell a kidney stone from an AAA?", "CT scan", ["Urinalysis", "KUB x-ray", "Physical exam alone"], "CT shows both the aorta and the stone.")
            ]
          }),
          S(37, "Mimic: renal artery infarction", {
            why: "<p>Renal artery <b>thrombosis/embolism</b> → ischemic kidney → abdominal or flank pain, hematuria, proteinuria, reduced function. Early on, <b>noncontrast CT can miss it</b> (no contrast, little inflammation yet).</p>",
            q: [
              Q("Why can renal infarction be missed on noncontrast CT?", "Without contrast, early ischemia and blood flow are not shown", ["CT cannot see kidneys", "Infarcts always look like stones", "It is only seen on KUB"], "Contrast is needed to see perfusion."),
              Q("What causes renal artery infarction?", "Occlusion of the main renal artery", ["A stone in the ureter", "Bladder outlet obstruction", "Urinary tract infection"], "Occlusion causes ischemic necrosis.")
            ]
          }),
          S(38, "Differential diagnosis (vascular, renal, ureter, bladder)", {
            why: "<p><b>Vascular:</b> aortic dissection, AAA, renal artery embolism. <b>Renal:</b> pyelonephritis, renal cell carcinoma, renal infarct, renal hemorrhage. <b>Ureter:</b> clot, stricture, tumor. <b>Bladder:</b> tumor, cystitis.</p>",
            q: [
              Q("Which vascular emergency is on the stone differential?", "Aortic dissection", ["Varicose veins", "Raynaud phenomenon", "Deep vein thrombosis of the arm"], "Dissection can cause flank or back pain."),
              Q("Besides a stone, what else can block the ureter?", "Blood clot, stricture or tumor", ["Cystitis only", "Pyelonephritis only", "Bladder spasm"], "These are the ureter causes on the slide.")
            ]
          }),
          S(39, "Differential diagnosis (GI, GYN, GU)", {
            why: "<p><b>GI:</b> biliary colic, pancreatitis, appendicitis, inguinal hernia, diverticulitis, cancer, bowel obstruction. <b>Gyn:</b> <b>ectopic pregnancy</b>, ovarian torsion, endometriosis. <b>GU:</b> <b>testicular torsion</b>, epididymitis.</p>",
            q: [
              Q("A young woman has unilateral lower quadrant pain radiating to the groin. Which gynecologic emergency must be excluded?", "Ectopic pregnancy", ["Menstrual cramps", "Vaginitis", "Breast abscess"], "Ectopic pregnancy can mimic renal colic."),
              Q("A teen boy has sudden groin pain. Which genitourinary emergency is on the stone differential?", "Testicular torsion", ["Varicocele", "Hydrocele", "Phimosis"], "Torsion can refer pain like a stone.")
            ]
          }),
          S(40, "Risk factors for poor outcome", {
            why: "<p><b>Renal function at risk:</b> diabetes, hypertension, renal insufficiency, <b>single kidney</b>, horseshoe kidney, <b>transplanted kidney</b>, <b>bilateral obstruction</b>. <b>Difficult prior stones:</b> extractions, stents, ureterostomy tubes, lithotripsy. <b>Infection:</b> fever, hypotension, systemic illness, UTI.</p>",
            q: [
              Q("Which stone patient has the highest risk of a poor outcome?", "A transplant recipient with an obstructing stone", ["A healthy 25-year-old with a 3 mm stone", "A man with a second small stone", "A woman with a nonobstructing stone"], "A transplanted kidney is a single functioning kidney."),
              Q("Which history means difficulty with prior stones?", "Previous stents or lithotripsy", ["Previous appendectomy", "Childhood asthma", "Prior UTI cured with antibiotics"], "Past procedures suggest a hard stone course.")
            ]
          })
        ],
        review: [
          Q("A febrile, tachycardic patient with an obstructing stone has a leukocytosis. What does this suggest?", "Infected obstructing stone with sepsis", ["Uncomplicated renal colic", "Uric acid stone", "Normal stress response only"], "Infection behind a blockage is an emergency."),
          Q("A 68-year-old man has first-time left flank pain and a blood pressure of 82/50. What is your first concern?", "Ruptured AAA", ["Kidney stone", "Pyelonephritis", "Muscle spasm"], "Stones do not cause hypotension."),
          Q("A stone patient with diabetes and a horseshoe kidney is at risk of what?", "A poor outcome because renal function is at risk", ["Faster stone passage", "No complications", "Cystine stones"], "Both are listed renal-function risks."),
          Q("A woman of childbearing age has flank pain and hematuria. What test should come early?", "Urine pregnancy test", ["Serum lipase", "Troponin", "TSH"], "Ectopic pregnancy and imaging choice depend on it.")
        ]
      },
      {
        id: "lo5", label: "Outline 3", title: "Diagnostic workup",
        objective: "Describe the diagnostic workup of a suspected stone: labs and the choice of imaging.",
        slides: [
          S(41, "Section: Diagnostic workup", {
            why: "<p>Labs look for infection, kidney dysfunction and pregnancy; imaging confirms the stone.</p>"
          }),
          S(42, "Diagnosis", {
            pic: "<ul><li>Picture of a pregnancy test.</li></ul>",
            why: "<p>Suspect a stone with <b>hematuria</b>; <b>imaging confirms</b>. Labs evaluate for <b>infection</b>, <b>kidney dysfunction</b> and <b>pregnancy</b>: test all females of childbearing potential, and a positive test should raise concern for <b>ectopic</b>.</p>",
            q: [
              Q("What three things should the lab workup for a stone evaluate?", "Infection, kidney dysfunction and pregnancy", ["Lipids, thyroid and glucose", "Liver, pancreas and heart", "Calcium, vitamin D and iron"], "These change management."),
              Q("A woman with suspected renal colic has a positive pregnancy test. What must you consider?", "Ectopic pregnancy", ["Struvite stone", "Normal pregnancy, no other concern", "Uric acid stone"], "Ectopic pregnancy mimics renal colic.")
            ]
          }),
          S(43, "Urinalysis and blood work", {
            why: "<p><b>UA</b> rules out infection: send <b>culture and sensitivities</b>. Hematuria supports the diagnosis but its absence <b>does not exclude</b> a stone. Also <b>CBC, BMP, urine hCG</b>.</p>",
            q: [
              Q("A patient with classic colic has no blood on UA. What does this mean?", "A stone is still possible", ["A stone is ruled out", "It must be an AAA", "It must be a UTI"], "Some stone patients have no hematuria."),
              Q("Which blood test checks kidney function in a stone patient?", "BMP", ["CBC", "Lipid panel", "Liver panel"], "The BMP gives creatinine and electrolytes.")
            ]
          }),
          S(44, "Diagnostic imaging", {
            why: "<p>Imaging confirms a ureteral stone, its <b>location, size and density</b>, finds complications like <b>hydronephrosis</b>, helps if the stone fails to pass, and is recommended for <b>suspected first-time stones</b>.</p>",
            q: [
              Q("Which patients are recommended to have imaging for a suspected stone?", "Patients with a suspected first-time stone", ["Only patients with fever", "Only children", "No one, diagnosis is clinical"], "First-time stones need confirmation."),
              Q("Which complication of a stone does imaging look for?", "Hydronephrosis", ["Cystitis", "Glomerulonephritis", "Renal artery stenosis"], "Hydronephrosis shows obstruction.")
            ]
          }),
          S(45, "CT abdomen/pelvis without contrast", {
            why: "<p><b>Gold standard</b>: very sensitive and specific, shows hydronephrosis and stone size/location. Secondary signs of obstruction: <b>ureteral dilation, perinephric fat stranding, dilated collecting system</b>.</p>",
            q: [
              Q("Why is CT for a stone done without contrast?", "Contrast would hide the bright stone, and a stone shows without it", ["Contrast causes stones", "Contrast is never safe", "Contrast only shows bones"], "Stones are dense and visible without contrast."),
              Q("Which CT finding is a secondary sign of ureteral obstruction?", "Perinephric fat stranding", ["Renal cyst", "Adrenal nodule", "Liver steatosis"], "Stranding comes from backed-up urine and inflammation.")
            ]
          }),
          S(46, "CT image", {
            pic: "<ul><li>Coronal and axial noncontrast CT, arrows on a stone.</li><li>Caption: 6 mm stone within the proximal third of left ureter on non contrast CT.</li></ul>",
            why: "<p>The stone is a bright white dot in the ureter on noncontrast CT.</p>",
            q: [
              Q("The CT shows a 6 mm stone in the proximal left ureter. Compared with a 3 mm distal stone, is it likely to pass?", "Less likely to pass", ["More likely to pass", "Certain to pass within a day", "It cannot be judged"], "Larger and more proximal stones pass less readily.")
            ]
          }),
          S(47, "Noncontrast CT: limits", {
            why: "<p>Advantages: <b>fast</b>, <b>no contrast</b>, shows <b>other pathology</b>. Without IV contrast, <b>renal function is not assessed</b> and vascular problems (AAA, renal infarct), appendicitis or abscess are less well seen.</p>",
            q: [
              Q("What is an advantage of noncontrast CT for stones?", "It can find other pathology too", ["It measures GFR", "It has no radiation", "It is the cheapest test"], "CT shows other causes of pain."),
              Q("What can noncontrast CT NOT assess?", "Renal function", ["Stone size", "Stone location", "Hydronephrosis"], "Function needs contrast.")
            ]
          }),
          S(48, "Ultrasound", {
            why: "<p>Renal and bladder ultrasound for patients who are <b>not CT candidates</b>; <b>preferred in pregnancy</b>. Misses small stones and is <b>less accurate than CT</b> for size, number and location, but detects hydronephrosis.</p>",
            q: [
              Q("Which imaging is preferred for a suspected stone in pregnancy?", "Renal and bladder ultrasound", ["Noncontrast CT", "KUB x-ray", "CT with contrast"], "Ultrasound avoids radiation."),
              Q("What is a weakness of ultrasound compared with CT for stones?", "It may miss small stones and is less accurate for size and location", ["It cannot see the kidney", "It needs contrast", "It uses more radiation"], "CT measures stones better.")
            ]
          }),
          S(49, "Ultrasound of kidneys and bladder", {
            pic: "<ul><li>Picture of an ultrasound machine. Note: the accuracy of US depends on the skill and experience of the operator.</li></ul>",
            why: "<p>Shows kidney size; <b>Doppler</b> assesses renal blood flow and urine flow. <b>Obesity</b> and <b>operator skill</b> limit quality.</p>",
            q: [
              Q("What limits the quality of a renal ultrasound?", "Obesity and operator skill", ["Pregnancy", "Low blood pressure", "Recent meal"], "Ultrasound is operator-dependent and limited by body habitus."),
              Q("Which ultrasound mode assesses renal blood flow?", "Doppler", ["M-mode", "Plain grayscale only", "Fluoroscopy"], "Doppler measures flow.")
            ]
          }),
          S(50, "Abdominal x-ray: KUB", {
            pic: "<ul><li>Abdominal x-ray.</li></ul>",
            why: "<p>Most stones are <b>radiopaque</b> (calcium). Struvite and cystine are harder to see; <b>uric acid is radiolucent</b>. KUB is <b>not sensitive or specific enough</b> to diagnose, but once CT finds a visible stone, KUB can <b>follow its progress</b>.</p>",
            q: [
              Q("When is a KUB x-ray useful for a stone?", "To follow a stone already seen on CT that is visible on x-ray", ["To diagnose a first stone", "To rule out a stone", "To see uric acid stones"], "KUB tracks known radiopaque stones."),
              Q("Why can't a KUB rule out a stone?", "It is neither sensitive nor specific enough", ["It uses too much radiation", "It only shows the bladder", "It needs contrast"], "Small or radiolucent stones are missed.")
            ]
          })
        ],
        review: [
          Q("A 30-year-old man with first-time flank pain to the groin and hematuria. Which imaging?", "Noncontrast CT abdomen/pelvis", ["Ultrasound only", "KUB only", "MRI"], "CT is the gold standard for first-time stones."),
          Q("A 28-year-old pregnant woman has right flank pain and hematuria. Which imaging first?", "Renal ultrasound", ["Noncontrast CT", "KUB", "IV pyelogram"], "Ultrasound is preferred in pregnancy."),
          Q("A known 7 mm radiopaque stone is being watched for passage. How can you follow it?", "KUB x-ray", ["Repeat noncontrast CT daily", "Urinalysis", "Cystoscopy"], "KUB follows visible stones with less radiation."),
          Q("A stone patient's UA shows leukocyte esterase and nitrites. What should be sent?", "Urine culture and sensitivities", ["Serum lipase", "Stool culture", "Blood lead level"], "Infection behind a stone needs targeted antibiotics.")
        ]
      },
      {
        id: "lo6", label: "Outline 4", title: "Treatment: pain, nausea, admission, MET",
        objective: "Describe medical treatment of a stone: pain and nausea control, who is admitted, and medical expulsion therapy.",
        slides: [
          S(51, "Section: Treatment", {
            why: "<p>Next: pain, nausea, admission, medical expulsion therapy, then procedures.</p>"
          }),
          S(52, "Goals of treatment", {
            pic: "<ul><li>Sign: \"This too shall pass. It might pass like a kidney stone, but it will pass.\"</li></ul>",
            why: "<p>Relieve <b>pain</b>, assess <b>kidney function</b>, and judge the likelihood of <b>spontaneous passage</b>.</p>",
            q: [
              Q("What are the three goals of stone management?", "Relieve pain, assess kidney function, judge likelihood of passage", ["Dissolve the stone, cure gout, lower BP", "Give antibiotics, image daily, operate", "Restrict calcium, restrict fluids, rest"], "These are the goals listed.")
            ]
          }),
          S(53, "Pain and nausea", {
            why: "<p>ED care: pain and nausea/vomiting, <b>antibiotics if infected</b>, <b>medical expulsion therapy</b>. Give IV fluids to correct a <b>deficit</b>, but extra hydration does <b>not</b> improve pain or passage compared with minimal fluids.</p>",
            q: [
              Q("Does aggressive IV hydration help a stone pass?", "No, it gives no benefit over minimal hydration", ["Yes, it flushes the stone out", "Yes, it ends the pain", "Only if given at very high rates"], "Fluids only correct a deficit."),
              Q("When should a stone patient get IV fluids?", "To correct a fluid deficit from vomiting or poor intake", ["Always to flush the stone", "Never", "Only after surgery"], "Fluids treat dehydration, not the stone.")
            ]
          }),
          S(54, "NSAIDs are the mainstay", {
            why: "<p><b>NSAIDs first line</b> when kidney function allows. MOA: act directly on the <b>ureter</b> by <b>inhibiting prostaglandin synthesis</b>. Compared with opioids: patients need <b>fewer rescue doses</b> and have <b>less vomiting</b>.</p>",
            q: [
              Q("What is first-line pain control for renal colic when kidney function allows?", "NSAIDs", ["Opioids", "Acetaminophen alone", "Muscle relaxants"], "NSAIDs relieve colic best and cause less vomiting."),
              Q("How do NSAIDs relieve renal colic?", "They inhibit prostaglandin synthesis acting on the ureter", ["They dissolve the stone", "They block dopamine in the brain", "They relax the bladder neck"], "Prostaglandins drive ureteral pain and pressure."),
              Q("Why are NSAIDs preferred over opioids for renal colic?", "Fewer rescue medicines needed and less vomiting", ["They work only orally", "They are stronger sedatives", "They prevent infection"], "NSAIDs outperform opioids on these outcomes.")
            ]
          }),
          S(55, "Ketorolac (Toradol)", {
            pic: "<ul><li>Vial labeled Ketorolac and a syringe.</li></ul>",
            why: "<p><b>Ketorolac (Toradol)</b>, IV works faster than IM or PO. Lower dose in older patients; <b>avoid in age over 65 or pregnancy</b>, and in diabetes, <b>CKD</b> or GI bleed.</p>",
            q: [
              Q("Which NSAID is commonly given IV for renal colic?", "Ketorolac (Toradol)", ["Celecoxib (Celebrex)", "Aspirin (Bayer)", "Meloxicam (Mobic)"], "Ketorolac is the IV NSAID on the slide."),
              Q("In which stone patient should ketorolac (Toradol) be avoided?", "A pregnant woman", ["A healthy 30-year-old", "A 45-year-old with normal kidneys", "A young athlete"], "NSAIDs are avoided in pregnancy and over 65."),
              Q("Which route of ketorolac (Toradol) gives the fastest relief?", "IV", ["IM", "Oral", "Rectal"], "IV acts faster than IM or PO.")
            ]
          }),
          S(56, "Narcotics", {
            why: "<p>Options: morphine, <b>hydromorphone (Dilaudid)</b>, <b>oxycodone (Percocet)</b>, <b>hydrocodone (Vicodin)</b>. Reserve opioids for: <b>contraindication to NSAIDs</b>, <b>severe kidney impairment (GFR under 30)</b>, or <b>inadequate relief</b> with NSAIDs.</p>",
            q: [
              Q("When are opioids used for renal colic?", "NSAIDs are contraindicated, GFR is under 30, or NSAIDs fail", ["Always first line", "Only in children", "Never"], "Opioids are the backup to NSAIDs."),
              Q("What is the brand name of hydromorphone?", "Dilaudid", ["Percocet", "Vicodin", "Toradol"], "Hydromorphone is Dilaudid."),
              Q("A stone patient has CKD with a GFR of 20. Which pain medicine?", "An opioid such as hydromorphone (Dilaudid)", ["Ketorolac (Toradol)", "Ibuprofen (Motrin)", "Naproxen (Aleve)"], "NSAIDs harm the kidney when GFR is low.")
            ]
          }),
          S(57, "Nausea control", {
            pic: "<ul><li>Heart monitor picture: both have QT prolongation risk.</li></ul>",
            why: "<p><b>Ondansetron (Zofran)</b> is commonly used. <b>Metoclopramide (Reglan)</b> is the only antiemetic specifically studied for renal colic; it <b>blocks dopamine receptors</b> in the CNS, is <b>less sedating</b>, and gives pain relief equal to narcotics. <b>Both prolong the QT.</b></p>",
            q: [
              Q("Which antiemetic was specifically studied in renal colic and also relieves pain?", "Metoclopramide (Reglan)", ["Ondansetron (Zofran)", "Promethazine (Phenergan)", "Meclizine (Antivert)"], "Metoclopramide gave pain relief equal to narcotics."),
              Q("How does metoclopramide (Reglan) work?", "It blocks dopamine receptors in the CNS", ["It blocks serotonin 5-HT3 receptors", "It blocks histamine H1 receptors", "It is an opioid agonist"], "It is a dopamine antagonist."),
              Q("Which side effect do ondansetron (Zofran) and metoclopramide (Reglan) share?", "QT prolongation", ["Hyperkalemia", "Hypoglycemia", "Bradycardia only"], "Both carry QT risk.")
            ]
          }),
          S(58, "Who is admitted?", {
            why: "<p>Admit patients with <b>fever or other signs of infection</b> or <b>renal insufficiency</b>. Give IV antibiotics: <b>cefepime</b>, <b>piperacillin-tazobactam (Zosyn)</b> or <b>ciprofloxacin</b>.</p>",
            q: [
              Q("Which stone patient should be admitted?", "One with fever and signs of infection", ["One with pain controlled by NSAIDs", "One with a 3 mm stone and normal labs", "One with a nonobstructing stone"], "Infection with a stone needs admission."),
              Q("Which antibiotic is a choice for an infected stone patient who is admitted?", "Piperacillin-tazobactam (Zosyn)", ["Nitrofurantoin (Macrobid)", "Amoxicillin (Amoxil) by mouth", "Metronidazole (Flagyl)"], "IV broad-spectrum coverage is used.")
            ]
          }),
          S(59, "Medical expulsion therapy (MET)", {
            pic: "<ul><li>Note: alpha blockers: faster expulsion, less pain, fewer hospitalizations.</li></ul>",
            why: "<p><b>Alpha-blockers relax ureteral muscle</b> so stones pass faster with less pain. Strong recommendation for stones <b>10 mm or smaller in the distal ureter</b>; most effective for stones over 5 mm; conditional for mid or proximal ureter.</p>",
            q: [
              Q("How do alpha-blockers help a stone pass?", "They relax smooth muscle in the ureter", ["They dissolve the stone", "They raise urine output", "They kill bacteria"], "Relaxing the ureter speeds passage."),
              Q("Which stone has the strongest recommendation for medical expulsion therapy?", "A stone 10 mm or smaller in the distal ureter", ["A 20 mm renal stone", "A staghorn stone", "A nonobstructing kidney stone"], "MET works best for distal stones up to 10 mm."),
              Q("Which benefit of alpha-blockers is shown for stones?", "Faster expulsion with less pain and fewer hospitalizations", ["Dissolution of uric acid stones", "Prevention of recurrence", "Lower urine calcium"], "These are the listed benefits.")
            ]
          }),
          S(60, "Tamsulosin (Flomax)", {
            pic: "<ul><li>Label: Tamsulosin (Flomax).</li></ul>",
            why: "<p><b>Tamsulosin (Flomax)</b> daily for <b>up to 4 weeks</b> is the most used alpha-blocker. Possible <b>orthostatic hypotension</b>, but trials show no significant adverse effects over placebo.</p>",
            q: [
              Q("Which alpha-blocker is most commonly used for medical expulsion therapy?", "Tamsulosin (Flomax)", ["Prazosin (Minipress)", "Finasteride (Proscar)", "Oxybutynin (Ditropan)"], "Tamsulosin is the usual MET drug."),
              Q("How long is tamsulosin (Flomax) given to help a stone pass?", "Up to 4 weeks", ["One dose", "Up to 6 months", "For life"], "Most stones pass within 4 weeks."),
              Q("Which side effect should you warn about with tamsulosin (Flomax)?", "Orthostatic hypotension", ["Hyperkalemia", "Nephrotoxicity", "Hepatitis"], "Alpha-blockers can drop blood pressure on standing.")
            ]
          })
        ],
        review: [
          Q("A 35-year-old with a 6 mm distal ureteral stone, normal creatinine and no fever. What is the plan?", "NSAID, tamsulosin (Flomax) and outpatient follow-up", ["Admit for IV antibiotics", "Emergent surgery", "Opioids only and no follow-up"], "Uncomplicated distal stones get pain control and MET."),
          Q("A 72-year-old with renal colic needs pain control. Why choose an opioid over ketorolac (Toradol)?", "NSAIDs are avoided over 65", ["Opioids cause less vomiting", "Ketorolac only works IM", "Opioids help the stone pass"], "Age over 65 is a ketorolac avoid."),
          Q("A stone patient is vomiting and in pain. Which antiemetic also helps the pain?", "Metoclopramide (Reglan)", ["Ondansetron (Zofran)", "Scopolamine (Transderm Scop)", "Diphenhydramine (Benadryl)"], "Metoclopramide gave pain relief equal to narcotics."),
          Q("A stone patient has a temperature of 39 °C and an obstructing stone. What is needed?", "Admission and IV antibiotics", ["Discharge with tamsulosin (Flomax)", "Oral NSAIDs and a strainer", "Repeat CT in a month"], "Fever with obstruction is admitted.")
        ]
      },
      {
        id: "lo7", label: "Outline 4", title: "Surgical treatment",
        objective: "Describe the surgical options for stones and when each is used, including emergent surgery.",
        slides: [
          S(61, "When medical management fails", {
            pic: "<ul><li>Cartoon of a surgeon and a nervous patient.</li></ul>",
            why: "<p>A minority of stones need surgery: for <b>pain, infection</b> or failure to pass. <b>Asymptomatic stones under 5 mm</b> generally do not need surgery.</p>",
            q: [
              Q("Which stone generally does NOT need surgery?", "An asymptomatic stone under 5 mm", ["An infected obstructing stone", "A staghorn calculus", "Bilateral obstruction with AKI"], "Small painless stones are watched."),
              Q("Surgery for a stone is indicated for which reasons?", "Pain, infection or failure to pass", ["Any stone found on CT", "Only for cosmetic reasons", "Only for uric acid stones"], "These are the listed indications.")
            ]
          }),
          S(62, "Surgical options", {
            why: "<p>Options: <b>shock wave lithotripsy</b> and <b>ureteroscopy</b> (most common), <b>percutaneous nephrolithotomy</b>, <b>open surgery</b> (rare). <b>Emergent surgery:</b> an <b>obstructing stone with confirmed UTI</b>, or <b>bilateral obstruction with AKI</b>.</p>",
            q: [
              Q("Which two stone procedures are performed most often?", "Shock wave lithotripsy and ureteroscopy", ["Open surgery and PCNL", "Nephrectomy and cystoscopy", "PCNL and nephrectomy"], "SWL and URS are most common."),
              Q("Which situation needs emergent stone surgery?", "An obstructing stone with a confirmed UTI", ["A 3 mm stone with mild pain", "A nonobstructing stone", "A stone that passed yesterday"], "Infected obstruction is an emergency."),
              Q("Bilateral ureteral obstruction with AKI needs what?", "Emergent surgical intervention", ["Tamsulosin (Flomax) and observation", "Diet change", "Outpatient follow-up in a month"], "Both kidneys are blocked, so function is threatened.")
            ]
          }),
          S(63, "Shock wave lithotripsy (SWL)", {
            why: "<p>High-energy shock waves from <b>outside the body</b> break the stone; the patient passes the fragments. <b>Least invasive.</b> <b>Contraindicated in pregnancy or coagulopathy.</b> Less effective with <b>obesity</b>.</p>",
            q: [
              Q("Which stone procedure is the least invasive?", "Shock wave lithotripsy", ["Ureteroscopy", "Percutaneous nephrolithotomy", "Open surgery"], "SWL works from outside the body."),
              Q("Shock wave lithotripsy is contraindicated in which patient?", "A pregnant woman", ["A healthy 40-year-old", "A man with a 7 mm renal stone", "A patient with gout"], "SWL is contraindicated in pregnancy and coagulopathy."),
              Q("Why is shock wave lithotripsy less effective in obesity?", "Body habitus weakens the shock waves reaching the stone", ["Obese patients make struvite stones", "Obesity dissolves fragments", "It works better in obesity"], "Tissue depth reduces effectiveness.")
            ]
          }),
          S(64, "Shock wave lithotripsy: picture", {
            pic: "<ul><li>\"Simple\" stones too large to pass through → ultrasound shock waves crush stones → smaller pieces pass out of body in urine.</li></ul>",
            why: "<p>Big stone → crushed by shock waves → small pieces pass in urine.</p>",
            q: [
              Q("After shock wave lithotripsy, how do the pieces leave the body?", "They pass in the urine", ["They are removed with a basket", "They dissolve in the blood", "They are removed through a flank tube"], "SWL relies on passing fragments.")
            ]
          }),
          S(65, "Retrograde ureteroscopy (URS)", {
            pic: "<ul><li>Picture of a stone basket.</li></ul>",
            why: "<p>A scope goes up the <b>urethra, bladder and ureter</b>; a <b>laser</b> breaks the stone and a <b>stone basket</b> retrieves it. Most stones are removed painlessly; most patients become stone free.</p>",
            q: [
              Q("How is the stone reached in ureteroscopy?", "A scope passed through the urethra, bladder and ureter", ["A flank incision", "Shock waves from outside", "Open abdominal surgery"], "URS is retrograde through the urinary tract."),
              Q("What tools does ureteroscopy use to break and remove a stone?", "A laser and a stone basket", ["Shock waves only", "A nephrostomy tube", "Ultrasound gel"], "The laser fragments and the basket retrieves.")
            ]
          }),
          S(66, "Ureteral stents", {
            pic: "<ul><li>Drawing of a stent from kidney to bladder. A stent keeps urine draining properly from the kidneys while the ureters recover.</li></ul>",
            why: "<p>A stent may be placed after URS to prevent blockage from <b>swelling</b>. Stents are placed for urinary tract abnormalities, <b>solitary kidney</b>, ureteral injury/perforation, and residual edema.</p>",
            q: [
              Q("Why is a ureteral stent placed after ureteroscopy?", "To keep urine draining while ureteral swelling settles", ["To dissolve the stone", "To prevent pregnancy", "To deliver antibiotics"], "Swelling could block the ureter."),
              Q("Which patient is likely to get a stent after ureteroscopy?", "A patient with a solitary kidney", ["A patient with two normal kidneys and no injury", "A patient whose stone passed", "A patient with cystitis only"], "Losing drainage from a single kidney is dangerous.")
            ]
          }),
          S(67, "Percutaneous nephrolithotomy (PCNL)", {
            pic: "<ul><li>Drawing of a nephroscope entering the kidney through the flank.</li></ul>",
            why: "<p>Small <b>flank incision</b>; a tube is placed into the kidney under ultrasound or x-ray, a nephroscope breaks and removes the stones; a drainage tube/stent may be left. Treatment of choice for <b>large stones over 2 cm</b> and <b>staghorn calculi</b>.</p>",
            q: [
              Q("Which procedure is the treatment of choice for a staghorn calculus?", "Percutaneous nephrolithotomy (PCNL)", ["Shock wave lithotripsy", "Tamsulosin (Flomax)", "Ureteroscopy for all"], "PCNL clears large stones best."),
              Q("How does PCNL reach the stone?", "Through a small flank incision into the kidney", ["Through the urethra", "With external shock waves", "Through the mouth"], "PCNL is percutaneous through the flank."),
              Q("Above what stone size is PCNL preferred?", "2 cm", ["2 mm", "5 mm", "1 cm"], "Stones over 2 cm get PCNL.")
            ]
          }),
          S(68, "Rules of thumb for procedures", {
            pic: "<ul><li>Picture of a staghorn-like stone.</li></ul>",
            why: "<p><b>Obstruction with infection or sepsis → urgent drainage first</b>; remove the stone later. Treat a concurrent UTI first. <b>PCNL is first line for staghorn.</b> <b>Lower pole</b> stones clear poorly (fragments must travel upward). Stones <b>10 mm or less</b> may try 4 weeks of tamsulosin, or SWL/URS if pain or infection.</p>",
            q: [
              Q("A septic patient has an obstructing stone. What comes first?", "Urgent drainage, with stone removal delayed", ["Immediate lithotripsy", "Ureteroscopy with laser right away", "Tamsulosin (Flomax) for 4 weeks"], "Decompress infected urine before treating the stone."),
              Q("Why are lower pole stones harder to clear?", "Fragments must travel upward to reach the renal pelvis", ["They are always uric acid", "They are too small to see", "The lower pole has no ureter"], "Gravity works against lower pole fragments.")
            ]
          }),
          S(69, "AUA guidelines", {
            why: "<p><b>Under 1 cm, any renal location:</b> SWL or URS. <b>1-2 cm, not lower pole:</b> SWL or URS. <b>1-2 cm, lower pole:</b> URS or PCNL (preferred). <b>Over 2 cm:</b> PCNL first line.</p>",
            q: [
              Q("A 1.5 cm stone in the lower pole of the kidney. Which procedure is preferred?", "PCNL", ["SWL", "Tamsulosin (Flomax)", "Open surgery"], "Lower pole 1-2 cm stones favor PCNL."),
              Q("An 8 mm renal stone needs removal. Which options fit?", "SWL or URS", ["PCNL only", "Open surgery", "Nephrectomy"], "Stones under 1 cm get SWL or URS.")
            ]
          }),
          S(70, "Procedure by size", {
            pic: "<ul><li>Stone smaller than 1 cm: Flomax or SWL or URS. 1-2 cm: lower pole URS or PCNL; not lower pole SWL or URS. Bigger than 2 cm: PCNL.</li><li>Takeaway: save PCNL for your biggest stones, or ones that may be harder to pass (in bottom of kidney/lower pole).</li></ul>",
            why: "<p>Save PCNL for the <b>biggest</b> stones and <b>lower pole</b> stones.</p>",
            q: [
              Q("Which stones are PCNL saved for?", "The biggest stones and lower pole stones", ["Every stone under 5 mm", "Uric acid stones only", "Stones in pregnancy"], "PCNL clears large and lower pole stones best.")
            ]
          }),
          S(71, "Open stone surgery", {
            why: "<p>Rare: reserved for <b>complex</b> stones. Indications: <b>failed endoscopic removal</b>, complex <b>staghorn</b> stones, complex kidney or ureteral <b>anatomy</b>, <b>morbid obesity</b>.</p>",
            q: [
              Q("When is open stone surgery used?", "After failed endoscopic removal or with complex anatomy", ["For every staghorn stone first", "For stones under 5 mm", "Before trying tamsulosin (Flomax)"], "Open surgery is a last resort."),
              Q("Which patient factor is an indication for open stone surgery?", "Morbid obesity", ["Pregnancy", "Age under 30", "A first small stone"], "Obesity limits less invasive options.")
            ]
          })
        ],
        review: [
          Q("A 25 mm renal pelvis stone. Which procedure?", "PCNL", ["SWL", "Tamsulosin (Flomax)", "Observation"], "Stones over 2 cm get PCNL."),
          Q("A pregnant woman has a stone that needs removal. Which procedure is contraindicated?", "Shock wave lithotripsy", ["Ureteroscopy", "Ureteral stent", "Observation"], "SWL is contraindicated in pregnancy."),
          Q("A febrile patient with an obstructing stone and a positive urine culture. What is the order of care?", "Drain the kidney and treat infection, then remove the stone later", ["Remove the stone with SWL now", "Discharge with tamsulosin (Flomax)", "Wait 4 weeks for passage"], "Infected obstruction needs drainage first."),
          Q("A patient on warfarin with a coagulopathy needs a stone procedure. Which one should be avoided?", "Shock wave lithotripsy", ["Ureteroscopy", "Ureteral stent", "Medical expulsion therapy"], "SWL is contraindicated in coagulopathy.")
        ]
      },
      {
        id: "lo8", label: "Outline 5", title: "Recurrent stones and prevention",
        objective: "Describe the evaluation of recurrent stones and prevention by diet and by medication for each stone type.",
        slides: [
          S(72, "Section: Prevention", {
            why: "<p>Diet, fluids, metabolic workup and medicines by stone type.</p>"
          }),
          S(73, "Prevention: dietary risk factors", {
            why: "<p>Risk factors: <b>high nondairy animal protein</b>, <b>high sucrose and fructose (soda)</b>, <b>high sodium</b>, <b>low fluid</b>. For uric acid stones: <b>limit high-purine foods</b> (beer, shellfish, red meat).</p>",
            q: [
              Q("Which dietary factor raises stone risk?", "High sodium intake", ["High fluid intake", "Normal calcium intake", "Low animal protein"], "Sodium increases urine calcium."),
              Q("A patient with uric acid stones should limit which foods?", "Beer, shellfish and red meat", ["Milk and cheese", "Water and lemon juice", "Rice and potatoes"], "These are high-purine foods.")
            ]
          }),
          S(74, "ACP recommends to limit", {
            pic: "<ul><li>Pictures: meat (sodium, purine, makes urine acidic), chocolate (oxalate), beets (oxalate), salt (sodium), cola (fructose), nuts (oxalate), spinach (oxalate).</li></ul>",
            why: "<p>Limit <b>animal protein</b> (purines, acidifies urine), <b>oxalate foods</b> (chocolate, beets, nuts, spinach), <b>salt</b> and <b>fructose</b> (cola).</p>",
            q: [
              Q("Why does a high animal protein diet promote stones?", "It adds purines and makes the urine acidic", ["It adds oxalate only", "It makes the urine alkaline", "It dilutes the urine"], "Purines and acid urine favor uric acid stones."),
              Q("Which drink is limited because of fructose?", "Cola", ["Water", "Milk", "Lemonade without sugar"], "Soda is high in fructose.")
            ]
          }),
          S(75, "Drink enough water", {
            pic: "<ul><li>Water pouring into a glass: Drink enough water to achieve 2 liters of urine daily.</li></ul>",
            why: "<p>Goal: enough fluid to make <b>2 liters of urine a day</b>. Diet: <b>low sodium, normal calcium, less nondairy animal protein</b>.</p>",
            q: [
              Q("What urine output goal prevents stones?", "About 2 liters of urine a day", ["About 500 mL of urine a day", "About 10 liters of urine a day", "No urine goal is used"], "Dilute urine prevents supersaturation."),
              Q("Which dietary advice is correct for a calcium stone former?", "Low sodium, normal calcium, less nondairy animal protein", ["Low calcium, high sodium", "No dairy and less water", "High protein and low fluid"], "This is the slide's diet.")
            ]
          }),
          S(76, "Recurrent kidney stones", {
            pic: "<ul><li>Picture of an orange 24-hour urine jug.</li></ul>",
            why: "<p>Recurrent stones warrant a <b>metabolic evaluation</b> because renal deterioration is more likely. Initial: <b>stone composition analysis</b>, <b>24-hour urine</b>, calcium, phosphorus, BUN/Cr, albumin (abnormal calcium → <b>intact PTH and vitamin D</b>); uric acid stones → <b>serum uric acid</b>.</p>",
            q: [
              Q("Which patients need a metabolic stone evaluation?", "Patients with recurrent stones", ["Everyone with one small stone", "Only children", "No one"], "Recurrence raises the risk of kidney damage."),
              Q("Which tests are part of the initial recurrent stone evaluation?", "Stone analysis and a 24-hour urine collection", ["Cystoscopy and biopsy", "Renal angiogram", "Liver panel only"], "These identify the cause."),
              Q("A recurrent stone former has high serum calcium. What should be checked next?", "Intact PTH and vitamin D", ["TSH and free T4", "Cortisol", "Serum lipase"], "Hypercalcemia suggests hyperparathyroidism.")
            ]
          }),
          S(77, "Medical prevention of stones", {
            why: "<p>Guided by <b>stone type and 24-hour urine</b>. <b>Thiazide diuretics:</b> calcium stones with <b>high urine calcium</b>. <b>Potassium citrate:</b> calcium stones with <b>low urine citrate</b>; first line for <b>uric acid and cystine</b> stones (raises urine pH). <b>Allopurinol:</b> calcium oxalate stones with <b>high urine uric acid</b>.</p>",
            q: [
              Q("Which drug prevents calcium stones in a patient with high urine calcium?", "A thiazide diuretic", ["Allopurinol (Zyloprim)", "Potassium citrate (Urocit-K)", "Furosemide (Lasix)"], "Thiazides lower urine calcium."),
              Q("What is first-line prevention for uric acid stones?", "Potassium citrate (Urocit-K)", ["Thiazide diuretic", "Calcium restriction", "Tamsulosin (Flomax)"], "Raising urine pH keeps uric acid dissolved."),
              Q("How does potassium citrate (Urocit-K) prevent cystine stones?", "It raises urine pH, making cystine more soluble", ["It lowers urine calcium", "It kills bacteria", "It blocks xanthine oxidase"], "Alkaline urine dissolves cystine better."),
              Q("A calcium oxalate stone former has high urine uric acid. Which drug?", "Allopurinol (Zyloprim)", ["Thiazide diuretic", "Ondansetron (Zofran)", "Tamsulosin (Flomax)"], "Allopurinol lowers uric acid.")
            ]
          })
        ],
        review: [
          Q("A recurrent calcium stone former has a 24-hour urine with low citrate. Which drug?", "Potassium citrate (Urocit-K)", ["Allopurinol (Zyloprim)", "Thiazide diuretic", "Calcium restriction"], "Citrate replaces what is missing and binds calcium."),
          Q("A man with gout and recurrent radiolucent stones. Which diet and drug?", "Limit purines and take potassium citrate (Urocit-K)", ["Limit calcium and take a thiazide", "Limit water and take allopurinol only", "High protein and tamsulosin (Flomax)"], "Uric acid stones need less purine and alkaline urine."),
          Q("Why does a thiazide prevent calcium stones?", "It lowers urine calcium", ["It raises urine pH", "It lowers uric acid", "It increases urine oxalate"], "Thiazides increase calcium reabsorption."),
          Q("A first-time stone former asks how to prevent another. What is the top advice?", "Drink enough to make about 2 liters of urine a day", ["Stop all dairy", "Drink less water", "Eat more salt"], "Dilute urine is the core of prevention.")
        ]
      },
      {
        id: "lo9", label: "Outline 4", title: "Disposition and follow-up",
        objective: "Describe who goes home and who is admitted, discharge instructions, and urology follow-up.",
        slides: [
          S(78, "Disposition", {
            why: "<p>Most patients with stones <b>under 6 mm without renal impairment or infection</b> go home with urology follow-up. <b>Hospitalize</b> for intractable pain, infection, worsening renal function, irregular or proximal stones, or <b>return ED visits</b> for pain.</p>",
            q: [
              Q("Which stone patient can usually go home?", "A 4 mm stone with normal kidney function and no infection", ["A stone with fever", "A stone with rising creatinine", "A stone with pain not controlled"], "Small uncomplicated stones are discharged."),
              Q("Which is an indication to hospitalize a stone patient?", "A third ED visit for uncontrolled pain", ["A first 3 mm stone", "Mild hematuria", "Pain controlled with NSAIDs"], "Return visits for pain are listed.")
            ]
          }),
          S(79, "Discharge: urinary strainer", {
            pic: "<ul><li>Picture of a urine strainer.</li></ul>",
            why: "<p>Give a <b>strainer</b> to catch passed stones for <b>analysis</b>, which helps prevention and management if stones recur. Time to passage varies by size and location.</p>",
            q: [
              Q("Why is a stone patient given a urinary strainer at discharge?", "To catch the stone for analysis to guide prevention", ["To measure urine volume", "To test for infection", "To stop the stone from passing"], "Knowing the stone type guides prevention.")
            ]
          }),
          S(80, "Return to ED instructions", {
            why: "<p>Return for <b>fever, vomiting or intractable pain</b>. Send home with an NSAID and an oral opioid for pain.</p>",
            q: [
              Q("Which symptom should send a discharged stone patient back to the ED?", "Fever", ["Seeing a small stone in the strainer", "Mild ache", "Pink urine once"], "Fever may mean an infected obstruction."),
              Q("What pain medicine is a discharged stone patient usually given?", "An NSAID plus an oral opioid", ["IV ketorolac (Toradol) at home", "No pain medicine", "Antibiotics only"], "This is the slide's at-home pain plan.")
            ]
          }),
          S(81, "Urology follow-up", {
            why: "<p>Follow up with <b>urology within 7 days</b> to work up the cause and plan prevention. <b>Hematuria with no stone on imaging</b> also needs urology follow-up to find the cause.</p>",
            q: [
              Q("How soon should a discharged stone patient see urology?", "Within 7 days", ["Within 6 months", "Only if pain returns", "No follow-up is needed"], "Early follow-up works up the cause."),
              Q("A patient has hematuria but no stone on CT. What next?", "Urology follow-up to find the cause", ["Reassurance only", "Tamsulosin (Flomax)", "Repeat CT in a year"], "Unexplained hematuria needs urology workup.")
            ]
          })
        ],
        review: [
          Q("A 5 mm distal stone, normal creatinine, no fever, pain controlled. What is the disposition?", "Home with a strainer, pain medicines and urology follow-up within 7 days", ["Admit for IV antibiotics", "Emergent ureteroscopy", "Discharge with no follow-up"], "Small uncomplicated stones go home."),
          Q("A patient with a stone has rising creatinine. What is the disposition?", "Admit", ["Discharge with tamsulosin (Flomax)", "Discharge with no follow-up", "Follow up in 3 months"], "Worsening renal function is an admission criterion."),
          Q("A patient with a proximal irregular stone. Why consider admission?", "Irregular and proximal stones are less likely to pass", ["They are always infected", "They always cause AKI", "They are uric acid"], "These are listed indications for hospitalization.")
        ]
      },
      {
        id: "lo10", label: "Outline 6", title: "Kidney stones in pregnancy",
        objective: "Describe the presentation, imaging and treatment of kidney stones in pregnancy.",
        slides: [
          S(82, "Section: Pregnant patients", {
            why: "<p>Same disease, different imaging and drug rules.</p>"
          }),
          S(83, "Stones in pregnancy", {
            why: "<p>Most present in the <b>second or third trimester</b>, with a presentation <b>similar to nonpregnant</b> patients (flank pain, hematuria). <b>Ultrasound</b> is the study of choice to identify hydronephrosis, but most pregnant patients have <b>physiologic hydronephrosis</b>.</p>",
            q: [
              Q("In which part of pregnancy do most stones present?", "Second or third trimester", ["First trimester", "Only postpartum", "Only before conception"], "Most present later in pregnancy."),
              Q("Why is hydronephrosis on ultrasound hard to interpret in pregnancy?", "Most pregnant women have physiologic hydronephrosis", ["Ultrasound cannot see the kidney in pregnancy", "Pregnant women never get hydronephrosis", "Hydronephrosis always means a stone"], "The ureters dilate normally in pregnancy.")
            ]
          }),
          S(84, "Treatment in pregnancy", {
            why: "<p>If ultrasound is not enough, <b>low-dose CT or MRI</b> with <b>urology and OB</b> input (ACOG accepts CT in emergencies). <b>No NSAIDs.</b> <b>Narcotics</b> are most used. <b>Alpha-blockers are acceptable.</b></p>",
            q: [
              Q("Which pain medicine is avoided for renal colic in pregnancy?", "NSAIDs such as ketorolac (Toradol)", ["Opioids", "Acetaminophen (Tylenol)", "None, all are fine"], "NSAIDs are not used in pregnancy."),
              Q("Which pain control is most used for kidney stones in pregnancy?", "Narcotics", ["Ketorolac (Toradol)", "Ibuprofen (Motrin)", "Naproxen (Aleve)"], "Opioids are used because NSAIDs are avoided."),
              Q("Ultrasound is unclear in a pregnant patient with a suspected stone. What next?", "Low-dose CT or MRI with urology and OB input", ["Standard CT with contrast", "Shock wave lithotripsy", "No imaging"], "These are acceptable after ultrasound.")
            ]
          }),
          S(85, "References", {
            why: "<p>AUA student curriculum, Cochrane alpha-blocker review, Harrison's, ACR criteria, Int J Surg review.</p>"
          }),
          S(86, "References (continued)", {
            why: "<p>Tintinalli's, StatPearls renal infarction, AUA medical management guideline, NEJM renal colic review, Am J Kidney Dis core curriculum.</p>"
          })
        ],
        review: [
          Q("A pregnant woman has a distal ureteral stone. Which medicine can help it pass?", "Tamsulosin (Flomax)", ["Ketorolac (Toradol)", "Allopurinol (Zyloprim)", "Hydrochlorothiazide (Microzide)"], "Alpha-blockers are acceptable in pregnancy."),
          Q("A 26-week pregnant woman has flank pain and hematuria. What is the first imaging?", "Renal ultrasound", ["Noncontrast CT", "KUB x-ray", "IV pyelogram"], "Ultrasound is the study of choice in pregnancy."),
          Q("A pregnant woman with a stone needs pain control. Which plan fits?", "Opioid analgesia, no NSAIDs", ["Ketorolac (Toradol) IV", "Ibuprofen (Motrin) around the clock", "No pain control"], "NSAIDs are avoided in pregnancy.")
        ]
      }
    ]
  });
})();
