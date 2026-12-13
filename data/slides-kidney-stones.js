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
              Q("What urine state lets crystals precipitate and form a stone?", "Supersaturation", ["Dilution", "Alkaline pH alone", "Low specific gravity"], "Urine is a solvent (water) carrying dissolved solutes. When solutes pile up past what the water can hold, the urine becomes supersaturated and the extra comes out of solution as crystals. Those crystals stick together and grow into a stone, which is why dilute urine protects against stones."),
              Q("Which two changes push urine toward stone formation?", "More solute or less solvent (dehydration)", ["Less solute or more water", "More water and more urine flow", "Lower calcium intake and more fluids"], "Supersaturation can happen two ways: more solute (high calcium, oxalate or uric acid) or less solvent (dehydration). Both raise the concentration until crystals form. Drinking more water and cutting extra solute both lower it.")
            ]
          }),
          S(5, "Urine contains many compounds", {
            pic: "<ul><li>Blob listing calcium, phosphate, potassium, sodium, oxalate and uric acid.</li><li>Side note: if these get too high, particles clump together and crystallize, and grow into a detectable stone.</li></ul>",
            why: "<p>Calcium, oxalate, phosphate and uric acid are the compounds that end up in stones.</p>",
            q: [
              Q("Which urine compound pairs with calcium in the most common stone?", "Oxalate", ["Sodium", "Potassium", "Chloride"], "Calcium binds oxalate tightly to form calcium oxalate, the most common kidney stone. Sodium, potassium and chloride stay dissolved and do not form stones this way. That is why oxalate and calcium are the main targets of prevention.")
            ]
          }),
          S(6, "Stones = metabolic imbalance + dehydration", {
            why: "<p>Two arms: <b>increase in solute</b> (high urine calcium, oxalate or uric acid) and <b>decrease in solvent</b> (crystals precipitate out of the urine).</p>",
            q: [
              Q("Kidney stones are described as a metabolic imbalance combined with what?", "Dehydration", ["Infection", "Hypertension", "Obstruction"], "The deck frames stones as too much solute (a metabolic imbalance like high urine calcium or uric acid) plus too little water. Together they concentrate the urine past its saturation point. That is why hydration is the first prevention step for every stone type.")
            ]
          }),
          S(7, "Epidemiology", {
            why: "<p>Who gets stones: <b>men more than women</b>, people with <b>obesity and diabetes</b>, and stones <b>recur often</b>, most in middle-aged white men.</p>",
            q: [
              Q("Which conditions are strongly associated with kidney stones?", "Obesity and diabetes", ["Asthma and eczema", "Hypothyroidism and anemia", "Migraine and epilepsy"], "Obesity and diabetes change urine chemistry: insulin resistance lowers urine pH and ammonia, favoring uric acid stones, and obesity raises urine calcium and oxalate (standard teaching for the mechanism). The deck lists both as strong associations. Asthma and migraine are unrelated."),
              Q("Why ask a stone patient about prior stones?", "Stones recur often", ["Stones never recur", "Only children recur", "Recurrence only follows surgery"], "Many people who form one stone form another, because the underlying urine chemistry usually persists. A prior stone makes a new flank pain much more likely to be a stone. That is why past history is the most useful question.")
            ]
          }),
          S(8, "Nephrolithiasis overview", {
            why: "<p>Classic: <b>acute flank pain radiating to the groin</b>, patient <b>restless and writhing</b>, ± nausea/vomiting. Diagnosis: hematuria + <b>noncontrast CT</b> (gold standard); <b>ultrasound first</b> in pregnancy and children.</p>",
            q: [
              Q("A patient with a stone is usually described how on exam?", "Restless, writhing, unable to get comfortable", ["Lying perfectly still", "Calm and pain-free", "Confused and drowsy"], "A ureteral stone causes visceral pain from a distended kidney, and moving does not change it. Patients writhe and shift positions trying to get comfortable. Peritonitis is the opposite, because movement makes it worse, so those patients lie still."),
              Q("Where does classic stone pain radiate?", "From the flank to the groin", ["From the chest to the jaw", "From the back to the shoulder", "From the umbilicus to the right lower quadrant"], "Pain from the ureter follows its course from the flank down toward the groin, because they share nerve supply. As the stone moves down, the pain moves too. Chest-to-jaw or umbilicus-to-RLQ patterns point to heart or appendix.")
            ]
          })
        ],
        review: [
          Q("Hot weather, little water intake and a high-salt diet all raise stone risk by doing what?", "Concentrating the urine", ["Diluting the urine", "Killing urinary bacteria", "Lowering urine calcium"], "Heat and low intake reduce urine water, and a high-salt diet increases urine calcium because the kidney excretes calcium along with sodium. Both concentrate the urine. That pushes it toward supersaturation and stones."),
          Q("Which imaging is the gold standard for a suspected stone in a nonpregnant adult?", "Noncontrast CT abdomen/pelvis", ["CT with IV contrast", "KUB x-ray", "MRI"], "A noncontrast CT finds almost every stone regardless of composition and shows its size, location and any hydronephrosis. Contrast can hide stones by brightening the urine. KUB misses radiolucent stones like uric acid."),
          Q("Which imaging comes first for a suspected stone in a child?", "Renal ultrasound", ["Noncontrast CT", "KUB", "IV pyelogram"], "Children are more sensitive to radiation, so ultrasound comes first. It shows hydronephrosis and many stones without radiation. Pregnancy uses the same logic.")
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
              Q("Which type of kidney stone is the most common?", "Calcium", ["Struvite", "Uric acid", "Cystine"], "Calcium stones (calcium oxalate and calcium phosphate) make up about 80% of kidney stones. Calcium is the most abundant stone-forming solute in urine. Struvite, uric acid and cystine are much less common."),
              Q("Why does identifying the stone type matter?", "It guides prognosis and the best prevention", ["It decides whether to use CT", "It decides the pain medicine", "It is needed before any surgery can be done"], "Each stone type forms for a different reason, so prevention differs. Calcium stones need sodium and protein limits, uric acid stones need urine alkalinization, and struvite stones need infection control. Knowing the type tells you what to do.")
            ]
          }),
          S(10, "Calcium stones", {
            why: "<p>Calcium <b>oxalate</b> (most) or calcium <b>phosphate</b>. High urine calcium comes from <b>primary hyperparathyroidism</b>, <b>immobilization</b> (bone turnover), <b>absorptive hypercalciuria</b> (gut absorbs too much → kidney dumps it) and <b>renal hypercalciuria</b> (kidney leaks calcium).</p>",
            q: [
              Q("Which endocrine disorder causes calcium stones?", "Primary hyperparathyroidism", ["Hypothyroidism", "Addison disease", "Diabetes insipidus"], "Primary hyperparathyroidism raises PTH, which pulls calcium from bone and increases gut absorption. Serum calcium rises, and the kidney excretes more calcium into the urine. That supersaturates the urine with calcium and forms stones."),
              Q("Why does prolonged immobilization cause calcium stones?", "Increased bone turnover releases calcium into the urine", ["Low urine output from bed rest alone", "Urinary stasis grows bacteria", "Muscle breakdown releases uric acid"], "Bed rest removes the stress that keeps bone built up, so bone breaks down faster. That releases calcium into the blood, which the kidney excretes. High urine calcium then forms stones."),
              Q("What is absorptive hypercalciuria?", "The gut absorbs extra calcium, which the kidneys then excrete", ["The kidney leaks calcium", "Bone releases calcium", "Calcium is not absorbed at all"], "In absorptive hypercalciuria, the gut absorbs more calcium than normal after meals. The kidney excretes the extra to keep serum calcium normal. That high urine calcium favors stones.")
            ]
          }),
          S(11, "Randall's plaque", {
            pic: "<ul><li>Kidney cross-section with a plaque on a papilla; anchor icon.</li></ul>",
            why: "<p>Injured kidney tissue calcifies into <b>Randall's plaque</b>, an <b>anchoring surface</b> on which calcium oxalate stones grow; it is the starting point for most calcium oxalate stones.</p>",
            q: [
              Q("What is Randall's plaque?", "A calcification on injured kidney tissue that anchors calcium oxalate stones", ["A struvite cast of the renal pelvis", "A uric acid crystal in the bladder", "A clot in the ureter"], "When a small area of kidney tissue is injured, calcium phosphate deposits there as Randall's plaque. It acts as an anchor where calcium oxalate crystals attach and grow. That is how many calcium oxalate stones start.")
            ]
          }),
          S(12, "Two mechanisms of calcium stones", {
            pic: "<ul><li>Flowchart: hypercalcemia from metabolic disorders → hypercalciuria → stones (direct mechanism). Low dietary calcium → more oxalate in urine → stones (indirect mechanism: removes the gut's oxalate \"sponge\"). Same endpoint: urinary supersaturation with calcium oxalate.</li></ul>",
            why: "<p><b>Direct:</b> too much calcium floods the urine. <b>Indirect:</b> too little dietary calcium leaves oxalate free in the gut to be absorbed → high urine oxalate. Both end in calcium oxalate supersaturation.</p>",
            q: [
              Q("How can a low-calcium diet cause calcium oxalate stones?", "Less gut calcium leaves more oxalate free to be absorbed into the urine", ["It raises PTH and urine calcium directly", "It alkalinizes the urine", "It lowers urine volume"], "Normally, calcium in food binds oxalate in the gut so it leaves in the stool. A low-calcium diet leaves more oxalate free to be absorbed. That oxalate is excreted in the urine and forms calcium oxalate stones.")
            ]
          }),
          S(13, "Should patients limit calcium?", {
            pic: "<ul><li>Picture of a milk jug.</li></ul>",
            why: "<p><b>No.</b> A low-calcium diet <b>paradoxically increases</b> stone formation. A <b>normal-calcium, low-sodium, low-animal-protein</b> diet beat a low-calcium diet in recurrent calcium oxalate stone formers.</p>",
            q: [
              Q("A man with calcium oxalate stones asks if he should cut out dairy. What do you tell him?", "No, keep normal calcium intake and cut sodium and animal protein", ["Yes, avoid all calcium", "Yes, take no calcium for a year", "Only drink milk with meals high in oxalate"], "Cutting calcium leaves more oxalate free in the gut, which raises urine oxalate and stone risk. Normal calcium intake binds oxalate. Cutting sodium and animal protein lowers urine calcium."),
              Q("Which diet prevented recurrent calcium stones better than a low-calcium diet?", "Normal calcium, low sodium, low animal protein", ["Low calcium, high protein", "High sodium, low calcium", "Low fluid, low calcium"], "The study showed that normal calcium with low sodium and low animal protein prevented recurrent stones better than a low-calcium diet. Calcium binds oxalate, and less sodium and protein lower urine calcium. That is why it works.")
            ]
          }),
          S(14, "Dietary calcium binds oxalate", {
            pic: "<ul><li>Dietary oxalate (spinach, beets, nuts, chocolate) + dietary calcium (sponge) = insoluble calcium oxalate crystals, excreted in stool and will not cause kidney stones. Takeaway: there is no need to do a low Ca diet to prevent stones.</li></ul>",
            why: "<p>Calcium eaten with oxalate binds it in the gut, so the oxalate leaves in <b>stool</b> and never reaches the kidney.</p>",
            q: [
              Q("Calcium oxalate formed in the gut from dietary calcium leaves the body how?", "In the stool", ["In the urine", "Through sweat", "It is stored in bone"], "When calcium and oxalate bind in the gut, they form an insoluble crystal that cannot be absorbed. It leaves the body in the stool. That oxalate never reaches the urine."),
              Q("Which foods are high in oxalate?", "Spinach, beets, nuts and chocolate", ["Milk, cheese and yogurt", "Rice, bread and pasta", "Apples, bananas and pears"], "Spinach, beets, nuts and chocolate are high in oxalate. Eating them raises urine oxalate if not paired with calcium. Dairy, grains and most fruits are low in oxalate.")
            ]
          }),
          S(15, "Struvite stones (infection stones)", {
            why: "<p><b>Magnesium-ammonium-phosphate</b>. Most often in <b>women with recurrent UTIs</b>. Caused by <b>urea-splitting bacteria</b>: <b>Proteus</b>, Providencia, Klebsiella, Staphylococcus. They make ammonia and <b>raise urine pH</b>, so phosphate becomes insoluble.</p>",
            q: [
              Q("What are struvite stones made of?", "Magnesium ammonium phosphate", ["Calcium oxalate", "Uric acid", "Cystine"], "Struvite stones are made of magnesium, ammonium and phosphate. They form when urea-splitting bacteria make the urine alkaline and full of ammonium. Calcium oxalate is the common calcium stone."),
              Q("Which organism is the classic cause of struvite stones?", "Proteus", ["Escherichia coli", "Enterococcus", "Chlamydia"], "Proteus produces urease, which splits urea into ammonia. That raises urine pH and makes phosphate less soluble, forming struvite. Escherichia coli usually does not split urea."),
              Q("How do urea-splitting bacteria cause struvite stones?", "They make ammonia and raise urine pH, which makes phosphate less soluble", ["They lower urine pH", "They raise urine calcium", "They block the ureter directly"], "Urea-splitting bacteria break urea into ammonia, which raises urine pH. In alkaline urine, phosphate becomes less soluble and binds magnesium and ammonium. That forms struvite.")
            ]
          }),
          S(16, "Struvite stones: when to suspect", {
            why: "<p>Often <b>no typical colic</b>. Suspect with UTI, mild flank pain, hematuria, <b>alkaline urine pH (>7)</b> and magnesium ammonium phosphate crystals in the sediment.</p>",
            q: [
              Q("A woman with recurrent UTIs has mild flank pain, hematuria and urine pH 8. Which stone?", "Struvite", ["Uric acid", "Cystine", "Calcium oxalate from dehydration"], "Recurrent UTIs, mild flank pain, hematuria and alkaline urine (pH 8) are classic for struvite. Urea-splitting bacteria raise pH. Uric acid stones form in acidic urine."),
              Q("Which urine pH suggests a struvite stone?", "Alkaline (above 7)", ["Acidic (below 5.5)", "Exactly 6", "pH is not useful"], "Urea-splitting bacteria produce ammonia, which raises urine pH above 7. Struvite forms only in alkaline urine. Acidic urine favors uric acid stones.")
            ]
          }),
          S(17, "Struvite and staghorn calculi", {
            pic: "<ul><li>Picture of a branching coral shape.</li></ul>",
            why: "<p>Struvite is the <b>most common cause of staghorn calculi</b> (a large cast of the renal pelvis). Antibiotics penetrate poorly, so <b>urosepsis</b> risk persists while stone remains; untreated, renal function deteriorates. Most need <b>definitive surgery</b>.</p>",
            q: [
              Q("What is the most common cause of a staghorn calculus?", "Struvite stone", ["Cystine stone", "Uric acid stone", "Calcium phosphate from hyperparathyroidism"], "Struvite stones grow quickly in infected, alkaline urine and can fill the renal pelvis. That forms a branching staghorn stone. Cystine and uric acid stones less often do this."),
              Q("Why can't antibiotics alone cure a struvite staghorn stone?", "Antibiotics penetrate the stone poorly, so infection persists", ["Struvite is not caused by bacteria", "Antibiotics dissolve the stone too fast", "Staghorns are sterile"], "Bacteria live inside the stone, where antibiotics cannot reach well. As long as the stone stays, infection persists. That is why it must be removed.")
            ]
          }),
          S(18, "Struvite crystals", {
            pic: "<ul><li>Microscope picture of rectangular \"coffin lid\" crystals.</li></ul>",
            why: "<p>Urine sediment shows <b>\"coffin lid\"</b> crystals, which form only in <b>alkaline</b> urine.</p>",
            q: [
              Q("\"Coffin lid\" crystals on urine microscopy indicate which stone?", "Struvite", ["Cystine", "Uric acid", "Calcium oxalate"], "Struvite crystals look like rectangular coffin lids under the microscope. They form only in alkaline urine. Cystine crystals are hexagonal.")
            ]
          }),
          S(19, "Uric acid stones", {
            pic: "<ul><li>Photo of a uric acid stone labeled radiolucent stones. Box: What foods can cause gout?</li></ul>",
            why: "<p>Seen in <b>gout</b>. Urine is usually <b>acidic</b>. No calcium, so they are <b>radiolucent</b> (invisible on x-ray). Purine-rich foods (beer, shellfish, red meat) feed them.</p>",
            q: [
              Q("Which stone is radiolucent on plain x-ray?", "Uric acid", ["Calcium oxalate", "Calcium phosphate", "Struvite"], "Uric acid stones contain no calcium, so x-rays pass through them. They are radiolucent and do not show on plain films. Calcium stones are radiopaque."),
              Q("A man with gout has a stone not seen on KUB. Which type is it most likely?", "Uric acid", ["Calcium oxalate", "Struvite", "Calcium phosphate"], "Gout raises uric acid levels, and uric acid stones are radiolucent. A stone not seen on KUB in a gout patient is most likely uric acid. Calcium and struvite stones show on x-ray."),
              Q("What urine pH favors uric acid stones?", "Acidic", ["Alkaline", "Neutral only", "pH does not matter"], "Uric acid is less soluble in acidic urine, so it precipitates. That is why acidic urine favors uric acid stones. Alkalinizing the urine helps dissolve them.")
            ]
          }),
          S(20, "Cystine stones", {
            pic: "<ul><li>Photo of a cystine stone.</li></ul>",
            why: "<p>Rare in adults, relatively more common in <b>children</b>. Cause: <b>cystinuria</b>, an <b>autosomal recessive</b> defect in proximal tubule reabsorption of cystine, which is poorly soluble. <b>Hexagonal crystals</b> on microscopy.</p>",
            q: [
              Q("Hexagonal crystals on urine microscopy indicate which stone?", "Cystine", ["Struvite", "Uric acid", "Calcium oxalate"], "Cystine crystals have a distinctive hexagonal shape under the microscope. That is the clue to cystinuria. Struvite crystals look like coffin lids."),
              Q("What is the inheritance of cystinuria?", "Autosomal recessive", ["Autosomal dominant", "X-linked", "Mitochondrial"], "Cystinuria is inherited in an autosomal recessive pattern. Both parents must pass on the defective gene. That is why it often appears in children."),
              Q("Where is the defect in cystinuria?", "Proximal tubule reabsorption of cystine", ["Collecting duct water reabsorption", "Loop of Henle sodium transport", "Gut oxalate absorption"], "In cystinuria, the proximal tubule fails to reabsorb cystine. Cystine reaches the urine and, being poorly soluble, forms stones. Other segments are not involved.")
            ]
          })
        ],
        review: [
          Q("A 12-year-old with a family history of stones has hexagonal urine crystals. What is the defect?", "Inherited failure to reabsorb cystine", ["Urea-splitting infection", "Gout", "Primary hyperparathyroidism"], "Hexagonal crystals in a child with a family history of stones point to cystinuria. The defect is inherited failure to reabsorb cystine in the proximal tubule. Gout and hyperparathyroidism do not fit."),
          Q("A bedbound patient after a spinal cord injury develops a stone. Which type is most likely?", "Calcium stone from bone turnover", ["Cystine stone", "Uric acid stone from gout", "Struvite stone from Proteus only"], "Immobilization speeds bone breakdown, releasing calcium into the urine. That high urine calcium forms calcium stones. Cystine and uric acid stones are not caused by immobility."),
          Q("A large branching stone fills the renal pelvis of a woman with recurrent Proteus UTIs. What will she need?", "Definitive surgical removal", ["Antibiotics alone", "Tamsulosin alone", "A low-calcium diet"], "A staghorn stone with recurrent Proteus UTIs is an infected struvite stone. Antibiotics cannot reach bacteria inside the stone. Definitive surgical removal is needed."),
          Q("Which pairing of stone and urine pH is correct?", "Struvite with alkaline urine", ["Uric acid with alkaline urine", "Struvite with acidic urine", "Cystine with alkaline urine as the cause"], "Struvite forms when urea-splitting bacteria make urine alkaline. That is the correct pairing. Uric acid forms in acidic urine.")
        ]
      },
      {
        id: "lo3", label: "Outline 1", title: "Pain, kidney function and passage",
        objective: "Explain why stones cause pain, how obstruction affects kidney function, and what determines spontaneous passage.",
        slides: [
          S(21, "Pathophysiology of pain", {
            why: "<p>Pain comes from <b>obstruction</b> of the ureter → <b>hydronephrosis</b> → pressure against <b>Gerota's fascia</b> → flank pain. A migrating stone hurts too, but <b>isolated intrarenal stones do not</b>.</p>",
            q: [
              Q("Why does a ureteral stone cause flank pain?", "Obstruction causes hydronephrosis, stretching against Gerota's fascia", ["The stone cuts the kidney", "Infection of the stone", "Spasm of the bladder"], "A stone blocking the ureter backs up urine, causing hydronephrosis. The swollen kidney stretches Gerota's fascia, which causes flank pain. The stone does not cut the kidney."),
              Q("Which stone usually causes no pain?", "An isolated, nonobstructing intrarenal stone", ["A stone at the UVJ", "A migrating ureteral stone", "A stone at the UPJ"], "Pain comes from obstruction or a stone moving down the ureter. A stone sitting in the kidney without blocking flow usually causes no pain. Ureteral stones hurt.")
            ]
          }),
          S(22, "Normal kidney vs hydronephrosis", {
            pic: "<ul><li>Anatomy of the urinary tract (renal artery and vein, adrenal, kidney, ureter, bladder, urethra) and Gerota's fascia around the kidney.</li><li>Normal kidney with normal urine flow next to a kidney with a ureteral stone, blocked flow and a dilated pelvis (hydronephrosis).</li></ul>",
            why: "<p>A blocked ureter backs urine up into a dilated renal pelvis and calyces.</p>",
            q: [
              Q("What is hydronephrosis?", "Dilation of the renal pelvis and calyces from blocked urine flow", ["Infection of the kidney", "A stone in the bladder", "Shrinking of the kidney"], "Hydronephrosis is swelling of the renal pelvis and calyces from urine that cannot drain. A stone or other blockage causes it. It is not an infection.")
            ]
          }),
          S(23, "Kidney function during obstruction", {
            why: "<p>One blocked kidney usually does <b>not raise creatinine</b> because the <b>other kidney compensates</b>. A creatinine rise suggests a <b>solitary kidney</b> or preexisting renal disease. Ureteral stones rarely obstruct completely, so <b>observation for up to 4 weeks</b> is reasonable.</p>",
            q: [
              Q("Why does creatinine usually stay normal with a unilateral stone?", "The other kidney compensates", ["Stones never obstruct", "Creatinine is made in the ureter", "The blocked kidney works harder"], "When one ureter is blocked, the other kidney takes over filtering. That keeps creatinine near normal. Only one healthy kidney is needed."),
              Q("A patient with a unilateral ureteral stone has a rising creatinine. What should you suspect?", "A solitary kidney or preexisting renal disease", ["Normal finding", "Dehydration only", "Lab error"], "A healthy contralateral kidney should prevent a rise in creatinine. A rising creatinine means there is only one working kidney or preexisting disease. That makes the obstruction more dangerous."),
              Q("How long is it reasonable to observe a ureteral stone that is passing?", "Up to 4 weeks", ["Up to 24 hours", "Up to 1 year", "Never, all need surgery"], "Most ureteral stones that will pass do so within 4 weeks. They rarely block completely, so observation is safe for that long. Longer observation risks kidney damage.")
            ]
          }),
          S(24, "Passage of stones", {
            why: "<p>Passage depends on <b>size, shape, location</b> and <b>degree of obstruction</b>.</p>",
            q: [
              Q("Which factors decide whether a stone passes on its own?", "Size, shape, location and degree of obstruction", ["Age, sex and race", "Stone color only", "Urine color and odor"], "Whether a stone passes depends on its size, shape, location and how much it blocks the ureter. Small, smooth, distal stones pass best. Age and sex are not deciding factors.")
            ]
          }),
          S(25, "Likelihood of passage", {
            why: "<p><b>Likely to pass:</b> stones <b>4 mm or smaller</b>. <b>Unlikely:</b> stones <b>larger than 10 mm</b>, irregular or sharp edges, and stones in the <b>proximal ureter</b>.</p>",
            q: [
              Q("Which stone is most likely to pass on its own?", "A 3 mm smooth distal ureteral stone", ["A 12 mm stone", "A jagged proximal ureteral stone", "A staghorn stone"], "A small, smooth stone in the distal ureter is closest to the bladder and fits through easily. That makes it most likely to pass. Large or jagged stones get stuck."),
              Q("Above what size is a stone unlikely to pass on its own?", "10 mm", ["2 mm", "4 mm", "5 mm"], "Stones over 10 mm are too large to pass through the ureter easily. They usually need a procedure. Stones 4 mm or smaller usually pass."),
              Q("A stone in which location is less likely to pass?", "Proximal ureter", ["Distal ureter", "Bladder", "Urethra"], "A proximal ureteral stone must travel the whole length of the ureter. That makes it less likely to pass. Distal stones are almost there.")
            ]
          }),
          S(26, "Common sites of obstruction", {
            why: "<p>Three narrow points: <b>UPJ</b> (renal pelvis narrows into the ureter), <b>pelvic brim</b> (ureter crosses the iliac arteries) and the <b>UVJ</b>, the <b>most common site</b> because it is the most constricted part where the ureter passes through the bladder muscle.</p>",
            q: [
              Q("What is the most common site of stone obstruction?", "Ureterovesical junction (UVJ)", ["Ureteropelvic junction (UPJ)", "Pelvic brim", "Urethra"], "The ureterovesical junction, where the ureter enters the bladder, is the narrowest point. Stones most often get stuck there. The UPJ and pelvic brim are also narrow points."),
              Q("Why does a stone get stuck at the pelvic brim?", "The ureter crosses over the iliac arteries there", ["The ureter enters the bladder there", "The renal pelvis narrows there", "The ureter widens there"], "At the pelvic brim, the ureter crosses over the iliac arteries. That crossing narrows it. Stones can get stuck there.")
            ]
          }),
          S(27, "Major sites of stone impaction", {
            pic: "<ul><li>Drawing of kidneys and ureters with arrows at the ureteropelvic junction (UPJ), the crossing of the iliac artery and vein (pelvic brim) and the ureterovesical junction (UVJ, distal ureter).</li></ul>",
            why: "<p>From top to bottom: UPJ → pelvic brim → UVJ.</p>",
            q: [
              Q("From top to bottom, what are the three narrow points of the ureter?", "UPJ, pelvic brim, UVJ", ["UVJ, pelvic brim, UPJ", "Pelvic brim, UPJ, UVJ", "Urethra, UVJ, UPJ"], "The three narrow points from top to bottom are the UPJ (where the renal pelvis meets the ureter), the pelvic brim (where it crosses the iliac vessels) and the UVJ (where it enters the bladder). Stones get stuck at these points.")
            ]
          }),
          S(28, "Stone passage", {
            why: "<p><b>Smaller and more distal</b> stones pass more readily; <b>size and location</b> are the strongest predictors. Most stones that pass do so <b>within 4 weeks</b>. Stones look larger on x-ray and smaller on CT.</p>",
            q: [
              Q("What are the strongest predictors of spontaneous stone passage?", "Size and location", ["Age and sex", "Pain severity", "Urine pH"], "Size and location are the strongest predictors of spontaneous passage. Small, distal stones pass most readily. Age and pain severity do not predict passage."),
              Q("Most stones that pass on their own do so within what time?", "4 weeks", ["24 hours", "6 months", "1 year"], "Most stones that pass on their own do so within 4 weeks. After that, the chance drops and kidney damage risk rises. That is why observation is limited.")
            ]
          })
        ],
        review: [
          Q("A 6 mm stone sits in the distal ureter. Compared with a 6 mm proximal stone, it is what?", "More likely to pass", ["Less likely to pass", "Equally likely to pass", "Certain to need surgery"], "A distal stone is closer to the bladder, so it has less distance to travel. That makes it more likely to pass than a proximal stone of the same size. Location matters."),
          Q("A patient's renal ultrasound shows a 5 mm stone inside the kidney with no hydronephrosis. Why might it cause no pain?", "Nonobstructing intrarenal stones do not cause pain", ["Small stones always hurt", "Pain comes from the stone's crystals", "The ureter is blocked"], "A stone sitting in the kidney without blocking urine flow does not cause pain. Pain comes from obstruction or a stone moving down the ureter. That is why it can be painless."),
          Q("A man with one kidney has an obstructing stone. What lab change would you expect?", "Rising creatinine", ["Falling creatinine", "No change in creatinine", "Low potassium only"], "With only one kidney, a blocking stone stops all urine drainage. No second kidney can compensate, so creatinine rises. That is an emergency.")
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
              Q("Why is \"renal colic\" a misnomer?", "The pain varies in intensity but rarely subsides completely", ["The pain is constant and never changes", "There is no pain", "The pain is only in the bladder"], "True colic comes and goes completely, but renal colic varies in intensity without fully going away. That is why the term is a misnomer. The pain is constant with waves."),
              Q("Which urine finding is present in most patients with a kidney stone?", "Hematuria", ["Glucosuria", "Proteinuria in nephrotic range", "Ketonuria"], "A stone scrapes the lining of the urinary tract as it moves, causing bleeding. Hematuria is present in most stone patients. Glucose and ketones are unrelated.")
            ]
          }),
          S(31, "Clinical features: watch out for", {
            pic: "<ul><li>Urine cup labeled \"Send for culture\": + nitrites, + leukocyte esterase, + WBCs.</li></ul>",
            why: "<p><b>Fever/chills</b>, signs of infection on UA (nitrites, leukocyte esterase, WBCs) or <b>sepsis</b> (hypotension, tachycardia, leukocytosis) may mean a <b>superimposed UTI</b>: send for culture.</p>",
            q: [
              Q("A patient with a ureteral stone has fever and positive nitrites. What should you worry about?", "A superimposed UTI behind the stone", ["A normal stone presentation", "Uric acid stone", "Dehydration only"], "Fever and positive nitrites mean infection is present behind the stone. An infected, obstructed kidney can quickly cause sepsis. That needs urgent drainage."),
              Q("Which signs suggest sepsis in a stone patient?", "Hypotension, tachycardia and leukocytosis", ["Bradycardia and hypertension", "Normal vitals and pain", "Hematuria alone"], "Hypotension, tachycardia and leukocytosis mean infection has spread into the blood. Those are sepsis signs. Normal vitals would not fit.")
            ]
          }),
          S(32, "Presentation by stone location", {
            why: "<p><b>Proximal/upper ureter:</b> flank/CVA pain, may radiate to the abdomen. <b>Mid-ureter:</b> lower quadrant pain. <b>Distal (UVJ):</b> urgency, frequency and dysuria that <b>mimic cystitis</b>. <b>Nonobstructing:</b> painless gross hematuria, which is more often malignancy.</p>",
            q: [
              Q("A patient has urgency, frequency and dysuria plus colicky groin pain. Where is the stone likely?", "Distal ureter near the bladder", ["Upper pole of the kidney", "Proximal ureter", "Renal pelvis"], "A stone near the UVJ irritates the bladder wall, causing urgency, frequency and dysuria. Colicky groin pain fits a distal stone. Upper stones cause flank pain."),
              Q("Which stone location causes flank or CVA pain?", "Proximal (upper) ureter", ["Distal ureter", "Bladder", "Urethra"], "A stone in the upper ureter blocks the kidney's drainage, causing distension. That causes flank and CVA pain. Distal stones cause groin and bladder symptoms."),
              Q("Painless gross hematuria is more strongly associated with what?", "Malignancy", ["An obstructing stone", "Cystitis", "Exercise"], "Painless gross hematuria is more strongly associated with cancer. Stones usually cause pain. That is why painless hematuria needs a cancer workup.")
            ]
          }),
          S(33, "Symptoms by stage", {
            pic: "<ul><li>Stage 1: a stone in the kidney doesn't cause pain until it dislodges. Stage 2: a stone in the ureter can set off severe bouts of pain. Stage 3: in the bladder, a stone may cause frequent urination, a weak urine stream and urinary retention. Stage 4: passing a stone may cause pain in the urethra.</li></ul>",
            why: "<p>Symptoms follow the stone down: painless in the kidney → severe colic in the ureter → bladder symptoms → urethral pain on passage.</p>",
            q: [
              Q("At which stage does a stone typically cause severe bouts of pain?", "When it is in the ureter", ["When it sits in the kidney", "After it has passed", "Before it forms"], "A stone in the ureter blocks urine flow and causes severe colicky pain. A stone in the kidney often does not hurt until it moves. After passing, the pain stops.")
            ]
          }),
          S(34, "Patient history", {
            pic: "<ul><li>Photo of red meat, fish and poultry.</li></ul>",
            why: "<p>Ask about <b>prior stones</b> (most important), <b>family history</b>, and risk factors: <b>low fluid intake, high animal protein, gout, primary hyperparathyroidism</b>.</p>",
            q: [
              Q("What is the most important history item for a suspected stone?", "A prior history of kidney stones", ["Recent travel", "Childhood vaccines", "Allergies to pollen"], "A prior history of kidney stones is the strongest predictor of another stone. The same urine chemistry usually persists. That makes it the most important history item."),
              Q("Which history raises a patient's risk of stones?", "Gout and a high animal protein diet", ["High fluid intake", "Vegetarian diet with lots of water", "Regular exercise"], "Gout raises uric acid, and a high animal protein diet raises urine uric acid and calcium. Both increase stone risk. High fluid intake lowers risk.")
            ]
          }),
          S(35, "Physical exam", {
            why: "<p>Distressed patient, <b>writhing and constantly moving</b>; <b>CVA or lower quadrant tenderness</b>. Contrast <b>acute abdomen</b>: board-like rigidity, does not want to move. Unilateral CVA pain + abrupt onset + hematuria makes a stone very likely.</p>",
            q: [
              Q("How does a stone patient's exam differ from an acute abdomen?", "Stone patients move constantly; acute abdomen patients lie still with rigidity", ["Both lie still", "Both have board-like rigidity", "Stone patients have rebound everywhere"], "Stone patients move constantly because the pain is not affected by movement. Acute abdomen patients lie still because movement worsens peritoneal irritation, and their abdomen is rigid. That helps tell them apart."),
              Q("Which triad makes a kidney stone very likely?", "Unilateral CVA pain, abrupt onset and hematuria", ["Fever, rash and joint pain", "Polyuria, polydipsia and weight loss", "Chest pain, dyspnea and diaphoresis"], "Unilateral CVA pain, sudden onset and hematuria together make a kidney stone very likely. That is the classic stone picture. Fever and rash suggest other causes.")
            ]
          }),
          S(36, "Mimic: abdominal aortic aneurysm", {
            pic: "<ul><li>Drawing of an aortic aneurysm.</li></ul>",
            why: "<p>A <b>ruptured AAA</b> is the most dangerous misdiagnosis: it can cause unilateral flank pain to the groin. Stones do <b>not cause hypotension</b>. To tell them apart: <b>get a CT</b>.</p>",
            q: [
              Q("A 70-year-old with first-time flank pain radiating to the groin is hypotensive. What must you rule out?", "Ruptured abdominal aortic aneurysm", ["Simple kidney stone", "Cystitis", "Muscle strain"], "A ruptured AAA can mimic renal colic with flank pain radiating to the groin. Hypotension in a 70-year-old with first-time flank pain is a red flag. Stones do not cause hypotension."),
              Q("What is the best way to tell a kidney stone from an AAA?", "CT scan", ["Urinalysis", "KUB x-ray", "Physical exam alone"], "A CT scan shows both the aorta and any stones. That is the best way to tell them apart. Urinalysis and KUB cannot rule out AAA.")
            ]
          }),
          S(37, "Mimic: renal artery infarction", {
            why: "<p>Renal artery <b>thrombosis/embolism</b> → ischemic kidney → abdominal or flank pain, hematuria, proteinuria, reduced function. Early on, <b>noncontrast CT can miss it</b> (no contrast, little inflammation yet).</p>",
            q: [
              Q("Why can renal infarction be missed on noncontrast CT?", "Without contrast, early ischemia and blood flow are not shown", ["CT cannot see kidneys", "Infarcts always look like stones", "It is only seen on KUB"], "Renal infarction is a loss of blood flow, which noncontrast CT cannot show. Contrast is needed to see which part of the kidney is not perfused. That is why it can be missed."),
              Q("What causes renal artery infarction?", "Occlusion of the main renal artery", ["A stone in the ureter", "Bladder outlet obstruction", "Urinary tract infection"], "Renal artery infarction happens when the main renal artery is blocked, often by a clot or embolus. The kidney tissue dies from lack of blood. It can mimic stone pain.")
            ]
          }),
          S(38, "Differential diagnosis (vascular, renal, ureter, bladder)", {
            why: "<p><b>Vascular:</b> aortic dissection, AAA, renal artery embolism. <b>Renal:</b> pyelonephritis, renal cell carcinoma, renal infarct, renal hemorrhage. <b>Ureter:</b> clot, stricture, tumor. <b>Bladder:</b> tumor, cystitis.</p>",
            q: [
              Q("Which vascular emergency is on the stone differential?", "Aortic dissection", ["Varicose veins", "Raynaud phenomenon", "Deep vein thrombosis of the arm"], "Aortic dissection can cause sudden flank or back pain that mimics a stone. It is a vascular emergency on the differential. Varicose veins and Raynaud's do not."),
              Q("Besides a stone, what else can block the ureter?", "Blood clot, stricture or tumor", ["Cystitis only", "Pyelonephritis only", "Bladder spasm"], "A blood clot, stricture or tumor can also block the ureter. They cause the same obstruction and pain as a stone. Cystitis and bladder spasm do not block the ureter.")
            ]
          }),
          S(39, "Differential diagnosis (GI, GYN, GU)", {
            why: "<p><b>GI:</b> biliary colic, pancreatitis, appendicitis, inguinal hernia, diverticulitis, cancer, bowel obstruction. <b>Gyn:</b> <b>ectopic pregnancy</b>, ovarian torsion, endometriosis. <b>GU:</b> <b>testicular torsion</b>, epididymitis.</p>",
            q: [
              Q("A young woman has unilateral lower quadrant pain radiating to the groin. Which gynecologic emergency must be excluded?", "Ectopic pregnancy", ["Menstrual cramps", "Vaginitis", "Breast abscess"], "An ectopic pregnancy can cause unilateral lower quadrant pain radiating to the groin. It is a gynecologic emergency that must be excluded. Menstrual cramps are not dangerous."),
              Q("A teen boy has sudden groin pain. Which genitourinary emergency is on the stone differential?", "Testicular torsion", ["Varicocele", "Hydrocele", "Phimosis"], "Testicular torsion can cause sudden groin pain that mimics a stone. It is a genitourinary emergency on the differential. Varicocele and hydrocele are not emergencies.")
            ]
          }),
          S(40, "Risk factors for poor outcome", {
            why: "<p><b>Renal function at risk:</b> diabetes, hypertension, renal insufficiency, <b>single kidney</b>, horseshoe kidney, <b>transplanted kidney</b>, <b>bilateral obstruction</b>. <b>Difficult prior stones:</b> extractions, stents, ureterostomy tubes, lithotripsy. <b>Infection:</b> fever, hypotension, systemic illness, UTI.</p>",
            q: [
              Q("Which stone patient has the highest risk of a poor outcome?", "A transplant recipient with an obstructing stone", ["A healthy 25-year-old with a 3 mm stone", "A man with a second small stone", "A woman with a nonobstructing stone"], "A transplanted kidney is usually the only functioning kidney. An obstructing stone can quickly cause kidney failure. That gives the highest risk of a poor outcome."),
              Q("Which history means difficulty with prior stones?", "Previous stents or lithotripsy", ["Previous appendectomy", "Childhood asthma", "Prior UTI cured with antibiotics"], "Previous stents or lithotripsy mean the patient has had stones hard to pass or treat. That suggests a difficult course. Appendectomy and asthma are unrelated.")
            ]
          })
        ],
        review: [
          Q("A febrile, tachycardic patient with an obstructing stone has a leukocytosis. What does this suggest?", "Infected obstructing stone with sepsis", ["Uncomplicated renal colic", "Uric acid stone", "Normal stress response only"], "Fever, tachycardia and leukocytosis with an obstructing stone mean infection behind the blockage. That is an infected obstructing stone with sepsis. It needs urgent drainage."),
          Q("A 68-year-old man has first-time left flank pain and a blood pressure of 82/50. What is your first concern?", "Ruptured AAA", ["Kidney stone", "Pyelonephritis", "Muscle spasm"], "Hypotension is the red flag here, because a stone causes pain but does not drop the blood pressure. An older man with new flank pain and shock has a ruptured abdominal aortic aneurysm until proven otherwise, and the pain can mimic colic exactly. Calling it a kidney stone first could be fatal."),
          Q("A stone patient with diabetes and a horseshoe kidney is at risk of what?", "A poor outcome because renal function is at risk", ["Faster stone passage", "No complications", "Cystine stones"], "Diabetes and a horseshoe kidney are both on the deck's list of factors that put renal function at risk. Diabetes already strains the kidney, and an abnormal kidney drains poorly, so an obstructing stone is more likely to cause lasting damage. That is why these patients have a worse expected outcome, not faster passage."),
          Q("A woman of childbearing age has flank pain and hematuria. What test should come early?", "Urine pregnancy test", ["Serum lipase", "Troponin", "TSH"], "Any woman who could be pregnant needs a pregnancy test early, for two reasons. An ectopic pregnancy can present as one-sided pain and must not be missed, and pregnancy changes the imaging choice from CT to ultrasound. Lipase, troponin and TSH do not change the stone work-up.")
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
              Q("What three things should the lab workup for a stone evaluate?", "Infection, kidney dysfunction and pregnancy", ["Lipids, thyroid and glucose", "Liver, pancreas and heart", "Calcium, vitamin D and iron"], "The lab work-up looks for the three things that change what you do next. Infection behind a stone needs antibiotics and drainage, poor kidney function changes drug choices such as NSAIDs, and pregnancy changes imaging and rules ectopic in or out. The other panels do not alter acute stone care."),
              Q("A woman with suspected renal colic has a positive pregnancy test. What must you consider?", "Ectopic pregnancy", ["Struvite stone", "Normal pregnancy, no other concern", "Uric acid stone"], "A positive pregnancy test with one-sided pain means an ectopic pregnancy has to be considered before you settle on a stone. A ruptured ectopic is a surgical emergency that mimics renal colic. Stone type cannot be judged from a pregnancy test.")
            ]
          }),
          S(43, "Urinalysis and blood work", {
            why: "<p><b>UA</b> rules out infection: send <b>culture and sensitivities</b>. Hematuria supports the diagnosis but its absence <b>does not exclude</b> a stone. Also <b>CBC, BMP, urine hCG</b>.</p>",
            q: [
              Q("A patient with classic colic has no blood on UA. What does this mean?", "A stone is still possible", ["A stone is ruled out", "It must be an AAA", "It must be a UTI"], "Hematuria supports a stone but is not reliable enough to rule one out, because some stone patients have no blood in the urine, especially once the stone fully blocks flow. The deck says hematuria should not be used alone to confirm or exclude the diagnosis. Imaging decides, not the dipstick."),
              Q("Which blood test checks kidney function in a stone patient?", "BMP", ["CBC", "Lipid panel", "Liver panel"], "The BMP carries the creatinine and BUN, so it tells you how well the kidneys are working while a stone may be blocking one side. That number guides whether NSAIDs are safe and whether the patient needs admission. A CBC looks for infection, not function.")
            ]
          }),
          S(44, "Diagnostic imaging", {
            why: "<p>Imaging confirms a ureteral stone, its <b>location, size and density</b>, finds complications like <b>hydronephrosis</b>, helps if the stone fails to pass, and is recommended for <b>suspected first-time stones</b>.</p>",
            q: [
              Q("Which patients are recommended to have imaging for a suspected stone?", "Patients with a suspected first-time stone", ["Only patients with fever", "Only children", "No one, diagnosis is clinical"], "A first-time stone has never been confirmed, so imaging is recommended to prove it is a stone and see its size and location. It also rules out other causes of flank pain and checks for hydronephrosis. Diagnosis is not purely clinical the first time."),
              Q("Which complication of a stone does imaging look for?", "Hydronephrosis", ["Cystitis", "Glomerulonephritis", "Renal artery stenosis"], "When a stone blocks the ureter, urine backs up and dilates the collecting system, which is hydronephrosis. Imaging looks for it because it shows the stone is obstructing and the kidney is under pressure. Cystitis and glomerulonephritis are not stone complications seen this way.")
            ]
          }),
          S(45, "CT abdomen/pelvis without contrast", {
            why: "<p><b>Gold standard</b>: very sensitive and specific, shows hydronephrosis and stone size/location. Secondary signs of obstruction: <b>ureteral dilation, perinephric fat stranding, dilated collecting system</b>.</p>",
            q: [
              Q("Why is CT for a stone done without contrast?", "Contrast would hide the bright stone, and a stone shows without it", ["Contrast causes stones", "Contrast is never safe", "Contrast only shows bones"], "Most stones are dense and already show up bright on a plain CT. IV contrast also turns the collecting system bright, so it would hide a stone inside it, and it adds kidney risk for no gain. That is why the gold standard study is noncontrast."),
              Q("Which CT finding is a secondary sign of ureteral obstruction?", "Perinephric fat stranding", ["Renal cyst", "Adrenal nodule", "Liver steatosis"], "When a ureter is blocked, urine backs up and the kidney swells, and the fat around it becomes inflamed and edematous. On CT that shows as perinephric fat stranding, a secondary sign of obstruction. A cyst or adrenal nodule has nothing to do with blockage.")
            ]
          }),
          S(46, "CT image", {
            pic: "<ul><li>Coronal and axial noncontrast CT, arrows on a stone.</li><li>Caption: 6 mm stone within the proximal third of left ureter on non contrast CT.</li></ul>",
            why: "<p>The stone is a bright white dot in the ureter on noncontrast CT.</p>",
            q: [
              Q("The CT shows a 6 mm stone in the proximal left ureter. Compared with a 3 mm distal stone, is it likely to pass?", "Less likely to pass", ["More likely to pass", "Certain to pass within a day", "It cannot be judged"], "Stone passage depends mostly on size and location. A 6 mm stone is larger, and a proximal stone must travel the whole ureter through its narrow points, so it is less likely to pass than a small stone already near the bladder. You can judge this from the CT.")
            ]
          }),
          S(47, "Noncontrast CT: limits", {
            why: "<p>Advantages: <b>fast</b>, <b>no contrast</b>, shows <b>other pathology</b>. Without IV contrast, <b>renal function is not assessed</b> and vascular problems (AAA, renal infarct), appendicitis or abscess are less well seen.</p>",
            q: [
              Q("What is an advantage of noncontrast CT for stones?", "It can find other pathology too", ["It measures GFR", "It has no radiation", "It is the cheapest test"], "Because CT images the whole abdomen and pelvis, it can find another cause of the pain, such as appendicitis, an aneurysm or a mass. It is also fast and avoids contrast. It does not measure GFR and it does use radiation."),
              Q("What can noncontrast CT NOT assess?", "Renal function", ["Stone size", "Stone location", "Hydronephrosis"], "Kidney function on imaging is judged by how contrast is taken up and excreted, so without IV contrast the CT cannot show it. It still shows stone size, location and hydronephrosis well. Function is checked with blood work instead.")
            ]
          }),
          S(48, "Ultrasound", {
            why: "<p>Renal and bladder ultrasound for patients who are <b>not CT candidates</b>; <b>preferred in pregnancy</b>. Misses small stones and is <b>less accurate than CT</b> for size, number and location, but detects hydronephrosis.</p>",
            q: [
              Q("Which imaging is preferred for a suspected stone in pregnancy?", "Renal and bladder ultrasound", ["Noncontrast CT", "KUB x-ray", "CT with contrast"], "Ultrasound uses sound waves, not radiation, so it is the first choice to protect the fetus in a pregnant woman. It can still show hydronephrosis and many stones. CT and x-ray expose the fetus to radiation."),
              Q("What is a weakness of ultrasound compared with CT for stones?", "It may miss small stones and is less accurate for size and location", ["It cannot see the kidney", "It needs contrast", "It uses more radiation"], "Ultrasound may miss small stones, and it is less accurate than CT at measuring stone size and pinpointing location, especially in the middle ureter. That is why CT stays the gold standard when it can be used. Ultrasound needs no contrast and uses no radiation.")
            ]
          }),
          S(49, "Ultrasound of kidneys and bladder", {
            pic: "<ul><li>Picture of an ultrasound machine. Note: the accuracy of US depends on the skill and experience of the operator.</li></ul>",
            why: "<p>Shows kidney size; <b>Doppler</b> assesses renal blood flow and urine flow. <b>Obesity</b> and <b>operator skill</b> limit quality.</p>",
            q: [
              Q("What limits the quality of a renal ultrasound?", "Obesity and operator skill", ["Pregnancy", "Low blood pressure", "Recent meal"], "Sound waves weaken as they pass through tissue, so obesity makes the pictures poor. Ultrasound also depends on the skill of the person holding the probe. Pregnancy and a recent meal do not limit a renal scan in the same way."),
              Q("Which ultrasound mode assesses renal blood flow?", "Doppler", ["M-mode", "Plain grayscale only", "Fluoroscopy"], "Doppler measures the motion of blood or fluid, so it can show renal blood flow and urine jets into the bladder. Plain grayscale shows anatomy only. M-mode and fluoroscopy are not used for renal flow.")
            ]
          }),
          S(50, "Abdominal x-ray: KUB", {
            pic: "<ul><li>Abdominal x-ray.</li></ul>",
            why: "<p>Most stones are <b>radiopaque</b> (calcium). Struvite and cystine are harder to see; <b>uric acid is radiolucent</b>. KUB is <b>not sensitive or specific enough</b> to diagnose, but once CT finds a visible stone, KUB can <b>follow its progress</b>.</p>",
            q: [
              Q("When is a KUB x-ray useful for a stone?", "To follow a stone already seen on CT that is visible on x-ray", ["To diagnose a first stone", "To rule out a stone", "To see uric acid stones"], "Most stones contain calcium and show on plain film, so once a stone is known from CT and seen on x-ray, a KUB can follow it with much less radiation. It is not good enough to make the first diagnosis. Uric acid stones are radiolucent and do not show."),
              Q("Why can't a KUB rule out a stone?", "It is neither sensitive nor specific enough", ["It uses too much radiation", "It only shows the bladder", "It needs contrast"], "A KUB misses small stones, radiolucent ones like uric acid, and stones hidden behind bowel gas or bone, so it is not sensitive enough. Calcifications such as phleboliths can also look like stones, so it is not specific. A normal KUB therefore does not rule a stone out.")
            ]
          })
        ],
        review: [
          Q("A 30-year-old man with first-time flank pain to the groin and hematuria. Which imaging?", "Noncontrast CT abdomen/pelvis", ["Ultrasound only", "KUB only", "MRI"], "A young man with first-time flank pain to the groin and blood in the urine needs his first stone confirmed. Noncontrast CT is the gold standard, showing size, location and hydronephrosis and ruling out other causes. Ultrasound is reserved for those who should avoid CT."),
          Q("A 28-year-old pregnant woman has right flank pain and hematuria. Which imaging first?", "Renal ultrasound", ["Noncontrast CT", "KUB", "IV pyelogram"], "In pregnancy, radiation to the fetus is avoided, so renal ultrasound comes first. It can show hydronephrosis and many stones without radiation. CT, KUB and pyelograms all use radiation."),
          Q("A known 7 mm radiopaque stone is being watched for passage. How can you follow it?", "KUB x-ray", ["Repeat noncontrast CT daily", "Urinalysis", "Cystoscopy"], "A known stone that showed on plain film can be followed with a KUB at a fraction of the radiation of CT. Repeating CT daily would add needless radiation. A urinalysis cannot show where the stone is."),
          Q("A stone patient's UA shows leukocyte esterase and nitrites. What should be sent?", "Urine culture and sensitivities", ["Serum lipase", "Stool culture", "Blood lead level"], "Leukocyte esterase and nitrites suggest infection behind the stone, which is dangerous because infected urine trapped by a blockage can cause sepsis. A culture with sensitivities identifies the organism and the right antibiotic. The other tests do not address urinary infection.")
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
              Q("What are the three goals of stone management?", "Relieve pain, assess kidney function, judge likelihood of passage", ["Dissolve the stone, cure gout, lower BP", "Give antibiotics, image daily, operate", "Restrict calcium, restrict fluids, rest"], "The deck states the three goals as relieving pain, checking kidney function, and judging whether the stone is likely to pass on its own. Those decide comfort, safety and whether a procedure will be needed. Dissolving every stone or restricting fluids is not the goal.")
            ]
          }),
          S(53, "Pain and nausea", {
            why: "<p>ED care: pain and nausea/vomiting, <b>antibiotics if infected</b>, <b>medical expulsion therapy</b>. Give IV fluids to correct a <b>deficit</b>, but extra hydration does <b>not</b> improve pain or passage compared with minimal fluids.</p>",
            q: [
              Q("Does aggressive IV hydration help a stone pass?", "No, it gives no benefit over minimal hydration", ["Yes, it flushes the stone out", "Yes, it ends the pain", "Only if given at very high rates"], "Studies show that aggressive IV fluids do not push a stone out faster or reduce pain compared with minimal fluids. Extra fluid can even raise pressure above a blockage. Fluids are given only to fix a deficit."),
              Q("When should a stone patient get IV fluids?", "To correct a fluid deficit from vomiting or poor intake", ["Always to flush the stone", "Never", "Only after surgery"], "IV fluids are for dehydration, such as from vomiting or not drinking, not for flushing the stone. Once the deficit is corrected, more fluid gives no benefit. Saying never or always is wrong.")
            ]
          }),
          S(54, "NSAIDs are the mainstay", {
            why: "<p><b>NSAIDs first line</b> when kidney function allows. MOA: act directly on the <b>ureter</b> by <b>inhibiting prostaglandin synthesis</b>. Compared with opioids: patients need <b>fewer rescue doses</b> and have <b>less vomiting</b>.</p>",
            q: [
              Q("What is first-line pain control for renal colic when kidney function allows?", "NSAIDs", ["Opioids", "Acetaminophen alone", "Muscle relaxants"], "NSAIDs are the mainstay because they act directly on the ureter by blocking prostaglandins, which drive the pain and swelling. They give better relief with fewer rescue doses and less vomiting than opioids. Kidney function must allow them, since they reduce renal blood flow."),
              Q("How do NSAIDs relieve renal colic?", "They inhibit prostaglandin synthesis acting on the ureter", ["They dissolve the stone", "They block dopamine in the brain", "They relax the bladder neck"], "Obstruction raises pressure in the ureter, and prostaglandins increase renal blood flow, ureteral spasm and pain. NSAIDs block prostaglandin synthesis, so pressure and spasm fall and the pain eases. They do not dissolve stones or act on dopamine."),
              Q("Why are NSAIDs preferred over opioids for renal colic?", "Fewer rescue medicines needed and less vomiting", ["They work only orally", "They are stronger sedatives", "They prevent infection"], "In the deck's review, NSAIDs needed fewer rescue medicines and caused less vomiting than opioids, while relieving pain at least as well. Opioids add nausea, sedation and dependence risk. NSAIDs do not prevent infection.")
            ]
          }),
          S(55, "Ketorolac (Toradol)", {
            pic: "<ul><li>Vial labeled Ketorolac and a syringe.</li></ul>",
            why: "<p><b>Ketorolac (Toradol)</b>, IV works faster than IM or PO. Lower dose in older patients; <b>avoid in age over 65 or pregnancy</b>, and in diabetes, <b>CKD</b> or GI bleed.</p>",
            q: [
              Q("Which NSAID is commonly given IV for renal colic?", "Ketorolac (Toradol)", ["Celecoxib (Celebrex)", "Aspirin (Bayer)", "Meloxicam (Mobic)"], "Ketorolac (Toradol) is the NSAID that can be given IV, so it works fast in the emergency department. Celecoxib (Celebrex), meloxicam (Mobic) and aspirin are oral. IV gives quicker relief than IM or oral routes."),
              Q("In which stone patient should ketorolac (Toradol) be avoided?", "A pregnant woman", ["A healthy 30-year-old", "A 45-year-old with normal kidneys", "A young athlete"], "NSAIDs are avoided in pregnancy because of fetal risks, and the deck also cautions against them over 65. A pregnant woman should get other pain control. The healthy young adults with normal kidneys are fine for ketorolac (Toradol)."),
              Q("Which route of ketorolac (Toradol) gives the fastest relief?", "IV", ["IM", "Oral", "Rectal"], "IV ketorolac (Toradol) reaches the blood at once, so relief comes faster than with IM or oral doses, which must be absorbed first. That is why IV is preferred in severe colic. Rectal is not a route used here.")
            ]
          }),
          S(56, "Narcotics", {
            why: "<p>Options: morphine, <b>hydromorphone (Dilaudid)</b>, <b>oxycodone (Percocet)</b>, <b>hydrocodone (Vicodin)</b>. Reserve opioids for: <b>contraindication to NSAIDs</b>, <b>severe kidney impairment (GFR under 30)</b>, or <b>inadequate relief</b> with NSAIDs.</p>",
            q: [
              Q("When are opioids used for renal colic?", "NSAIDs are contraindicated, GFR is under 30, or NSAIDs fail", ["Always first line", "Only in children", "Never"], "Opioids are the backup when NSAIDs cannot be used, as with NSAID allergy or pregnancy, when GFR is under 30 and NSAIDs could worsen the kidney, or when NSAIDs have not worked. They are not first line because they cause more vomiting and need more rescue doses."),
              Q("What is the brand name of hydromorphone?", "Dilaudid", ["Percocet", "Vicodin", "Toradol"], "Hydromorphone is sold as Dilaudid. Percocet is oxycodone with acetaminophen, Vicodin is hydrocodone with acetaminophen, and Toradol is ketorolac, an NSAID. Knowing both names matters on the exam."),
              Q("A stone patient has CKD with a GFR of 20. Which pain medicine?", "An opioid such as hydromorphone (Dilaudid)", ["Ketorolac (Toradol)", "Ibuprofen (Motrin)", "Naproxen (Aleve)"], "With a GFR of 20, NSAIDs are unsafe because they constrict the afferent arteriole and can push the kidney into injury. An opioid such as hydromorphone (Dilaudid) controls pain without that risk. Ketorolac, ibuprofen and naproxen are all NSAIDs.")
            ]
          }),
          S(57, "Nausea control", {
            pic: "<ul><li>Heart monitor picture: both have QT prolongation risk.</li></ul>",
            why: "<p><b>Ondansetron (Zofran)</b> is commonly used. <b>Metoclopramide (Reglan)</b> is the only antiemetic specifically studied for renal colic; it <b>blocks dopamine receptors</b> in the CNS, is <b>less sedating</b>, and gives pain relief equal to narcotics. <b>Both prolong the QT.</b></p>",
            q: [
              Q("Which antiemetic was specifically studied in renal colic and also relieves pain?", "Metoclopramide (Reglan)", ["Ondansetron (Zofran)", "Promethazine (Phenergan)", "Meclizine (Antivert)"], "Metoclopramide (Reglan) is the only antiemetic specifically studied in renal colic, and it gave pain relief similar to narcotics on top of treating nausea. Ondansetron (Zofran) is used often but was not studied for colic pain. That double benefit makes metoclopramide the evidence-based choice."),
              Q("How does metoclopramide (Reglan) work?", "It blocks dopamine receptors in the CNS", ["It blocks serotonin 5-HT3 receptors", "It blocks histamine H1 receptors", "It is an opioid agonist"], "Metoclopramide (Reglan) blocks dopamine receptors in the brain's vomiting center, which stops nausea. Ondansetron (Zofran) is the one that blocks serotonin 5-HT3 receptors. It is not an opioid."),
              Q("Which side effect do ondansetron (Zofran) and metoclopramide (Reglan) share?", "QT prolongation", ["Hyperkalemia", "Hypoglycemia", "Bradycardia only"], "Both ondansetron (Zofran) and metoclopramide (Reglan) can lengthen the QT interval, raising the risk of dangerous arrhythmias. Care is needed in patients with a long QT or on other QT drugs. Hyperkalemia and hypoglycemia are not their shared effects.")
            ]
          }),
          S(58, "Who is admitted?", {
            why: "<p>Admit patients with <b>fever or other signs of infection</b> or <b>renal insufficiency</b>. Give IV antibiotics: <b>cefepime</b>, <b>piperacillin-tazobactam (Zosyn)</b> or <b>ciprofloxacin</b>.</p>",
            q: [
              Q("Which stone patient should be admitted?", "One with fever and signs of infection", ["One with pain controlled by NSAIDs", "One with a 3 mm stone and normal labs", "One with a nonobstructing stone"], "Fever or other signs of infection with a stone means infected urine may be trapped behind a blockage, which can turn into sepsis fast. Those patients are admitted for IV antibiotics and often drainage. A patient whose pain is controlled with a small stone and normal labs can go home."),
              Q("Which antibiotic is a choice for an infected stone patient who is admitted?", "Piperacillin-tazobactam (Zosyn)", ["Nitrofurantoin (Macrobid)", "Amoxicillin (Amoxil) by mouth", "Metronidazole (Flagyl)"], "An admitted patient with an infected stone needs IV broad-spectrum coverage of gram-negative urinary organisms, and piperacillin-tazobactam (Zosyn) is one of the deck's choices. Nitrofurantoin (Macrobid) only reaches the bladder and is useless for kidney or blood infection. Oral amoxicillin and metronidazole do not give that coverage.")
            ]
          }),
          S(59, "Medical expulsion therapy (MET)", {
            pic: "<ul><li>Note: alpha blockers: faster expulsion, less pain, fewer hospitalizations.</li></ul>",
            why: "<p><b>Alpha-blockers relax ureteral muscle</b> so stones pass faster with less pain. Strong recommendation for stones <b>10 mm or smaller in the distal ureter</b>; most effective for stones over 5 mm; conditional for mid or proximal ureter.</p>",
            q: [
              Q("How do alpha-blockers help a stone pass?", "They relax smooth muscle in the ureter", ["They dissolve the stone", "They raise urine output", "They kill bacteria"], "Alpha-blockers relax the smooth muscle of the distal ureter, which reduces spasm and widens the passage so the stone moves through faster and with less pain. They do not dissolve stones or kill bacteria. That is the whole idea behind medical expulsion therapy."),
              Q("Which stone has the strongest recommendation for medical expulsion therapy?", "A stone 10 mm or smaller in the distal ureter", ["A 20 mm renal stone", "A staghorn stone", "A nonobstructing kidney stone"], "Alpha receptors are densest in the distal ureter, and stones up to 10 mm are small enough to pass once that muscle relaxes. That is where the strong recommendation applies. A 20 mm or staghorn stone is too big to pass and needs a procedure."),
              Q("Which benefit of alpha-blockers is shown for stones?", "Faster expulsion with less pain and fewer hospitalizations", ["Dissolution of uric acid stones", "Prevention of recurrence", "Lower urine calcium"], "By relaxing the ureter, alpha-blockers help stones pass sooner, with fewer pain episodes and fewer hospital visits. They do nothing to stone chemistry, so they do not dissolve uric acid stones, prevent recurrence or lower urine calcium.")
            ]
          }),
          S(60, "Tamsulosin (Flomax)", {
            pic: "<ul><li>Label: Tamsulosin (Flomax).</li></ul>",
            why: "<p><b>Tamsulosin (Flomax)</b> daily for <b>up to 4 weeks</b> is the most used alpha-blocker. Possible <b>orthostatic hypotension</b>, but trials show no significant adverse effects over placebo.</p>",
            q: [
              Q("Which alpha-blocker is most commonly used for medical expulsion therapy?", "Tamsulosin (Flomax)", ["Prazosin (Minipress)", "Finasteride (Proscar)", "Oxybutynin (Ditropan)"], "Tamsulosin (Flomax) is the alpha-blocker most used for expulsion therapy because it is selective for the urinary tract. Finasteride (Proscar) is a 5-alpha-reductase inhibitor and oxybutynin (Ditropan) is an antimuscarinic, so neither relaxes the ureter this way."),
              Q("How long is tamsulosin (Flomax) given to help a stone pass?", "Up to 4 weeks", ["One dose", "Up to 6 months", "For life"], "Most stones that are going to pass do so within about 4 weeks, so tamsulosin (Flomax) is given for up to that long. If the stone has not passed by then, a procedure is considered. One dose is too short and months of therapy are not needed."),
              Q("Which side effect should you warn about with tamsulosin (Flomax)?", "Orthostatic hypotension", ["Hyperkalemia", "Nephrotoxicity", "Hepatitis"], "Alpha-blockers relax vascular smooth muscle too, so blood pressure can drop when the patient stands up. Warn about dizziness or fainting on standing. Large trials found this is uncommon, but it is the side effect to mention.")
            ]
          })
        ],
        review: [
          Q("A 35-year-old with a 6 mm distal ureteral stone, normal creatinine and no fever. What is the plan?", "NSAID, tamsulosin (Flomax) and outpatient follow-up", ["Admit for IV antibiotics", "Emergent surgery", "Opioids only and no follow-up"], "A small distal stone with normal kidney function and no fever is uncomplicated, so it can be managed at home. An NSAID treats the pain and tamsulosin (Flomax) helps it pass, with follow-up to make sure it does. Admission, antibiotics or surgery are not needed."),
          Q("A 72-year-old with renal colic needs pain control. Why choose an opioid over ketorolac (Toradol)?", "NSAIDs are avoided over 65", ["Opioids cause less vomiting", "Ketorolac only works IM", "Opioids help the stone pass"], "The deck cautions against NSAIDs such as ketorolac (Toradol) in patients over 65 because older kidneys and stomachs are more easily harmed. So an opioid is the safer choice for this 72-year-old. Opioids actually cause more vomiting and do not help passage."),
          Q("A stone patient is vomiting and in pain. Which antiemetic also helps the pain?", "Metoclopramide (Reglan)", ["Ondansetron (Zofran)", "Scopolamine (Transderm Scop)", "Diphenhydramine (Benadryl)"], "Metoclopramide (Reglan) is the antiemetic studied in renal colic, and it relieved pain about as well as narcotics while stopping the vomiting. Ondansetron (Zofran) treats nausea but does not add pain relief. Scopolamine and diphenhydramine are not used here."),
          Q("A stone patient has a temperature of 39 °C and an obstructing stone. What is needed?", "Admission and IV antibiotics", ["Discharge with tamsulosin (Flomax)", "Oral NSAIDs and a strainer", "Repeat CT in a month"], "Fever with an obstructing stone suggests infected urine trapped behind the blockage, which can quickly become sepsis. That patient needs admission and IV antibiotics, and usually urgent drainage. Sending them home with tamsulosin (Flomax) or a strainer would be dangerous.")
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
              Q("Which stone generally does NOT need surgery?", "An asymptomatic stone under 5 mm", ["An infected obstructing stone", "A staghorn calculus", "Bilateral obstruction with AKI"], "A small stone that causes no symptoms is likely to pass or sit harmlessly, so it is watched rather than removed. An infected obstructing stone, a staghorn or bilateral obstruction with AKI all need intervention. Surgery is for problems, not for every stone found."),
              Q("Surgery for a stone is indicated for which reasons?", "Pain, infection or failure to pass", ["Any stone found on CT", "Only for cosmetic reasons", "Only for uric acid stones"], "Surgery is indicated when the stone causes uncontrolled pain, an infection, or simply fails to pass. Finding a stone on CT alone is not a reason. Stone type does not by itself decide it.")
            ]
          }),
          S(62, "Surgical options", {
            why: "<p>Options: <b>shock wave lithotripsy</b> and <b>ureteroscopy</b> (most common), <b>percutaneous nephrolithotomy</b>, <b>open surgery</b> (rare). <b>Emergent surgery:</b> an <b>obstructing stone with confirmed UTI</b>, or <b>bilateral obstruction with AKI</b>.</p>",
            q: [
              Q("Which two stone procedures are performed most often?", "Shock wave lithotripsy and ureteroscopy", ["Open surgery and PCNL", "Nephrectomy and cystoscopy", "PCNL and nephrectomy"], "Shock wave lithotripsy and ureteroscopy are the two most common procedures because they are the least invasive ways to treat most stones. PCNL is saved for big stones and open surgery is rare. Nephrectomy is not a routine stone treatment."),
              Q("Which situation needs emergent stone surgery?", "An obstructing stone with a confirmed UTI", ["A 3 mm stone with mild pain", "A nonobstructing stone", "A stone that passed yesterday"], "An obstructing stone with infection traps infected urine above the block, which can lead to sepsis and destroy the kidney. That makes it an emergency that needs decompression right away. Small, nonobstructing or passed stones are not emergencies."),
              Q("Bilateral ureteral obstruction with AKI needs what?", "Emergent surgical intervention", ["Tamsulosin (Flomax) and observation", "Diet change", "Outpatient follow-up in a month"], "When both ureters are blocked, no urine drains from either kidney, so AKI develops and kidney function is at stake. That needs emergent decompression. Waiting with tamsulosin (Flomax) or diet change risks permanent damage.")
            ]
          }),
          S(63, "Shock wave lithotripsy (SWL)", {
            why: "<p>High-energy shock waves from <b>outside the body</b> break the stone; the patient passes the fragments. <b>Least invasive.</b> <b>Contraindicated in pregnancy or coagulopathy.</b> Less effective with <b>obesity</b>.</p>",
            q: [
              Q("Which stone procedure is the least invasive?", "Shock wave lithotripsy", ["Ureteroscopy", "Percutaneous nephrolithotomy", "Open surgery"], "Shock wave lithotripsy breaks the stone with energy aimed from outside the body, so there is no scope or incision. That makes it the least invasive option. Ureteroscopy, PCNL and open surgery all enter the body."),
              Q("Shock wave lithotripsy is contraindicated in which patient?", "A pregnant woman", ["A healthy 40-year-old", "A man with a 7 mm renal stone", "A patient with gout"], "Shock waves could harm a fetus, so lithotripsy is contraindicated in pregnancy. It is also avoided with coagulopathy because the waves can cause bleeding. A healthy adult, a 7 mm stone or gout are not contraindications."),
              Q("Why is shock wave lithotripsy less effective in obesity?", "Body habitus weakens the shock waves reaching the stone", ["Obese patients make struvite stones", "Obesity dissolves fragments", "It works better in obesity"], "The shock waves lose energy as they pass through more tissue, and in obesity the stone is farther from the source and harder to target. So the stone breaks less well. Obesity does not change stone type or dissolve fragments.")
            ]
          }),
          S(64, "Shock wave lithotripsy: picture", {
            pic: "<ul><li>\"Simple\" stones too large to pass through → ultrasound shock waves crush stones → smaller pieces pass out of body in urine.</li></ul>",
            why: "<p>Big stone → crushed by shock waves → small pieces pass in urine.</p>",
            q: [
              Q("After shock wave lithotripsy, how do the pieces leave the body?", "They pass in the urine", ["They are removed with a basket", "They dissolve in the blood", "They are removed through a flank tube"], "Lithotripsy only crushes the stone into small pieces, and the patient then passes those fragments in the urine. No basket or tube removes them. That is why fragments must be small enough to travel down the ureter.")
            ]
          }),
          S(65, "Retrograde ureteroscopy (URS)", {
            pic: "<ul><li>Picture of a stone basket.</li></ul>",
            why: "<p>A scope goes up the <b>urethra, bladder and ureter</b>; a <b>laser</b> breaks the stone and a <b>stone basket</b> retrieves it. Most stones are removed painlessly; most patients become stone free.</p>",
            q: [
              Q("How is the stone reached in ureteroscopy?", "A scope passed through the urethra, bladder and ureter", ["A flank incision", "Shock waves from outside", "Open abdominal surgery"], "Ureteroscopy is retrograde, meaning a thin scope goes up through the urethra, into the bladder and then up the ureter to the stone. No skin incision is made. Shock waves from outside describe lithotripsy, and a flank incision describes PCNL."),
              Q("What tools does ureteroscopy use to break and remove a stone?", "A laser and a stone basket", ["Shock waves only", "A nephrostomy tube", "Ultrasound gel"], "In ureteroscopy a laser breaks the stone into smaller pieces, and a stone basket passed through the scope grabs and removes them. Shock waves belong to lithotripsy and a nephrostomy tube belongs to drainage or PCNL.")
            ]
          }),
          S(66, "Ureteral stents", {
            pic: "<ul><li>Drawing of a stent from kidney to bladder. A stent keeps urine draining properly from the kidneys while the ureters recover.</li></ul>",
            why: "<p>A stent may be placed after URS to prevent blockage from <b>swelling</b>. Stents are placed for urinary tract abnormalities, <b>solitary kidney</b>, ureteral injury/perforation, and residual edema.</p>",
            q: [
              Q("Why is a ureteral stent placed after ureteroscopy?", "To keep urine draining while ureteral swelling settles", ["To dissolve the stone", "To prevent pregnancy", "To deliver antibiotics"], "Ureteroscopy irritates the ureter, and the swelling afterward can block urine flow. A stent holds the ureter open so the kidney keeps draining until the swelling settles. It does not dissolve stones or deliver drugs."),
              Q("Which patient is likely to get a stent after ureteroscopy?", "A patient with a solitary kidney", ["A patient with two normal kidneys and no injury", "A patient whose stone passed", "A patient with cystitis only"], "With a solitary kidney, any blockage stops all urine output, so the deck lists it as a reason to stent after ureteroscopy. A patient with two normal kidneys and no injury may not need one. A passed stone or plain cystitis does not need a stent.")
            ]
          }),
          S(67, "Percutaneous nephrolithotomy (PCNL)", {
            pic: "<ul><li>Drawing of a nephroscope entering the kidney through the flank.</li></ul>",
            why: "<p>Small <b>flank incision</b>; a tube is placed into the kidney under ultrasound or x-ray, a nephroscope breaks and removes the stones; a drainage tube/stent may be left. Treatment of choice for <b>large stones over 2 cm</b> and <b>staghorn calculi</b>.</p>",
            q: [
              Q("Which procedure is the treatment of choice for a staghorn calculus?", "Percutaneous nephrolithotomy (PCNL)", ["Shock wave lithotripsy", "Tamsulosin (Flomax)", "Ureteroscopy for all"], "A staghorn fills much of the collecting system and is too large to break and pass, so PCNL is first line because it removes large stone burden directly through the kidney. Lithotripsy would leave too many fragments, and tamsulosin (Flomax) cannot move it."),
              Q("How does PCNL reach the stone?", "Through a small flank incision into the kidney", ["Through the urethra", "With external shock waves", "Through the mouth"], "PCNL means percutaneous, so a small flank incision is made and a tube is guided into the kidney, then a nephroscope removes or breaks the stone. That direct route is why it handles large stones. Going through the urethra is ureteroscopy."),
              Q("Above what stone size is PCNL preferred?", "2 cm", ["2 mm", "5 mm", "1 cm"], "Stones larger than 2 cm are too big for lithotripsy or ureteroscopy to clear well, so PCNL is preferred. Smaller sizes such as 5 mm or 1 cm are handled by less invasive options. The cutoff is in centimeters, not millimeters.")
            ]
          }),
          S(68, "Rules of thumb for procedures", {
            pic: "<ul><li>Picture of a staghorn-like stone.</li></ul>",
            why: "<p><b>Obstruction with infection or sepsis → urgent drainage first</b>; remove the stone later. Treat a concurrent UTI first. <b>PCNL is first line for staghorn.</b> <b>Lower pole</b> stones clear poorly (fragments must travel upward). Stones <b>10 mm or less</b> may try 4 weeks of tamsulosin, or SWL/URS if pain or infection.</p>",
            q: [
              Q("A septic patient has an obstructing stone. What comes first?", "Urgent drainage, with stone removal delayed", ["Immediate lithotripsy", "Ureteroscopy with laser right away", "Tamsulosin (Flomax) for 4 weeks"], "In sepsis with obstruction, infected urine is under pressure behind the stone, so the first step is urgent drainage with a stent or nephrostomy tube plus antibiotics. Breaking the stone now could spread bacteria into the blood. The stone is removed later once infection is controlled."),
              Q("Why are lower pole stones harder to clear?", "Fragments must travel upward to reach the renal pelvis", ["They are always uric acid", "They are too small to see", "The lower pole has no ureter"], "Fragments from a lower pole stone must travel upward against gravity to reach the renal pelvis and ureter, so they tend to stay behind. That is why lithotripsy works less well there. It has nothing to do with stone type.")
            ]
          }),
          S(69, "AUA guidelines", {
            why: "<p><b>Under 1 cm, any renal location:</b> SWL or URS. <b>1-2 cm, not lower pole:</b> SWL or URS. <b>1-2 cm, lower pole:</b> URS or PCNL (preferred). <b>Over 2 cm:</b> PCNL first line.</p>",
            q: [
              Q("A 1.5 cm stone in the lower pole of the kidney. Which procedure is preferred?", "PCNL", ["SWL", "Tamsulosin (Flomax)", "Open surgery"], "A 1-2 cm stone in the lower pole is hard to clear with lithotripsy because the fragments must climb out against gravity. The guideline prefers PCNL, which removes the stone directly. Tamsulosin (Flomax) does not help a renal stone this size."),
              Q("An 8 mm renal stone needs removal. Which options fit?", "SWL or URS", ["PCNL only", "Open surgery", "Nephrectomy"], "A renal stone under 1 cm is small enough for the less invasive options, so lithotripsy or ureteroscopy fits. PCNL is saved for bigger or lower pole stones. Open surgery and nephrectomy are far too much.")
            ]
          }),
          S(70, "Procedure by size", {
            pic: "<ul><li>Stone smaller than 1 cm: Flomax or SWL or URS. 1-2 cm: lower pole URS or PCNL; not lower pole SWL or URS. Bigger than 2 cm: PCNL.</li><li>Takeaway: save PCNL for your biggest stones, or ones that may be harder to pass (in bottom of kidney/lower pole).</li></ul>",
            why: "<p>Save PCNL for the <b>biggest</b> stones and <b>lower pole</b> stones.</p>",
            q: [
              Q("Which stones are PCNL saved for?", "The biggest stones and lower pole stones", ["Every stone under 5 mm", "Uric acid stones only", "Stones in pregnancy"], "PCNL is more invasive, so it is saved for the stones other methods handle poorly, the biggest ones and those in the lower pole where fragments do not drain. Small stones and stones in pregnancy are handled differently. Stone type does not decide it.")
            ]
          }),
          S(71, "Open stone surgery", {
            why: "<p>Rare: reserved for <b>complex</b> stones. Indications: <b>failed endoscopic removal</b>, complex <b>staghorn</b> stones, complex kidney or ureteral <b>anatomy</b>, <b>morbid obesity</b>.</p>",
            q: [
              Q("When is open stone surgery used?", "After failed endoscopic removal or with complex anatomy", ["For every staghorn stone first", "For stones under 5 mm", "Before trying tamsulosin (Flomax)"], "Open surgery is a last resort, used only after endoscopic removal has failed or when anatomy is too complex for scopes. Fewer than 1 percent of patients need it. Staghorns go to PCNL first, and small stones never need open surgery."),
              Q("Which patient factor is an indication for open stone surgery?", "Morbid obesity", ["Pregnancy", "Age under 30", "A first small stone"], "In morbid obesity, shock waves and scopes may not reach the stone well, so open surgery can become an indication when less invasive options fail. Pregnancy and young age are not indications. A first small stone is watched.")
            ]
          })
        ],
        review: [
          Q("A 25 mm renal pelvis stone. Which procedure?", "PCNL", ["SWL", "Tamsulosin (Flomax)", "Observation"], "A 25 mm stone is over 2 cm, which is too big for lithotripsy or ureteroscopy to clear. PCNL removes large stones directly through the kidney. Tamsulosin (Flomax) and observation will not move a stone this size."),
          Q("A pregnant woman has a stone that needs removal. Which procedure is contraindicated?", "Shock wave lithotripsy", ["Ureteroscopy", "Ureteral stent", "Observation"], "Shock wave lithotripsy is contraindicated in pregnancy because the shock waves could harm the fetus. Ureteroscopy and stenting can be done in pregnancy when needed. Observation is always allowed."),
          Q("A febrile patient with an obstructing stone and a positive urine culture. What is the order of care?", "Drain the kidney and treat infection, then remove the stone later", ["Remove the stone with SWL now", "Discharge with tamsulosin (Flomax)", "Wait 4 weeks for passage"], "Fever and a positive culture with a blockage mean infected urine is trapped, so the kidney is drained first and the infection treated. Breaking the stone now could push bacteria into the bloodstream. The stone is removed once the patient is well."),
          Q("A patient on warfarin with a coagulopathy needs a stone procedure. Which one should be avoided?", "Shock wave lithotripsy", ["Ureteroscopy", "Ureteral stent", "Medical expulsion therapy"], "Shock waves cause small amounts of bleeding in and around the kidney, so in a patient with a coagulopathy they can cause a serious hematoma. That makes lithotripsy contraindicated. Ureteroscopy and stenting are safer with bleeding risk.")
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
              Q("Which dietary factor raises stone risk?", "High sodium intake", ["High fluid intake", "Normal calcium intake", "Low animal protein"], "High sodium intake increases calcium loss in the urine, and more urine calcium means more calcium stones. That is why the deck lists it as a dietary risk factor. High fluid, normal calcium and low animal protein all protect."),
              Q("A patient with uric acid stones should limit which foods?", "Beer, shellfish and red meat", ["Milk and cheese", "Water and lemon juice", "Rice and potatoes"], "Uric acid comes from breaking down purines, so high-purine foods such as beer, shellfish and red meat raise urine uric acid. Limiting them lowers the chance of uric acid stones. Dairy, water and starches are not high in purines.")
            ]
          }),
          S(74, "ACP recommends to limit", {
            pic: "<ul><li>Pictures: meat (sodium, purine, makes urine acidic), chocolate (oxalate), beets (oxalate), salt (sodium), cola (fructose), nuts (oxalate), spinach (oxalate).</li></ul>",
            why: "<p>Limit <b>animal protein</b> (purines, acidifies urine), <b>oxalate foods</b> (chocolate, beets, nuts, spinach), <b>salt</b> and <b>fructose</b> (cola).</p>",
            q: [
              Q("Why does a high animal protein diet promote stones?", "It adds purines and makes the urine acidic", ["It adds oxalate only", "It makes the urine alkaline", "It dilutes the urine"], "Animal protein adds purines, which become uric acid, and it adds acid, which lowers urine pH. Uric acid is far less soluble in acidic urine, so stones form more easily. Acid urine also lowers citrate, a stone inhibitor."),
              Q("Which drink is limited because of fructose?", "Cola", ["Water", "Milk", "Lemonade without sugar"], "Cola and other sodas are high in fructose, which the deck lists as a stone risk because it raises urine calcium, oxalate and uric acid (standard teaching). Water and unsweetened lemonade are protective. Plain milk is not limited for fructose.")
            ]
          }),
          S(75, "Drink enough water", {
            pic: "<ul><li>Water pouring into a glass: Drink enough water to achieve 2 liters of urine daily.</li></ul>",
            why: "<p>Goal: enough fluid to make <b>2 liters of urine a day</b>. Diet: <b>low sodium, normal calcium, less nondairy animal protein</b>.</p>",
            q: [
              Q("What urine output goal prevents stones?", "About 2 liters of urine a day", ["About 500 mL of urine a day", "About 10 liters of urine a day", "No urine goal is used"], "Making about 2 liters of urine a day keeps the urine dilute, so stone-forming salts never reach the concentration needed to crystallize. That is the most important prevention step. Half a liter is far too little."),
              Q("Which dietary advice is correct for a calcium stone former?", "Low sodium, normal calcium, less nondairy animal protein", ["Low calcium, high sodium", "No dairy and less water", "High protein and low fluid"], "For calcium stones, low sodium lowers urine calcium, normal calcium intake binds oxalate in the gut so less is absorbed, and less animal protein lowers acid and uric acid. Cutting calcium backfires because more oxalate gets absorbed. Low fluid always raises risk.")
            ]
          }),
          S(76, "Recurrent kidney stones", {
            pic: "<ul><li>Picture of an orange 24-hour urine jug.</li></ul>",
            why: "<p>Recurrent stones warrant a <b>metabolic evaluation</b> because renal deterioration is more likely. Initial: <b>stone composition analysis</b>, <b>24-hour urine</b>, calcium, phosphorus, BUN/Cr, albumin (abnormal calcium → <b>intact PTH and vitamin D</b>); uric acid stones → <b>serum uric acid</b>.</p>",
            q: [
              Q("Which patients need a metabolic stone evaluation?", "Patients with recurrent stones", ["Everyone with one small stone", "Only children", "No one"], "Each new stone episode can scar or obstruct the kidney, so recurrent stones raise the chance of lasting kidney damage. Finding the metabolic cause lets you prevent the next one. A single small stone is usually handled with general advice."),
              Q("Which tests are part of the initial recurrent stone evaluation?", "Stone analysis and a 24-hour urine collection", ["Cystoscopy and biopsy", "Renal angiogram", "Liver panel only"], "Stone analysis tells you what the stone is made of, and a 24-hour urine shows what the urine carries too much or too little of, such as calcium, oxalate, uric acid or citrate. Together they point to the cause and the right prevention. Cystoscopy and angiograms do not explain why stones form."),
              Q("A recurrent stone former has high serum calcium. What should be checked next?", "Intact PTH and vitamin D", ["TSH and free T4", "Cortisol", "Serum lipase"], "High serum calcium in a stone former suggests primary hyperparathyroidism, where excess PTH pulls calcium from bone and raises vitamin D, flooding the urine with calcium. Checking intact PTH and vitamin D confirms the cause. Thyroid and adrenal tests do not explain hypercalcemia here.")
            ]
          }),
          S(77, "Medical prevention of stones", {
            why: "<p>Guided by <b>stone type and 24-hour urine</b>. <b>Thiazide diuretics:</b> calcium stones with <b>high urine calcium</b>. <b>Potassium citrate:</b> calcium stones with <b>low urine citrate</b>; first line for <b>uric acid and cystine</b> stones (raises urine pH). <b>Allopurinol:</b> calcium oxalate stones with <b>high urine uric acid</b>.</p>",
            q: [
              Q("Which drug prevents calcium stones in a patient with high urine calcium?", "A thiazide diuretic", ["Allopurinol (Zyloprim)", "Potassium citrate (Urocit-K)", "Furosemide (Lasix)"], "Thiazides increase calcium reabsorption in the distal tubule, so less calcium spills into the urine and fewer calcium stones form. Loop diuretics such as furosemide (Lasix) do the opposite and raise urine calcium. Allopurinol (Zyloprim) targets uric acid."),
              Q("What is first-line prevention for uric acid stones?", "Potassium citrate (Urocit-K)", ["Thiazide diuretic", "Calcium restriction", "Tamsulosin (Flomax)"], "Uric acid dissolves poorly in acidic urine, and potassium citrate (Urocit-K) alkalinizes the urine so uric acid stays dissolved. That makes it first line for uric acid stones. Thiazides and calcium restriction target calcium stones."),
              Q("How does potassium citrate (Urocit-K) prevent cystine stones?", "It raises urine pH, making cystine more soluble", ["It lowers urine calcium", "It kills bacteria", "It blocks xanthine oxidase"], "Cystine is more soluble in alkaline urine, so potassium citrate (Urocit-K), which raises urine pH, helps keep it from crystallizing. It does not kill bacteria or block xanthine oxidase, which is what allopurinol does."),
              Q("A calcium oxalate stone former has high urine uric acid. Which drug?", "Allopurinol (Zyloprim)", ["Thiazide diuretic", "Ondansetron (Zofran)", "Tamsulosin (Flomax)"], "Uric acid crystals can act as a seed that calcium oxalate builds on, so high urine uric acid feeds calcium oxalate stones. Allopurinol (Zyloprim) blocks xanthine oxidase and lowers uric acid production. Thiazides target urine calcium instead.")
            ]
          })
        ],
        review: [
          Q("A recurrent calcium stone former has a 24-hour urine with low citrate. Which drug?", "Potassium citrate (Urocit-K)", ["Allopurinol (Zyloprim)", "Thiazide diuretic", "Calcium restriction"], "Citrate binds calcium in the urine and blocks crystal growth, so low citrate leaves calcium free to form stones. Potassium citrate (Urocit-K) replaces it. Allopurinol (Zyloprim) is for high uric acid and thiazides are for high urine calcium."),
          Q("A man with gout and recurrent radiolucent stones. Which diet and drug?", "Limit purines and take potassium citrate (Urocit-K)", ["Limit calcium and take a thiazide", "Limit water and take allopurinol only", "High protein and tamsulosin (Flomax)"], "Radiolucent stones in a man with gout are uric acid stones. Limiting purines lowers uric acid production, and potassium citrate (Urocit-K) alkalinizes the urine so uric acid stays dissolved. Calcium restriction and thiazides target calcium stones, and less water raises risk."),
          Q("Why does a thiazide prevent calcium stones?", "It lowers urine calcium", ["It raises urine pH", "It lowers uric acid", "It increases urine oxalate"], "Thiazides increase calcium reabsorption in the distal tubule, so less calcium ends up in the urine. Less urine calcium means calcium salts are less likely to crystallize. They do not change urine pH or uric acid in a helpful way."),
          Q("A first-time stone former asks how to prevent another. What is the top advice?", "Drink enough to make about 2 liters of urine a day", ["Stop all dairy", "Drink less water", "Eat more salt"], "The most effective prevention for any stone type is enough fluid to make about 2 liters of urine a day, which keeps salts too dilute to crystallize. Stopping dairy raises oxalate absorption, and less water or more salt both raise risk.")
        ]
      },
      {
        id: "lo9", label: "Outline 4", title: "Disposition and follow-up",
        objective: "Describe who goes home and who is admitted, discharge instructions, and urology follow-up.",
        slides: [
          S(78, "Disposition", {
            why: "<p>Most patients with stones <b>under 6 mm without renal impairment or infection</b> go home with urology follow-up. <b>Hospitalize</b> for intractable pain, infection, worsening renal function, irregular or proximal stones, or <b>return ED visits</b> for pain.</p>",
            q: [
              Q("Which stone patient can usually go home?", "A 4 mm stone with normal kidney function and no infection", ["A stone with fever", "A stone with rising creatinine", "A stone with pain not controlled"], "A small stone with normal kidney function and no infection is likely to pass and poses little danger, so the patient can go home with urology follow-up. Fever, rising creatinine or pain that cannot be controlled are reasons to admit."),
              Q("Which is an indication to hospitalize a stone patient?", "A third ED visit for uncontrolled pain", ["A first 3 mm stone", "Mild hematuria", "Pain controlled with NSAIDs"], "Repeated ED visits for pain mean outpatient pain control is failing, which the deck lists as an indication for admission. A first small stone, mild hematuria or pain controlled with NSAIDs can be managed at home.")
            ]
          }),
          S(79, "Discharge: urinary strainer", {
            pic: "<ul><li>Picture of a urine strainer.</li></ul>",
            why: "<p>Give a <b>strainer</b> to catch passed stones for <b>analysis</b>, which helps prevention and management if stones recur. Time to passage varies by size and location.</p>",
            q: [
              Q("Why is a stone patient given a urinary strainer at discharge?", "To catch the stone for analysis to guide prevention", ["To measure urine volume", "To test for infection", "To stop the stone from passing"], "Catching the passed stone lets the lab analyze its composition, and the stone type decides prevention, such as citrate for uric acid or thiazides for high urine calcium. The strainer does not measure volume or test for infection.")
            ]
          }),
          S(80, "Return to ED instructions", {
            why: "<p>Return for <b>fever, vomiting or intractable pain</b>. Send home with an NSAID and an oral opioid for pain.</p>",
            q: [
              Q("Which symptom should send a discharged stone patient back to the ED?", "Fever", ["Seeing a small stone in the strainer", "Mild ache", "Pink urine once"], "Fever after discharge may mean infected urine trapped behind the stone, which can become sepsis, so it is a reason to return. Vomiting and uncontrolled pain are the others. Seeing the stone in the strainer is good news."),
              Q("What pain medicine is a discharged stone patient usually given?", "An NSAID plus an oral opioid", ["IV ketorolac (Toradol) at home", "No pain medicine", "Antibiotics only"], "At home the patient takes an NSAID as the mainstay and has an oral opioid for breakthrough pain, as the deck describes. IV ketorolac (Toradol) cannot be given at home. Antibiotics are only for infection.")
            ]
          }),
          S(81, "Urology follow-up", {
            why: "<p>Follow up with <b>urology within 7 days</b> to work up the cause and plan prevention. <b>Hematuria with no stone on imaging</b> also needs urology follow-up to find the cause.</p>",
            q: [
              Q("How soon should a discharged stone patient see urology?", "Within 7 days", ["Within 6 months", "Only if pain returns", "No follow-up is needed"], "Urology follow-up within 7 days lets the cause be worked up and a prevention plan set, and confirms the stone has passed. Waiting months could miss a stone that is still obstructing. Follow-up is always recommended."),
              Q("A patient has hematuria but no stone on CT. What next?", "Urology follow-up to find the cause", ["Reassurance only", "Tamsulosin (Flomax)", "Repeat CT in a year"], "Blood in the urine without a stone on CT has no explanation yet, and it can come from cancer of the bladder or kidney. So the patient needs urology follow-up to find the cause. Reassurance alone or a long wait could miss a malignancy.")
            ]
          })
        ],
        review: [
          Q("A 5 mm distal stone, normal creatinine, no fever, pain controlled. What is the disposition?", "Home with a strainer, pain medicines and urology follow-up within 7 days", ["Admit for IV antibiotics", "Emergent ureteroscopy", "Discharge with no follow-up"], "A 5 mm distal stone with normal creatinine, no fever and controlled pain is uncomplicated and likely to pass. The patient goes home with a strainer to catch the stone, pain medicines and urology follow-up within 7 days. Admission and surgery are not needed."),
          Q("A patient with a stone has rising creatinine. What is the disposition?", "Admit", ["Discharge with tamsulosin (Flomax)", "Discharge with no follow-up", "Follow up in 3 months"], "Rising creatinine means the stone is harming kidney function, which the deck lists as a reason to admit. The patient may need drainage to protect the kidney. Sending them home risks worsening injury."),
          Q("A patient with a proximal irregular stone. Why consider admission?", "Irregular and proximal stones are less likely to pass", ["They are always infected", "They always cause AKI", "They are uric acid"], "Stones that are proximal or irregular in shape are less likely to pass on their own, so they are listed reasons to consider admission or a procedure. They are not always infected or made of uric acid. Location and shape are what predict passage.")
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
              Q("In which part of pregnancy do most stones present?", "Second or third trimester", ["First trimester", "Only postpartum", "Only before conception"], "Most stones in pregnancy present in the second or third trimester, when the growing uterus and hormones slow ureteral drainage. The presentation is similar to nonpregnant patients. The first trimester is less common."),
              Q("Why is hydronephrosis on ultrasound hard to interpret in pregnancy?", "Most pregnant women have physiologic hydronephrosis", ["Ultrasound cannot see the kidney in pregnancy", "Pregnant women never get hydronephrosis", "Hydronephrosis always means a stone"], "Progesterone relaxes the ureters and the enlarging uterus compresses them, so most pregnant women have physiologic hydronephrosis, more on the right. That makes it hard to tell a stone from normal pregnancy dilation on ultrasound. Hydronephrosis alone does not prove a stone.")
            ]
          }),
          S(84, "Treatment in pregnancy", {
            why: "<p>If ultrasound is not enough, <b>low-dose CT or MRI</b> with <b>urology and OB</b> input (ACOG accepts CT in emergencies). <b>No NSAIDs.</b> <b>Narcotics</b> are most used. <b>Alpha-blockers are acceptable.</b></p>",
            q: [
              Q("Which pain medicine is avoided for renal colic in pregnancy?", "NSAIDs such as ketorolac (Toradol)", ["Opioids", "Acetaminophen (Tylenol)", "None, all are fine"], "NSAIDs such as ketorolac (Toradol) are avoided in pregnancy because they carry fetal risks, especially later in pregnancy (standard teaching). So pain must be controlled another way. Opioids and acetaminophen can be used."),
              Q("Which pain control is most used for kidney stones in pregnancy?", "Narcotics", ["Ketorolac (Toradol)", "Ibuprofen (Motrin)", "Naproxen (Aleve)"], "Since NSAIDs are avoided in pregnancy, narcotics are the main pain control for stones. Ketorolac (Toradol), ibuprofen (Motrin) and naproxen (Aleve) are all NSAIDs. Opioids are used carefully at the lowest effective dose."),
              Q("Ultrasound is unclear in a pregnant patient with a suspected stone. What next?", "Low-dose CT or MRI with urology and OB input", ["Standard CT with contrast", "Shock wave lithotripsy", "No imaging"], "When ultrasound cannot guide care, low-dose CT or MRI can be used after discussion with urology and obstetrics, as the deck and ACOG allow. Standard CT with contrast adds unnecessary exposure. Lithotripsy is contraindicated in pregnancy.")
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
          Q("A pregnant woman has a distal ureteral stone. Which medicine can help it pass?", "Tamsulosin (Flomax)", ["Ketorolac (Toradol)", "Allopurinol (Zyloprim)", "Hydrochlorothiazide (Microzide)"], "Tamsulosin (Flomax) relaxes the distal ureter to help the stone pass and is considered acceptable in pregnancy. Ketorolac (Toradol) is avoided, and allopurinol and thiazides are prevention drugs, not passage aids."),
          Q("A 26-week pregnant woman has flank pain and hematuria. What is the first imaging?", "Renal ultrasound", ["Noncontrast CT", "KUB x-ray", "IV pyelogram"], "Ultrasound avoids radiation to the fetus, so it is the first study for a pregnant woman with suspected stone. CT, KUB and pyelograms all expose the fetus to radiation. CT is only considered if ultrasound fails."),
          Q("A pregnant woman with a stone needs pain control. Which plan fits?", "Opioid analgesia, no NSAIDs", ["Ketorolac (Toradol) IV", "Ibuprofen (Motrin) around the clock", "No pain control"], "NSAIDs are avoided in pregnancy, so opioid analgesia is the plan for her pain. Leaving her untreated is not acceptable. Ketorolac (Toradol) and ibuprofen (Motrin) are both NSAIDs.")
        ]
      }
    ]
  });
})();
