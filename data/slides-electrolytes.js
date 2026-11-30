/* Electrolyte Disorders (Wireman), slide by slide. Slide text: data/slide-text-electrolytes.js (generated from
   source-material/text/electrolytes.md). Pictures: images/lytes-slides/.
   Every drug is named by generic AND brand. Question ids "electrolytes|s<slide>|<i>", "electrolytes|<lo>|r|<i>": only append. */
(function () {
  "use strict";
  var S = SlideStudy.S, Q = SlideStudy.Q;
  var QUIZ = "<p class=\"ss-note\">The deck asks this as a pop quiz and leaves the answer for class; the answer comes from the deck's own slides.</p>";
  var GED = "<p class=\"ss-note\">This slide is a blank \"Two Minute GED\" recap for class; the summary above is taken from the deck's own slides.</p>";

  SlideStudy.lecture({
    id: "electrolytes",
    title: "Electrolytes (K, Mg, Cl, Phos)",
    short: "Electrolytes",
    by: "Wireman",
    img: "images/lytes-slides/slide-{nnn}.webp",
    los: [
      {
        id: "lo1", label: "LO 1", title: "Basics: compartments, panels and units",
        objective: "Indicate the most abundant cations and anions in each fluid compartment.",
        slides: [
          S(1, "Title: Electrolyte disorders", {
            pic: "<ul><li>Photo of shelves of glass jars.</li></ul>",
            why: "<p>Four electrolytes, each the same way: generalities, then the <b>hypo</b> state, then the <b>hyper</b> state. Order: <b>potassium → magnesium → chloride → phosphate</b>.</p>"
          }),
          S(2, "Pop quiz: most abundant ECF cation", {
            html: "<ul><li>Of the following, which is the most abundant cation in the extracellular fluid?</li><li>Bicarb</li><li>Calcium</li><li>Chloride</li><li>Potassium</li><li><b>Sodium</b> ← answer</li></ul>" + QUIZ,
            why: "<p><b>Sodium</b> is the major ECF cation; <b>potassium</b> is the major ICF cation. Bicarb and chloride are anions, so they can't be the answer.</p>",
            q: [
              Q("Which is the most abundant cation in the extracellular fluid?", "Sodium", ["Potassium", "Calcium", "Chloride"], "Sodium is the main cation outside cells (slide 13)."),
              Q("Why can't chloride be the most abundant ECF cation?", "It is an anion", ["It is mostly inside cells", "It is bound to bone", "It is not measured on a BMP"], "Chloride carries a negative charge, so it is an anion.")
            ]
          }),
          S(3, "Pop quiz: intracellular fluid share", {
            html: "<ul><li>Which best describes the amount of fluid distribution in the intracellular space?</li><li>1/3 of total body fluid</li><li><b>2/3 of total body fluid</b> ← answer</li><li>20% of total body fluid</li><li>50% of total body fluid</li><li>80% of total body fluid</li></ul>" + QUIZ,
            why: "<p>ICF = <b>2/3</b> of body water; ECF = <b>1/3</b>. Inside the ECF, interstitial = 4/5 (80%) and plasma = 1/5 (20%), which is why 80% and 20% are traps.</p>",
            q: [
              Q("What share of total body fluid is intracellular?", "2/3", ["1/3", "20%", "80%"], "Two thirds of body water sits inside cells (slide 13)."),
              Q("80% is the share of which compartment?", "Interstitial fluid, as a share of the ECF", ["Intracellular fluid, as a share of total water", "Plasma, as a share of the ECF", "Total body water, as a share of weight"], "Interstitial fluid is 4/5 of the ECF, a trap answer on this quiz.")
            ]
          }),
          S(4, "Pop quiz: mild hypophosphatemia", {
            html: "<ul><li>Which of the following is the most appropriate treatment for mild hypophosphatemia?</li><li>Calcitonin</li><li>Calcitriol</li><li>Magnesium supplementation</li><li>Phosphate binders</li><li><b>Vitamin D</b> ← answer</li></ul>" + QUIZ,
            why: "<p>Mild hypophosphatemia (2.0-2.5 mg/dL): <b>treat the underlying cause</b>, such as <b>vitamin D</b> supplementation; most patients don't need phosphate replacement (slide 140). Binders would lower phosphate further.</p>",
            q: [
              Q("Which treatment fits mild hypophosphatemia best?", "Vitamin D (treat the cause)", ["Phosphate binders", "Calcitonin", "IV sodium phosphate"], "Mild cases are treated by fixing the cause, such as vitamin D deficiency (slide 140)."),
              Q("Why are phosphate binders wrong for hypophosphatemia?", "They lower phosphate absorption further", ["They raise calcium too fast", "They are only given IV", "They cause hyperkalemia"], "Binders trap gut phosphate, which would worsen a low level.")
            ]
          }),
          S(5, "Pop quiz: cause of hypochloremia", {
            html: "<ul><li>Of the following, which would most likely contribute to hypochloremia?</li><li>Spironolactone</li><li>Vitamin D deficiency</li><li>Risperdal</li><li>Hypomagnesemia</li><li><b>Bartter's syndrome</b> ← answer</li></ul>" + QUIZ,
            why: "<p><b>Bartter's syndrome</b> is one of the two genetic causes of hypochloremia (with cystic fibrosis, slide 107). Spironolactone (Aldactone) is K-sparing and is not on the hypochloremia drug list (loop and thiazide diuretics are).</p>",
            q: [
              Q("Which pop-quiz choice contributes to hypochloremia?", "Bartter's syndrome", ["Spironolactone (Aldactone)", "Vitamin D deficiency", "Risperidone (Risperdal)"], "Bartter's is a listed genetic cause of low chloride (slide 107)."),
              Q("Which two genetic diseases cause hypochloremia?", "Cystic fibrosis and Bartter's syndrome", ["Liddle and Gitelman syndromes", "Sickle cell disease and lupus", "Fanconi syndrome and myeloma"], "Both waste chloride, CF through sweat and Bartter's through the kidney.")
            ]
          }),
          S(6, "Pop quiz: ECG in hypermagnesemia", {
            html: "<ul><li>What ECG findings are most consistent with hypermagnesemia?</li><li>U wave formation</li><li>Torsades de pointes</li><li><b>Prolonged P-R interval</b> ← answer</li><li>Shortened QRS</li><li>Peak T waves</li></ul>" + QUIZ,
            why: "<p>High Mg acts like a <b>calcium-channel blocker</b>: <b>long PR</b>, wider QRS, longer QT (slide 92). U waves = low K; torsades = low Mg; peaked T = high K.</p>",
            q: [
              Q("Which ECG finding fits hypermagnesemia?", "Prolonged PR interval", ["U waves", "Peaked T waves", "Torsades de pointes"], "High magnesium slows conduction, lengthening the PR (slide 92)."),
              Q("U waves on an ECG point to which electrolyte problem?", "Hypokalemia", ["Hypermagnesemia", "Hyperkalemia", "Hyperphosphatemia"], "Flat T waves with prominent U waves are the hypokalemia hallmark (slide 41).")
            ]
          }),
          S(7, "Pop quiz: the orphan", {
            html: "<ul><li>Which of the following electrolytes is considered the \"orphan\"?</li><li>Calcium</li><li>Potassium</li><li>Chloride</li><li><b>Magnesium</b> ← answer</li><li>Phosphate</li></ul>" + QUIZ,
            why: "<p><b>Magnesium</b> is the orphan: <b>no known hormone or enzyme</b> directly adjusts its balance, and it doesn't move readily between bone/cells and the blood (slide 68).</p>",
            q: [
              Q("Which electrolyte is called \"the orphan\"?", "Magnesium", ["Phosphate", "Calcium", "Chloride"], "No hormone directly regulates magnesium (slide 68).")
            ]
          }),
          S(8, "Homeostasis", {
            pic: "<ul><li>Graphic: homeostasis as a balance.</li></ul>",
            why: "<p>The theme of the lecture: the body keeps each ion in a narrow range, and every disorder is either too much in, too little out, or a shift between compartments.</p>"
          }),
          S(9, "Topic outline", {
            pic: "<ul><li>Outline: basics, then potassium, magnesium, chloride and phosphate (each with hypo and hyper).</li></ul>",
            why: "<p>Each electrolyte follows the same chart: general info → etiology → clinical manifestations → evaluation → management.</p>"
          }),
          S(10, "Basics: cations and anions", {
            why: "<p><b>Cations (+)</b>: Ca, Mg, K, Na. <b>Anions (−)</b>: bicarbonate, chloride, phosphate, proteins. \"Hyper\" = higher serum level than normal; \"hypo\" = lower.</p>",
            q: [
              Q("Which of these is an anion?", "Phosphate", ["Magnesium", "Potassium", "Calcium"], "Phosphate carries a negative charge, like chloride and bicarbonate."),
              Q("Which of these is a cation?", "Magnesium", ["Chloride", "Bicarbonate", "Proteins"], "Magnesium is positively charged, like Ca, K and Na.")
            ]
          }),
          S(11, "Fluid distribution", {
            pic: "<ul><li>Diagram: total body water 60% of weight; intracellular fluid 2/3; extracellular fluid 1/3, split into interstitial (80%) and plasma (20%).</li></ul>",
            why: "<p>Picture three boxes: the big ICF box (2/3), then the ECF (1/3) split into interstitial fluid (4/5) and plasma (1/5).</p>",
            q: [
              Q("Plasma is what share of the extracellular fluid?", "1/5 (20%)", ["4/5 (80%)", "1/3", "2/3"], "Plasma is the small slice; interstitial fluid is the other 4/5.")
            ]
          }),
          S(12, "Electrolyte distribution", {
            pic: "<ul><li>Bar chart of ions by compartment: plasma and interstitial fluid are high in Na and Cl (plus HCO3); intracellular fluid is high in K, Mg, phosphate and protein.</li></ul>",
            why: "<p>Outside cells is salty (<b>Na + Cl</b>); inside cells is <b>K + Mg</b> balanced by <b>phosphate and proteins</b>.</p>",
            q: [
              Q("Which pair of ions dominates the intracellular fluid?", "Potassium and phosphate", ["Sodium and chloride", "Calcium and bicarbonate", "Sodium and bicarbonate"], "K is the main ICF cation and phosphate the main ICF anion.")
            ]
          }),
          S(13, "\"Normal\" balance", {
            why: "<p>Water ≈ <b>60%</b> of body weight (less with more body fat). <b>ICF (2/3)</b>: cations K, Mg; anions phosphate, proteins. <b>ECF (1/3)</b>: cation Na; anions Cl, bicarbonate.</p>",
            q: [
              Q("Roughly what percent of body weight is water?", "60%", ["40%", "75%", "33%"], "Water is about 60% of weight, lower with more body fat."),
              Q("Why does an obese person have a lower percent body water?", "Water is inversely proportional to body fat", ["Fat holds more water than muscle", "Obesity raises intracellular sodium", "Obesity expands plasma volume"], "Fat tissue holds little water, so more fat means a smaller water share."),
              Q("What are the major extracellular anions?", "Chloride and bicarbonate", ["Phosphate and proteins", "Potassium and magnesium", "Sodium and calcium"], "Phosphate and proteins are the intracellular anions instead.")
            ]
          }),
          S(14, "Draw your own diagram", {
            html: "<ul><li>Draw your own diagram of intracellular and extracellular compartments; indicate the major ions you would find in each.</li><li><b>Intracellular (2/3)</b>: K<sup>+</sup>, Mg<sup>2+</sup> | phosphate, proteins</li><li><b>Extracellular (1/3)</b>: Na<sup>+</sup> | Cl<sup>−</sup>, HCO<sub>3</sub><sup>−</sup> (interstitial 4/5, plasma 1/5)</li></ul><p class=\"ss-note\">The slide asks you to draw it; the filled-in answer comes from slide 13.</p>",
            why: "<p>Drawing it once fixes it: K and phosphate inside, Na and Cl outside.</p>",
            q: [
              Q("In your diagram, which cation goes outside the cell?", "Sodium", ["Potassium", "Magnesium", "Phosphate"], "Sodium is the one major ECF cation.")
            ]
          }),
          S(15, "Assessment: what a blood draw measures", {
            why: "<p>A serum level measures only the <b>plasma</b>, which is 1/5 of the ECF, which is 1/3 of body water. A normal serum K can hide a big total-body deficit.</p>",
            q: [
              Q("A serum electrolyte draw measures which compartment?", "Plasma", ["Intracellular fluid", "Interstitial fluid", "Total body water"], "The blood sample reflects only plasma."),
              Q("Why can serum potassium mislead about total-body potassium?", "Most potassium is inside cells, not in plasma", ["Plasma holds most body potassium", "Potassium is not measured in plasma", "Labs report potassium in mmol only"], "Plasma is a tiny slice of body water, and K lives mainly in cells.")
            ]
          }),
          S(16, "Assessment: BMP and CMP", {
            why: "<p><b>BMP</b>: Na, K, Cl, CO2/HCO3, BUN, Cr, glucose (+ calcium as the 8th). <b>CMP</b> adds albumin, total protein, AST, ALT, bilirubin, ALP. <b>Mg and phosphate are in neither</b>; order them separately.</p>",
            q: [
              Q("Which electrolytes must be ordered separately from a BMP or CMP?", "Magnesium and phosphate", ["Potassium and chloride", "Sodium and calcium", "Bicarbonate and chloride"], "Neither panel includes Mg or phosphate."),
              Q("What does a CMP add to the BMP?", "Albumin, total protein, AST, ALT, bilirubin and ALP", ["Magnesium and phosphate", "CBC and differential", "Lipase and amylase"], "The CMP adds the liver and protein tests.")
            ]
          }),
          S(17, "Assessment: units", {
            why: "<p>US labs use <b>mEq/L</b>; SI labs use <b>mmol/L</b>. The lecture uses mEq/L, and normal ranges vary a bit by lab.</p>",
            q: [
              Q("Which unit is the standard US unit for electrolytes?", "mEq/L", ["mmol/L", "mg/kg", "mOsm/kg"], "mEq/L is specific to electrolytes and used in this lecture.")
            ]
          }),
          S(18, "Assessment: urine electrolytes", {
            why: "<p>Urine levels show whether the <b>kidney</b> is appropriately wasting or holding an ion. <b>24-hour</b> = more accurate but slow; <b>spot</b> = quick but can mislead.</p>",
            q: [
              Q("What does a urine electrolyte level tell you?", "Whether the kidney is excreting or retaining the ion appropriately", ["The total-body store of the ion", "The intracellular concentration", "The plasma concentration"], "Urine levels measure the kidney's handling of the ion."),
              Q("Why use a spot urine instead of a 24-hour urine?", "A 24-hour collection is impractical", ["Spot urine is more accurate", "Spot urine measures plasma too", "24-hour urine can't measure potassium"], "The 24-hour urine is more accurate, so spot urine is the fallback.")
            ]
          }),
          S(19, "Generalities: high and low values", {
            why: "<p>High serum level = too much ion, a <b>shift out</b> of cells, or <b>fluid loss</b>. Low level = too little ion, a <b>shift in</b>, or <b>fluid gain</b>.</p>",
            q: [
              Q("Besides too much of the ion, what can raise a serum electrolyte level?", "A relative fluid loss", ["A relative fluid gain", "A shift of the ion into cells", "Increased renal excretion"], "Losing water concentrates the ions left behind."),
              Q("Which change lowers a serum electrolyte without any ion being lost?", "A relative fluid gain", ["A relative fluid loss", "A shift out of cells", "Decreased renal excretion"], "Extra water dilutes the ion.")
            ]
          }),
          S(20, "Generalities: rate of change", {
            why: "<p><b>Rapid</b> change = poorly tolerated, more symptoms; <b>slow</b> change = better tolerated. Correct an abnormality over about the <b>same time frame</b> it developed.</p>",
            q: [
              Q("What mainly determines how symptomatic an electrolyte change is?", "How fast the level changed", ["Which lab measured it", "Whether it was a BMP or CMP", "The patient's blood type"], "Rapid changes are less tolerated than slow ones."),
              Q("How fast should a chronic electrolyte abnormality be corrected?", "Over a time frame similar to how it developed", ["As fast as possible", "Always within one hour", "Only after it causes symptoms"], "Matching the correction rate to the onset avoids harm.")
            ]
          })
        ],
        review: [
          Q("A patient's plasma volume is what fraction of total body water?", "About 1/15 (1/5 of the 1/3 ECF)", ["About 1/3", "About 2/3", "About 1/5"], "Plasma is 1/5 of the ECF, which is 1/3 of total water."),
          Q("Which ion is the main intracellular cation?", "Potassium", ["Sodium", "Chloride", "Calcium"], "About 98% of body potassium is inside cells."),
          Q("You need a phosphate level along with a BMP; what do you do?", "Order phosphate separately", ["Order a CMP instead", "Phosphate is already in the BMP", "Order a CBC"], "Phosphate is not part of either panel."),
          Q("Which pair are both intracellular anions?", "Phosphate and proteins", ["Chloride and bicarbonate", "Sodium and potassium", "Chloride and phosphate"], "The ICF anions balance K and Mg inside cells.")
        ]
      },
      {
        id: "lo2", label: "LO 2-3", title: "Potassium: generalities and regulation",
        objective: "Recall the tissue type that contains most of our potassium, absorption rate of potassium in the small intestines, and describe potassium adaptation. Describe the role aldosterone, kidneys (including the nephron sites of reabsorption and excretion), and the Na+-K+-ATPase pump have in regulating potassium levels.",
        slides: [
          S(21, "Potassium", {
            why: "<p>Section divider: potassium generalities, then hypokalemia, then hyperkalemia.</p>"
          }),
          S(22, "Potassium: generalities", {
            why: "<p><b>98%</b> of K is intracellular, mostly in <b>muscle</b>. Intake <b>40-120 mEq/day</b> from fruits and vegetables; <b>90% absorbed</b> by passive diffusion, mainly in the <b>small intestine</b>. Serum <b>3.7-5.2 mEq/L</b>.</p>",
            q: [
              Q("Which tissue holds most of the body's potassium?", "Muscle", ["Bone", "Liver", "Plasma"], "About 98% of K is intracellular, mainly in muscle."),
              Q("What share of dietary potassium is absorbed in the intestine?", "90%", ["33%", "50%", "70%"], "K is absorbed by passive diffusion, about 90%, mostly in the small intestine."),
              Q("What is the deck's normal serum potassium range?", "3.7-5.2 mEq/L", ["1.5-2.5 mEq/L", "2.5-4.5 mEq/L", "97-107 mEq/L"], "The other ranges belong to Mg, phosphate and chloride.")
            ]
          }),
          S(23, "Foods high in potassium", {
            pic: "<ul><li>Table of high-potassium foods: highest in dried figs and molasses; high in dried fruits, nuts, avocados, bran, wheat germ and lima beans; also vegetables, bananas, cantaloupe, kiwis, oranges, mangos and meats.</li></ul>",
            why: "<p>Know the classic high-K foods for diet advice: <b>dried fruit (figs), avocados, bananas, potatoes, spinach, tomatoes, oranges</b>. Useful both ways: add them in hypokalemia, limit them in ESRD.</p>",
            q: [
              Q("Which food is highest in potassium on the deck's table?", "Dried figs", ["White rice", "Chicken breast", "Apples"], "Dried figs and molasses top the table."),
              Q("A patient with ESRD should limit which food?", "Avocados", ["White bread", "Egg whites", "Rice"], "Avocados are high in potassium, and ESRD patients need a low-K diet.")
            ]
          }),
          S(24, "Potassium: elimination and adaptation", {
            why: "<p><b>90%</b> leaves by the <b>kidneys</b> (rest in stool and sweat). K is <b>reabsorbed in the PCT and loop of Henle</b> and <b>excreted in the DCT</b> in exchange for Na. Kidneys can excrete up to <b>6 mEq/kg/day</b> but always waste at least <b>5 mmol/day</b>. <b>Adaptation</b>: higher intake → higher urine K.</p>",
            q: [
              Q("Where in the nephron is potassium excreted?", "Distal convoluted tubule", ["Proximal convoluted tubule", "Loop of Henle", "Glomerulus"], "K is secreted in the DCT in exchange for sodium."),
              Q("What is potassium adaptation?", "Higher intake leads to higher urinary excretion", ["Cells absorb more K with age", "The gut stops absorbing K when levels rise", "Bone stores release K slowly"], "Healthy kidneys raise K excretion to match intake."),
              Q("Why can a patient eating no potassium still become hypokalemic?", "The kidneys always waste at least some potassium", ["The gut secretes all potassium", "Cells release K into urine", "Aldosterone stops working without intake"], "The kidney loses a minimum of about 5 mmol per day.")
            ]
          }),
          S(25, "Potassium in the nephron", {
            pic: "<ul><li>Nephron diagram: K<sup>+</sup> reabsorbed back to circulation from the PCT and loop of Henle; K<sup>+</sup> secreted into the urine at the DCT and collecting duct; Bowman's capsule and glomerulus labeled.</li></ul>",
            why: "<p>Front of the nephron (PCT, LOH) <b>takes K back</b>; the back (DCT, collecting duct) <b>secretes K</b> into urine.</p>",
            q: [
              Q("Which two nephron segments reabsorb potassium?", "PCT and loop of Henle", ["DCT and collecting duct", "Glomerulus and Bowman's capsule", "Collecting duct and PCT"], "The early nephron returns K to circulation.")
            ]
          }),
          S(26, "Potassium: regulators", {
            why: "<p><b>Aldosterone</b> makes the kidney <b>keep Na and waste K</b>. The <b>Na-K-ATPase pump</b> in cell membranes controls K <b>shifts</b> between the ECF and ICF.</p>",
            q: [
              Q("What does aldosterone do to potassium?", "Increases renal potassium excretion", ["Increases renal potassium reabsorption", "Moves potassium out of cells", "Blocks gut potassium absorption"], "Aldosterone conserves sodium and wastes potassium."),
              Q("What controls shifts of potassium between ECF and ICF?", "The Na-K-ATPase pump", ["Aldosterone alone", "The loop of Henle", "Parathyroid hormone"], "The membrane pump moves K into cells.")
            ]
          }),
          S(27, "Potassium: Na-K pump animation", {
            pic: "<ul><li>Video slide: animation of the Na-K-ATPase pump.</li></ul>",
            why: "<p>The pump moves <b>3 Na out</b> and <b>2 K in</b> per ATP (standard teaching), which keeps K high inside cells and Na high outside.</p>",
            q: [
              Q("Per cycle, the Na-K-ATPase pump moves what?", "3 Na out and 2 K in", ["2 Na out and 3 K in", "3 K out and 2 Na in", "1 Na out and 1 K in"], "This standard teaching ratio keeps K high inside cells.")
            ]
          }),
          S(28, "Potassium: roles", {
            why: "<p>With Na, K regulates <b>water and acid-base balance</b>; the Na-K flux makes the <b>electrical potential</b> for nerve impulses and muscle contraction; pumping Na out <b>prevents cell edema</b>.</p>",
            q: [
              Q("Why does cell swelling follow pump failure?", "Sodium stays in the cell and water follows it", ["Potassium leaves and pulls water out", "Chloride exits the cell", "Proteins leave the cell"], "If Na isn't pumped out, water collects in the cell."),
              Q("Why do potassium problems cause arrhythmias and weakness?", "The Na-K flux sets the electrical potential of nerve and muscle", ["Potassium builds bone", "Potassium is a clotting cofactor", "Potassium carries oxygen"], "K gradients drive nerve impulses and muscle contraction.")
            ]
          }),
          S(29, "Potassium: roles (continued)", {
            why: "<p>K also helps <b>protein synthesis</b>, <b>carbohydrate metabolism</b> and converting <b>glucose to glycogen</b> for liver storage.</p>",
            q: [
              Q("Potassium helps store glucose in the liver as what?", "Glycogen", ["Fat", "Protein", "Lactate"], "K is needed to convert glucose to glycogen.")
            ]
          })
        ],
        review: [
          Q("Potassium is reabsorbed early in the nephron and excreted where?", "Distal convoluted tubule", ["Loop of Henle", "PCT", "Glomerulus"], "The DCT secretes K in exchange for Na."),
          Q("A patient with an aldosterone-producing tumor will have what potassium level?", "Low", ["High", "Normal", "Only low after meals"], "Excess aldosterone wastes potassium."),
          Q("About how much potassium do the kidneys excrete compared with the gut and sweat?", "About 90%", ["About 50%", "About 10%", "About 33%"], "Stool and sweat handle only the remaining 10%."),
          Q("Which statement about intake alone and potassium is true?", "Higher intake is matched by higher urine K in health", ["High intake always causes hyperkalemia", "Low intake alone is the most common cause of hypokalemia", "Intake does not affect urine K"], "Potassium adaptation balances intake in healthy people.")
        ]
      },
      {
        id: "lo3", label: "LO 4-9", title: "Hypokalemia",
        objective: "Analyze the role that insulin, beta-adrenergic agonists and catecholamines have on altering potassium balance. Recall the diagnostic serum values of hypokalemia. Describe the causes of hypokalemia and associated drugs. Anticipate the S/S of hypokalemia based on serum value; ECG findings and life-threatening complications. Describe the supplemental workup, including urinary potassium excretion. Develop a treatment plan for mild/moderate and severe hypokalemia, with PO and IV doses and monitoring, and explain why potassium is never given as a push.",
        slides: [
          S(30, "Hypokalemia", {
            why: "<p>Section divider.</p>"
          }),
          S(31, "Hypokalemia: definition", {
            why: "<p>K <b>&lt;3.5 mEq/L</b>; critical <b>&lt;2.5</b>. The danger: <b>arrhythmias</b>, <b>paralysis</b> (including respiratory failure) and <b>rhabdomyolysis</b>.</p>",
            q: [
              Q("What serum potassium defines hypokalemia?", "Below 3.5 mEq/L", ["Below 3.0 mEq/L", "Below 2.5 mEq/L", "Below 3.7 mEq/L"], "Hypokalemia starts under 3.5 mEq/L."),
              Q("What potassium level is critically low?", "Below 2.5 mEq/L", ["Below 3.5 mEq/L", "Below 3.0 mEq/L", "Below 1.5 mEq/L"], "Under 2.5 is the critical value.")
            ]
          }),
          S(32, "Hypokalemia: four mechanisms", {
            why: "<p>Four ways in: <b>low intake</b> (rarely alone), <b>shift into cells</b>, <b>extra-renal loss</b> (GI, sweat), <b>renal loss</b>.</p>",
            q: [
              Q("Which mechanism is rarely the only cause of hypokalemia?", "Insufficient dietary intake", ["Renal potassium loss", "GI potassium loss", "Shift into cells"], "Low intake usually only worsens another cause.")
            ]
          }),
          S(33, "Etiologies: shift into cells", {
            why: "<p>Anything that speeds the <b>Na-K pump</b> drives K into cells: <b>insulin</b>, <b>β-agonists</b> (albuterol (Ventolin/ProAir), terbutaline, dobutamine), <b>catecholamines</b> (dopamine, epinephrine, norepinephrine). <b>Alkalosis</b>: H<sup>+</sup> leaves cells, K enters; K falls <b>0.4</b> per 0.1 rise in pH.</p>",
            q: [
              Q("How do insulin and albuterol lower serum potassium?", "They speed the Na-K pump, shifting K into cells", ["They increase renal K excretion", "They block gut K absorption", "They raise aldosterone"], "Both increase Na-K-ATPase activity."),
              Q("Serum K is 4.0 and pH rises from 7.40 to 7.50; what is the expected K?", "About 3.6", ["About 3.3", "About 4.4", "About 4.7"], "K falls about 0.4 for each 0.1 rise in pH."),
              Q("Why does alkalosis lower serum potassium?", "H+ leaves cells and K+ enters to keep electroneutrality", ["Alkalosis increases aldosterone directly", "Alkalosis increases GI potassium loss", "K binds to bicarbonate in plasma"], "K moves in to replace the H+ that left.")
            ]
          }),
          S(34, "Etiologies: intake and extra-renal loss", {
            why: "<p>Low intake compounds other causes (normal 40-120 mEq/day). <b>Extra-renal loss</b>: GI tract, heavy sweating. In <b>developing countries</b> the most common cause is <b>GI loss from infectious diarrhea</b>.</p>",
            q: [
              Q("What is the most common cause of hypokalemia in developing countries?", "GI loss from infectious diarrhea", ["Diuretics", "Insulin", "Hypomagnesemia"], "Diarrheal illness is the leading extra-renal cause there."),
              Q("Heavy sweating causes which type of potassium loss?", "Extra-renal", ["Renal", "Transcellular shift", "Dilutional"], "Sweat losses are outside the kidney.")
            ]
          }),
          S(35, "Etiologies: periodic paralysis and hypothermia", {
            why: "<p><b>Hypokalemic periodic paralysis</b>: rare <b>autosomal dominant</b> disorder with sudden K drops and paralysis. <b>Hypothermia</b> drives K into cells, but <b>end-stage</b> hypothermia causes necrosis and <b>hyperkalemia</b>.</p>",
            q: [
              Q("What is the inheritance of hypokalemic periodic paralysis?", "Autosomal dominant", ["Autosomal recessive", "X-linked", "Mitochondrial"], "The deck lists it as a rare autosomal dominant disorder."),
              Q("What happens to potassium in end-stage hypothermia?", "It rises from tissue necrosis", ["It falls further into cells", "It stays normal", "It is lost in urine"], "Dying tissue releases K into the ECF.")
            ]
          }),
          S(36, "Etiologies: hypomagnesemia", {
            why: "<p>Mg is a cofactor for K uptake; low Mg opens more K channels and raises <b>urinary K loss</b>. <b>Correct Mg first</b> or K replacement won't work.</p>",
            q: [
              Q("Hypokalemia won't correct despite KCl; what should you check?", "Serum magnesium", ["Serum chloride", "Serum phosphate", "Serum calcium"], "Low Mg keeps the kidney wasting K."),
              Q("How does low magnesium worsen hypokalemia?", "It increases renal potassium loss", ["It shifts K out of cells", "It blocks aldosterone", "It increases gut K absorption"], "Low Mg leaves more K channels open in the kidney.")
            ]
          }),
          S(37, "Etiologies: drugs (MCC in the US)", {
            pic: "<ul><li>Table of drugs causing hypokalemia. <b>Transcellular shift</b>: β2 agonists (epinephrine), decongestants, bronchodilators, tocolytics, theophylline, caffeine, verapamil intoxication, chloroquine, insulin overdose. <b>Renal loss</b>: diuretics (acetazolamide, thiazides, chlorthalidone, furosemide), mineralocorticoids (fludrocortisone), high-dose glucocorticoids, high-dose antibiotics (penicillin, nafcillin), Mg-depleting drugs (aminoglycosides, cisplatin, foscarnet, amphotericin B). <b>Stool loss</b>: phenolphthalein, sodium polystyrene sulfonate.</li></ul>",
            why: "<p><b>Drugs are the most common cause in the US.</b> Group them: <b>shift</b> (β-agonists, theophylline, insulin), <b>renal loss</b> (furosemide (Lasix), HCTZ, acetazolamide (Diamox), fludrocortisone (Florinef), high-dose steroids, penicillins, Mg-wasting drugs), <b>stool loss</b> (sodium polystyrene sulfonate (Kayexalate)).</p>",
            q: [
              Q("What is the most common cause of hypokalemia in the US?", "Drugs", ["Diarrhea", "Low intake", "Genetic syndromes"], "Medications lead the US causes."),
              Q("Theophylline lowers potassium by which mechanism?", "Transcellular shift into cells", ["Renal loss", "Stool loss", "Low intake"], "The table groups theophylline with the shift drugs."),
              Q("Sodium polystyrene sulfonate (Kayexalate) lowers potassium through which route?", "Stool loss", ["Renal loss", "Shift into cells", "Sweat loss"], "It binds K in the gut so it leaves in stool.")
            ]
          }),
          S(38, "Etiologies: renal loss", {
            why: "<p><b>Loop and thiazide diuretics</b>; <b>mineralocorticoid excess</b> (Cushing = high cortisol; <b>Conn</b> = aldosterone tumor); genetic: <b>Gitelman and Bartter</b> (autosomal recessive), <b>Liddle</b> (autosomal dominant); <b>vomiting/NG suction</b>.</p>",
            q: [
              Q("Which syndrome is an aldosterone-producing tumor?", "Conn syndrome", ["Cushing syndrome", "Liddle syndrome", "Bartter syndrome"], "Conn syndrome is primary hyperaldosteronism."),
              Q("Which genetic cause of hypokalemia is autosomal dominant?", "Liddle syndrome", ["Gitelman syndrome", "Bartter syndrome", "Cystic fibrosis"], "Gitelman and Bartter are recessive; Liddle is dominant."),
              Q("A patient with weeks of vomiting has which hypokalemia category per the deck?", "Renal loss", ["Stool loss", "Low intake only", "Transcellular shift only"], "The deck lists vomiting/NG suction under increased renal loss.")
            ]
          }),
          S(39, "Clinical manifestations: below 3.0", {
            why: "<p>Usually <b>asymptomatic until K &lt;3.0</b>. Then: thirst, anorexia, N/V, <b>constipation</b>, abdominal distension, <b>muscle weakness and cramps</b>, plus symptoms of the cause.</p>",
            q: [
              Q("At what level does hypokalemia usually start causing symptoms?", "Below 3.0 mEq/L", ["Below 3.5 mEq/L", "Below 2.0 mEq/L", "Below 4.0 mEq/L"], "Most patients are asymptomatic until 3.0."),
              Q("Which GI symptom fits hypokalemia?", "Constipation", ["Diarrhea", "Hematemesis", "Melena"], "Low K weakens gut smooth muscle.")
            ]
          }),
          S(40, "Clinical manifestations: severe", {
            why: "<p><b>&lt;2.5</b>: hyporeflexia, <b>rhabdomyolysis</b>, confusion/depression. <b>&lt;2.0</b>: <b>flaccid paralysis</b> and <b>respiratory failure</b> from diaphragm weakness.</p>",
            q: [
              Q("K is 1.8 mEq/L; which complication is most feared?", "Respiratory failure from diaphragm weakness", ["Tetany", "Seizures from cerebral edema", "Hypertensive crisis"], "Below 2.0, flaccid paralysis can reach the diaphragm."),
              Q("Rhabdomyolysis appears at what potassium level?", "Below 2.5 mEq/L", ["Below 3.5 mEq/L", "Below 3.0 mEq/L", "Above 6.0 mEq/L"], "Muscle breakdown is a below-2.5 finding.")
            ]
          }),
          S(41, "Hypokalemia: ECG", {
            why: "<p>Hallmark: <b>flattened, broad T waves</b> with <b>prominent U waves</b>; may <b>prolong QT</b>; ectopic ventricular beats → <b>VT</b>. Highest risk: older patients, heart disease, antiarrhythmics such as <b>digoxin (Lanoxin)</b>.</p>",
            q: [
              Q("What is the hallmark ECG of hypokalemia?", "Flat, broad T waves with prominent U waves", ["Peaked T waves", "Prolonged PR and wide QRS", "Sine wave pattern"], "U waves are the classic low-K sign."),
              Q("Which patient with hypokalemia has the highest arrhythmia risk?", "An older patient on digoxin (Lanoxin)", ["A young athlete", "A patient on a statin", "A patient on a PPI"], "Age, heart disease and digoxin raise the risk.")
            ]
          }),
          S(42, "Hypokalemia: diagnosis", {
            why: "<p>K <b>&lt;3.5</b> makes the diagnosis. The cause is usually clear from the <b>history</b> (diarrhea, diuretic). Drugs first; if not drugs, then <b>metabolic alkalosis</b> or <b>stool loss</b>.</p>",
            q: [
              Q("If no drug explains the hypokalemia, what are the next most common causes?", "Metabolic alkalosis or diarrhea", ["Liddle or Bartter syndrome", "Hypothermia or periodic paralysis", "Low dietary intake"], "After drugs, alkalosis and stool loss lead the list."),
              Q("What is the most useful first step to find the cause of hypokalemia?", "A thorough history with medication list", ["A 24-hour urine", "A renal ultrasound", "An aldosterone level"], "The cause is usually obvious from the history.")
            ]
          }),
          S(43, "Hypokalemia: supplemental workup", {
            why: "<p><b>Urine K &lt;20</b> = appropriately low → <b>non-renal</b> cause (diarrhea). <b>Urine K &gt;40</b> = inappropriately high → <b>renal</b> cause (mineralocorticoid excess). Also: acid-base, <b>serum Mg</b>, ECG/monitoring.</p>",
            q: [
              Q("Hypokalemia with urine K of 12 mEq/L suggests what?", "A non-renal cause such as diarrhea", ["A renal cause such as Conn syndrome", "Diuretic use", "Liddle syndrome"], "A low urine K means the kidney is holding on appropriately."),
              Q("Hypokalemia with urine K of 55 mEq/L suggests what?", "A renal cause such as mineralocorticoid excess", ["Diarrhea", "Low intake", "Laxative use"], "Urine K over 40 means the kidney is wasting K.")
            ]
          }),
          S(44, "Hypokalemia: goals of treatment", {
            why: "<p>Prevent the killers (arrhythmia, paralysis, rhabdo, diaphragm weakness), <b>replace the deficit</b>, <b>fix the cause</b>: treat low Mg, and stop or lower offending drugs.</p>",
            q: [
              Q("Which step is part of correcting the underlying cause of hypokalemia?", "Treat low magnesium and stop offending drugs", ["Give calcium gluconate", "Start a K-restricted diet", "Give IV insulin"], "Fixing Mg and drugs removes the drive for K loss.")
            ]
          }),
          S(45, "Replacement: mild to moderate", {
            why: "<p><b>3.0-3.5</b> without serious signs: <b>oral</b> is safest. Raise dietary K (figs, avocados, potatoes, spinach, prunes, tomatoes, bananas) and give PO supplements. Food K is mostly <b>potassium phosphate</b>, so diuretic-induced hypokalemia needs <b>potassium chloride</b> to fix the chloride deficit too.</p>",
            q: [
              Q("K is 3.2 with no symptoms; what is the safest route of replacement?", "Oral", ["IV push", "IV infusion", "Intramuscular"], "Oral replacement is safest for mild to moderate cases."),
              Q("Why does diuretic-induced hypokalemia need potassium chloride rather than diet alone?", "It also has a chloride deficit, and food K is mostly phosphate", ["Food has no potassium", "KCl works faster IV", "Phosphate raises aldosterone"], "KCl replaces the chloride lost with the diuretic.")
            ]
          }),
          S(46, "Replacement: oral dosing", {
            why: "<p><b>10-20 mEq PO 2-4 times a day</b> (20-80 mEq/day). <b>KCl</b> (Klor-Con, K-Dur) is most used; <b>K bicarbonate</b> for <b>metabolic acidosis</b>. Rule: <b>10 mEq raises serum K by 0.1</b>. The 20 mEq tablet is a large \"horse pill\".</p>",
            q: [
              Q("K is 3.3; about how much oral potassium raises it to 3.5?", "20 mEq", ["10 mEq", "40 mEq", "80 mEq"], "Each 10 mEq raises serum K about 0.1."),
              Q("Which oral potassium fits a patient with metabolic acidosis?", "Potassium bicarbonate", ["Potassium chloride", "Potassium phosphate", "Potassium citrate IV"], "The bicarbonate form also helps the acidosis."),
              Q("What is the usual oral potassium regimen?", "10-20 mEq 2-4 times a day", ["40 mEq once a week", "100 mEq once daily", "5 mEq every hour"], "Total daily dose is 20-80 mEq.")
            ]
          }),
          S(47, "Replacement: severe", {
            why: "<p><b>K &lt;3.0</b> or serious signs: <b>IV KCl 20 mEq in 250 mL NS at 100 mL/h</b> on a pump, <b>never more than 10 mEq/h</b>; <b>continuous ECG</b>; check K <b>every 3 hours</b> until above 3.0 and symptoms resolve, then switch to the oral regimen.</p>",
            q: [
              Q("What is the maximum IV potassium rate in the deck's regimen?", "10 mEq per hour", ["20 mEq per hour", "40 mEq per hour", "5 mEq per hour"], "IV K cannot exceed 10 mEq/h."),
              Q("How often is potassium rechecked during IV replacement?", "Every 3 hours", ["Every 30 minutes", "Every 12 hours", "Once daily"], "K is checked every 3 hours until above 3.0."),
              Q("K is 2.7 with weakness and PVCs; what is the right plan?", "IV KCl on a pump with continuous ECG monitoring", ["Oral KCl 20 mEq and discharge", "IV KCl push over 2 minutes", "Calcium gluconate"], "Severe hypokalemia needs monitored IV replacement.")
            ]
          }),
          S(48, "Why so judicious?", {
            pic: "<ul><li>Photo of a lethal-injection chamber: potassium chloride is the drug used to stop the heart.</li></ul>",
            why: "<p>A rapid IV <b>bolus of potassium stops the heart</b>; that is why IV K is <b>never pushed</b>, always runs on a <b>pump</b>, and is capped at 10 mEq/h.</p>",
            q: [
              Q("Why is potassium never given as an IV push?", "A rapid bolus can cause fatal cardiac arrest", ["It burns the vein only", "It is inactivated in the blood", "It causes hypoglycemia"], "A K bolus stops the heart, which is how it is used in executions.")
            ]
          }),
          S(49, "Hypokalemia: disposition", {
            why: "<p>Severe cases are <b>admitted</b>; all need <b>PCP</b> follow-up, and possibly <b>nephrology</b> or <b>endocrinology</b>.</p>",
            q: [
              Q("Which patients with hypokalemia need admission?", "Severe cases", ["Every patient", "Only those on diuretics", "Only those with diarrhea"], "Severe hypokalemia needs IV replacement and monitoring.")
            ]
          })
        ],
        review: [
          Q("A patient on high-dose albuterol (ProAir) for asthma gets weak; what electrolyte change fits?", "Hypokalemia from shift into cells", ["Hyperkalemia from cell lysis", "Hypomagnesemia from renal loss", "Hyperchloremia"], "Beta-agonists speed the Na-K pump."),
          Q("A patient on furosemide (Lasix) has K 3.1 and Mg 1.1; what comes first?", "Correct the magnesium along with potassium", ["Give potassium only", "Stop all fluids", "Give calcium gluconate"], "Low Mg makes hypokalemia refractory."),
          Q("Hypokalemia with hypertension and high urine K suggests what?", "Mineralocorticoid excess such as Conn syndrome", ["Diarrhea", "Laxative abuse", "Low intake"], "Renal K wasting with high BP points to aldosterone excess."),
          Q("K is 2.4; which ECG finding do you expect?", "U waves", ["Peaked T waves", "Short QT", "Wide sine waves"], "U waves mark low potassium."),
          Q("What IV fluid carries the potassium in the deck's severe regimen?", "250 mL of 0.9% normal saline", ["1 L of D5W", "50 mL sterile water", "500 mL of D10"], "The regimen is 20 mEq KCl in 250 mL NS at 100 mL/h.")
        ]
      },
      {
        id: "lo4", label: "LO 4-11", title: "Hyperkalemia",
        objective: "Analyze the role that insulin, beta-adrenergic agonists and catecholamines have in hyperkalemia. Recall the diagnostic serum values of hyperkalemia. Describe the causes of hyperkalemia and associated drugs. Anticipate ECG findings and life-threatening complications based on serum value. Choose the treatment for mild/moderate and severe hyperkalemia, with doses of calcium gluconate, calcium chloride, insulin with glucose, and albuterol. Describe prevention and management in end-stage renal disease.",
        slides: [
          S(50, "Hyperkalemia", {
            why: "<p>Section divider.</p>"
          }),
          S(51, "Hyperkalemia: definition", {
            why: "<p>K <b>&gt;5.5 mEq/L</b>; critical <b>&gt;6.5</b>. Because of adaptation, <b>intake alone</b> rarely causes it unless acute; true hyperkalemia is usually <b>multifactorial</b>.</p>",
            q: [
              Q("What serum potassium defines hyperkalemia?", "Above 5.5 mEq/L", ["Above 5.0 mEq/L", "Above 6.5 mEq/L", "Above 5.2 mEq/L"], "Hyperkalemia starts above 5.5 mEq/L."),
              Q("What potassium level is critically high?", "Above 6.5 mEq/L", ["Above 5.5 mEq/L", "Above 6.0 mEq/L", "Above 7.5 mEq/L"], "Above 6.5 is the critical value."),
              Q("Why doesn't a high-potassium diet alone cause hyperkalemia in healthy people?", "Healthy kidneys raise excretion to match intake", ["The gut doesn't absorb dietary potassium", "Cells destroy excess potassium", "Aldosterone falls with intake"], "Potassium adaptation keeps levels normal.")
            ]
          }),
          S(52, "Etiologies: pseudohyperkalemia", {
            why: "<p><b>Most common cause overall</b>: <b>pseudohyperkalemia</b>. Traumatic draws (lysis), <b>tourniquet and fist clenching</b> (raises K 1-2 mEq/L), old samples, marked <b>thrombocytosis or leukocytosis</b>. Suspect it when the patient is <b>asymptomatic, the ECG is normal</b> and there is no cause.</p>",
            q: [
              Q("What is the most common cause of a high potassium result in the general population?", "Pseudohyperkalemia", ["Renal failure", "ACE inhibitors", "Metabolic acidosis"], "Spurious results from the blood draw lead the list."),
              Q("K is 6.1 in a well patient with a normal ECG after a difficult draw; next step?", "Repeat the potassium", ["Give calcium gluconate", "Start dialysis", "Give insulin and glucose"], "This picture suggests pseudohyperkalemia."),
              Q("How much can fist clenching with a tourniquet raise potassium?", "1-2 mEq/L", ["0.1 mEq/L", "3-4 mEq/L", "5 mEq/L"], "Forearm muscle releases K during clenching.")
            ]
          }),
          S(53, "Etiologies: shift out of cells", {
            pic: "<ul><li>Graph: plasma potassium rising after a glucose load in diabetics (insulin deficiency), not in nondiabetics.</li></ul>",
            why: "<p><b>Metabolic acidosis</b>: H<sup>+</sup> into cells, K out; K rises <b>0.7</b> per 0.1 drop in pH. Also tissue breakdown and exercise, <b>beta-blockers</b>, <b>insulin deficiency/hyperglycemia</b>, <b>digitalis</b> (digoxin (Lanoxin)), hyperkalemic periodic paralysis, transfusions.</p>",
            q: [
              Q("K is 4.5 and pH falls from 7.40 to 7.30; what is the expected K?", "About 5.2", ["About 4.9", "About 5.9", "About 3.8"], "K rises about 0.7 for every 0.1 drop in pH."),
              Q("Which drug class shifts potassium out of cells?", "Beta-blockers", ["Beta-agonists", "Loop diuretics", "Thiazides"], "Blocking beta receptors slows K uptake into cells."),
              Q("Why does a diabetic in DKA have high serum K despite total-body depletion?", "Insulin deficiency and acidosis shift K out of cells", ["The kidneys hold K in DKA", "Glucose contains potassium", "Ketones release K from bone"], "No insulin means K stays outside cells.")
            ]
          }),
          S(54, "Etiologies: potassium load", {
            why: "<p>Supplements (\"self-treating\" cramps), <b>IV K</b>, <b>aged blood</b>, hemolysis, <b>tumor lysis syndrome</b> from chemotherapy.</p>",
            q: [
              Q("A lymphoma patient starts chemotherapy and K rises to 6.8; what is the cause?", "Tumor lysis syndrome", ["Pseudohyperkalemia", "Hypoaldosteronism", "Beta-agonist use"], "Cell lysis releases intracellular potassium."),
              Q("Which transfusion product raises potassium most?", "Aged stored blood", ["Fresh frozen plasma", "Albumin", "Platelets from one donor"], "Stored red cells leak K over time.")
            ]
          }),
          S(55, "Etiologies: less excretion", {
            why: "<p><b>Renal failure (AKI/CKD)</b> = most common cause of <b>true</b> hyperkalemia. <b>Hypoaldosteronism</b> and drugs: K-sparing diuretics (spironolactone (Aldactone), eplerenone (Inspra), amiloride (Midamor), triamterene (Dyrenium)), <b>NSAIDs</b>, <b>trimethoprim</b> (TMP-SMX: Bactrim, Septra), <b>ACEi/ARBs</b>, chronic <b>heparin</b>, adrenal insufficiency; also lupus, sickle cell.</p>",
            q: [
              Q("What is the most common cause of true hyperkalemia?", "Renal failure", ["Pseudohyperkalemia", "High-K diet", "Beta-blockers"], "Failing kidneys can't excrete potassium."),
              Q("Which antibiotic can raise potassium?", "Trimethoprim-sulfamethoxazole (Bactrim)", ["Nitrofurantoin (Macrobid)", "Cephalexin (Keflex)", "Penicillin"], "Trimethoprim acts like a potassium-sparing diuretic."),
              Q("Which of these drugs does NOT raise potassium?", "Furosemide (Lasix)", ["Spironolactone (Aldactone)", "Lisinopril (Zestril)", "Ibuprofen (Motrin)"], "Loop diuretics waste potassium.")
            ]
          }),
          S(56, "Hyperkalemia: clinical manifestations", {
            why: "<p>Usually <b>asymptomatic until 6.0</b>. Then <b>paresthesia</b>, <b>ascending weakness or paralysis</b>, <b>arrhythmias</b>, plus signs of the cause.</p>",
            q: [
              Q("At what level does hyperkalemia usually start causing symptoms?", "6.0 mEq/L", ["5.5 mEq/L", "5.0 mEq/L", "7.5 mEq/L"], "Most patients are asymptomatic until 6.0."),
              Q("Which weakness pattern fits hyperkalemia?", "Ascending muscle weakness", ["Descending paralysis", "Proximal weakness only", "Facial weakness only"], "High K causes ascending weakness or paralysis.")
            ]
          }),
          S(57, "Hyperkalemia: ECG ladder", {
            pic: "<ul><li>ECG ladder by potassium: &lt;2.5 flat T and U wave; 3.5-5.5 normal; &gt;6.0 peaked T waves; &gt;7.5 prolonged PR and widened QRS; &gt;9.0 idioventricular rhythm and sine wave; then VF and asystole.</li></ul>",
            why: "<p>Climb the ladder: <b>&gt;6.0 peaked T</b> → <b>&gt;7.5 long PR, wide QRS</b> → <b>&gt;9.0 sine wave</b> → <b>VF / asystole</b>.</p>",
            q: [
              Q("What is the first ECG change of hyperkalemia?", "Peaked T waves", ["Wide QRS", "Sine wave", "U waves"], "Peaked T waves appear above 6.0."),
              Q("At what potassium do PR prolongation and QRS widening appear?", "Above 7.5 mEq/L", ["Above 6.0 mEq/L", "Above 9.0 mEq/L", "Above 5.5 mEq/L"], "The ladder places them above 7.5."),
              Q("A sine-wave pattern suggests potassium above what level?", "9.0 mEq/L", ["6.0 mEq/L", "7.5 mEq/L", "5.5 mEq/L"], "Sine waves come just before VF.")
            ]
          }),
          S(58, "Hyperkalemia: diagnosis", {
            why: "<p>K <b>&gt;5.5</b> makes the diagnosis. Then <b>repeat K</b> (rule out pseudohyperkalemia), <b>CBC</b> (platelets, WBC, hemolysis), <b>ECG</b>, thorough H&P.</p>",
            q: [
              Q("Why order a CBC in hyperkalemia?", "To look for thrombocytosis, leukocytosis or hemolysis", ["To measure potassium in cells", "To check aldosterone", "To check renal function"], "These cause pseudohyperkalemia.")
            ]
          }),
          S(59, "Treatment: urgency", {
            why: "<p><b>Mild-moderate</b>: 5.5-6.5 with <b>no</b> symptoms, ECG changes or expected rise. <b>Severe</b>: <b>&gt;6.5</b>, symptoms, <b>ECG changes</b>, or a rise expected (rhabdo, crush injury, large K ingestion).</p>",
            q: [
              Q("K is 6.0 with peaked T waves; how severe is it?", "Severe", ["Mild-moderate", "Pseudohyperkalemia", "Normal"], "Any ECG change makes it severe regardless of the number."),
              Q("K is 6.2 in a crush-injury patient with a normal ECG; how is it classified?", "Severe, because a further rise is expected", ["Mild-moderate", "Spurious", "Chronic"], "Ongoing release from crushed muscle makes it severe.")
            ]
          }),
          S(60, "Severe: pillar 1, stabilize the heart", {
            why: "<p>First, <b>calcium</b> stabilizes the cardiac membrane: <b>calcium gluconate 10% 30 mL over 10 min</b>, or <b>calcium chloride 10% 10 mL over 10 min</b> (more potent, needs a <b>central line</b>).</p>",
            q: [
              Q("What is the first drug for hyperkalemia with ECG changes?", "IV calcium", ["Insulin with glucose", "Furosemide (Lasix)", "Patiromer (Veltassa)"], "Calcium protects the heart within minutes."),
              Q("What is the deck's calcium gluconate dose?", "10% solution, 30 mL over 10 minutes", ["10% solution, 10 mL push", "50% solution, 50 mL", "1 g over 24 hours"], "Calcium gluconate 10% 30 mL is given over 10 minutes."),
              Q("Why does calcium chloride need a central line?", "It is more potent and irritating to veins", ["It is less effective", "It is given orally", "It contains potassium"], "Calcium chloride is stronger and harsh on peripheral veins.")
            ]
          }),
          S(61, "Severe: pillar 2, shift into cells", {
            why: "<p><b>Insulin + glucose</b>: regular insulin (Humulin R) <b>10 units in 500 mL D10 over 60 min</b>, or <b>10 units IV bolus + 1 amp D50</b> (25 g). <b>Albuterol 10 mg nebulized</b>. <b>Sodium bicarbonate</b> slow IV, never alone, best with metabolic acidosis.</p>",
            q: [
              Q("What is the deck's albuterol dose for hyperkalemia?", "10 mg nebulized", ["2.5 mg nebulized", "90 mcg inhaler, 2 puffs", "10 mg IV"], "Hyperkalemia uses a high nebulized dose."),
              Q("Why is dextrose given with insulin for hyperkalemia?", "To prevent hypoglycemia", ["To push potassium into cells", "To stabilize the heart", "To raise calcium"], "Insulin shifts K, and glucose keeps sugar from dropping."),
              Q("Which shift therapy should never be used alone?", "Sodium bicarbonate", ["Insulin with glucose", "Albuterol", "Calcium gluconate"], "Bicarbonate is an add-on, mainly with acidosis.")
            ]
          }),
          S(62, "Severe: pillar 3, remove potassium", {
            why: "<p>Get K out of the body: <b>IV furosemide (Lasix) 40-160 mg</b>, a <b>GI cation exchanger</b> (patiromer (Veltassa)) that trades K for other cations in the gut, and <b>dialysis</b>, especially with kidney disease.</p>",
            q: [
              Q("Which therapy actually removes potassium from the body?", "Patiromer (Veltassa)", ["Calcium gluconate", "Insulin with glucose", "Albuterol"], "Calcium and shift drugs don't lower total-body K."),
              Q("A dialysis patient has K 7.2 with a wide QRS; what is the definitive removal step?", "Hemodialysis", ["Oral potassium binder only", "Albuterol only", "Low-potassium diet"], "Dialysis removes K fastest in kidney failure.")
            ]
          }),
          S(63, "Mild to moderate treatment", {
            why: "<p>One or more: <b>dialysis</b> if severe renal impairment, <b>low-K diet</b>, <b>fix the cause</b> (stop TMP-SMX (Septra)), loop or thiazide diuretic, GI cation exchanger (patiromer (Veltassa)).</p>",
            q: [
              Q("K is 5.8 with a normal ECG in a patient just started on Bactrim; best plan?", "Stop the trimethoprim-sulfamethoxazole and recheck", ["Give calcium gluconate", "Start emergency dialysis", "Give insulin and D50"], "Mild hyperkalemia is managed by fixing the cause.")
            ]
          }),
          S(64, "Hyperkalemia: prevention", {
            why: "<p>Check labs <b>within 1 week</b> of starting or raising K-raising drugs (ACEi, ARB). In <b>ESRD</b>: <b>low-K diet</b>, <b>avoid fasting</b> (if NPO, give <b>IV dextrose</b>), use K-raising drugs cautiously.</p>",
            q: [
              Q("When should potassium be checked after starting lisinopril (Zestril)?", "Within one week", ["After six months", "Only if symptoms develop", "At the next annual visit"], "Labs are due within a week of starting or increasing the dose."),
              Q("Why give IV dextrose to an NPO dialysis patient?", "Fasting lowers insulin and lets potassium shift out of cells", ["Dextrose contains potassium binders", "Dextrose replaces lost calcium", "Fasting raises aldosterone"], "Glucose triggers insulin, which holds K inside cells.")
            ]
          }),
          S(65, "Two Minute GED: potassium", {
            html: "<ul><li><b>Hypokalemia</b> (&lt;3.5): drugs = MCC in US; shift (insulin, β-agonists, alkalosis), GI loss, renal loss (diuretics, Conn, Gitelman/Bartter/Liddle), low Mg. Symptoms below 3.0; U waves. Urine K &lt;20 non-renal, &gt;40 renal. PO KCl 10-20 mEq 2-4×/day (10 mEq ≈ +0.1); severe IV ≤10 mEq/h on ECG; fix Mg.</li><li><b>Hyperkalemia</b> (&gt;5.5): pseudo = MCC overall; renal failure = MCC of true; acidosis, drugs (K-sparing, NSAIDs, TMP, ACEi/ARB, heparin). Peaked T → long PR/wide QRS → sine → VF. Calcium → insulin/glucose, albuterol 10 mg → furosemide, patiromer, dialysis.</li></ul>" + GED,
            why: "<p>Say it out loud in two minutes: definition, top cause, ECG, treatment for each.</p>",
            q: [
              Q("In the potassium recap, what is the order of the three pillars for severe hyperkalemia?", "Stabilize with calcium, shift into cells, remove from body", ["Remove, shift, stabilize", "Shift, stabilize, remove", "Dialysis, then calcium, then diet"], "Protect the heart first, then lower the level.")
            ]
          })
        ],
        review: [
          Q("K is 7.0 with peaked T waves in a patient with CKD; what is given first?", "Calcium gluconate 10% 30 mL over 10 minutes", ["Patiromer (Veltassa)", "Furosemide (Lasix) 40 mg", "A low-potassium diet"], "Cardiac membrane stabilization comes first."),
          Q("Which pairing of pH change and potassium change is correct?", "pH falls 0.1, K rises 0.7", ["pH falls 0.1, K rises 0.4", "pH rises 0.1, K falls 0.7", "pH rises 0.1, K rises 0.4"], "Acidosis raises K 0.7 per 0.1; alkalosis lowers it 0.4 per 0.1."),
          Q("Which drug combination puts an older CKD patient at highest hyperkalemia risk?", "Lisinopril (Zestril) plus spironolactone (Aldactone)", ["Furosemide (Lasix) plus HCTZ", "Albuterol plus insulin", "Metformin plus atorvastatin"], "ACEi plus a K-sparing diuretic both hold K."),
          Q("How fast does calcium work compared with insulin for hyperkalemia?", "Calcium protects the heart but does not lower K", ["Calcium lowers K faster than insulin", "Calcium removes K in the stool", "Calcium and insulin do the same thing"], "Calcium only stabilizes the membrane; insulin lowers the level."),
          Q("Which finding points to pseudohyperkalemia instead of true hyperkalemia?", "A normal ECG in an asymptomatic patient with no cause", ["Peaked T waves", "Renal failure", "Recent ACE inhibitor"], "These three clues make a spurious result likely.")
        ]
      },
      {
        id: "lo5", label: "LO 12-13", title: "Magnesium: the orphan, sources and regulators",
        objective: "Differentiate magnesium from the electrolytes based on the ability to regulate abnormal levels (\"the orphan\") and describe the regulators of magnesium (kidney and skeletal system). Describe the major source of magnesium intake.",
        slides: [
          S(66, "Magnesium", {
            pic: "<ul><li>Section divider with a torsades de pointes rhythm strip.</li></ul>",
            why: "<p>The strip is a hint: <b>torsades</b> is the classic arrhythmia of low magnesium.</p>",
            q: [
              Q("Which rhythm is linked to low magnesium?", "Torsades de pointes", ["Atrial flutter", "Sinus bradycardia", "Sine wave"], "Low Mg prolongs the QT and triggers torsades.")
            ]
          }),
          S(67, "Magnesium: generalities", {
            why: "<p>Intake ≈ <b>360 mg/day</b>, about <b>1/3 absorbed</b> in the small intestine. Body has <b>25 g</b>, almost all intracellular: <b>&lt;1% in serum</b>, <b>60% in bone</b>, rest in soft tissue. Serum <b>1.5-2.5 mEq/L</b>.</p>",
            q: [
              Q("What share of body magnesium is in the serum?", "Less than 1%", ["About 10%", "About 60%", "About 33%"], "A serum Mg reflects a tiny fraction of body stores."),
              Q("Where is most body magnesium stored?", "Bone (about 60%)", ["Plasma", "Liver", "Red blood cells"], "Bone holds about 60%, the rest is in soft tissue."),
              Q("What is the deck's normal serum magnesium?", "1.5-2.5 mEq/L", ["3.7-5.2 mEq/L", "2.5-4.5 mg/dL", "0.5-1.0 mEq/L"], "Mg runs 1.5-2.5 mEq/L.")
            ]
          }),
          S(68, "Magnesium: the orphan", {
            why: "<p>No known <b>hormone or enzyme</b> directly adjusts Mg, and it isn't readily exchanged between bone/cells and blood. A <b>negative</b> balance stays in the ECF (bone takes <b>weeks</b> to refill it); a <b>positive</b> balance (kidney failure) stays in the ECF too.</p>",
            q: [
              Q("Why is magnesium called the orphan?", "No hormone or enzyme directly regulates it", ["It has no role in the body", "It is only in bone", "It is not measured in labs"], "Mg has no regulating hormone like PTH or aldosterone."),
              Q("How long do bone stores take to correct a low serum magnesium?", "Several weeks", ["Minutes", "A few hours", "One day"], "Mg moves slowly out of bone.")
            ]
          }),
          S(69, "Magnesium: sources and roles", {
            why: "<p>Source: <b>fiber foods</b>: nuts, seeds, <b>green leafy vegetables</b>, legumes, fortified cereal. Cofactor in <b>300+ enzymes</b>: protein synthesis, neuromuscular function, glucose control, Ca and K transport, coagulation/platelets, bone formation.</p>",
            q: [
              Q("Which foods are the main magnesium sources?", "Nuts, seeds, green leafy vegetables and legumes", ["Canned goods and salty snacks", "Soda and processed meats", "Dairy only"], "Mg comes with dietary fiber."),
              Q("Magnesium is a cofactor in about how many enzyme systems?", "Over 300", ["About 10", "About 50", "Over 3000"], "Mg supports 300+ enzyme systems.")
            ]
          }),
          S(70, "Magnesium: regulators", {
            why: "<p>Mainly the <b>kidneys</b>: excrete ≈ <b>120 mg/day</b> and reabsorb Mg mostly in the <b>loop of Henle (70%)</b>, the rest in the PCT and DCT. <b>Bone</b> adjusts too, but slowly.</p>",
            q: [
              Q("Where in the nephron is most magnesium reabsorbed?", "Loop of Henle", ["Proximal convoluted tubule", "Distal convoluted tubule", "Collecting duct"], "About 70% of Mg is reabsorbed in the loop of Henle."),
              Q("Why do loop diuretics cause hypomagnesemia?", "They act where most magnesium is reabsorbed", ["They block gut Mg absorption", "They push Mg into bone", "They raise PTH"], "Blocking the loop of Henle wastes Mg in urine.")
            ]
          })
        ],
        review: [
          Q("Which two organs regulate magnesium?", "Kidneys and skeletal system", ["Parathyroid and kidney", "Adrenal and liver", "Gut and pancreas"], "No hormone controls Mg; the kidney and bone do."),
          Q("About what share of dietary magnesium is absorbed?", "About one third", ["About 90%", "About 10%", "About two thirds"], "Mg absorption is low compared with potassium's 90%."),
          Q("A patient with kidney failure gains magnesium; where does it stay?", "In the ECF, not readily moved into bone", ["It moves quickly into bone", "It is excreted in stool", "It is stored in the liver"], "A positive Mg balance stays in the circulation.")
        ]
      },
      {
        id: "lo6", label: "LO 14-21", title: "Hypomagnesemia",
        objective: "Recall the diagnostic serum values of hypomagnesemia. Describe the etiologies and associated drugs. Describe the correlation of hypomagnesemia with parathyroid hormone and hypokalemia. Correlate history, physical exam, ECG, and lab findings to diagnose hypomagnesemia and identify the most likely etiology. Choose a treatment plan for mild hypomagnesemia; for severe, compare dosing in unstable versus stable patients. Explain the risks in compromised renal function and the role of potassium-sparing diuretics.",
        slides: [
          S(71, "Hypomagnesemia", {
            why: "<p>Section divider.</p>"
          }),
          S(72, "Hypomagnesemia: definition", {
            why: "<p>Mg <b>&lt;1.5 mEq/L</b>; critical <b>&lt;0.5</b>. Suspect it with risk factors (<b>alcohol</b>, loop/thiazide diuretics, chronic diarrhea, <b>PPI</b>) or with unexplained <b>hypocalcemia</b>, <b>refractory hypokalemia</b>, neuromuscular signs, ventricular arrhythmias.</p>",
            q: [
              Q("What serum magnesium defines hypomagnesemia?", "Below 1.5 mEq/L", ["Below 2.5 mEq/L", "Below 0.5 mEq/L", "Below 3.5 mEq/L"], "Hypomagnesemia starts under 1.5 mEq/L."),
              Q("What magnesium level is critically low?", "Below 0.5 mEq/L", ["Below 1.5 mEq/L", "Below 1.0 mEq/L", "Below 0.8 mEq/L"], "Under 0.5 is the critical value."),
              Q("Which lab clue should make you check magnesium?", "Hypokalemia that won't correct", ["High sodium", "High chloride", "High phosphate"], "Refractory hypokalemia is a classic sign of low Mg.")
            ]
          }),
          S(73, "Etiologies: alcohol and malabsorption", {
            why: "<p><b>Chronic alcoholism</b>: poor nutrition, vomiting/diarrhea, steatorrhea from pancreatitis, renal Mg wasting, phosphate and vitamin D depletion, ketoacidosis, secondary hyperaldosteronism. <b>Chronic diarrhea/fat malabsorption</b>: Crohn's, celiac, enteritis, small bowel resection.</p>",
            q: [
              Q("Which patient is the classic setup for hypomagnesemia?", "Chronic alcohol use", ["Marathon runner on no drugs", "Patient on spironolactone", "Patient in kidney failure"], "Alcohol causes Mg loss in many ways."),
              Q("Which GI condition causes hypomagnesemia?", "Crohn's disease", ["GERD", "Hemorrhoids", "Appendicitis"], "Chronic diarrhea and malabsorption lose Mg in stool.")
            ]
          }),
          S(74, "Etiologies: diabetes and the elderly", {
            why: "<p><b>Diabetes</b>: glucose in the tubule raises urine output and Mg loss. <b>Elderly</b>: less intake, less gut absorption, more renal excretion with age.</p>",
            q: [
              Q("How does uncontrolled diabetes lower magnesium?", "Glucose in the tubule raises urine output and Mg loss", ["Insulin pushes Mg into bone", "Diabetes blocks gut Mg absorption", "Ketones bind Mg in the blood"], "The osmotic diuresis carries Mg out."),
              Q("Why are older adults prone to hypomagnesemia?", "Lower intake and absorption, higher renal excretion", ["Bones release too much Mg", "They have more aldosterone", "Their kidneys hold Mg"], "Age reduces Mg in and increases Mg out.")
            ]
          }),
          S(75, "Etiologies: drugs", {
            why: "<p><b>PPIs</b> (omeprazole (Prilosec)) used <b>&gt;1 year</b>, <b>loop and thiazide diuretics</b>, <b>aminoglycosides</b> (gentamicin), <b>amphotericin B</b> (AmBisome), <b>cisplatin</b> (Platinol), <b>cyclosporine</b> (Sandimmune, Neoral).</p>",
            q: [
              Q("Which long-term drug can cause hypomagnesemia after more than a year?", "Omeprazole (Prilosec)", ["Spironolactone (Aldactone)", "Lisinopril (Zestril)", "Metoprolol (Lopressor)"], "Chronic PPI use lowers magnesium."),
              Q("Which chemotherapy drug causes hypomagnesemia?", "Cisplatin (Platinol)", ["Tamoxifen (Nolvadex)", "Methotrexate (Trexall)", "Leuprolide (Lupron)"], "Cisplatin causes renal Mg wasting."),
              Q("Which transplant drug causes hypomagnesemia?", "Cyclosporine (Neoral)", ["Prednisone (Deltasone)", "Mycophenolate (CellCept)", "Azathioprine (Imuran)"], "Cyclosporine is on the deck's drug list.")
            ]
          }),
          S(76, "Hypomagnesemia and PTH", {
            why: "<p>Low Mg causes <b>PTH resistance</b>, and in prolonged severe cases <b>less PTH secretion</b> → low vitamin D and <b>hypocalcemia</b> that <b>won't correct until Mg is fixed</b>.</p>",
            q: [
              Q("Why doesn't calcium replacement fix hypocalcemia in severe hypomagnesemia?", "Low Mg blocks PTH release and action", ["Calcium binds to magnesium in the gut", "Low Mg raises calcitonin", "Low Mg increases calcium in bone"], "PTH can't work until Mg is normal."),
              Q("A patient has low calcium, low Mg and a low PTH; what should be corrected first?", "Magnesium", ["Calcium", "Vitamin D", "Phosphate"], "The hypocalcemia is refractory until Mg is normalized.")
            ]
          }),
          S(77, "Hypomagnesemia and hypokalemia", {
            why: "<p>Shared causes (loop diuretics), and low Mg <b>directly raises renal K loss</b>: hypokalemia stays <b>refractory until Mg is fixed</b>.</p>",
            q: [
              Q("How does hypomagnesemia cause hypokalemia?", "It increases renal potassium excretion", ["It shifts potassium into bone", "It blocks potassium absorption in the gut", "It decreases aldosterone"], "Low Mg makes the kidney waste K.")
            ]
          }),
          S(78, "Hypomagnesemia: clinical manifestations", {
            why: "<p>Hard to pin on Mg alone (usually with low Ca and/or K). Anorexia, N/V, fatigue, weakness; <b>numbness, tingling</b>; <b>muscle cramps and contractions</b>; <b>seizures</b>, personality change; <b>arrhythmias</b> and coronary spasm; ECG <b>torsades</b>.</p>",
            q: [
              Q("Why are symptoms hard to pin on hypomagnesemia alone?", "Low calcium and potassium usually occur with it", ["Magnesium has no effect on nerves", "Symptoms only occur above 2.5", "It never causes symptoms"], "Its signs overlap with the other deficits."),
              Q("Which neurologic sign fits hypomagnesemia?", "Seizures", ["Absent reflexes", "Flaccid paralysis", "Somnolence"], "Low Mg makes nerves irritable; high Mg depresses them.")
            ]
          }),
          S(79, "Hypomagnesemia: workup", {
            why: "<p>Serum Mg and other lytes (<b>Ca often low</b>), kidney function, <b>24-hour urine Mg</b> (<b>&gt;30 mg/day = renal wasting</b>), <b>PTH (often suppressed)</b>, vitamin D (often low), H&P, ECG.</p>",
            q: [
              Q("A 24-hour urine magnesium of 60 mg/day in a hypomagnesemic patient means what?", "Renal magnesium wasting", ["Appropriate renal conservation", "GI loss of magnesium", "Low dietary intake"], "Above 30 mg/day the kidney is losing Mg inappropriately."),
              Q("What PTH level is typical in hypomagnesemia?", "Low (suppressed)", ["Very high", "Normal", "Only high at night"], "Low Mg suppresses PTH secretion.")
            ]
          }),
          S(80, "Hypomagnesemia: ECG", {
            pic: "<ul><li>Rhythm strip of torsades de pointes: polymorphic VT twisting around the baseline.</li></ul>",
            why: "<p>Looks like low K / low Ca: <b>long QT</b>. <b>Torsades de pointes</b> = polymorphic VT \"twisting about a point\" with a long QT; it can degenerate into <b>VF</b>.</p>",
            q: [
              Q("What is torsades de pointes?", "Polymorphic VT with a long QT", ["Monomorphic VT", "Atrial fibrillation with a long QT", "Sinus tachycardia"], "The QRS twists around the baseline."),
              Q("What can torsades degenerate into?", "Ventricular fibrillation", ["Atrial flutter", "First-degree block", "Sinus rhythm"], "Torsades can collapse into VF.")
            ]
          }),
          S(81, "Treatment: mild outpatient", {
            why: "<p><b>Mild (0.8-1.4)</b>, chronic, asymptomatic: <b>240-1000 mg elemental Mg PO per day</b> in divided doses: <b>Slo-Mag</b>, <b>Mag-Delay</b>, <b>magnesium oxide (Mag-Ox)</b>; <b>sustained-release preferred</b>.</p>",
            q: [
              Q("Mg is 1.2 in an asymptomatic outpatient; what is the plan?", "Oral elemental magnesium 240-1000 mg per day in divided doses", ["IV magnesium sulfate 2 g push", "Calcium gluconate", "No treatment"], "Mild chronic cases are treated orally."),
              Q("Which oral magnesium form is preferred?", "Sustained-release (Slo-Mag)", ["Immediate-release only", "Magnesium citrate laxative", "Epsom salt"], "Sustained release causes less diarrhea and is preferred.")
            ]
          }),
          S(82, "Treatment: severe", {
            why: "<p><b>Severe (&lt;0.8)</b> or symptomatic (<b>tetany, arrhythmia, seizure</b>): ER/admission, <b>continuous cardiac monitoring</b>, then decide <b>stable vs unstable</b>.</p>",
            q: [
              Q("What Mg level defines severe hypomagnesemia in the treatment slides?", "Below 0.8 mEq/L", ["Below 1.5 mEq/L", "Below 1.4 mEq/L", "Below 0.2 mEq/L"], "Severe is under 0.8 or symptomatic.")
            ]
          }),
          S(83, "Treatment: unstable vs stable", {
            why: "<p><b>Unstable (torsades)</b>: <b>1-2 g MgSO4 IV in 10 mL dextrose over 2-15 min</b>. <b>Stable</b>: <b>1-2 g in 50-100 mL D5W or NS over 5-60 min</b>. Then <b>4-8 g over 12-24 h</b>, repeated until Mg &gt;0.8.</p>",
            q: [
              Q("A patient in torsades has Mg 0.6; what is given?", "1-2 g magnesium sulfate IV over 2-15 minutes", ["1-2 g magnesium sulfate over 60 minutes", "Oral magnesium oxide", "Calcium chloride"], "Unstable patients get the fast small-volume dose."),
              Q("How is magnesium given to a stable patient with Mg 0.7?", "1-2 g in 50-100 mL over 5-60 minutes", ["1-2 g in 10 mL over 2 minutes", "10 g IV push", "Oral only"], "Stable patients get the slower dilute dose."),
              Q("What follows the initial magnesium dose?", "4-8 g magnesium sulfate over 12-24 hours", ["Nothing more", "Oral calcium", "Dialysis"], "The infusion refills stores until Mg is above 0.8.")
            ]
          }),
          S(84, "Treatment: renal failure caution", {
            why: "<p>Normal kidneys excrete extra Mg, so replacement rarely causes hypermagnesemia. In <b>renal failure</b>: <b>cut the dose by 50%</b> and <b>check Mg before each dose</b>.</p>",
            q: [
              Q("How is magnesium replacement adjusted in renal failure?", "Reduce the dose by 50% and check Mg before each dose", ["Double the dose", "Give it only orally", "No change needed"], "Failing kidneys can't excrete excess Mg."),
              Q("Why is hypermagnesemia unlikely during replacement with normal kidneys?", "Healthy kidneys excrete the excess", ["Bone absorbs it instantly", "IV Mg is not absorbed", "PTH lowers Mg"], "Normal kidneys clear extra magnesium.")
            ]
          }),
          S(85, "Treatment: underlying cause", {
            why: "<p>Correct the cause. <b>Potassium-sparing diuretics</b> (amiloride (Midamor), spironolactone (Aldactone)) help by increasing renal <b>Mg reabsorption</b>.</p>",
            q: [
              Q("A patient with renal Mg wasting on a thiazide needs a diuretic; which class helps keep magnesium?", "Potassium-sparing diuretics", ["Loop diuretics", "Carbonic anhydrase inhibitors", "Osmotic diuretics"], "K-sparing diuretics increase renal Mg reabsorption.")
            ]
          })
        ],
        review: [
          Q("A patient on chronic omeprazole (Prilosec) and furosemide (Lasix) has tetany, low Ca and low K; what is the unifying problem?", "Hypomagnesemia", ["Hypermagnesemia", "Hyperphosphatemia", "Hyperkalemia"], "Low Mg causes refractory low Ca and low K."),
          Q("Torsades in a hemodynamically unstable patient: what is the magnesium dose and timing?", "1-2 g IV over 2-15 minutes", ["4-8 g over 24 hours only", "240 mg orally", "1 g IM"], "Unstable patients get magnesium quickly."),
          Q("What is the danger of full-dose magnesium in a dialysis patient?", "Severe hypermagnesemia", ["Hypokalemia", "Hyperchloremia", "Hypophosphatemia"], "Compromised kidneys can't clear magnesium."),
          Q("Which ECG change is shared by low K, low Ca and low Mg?", "Long QT", ["Peaked T waves", "Short PR", "Sine wave"], "All three prolong repolarization.")
        ]
      },
      {
        id: "lo7", label: "LO 22-24", title: "Hypermagnesemia",
        objective: "Describe etiologies that may result in elevated magnesium levels and associated drugs. Correlate the signs/symptoms of hypermagnesemia with lab findings. Describe ECG findings. Correlate renal function (eGFR) with the most appropriate treatment plan.",
        slides: [
          S(86, "Hypermagnesemia", {
            why: "<p>Section divider.</p>"
          }),
          S(87, "Hypermagnesemia: definition", {
            why: "<p>Mg <b>&gt;2.5 mEq/L</b>. <b>Rare</b>, because the kidney excretes extra Mg well; seen with <b>kidney failure</b> or very large doses (IV, PO, rectal).</p>",
            q: [
              Q("What serum magnesium defines hypermagnesemia?", "Above 2.5 mEq/L", ["Above 1.5 mEq/L", "Above 4.0 mEq/L", "Above 5.2 mEq/L"], "Hypermagnesemia starts above 2.5 mEq/L."),
              Q("Why is hypermagnesemia rare?", "The kidney excretes excess magnesium efficiently", ["Bone absorbs it all", "Magnesium isn't absorbed from food", "PTH lowers magnesium quickly"], "Normal kidneys clear extra Mg.")
            ]
          }),
          S(88, "Etiologies: renal insufficiency", {
            why: "<p><b>Most common cause: renal insufficiency.</b> Mg rises as function falls, even with low intake. Mg <b>antacids and laxatives</b> (milk of magnesia) are <b>contraindicated</b> in renal failure.</p>",
            q: [
              Q("What is the most common cause of hypermagnesemia?", "Renal insufficiency", ["Pre-eclampsia treatment", "Epsom salt use", "Hypothyroidism"], "Failing kidneys can't excrete Mg."),
              Q("A CKD patient asks about milk of magnesia for constipation; what do you say?", "Avoid it because magnesium builds up in kidney failure", ["It is the preferred laxative", "Double the dose", "Take it with potassium"], "Mg laxatives are contraindicated in renal failure.")
            ]
          }),
          S(89, "Etiologies: excess intake", {
            why: "<p><b>Pre-eclampsia/eclampsia</b> IV Mg (target <b>5-7 mEq/L</b>), <b>Epsom salt</b> (Mg sulfate) poisoning, Mg <b>enemas and laxatives</b> (rectal Mg sulfate up to 6-16 mEq/L; <b>magnesium citrate</b> 960 mL up to 3 mEq/L, worse with GI disease).</p>",
            q: [
              Q("A pregnant patient on IV magnesium for eclampsia loses her reflexes; why?", "Hypermagnesemia from treatment", ["Hypocalcemia from pre-eclampsia", "Hypokalemia", "Stroke"], "Pre-eclampsia dosing raises Mg to 5-7 mEq/L."),
              Q("What plasma magnesium is usually reached with pre-eclampsia treatment?", "5-7 mEq/L", ["1.5-2.5 mEq/L", "10-12 mEq/L", "2.5-3 mEq/L"], "That is the usual therapeutic range.")
            ]
          }),
          S(90, "Primary effects of high magnesium", {
            why: "<p><b>Neuromuscular</b>: blocks transmission → weakness, <b>hyporeflexia</b> → paralysis. <b>Cardiovascular</b>: acts like a <b>calcium-channel blocker</b> → <b>hypotension, bradycardia</b>. <b>Hypocalcemia</b>: inhibits PTH (both high and low Mg disturb PTH).</p>",
            q: [
              Q("High magnesium acts like which drug class on the heart?", "Calcium-channel blocker", ["Beta-agonist", "Digoxin", "Sodium-channel opener"], "It slows conduction and relaxes vessels."),
              Q("Which electrolyte falls with both high and low magnesium?", "Calcium", ["Sodium", "Chloride", "Potassium"], "Both extremes disturb PTH and cause hypocalcemia.")
            ]
          }),
          S(91, "Clinical manifestations: 4-6", {
            why: "<p>Asymptomatic until <b>4 mEq/L</b>. At <b>4-6</b>: nausea, <b>flushing</b>, headache, lethargy, drowsiness, <b>diminished DTRs</b>.</p>",
            q: [
              Q("At what level does hypermagnesemia start causing symptoms?", "4 mEq/L", ["2.5 mEq/L", "6 mEq/L", "10 mEq/L"], "Patients are usually asymptomatic until 4."),
              Q("Mg is 5 mEq/L; which finding fits?", "Flushing and diminished reflexes", ["Absent reflexes and heart block", "Apnea", "Torsades"], "Diminished DTRs and flushing appear at 4-6.")
            ]
          }),
          S(92, "Clinical manifestations: 6-10", {
            why: "<p>At <b>6-10</b>: somnolence, <b>absent DTRs</b>, <b>hypotension, bradycardia</b>, hypocalcemia (less PTH). ECG: <b>long PR</b>, wider QRS, longer QT.</p>",
            q: [
              Q("Mg is 8 mEq/L; which reflex finding do you expect?", "Absent deep tendon reflexes", ["Brisk reflexes", "Clonus", "Positive Chvostek"], "Reflexes disappear in the 6-10 range."),
              Q("Which vital sign pattern fits Mg of 8 mEq/L?", "Hypotension and bradycardia", ["Hypertension and tachycardia", "Fever and tachypnea", "Normal vitals"], "Mg acts like a calcium-channel blocker.")
            ]
          }),
          S(93, "Clinical manifestations: above 10", {
            why: "<p><b>&gt;10</b>: <b>flaccid quadriplegia</b>, <b>apnea</b>, respiratory failure, <b>complete heart block</b> and arrest. <b>Respiratory failure usually comes before cardiac collapse.</b></p>",
            q: [
              Q("Which usually comes first at Mg above 10: respiratory failure or cardiac arrest?", "Respiratory failure", ["Cardiac arrest", "Both at the same moment", "Neither occurs"], "Paralysis of breathing usually precedes cardiac collapse."),
              Q("Mg is 11 mEq/L; which finding fits?", "Complete heart block and apnea", ["Diminished reflexes only", "Flushing only", "Torsades"], "Above 10, paralysis and heart block appear.")
            ]
          }),
          S(94, "Treatment: GFR above 45", {
            why: "<p>Prevent it first. Kidneys <b>normal or near normal (GFR &gt;45)</b>: <b>stop the Mg</b>; can add a <b>loop diuretic</b> to waste Mg.</p>",
            q: [
              Q("Mg is 4.5 after laxative overuse in a patient with GFR 80; what is the plan?", "Stop the magnesium and consider a loop diuretic", ["Emergency dialysis", "IV calcium and dialysis", "Oral potassium"], "Normal kidneys clear Mg once intake stops.")
            ]
          }),
          S(95, "Treatment: GFR 15-45 and below 15", {
            why: "<p><b>GFR 15-45</b>: stop Mg medications, <b>IV normal saline</b>, loop diuretic (furosemide (Lasix), torsemide (Demadex)). <b>GFR &lt;15</b>: <b>IV elemental calcium 100-200 mg</b> over 5-10 min while awaiting <b>hemodialysis</b>.</p>",
            q: [
              Q("Hypermagnesemia with GFR 30; what is the treatment?", "Stop magnesium, IV normal saline and a loop diuretic", ["Hemodialysis immediately", "IV calcium only", "Potassium-sparing diuretic"], "Impaired but working kidneys can be pushed with saline and a loop."),
              Q("Hypermagnesemia with GFR 10 and bradycardia; what is the plan?", "IV calcium while awaiting hemodialysis", ["Normal saline and furosemide only", "Stop magnesium only", "Oral binder"], "Severely impaired kidneys need dialysis, with calcium as a bridge.")
            ]
          }),
          S(96, "Two Minute GED: magnesium", {
            html: "<ul><li><b>Hypomagnesemia</b> (&lt;1.5): alcohol, diarrhea/malabsorption, diabetes, elderly, PPI &gt;1 yr, loop/thiazide, aminoglycosides, amphotericin B, cisplatin, cyclosporine. Refractory low K and low Ca (PTH). Torsades, long QT. Urine Mg &gt;30 mg/day = renal. Mild PO 240-1000 mg; severe IV MgSO4 (unstable 1-2 g over 2-15 min; stable over 5-60 min; then 4-8 g over 12-24 h); halve the dose in renal failure.</li><li><b>Hypermagnesemia</b> (&gt;2.5): renal insufficiency = MCC; pre-eclampsia Mg, Epsom salt, enemas/laxatives. 4-6 flushing, low DTRs; 6-10 absent DTRs, low BP, slow HR, long PR; &gt;10 paralysis, apnea, heart block. GFR &gt;45 stop Mg ± loop; 15-45 NS + loop; &lt;15 IV calcium + dialysis.</li></ul>" + GED,
            why: "<p>Magnesium in two minutes: low = alcohol/drugs + refractory K and Ca; high = kidneys + reflexes gone; treat high by GFR.</p>",
            q: [
              Q("In the magnesium recap, which single factor decides the hypermagnesemia treatment?", "The patient's GFR", ["The patient's age", "The serum potassium", "The PTH level"], "Treatment steps up as GFR falls.")
            ]
          })
        ],
        review: [
          Q("A patient with CKD stage 5 takes Epsom salt baths and laxatives and becomes drowsy with absent reflexes; what's the likely level and cause?", "Hypermagnesemia from intake plus renal failure", ["Hypokalemia from laxatives", "Hypophosphatemia", "Hypernatremia"], "Mg builds up when kidneys can't excrete it."),
          Q("Which reflex finding separates high magnesium from low magnesium?", "High Mg depresses reflexes; low Mg makes them irritable", ["Both raise reflexes", "Both abolish reflexes", "Neither changes reflexes"], "High Mg blocks neuromuscular transmission."),
          Q("What is the drug used to bridge severe hypermagnesemia until dialysis?", "IV calcium", ["IV magnesium", "Insulin with glucose", "Potassium chloride"], "Calcium counters magnesium's effects on the heart and muscle.")
        ]
      },
      {
        id: "lo8", label: "LO 25-28", title: "Chloride",
        objective: "Recall the normal sites of excretion and major source of intake, that it is a major component of gastric acid, and the diagnostic serum values of hypochloremia and hyperchloremia. Identify the major extrarenal and genetic etiologies of hypochloremia and the medications associated with low chloride levels. Recall the treatment options for hypochloremia. Describe the association of hyperchloremia with excessive IV hydration and demonstrate cognizance of fluid management.",
        slides: [
          S(97, "Chloride", {
            why: "<p>Section divider.</p>"
          }),
          S(98, "Chloride: generalities", {
            why: "<p><b>Major ECF anion</b>. <b>90%</b> excreted in <b>urine</b> (rest in sweat, stool). Source: <b>salty foods</b> (canned goods).</p>",
            q: [
              Q("How is most chloride excreted?", "In urine (90%)", ["In stool", "In sweat", "Through the lungs"], "The kidney excretes about 90% of chloride."),
              Q("What is the main dietary source of chloride?", "Salty foods such as canned goods", ["Green leafy vegetables", "Bananas", "Dairy"], "Chloride comes with salt.")
            ]
          }),
          S(99, "Chloride: roles and regulators", {
            why: "<p>Balances <b>blood pH</b>, affects nerve and muscle function, and is a <b>major part of gastric juice</b> (HCl). Reabsorbed in the <b>proximal tubule</b>, in about the same proportion as Na and water.</p>",
            q: [
              Q("Chloride is a major component of which body fluid?", "Gastric juice", ["Bile", "Saliva", "Cerebrospinal fluid only"], "Stomach acid is hydrochloric acid."),
              Q("Where is chloride mainly reabsorbed in the nephron?", "Proximal tubule", ["Collecting duct", "Distal tubule", "Glomerulus"], "Cl follows Na and water in the proximal tubule.")
            ]
          }),
          S(100, "Chloride: measurement", {
            why: "<p>Normal <b>97-107 mEq/L</b>. It is a <b>concentration</b>: high = extra Cl or <b>lost fluid</b>; low = lost Cl or <b>added fluid</b>.</p>",
            q: [
              Q("What is the deck's normal serum chloride?", "97-107 mEq/L", ["135-145 mEq/L", "3.7-5.2 mEq/L", "22-28 mEq/L"], "Chloride runs 97-107 mEq/L."),
              Q("What can lower serum chloride without any chloride lost?", "Added fluid in the ECF", ["Dehydration", "Excess NS", "Vomiting"], "Extra water dilutes chloride.")
            ]
          }),
          S(101, "Hypochloremia", {
            why: "<p>Section divider.</p>"
          }),
          S(102, "Hypochloremia: definition and MCC", {
            why: "<p>Cl <b>&lt;97</b>; rarely alone (usually with <b>hyponatremia</b>). <b>MCC: volume depletion</b> carrying Cl with it: <b>excess diuresis, vomiting, NG suction</b>.</p>",
            q: [
              Q("What serum chloride defines hypochloremia?", "Below 97 mEq/L", ["Below 107 mEq/L", "Below 90 mEq/L", "Below 135 mEq/L"], "Hypochloremia starts under 97 mEq/L."),
              Q("What is the most common cause of hypochloremia?", "Volume depletion from diuresis, vomiting or NG suction", ["Low salt intake", "Hypothyroidism", "Cystic fibrosis"], "Chloride is lost with the fluid."),
              Q("Hypochloremia usually occurs together with which other abnormality?", "Hyponatremia", ["Hyperkalemia", "Hypermagnesemia", "Hyperphosphatemia"], "Cl tracks with sodium.")
            ]
          }),
          S(103, "Etiologies: extrarenal", {
            why: "<p><b>Extrarenal</b>: low NaCl intake (not a US problem), <b>GI loss</b> (vomiting, NG suction, small bowel fistula), <b>burns</b>.</p>",
            q: [
              Q("Which is an extrarenal cause of hypochloremia?", "Small bowel fistula", ["Diuretic abuse", "Adrenal insufficiency", "Interstitial nephritis"], "GI fluid loss is extrarenal."),
              Q("Why is low salt intake rarely a cause of hypochloremia in the US?", "The US diet is high in salt", ["Chloride isn't in food", "The kidney makes chloride", "Chloride is absorbed from water only"], "Americans get plenty of NaCl.")
            ]
          }),
          S(104, "Etiologies: renal", {
            why: "<p><b>Renal</b>: <b>diuretic abuse</b>, <b>salt-losing nephropathy</b> (interstitial nephritis, adrenal insufficiency).</p>",
            q: [
              Q("Which is a renal cause of hypochloremia?", "Salt-losing nephropathy", ["Vomiting", "Burns", "NG suction"], "The kidney wastes salt and chloride.")
            ]
          }),
          S(105, "Etiologies: dilutional (high or low effective volume)", {
            why: "<p><b>Dilution</b> lowers the concentration. High effective volume: <b>hypertonic infusions</b>, early hyperglycemia. Low effective volume (edema states): <b>CHF, cirrhosis, nephrotic syndrome</b>.</p>",
            q: [
              Q("Which edema state causes dilutional hypochloremia?", "Congestive heart failure", ["Dehydration", "Diabetes insipidus", "Burns"], "Water retention dilutes chloride.")
            ]
          }),
          S(106, "Etiologies: dilutional (normal effective volume)", {
            why: "<p>Normal effective volume: <b>pathologic water drinking</b>, intrinsic renal disease, <b>hypothyroidism</b>, <b>SIADH</b>, drugs: <b>barbiturates, morphine, nicotine, tricyclics</b>.</p>",
            q: [
              Q("Which drug is listed as causing dilutional hypochloremia?", "Morphine", ["Spironolactone (Aldactone)", "Ceftriaxone (Rocephin)", "Albuterol (ProAir)"], "Morphine is on the SIADH-type drug list."),
              Q("SIADH lowers chloride by which mechanism?", "Water retention dilutes it", ["Renal chloride wasting", "GI chloride loss", "Shift into cells"], "Retained water dilutes the chloride.")
            ]
          }),
          S(107, "Etiologies: acid-base and genetic", {
            why: "<p>Acid-base: <b>compensated respiratory acidosis</b>, <b>metabolic alkalosis</b> (HCO3 up, Cl down). Genetic: <b>cystic fibrosis</b>, <b>Bartter's syndrome</b>.</p>",
            q: [
              Q("Which acid-base disorder goes with hypochloremia?", "Metabolic alkalosis", ["Metabolic acidosis with normal gap", "Respiratory alkalosis", "Lactic acidosis"], "As bicarbonate rises, chloride falls to keep balance.")
            ]
          }),
          S(108, "Etiologies: medications", {
            why: "<p><b>Loop and thiazide diuretics</b>, aldosterone, ACTH, <b>corticosteroids</b>, <b>bicarbonates</b>, <b>laxatives</b>.</p>",
            q: [
              Q("Which drug class lowers chloride?", "Thiazide diuretics", ["ACE inhibitors", "Beta-blockers", "Statins"], "Loop and thiazide diuretics waste chloride."),
              Q("Which of these is on the deck's hypochloremia drug list?", "Laxatives", ["Spironolactone (Aldactone)", "Heparin", "Trimethoprim"], "Laxatives cause GI chloride loss.")
            ]
          }),
          S(109, "Hypochloremia: clinical manifestations", {
            why: "<p><b>None are specific.</b> Signs of the fluid loss (vomiting, diarrhea, dehydration), <b>shallow depressed breathing</b> (compensating alkalosis), muscle spasticity and twitching.</p>",
            q: [
              Q("Why might a hypochloremic patient breathe shallowly?", "The body compensates for metabolic alkalosis by retaining CO2", ["Chloride paralyzes the diaphragm", "Low chloride causes pulmonary edema", "Chloride is needed for oxygen binding"], "Hypoventilation offsets the alkalosis.")
            ]
          }),
          S(110, "Hypochloremia: workup", {
            why: "<p>BMP/CMP (Cl with other lytes), <b>serum pH</b>, CO2, serum osmolarity, <b>ABG</b>, 24-hour urine.</p>",
            q: [
              Q("Which test helps confirm the metabolic alkalosis behind hypochloremia?", "Arterial blood gas", ["Lipase", "Troponin", "CBC"], "The ABG shows the pH and bicarbonate.")
            ]
          }),
          S(111, "Hypochloremia: treatment", {
            why: "<p>Treat the cause (metabolic alkalosis), stop offending drugs (loop/thiazide). Replace with <b>IV normal saline</b>; if more Cl is needed, <b>KCl 10-40 mEq PO daily</b> or <b>20 mEq/h IV</b>.</p>",
            q: [
              Q("What is the first-line chloride replacement?", "IV normal saline", ["D5W", "Lactated Ringer's only", "Sodium bicarbonate"], "Normal saline supplies chloride and volume."),
              Q("If saline isn't enough, what adds more chloride?", "Potassium chloride", ["Sodium bicarbonate", "Magnesium oxide", "Calcium carbonate"], "KCl provides extra chloride.")
            ]
          }),
          S(112, "Hyperchloremia", {
            why: "<p>Section divider.</p>"
          }),
          S(113, "Hyperchloremia", {
            why: "<p>Cl <b>&gt;107</b>; rarely alone (follows <b>hypernatremia</b>). Usually from <b>too much IV normal saline</b>: be mindful of fluids.</p>",
            q: [
              Q("What serum chloride defines hyperchloremia?", "Above 107 mEq/L", ["Above 97 mEq/L", "Above 145 mEq/L", "Above 120 mEq/L"], "Hyperchloremia starts above 107 mEq/L."),
              Q("What is the usual cause of hyperchloremia in the hospital?", "Excessive IV normal saline", ["Vomiting", "Loop diuretics", "Cystic fibrosis"], "NS carries a lot of chloride.")
            ]
          }),
          S(114, "Hyperchloremia: that's all", {
            why: "<p>The whole story: <b>NS overload</b>. Watch fluid totals in patients getting liters of saline.</p>",
            q: [
              Q("A patient got 6 L of normal saline and now has Cl 115; what is the lesson?", "Be mindful of fluid management", ["Give more saline", "Start a loop diuretic for Mg", "Give KCl"], "Liberal NS causes hyperchloremia.")
            ]
          }),
          S(115, "Two Minute GED: chloride", {
            html: "<ul><li><b>Chloride</b>: major ECF anion, 90% in urine, in gastric juice, reabsorbed in the proximal tubule; normal 97-107.</li><li><b>Hypochloremia</b> (&lt;97): MCC volume loss (diuresis, vomiting, NG suction); GI loss, burns, salt-losing kidney, dilution (CHF, cirrhosis, nephrotic, SIADH, morphine, tricyclics), metabolic alkalosis, CF, Bartter's, loop/thiazide, steroids, bicarbonate, laxatives. Treat: NS ± KCl.</li><li><b>Hyperchloremia</b> (&gt;107): too much NS.</li></ul>" + GED,
            why: "<p>Chloride in two minutes: low = lost with fluid or diluted; high = saline.</p>",
            q: [
              Q("In the chloride recap, what is the one-line cause of hyperchloremia?", "Too much normal saline", ["Vomiting", "Diuretics", "Bartter's syndrome"], "Saline overload is the deck's only cause.")
            ]
          })
        ],
        review: [
          Q("A patient with weeks of vomiting has Cl 88 and HCO3 34; what treats the chloride?", "IV normal saline", ["Sodium bicarbonate", "D5W", "Furosemide (Lasix)"], "Saline replaces the lost volume and chloride."),
          Q("Which genetic disease lowers chloride?", "Cystic fibrosis", ["Liddle syndrome", "Sickle cell disease", "Hypokalemic periodic paralysis"], "CF and Bartter's are the genetic causes."),
          Q("Where does chloride leave the body mostly, and where does it come from?", "Urine; salty foods", ["Stool; leafy vegetables", "Sweat; fruit", "Lungs; dairy"], "90% leaves in urine, and salt is the source.")
        ]
      },
      {
        id: "lo9", label: "LO 29-31", title: "Phosphate: sources, absorption and regulation",
        objective: "Recall the electrolytes that bind together to build and maintain bone health. Describe the major source of dietary phosphate. Recall factors that increase and decrease absorption rate. Describe the regulation sites and regulators of phosphate homeostasis. Recall the diagnostic serum values of hypophosphatemia and hyperphosphatemia.",
        slides: [
          S(116, "Phosphate", {
            why: "<p>Section divider.</p>"
          }),
          S(117, "Phosphate: generalities", {
            why: "<p><b>Most abundant intracellular anion.</b> <b>85% in bone and teeth</b>, mostly <b>bound to calcium</b>; only <b>1% in ECF</b>. Serum <b>2.5-4.5 mg/dL</b> (note: mg/dL, not mEq/L); <b>higher in children</b> because of growth hormone.</p>",
            q: [
              Q("Phosphate binds with which electrolyte to build bone?", "Calcium", ["Potassium", "Sodium", "Chloride"], "Bone phosphate is mostly bound to calcium."),
              Q("What share of body phosphate is in bone and teeth?", "85%", ["1%", "60%", "98%"], "Most phosphate is in the skeleton."),
              Q("What is the deck's normal serum phosphate?", "2.5-4.5 mg/dL", ["1.5-2.5 mEq/L", "3.7-5.2 mEq/L", "8.5-10.5 mg/dL"], "Phosphate is reported in mg/dL."),
              Q("Why is serum phosphate higher in children?", "Growth hormone raises it", ["Children eat more soda", "Their kidneys can't excrete it", "PTH is absent in childhood"], "GH stimulates renal phosphate reabsorption.")
            ]
          }),
          S(118, "Phosphate: sources and absorption", {
            why: "<p>Source: <b>processed foods</b>, <b>soda</b>, protein; the US diet far exceeds need. Intake 1000-1600 mg/day, <b>70-90% absorbed</b> in the small intestine. <b>Calcitriol (vitamin D) raises</b> absorption; <b>antacids</b> (aluminum, calcium, magnesium) and severe diarrhea/malabsorption <b>lower</b> it.</p>",
            q: [
              Q("What is the major dietary source of phosphate in the US?", "Processed foods and soda", ["Green leafy vegetables", "Fresh fruit", "Whole grains only"], "Processed foods and pop are loaded with phosphate."),
              Q("What raises intestinal phosphate absorption?", "Calcitriol (active vitamin D)", ["Aluminum antacids", "Severe diarrhea", "PTH acting on the gut directly"], "Vitamin D boosts gut phosphate uptake."),
              Q("Which drug lowers phosphate absorption?", "Aluminum hydroxide antacid (Amphojel)", ["Calcitriol (Rocaltrol)", "Growth hormone", "Furosemide (Lasix)"], "Antacids bind phosphate in the gut.")
            ]
          }),
          S(119, "Phosphate: roles", {
            why: "<p><b>Energy (ATP)</b>, cell signaling, protein synthesis, <b>nucleic acids</b>, <b>bone</b> development and integrity, chondrocyte apoptosis.</p>",
            q: [
              Q("Why does severe hypophosphatemia cause weakness and confusion?", "Cells can't make enough ATP", ["Phosphate blocks nerve signals", "It causes hyperkalemia", "It raises intracranial pressure"], "Phosphate is part of ATP, the energy molecule.")
            ]
          }),
          S(120, "Phosphate: sites and regulators", {
            why: "<p>Sites: <b>kidneys, small intestine, skeleton</b>. Regulators: <b>PTH, calcitriol, phosphatonins</b> (FGF23).</p>",
            q: [
              Q("Which three hormones regulate phosphate?", "PTH, calcitriol and phosphatonins (FGF23)", ["Aldosterone, ADH and insulin", "Cortisol, TSH and PTH", "Insulin, glucagon and calcitonin"], "These three control phosphate.")
            ]
          }),
          S(121, "Regulation: kidneys", {
            why: "<p>The <b>kidney is the primary regulator</b>; reabsorption is mainly in the <b>PCT</b>, and healthy nephrons can reabsorb <b>nearly 100%</b> when needed.</p>",
            q: [
              Q("Where is phosphate mainly reabsorbed?", "Proximal convoluted tubule", ["Loop of Henle", "Distal tubule", "Collecting duct"], "The PCT reabsorbs phosphate."),
              Q("Why doesn't poor intake alone cause significant hypophosphatemia?", "The kidney can reabsorb nearly all filtered phosphate", ["Bone stores have no phosphate", "The gut makes phosphate", "Phosphate is never excreted"], "Healthy nephrons can save nearly 100%.")
            ]
          }),
          S(122, "Regulation: gut and bone", {
            why: "<p>Gut absorption rises with <b>calcitriol</b>. Bone loses ≈ <b>300 mg/day</b> (resorption) and takes up ≈ 300 mg (accumulation) in health.</p>",
            q: [
              Q("In health, how much phosphate does bone release and take up each day?", "About 300 mg each way", ["About 30 mg each way", "About 3 g each way", "None"], "Bone resorption and accumulation balance at about 300 mg.")
            ]
          }),
          S(123, "Regulators: PTH, calcitriol, FGF23", {
            why: "<p><b>PTH</b>: pulls phosphate from bone, <b>cuts PCT reabsorption → more urine phosphate</b>, stimulates calcitriol. <b>Calcitriol</b>: more absorption from gut and bone. <b>FGF23</b>: regulates bone turnover, <b>blocks calcidiol → calcitriol</b>, and reduces renal transporters.</p>",
            q: [
              Q("What does PTH do to urinary phosphate?", "Increases it", ["Decreases it", "No effect", "Stops it completely"], "PTH removes PCT phosphate transporters."),
              Q("How does FGF23 lower phosphate?", "Blocks calcitriol activation and reduces renal reabsorption", ["Raises calcitriol and gut absorption", "Pushes phosphate into cells", "Blocks PTH release"], "FGF23 cuts phosphate absorption and reabsorption.")
            ]
          })
        ],
        review: [
          Q("Which pair of electrolytes builds and maintains bone?", "Calcium and phosphate", ["Sodium and chloride", "Potassium and magnesium", "Chloride and bicarbonate"], "Bone is calcium phosphate."),
          Q("Which hormone both raises bone phosphate release and raises urine phosphate?", "PTH", ["Calcitriol", "FGF23", "Aldosterone"], "PTH pulls phosphate from bone and wastes it in urine."),
          Q("Serum phosphate 2.2 mg/dL; how is it classified?", "Hypophosphatemia", ["Normal", "Hyperphosphatemia", "Critically low"], "Below 2.5 is low; critical is below 1.")
        ]
      },
      {
        id: "lo10", label: "LO 31-37", title: "Hypophosphatemia",
        objective: "Recall the diagnostic serum values of hypophosphatemia. Describe the effects of glycolysis on phosphate levels and situations in which glycolysis is accelerated. Describe factors that cause clinically significant hypophosphatemia from decreased intestinal absorption and the medications involved. Describe the etiologies of increased urinary phosphate excretion. Describe clinical manifestations. Correlate a 24-hour urine with a renal or extrarenal etiology. Formulate a treatment plan for mild, moderate, or severe hypophosphatemia, when to switch from IV to oral and when to stop, and treat any concurrent magnesium deficiency.",
        slides: [
          S(124, "Hypophosphatemia", {
            why: "<p>Section divider.</p>"
          }),
          S(125, "Hypophosphatemia: definition and mechanisms", {
            why: "<p>Phosphate <b>&lt;2.5 mg/dL</b>; critical <b>&lt;1</b>. Four ways: <b>shift into cells</b>, <b>less gut absorption</b>, <b>more urine loss</b>, <b>removal during renal replacement</b>.</p>",
            q: [
              Q("What serum phosphate defines hypophosphatemia?", "Below 2.5 mg/dL", ["Below 4.5 mg/dL", "Below 1.0 mg/dL", "Below 3.5 mg/dL"], "Hypophosphatemia starts under 2.5 mg/dL."),
              Q("What phosphate level is critically low?", "Below 1 mg/dL", ["Below 2.5 mg/dL", "Below 2.0 mg/dL", "Below 1.5 mg/dL"], "Under 1 mg/dL is the critical value.")
            ]
          }),
          S(126, "Shift into cells: glycolysis", {
            why: "<p>Glycolysis (glucose → pyruvate → <b>ATP</b>) uses phosphate inside liver and muscle cells. Anything that <b>speeds glycolysis</b> pulls phosphate from the ECF: <b>more insulin</b>, <b>acute respiratory alkalosis</b>, <b>hungry bone syndrome</b>.</p>",
            q: [
              Q("Why does speeding up glycolysis lower serum phosphate?", "Glycolysis uses phosphate to make ATP inside cells", ["Glycolysis makes the kidney waste phosphate", "Glucose binds phosphate in plasma", "Pyruvate blocks gut absorption"], "Cells pull phosphate in to build ATP."),
              Q("Which three situations speed glycolysis and drop phosphate?", "Insulin, acute respiratory alkalosis and hungry bone", ["Acidosis, fasting and dehydration", "Hypothermia, beta-blockers and acidosis", "CKD, acromegaly and vitamin D toxicity"], "These are the deck's three shift causes.")
            ]
          }),
          S(127, "Insulin and refeeding", {
            why: "<p>Insulin, glucose, glucagon, epinephrine usually matter only with an existing deficit. Classic: <b>treating DKA</b> (the osmotic diuresis already wasted phosphate) and <b>refeeding</b> after malnutrition, <b>alcoholism</b>, <b>anorexia nervosa</b>.</p>",
            q: [
              Q("Phosphate drops on day 2 of DKA treatment; why?", "Insulin shifts phosphate into cells after the diuresis depleted it", ["Ketones bind phosphate", "Saline dilutes phosphate", "DKA raises PTH"], "Insulin unmasks the phosphate already lost in urine."),
              Q("A malnourished patient with anorexia nervosa starts eating and becomes weak and confused; what is likely?", "Refeeding hypophosphatemia", ["Hyperkalemia", "Hypermagnesemia", "Hyperchloremia"], "Carbohydrate refeeding drives phosphate into cells.")
            ]
          }),
          S(128, "Respiratory alkalosis and hungry bone", {
            why: "<p><b>Acute respiratory alkalosis</b>: CO2 diffuses out of cells and speeds glycolysis; <b>pCO2 &lt;20</b> can drop phosphate <b>&lt;1</b> (worse with glucose infusions). <b>Hungry bone</b>: after <b>parathyroidectomy</b> (sometimes thyroidectomy) with osteopenia, or on <b>cinacalcet (Sensipar)</b>, bone soaks up calcium and phosphate.</p>",
            q: [
              Q("Severe hyperventilation with pCO2 below 20 can do what to phosphate?", "Drop it below 1 mg/dL", ["Raise it above 4.5", "Leave it normal", "Raise it slightly"], "Acute respiratory alkalosis speeds glycolysis."),
              Q("Low calcium and low phosphate after a parathyroidectomy suggest what?", "Hungry bone syndrome", ["Hypoparathyroidism with high phosphate", "Tumor lysis", "Vitamin D toxicity"], "Bone rapidly takes up calcium and phosphate.")
            ]
          }),
          S(129, "Less absorption: intake and diarrhea", {
            why: "<p>Poor intake alone isn't enough (kidney saves it), unless intake is <b>&lt;100 mg/day</b> for a long time, or poor intake is combined with <b>chronic diarrhea/malabsorption</b>.</p>",
            q: [
              Q("When does poor intake cause significant hypophosphatemia?", "When combined with chronic diarrhea or malabsorption", ["After one missed meal", "In any vegetarian", "Only in children"], "Stool losses plus poor intake overcome renal saving.")
            ]
          }),
          S(130, "Starvation vs refeeding", {
            why: "<p><b>Starvation</b> itself usually doesn't lower phosphate (no insulin, and broken-down cells release phosphate). <b>Refeeding</b> without phosphate does.</p>",
            q: [
              Q("Why does starvation itself rarely cause hypophosphatemia?", "Insulin is low and cell breakdown releases phosphate", ["The kidney makes phosphate", "Bone stops absorbing phosphate", "Starvation raises PTH"], "The drop comes with refeeding, not starvation.")
            ]
          }),
          S(131, "Less absorption: medications", {
            why: "<p><b>Antacids</b> (aluminum, magnesium, calcium) and <b>phosphate binders</b> trap gut phosphate (significant only with heavy use or renal disease). <b>Niacin</b> (Niaspan) at very high doses blocks the gut phosphate transporter.</p>",
            q: [
              Q("Which vitamin at very high doses blocks phosphate absorption?", "Niacin (Niaspan)", ["Vitamin C", "Vitamin B12", "Folic acid"], "High-dose niacin interferes with the gut phosphate pump."),
              Q("When do antacids cause clinically significant hypophosphatemia?", "With heavy use or concurrent renal disease", ["After a single dose", "Only in children", "Never"], "Normal use is not enough.")
            ]
          }),
          S(132, "Renal wasting: PTH and vitamin D", {
            why: "<p><b>Hyperparathyroidism</b>: mild hypophosphatemia from urine wasting. <b>Vitamin D deficiency</b>: less gut absorption; low calcium → <b>secondary hyperparathyroidism</b> → more urine phosphate loss.</p>",
            q: [
              Q("How does vitamin D deficiency cause renal phosphate wasting?", "Low calcium triggers secondary hyperparathyroidism", ["It directly blocks PCT transporters", "It raises FGF23 to zero", "It causes metabolic acidosis"], "Extra PTH makes the kidney waste phosphate."),
              Q("Which phosphate level fits primary hyperparathyroidism?", "Mildly low", ["High", "Normal always", "Critically low always"], "PTH wastes phosphate in the urine.")
            ]
          }),
          S(133, "Renal wasting: Fanconi and others", {
            why: "<p><b>Fanconi syndrome</b> (most often from <b>multiple myeloma</b>): general <b>PCT failure</b>, so everything reabsorbed there is lost. Also rare genetic defects, osmotic diuresis (glycosuria), volume expansion, <b>IV iron</b>, chemotherapy.</p>",
            q: [
              Q("Fanconi syndrome is most often seen with which disease?", "Multiple myeloma", ["Lupus", "Sickle cell disease", "Cirrhosis"], "Myeloma light chains damage the PCT."),
              Q("Why does Fanconi syndrome waste phosphate?", "The proximal tubule fails to reabsorb", ["The loop of Henle is blocked", "PTH is absent", "Calcitriol is too high"], "Phosphate is reabsorbed mainly in the PCT.")
            ]
          }),
          S(134, "Continuous renal replacement therapy", {
            why: "<p>Dialysis removes phosphate in the effluent, worse with high flow. Avoid it by giving <b>supplemental phosphate</b> and watching levels.</p>",
            q: [
              Q("How is hypophosphatemia prevented during CRRT?", "Supplemental phosphate with level monitoring", ["Phosphate binders", "Stopping dialysis", "IV calcium"], "Phosphate is lost in the effluent, so it is replaced.")
            ]
          }),
          S(135, "Clinical manifestations: brain and muscle", {
            why: "<p>Usually symptomatic at <b>&lt;1 mg/dL</b>. Less <b>ATP</b>: irritability, confusion, delirium, <b>seizures</b>, coma; skeletal and smooth muscle weakness: <b>respiratory depression</b> and <b>failure to wean from the ventilator</b>, ileus, dysphagia.</p>",
            q: [
              Q("A ventilated ICU patient can't be weaned; which electrolyte should be checked?", "Phosphate", ["Chloride", "Sodium", "Bicarbonate"], "Low phosphate weakens the diaphragm."),
              Q("At what level is hypophosphatemia usually symptomatic?", "Below 1 mg/dL", ["Below 2.5 mg/dL", "Below 3.5 mg/dL", "Below 2.0 mg/dL"], "Symptoms appear in severe cases.")
            ]
          }),
          S(136, "Clinical manifestations: unstable cells", {
            why: "<p><b>Rhabdomyolysis</b> (released phosphate can hide the deficit), <b>hemolytic anemia</b>, platelet dysfunction (petechiae), white cell impairment (infections).</p>",
            q: [
              Q("Why can rhabdomyolysis hide hypophosphatemia?", "Broken muscle cells release phosphate into the blood", ["It raises PTH", "It blocks lab assays", "It lowers calcium"], "The released phosphate masks the true deficit."),
              Q("Which blood problem fits severe hypophosphatemia?", "Hemolytic anemia", ["Polycythemia", "Iron overload", "Thrombocytosis"], "Red cells without ATP break apart.")
            ]
          }),
          S(137, "Clinical manifestations: bone", {
            why: "<p>New bone can't form: <b>osteomalacia</b>, <b>rickets</b>, delayed growth; chronic bone pain and fractures.</p>",
            q: [
              Q("Chronic hypophosphatemia in a child causes what?", "Rickets", ["Osteoporosis only", "Gout", "Paget disease"], "Bone can't mineralize without phosphate.")
            ]
          }),
          S(138, "Hypophosphatemia: urine testing", {
            why: "<p>&lt;2.5 makes the diagnosis. Urine phosphate <b>&gt;100 mg/day</b> (24-h) or <b>≥5%</b> (spot) = <b>renal wasting</b>. <b>&lt;100 mg/day or &lt;5%</b> = kidney appropriately saving it = <b>non-renal</b> cause.</p>",
            q: [
              Q("Phosphate 1.8 with a 24-hour urine phosphate of 250 mg/day; what does it mean?", "Renal phosphate wasting", ["A non-renal cause", "Normal renal response", "Lab error"], "Above 100 mg/day the kidney is wasting phosphate."),
              Q("Phosphate 1.9 with urine phosphate of 40 mg/day; what is the likely source?", "A non-renal cause such as refeeding or GI loss", ["Fanconi syndrome", "Hyperparathyroidism", "IV iron"], "The kidney is appropriately holding phosphate.")
            ]
          }),
          S(139, "Hypophosphatemia: other workup", {
            why: "<p>Use clinical judgment: other lytes, kidney function, CBC, <b>PTH</b>, <b>vitamin D</b>, <b>CK</b>; imaging (altered mental status, osteomalacia).</p>",
            q: [
              Q("Why check a CK in severe hypophosphatemia?", "To look for rhabdomyolysis", ["To measure PTH", "To check for MI only", "To estimate phosphate intake"], "Low phosphate can break down muscle.")
            ]
          }),
          S(140, "Treatment: mild", {
            why: "<p><b>Mild (2.0-2.5)</b>: treat the cause, such as <b>vitamin D</b>; most patients <b>don't need phosphate</b>.</p>",
            q: [
              Q("Phosphate is 2.3 with low vitamin D; what is the plan?", "Vitamin D supplementation", ["IV sodium phosphate", "Oral phosphate 1000 mmol", "Phosphate binders"], "Mild cases are treated by fixing the cause.")
            ]
          }),
          S(141, "Treatment: moderate", {
            why: "<p><b>Moderate (1.0-2.0)</b>: replace orally, <b>up to 1000 mmol/day in 3 divided doses</b> (250 mmol three times a day = 750 mmol), usually a combined <b>sodium-potassium phosphate</b> (K-Phos Neutral).</p>",
            q: [
              Q("Phosphate is 1.5 in a stable patient; what is the plan?", "Oral phosphate, up to 1000 mmol in 3 divided doses", ["IV sodium phosphate", "Vitamin D only", "No treatment"], "Moderate cases get oral repletion."),
              Q("Which product is usually used for oral phosphate repletion?", "Sodium-potassium phosphate (K-Phos Neutral)", ["Sevelamer (Renvela)", "Calcium acetate (PhosLo)", "Aluminum hydroxide"], "The combined Na-K phosphate is standard.")
            ]
          }),
          S(142, "Treatment: severe", {
            why: "<p><b>Severe (&lt;1.0)</b>: <b>IV sodium phosphate</b>, carefully, because overshoot binds calcium → <b>hypocalcemia</b> and fatal arrhythmias. <b>Switch to oral at 1.5 mg/dL.</b></p>",
            q: [
              Q("When is IV phosphate switched to oral?", "When phosphate reaches 1.5 mg/dL", ["When it reaches 2.5 mg/dL", "After 24 hours regardless", "When it reaches 1.0 mg/dL"], "IV runs until 1.5, then oral takes over."),
              Q("What is the danger of too much IV phosphate?", "It binds calcium and causes hypocalcemia and arrhythmias", ["Hyperkalemia only", "Hypernatremia only", "Hypoglycemia"], "Phosphate precipitates with calcium.")
            ]
          }),
          S(143, "Treatment: when to stop", {
            why: "<p><b>Stop repletion at ≥2.0 mg/dL</b>; continue long term only if the cause can't be fixed (with monitoring). <b>Treat a concurrent Mg deficit.</b></p>",
            q: [
              Q("When is phosphate repletion stopped?", "At 2.0 mg/dL or higher", ["At 4.5 mg/dL", "At 1.5 mg/dL", "At 3.0 mg/dL"], "Repletion stops once phosphate is at least 2.0."),
              Q("Which other deficit must be treated with hypophosphatemia?", "Magnesium", ["Chloride", "Sodium", "Bicarbonate"], "Low Mg often coexists and needs correction.")
            ]
          }),
          S(144, "Hypophosphatemia: disposition", {
            why: "<p>PCP follow-up; refer by cause: <b>nephrology</b> (renal), <b>endocrinology</b> (PTH), <b>GI</b> (gut).</p>",
            q: [
              Q("Hypophosphatemia from primary hyperparathyroidism should be referred to whom?", "Endocrinology", ["Nephrology", "Gastroenterology", "Cardiology"], "PTH problems go to endocrinology.")
            ]
          })
        ],
        review: [
          Q("An alcoholic patient admitted for withdrawal gets IV dextrose; on day 2 the patient is weak with phosphate 0.8; what is the plan?", "IV sodium phosphate, switch to oral at 1.5, and check Mg", ["Oral phosphate binder", "Vitamin D only", "Stop all glucose and observe"], "Severe hypophosphatemia needs IV repletion and Mg correction."),
          Q("What is the correct order of phosphate treatment thresholds?", "Severe below 1.0 IV, moderate 1.0-2.0 oral, mild 2.0-2.5 treat cause", ["Severe below 2.5 IV, mild below 1.0 oral", "All levels get IV phosphate", "All levels get binders"], "Each band has its own plan."),
          Q("A patient with myeloma has low phosphate, glycosuria and high urine phosphate; what is it?", "Fanconi syndrome", ["Hungry bone syndrome", "Refeeding syndrome", "Respiratory alkalosis"], "General PCT failure wastes phosphate and glucose."),
          Q("Which finding fits hypophosphatemia rather than hyperphosphatemia?", "Failure to wean from the ventilator", ["Positive Trousseau sign", "Vascular calcification", "Tetany from low calcium"], "Low phosphate weakens the diaphragm.")
        ]
      },
      {
        id: "lo11", label: "LO 38-41", title: "Hyperphosphatemia",
        objective: "Regarding hyperphosphatemia, describe the causes of decreased renal phosphate excretion, including the most common cause. Describe etiologies of excessive exogenous and endogenous hyperphosphatemia. Associate metabolic acidosis with hyperphosphatemia. Identify medical conditions and medications that may cause pseudohyperkalemia. Explain the correlation of hyperphosphatemia with hypocalcemia. Describe the clinical manifestations of hyperphosphatemia with concurrent hypocalcemia.",
        slides: [
          S(145, "Hyperphosphatemia", {
            why: "<p>Section divider.</p>"
          }),
          S(146, "Hyperphosphatemia: definition", {
            why: "<p>Phosphate <b>&gt;4.5 mg/dL</b>. Kidneys normally excrete excess, so ask: <b>what is overwhelming the kidney?</b> Most often: <b>the kidneys are failing (CKD)</b>.</p>",
            q: [
              Q("What serum phosphate defines hyperphosphatemia?", "Above 4.5 mg/dL", ["Above 2.5 mg/dL", "Above 5.5 mg/dL", "Above 3.5 mg/dL"], "Hyperphosphatemia starts above 4.5 mg/dL."),
              Q("What question should you ask when you find hyperphosphatemia?", "What is overwhelming the kidney's ability to excrete phosphate?", ["Is the patient eating enough phosphate?", "Is PTH too high?", "Is the patient hyperventilating?"], "Normal kidneys rarely let phosphate rise.")
            ]
          }),
          S(147, "Hyperphosphatemia: four mechanisms", {
            why: "<p><b>Less renal clearance</b>, <b>acute phosphate load</b>, <b>shift from ICF to ECF</b>, <b>pseudohyperphosphatemia</b>.</p>",
            q: [
              Q("Which is one of the four mechanisms of hyperphosphatemia?", "Shift from inside cells to the ECF", ["Accelerated glycolysis", "Hungry bone", "Increased urinary loss"], "The other choices lower phosphate.")
            ]
          }),
          S(148, "Etiologies: decreased renal clearance", {
            why: "<p><b>MCC: advanced CKD (GFR &lt;20)</b>, also AKI. <b>Hypoparathyroidism</b> (more reabsorption, less bone resorption), <b>acromegaly</b> (GH), <b>bisphosphonates</b> (alendronate (Fosamax)), <b>vitamin D toxicity</b>.</p>",
            q: [
              Q("What is the most common cause of hyperphosphatemia?", "Advanced CKD (GFR below 20)", ["Vitamin D toxicity", "Laxative use", "Acromegaly"], "Failing kidneys can't excrete phosphate."),
              Q("Why does hypoparathyroidism raise phosphate?", "Less PTH means more renal reabsorption", ["PTH deficiency increases gut absorption directly", "It causes tumor lysis", "It shifts phosphate out of cells"], "Without PTH the PCT keeps phosphate."),
              Q("Which bone drug raises phosphate by increasing renal reabsorption?", "Alendronate (Fosamax)", ["Calcitriol (Rocaltrol)", "Cinacalcet (Sensipar)", "Denosumab (Prolia)"], "Bisphosphonates directly stimulate phosphate reabsorption.")
            ]
          }),
          S(149, "Etiologies: acute phosphate load", {
            why: "<p>Must be <b>large and fast</b> (hours), usually with CKD. <b>Exogenous</b>: vitamin D toxicity, <b>phosphate laxatives/enemas</b> (Fleet), IV sodium phosphate. <b>Endogenous</b>: <b>rhabdomyolysis</b>, <b>tumor lysis syndrome</b>, with <b>hyperkalemia</b> too.</p>",
            q: [
              Q("An older CKD patient uses several sodium phosphate enemas (Fleet); what electrolyte problem is likely?", "Hyperphosphatemia", ["Hypophosphatemia", "Hypokalemia", "Hypochloremia"], "A rapid exogenous load overwhelms weak kidneys."),
              Q("Tumor lysis syndrome raises phosphate and which other electrolyte?", "Potassium", ["Sodium", "Chloride", "Magnesium"], "Lysed cells release both phosphate and potassium.")
            ]
          }),
          S(150, "Etiologies: shift and acidosis", {
            why: "<p><b>Metabolic acidosis</b> slows glycolysis, so phosphate \"sits around\" in the ECF instead of being used.</p>",
            q: [
              Q("How does metabolic acidosis raise phosphate?", "It slows glycolysis, so phosphate stays in the ECF", ["It increases gut absorption", "It raises PTH", "It blocks phosphate assays"], "Less glycolysis means less phosphate pulled into cells."),
              Q("Respiratory alkalosis lowers phosphate; which acid-base state raises it?", "Metabolic acidosis", ["Metabolic alkalosis", "Respiratory alkalosis", "Normal pH"], "Acidosis is the opposite of the alkalosis shift.")
            ]
          }),
          S(151, "Pseudohyperphosphatemia", {
            why: "<p>Assay interference gives a <b>falsely high</b> result. Conditions: <b>hyperglobulinemia (multiple myeloma)</b>, <b>hyperlipidemia</b>, <b>hyperbilirubinemia</b>. Drugs: <b>amphotericin B</b> (AmBisome), <b>heparin</b>, <b>recombinant tPA</b> (alteplase (Activase)).</p>",
            q: [
              Q("Which condition can give a falsely high phosphate?", "Multiple myeloma (hyperglobulinemia)", ["Hypoparathyroidism", "CKD", "Rhabdomyolysis"], "Paraproteins interfere with the assay."),
              Q("Which drug can cause pseudohyperphosphatemia?", "Heparin", ["Furosemide (Lasix)", "Insulin", "Albuterol (ProAir)"], "Heparin interferes with the phosphate assay.")
            ]
          }),
          S(152, "Hyperphosphatemia and hypocalcemia", {
            why: "<p>Phosphate <b>precipitates with calcium</b> → low ionized Ca. High phosphate also <b>lowers vitamin D</b> → less gut Ca. Long term, Ca-phosphate deposits in <b>heart valves, joints, eyes and organs</b>.</p>",
            q: [
              Q("Why does hyperphosphatemia cause hypocalcemia?", "Phosphate binds calcium and lowers vitamin D production", ["Phosphate raises PTH too much", "Phosphate increases urinary calcium only", "Phosphate pushes calcium into cells"], "Precipitation and less vitamin D both drop calcium."),
              Q("What happens with long-standing hyperphosphatemia?", "Calcification of valves, joints, eyes and organs", ["Osteomalacia", "Rickets", "Hemolysis"], "Calcium phosphate deposits wherever it can.")
            ]
          }),
          S(153, "Hyperphosphatemia: clinical manifestations", {
            why: "<p>Mostly <b>asymptomatic</b>; symptoms come from the <b>hypocalcemia</b>: cramps, <b>tetany</b>, <b>+Trousseau</b>, <b>+Chvostek</b>, hyperreflexia, <b>carpopedal spasm</b>, <b>perioral tingling</b>.</p>",
            q: [
              Q("A dialysis patient with phosphate 8 has perioral tingling and carpopedal spasm; why?", "Concurrent hypocalcemia", ["Hyperkalemia", "Hypermagnesemia", "Hypochloremia"], "High phosphate symptoms come from low calcium."),
              Q("Which reflex change fits hyperphosphatemia with hypocalcemia?", "Hyperreflexia", ["Absent reflexes", "Hyporeflexia", "No change"], "Low calcium makes nerves irritable.")
            ]
          }),
          S(154, "Chvostek and Trousseau", {
            pic: "<ul><li>Drawings: tapping the facial nerve in front of the ear (Chvostek) and a BP cuff causing carpal spasm (Trousseau).</li></ul>",
            why: "<p><b>Chvostek</b>: tap in front of the ear over the <b>facial nerve</b> → same-side twitch of mouth, nose or eye. <b>Trousseau</b>: BP cuff <b>20 mmHg above SBP for 5 min</b> → <b>carpal spasm</b>.</p>",
            q: [
              Q("How is Trousseau's sign done?", "BP cuff 20 mmHg above systolic for 5 minutes", ["Tap the facial nerve", "Tap the patellar tendon", "Cuff at diastolic pressure for 1 minute"], "A positive test causes carpal spasm."),
              Q("A positive Chvostek sign is what?", "Facial twitching after tapping over the facial nerve", ["Carpal spasm from a BP cuff", "Ankle clonus", "Absent knee reflex"], "Tapping in front of the ear makes the face twitch.")
            ]
          }),
          S(155, "Hyperphosphatemia: workup", {
            why: "<p>&gt;4.5 makes the diagnosis. Then <b>calcium</b>, <b>renal function</b>, vitamin D, 24-hour urine, <b>PTH</b>, others by judgment.</p>",
            q: [
              Q("Which lab is most important to check with a high phosphate?", "Calcium", ["Chloride", "Sodium", "Lipase"], "High phosphate drops calcium, which causes the symptoms.")
            ]
          }),
          S(156, "Treatment: acute", {
            why: "<p>Acute severe with symptomatic hypocalcemia can kill. <b>Kidneys working</b>: <b>saline infusion</b> raises excretion; resolves in <b>6-12 h</b>. <b>Kidneys impaired</b>: <b>hemodialysis</b>.</p>",
            q: [
              Q("Acute hyperphosphatemia after tumor lysis with normal kidneys; what treatment?", "Saline infusion", ["Hemodialysis", "Phosphate binder only", "IV calcium only"], "Saline increases renal phosphate excretion."),
              Q("How fast does saline usually correct acute hyperphosphatemia?", "Within 6-12 hours", ["Within 10 minutes", "Over 2 weeks", "It never corrects"], "Phosphate usually resolves in 6-12 hours.")
            ]
          }),
          S(157, "Treatment: chronic", {
            why: "<p><b>Chronic (CKD)</b>: <b>low-phosphate diet</b> (cut processed foods and soda), then add a <b>binder</b> if needed.</p>",
            q: [
              Q("What is the first step for chronic hyperphosphatemia in CKD?", "Low-phosphate diet", ["Hemodialysis", "IV saline", "Calcitriol"], "Diet comes before binders.")
            ]
          }),
          S(158, "Phosphate binders", {
            why: "<p><b>Must be taken with meals.</b> <b>Non-calcium binders preferred</b>: <b>sevelamer carbonate (Renvela)</b>. <b>Calcium binders</b> (<b>calcium carbonate (Tums)</b>, <b>calcium acetate (PhosLo)</b>) if hypocalcemic, but watch for hypercalcemia.</p>",
            q: [
              Q("When must phosphate binders be taken?", "With meals", ["At bedtime", "On an empty stomach", "Once weekly"], "They bind phosphate in the food."),
              Q("Which phosphate binder is preferred?", "Sevelamer carbonate (Renvela)", ["Calcium acetate (PhosLo)", "Aluminum hydroxide", "Calcium carbonate (Tums)"], "Non-calcium binders avoid calcium overload."),
              Q("When is a calcium-containing binder a reasonable choice?", "When the patient is also hypocalcemic", ["When calcium is high", "Always first-line", "Never"], "The calcium helps, but watch for hypercalcemia.")
            ]
          }),
          S(159, "Two Minute GED: phosphate", {
            html: "<ul><li><b>Phosphate</b>: 85% bone (with calcium), most abundant ICF anion, 2.5-4.5 mg/dL; processed food and soda; calcitriol ↑ absorption, antacids ↓; PCT reabsorbs; PTH ↑ urine loss, FGF23 ↓ calcitriol.</li><li><b>Hypophosphatemia</b> (&lt;2.5): shift (insulin/DKA/refeeding, resp. alkalosis, hungry bone), gut (diarrhea + poor intake, antacids, niacin), renal (hyperparathyroidism, vitamin D deficiency, Fanconi/myeloma), CRRT. &lt;1: encephalopathy, failure to wean, rhabdo, hemolysis. Urine &gt;100 mg/day = renal. Mild treat cause; moderate oral; severe IV → oral at 1.5 → stop at 2.0; fix Mg.</li><li><b>Hyperphosphatemia</b> (&gt;4.5): CKD GFR &lt;20 = MCC; hypoparathyroidism, acromegaly, bisphosphonates, vitamin D toxicity; loads (enemas, rhabdo, TLS); acidosis; pseudo (myeloma, lipids, bilirubin, amphotericin, heparin, tPA). Low Ca: tetany, Chvostek, Trousseau. Acute saline or dialysis; chronic diet + binders with meals (sevelamer preferred).</li></ul>" + GED,
            why: "<p>Phosphate in two minutes: low = glycolysis and wasting; high = kidneys failing plus low calcium.</p>",
            q: [
              Q("In the phosphate recap, which binder is preferred and when is it taken?", "Sevelamer, with meals", ["Calcium acetate, at bedtime", "Sevelamer, on an empty stomach", "Aluminum, once weekly"], "Non-calcium binders taken with food are preferred.")
            ]
          })
        ],
        review: [
          Q("A patient on hemodialysis has phosphate 7.2 and normal calcium; best long-term plan?", "Low-phosphate diet plus sevelamer (Renvela) with meals", ["IV sodium phosphate", "Vitamin D supplements", "Saline infusion"], "Chronic CKD hyperphosphatemia gets diet and a non-calcium binder."),
          Q("A patient with very high phosphate but no symptoms, normal kidneys and high triglycerides: what is likely?", "Pseudohyperphosphatemia", ["Tumor lysis syndrome", "Hypoparathyroidism", "Vitamin D toxicity"], "Hyperlipidemia interferes with the assay."),
          Q("Which pair has opposite effects on phosphate?", "Hypoparathyroidism raises it; hyperparathyroidism lowers it", ["Both raise it", "Both lower it", "Neither changes it"], "PTH increases urinary phosphate loss."),
          Q("Rhabdomyolysis raises which pair of electrolytes?", "Phosphate and potassium", ["Sodium and chloride", "Magnesium and calcium", "Chloride and bicarbonate"], "Broken muscle cells release intracellular ions.")
        ]
      },
      {
        id: "lo12", label: "Review", title: "Pop quiz review",
        objective: "Review of the opening pop quiz across all four electrolytes.",
        slides: [
          S(160, "Pop quiz again: ECF cation", {
            html: "<ul><li>Of the following, which is the most abundant cation in the extracellular fluid?</li><li>Bicarb</li><li>Calcium</li><li>Chloride</li><li>Potassium</li><li><b>Sodium</b> ← answer</li></ul>" + QUIZ,
            why: "<p>Na outside, K inside.</p>",
            q: [
              Q("Second try: the most abundant extracellular cation is which?", "Sodium", ["Potassium", "Magnesium", "Calcium"], "Sodium leads outside the cell.")
            ]
          }),
          S(161, "Pop quiz again: ICF share", {
            html: "<ul><li>Which best describes the amount of fluid distribution in the intracellular space?</li><li>1/3 of total body fluid</li><li><b>2/3 of total body fluid</b> ← answer</li><li>20% of total body fluid</li><li>50% of total body fluid</li><li>80% of total body fluid</li></ul>" + QUIZ,
            why: "<p>ICF 2/3, ECF 1/3.</p>",
            q: [
              Q("Second try: the extracellular fluid is what share of body water?", "1/3", ["2/3", "80%", "50%"], "The ECF is the smaller third.")
            ]
          }),
          S(162, "Pop quiz again: mild hypophosphatemia", {
            html: "<ul><li>Which of the following is the most appropriate treatment for mild hypophosphatemia?</li><li>Calcitonin</li><li>Calcitriol</li><li>Magnesium supplementation</li><li>Phosphate binders</li><li><b>Vitamin D</b> ← answer</li></ul>" + QUIZ,
            why: "<p>Mild = treat the cause (vitamin D); moderate = oral; severe = IV.</p>",
            q: [
              Q("Second try: mild hypophosphatemia is managed how?", "Treat the cause, such as vitamin D deficiency", ["IV sodium phosphate", "Oral phosphate 1000 mmol", "Phosphate binders"], "Most mild cases don't need phosphate.")
            ]
          }),
          S(163, "Pop quiz again: hypochloremia", {
            html: "<ul><li>Of the following, which would most likely contribute to hypochloremia?</li><li>Spironolactone</li><li>Vitamin D deficiency</li><li>Risperdal</li><li>Hypomagnesemia</li><li><b>Bartter's syndrome</b> ← answer</li></ul>" + QUIZ,
            why: "<p>Bartter's and CF are the genetic causes of low chloride.</p>",
            q: [
              Q("Second try: which syndrome lowers both chloride and potassium?", "Bartter's syndrome", ["Liddle syndrome", "Cushing syndrome", "Fanconi syndrome"], "Bartter's appears on both the hypokalemia and hypochloremia lists.")
            ]
          }),
          S(164, "Pop quiz again: hypermagnesemia ECG", {
            html: "<ul><li>What ECG findings are most consistent with hypermagnesemia?</li><li>U wave formation</li><li>Torsades de pointes</li><li><b>Prolonged P-R interval</b> ← answer</li><li>Shortened QRS</li><li>Peak T waves</li></ul>" + QUIZ,
            why: "<p>High Mg slows conduction: long PR, wide QRS, long QT.</p>",
            q: [
              Q("Second try: match the ECG finding to the electrolyte; peaked T waves go with what?", "Hyperkalemia", ["Hypermagnesemia", "Hypokalemia", "Hypomagnesemia"], "Peaked T is the first sign of high potassium.")
            ]
          }),
          S(165, "Pop quiz again: the orphan", {
            html: "<ul><li>Which of the following electrolytes is considered the \"orphan\"?</li><li>Calcium</li><li>Potassium</li><li>Chloride</li><li><b>Magnesium</b> ← answer</li><li>Phosphate</li></ul>" + QUIZ,
            why: "<p>No hormone looks after magnesium.</p>",
            q: [
              Q("Second try: the orphan electrolyte is controlled mainly by which organs?", "Kidneys and bone", ["Parathyroid and kidney", "Adrenal and kidney", "Liver and gut"], "Magnesium has no regulating hormone.")
            ]
          }),
          S(166, "End of the lecture", {
            pic: "<ul><li>Closing slide: end of the lecture.</li></ul>",
            why: "<p>Done. Next: the Final test covers every block.</p>"
          })
        ],
        review: [
          Q("Which pairing of electrolyte and \"most common cause\" is correct?", "Hypermagnesemia: renal insufficiency", ["Hypokalemia in the US: diarrhea", "Hyperkalemia overall: renal failure", "Hypochloremia: Bartter's syndrome"], "Renal failure is MCC of true hyperkalemia; pseudohyperkalemia leads overall."),
          Q("Which electrolyte disorder is treated with sevelamer (Renvela)?", "Hyperphosphatemia", ["Hyperkalemia", "Hypermagnesemia", "Hyperchloremia"], "Sevelamer is a phosphate binder."),
          Q("Which two deficits make hypokalemia refractory and hypocalcemia refractory?", "Hypomagnesemia for both", ["Hypophosphatemia for both", "Hypochloremia for both", "Hyperkalemia for both"], "Low magnesium blocks both corrections.")
        ]
      }
    ]
  });
})();
