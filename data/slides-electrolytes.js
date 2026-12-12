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
              Q("Which is the most abundant cation in the extracellular fluid?", "Sodium", ["Potassium", "Calcium", "Chloride"], "Sodium is the main positive ion outside cells, held there by the Na-K pump, which is why it largely sets ECF osmolality and volume. Potassium is the main cation inside cells. Chloride is abundant outside too, but it is an anion, so it cannot be the answer."),
              Q("Why can't chloride be the most abundant ECF cation?", "It is an anion", ["It is mostly inside cells", "It is bound to bone", "It is not measured on a BMP"], "Chloride carries a negative charge, which makes it an anion, so by definition it cannot be the most abundant cation. It is in fact the main ECF anion alongside bicarbonate. Where it sits or whether it is measured has nothing to do with it.")
            ]
          }),
          S(3, "Pop quiz: intracellular fluid share", {
            html: "<ul><li>Which best describes the amount of fluid distribution in the intracellular space?</li><li>1/3 of total body fluid</li><li><b>2/3 of total body fluid</b> ← answer</li><li>20% of total body fluid</li><li>50% of total body fluid</li><li>80% of total body fluid</li></ul>" + QUIZ,
            why: "<p>ICF = <b>2/3</b> of body water; ECF = <b>1/3</b>. Inside the ECF, interstitial = 4/5 (80%) and plasma = 1/5 (20%), which is why 80% and 20% are traps.</p>",
            q: [
              Q("What share of total body fluid is intracellular?", "2/3", ["1/3", "20%", "80%"], "About two thirds of total body water sits inside cells, and the remaining third is extracellular. One third is the ECF share, a common trap. The 20 and 80 percent figures describe how the ECF is split, not the ICF."),
              Q("80% is the share of which compartment?", "Interstitial fluid, as a share of the ECF", ["Intracellular fluid, as a share of total water", "Plasma, as a share of the ECF", "Total body water, as a share of weight"], "The extracellular fluid is split into interstitial fluid, about 80 percent, and plasma, about 20 percent. So 80 percent is the interstitial share of the ECF. It is a trap answer because it sounds like a total body number.")
            ]
          }),
          S(4, "Pop quiz: mild hypophosphatemia", {
            html: "<ul><li>Which of the following is the most appropriate treatment for mild hypophosphatemia?</li><li>Calcitonin</li><li>Calcitriol</li><li>Magnesium supplementation</li><li>Phosphate binders</li><li><b>Vitamin D</b> ← answer</li></ul>" + QUIZ,
            why: "<p>Mild hypophosphatemia (2.0-2.5 mg/dL): <b>treat the underlying cause</b>, such as <b>vitamin D</b> supplementation; most patients don't need phosphate replacement (slide 140). Binders would lower phosphate further.</p>",
            q: [
              Q("Which treatment fits mild hypophosphatemia best?", "Vitamin D (treat the cause)", ["Phosphate binders", "Calcitonin", "IV sodium phosphate"], "Mild hypophosphatemia is managed by fixing the cause, and vitamin D deficiency is a common one, since vitamin D drives gut phosphate absorption. Replacing vitamin D lets the gut absorb more phosphate. IV phosphate is saved for severe cases."),
              Q("Why are phosphate binders wrong for hypophosphatemia?", "They lower phosphate absorption further", ["They raise calcium too fast", "They are only given IV", "They cause hyperkalemia"], "Phosphate binders trap phosphate in the gut so it is not absorbed, which is how they lower phosphate in kidney failure. In someone whose phosphate is already low, that would make it worse. They are oral and do not cause hyperkalemia.")
            ]
          }),
          S(5, "Pop quiz: cause of hypochloremia", {
            html: "<ul><li>Of the following, which would most likely contribute to hypochloremia?</li><li>Spironolactone</li><li>Vitamin D deficiency</li><li>Risperdal</li><li>Hypomagnesemia</li><li><b>Bartter's syndrome</b> ← answer</li></ul>" + QUIZ,
            why: "<p><b>Bartter's syndrome</b> is one of the two genetic causes of hypochloremia (with cystic fibrosis, slide 107). Spironolactone (Aldactone) is K-sparing and is not on the hypochloremia drug list (loop and thiazide diuretics are).</p>",
            q: [
              Q("Which pop-quiz choice contributes to hypochloremia?", "Bartter's syndrome", ["Spironolactone (Aldactone)", "Vitamin D deficiency", "Risperidone (Risperdal)"], "Bartter's syndrome is a genetic defect in the loop of Henle that wastes sodium and chloride in the urine, so it causes hypochloremia. Spironolactone (Aldactone) tends to cause hyperchloremic acidosis instead. Vitamin D deficiency and risperidone (Risperdal) do not lower chloride."),
              Q("Which two genetic diseases cause hypochloremia?", "Cystic fibrosis and Bartter's syndrome", ["Liddle and Gitelman syndromes", "Sickle cell disease and lupus", "Fanconi syndrome and myeloma"], "Cystic fibrosis loses chloride through very salty sweat because the CFTR chloride channel is faulty, and Bartter's wastes chloride through the kidney. Both lead to hypochloremia. Liddle and Gitelman, sickle cell and Fanconi are not the genetic causes the deck lists.")
            ]
          }),
          S(6, "Pop quiz: ECG in hypermagnesemia", {
            html: "<ul><li>What ECG findings are most consistent with hypermagnesemia?</li><li>U wave formation</li><li>Torsades de pointes</li><li><b>Prolonged P-R interval</b> ← answer</li><li>Shortened QRS</li><li>Peak T waves</li></ul>" + QUIZ,
            why: "<p>High Mg acts like a <b>calcium-channel blocker</b>: <b>long PR</b>, wider QRS, longer QT (slide 92). U waves = low K; torsades = low Mg; peaked T = high K.</p>",
            q: [
              Q("Which ECG finding fits hypermagnesemia?", "Prolonged PR interval", ["U waves", "Peaked T waves", "Torsades de pointes"], "Magnesium blocks calcium channels and slows conduction through the AV node, so high magnesium prolongs the PR interval and widens the QRS. U waves point to low potassium, peaked T waves to high potassium, and torsades to low magnesium."),
              Q("U waves on an ECG point to which electrolyte problem?", "Hypokalemia", ["Hypermagnesemia", "Hyperkalemia", "Hyperphosphatemia"], "In hypokalemia, repolarization is slowed, so the T wave flattens and a U wave appears after it. That is the classic low potassium pattern. Hyperkalemia gives peaked T waves, the opposite picture.")
            ]
          }),
          S(7, "Pop quiz: the orphan", {
            html: "<ul><li>Which of the following electrolytes is considered the \"orphan\"?</li><li>Calcium</li><li>Potassium</li><li>Chloride</li><li><b>Magnesium</b> ← answer</li><li>Phosphate</li></ul>" + QUIZ,
            why: "<p><b>Magnesium</b> is the orphan: <b>no known hormone or enzyme</b> directly adjusts its balance, and it doesn't move readily between bone/cells and the blood (slide 68).</p>",
            q: [
              Q("Which electrolyte is called \"the orphan\"?", "Magnesium", ["Phosphate", "Calcium", "Chloride"], "Magnesium is called the orphan because no single hormone directly regulates it, unlike calcium and phosphate, which PTH and vitamin D control. The kidney adjusts magnesium on its own. That is why it is often forgotten and needs to be checked separately.")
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
              Q("Which of these is an anion?", "Phosphate", ["Magnesium", "Potassium", "Calcium"], "Phosphate carries a negative charge, so it is an anion, like chloride and bicarbonate. Magnesium, potassium and calcium are all positively charged cations."),
              Q("Which of these is a cation?", "Magnesium", ["Chloride", "Bicarbonate", "Proteins"], "Magnesium carries a positive charge, so it is a cation, like sodium, potassium and calcium. Chloride, bicarbonate and proteins are negatively charged anions.")
            ]
          }),
          S(11, "Fluid distribution", {
            pic: "<ul><li>Diagram: total body water 60% of weight; intracellular fluid 2/3; extracellular fluid 1/3, split into interstitial (80%) and plasma (20%).</li></ul>",
            why: "<p>Picture three boxes: the big ICF box (2/3), then the ECF (1/3) split into interstitial fluid (4/5) and plasma (1/5).</p>",
            q: [
              Q("Plasma is what share of the extracellular fluid?", "1/5 (20%)", ["4/5 (80%)", "1/3", "2/3"], "The ECF is split into interstitial fluid, about four fifths, and plasma, about one fifth. So plasma is only 20 percent of the ECF. One third and two thirds describe how total body water splits between ECF and ICF.")
            ]
          }),
          S(12, "Electrolyte distribution", {
            pic: "<ul><li>Bar chart of ions by compartment: plasma and interstitial fluid are high in Na and Cl (plus HCO3); intracellular fluid is high in K, Mg, phosphate and protein.</li></ul>",
            why: "<p>Outside cells is salty (<b>Na + Cl</b>); inside cells is <b>K + Mg</b> balanced by <b>phosphate and proteins</b>.</p>",
            q: [
              Q("Which pair of ions dominates the intracellular fluid?", "Potassium and phosphate", ["Sodium and chloride", "Calcium and bicarbonate", "Sodium and bicarbonate"], "Inside cells, potassium is the main cation and phosphate the main anion, along with magnesium and proteins. Sodium and chloride dominate outside cells. That reversal is maintained by the Na-K pump.")
            ]
          }),
          S(13, "\"Normal\" balance", {
            why: "<p>Water ≈ <b>60%</b> of body weight (less with more body fat). <b>ICF (2/3)</b>: cations K, Mg; anions phosphate, proteins. <b>ECF (1/3)</b>: cation Na; anions Cl, bicarbonate.</p>",
            q: [
              Q("Roughly what percent of body weight is water?", "60%", ["40%", "75%", "33%"], "Water makes up roughly 60 percent of body weight in an average adult. It is lower with more body fat, since fat holds little water. The 40 and 75 percent values are wrong for an average adult."),
              Q("Why does an obese person have a lower percent body water?", "Water is inversely proportional to body fat", ["Fat holds more water than muscle", "Obesity raises intracellular sodium", "Obesity expands plasma volume"], "Fat tissue holds very little water compared with muscle, so the more of the body that is fat, the smaller the water share. That is why water is inversely proportional to body fat. Fat does not hold more water than muscle."),
              Q("What are the major extracellular anions?", "Chloride and bicarbonate", ["Phosphate and proteins", "Potassium and magnesium", "Sodium and calcium"], "Outside cells the main anions are chloride and bicarbonate, which balance sodium. Phosphate and proteins are the main anions inside cells. Potassium, magnesium, sodium and calcium are cations.")
            ]
          }),
          S(14, "Draw your own diagram", {
            html: "<ul><li>Draw your own diagram of intracellular and extracellular compartments; indicate the major ions you would find in each.</li><li><b>Intracellular (2/3)</b>: K<sup>+</sup>, Mg<sup>2+</sup> | phosphate, proteins</li><li><b>Extracellular (1/3)</b>: Na<sup>+</sup> | Cl<sup>−</sup>, HCO<sub>3</sub><sup>−</sup> (interstitial 4/5, plasma 1/5)</li></ul><p class=\"ss-note\">The slide asks you to draw it; the filled-in answer comes from slide 13.</p>",
            why: "<p>Drawing it once fixes it: K and phosphate inside, Na and Cl outside.</p>",
            q: [
              Q("In your diagram, which cation goes outside the cell?", "Sodium", ["Potassium", "Magnesium", "Phosphate"], "Sodium is the major cation outside cells, kept there by the Na-K pump. Potassium and magnesium belong inside, and phosphate is an anion, not a cation.")
            ]
          }),
          S(15, "Assessment: what a blood draw measures", {
            why: "<p>A serum level measures only the <b>plasma</b>, which is 1/5 of the ECF, which is 1/3 of body water. A normal serum K can hide a big total-body deficit.</p>",
            q: [
              Q("A serum electrolyte draw measures which compartment?", "Plasma", ["Intracellular fluid", "Interstitial fluid", "Total body water"], "A blood draw samples plasma, so serum electrolytes reflect only the plasma compartment. That is a small slice of total body water. Intracellular and interstitial levels are not directly measured."),
              Q("Why can serum potassium mislead about total-body potassium?", "Most potassium is inside cells, not in plasma", ["Plasma holds most body potassium", "Potassium is not measured in plasma", "Labs report potassium in mmol only"], "About 98 percent of potassium lives inside cells, and plasma is a tiny fraction of body water. So serum potassium can look normal while total body potassium is low, or shift quickly when potassium moves in or out of cells. It is measured in plasma, just not the whole picture.")
            ]
          }),
          S(16, "Assessment: BMP and CMP", {
            why: "<p><b>BMP</b>: Na, K, Cl, CO2/HCO3, BUN, Cr, glucose (+ calcium as the 8th). <b>CMP</b> adds albumin, total protein, AST, ALT, bilirubin, ALP. <b>Mg and phosphate are in neither</b>; order them separately.</p>",
            q: [
              Q("Which electrolytes must be ordered separately from a BMP or CMP?", "Magnesium and phosphate", ["Potassium and chloride", "Sodium and calcium", "Bicarbonate and chloride"], "Neither the BMP nor the CMP includes magnesium or phosphate, so they must be ordered separately. Potassium, chloride, sodium, bicarbonate and usually calcium are already in the BMP. That is why low magnesium is easily missed."),
              Q("What does a CMP add to the BMP?", "Albumin, total protein, AST, ALT, bilirubin and ALP", ["Magnesium and phosphate", "CBC and differential", "Lipase and amylase"], "The CMP is the BMP plus liver and protein tests: albumin, total protein, AST, ALT, bilirubin and alkaline phosphatase. It does not add magnesium, phosphate, a CBC or pancreatic enzymes.")
            ]
          }),
          S(17, "Assessment: units", {
            why: "<p>US labs use <b>mEq/L</b>; SI labs use <b>mmol/L</b>. The lecture uses mEq/L, and normal ranges vary a bit by lab.</p>",
            q: [
              Q("Which unit is the standard US unit for electrolytes?", "mEq/L", ["mmol/L", "mg/kg", "mOsm/kg"], "In the US, electrolytes are reported in milliequivalents per liter, which accounts for each ion's charge. The international system uses mmol per liter. Don't let the unit difference confuse you.")
            ]
          }),
          S(18, "Assessment: urine electrolytes", {
            why: "<p>Urine levels show whether the <b>kidney</b> is appropriately wasting or holding an ion. <b>24-hour</b> = more accurate but slow; <b>spot</b> = quick but can mislead.</p>",
            q: [
              Q("What does a urine electrolyte level tell you?", "Whether the kidney is excreting or retaining the ion appropriately", ["The total-body store of the ion", "The intracellular concentration", "The plasma concentration"], "A urine electrolyte level shows how much of the ion the kidney is excreting, so it tells you whether the kidney is appropriately wasting or holding on to it. For example, high urine potassium with low serum potassium means the kidney is losing it. It does not measure total body stores or plasma levels."),
              Q("Why use a spot urine instead of a 24-hour urine?", "A 24-hour collection is impractical", ["Spot urine is more accurate", "Spot urine measures plasma too", "24-hour urine can't measure potassium"], "A 24-hour urine is more accurate, but collecting every void for a day is impractical, so a spot urine is often used instead. The spot sample is the convenient fallback, not the more accurate test. Both can measure potassium.")
            ]
          }),
          S(19, "Generalities: high and low values", {
            why: "<p>High serum level = too much ion, a <b>shift out</b> of cells, or <b>fluid loss</b>. Low level = too little ion, a <b>shift in</b>, or <b>fluid gain</b>.</p>",
            q: [
              Q("Besides too much of the ion, what can raise a serum electrolyte level?", "A relative fluid loss", ["A relative fluid gain", "A shift of the ion into cells", "Increased renal excretion"], "If water is lost while the ion stays, the remaining ions are more concentrated, so the serum level rises without any extra ion being added. A relative fluid gain would dilute it, and a shift into cells or more excretion would lower it."),
              Q("Which change lowers a serum electrolyte without any ion being lost?", "A relative fluid gain", ["A relative fluid loss", "A shift out of cells", "Decreased renal excretion"], "Extra water dilutes the ion, so the serum concentration falls even though no ion was lost from the body. A relative fluid loss would raise it. Shifts out of cells or less excretion would also raise it.")
            ]
          }),
          S(20, "Generalities: rate of change", {
            why: "<p><b>Rapid</b> change = poorly tolerated, more symptoms; <b>slow</b> change = better tolerated. Correct an abnormality over about the <b>same time frame</b> it developed.</p>",
            q: [
              Q("What mainly determines how symptomatic an electrolyte change is?", "How fast the level changed", ["Which lab measured it", "Whether it was a BMP or CMP", "The patient's blood type"], "The body can adapt to slow changes, so the speed of change largely determines how severe symptoms are. A level that drops quickly causes more symptoms than the same level reached over weeks. The lab or panel used does not matter."),
              Q("How fast should a chronic electrolyte abnormality be corrected?", "Over a time frame similar to how it developed", ["As fast as possible", "Always within one hour", "Only after it causes symptoms"], "Cells adapt to a chronic abnormality, so correcting it too quickly can cause harm. The deck says correction should generally happen over a time frame similar to how it developed. Rushing a chronic correction is the mistake.")
            ]
          })
        ],
        review: [
          Q("A patient's plasma volume is what fraction of total body water?", "About 1/15 (1/5 of the 1/3 ECF)", ["About 1/3", "About 2/3", "About 1/5"], "Plasma is one fifth of the ECF, and the ECF is one third of total body water, so plasma is about one fifteenth of total water. That is why serum levels are such a small window into total body stores. One fifth is only the ECF share."),
          Q("Which ion is the main intracellular cation?", "Potassium", ["Sodium", "Chloride", "Calcium"], "About 98 percent of body potassium is inside cells, making it the main intracellular cation. Sodium is the main extracellular cation. Chloride is an anion."),
          Q("You need a phosphate level along with a BMP; what do you do?", "Order phosphate separately", ["Order a CMP instead", "Phosphate is already in the BMP", "Order a CBC"], "Phosphate is not part of the BMP or the CMP, so it has to be ordered separately. Switching to a CMP adds liver tests, not phosphate. A CBC measures blood cells."),
          Q("Which pair are both intracellular anions?", "Phosphate and proteins", ["Chloride and bicarbonate", "Sodium and potassium", "Chloride and phosphate"], "Inside cells, phosphate and proteins are the main negative ions, balancing potassium and magnesium. Chloride and bicarbonate are the extracellular anions. Sodium and potassium are cations.")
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
              Q("Which tissue holds most of the body's potassium?", "Muscle", ["Bone", "Liver", "Plasma"], "About 98 percent of potassium is inside cells, and muscle is the largest tissue, so it holds most of the body's potassium. That is also why muscle breakdown releases a lot of potassium. Plasma holds very little."),
              Q("What share of dietary potassium is absorbed in the intestine?", "90%", ["33%", "50%", "70%"], "About 90 percent of dietary potassium is absorbed by passive diffusion, mainly in the small intestine. That is why diet can quickly raise potassium in someone whose kidneys cannot excrete it. The lower percentages are wrong."),
              Q("What is the deck's normal serum potassium range?", "3.7-5.2 mEq/L", ["1.5-2.5 mEq/L", "2.5-4.5 mEq/L", "97-107 mEq/L"], "The deck's normal potassium range is 3.7 to 5.2 mEq/L. The 1.5 to 2.5 range is magnesium, 2.5 to 4.5 is phosphate (mg/dL), and 97 to 107 is chloride.")
            ]
          }),
          S(23, "Foods high in potassium", {
            pic: "<ul><li>Table of high-potassium foods: highest in dried figs and molasses; high in dried fruits, nuts, avocados, bran, wheat germ and lima beans; also vegetables, bananas, cantaloupe, kiwis, oranges, mangos and meats.</li></ul>",
            why: "<p>Know the classic high-K foods for diet advice: <b>dried fruit (figs), avocados, bananas, potatoes, spinach, tomatoes, oranges</b>. Useful both ways: add them in hypokalemia, limit them in ESRD.</p>",
            q: [
              Q("Which food is highest in potassium on the deck's table?", "Dried figs", ["White rice", "Chicken breast", "Apples"], "On the deck's table, dried figs and molasses are the highest potassium foods. White rice, chicken breast and apples are lower. Knowing high potassium foods matters for kidney patients."),
              Q("A patient with ESRD should limit which food?", "Avocados", ["White bread", "Egg whites", "Rice"], "Avocados are high in potassium, and a patient with ESRD cannot excrete potassium well, so they must limit it to avoid hyperkalemia. White bread, egg whites and rice are low in potassium.")
            ]
          }),
          S(24, "Potassium: elimination and adaptation", {
            why: "<p><b>90%</b> leaves by the <b>kidneys</b> (rest in stool and sweat). K is <b>reabsorbed in the PCT and loop of Henle</b> and <b>excreted in the DCT</b> in exchange for Na. Kidneys can excrete up to <b>6 mEq/kg/day</b> but always waste at least <b>5 mmol/day</b>. <b>Adaptation</b>: higher intake → higher urine K.</p>",
            q: [
              Q("Where in the nephron is potassium excreted?", "Distal convoluted tubule", ["Proximal convoluted tubule", "Loop of Henle", "Glomerulus"], "Potassium is secreted into the urine in the distal convoluted tubule and collecting duct, in exchange for sodium under aldosterone. The proximal tubule and loop of Henle reabsorb it. The glomerulus filters it but does not regulate excretion."),
              Q("What is potassium adaptation?", "Higher intake leads to higher urinary excretion", ["Cells absorb more K with age", "The gut stops absorbing K when levels rise", "Bone stores release K slowly"], "Potassium adaptation means healthy kidneys raise potassium excretion when intake rises, keeping serum levels steady. That is why a healthy person rarely gets hyperkalemia from diet alone. It is a kidney response, not a gut or bone one."),
              Q("Why can a patient eating no potassium still become hypokalemic?", "The kidneys always waste at least some potassium", ["The gut secretes all potassium", "Cells release K into urine", "Aldosterone stops working without intake"], "Even with no potassium intake, the kidney keeps losing a small minimum amount each day, so total body potassium slowly falls. That is why starvation or very poor intake can cause hypokalemia. The gut does not secrete all potassium.")
            ]
          }),
          S(25, "Potassium in the nephron", {
            pic: "<ul><li>Nephron diagram: K<sup>+</sup> reabsorbed back to circulation from the PCT and loop of Henle; K<sup>+</sup> secreted into the urine at the DCT and collecting duct; Bowman's capsule and glomerulus labeled.</li></ul>",
            why: "<p>Front of the nephron (PCT, LOH) <b>takes K back</b>; the back (DCT, collecting duct) <b>secretes K</b> into urine.</p>",
            q: [
              Q("Which two nephron segments reabsorb potassium?", "PCT and loop of Henle", ["DCT and collecting duct", "Glomerulus and Bowman's capsule", "Collecting duct and PCT"], "The proximal convoluted tubule and the loop of Henle reabsorb most filtered potassium back into the circulation. The distal tubule and collecting duct are where potassium is secreted. The glomerulus only filters.")
            ]
          }),
          S(26, "Potassium: regulators", {
            why: "<p><b>Aldosterone</b> makes the kidney <b>keep Na and waste K</b>. The <b>Na-K-ATPase pump</b> in cell membranes controls K <b>shifts</b> between the ECF and ICF.</p>",
            q: [
              Q("What does aldosterone do to potassium?", "Increases renal potassium excretion", ["Increases renal potassium reabsorption", "Moves potassium out of cells", "Blocks gut potassium absorption"], "Aldosterone acts on the distal nephron to reabsorb sodium and secrete potassium in exchange. So more aldosterone means more potassium lost in the urine. That is why hyperaldosteronism causes hypokalemia."),
              Q("What controls shifts of potassium between ECF and ICF?", "The Na-K-ATPase pump", ["Aldosterone alone", "The loop of Henle", "Parathyroid hormone"], "The Na-K-ATPase pump on cell membranes moves potassium into cells and sodium out, which controls shifts between the ECF and ICF. Insulin and beta-agonists stimulate this pump. Aldosterone controls renal excretion, not cell shifts.")
            ]
          }),
          S(27, "Potassium: Na-K pump animation", {
            pic: "<ul><li>Video slide: animation of the Na-K-ATPase pump.</li></ul>",
            why: "<p>The pump moves <b>3 Na out</b> and <b>2 K in</b> per ATP (standard teaching), which keeps K high inside cells and Na high outside.</p>",
            q: [
              Q("Per cycle, the Na-K-ATPase pump moves what?", "3 Na out and 2 K in", ["2 Na out and 3 K in", "3 K out and 2 Na in", "1 Na out and 1 K in"], "Each cycle the pump uses one ATP to move 3 sodium ions out and 2 potassium ions in (standard teaching). That uneven exchange keeps potassium high inside cells and sodium high outside, and makes the cell interior negative. The reversed ratios are the trap.")
            ]
          }),
          S(28, "Potassium: roles", {
            why: "<p>With Na, K regulates <b>water and acid-base balance</b>; the Na-K flux makes the <b>electrical potential</b> for nerve impulses and muscle contraction; pumping Na out <b>prevents cell edema</b>.</p>",
            q: [
              Q("Why does cell swelling follow pump failure?", "Sodium stays in the cell and water follows it", ["Potassium leaves and pulls water out", "Chloride exits the cell", "Proteins leave the cell"], "The pump constantly pushes sodium out of cells, and water follows sodium. If the pump fails, sodium builds up inside and water flows in after it, so the cell swells. Potassium leaving would not pull water in."),
              Q("Why do potassium problems cause arrhythmias and weakness?", "The Na-K flux sets the electrical potential of nerve and muscle", ["Potassium builds bone", "Potassium is a clotting cofactor", "Potassium carries oxygen"], "The difference in sodium and potassium across nerve and muscle membranes sets the resting electrical potential that lets them fire. When potassium is too high or too low, that potential shifts, so the heart can develop arrhythmias and muscles become weak. Potassium does not build bone or carry oxygen.")
            ]
          }),
          S(29, "Potassium: roles (continued)", {
            why: "<p>K also helps <b>protein synthesis</b>, <b>carbohydrate metabolism</b> and converting <b>glucose to glycogen</b> for liver storage.</p>",
            q: [
              Q("Potassium helps store glucose in the liver as what?", "Glycogen", ["Fat", "Protein", "Lactate"], "Potassium is needed to convert glucose into glycogen for storage in the liver. That is part of why insulin, which drives glucose into cells, also moves potassium into cells. Fat, protein and lactate are not the storage form here.")
            ]
          })
        ],
        review: [
          Q("Potassium is reabsorbed early in the nephron and excreted where?", "Distal convoluted tubule", ["Loop of Henle", "PCT", "Glomerulus"], "The proximal tubule and loop of Henle reabsorb most filtered potassium, and the distal convoluted tubule then secretes potassium into the urine in exchange for sodium. That distal step is where excretion is regulated. The glomerulus only filters."),
          Q("A patient with an aldosterone-producing tumor will have what potassium level?", "Low", ["High", "Normal", "Only low after meals"], "An aldosterone-producing tumor (Conn syndrome) floods the distal nephron with aldosterone, which reabsorbs sodium and secretes potassium. The result is potassium wasting and hypokalemia, often with hypertension. Potassium would not be high."),
          Q("About how much potassium do the kidneys excrete compared with the gut and sweat?", "About 90%", ["About 50%", "About 10%", "About 33%"], "The kidneys excrete about 90 percent of the potassium the body gets rid of, and stool and sweat handle the remaining 10 percent. That is why kidney failure is the main setting for hyperkalemia."),
          Q("Which statement about intake alone and potassium is true?", "Higher intake is matched by higher urine K in health", ["High intake always causes hyperkalemia", "Low intake alone is the most common cause of hypokalemia", "Intake does not affect urine K"], "In healthy people, the kidneys raise potassium excretion to match higher intake, so serum potassium stays normal. High intake alone rarely causes hyperkalemia unless the kidneys fail. Low intake alone is rarely the only cause of hypokalemia.")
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
              Q("What serum potassium defines hypokalemia?", "Below 3.5 mEq/L", ["Below 3.0 mEq/L", "Below 2.5 mEq/L", "Below 3.7 mEq/L"], "The deck defines hypokalemia as serum potassium below 3.5 mEq/L. Below 2.5 is critically low. The 3.7 figure is the bottom of the deck's normal range, not the hypokalemia cutoff."),
              Q("What potassium level is critically low?", "Below 2.5 mEq/L", ["Below 3.5 mEq/L", "Below 3.0 mEq/L", "Below 1.5 mEq/L"], "Potassium below 2.5 mEq/L is critically low, because that is where rhabdomyolysis, paralysis and dangerous arrhythmias appear. Below 3.5 is simple hypokalemia. Below 1.5 is not the defined critical value.")
            ]
          }),
          S(32, "Hypokalemia: four mechanisms", {
            why: "<p>Four ways in: <b>low intake</b> (rarely alone), <b>shift into cells</b>, <b>extra-renal loss</b> (GI, sweat), <b>renal loss</b>.</p>",
            q: [
              Q("Which mechanism is rarely the only cause of hypokalemia?", "Insufficient dietary intake", ["Renal potassium loss", "GI potassium loss", "Shift into cells"], "The kidneys can cut potassium excretion when intake falls, so low intake alone rarely causes significant hypokalemia. It usually makes another cause, such as diuretics or diarrhea, worse. Renal loss, GI loss and shifts can each cause it alone.")
            ]
          }),
          S(33, "Etiologies: shift into cells", {
            why: "<p>Anything that speeds the <b>Na-K pump</b> drives K into cells: <b>insulin</b>, <b>β-agonists</b> (albuterol (Ventolin/ProAir), terbutaline, dobutamine), <b>catecholamines</b> (dopamine, epinephrine, norepinephrine). <b>Alkalosis</b>: H<sup>+</sup> leaves cells, K enters; K falls <b>0.4</b> per 0.1 rise in pH.</p>",
            q: [
              Q("How do insulin and albuterol lower serum potassium?", "They speed the Na-K pump, shifting K into cells", ["They increase renal K excretion", "They block gut K absorption", "They raise aldosterone"], "Insulin and beta-agonists such as albuterol stimulate the Na-K-ATPase pump, which pulls potassium from the blood into cells. Total body potassium does not change, but serum potassium falls. That is also why they are used to treat hyperkalemia."),
              Q("Serum K is 4.0 and pH rises from 7.40 to 7.50; what is the expected K?", "About 3.6", ["About 3.3", "About 4.4", "About 4.7"], "Potassium falls about 0.4 mEq/L for each 0.1 rise in pH, because hydrogen ions leave cells and potassium moves in to replace them. A rise from 7.40 to 7.50 is 0.1, so 4.0 drops to about 3.6. Rising values would fit acidosis instead."),
              Q("Why does alkalosis lower serum potassium?", "H+ leaves cells and K+ enters to keep electroneutrality", ["Alkalosis increases aldosterone directly", "Alkalosis increases GI potassium loss", "K binds to bicarbonate in plasma"], "In alkalosis, hydrogen ions move out of cells to buffer the blood, and potassium moves into cells to keep the electrical charge balanced. That shift lowers serum potassium. Bicarbonate does not bind potassium in plasma.")
            ]
          }),
          S(34, "Etiologies: intake and extra-renal loss", {
            why: "<p>Low intake compounds other causes (normal 40-120 mEq/day). <b>Extra-renal loss</b>: GI tract, heavy sweating. In <b>developing countries</b> the most common cause is <b>GI loss from infectious diarrhea</b>.</p>",
            q: [
              Q("What is the most common cause of hypokalemia in developing countries?", "GI loss from infectious diarrhea", ["Diuretics", "Insulin", "Hypomagnesemia"], "In developing countries, infectious diarrhea is common, and diarrheal stool is rich in potassium, so GI loss is the leading cause of hypokalemia there. In the US, drugs such as diuretics lead instead."),
              Q("Heavy sweating causes which type of potassium loss?", "Extra-renal", ["Renal", "Transcellular shift", "Dilutional"], "Sweat contains potassium, so heavy sweating loses potassium outside the kidney, which is extra-renal loss. Renal loss comes through the urine, and a transcellular shift moves potassium into cells without losing it.")
            ]
          }),
          S(35, "Etiologies: periodic paralysis and hypothermia", {
            why: "<p><b>Hypokalemic periodic paralysis</b>: rare <b>autosomal dominant</b> disorder with sudden K drops and paralysis. <b>Hypothermia</b> drives K into cells, but <b>end-stage</b> hypothermia causes necrosis and <b>hyperkalemia</b>.</p>",
            q: [
              Q("What is the inheritance of hypokalemic periodic paralysis?", "Autosomal dominant", ["Autosomal recessive", "X-linked", "Mitochondrial"], "Hypokalemic periodic paralysis is a rare autosomal dominant disorder that causes sudden drops in potassium as it shifts into cells, leading to episodes of muscle paralysis. It is not recessive or X-linked."),
              Q("What happens to potassium in end-stage hypothermia?", "It rises from tissue necrosis", ["It falls further into cells", "It stays normal", "It is lost in urine"], "Early hypothermia drives potassium into cells and lowers it, but in end-stage hypothermia tissues begin to die and release their potassium. That makes serum potassium rise. A very high potassium in hypothermia is a grim sign.")
            ]
          }),
          S(36, "Etiologies: hypomagnesemia", {
            why: "<p>Mg is a cofactor for K uptake; low Mg opens more K channels and raises <b>urinary K loss</b>. <b>Correct Mg first</b> or K replacement won't work.</p>",
            q: [
              Q("Hypokalemia won't correct despite KCl; what should you check?", "Serum magnesium", ["Serum chloride", "Serum phosphate", "Serum calcium"], "Low magnesium keeps the kidney wasting potassium, so potassium replacement fails until magnesium is corrected. Checking and fixing magnesium is the key step when hypokalemia is refractory. Chloride, phosphate and calcium do not cause refractory potassium loss."),
              Q("How does low magnesium worsen hypokalemia?", "It increases renal potassium loss", ["It shifts K out of cells", "It blocks aldosterone", "It increases gut K absorption"], "Magnesium normally blocks potassium channels in the distal nephron, and low magnesium leaves them open so more potassium is lost in the urine. Magnesium is also a cofactor for cellular potassium uptake. So potassium cannot be maintained until magnesium is replaced.")
            ]
          }),
          S(37, "Etiologies: drugs (MCC in the US)", {
            pic: "<ul><li>Table of drugs causing hypokalemia. <b>Transcellular shift</b>: β2 agonists (epinephrine), decongestants, bronchodilators, tocolytics, theophylline, caffeine, verapamil intoxication, chloroquine, insulin overdose. <b>Renal loss</b>: diuretics (acetazolamide, thiazides, chlorthalidone, furosemide), mineralocorticoids (fludrocortisone), high-dose glucocorticoids, high-dose antibiotics (penicillin, nafcillin), Mg-depleting drugs (aminoglycosides, cisplatin, foscarnet, amphotericin B). <b>Stool loss</b>: phenolphthalein, sodium polystyrene sulfonate.</li></ul>",
            why: "<p><b>Drugs are the most common cause in the US.</b> Group them: <b>shift</b> (β-agonists, theophylline, insulin), <b>renal loss</b> (furosemide (Lasix), HCTZ, acetazolamide (Diamox), fludrocortisone (Florinef), high-dose steroids, penicillins, Mg-wasting drugs), <b>stool loss</b> (sodium polystyrene sulfonate (Kayexalate)).</p>",
            q: [
              Q("What is the most common cause of hypokalemia in the US?", "Drugs", ["Diarrhea", "Low intake", "Genetic syndromes"], "In the US, medications such as diuretics, beta-agonists and insulin are the most common cause of hypokalemia. Diarrhea leads in developing countries. Low intake and genetic syndromes are much less common."),
              Q("Theophylline lowers potassium by which mechanism?", "Transcellular shift into cells", ["Renal loss", "Stool loss", "Low intake"], "Theophylline stimulates beta receptors and the Na-K pump, so it shifts potassium into cells rather than removing it from the body. The deck groups it with the transcellular shift drugs. It is not a renal or stool loss."),
              Q("Sodium polystyrene sulfonate (Kayexalate) lowers potassium through which route?", "Stool loss", ["Renal loss", "Shift into cells", "Sweat loss"], "Sodium polystyrene sulfonate (Kayexalate) is a resin that binds potassium in the gut in exchange for sodium, so the potassium leaves in the stool. That is why it lowers potassium and can overshoot into hypokalemia. It does not act on the kidney.")
            ]
          }),
          S(38, "Etiologies: renal loss", {
            why: "<p><b>Loop and thiazide diuretics</b>; <b>mineralocorticoid excess</b> (Cushing = high cortisol; <b>Conn</b> = aldosterone tumor); genetic: <b>Gitelman and Bartter</b> (autosomal recessive), <b>Liddle</b> (autosomal dominant); <b>vomiting/NG suction</b>.</p>",
            q: [
              Q("Which syndrome is an aldosterone-producing tumor?", "Conn syndrome", ["Cushing syndrome", "Liddle syndrome", "Bartter syndrome"], "Conn syndrome is primary hyperaldosteronism, usually from an aldosterone-producing adrenal tumor, causing hypertension and hypokalemia. Cushing syndrome is cortisol excess, Liddle is an inherited sodium channel defect, and Bartter is a loop transporter defect."),
              Q("Which genetic cause of hypokalemia is autosomal dominant?", "Liddle syndrome", ["Gitelman syndrome", "Bartter syndrome", "Cystic fibrosis"], "Liddle syndrome is autosomal dominant and keeps the distal sodium channel switched on, so sodium is reabsorbed and potassium wasted, causing hypertension and hypokalemia. Gitelman and Bartter syndromes are autosomal recessive."),
              Q("A patient with weeks of vomiting has which hypokalemia category per the deck?", "Renal loss", ["Stool loss", "Low intake only", "Transcellular shift only"], "Vomiting loses acid, causing metabolic alkalosis, and the volume loss raises aldosterone, so the kidney wastes potassium. That is why the deck lists vomiting and NG suction under renal loss rather than GI loss. Gastric fluid itself has little potassium.")
            ]
          }),
          S(39, "Clinical manifestations: below 3.0", {
            why: "<p>Usually <b>asymptomatic until K &lt;3.0</b>. Then: thirst, anorexia, N/V, <b>constipation</b>, abdominal distension, <b>muscle weakness and cramps</b>, plus symptoms of the cause.</p>",
            q: [
              Q("At what level does hypokalemia usually start causing symptoms?", "Below 3.0 mEq/L", ["Below 3.5 mEq/L", "Below 2.0 mEq/L", "Below 4.0 mEq/L"], "Most people with hypokalemia have no symptoms until potassium falls below 3.0 mEq/L. Below 2.5 brings rhabdomyolysis, and below 2.0 paralysis. Being below 3.5 alone usually causes no symptoms."),
              Q("Which GI symptom fits hypokalemia?", "Constipation", ["Diarrhea", "Hematemesis", "Melena"], "Low potassium weakens smooth muscle in the gut, slowing motility and causing constipation, sometimes ileus. Diarrhea is a cause of hypokalemia, not a symptom of it. Hematemesis and melena point to bleeding.")
            ]
          }),
          S(40, "Clinical manifestations: severe", {
            why: "<p><b>&lt;2.5</b>: hyporeflexia, <b>rhabdomyolysis</b>, confusion/depression. <b>&lt;2.0</b>: <b>flaccid paralysis</b> and <b>respiratory failure</b> from diaphragm weakness.</p>",
            q: [
              Q("K is 1.8 mEq/L; which complication is most feared?", "Respiratory failure from diaphragm weakness", ["Tetany", "Seizures from cerebral edema", "Hypertensive crisis"], "Below 2.0 mEq/L, hypokalemia causes flaccid paralysis, and when that reaches the diaphragm, breathing fails. Tetany fits low calcium or magnesium, and cerebral edema fits sodium problems."),
              Q("Rhabdomyolysis appears at what potassium level?", "Below 2.5 mEq/L", ["Below 3.5 mEq/L", "Below 3.0 mEq/L", "Above 6.0 mEq/L"], "Severe hypokalemia below 2.5 mEq/L impairs muscle blood flow and energy use, so muscle breaks down, causing rhabdomyolysis. Milder levels cause weakness but not breakdown. High potassium does not cause it.")
            ]
          }),
          S(41, "Hypokalemia: ECG", {
            why: "<p>Hallmark: <b>flattened, broad T waves</b> with <b>prominent U waves</b>; may <b>prolong QT</b>; ectopic ventricular beats → <b>VT</b>. Highest risk: older patients, heart disease, antiarrhythmics such as <b>digoxin (Lanoxin)</b>.</p>",
            q: [
              Q("What is the hallmark ECG of hypokalemia?", "Flat, broad T waves with prominent U waves", ["Peaked T waves", "Prolonged PR and wide QRS", "Sine wave pattern"], "Low potassium slows ventricular repolarization, so the T wave flattens and broadens and a U wave appears after it. That is the hallmark. Peaked T waves belong to hyperkalemia, and a prolonged PR with wide QRS fits hypermagnesemia."),
              Q("Which patient with hypokalemia has the highest arrhythmia risk?", "An older patient on digoxin (Lanoxin)", ["A young athlete", "A patient on a statin", "A patient on a PPI"], "Hypokalemia makes the heart more irritable, and digoxin (Lanoxin) toxicity worsens when potassium is low because digoxin competes with potassium at the Na-K pump. Older age and heart disease add risk. A young athlete is low risk.")
            ]
          }),
          S(42, "Hypokalemia: diagnosis", {
            why: "<p>K <b>&lt;3.5</b> makes the diagnosis. The cause is usually clear from the <b>history</b> (diarrhea, diuretic). Drugs first; if not drugs, then <b>metabolic alkalosis</b> or <b>stool loss</b>.</p>",
            q: [
              Q("If no drug explains the hypokalemia, what are the next most common causes?", "Metabolic alkalosis or diarrhea", ["Liddle or Bartter syndrome", "Hypothermia or periodic paralysis", "Low dietary intake"], "After drugs, the most common causes of hypokalemia are metabolic alkalosis, which drives potassium into cells and into the urine, and diarrhea, which loses it in stool. Genetic syndromes, hypothermia and low intake are less common."),
              Q("What is the most useful first step to find the cause of hypokalemia?", "A thorough history with medication list", ["A 24-hour urine", "A renal ultrasound", "An aldosterone level"], "The cause of hypokalemia is usually obvious from the history, such as diarrhea, vomiting or diuretic use. A careful history with the medication list finds it quickly. Urine tests and aldosterone levels are for when the cause is unclear.")
            ]
          }),
          S(43, "Hypokalemia: supplemental workup", {
            why: "<p><b>Urine K &lt;20</b> = appropriately low → <b>non-renal</b> cause (diarrhea). <b>Urine K &gt;40</b> = inappropriately high → <b>renal</b> cause (mineralocorticoid excess). Also: acid-base, <b>serum Mg</b>, ECG/monitoring.</p>",
            q: [
              Q("Hypokalemia with urine K of 12 mEq/L suggests what?", "A non-renal cause such as diarrhea", ["A renal cause such as Conn syndrome", "Diuretic use", "Liddle syndrome"], "A urine potassium under 20 mEq/L means the kidney is appropriately holding on to potassium, so the loss is happening elsewhere, usually the gut. Diuretics, Conn syndrome and Liddle syndrome all cause renal wasting with high urine potassium."),
              Q("Hypokalemia with urine K of 55 mEq/L suggests what?", "A renal cause such as mineralocorticoid excess", ["Diarrhea", "Low intake", "Laxative use"], "When serum potassium is low, a healthy kidney should excrete very little, so a urine potassium over 40 mEq/L means the kidney is wasting it. That points to a renal cause such as mineralocorticoid excess or diuretics. Diarrhea and laxatives cause low urine potassium.")
            ]
          }),
          S(44, "Hypokalemia: goals of treatment", {
            why: "<p>Prevent the killers (arrhythmia, paralysis, rhabdo, diaphragm weakness), <b>replace the deficit</b>, <b>fix the cause</b>: treat low Mg, and stop or lower offending drugs.</p>",
            q: [
              Q("Which step is part of correcting the underlying cause of hypokalemia?", "Treat low magnesium and stop offending drugs", ["Give calcium gluconate", "Start a K-restricted diet", "Give IV insulin"], "Hypokalemia will keep coming back unless its driver is removed, so treating low magnesium and stopping offending drugs is part of correcting the cause. Calcium gluconate and insulin treat hyperkalemia. A potassium-restricted diet would worsen it.")
            ]
          }),
          S(45, "Replacement: mild to moderate", {
            why: "<p><b>3.0-3.5</b> without serious signs: <b>oral</b> is safest. Raise dietary K (figs, avocados, potatoes, spinach, prunes, tomatoes, bananas) and give PO supplements. Food K is mostly <b>potassium phosphate</b>, so diuretic-induced hypokalemia needs <b>potassium chloride</b> to fix the chloride deficit too.</p>",
            q: [
              Q("K is 3.2 with no symptoms; what is the safest route of replacement?", "Oral", ["IV push", "IV infusion", "Intramuscular"], "Oral potassium is safest for mild to moderate hypokalemia without serious symptoms, because it is absorbed gradually and cannot cause the sudden spike an IV dose can. IV push is never used. IM injection is not a route for potassium."),
              Q("Why does diuretic-induced hypokalemia need potassium chloride rather than diet alone?", "It also has a chloride deficit, and food K is mostly phosphate", ["Food has no potassium", "KCl works faster IV", "Phosphate raises aldosterone"], "Diuretics lose chloride as well as potassium, causing metabolic alkalosis, so potassium chloride replaces both. Potassium in food comes mostly as phosphate or citrate and does not fix the chloride deficit. Food does contain potassium.")
            ]
          }),
          S(46, "Replacement: oral dosing", {
            why: "<p><b>10-20 mEq PO 2-4 times a day</b> (20-80 mEq/day). <b>KCl</b> (Klor-Con, K-Dur) is most used; <b>K bicarbonate</b> for <b>metabolic acidosis</b>. Rule: <b>10 mEq raises serum K by 0.1</b>. The 20 mEq tablet is a large \"horse pill\".</p>",
            q: [
              Q("K is 3.3; about how much oral potassium raises it to 3.5?", "20 mEq", ["10 mEq", "40 mEq", "80 mEq"], "Each 10 mEq of oral potassium raises serum potassium about 0.1 mEq/L. Going from 3.3 to 3.5 is a 0.2 rise, so about 20 mEq is needed. The deck's LO asks for this dosing."),
              Q("Which oral potassium fits a patient with metabolic acidosis?", "Potassium bicarbonate", ["Potassium chloride", "Potassium phosphate", "Potassium citrate IV"], "Potassium bicarbonate replaces potassium and also supplies a base, which helps correct metabolic acidosis. Potassium chloride would add chloride and is better for alkalosis. Potassium citrate is oral, not IV."),
              Q("What is the usual oral potassium regimen?", "10-20 mEq 2-4 times a day", ["40 mEq once a week", "100 mEq once daily", "5 mEq every hour"], "The usual oral regimen is 10 to 20 mEq two to four times a day, for a total of 20 to 80 mEq. Splitting doses reduces GI upset and avoids spikes. One large daily or weekly dose is not used.")
            ]
          }),
          S(47, "Replacement: severe", {
            why: "<p><b>K &lt;3.0</b> or serious signs: <b>IV KCl 20 mEq in 250 mL NS at 100 mL/h</b> on a pump, <b>never more than 10 mEq/h</b>; <b>continuous ECG</b>; check K <b>every 3 hours</b> until above 3.0 and symptoms resolve, then switch to the oral regimen.</p>",
            q: [
              Q("What is the maximum IV potassium rate in the deck's regimen?", "10 mEq per hour", ["20 mEq per hour", "40 mEq per hour", "5 mEq per hour"], "IV potassium must not exceed 10 mEq per hour in the deck's regimen, because faster rates can cause dangerous arrhythmias or cardiac arrest. Higher rates such as 20 or 40 mEq per hour are not given this way. The LO asks for this rate."),
              Q("How often is potassium rechecked during IV replacement?", "Every 3 hours", ["Every 30 minutes", "Every 12 hours", "Once daily"], "During IV replacement, potassium is rechecked every 3 hours until it rises above 3.0, so you can adjust and avoid overshoot. Every 30 minutes is too often, and once daily is too slow for severe hypokalemia."),
              Q("K is 2.7 with weakness and PVCs; what is the right plan?", "IV KCl on a pump with continuous ECG monitoring", ["Oral KCl 20 mEq and discharge", "IV KCl push over 2 minutes", "Calcium gluconate"], "Potassium of 2.7 with weakness and PVCs is severe and symptomatic, so it needs IV potassium chloride on a pump at a controlled rate with continuous ECG monitoring. An IV push could stop the heart. Calcium gluconate is for hyperkalemia.")
            ]
          }),
          S(48, "Why so judicious?", {
            pic: "<ul><li>Photo of a lethal-injection chamber: potassium chloride is the drug used to stop the heart.</li></ul>",
            why: "<p>A rapid IV <b>bolus of potassium stops the heart</b>; that is why IV K is <b>never pushed</b>, always runs on a <b>pump</b>, and is capped at 10 mEq/h.</p>",
            q: [
              Q("Why is potassium never given as an IV push?", "A rapid bolus can cause fatal cardiac arrest", ["It burns the vein only", "It is inactivated in the blood", "It causes hypoglycemia"], "A rapid IV bolus of potassium depolarizes heart muscle so it cannot contract, causing fatal cardiac arrest, which is why it is used in lethal injection. That is why it is always given slowly on a pump.")
            ]
          }),
          S(49, "Hypokalemia: disposition", {
            why: "<p>Severe cases are <b>admitted</b>; all need <b>PCP</b> follow-up, and possibly <b>nephrology</b> or <b>endocrinology</b>.</p>",
            q: [
              Q("Which patients with hypokalemia need admission?", "Severe cases", ["Every patient", "Only those on diuretics", "Only those with diarrhea"], "Severe hypokalemia needs IV replacement and cardiac monitoring, which requires admission. Mild cases can be treated with oral potassium at home. Diuretic use or diarrhea alone does not decide admission.")
            ]
          })
        ],
        review: [
          Q("A patient on high-dose albuterol (ProAir) for asthma gets weak; what electrolyte change fits?", "Hypokalemia from shift into cells", ["Hyperkalemia from cell lysis", "Hypomagnesemia from renal loss", "Hyperchloremia"], "High doses of albuterol (ProAir) stimulate beta-2 receptors and the Na-K pump, moving potassium into cells. Serum potassium falls and the patient becomes weak. That is a shift, not a loss."),
          Q("A patient on furosemide (Lasix) has K 3.1 and Mg 1.1; what comes first?", "Correct the magnesium along with potassium", ["Give potassium only", "Stop all fluids", "Give calcium gluconate"], "Furosemide (Lasix) wastes both potassium and magnesium, and low magnesium keeps the kidney losing potassium. So magnesium must be corrected along with potassium, or potassium replacement will fail. Calcium gluconate is for hyperkalemia."),
          Q("Hypokalemia with hypertension and high urine K suggests what?", "Mineralocorticoid excess such as Conn syndrome", ["Diarrhea", "Laxative abuse", "Low intake"], "High blood pressure with low potassium and high urine potassium means the kidney is wasting potassium under too much mineralocorticoid. That points to aldosterone excess such as Conn syndrome. Diarrhea and laxatives cause low urine potassium and do not raise blood pressure."),
          Q("K is 2.4; which ECG finding do you expect?", "U waves", ["Peaked T waves", "Short QT", "Wide sine waves"], "Severe hypokalemia slows ventricular repolarization, flattening the T wave and producing a prominent U wave after it. Peaked T waves and sine waves belong to hyperkalemia. Low potassium tends to lengthen, not shorten, the QT."),
          Q("What IV fluid carries the potassium in the deck's severe regimen?", "250 mL of 0.9% normal saline", ["1 L of D5W", "50 mL sterile water", "500 mL of D10"], "In the deck's severe regimen, 20 mEq of potassium chloride is mixed in 250 mL of 0.9 percent normal saline and run at 100 mL per hour, which keeps the rate under 10 mEq per hour. Dextrose fluids are avoided because the insulin they trigger pushes potassium into cells. The LO asks for this regimen.")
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
              Q("What serum potassium defines hyperkalemia?", "Above 5.5 mEq/L", ["Above 5.0 mEq/L", "Above 6.5 mEq/L", "Above 5.2 mEq/L"], "The deck defines hyperkalemia as serum potassium above 5.5 mEq/L, and above 6.5 is critically high. The 5.2 figure is the top of the deck's normal range, not the hyperkalemia cutoff."),
              Q("What potassium level is critically high?", "Above 6.5 mEq/L", ["Above 5.5 mEq/L", "Above 6.0 mEq/L", "Above 7.5 mEq/L"], "Potassium above 6.5 mEq/L is critically high, because the risk of conduction blocks and fatal arrhythmias rises sharply there. Above 5.5 is simple hyperkalemia. The 7.5 value is where PR and QRS changes appear on the ladder."),
              Q("Why doesn't a high-potassium diet alone cause hyperkalemia in healthy people?", "Healthy kidneys raise excretion to match intake", ["The gut doesn't absorb dietary potassium", "Cells destroy excess potassium", "Aldosterone falls with intake"], "Healthy kidneys raise potassium excretion when intake goes up, a process called potassium adaptation, so serum potassium stays normal. The gut absorbs dietary potassium well, so that is not the reason. Hyperkalemia from diet needs failing kidneys.")
            ]
          }),
          S(52, "Etiologies: pseudohyperkalemia", {
            why: "<p><b>Most common cause overall</b>: <b>pseudohyperkalemia</b>. Traumatic draws (lysis), <b>tourniquet and fist clenching</b> (raises K 1-2 mEq/L), old samples, marked <b>thrombocytosis or leukocytosis</b>. Suspect it when the patient is <b>asymptomatic, the ECG is normal</b> and there is no cause.</p>",
            q: [
              Q("What is the most common cause of a high potassium result in the general population?", "Pseudohyperkalemia", ["Renal failure", "ACE inhibitors", "Metabolic acidosis"], "In the general population, most high potassium results are spurious, caused by the blood draw itself, such as cells breaking in the tube. That is pseudohyperkalemia. Renal failure is the most common cause of true hyperkalemia."),
              Q("K is 6.1 in a well patient with a normal ECG after a difficult draw; next step?", "Repeat the potassium", ["Give calcium gluconate", "Start dialysis", "Give insulin and glucose"], "A well patient with a normal ECG and a difficult draw most likely has pseudohyperkalemia from cells breaking in the sample. The right step is to repeat the potassium before treating. Calcium, insulin or dialysis would treat a number that may not be real."),
              Q("How much can fist clenching with a tourniquet raise potassium?", "1-2 mEq/L", ["0.1 mEq/L", "3-4 mEq/L", "5 mEq/L"], "Clenching the fist with a tourniquet on makes forearm muscles release potassium into the local blood, raising the measured level by about 1 to 2 mEq/L. That is enough to create a false hyperkalemia. The tiny and huge values are wrong.")
            ]
          }),
          S(53, "Etiologies: shift out of cells", {
            pic: "<ul><li>Graph: plasma potassium rising after a glucose load in diabetics (insulin deficiency), not in nondiabetics.</li></ul>",
            why: "<p><b>Metabolic acidosis</b>: H<sup>+</sup> into cells, K out; K rises <b>0.7</b> per 0.1 drop in pH. Also tissue breakdown and exercise, <b>beta-blockers</b>, <b>insulin deficiency/hyperglycemia</b>, <b>digitalis</b> (digoxin (Lanoxin)), hyperkalemic periodic paralysis, transfusions.</p>",
            q: [
              Q("K is 4.5 and pH falls from 7.40 to 7.30; what is the expected K?", "About 5.2", ["About 4.9", "About 5.9", "About 3.8"], "In acidosis, hydrogen ions move into cells and potassium moves out, raising serum potassium about 0.7 mEq/L for each 0.1 fall in pH. A drop from 7.40 to 7.30 is 0.1, so 4.5 rises to about 5.2. The 0.4 figure applies to alkalosis."),
              Q("Which drug class shifts potassium out of cells?", "Beta-blockers", ["Beta-agonists", "Loop diuretics", "Thiazides"], "Beta-2 stimulation drives potassium into cells through the Na-K pump, so blocking beta receptors slows that uptake and potassium stays outside. Beta-agonists do the opposite and lower potassium. Loop and thiazide diuretics waste potassium."),
              Q("Why does a diabetic in DKA have high serum K despite total-body depletion?", "Insulin deficiency and acidosis shift K out of cells", ["The kidneys hold K in DKA", "Glucose contains potassium", "Ketones release K from bone"], "Insulin normally moves potassium into cells, and in DKA there is no insulin, plus acidosis pushes potassium out of cells. So serum potassium is high even though urinary losses have drained total body potassium. Once insulin is given, potassium can crash.")
            ]
          }),
          S(54, "Etiologies: potassium load", {
            why: "<p>Supplements (\"self-treating\" cramps), <b>IV K</b>, <b>aged blood</b>, hemolysis, <b>tumor lysis syndrome</b> from chemotherapy.</p>",
            q: [
              Q("A lymphoma patient starts chemotherapy and K rises to 6.8; what is the cause?", "Tumor lysis syndrome", ["Pseudohyperkalemia", "Hypoaldosteronism", "Beta-agonist use"], "Chemotherapy kills many tumor cells at once, and they release their potassium, phosphate and uric acid into the blood. That is tumor lysis syndrome, a true hyperkalemia. Pseudohyperkalemia is a lab artifact and would not fit this timing."),
              Q("Which transfusion product raises potassium most?", "Aged stored blood", ["Fresh frozen plasma", "Albumin", "Platelets from one donor"], "Red cells leak potassium during storage, so the older the blood, the more potassium in the bag. Transfusing aged stored blood can raise potassium, especially with large volumes. Plasma, albumin and platelets carry little potassium.")
            ]
          }),
          S(55, "Etiologies: less excretion", {
            why: "<p><b>Renal failure (AKI/CKD)</b> = most common cause of <b>true</b> hyperkalemia. <b>Hypoaldosteronism</b> and drugs: K-sparing diuretics (spironolactone (Aldactone), eplerenone (Inspra), amiloride (Midamor), triamterene (Dyrenium)), <b>NSAIDs</b>, <b>trimethoprim</b> (TMP-SMX: Bactrim, Septra), <b>ACEi/ARBs</b>, chronic <b>heparin</b>, adrenal insufficiency; also lupus, sickle cell.</p>",
            q: [
              Q("What is the most common cause of true hyperkalemia?", "Renal failure", ["Pseudohyperkalemia", "High-K diet", "Beta-blockers"], "The kidneys excrete about 90 percent of potassium, so when they fail, potassium builds up. That makes renal failure the most common cause of true hyperkalemia. Pseudohyperkalemia is the most common cause of a high lab result, but it is not real."),
              Q("Which antibiotic can raise potassium?", "Trimethoprim-sulfamethoxazole (Bactrim)", ["Nitrofurantoin (Macrobid)", "Cephalexin (Keflex)", "Penicillin"], "Trimethoprim blocks the sodium channel in the distal nephron, just like the potassium-sparing diuretic amiloride, so less potassium is secreted. That is why trimethoprim-sulfamethoxazole (Bactrim) can raise potassium. Nitrofurantoin, cephalexin and penicillin do not."),
              Q("Which of these drugs does NOT raise potassium?", "Furosemide (Lasix)", ["Spironolactone (Aldactone)", "Lisinopril (Zestril)", "Ibuprofen (Motrin)"], "Furosemide (Lasix) is a loop diuretic that increases potassium loss in the urine, so it lowers potassium rather than raising it. Spironolactone (Aldactone) blocks aldosterone, lisinopril (Zestril) lowers aldosterone, and NSAIDs reduce renin, all raising potassium.")
            ]
          }),
          S(56, "Hyperkalemia: clinical manifestations", {
            why: "<p>Usually <b>asymptomatic until 6.0</b>. Then <b>paresthesia</b>, <b>ascending weakness or paralysis</b>, <b>arrhythmias</b>, plus signs of the cause.</p>",
            q: [
              Q("At what level does hyperkalemia usually start causing symptoms?", "6.0 mEq/L", ["5.5 mEq/L", "5.0 mEq/L", "7.5 mEq/L"], "Most people with hyperkalemia have no symptoms until potassium reaches about 6.0 mEq/L. That is why it is so often found on routine labs. Being above 5.5 alone usually causes no symptoms."),
              Q("Which weakness pattern fits hyperkalemia?", "Ascending muscle weakness", ["Descending paralysis", "Proximal weakness only", "Facial weakness only"], "High potassium depolarizes muscle membranes until they cannot fire, causing weakness that typically starts in the legs and moves upward. That is ascending weakness or paralysis. Descending paralysis suggests botulism.")
            ]
          }),
          S(57, "Hyperkalemia: ECG ladder", {
            pic: "<ul><li>ECG ladder by potassium: &lt;2.5 flat T and U wave; 3.5-5.5 normal; &gt;6.0 peaked T waves; &gt;7.5 prolonged PR and widened QRS; &gt;9.0 idioventricular rhythm and sine wave; then VF and asystole.</li></ul>",
            why: "<p>Climb the ladder: <b>&gt;6.0 peaked T</b> → <b>&gt;7.5 long PR, wide QRS</b> → <b>&gt;9.0 sine wave</b> → <b>VF / asystole</b>.</p>",
            q: [
              Q("What is the first ECG change of hyperkalemia?", "Peaked T waves", ["Wide QRS", "Sine wave", "U waves"], "As potassium rises, repolarization speeds up, so the first ECG change is tall, narrow, peaked T waves, appearing above about 6.0. Wide QRS and sine waves come later at higher levels. U waves belong to hypokalemia."),
              Q("At what potassium do PR prolongation and QRS widening appear?", "Above 7.5 mEq/L", ["Above 6.0 mEq/L", "Above 9.0 mEq/L", "Above 5.5 mEq/L"], "On the deck's ECG ladder, PR prolongation and QRS widening appear above about 7.5 mEq/L, after peaked T waves at 6.0. Sine waves come above 9.0. These steps show conduction slowing as potassium climbs."),
              Q("A sine-wave pattern suggests potassium above what level?", "9.0 mEq/L", ["6.0 mEq/L", "7.5 mEq/L", "5.5 mEq/L"], "When potassium rises above about 9.0, the widened QRS merges with the T wave into a sine wave pattern, which comes just before ventricular fibrillation or asystole. It is a pre-arrest rhythm. Lower levels cause peaked T waves or wide QRS first.")
            ]
          }),
          S(58, "Hyperkalemia: diagnosis", {
            why: "<p>K <b>&gt;5.5</b> makes the diagnosis. Then <b>repeat K</b> (rule out pseudohyperkalemia), <b>CBC</b> (platelets, WBC, hemolysis), <b>ECG</b>, thorough H&P.</p>",
            q: [
              Q("Why order a CBC in hyperkalemia?", "To look for thrombocytosis, leukocytosis or hemolysis", ["To measure potassium in cells", "To check aldosterone", "To check renal function"], "A very high platelet or white count, or hemolysis, can release potassium inside the tube after the blood is drawn, causing pseudohyperkalemia. A CBC looks for these causes. It does not measure aldosterone or kidney function.")
            ]
          }),
          S(59, "Treatment: urgency", {
            why: "<p><b>Mild-moderate</b>: 5.5-6.5 with <b>no</b> symptoms, ECG changes or expected rise. <b>Severe</b>: <b>&gt;6.5</b>, symptoms, <b>ECG changes</b>, or a rise expected (rhabdo, crush injury, large K ingestion).</p>",
            q: [
              Q("K is 6.0 with peaked T waves; how severe is it?", "Severe", ["Mild-moderate", "Pseudohyperkalemia", "Normal"], "Any ECG change from hyperkalemia means the heart is already affected, so the deck calls it severe regardless of the number. Peaked T waves at 6.0 therefore need urgent treatment. Mild-moderate is reserved for cases without ECG changes or symptoms."),
              Q("K is 6.2 in a crush-injury patient with a normal ECG; how is it classified?", "Severe, because a further rise is expected", ["Mild-moderate", "Spurious", "Chronic"], "Crushed muscle keeps releasing potassium, so the level is expected to keep rising. The deck counts situations where a further rise is expected as severe, even with a normal ECG. Classifying it as mild would delay treatment.")
            ]
          }),
          S(60, "Severe: pillar 1, stabilize the heart", {
            why: "<p>First, <b>calcium</b> stabilizes the cardiac membrane: <b>calcium gluconate 10% 30 mL over 10 min</b>, or <b>calcium chloride 10% 10 mL over 10 min</b> (more potent, needs a <b>central line</b>).</p>",
            q: [
              Q("What is the first drug for hyperkalemia with ECG changes?", "IV calcium", ["Insulin with glucose", "Furosemide (Lasix)", "Patiromer (Veltassa)"], "IV calcium stabilizes the heart muscle membrane within minutes, protecting against arrhythmias while other treatments lower the potassium. It does not lower potassium itself. Insulin, furosemide (Lasix) and patiromer (Veltassa) lower potassium but take longer."),
              Q("What is the deck's calcium gluconate dose?", "10% solution, 30 mL over 10 minutes", ["10% solution, 10 mL push", "50% solution, 50 mL", "1 g over 24 hours"], "The deck's calcium gluconate dose is 10 percent solution, 30 mL over 10 minutes. Giving it over 10 minutes balances speed with safety. The LO asks for this dose."),
              Q("Why does calcium chloride need a central line?", "It is more potent and irritating to veins", ["It is less effective", "It is given orally", "It contains potassium"], "Calcium chloride delivers about three times as much calcium as gluconate and is very irritating to veins, so it can cause tissue injury if it leaks from a peripheral IV. That is why it is given through a central line. It is more potent, not less.")
            ]
          }),
          S(61, "Severe: pillar 2, shift into cells", {
            why: "<p><b>Insulin + glucose</b>: regular insulin (Humulin R) <b>10 units in 500 mL D10 over 60 min</b>, or <b>10 units IV bolus + 1 amp D50</b> (25 g). <b>Albuterol 10 mg nebulized</b>. <b>Sodium bicarbonate</b> slow IV, never alone, best with metabolic acidosis.</p>",
            q: [
              Q("What is the deck's albuterol dose for hyperkalemia?", "10 mg nebulized", ["2.5 mg nebulized", "90 mcg inhaler, 2 puffs", "10 mg IV"], "Albuterol for hyperkalemia is given as a high nebulized dose of 10 mg, several times the usual asthma dose. The beta-2 stimulation drives potassium into cells. The LO asks for this dose."),
              Q("Why is dextrose given with insulin for hyperkalemia?", "To prevent hypoglycemia", ["To push potassium into cells", "To stabilize the heart", "To raise calcium"], "Insulin pushes potassium into cells but also drives glucose into cells, which can cause hypoglycemia. Dextrose is given with it to keep blood sugar safe. The insulin, not the dextrose, shifts the potassium."),
              Q("Which shift therapy should never be used alone?", "Sodium bicarbonate", ["Insulin with glucose", "Albuterol", "Calcium gluconate"], "Sodium bicarbonate shifts potassium into cells only modestly, and mainly helps when metabolic acidosis is present. So it is an add-on, never used alone. Insulin with glucose and albuterol are reliable shift therapies.")
            ]
          }),
          S(62, "Severe: pillar 3, remove potassium", {
            why: "<p>Get K out of the body: <b>IV furosemide (Lasix) 40-160 mg</b>, a <b>GI cation exchanger</b> (patiromer (Veltassa)) that trades K for other cations in the gut, and <b>dialysis</b>, especially with kidney disease.</p>",
            q: [
              Q("Which therapy actually removes potassium from the body?", "Patiromer (Veltassa)", ["Calcium gluconate", "Insulin with glucose", "Albuterol"], "Patiromer (Veltassa) binds potassium in the gut so it leaves in the stool, which removes potassium from the body. Calcium only protects the heart, and insulin and albuterol only shift potassium into cells temporarily. Without removal, potassium will come back."),
              Q("A dialysis patient has K 7.2 with a wide QRS; what is the definitive removal step?", "Hemodialysis", ["Oral potassium binder only", "Albuterol only", "Low-potassium diet"], "In a dialysis patient the kidneys cannot remove potassium, and a wide QRS means the situation is dangerous. Hemodialysis removes potassium faster than any other method. Binders and albuterol are too slow or only temporary.")
            ]
          }),
          S(63, "Mild to moderate treatment", {
            why: "<p>One or more: <b>dialysis</b> if severe renal impairment, <b>low-K diet</b>, <b>fix the cause</b> (stop TMP-SMX (Septra)), loop or thiazide diuretic, GI cation exchanger (patiromer (Veltassa)).</p>",
            q: [
              Q("K is 5.8 with a normal ECG in a patient just started on Bactrim; best plan?", "Stop the trimethoprim-sulfamethoxazole and recheck", ["Give calcium gluconate", "Start emergency dialysis", "Give insulin and D50"], "Potassium of 5.8 with a normal ECG is mild to moderate, so treatment focuses on the cause. Trimethoprim-sulfamethoxazole (Bactrim) raises potassium, so stopping it and rechecking is right. Calcium, dialysis and insulin are for severe cases.")
            ]
          }),
          S(64, "Hyperkalemia: prevention", {
            why: "<p>Check labs <b>within 1 week</b> of starting or raising K-raising drugs (ACEi, ARB). In <b>ESRD</b>: <b>low-K diet</b>, <b>avoid fasting</b> (if NPO, give <b>IV dextrose</b>), use K-raising drugs cautiously.</p>",
            q: [
              Q("When should potassium be checked after starting lisinopril (Zestril)?", "Within one week", ["After six months", "Only if symptoms develop", "At the next annual visit"], "ACE inhibitors such as lisinopril (Zestril) lower aldosterone and can raise potassium, so labs should be checked within one week of starting or increasing the dose. Waiting months could miss a dangerous rise."),
              Q("Why give IV dextrose to an NPO dialysis patient?", "Fasting lowers insulin and lets potassium shift out of cells", ["Dextrose contains potassium binders", "Dextrose replaces lost calcium", "Fasting raises aldosterone"], "Fasting lowers insulin, and without insulin potassium shifts out of cells and serum potassium rises. IV dextrose triggers insulin release, which keeps potassium inside cells. Dextrose does not contain binders or calcium.")
            ]
          }),
          S(65, "Two Minute GED: potassium", {
            html: "<ul><li><b>Hypokalemia</b> (&lt;3.5): drugs = MCC in US; shift (insulin, β-agonists, alkalosis), GI loss, renal loss (diuretics, Conn, Gitelman/Bartter/Liddle), low Mg. Symptoms below 3.0; U waves. Urine K &lt;20 non-renal, &gt;40 renal. PO KCl 10-20 mEq 2-4×/day (10 mEq ≈ +0.1); severe IV ≤10 mEq/h on ECG; fix Mg.</li><li><b>Hyperkalemia</b> (&gt;5.5): pseudo = MCC overall; renal failure = MCC of true; acidosis, drugs (K-sparing, NSAIDs, TMP, ACEi/ARB, heparin). Peaked T → long PR/wide QRS → sine → VF. Calcium → insulin/glucose, albuterol 10 mg → furosemide, patiromer, dialysis.</li></ul>" + GED,
            why: "<p>Say it out loud in two minutes: definition, top cause, ECG, treatment for each.</p>",
            q: [
              Q("In the potassium recap, what is the order of the three pillars for severe hyperkalemia?", "Stabilize with calcium, shift into cells, remove from body", ["Remove, shift, stabilize", "Shift, stabilize, remove", "Dialysis, then calcium, then diet"], "The order is stabilize the heart with calcium, shift potassium into cells, then remove it from the body. Protecting the heart comes first because it is the fastest acting and arrhythmias kill. Shift and removal then lower the level.")
            ]
          })
        ],
        review: [
          Q("K is 7.0 with peaked T waves in a patient with CKD; what is given first?", "Calcium gluconate 10% 30 mL over 10 minutes", ["Patiromer (Veltassa)", "Furosemide (Lasix) 40 mg", "A low-potassium diet"], "Peaked T waves at 7.0 mean the heart is affected, so the first step is stabilizing the cardiac membrane with calcium gluconate 10 percent, 30 mL over 10 minutes. Patiromer (Veltassa), furosemide (Lasix) and diet lower potassium too slowly to come first."),
          Q("Which pairing of pH change and potassium change is correct?", "pH falls 0.1, K rises 0.7", ["pH falls 0.1, K rises 0.4", "pH rises 0.1, K falls 0.7", "pH rises 0.1, K rises 0.4"], "In acidosis, potassium rises about 0.7 mEq/L for each 0.1 fall in pH, as hydrogen moves into cells and potassium moves out. In alkalosis, potassium falls about 0.4 for each 0.1 rise. The other pairings mix up these numbers."),
          Q("Which drug combination puts an older CKD patient at highest hyperkalemia risk?", "Lisinopril (Zestril) plus spironolactone (Aldactone)", ["Furosemide (Lasix) plus HCTZ", "Albuterol plus insulin", "Metformin plus atorvastatin"], "Lisinopril (Zestril) lowers aldosterone and spironolactone (Aldactone) blocks it, so both reduce potassium secretion. Together in an older patient with CKD, they can cause dangerous hyperkalemia. Furosemide (Lasix) and HCTZ lower potassium."),
          Q("How fast does calcium work compared with insulin for hyperkalemia?", "Calcium protects the heart but does not lower K", ["Calcium lowers K faster than insulin", "Calcium removes K in the stool", "Calcium and insulin do the same thing"], "Calcium works within minutes to stabilize the heart membrane, but it does not lower the potassium level at all. Insulin actually moves potassium into cells. So calcium buys time while other treatments lower the level."),
          Q("Which finding points to pseudohyperkalemia instead of true hyperkalemia?", "A normal ECG in an asymptomatic patient with no cause", ["Peaked T waves", "Renal failure", "Recent ACE inhibitor"], "True hyperkalemia usually has a cause, such as kidney failure or a drug, and often shows on the ECG. A normal ECG in a well patient with no cause suggests the high result came from the blood draw. Peaked T waves or renal failure point to real hyperkalemia.")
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
              Q("Which rhythm is linked to low magnesium?", "Torsades de pointes", ["Atrial flutter", "Sinus bradycardia", "Sine wave"], "Low magnesium prolongs the QT interval and makes the heart prone to torsades de pointes, a twisting polymorphic ventricular tachycardia. IV magnesium is the treatment. Atrial flutter and sinus bradycardia are not linked this way.")
            ]
          }),
          S(67, "Magnesium: generalities", {
            why: "<p>Intake ≈ <b>360 mg/day</b>, about <b>1/3 absorbed</b> in the small intestine. Body has <b>25 g</b>, almost all intracellular: <b>&lt;1% in serum</b>, <b>60% in bone</b>, rest in soft tissue. Serum <b>1.5-2.5 mEq/L</b>.</p>",
            q: [
              Q("What share of body magnesium is in the serum?", "Less than 1%", ["About 10%", "About 60%", "About 33%"], "Less than 1 percent of body magnesium is in the serum, with the rest in bone and soft tissue. So a serum level can look normal even when total body magnesium is low. That is why magnesium deficits are easy to miss."),
              Q("Where is most body magnesium stored?", "Bone (about 60%)", ["Plasma", "Liver", "Red blood cells"], "About 60 percent of body magnesium is stored in bone and most of the rest in soft tissue. Very little is in plasma. Bone stores release magnesium only slowly."),
              Q("What is the deck's normal serum magnesium?", "1.5-2.5 mEq/L", ["3.7-5.2 mEq/L", "2.5-4.5 mg/dL", "0.5-1.0 mEq/L"], "The deck's normal magnesium range is 1.5 to 2.5 mEq/L. The 3.7 to 5.2 range is potassium, and 2.5 to 4.5 mg/dL is phosphate.")
            ]
          }),
          S(68, "Magnesium: the orphan", {
            why: "<p>No known <b>hormone or enzyme</b> directly adjusts Mg, and it isn't readily exchanged between bone/cells and blood. A <b>negative</b> balance stays in the ECF (bone takes <b>weeks</b> to refill it); a <b>positive</b> balance (kidney failure) stays in the ECF too.</p>",
            q: [
              Q("Why is magnesium called the orphan?", "No hormone or enzyme directly regulates it", ["It has no role in the body", "It is only in bone", "It is not measured in labs"], "Magnesium has no hormone that directly regulates it, unlike calcium with PTH or potassium with aldosterone. That is why it is called the orphan. The kidney adjusts it on its own."),
              Q("How long do bone stores take to correct a low serum magnesium?", "Several weeks", ["Minutes", "A few hours", "One day"], "Magnesium moves out of bone very slowly, so bone stores take several weeks to correct a low serum level. That is why a deficit needs replacement rather than waiting. Minutes or hours are far too fast.")
            ]
          }),
          S(69, "Magnesium: sources and roles", {
            why: "<p>Source: <b>fiber foods</b>: nuts, seeds, <b>green leafy vegetables</b>, legumes, fortified cereal. Cofactor in <b>300+ enzymes</b>: protein synthesis, neuromuscular function, glucose control, Ca and K transport, coagulation/platelets, bone formation.</p>",
            q: [
              Q("Which foods are the main magnesium sources?", "Nuts, seeds, green leafy vegetables and legumes", ["Canned goods and salty snacks", "Soda and processed meats", "Dairy only"], "Magnesium comes mostly with dietary fiber, in nuts, seeds, green leafy vegetables and legumes. Processed foods, sodas and salty snacks are poor sources. Dairy is not the main source."),
              Q("Magnesium is a cofactor in about how many enzyme systems?", "Over 300", ["About 10", "About 50", "Over 3000"], "Magnesium is a cofactor in more than 300 enzyme systems, including those that use ATP. That is why low magnesium affects so many organs. The smaller and larger numbers are wrong.")
            ]
          }),
          S(70, "Magnesium: regulators", {
            why: "<p>Mainly the <b>kidneys</b>: excrete ≈ <b>120 mg/day</b> and reabsorb Mg mostly in the <b>loop of Henle (70%)</b>, the rest in the PCT and DCT. <b>Bone</b> adjusts too, but slowly.</p>",
            q: [
              Q("Where in the nephron is most magnesium reabsorbed?", "Loop of Henle", ["Proximal convoluted tubule", "Distal convoluted tubule", "Collecting duct"], "About 70 percent of filtered magnesium is reabsorbed in the thick ascending loop of Henle. The proximal tubule takes a smaller share, unlike with sodium. That is why loop diuretics waste magnesium."),
              Q("Why do loop diuretics cause hypomagnesemia?", "They act where most magnesium is reabsorbed", ["They block gut Mg absorption", "They push Mg into bone", "They raise PTH"], "Loop diuretics block transport in the thick ascending loop of Henle, which is where about 70 percent of magnesium is reabsorbed. With that reabsorption blocked, magnesium is wasted in the urine. They do not act on the gut or bone.")
            ]
          })
        ],
        review: [
          Q("Which two organs regulate magnesium?", "Kidneys and skeletal system", ["Parathyroid and kidney", "Adrenal and liver", "Gut and pancreas"], "No hormone directly controls magnesium, so the kidneys, which adjust excretion, and the skeleton, which stores most of it, regulate it. PTH and the parathyroid control calcium, not magnesium. The adrenal, liver, gut and pancreas are not the regulators."),
          Q("About what share of dietary magnesium is absorbed?", "About one third", ["About 90%", "About 10%", "About two thirds"], "Only about one third of dietary magnesium is absorbed in the small intestine, much less than potassium's 90 percent. That is why oral replacement needs fairly large doses. The other fractions are wrong."),
          Q("A patient with kidney failure gains magnesium; where does it stay?", "In the ECF, not readily moved into bone", ["It moves quickly into bone", "It is excreted in stool", "It is stored in the liver"], "Magnesium is not readily exchanged into bone, so when kidney failure leaves a positive balance, the extra magnesium stays in the circulation. That is why serum levels rise. It is not quickly stored in bone or excreted in stool.")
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
              Q("What serum magnesium defines hypomagnesemia?", "Below 1.5 mEq/L", ["Below 2.5 mEq/L", "Below 0.5 mEq/L", "Below 3.5 mEq/L"], "The deck defines hypomagnesemia as serum magnesium below 1.5 mEq/L, and below 0.5 is critical. The 2.5 figure is the top of normal. The 3.5 value is the hypokalemia cutoff."),
              Q("What magnesium level is critically low?", "Below 0.5 mEq/L", ["Below 1.5 mEq/L", "Below 1.0 mEq/L", "Below 0.8 mEq/L"], "Magnesium below 0.5 mEq/L is critically low, where seizures, tetany and torsades become likely. Below 1.5 is simple hypomagnesemia. The other values are not the defined critical cutoff."),
              Q("Which lab clue should make you check magnesium?", "Hypokalemia that won't correct", ["High sodium", "High chloride", "High phosphate"], "Low magnesium makes the kidney waste potassium, so hypokalemia that will not correct with replacement is a classic clue to check magnesium. High sodium, chloride and phosphate do not point to it.")
            ]
          }),
          S(73, "Etiologies: alcohol and malabsorption", {
            why: "<p><b>Chronic alcoholism</b>: poor nutrition, vomiting/diarrhea, steatorrhea from pancreatitis, renal Mg wasting, phosphate and vitamin D depletion, ketoacidosis, secondary hyperaldosteronism. <b>Chronic diarrhea/fat malabsorption</b>: Crohn's, celiac, enteritis, small bowel resection.</p>",
            q: [
              Q("Which patient is the classic setup for hypomagnesemia?", "Chronic alcohol use", ["Marathon runner on no drugs", "Patient on spironolactone", "Patient in kidney failure"], "Chronic alcohol use lowers magnesium in many ways at once: poor diet, vomiting and diarrhea, malabsorption from pancreatitis, and alcohol-driven renal wasting. That makes it the classic setup. Spironolactone and kidney failure tend to raise magnesium."),
              Q("Which GI condition causes hypomagnesemia?", "Crohn's disease", ["GERD", "Hemorrhoids", "Appendicitis"], "Crohn's disease causes chronic diarrhea and malabsorption, so magnesium is lost in stool and poorly absorbed. GERD, hemorrhoids and appendicitis do not cause chronic magnesium loss.")
            ]
          }),
          S(74, "Etiologies: diabetes and the elderly", {
            why: "<p><b>Diabetes</b>: glucose in the tubule raises urine output and Mg loss. <b>Elderly</b>: less intake, less gut absorption, more renal excretion with age.</p>",
            q: [
              Q("How does uncontrolled diabetes lower magnesium?", "Glucose in the tubule raises urine output and Mg loss", ["Insulin pushes Mg into bone", "Diabetes blocks gut Mg absorption", "Ketones bind Mg in the blood"], "High glucose spills into the urine and pulls water with it, an osmotic diuresis, which carries magnesium out as well. That is how uncontrolled diabetes lowers magnesium. Insulin does not push magnesium into bone."),
              Q("Why are older adults prone to hypomagnesemia?", "Lower intake and absorption, higher renal excretion", ["Bones release too much Mg", "They have more aldosterone", "Their kidneys hold Mg"], "Older adults tend to eat less magnesium, absorb less of it and lose more in the urine, and they often take drugs such as diuretics and PPIs. Together these cause low magnesium. Their kidneys do not hold on to it better.")
            ]
          }),
          S(75, "Etiologies: drugs", {
            why: "<p><b>PPIs</b> (omeprazole (Prilosec)) used <b>&gt;1 year</b>, <b>loop and thiazide diuretics</b>, <b>aminoglycosides</b> (gentamicin), <b>amphotericin B</b> (AmBisome), <b>cisplatin</b> (Platinol), <b>cyclosporine</b> (Sandimmune, Neoral).</p>",
            q: [
              Q("Which long-term drug can cause hypomagnesemia after more than a year?", "Omeprazole (Prilosec)", ["Spironolactone (Aldactone)", "Lisinopril (Zestril)", "Metoprolol (Lopressor)"], "Long-term PPIs such as omeprazole (Prilosec) reduce magnesium absorption in the gut, so after more than a year they can cause hypomagnesemia. Spironolactone (Aldactone) and lisinopril (Zestril) tend to raise magnesium or potassium. Metoprolol does not affect it."),
              Q("Which chemotherapy drug causes hypomagnesemia?", "Cisplatin (Platinol)", ["Tamoxifen (Nolvadex)", "Methotrexate (Trexall)", "Leuprolide (Lupron)"], "Cisplatin (Platinol) damages the renal tubules, so the kidney wastes magnesium in the urine. Tamoxifen, methotrexate and leuprolide are not linked to magnesium wasting in the deck."),
              Q("Which transplant drug causes hypomagnesemia?", "Cyclosporine (Neoral)", ["Prednisone (Deltasone)", "Mycophenolate (CellCept)", "Azathioprine (Imuran)"], "Cyclosporine (Neoral) injures the tubules and causes renal magnesium wasting, so it is on the deck's list. Prednisone, mycophenolate and azathioprine are not listed causes.")
            ]
          }),
          S(76, "Hypomagnesemia and PTH", {
            why: "<p>Low Mg causes <b>PTH resistance</b>, and in prolonged severe cases <b>less PTH secretion</b> → low vitamin D and <b>hypocalcemia</b> that <b>won't correct until Mg is fixed</b>.</p>",
            q: [
              Q("Why doesn't calcium replacement fix hypocalcemia in severe hypomagnesemia?", "Low Mg blocks PTH release and action", ["Calcium binds to magnesium in the gut", "Low Mg raises calcitonin", "Low Mg increases calcium in bone"], "Magnesium is needed for PTH to be released and to act on bone and kidney. In severe hypomagnesemia, PTH is low and its targets are resistant, so calcium stays low no matter how much is given. Magnesium must be fixed first."),
              Q("A patient has low calcium, low Mg and a low PTH; what should be corrected first?", "Magnesium", ["Calcium", "Vitamin D", "Phosphate"], "Low magnesium suppresses PTH, which is why calcium is low here. Calcium replacement will not hold until magnesium is corrected, because PTH cannot work without it. Fix magnesium first, then calcium follows.")
            ]
          }),
          S(77, "Hypomagnesemia and hypokalemia", {
            why: "<p>Shared causes (loop diuretics), and low Mg <b>directly raises renal K loss</b>: hypokalemia stays <b>refractory until Mg is fixed</b>.</p>",
            q: [
              Q("How does hypomagnesemia cause hypokalemia?", "It increases renal potassium excretion", ["It shifts potassium into bone", "It blocks potassium absorption in the gut", "It decreases aldosterone"], "Magnesium normally blocks potassium channels in the distal nephron, and when magnesium is low those channels stay open and potassium is lost in the urine. That is why low magnesium causes hypokalemia. It does not change aldosterone or gut absorption.")
            ]
          }),
          S(78, "Hypomagnesemia: clinical manifestations", {
            why: "<p>Hard to pin on Mg alone (usually with low Ca and/or K). Anorexia, N/V, fatigue, weakness; <b>numbness, tingling</b>; <b>muscle cramps and contractions</b>; <b>seizures</b>, personality change; <b>arrhythmias</b> and coronary spasm; ECG <b>torsades</b>.</p>",
            q: [
              Q("Why are symptoms hard to pin on hypomagnesemia alone?", "Low calcium and potassium usually occur with it", ["Magnesium has no effect on nerves", "Symptoms only occur above 2.5", "It never causes symptoms"], "Hypomagnesemia usually comes with low calcium and low potassium, and all three cause similar symptoms such as tremor, weakness and arrhythmias. So it is hard to say which symptoms come from magnesium alone. It does cause symptoms."),
              Q("Which neurologic sign fits hypomagnesemia?", "Seizures", ["Absent reflexes", "Flaccid paralysis", "Somnolence"], "Low magnesium makes nerves more excitable, causing tremor, tetany and seizures. Absent reflexes, flaccid paralysis and somnolence are signs of high magnesium, which depresses nerves.")
            ]
          }),
          S(79, "Hypomagnesemia: workup", {
            why: "<p>Serum Mg and other lytes (<b>Ca often low</b>), kidney function, <b>24-hour urine Mg</b> (<b>&gt;30 mg/day = renal wasting</b>), <b>PTH (often suppressed)</b>, vitamin D (often low), H&P, ECG.</p>",
            q: [
              Q("A 24-hour urine magnesium of 60 mg/day in a hypomagnesemic patient means what?", "Renal magnesium wasting", ["Appropriate renal conservation", "GI loss of magnesium", "Low dietary intake"], "When serum magnesium is low, healthy kidneys should excrete very little. More than 30 mg per day in a 24-hour urine means the kidney is wasting magnesium. GI loss or low intake would show low urine magnesium."),
              Q("What PTH level is typical in hypomagnesemia?", "Low (suppressed)", ["Very high", "Normal", "Only high at night"], "Severe hypomagnesemia directly suppresses PTH secretion, so PTH is typically low even though calcium is low. That is the reverse of what you would expect. Very high PTH would point elsewhere.")
            ]
          }),
          S(80, "Hypomagnesemia: ECG", {
            pic: "<ul><li>Rhythm strip of torsades de pointes: polymorphic VT twisting around the baseline.</li></ul>",
            why: "<p>Looks like low K / low Ca: <b>long QT</b>. <b>Torsades de pointes</b> = polymorphic VT \"twisting about a point\" with a long QT; it can degenerate into <b>VF</b>.</p>",
            q: [
              Q("What is torsades de pointes?", "Polymorphic VT with a long QT", ["Monomorphic VT", "Atrial fibrillation with a long QT", "Sinus tachycardia"], "Torsades de pointes is polymorphic ventricular tachycardia, in which the QRS twists around the baseline, occurring in a patient with a long QT. It is linked to low magnesium and potassium. Monomorphic VT has uniform complexes."),
              Q("What can torsades degenerate into?", "Ventricular fibrillation", ["Atrial flutter", "First-degree block", "Sinus rhythm"], "Torsades is unstable and can degenerate into ventricular fibrillation, a pulseless rhythm. That is why it is treated urgently with IV magnesium. It does not turn into atrial flutter or a heart block.")
            ]
          }),
          S(81, "Treatment: mild outpatient", {
            why: "<p><b>Mild (0.8-1.4)</b>, chronic, asymptomatic: <b>240-1000 mg elemental Mg PO per day</b> in divided doses: <b>Slo-Mag</b>, <b>Mag-Delay</b>, <b>magnesium oxide (Mag-Ox)</b>; <b>sustained-release preferred</b>.</p>",
            q: [
              Q("Mg is 1.2 in an asymptomatic outpatient; what is the plan?", "Oral elemental magnesium 240-1000 mg per day in divided doses", ["IV magnesium sulfate 2 g push", "Calcium gluconate", "No treatment"], "Mild, chronic and asymptomatic hypomagnesemia is treated with oral elemental magnesium, 240 to 1000 mg a day in divided doses. IV magnesium is for severe or symptomatic cases. Leaving a low level untreated risks complications."),
              Q("Which oral magnesium form is preferred?", "Sustained-release (Slo-Mag)", ["Immediate-release only", "Magnesium citrate laxative", "Epsom salt"], "Sustained-release magnesium such as Slo-Mag is absorbed more steadily and causes less diarrhea, so more is retained. Magnesium citrate and Epsom salt work as laxatives and cause loss. That is why sustained release is preferred.")
            ]
          }),
          S(82, "Treatment: severe", {
            why: "<p><b>Severe (&lt;0.8)</b> or symptomatic (<b>tetany, arrhythmia, seizure</b>): ER/admission, <b>continuous cardiac monitoring</b>, then decide <b>stable vs unstable</b>.</p>",
            q: [
              Q("What Mg level defines severe hypomagnesemia in the treatment slides?", "Below 0.8 mEq/L", ["Below 1.5 mEq/L", "Below 1.4 mEq/L", "Below 0.2 mEq/L"], "The treatment slides call magnesium below 0.8 mEq/L severe, or any level with symptoms such as tetany, arrhythmias or seizures. Severe cases are treated in the ER with cardiac monitoring. The 1.5 figure is just the hypomagnesemia cutoff.")
            ]
          }),
          S(83, "Treatment: unstable vs stable", {
            why: "<p><b>Unstable (torsades)</b>: <b>1-2 g MgSO4 IV in 10 mL dextrose over 2-15 min</b>. <b>Stable</b>: <b>1-2 g in 50-100 mL D5W or NS over 5-60 min</b>. Then <b>4-8 g over 12-24 h</b>, repeated until Mg &gt;0.8.</p>",
            q: [
              Q("A patient in torsades has Mg 0.6; what is given?", "1-2 g magnesium sulfate IV over 2-15 minutes", ["1-2 g magnesium sulfate over 60 minutes", "Oral magnesium oxide", "Calcium chloride"], "Torsades makes the patient hemodynamically unstable, so magnesium is given fast: 1 to 2 g of magnesium sulfate IV over 2 to 15 minutes. A slow 60 minute infusion is for stable patients. Oral magnesium is far too slow."),
              Q("How is magnesium given to a stable patient with Mg 0.7?", "1-2 g in 50-100 mL over 5-60 minutes", ["1-2 g in 10 mL over 2 minutes", "10 g IV push", "Oral only"], "A stable patient gets 1 to 2 g of magnesium sulfate diluted in 50 to 100 mL of 5 percent dextrose over 5 to 60 minutes. The slower dilute dose is safer when there is no emergency. The fast small-volume dose is saved for torsades."),
              Q("What follows the initial magnesium dose?", "4-8 g magnesium sulfate over 12-24 hours", ["Nothing more", "Oral calcium", "Dialysis"], "The first dose only fixes the immediate problem, so 4 to 8 g of magnesium sulfate is then given over 12 to 24 hours to refill body stores. This continues until magnesium is above 0.8. Stopping early lets the level fall again.")
            ]
          }),
          S(84, "Treatment: renal failure caution", {
            why: "<p>Normal kidneys excrete extra Mg, so replacement rarely causes hypermagnesemia. In <b>renal failure</b>: <b>cut the dose by 50%</b> and <b>check Mg before each dose</b>.</p>",
            q: [
              Q("How is magnesium replacement adjusted in renal failure?", "Reduce the dose by 50% and check Mg before each dose", ["Double the dose", "Give it only orally", "No change needed"], "Failing kidneys cannot excrete extra magnesium, so the dose is cut by half and magnesium is checked before each dose to avoid hypermagnesemia. Doubling or giving full doses could cause toxicity."),
              Q("Why is hypermagnesemia unlikely during replacement with normal kidneys?", "Healthy kidneys excrete the excess", ["Bone absorbs it instantly", "IV Mg is not absorbed", "PTH lowers Mg"], "Healthy kidneys simply excrete any extra magnesium, so replacement doses rarely cause hypermagnesemia. Bone does not absorb it instantly. The risk appears only when kidney function is impaired.")
            ]
          }),
          S(85, "Treatment: underlying cause", {
            why: "<p>Correct the cause. <b>Potassium-sparing diuretics</b> (amiloride (Midamor), spironolactone (Aldactone)) help by increasing renal <b>Mg reabsorption</b>.</p>",
            q: [
              Q("A patient with renal Mg wasting on a thiazide needs a diuretic; which class helps keep magnesium?", "Potassium-sparing diuretics", ["Loop diuretics", "Carbonic anhydrase inhibitors", "Osmotic diuretics"], "Potassium-sparing diuretics increase magnesium reabsorption in the distal nephron, so they help keep magnesium in a patient who is wasting it. Loop diuretics make wasting worse. Carbonic anhydrase inhibitors and osmotic diuretics do not help.")
            ]
          })
        ],
        review: [
          Q("A patient on chronic omeprazole (Prilosec) and furosemide (Lasix) has tetany, low Ca and low K; what is the unifying problem?", "Hypomagnesemia", ["Hypermagnesemia", "Hyperphosphatemia", "Hyperkalemia"], "Long-term omeprazole (Prilosec) and furosemide (Lasix) both lower magnesium. Low magnesium suppresses PTH and wastes potassium, which explains the low calcium, tetany and low potassium. Fixing magnesium fixes the rest."),
          Q("Torsades in a hemodynamically unstable patient: what is the magnesium dose and timing?", "1-2 g IV over 2-15 minutes", ["4-8 g over 24 hours only", "240 mg orally", "1 g IM"], "Unstable torsades needs magnesium quickly, so 1 to 2 g of magnesium sulfate IV is given over 2 to 15 minutes. The 4 to 8 g infusion follows later to refill stores. Oral or IM routes are far too slow."),
          Q("What is the danger of full-dose magnesium in a dialysis patient?", "Severe hypermagnesemia", ["Hypokalemia", "Hyperchloremia", "Hypophosphatemia"], "A dialysis patient cannot excrete magnesium, so a full replacement dose can build up and cause severe hypermagnesemia, with weakness, low blood pressure and even respiratory arrest. That is why doses are halved and checked first."),
          Q("Which ECG change is shared by low K, low Ca and low Mg?", "Long QT", ["Peaked T waves", "Short PR", "Sine wave"], "Low potassium, low calcium and low magnesium all slow ventricular repolarization, which lengthens the QT interval. A long QT raises the risk of torsades. Peaked T waves and sine waves belong to hyperkalemia.")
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
              Q("What serum magnesium defines hypermagnesemia?", "Above 2.5 mEq/L", ["Above 1.5 mEq/L", "Above 4.0 mEq/L", "Above 5.2 mEq/L"], "The deck defines hypermagnesemia as serum magnesium above 2.5 mEq/L. The 1.5 figure is the hypomagnesemia cutoff, and 5.2 is the top of normal potassium."),
              Q("Why is hypermagnesemia rare?", "The kidney excretes excess magnesium efficiently", ["Bone absorbs it all", "Magnesium isn't absorbed from food", "PTH lowers magnesium quickly"], "Healthy kidneys excrete extra magnesium very efficiently, so the level rarely gets high unless the kidneys fail or a huge dose is given. Bone does not absorb it all. Food magnesium is absorbed.")
            ]
          }),
          S(88, "Etiologies: renal insufficiency", {
            why: "<p><b>Most common cause: renal insufficiency.</b> Mg rises as function falls, even with low intake. Mg <b>antacids and laxatives</b> (milk of magnesia) are <b>contraindicated</b> in renal failure.</p>",
            q: [
              Q("What is the most common cause of hypermagnesemia?", "Renal insufficiency", ["Pre-eclampsia treatment", "Epsom salt use", "Hypothyroidism"], "Failing kidneys cannot excrete magnesium, so levels rise as kidney function declines, even with normal intake. That makes renal insufficiency the most common cause. Pre-eclampsia treatment and Epsom salt are less common causes."),
              Q("A CKD patient asks about milk of magnesia for constipation; what do you say?", "Avoid it because magnesium builds up in kidney failure", ["It is the preferred laxative", "Double the dose", "Take it with potassium"], "Milk of magnesia contains magnesium, and a CKD patient cannot excrete it, so it builds up and can cause hypermagnesemia. Magnesium-containing laxatives and antacids are contraindicated in renal failure. Another laxative should be used.")
            ]
          }),
          S(89, "Etiologies: excess intake", {
            why: "<p><b>Pre-eclampsia/eclampsia</b> IV Mg (target <b>5-7 mEq/L</b>), <b>Epsom salt</b> (Mg sulfate) poisoning, Mg <b>enemas and laxatives</b> (rectal Mg sulfate up to 6-16 mEq/L; <b>magnesium citrate</b> 960 mL up to 3 mEq/L, worse with GI disease).</p>",
            q: [
              Q("A pregnant patient on IV magnesium for eclampsia loses her reflexes; why?", "Hypermagnesemia from treatment", ["Hypocalcemia from pre-eclampsia", "Hypokalemia", "Stroke"], "IV magnesium for eclampsia raises the level to about 5 to 7 mEq/L, and too much depresses nerve conduction, so loss of reflexes is the first sign of toxicity. That is why reflexes are checked during treatment. It is not hypocalcemia or stroke."),
              Q("What plasma magnesium is usually reached with pre-eclampsia treatment?", "5-7 mEq/L", ["1.5-2.5 mEq/L", "10-12 mEq/L", "2.5-3 mEq/L"], "Magnesium treatment for pre-eclampsia usually reaches plasma levels of about 5 to 7 mEq/L, high enough to prevent seizures. That range already causes diminished reflexes. The 1.5 to 2.5 range is normal.")
            ]
          }),
          S(90, "Primary effects of high magnesium", {
            why: "<p><b>Neuromuscular</b>: blocks transmission → weakness, <b>hyporeflexia</b> → paralysis. <b>Cardiovascular</b>: acts like a <b>calcium-channel blocker</b> → <b>hypotension, bradycardia</b>. <b>Hypocalcemia</b>: inhibits PTH (both high and low Mg disturb PTH).</p>",
            q: [
              Q("High magnesium acts like which drug class on the heart?", "Calcium-channel blocker", ["Beta-agonist", "Digoxin", "Sodium-channel opener"], "High magnesium blocks calcium channels, so it slows conduction through the heart and relaxes blood vessels, much like a calcium-channel blocker. That explains bradycardia, heart block and hypotension. It does not act like a beta-agonist or digoxin."),
              Q("Which electrolyte falls with both high and low magnesium?", "Calcium", ["Sodium", "Chloride", "Potassium"], "Both high and low magnesium disturb PTH: low magnesium suppresses its release and action, and high magnesium also inhibits PTH secretion. Either way, calcium falls. Sodium, chloride and potassium are not affected this way.")
            ]
          }),
          S(91, "Clinical manifestations: 4-6", {
            why: "<p>Asymptomatic until <b>4 mEq/L</b>. At <b>4-6</b>: nausea, <b>flushing</b>, headache, lethargy, drowsiness, <b>diminished DTRs</b>.</p>",
            q: [
              Q("At what level does hypermagnesemia start causing symptoms?", "4 mEq/L", ["2.5 mEq/L", "6 mEq/L", "10 mEq/L"], "Hypermagnesemia is usually silent until the level reaches about 4 mEq/L. Below that, the nervous system tolerates it. At 4 to 6, nausea, flushing and diminished reflexes appear."),
              Q("Mg is 5 mEq/L; which finding fits?", "Flushing and diminished reflexes", ["Absent reflexes and heart block", "Apnea", "Torsades"], "At 4 to 6 mEq/L, magnesium relaxes blood vessels, causing flushing, and dampens nerve conduction, so reflexes are diminished. Absent reflexes and heart block come at higher levels. Torsades fits low magnesium.")
            ]
          }),
          S(92, "Clinical manifestations: 6-10", {
            why: "<p>At <b>6-10</b>: somnolence, <b>absent DTRs</b>, <b>hypotension, bradycardia</b>, hypocalcemia (less PTH). ECG: <b>long PR</b>, wider QRS, longer QT.</p>",
            q: [
              Q("Mg is 8 mEq/L; which reflex finding do you expect?", "Absent deep tendon reflexes", ["Brisk reflexes", "Clonus", "Positive Chvostek"], "Between 6 and 10 mEq/L, magnesium blocks nerve and muscle transmission enough that deep tendon reflexes disappear. Brisk reflexes, clonus and a positive Chvostek sign suggest low calcium or magnesium."),
              Q("Which vital sign pattern fits Mg of 8 mEq/L?", "Hypotension and bradycardia", ["Hypertension and tachycardia", "Fever and tachypnea", "Normal vitals"], "High magnesium acts like a calcium-channel blocker, so vessels relax and blood pressure drops, and conduction slows, so the heart rate falls. That gives hypotension and bradycardia. Hypertension and tachycardia are the opposite.")
            ]
          }),
          S(93, "Clinical manifestations: above 10", {
            why: "<p><b>&gt;10</b>: <b>flaccid quadriplegia</b>, <b>apnea</b>, respiratory failure, <b>complete heart block</b> and arrest. <b>Respiratory failure usually comes before cardiac collapse.</b></p>",
            q: [
              Q("Which usually comes first at Mg above 10: respiratory failure or cardiac arrest?", "Respiratory failure", ["Cardiac arrest", "Both at the same moment", "Neither occurs"], "Above 10 mEq/L, magnesium paralyzes muscles, and paralysis of the breathing muscles usually causes respiratory failure before the heart stops. That is why airway support is critical. Cardiac arrest typically follows later."),
              Q("Mg is 11 mEq/L; which finding fits?", "Complete heart block and apnea", ["Diminished reflexes only", "Flushing only", "Torsades"], "Above 10 mEq/L, magnesium blocks conduction so severely that complete heart block appears, and it paralyzes the breathing muscles, causing apnea. Diminished reflexes and flushing alone fit lower levels.")
            ]
          }),
          S(94, "Treatment: GFR above 45", {
            why: "<p>Prevent it first. Kidneys <b>normal or near normal (GFR &gt;45)</b>: <b>stop the Mg</b>; can add a <b>loop diuretic</b> to waste Mg.</p>",
            q: [
              Q("Mg is 4.5 after laxative overuse in a patient with GFR 80; what is the plan?", "Stop the magnesium and consider a loop diuretic", ["Emergency dialysis", "IV calcium and dialysis", "Oral potassium"], "With a GFR of 80, the kidneys work well and will clear the magnesium once the laxative is stopped, and a loop diuretic can speed excretion. Dialysis is for severely impaired kidneys. Calcium is for severe toxicity with heart or breathing effects.")
            ]
          }),
          S(95, "Treatment: GFR 15-45 and below 15", {
            why: "<p><b>GFR 15-45</b>: stop Mg medications, <b>IV normal saline</b>, loop diuretic (furosemide (Lasix), torsemide (Demadex)). <b>GFR &lt;15</b>: <b>IV elemental calcium 100-200 mg</b> over 5-10 min while awaiting <b>hemodialysis</b>.</p>",
            q: [
              Q("Hypermagnesemia with GFR 30; what is the treatment?", "Stop magnesium, IV normal saline and a loop diuretic", ["Hemodialysis immediately", "IV calcium only", "Potassium-sparing diuretic"], "With a GFR of 30, the kidneys still work partly, so stopping magnesium and giving IV normal saline with a loop diuretic pushes the kidneys to excrete more. Dialysis is saved for a GFR under 15. Potassium-sparing diuretics would hold magnesium."),
              Q("Hypermagnesemia with GFR 10 and bradycardia; what is the plan?", "IV calcium while awaiting hemodialysis", ["Normal saline and furosemide only", "Stop magnesium only", "Oral binder"], "With a GFR of 10, the kidneys cannot clear magnesium, so hemodialysis is needed to remove it. Bradycardia shows the heart is affected, so IV calcium is given as a bridge to counter magnesium's effects. Saline and furosemide (Lasix) will not work without kidney function.")
            ]
          }),
          S(96, "Two Minute GED: magnesium", {
            html: "<ul><li><b>Hypomagnesemia</b> (&lt;1.5): alcohol, diarrhea/malabsorption, diabetes, elderly, PPI &gt;1 yr, loop/thiazide, aminoglycosides, amphotericin B, cisplatin, cyclosporine. Refractory low K and low Ca (PTH). Torsades, long QT. Urine Mg &gt;30 mg/day = renal. Mild PO 240-1000 mg; severe IV MgSO4 (unstable 1-2 g over 2-15 min; stable over 5-60 min; then 4-8 g over 12-24 h); halve the dose in renal failure.</li><li><b>Hypermagnesemia</b> (&gt;2.5): renal insufficiency = MCC; pre-eclampsia Mg, Epsom salt, enemas/laxatives. 4-6 flushing, low DTRs; 6-10 absent DTRs, low BP, slow HR, long PR; &gt;10 paralysis, apnea, heart block. GFR &gt;45 stop Mg ± loop; 15-45 NS + loop; &lt;15 IV calcium + dialysis.</li></ul>" + GED,
            why: "<p>Magnesium in two minutes: low = alcohol/drugs + refractory K and Ca; high = kidneys + reflexes gone; treat high by GFR.</p>",
            q: [
              Q("In the magnesium recap, which single factor decides the hypermagnesemia treatment?", "The patient's GFR", ["The patient's age", "The serum potassium", "The PTH level"], "Hypermagnesemia treatment steps up as kidney function falls: stop magnesium if GFR is near normal, add saline and a loop diuretic if it is impaired, and dialyze with calcium if it is severely impaired. So GFR decides the plan. Age and PTH do not.")
            ]
          })
        ],
        review: [
          Q("A patient with CKD stage 5 takes Epsom salt baths and laxatives and becomes drowsy with absent reflexes; what's the likely level and cause?", "Hypermagnesemia from intake plus renal failure", ["Hypokalemia from laxatives", "Hypophosphatemia", "Hypernatremia"], "Epsom salt and laxatives add magnesium, and stage 5 CKD means the kidneys cannot excrete it, so it builds up. Drowsiness and absent reflexes fit a level of about 6 to 10 mEq/L. Laxatives can lower potassium but would not cause absent reflexes."),
          Q("Which reflex finding separates high magnesium from low magnesium?", "High Mg depresses reflexes; low Mg makes them irritable", ["Both raise reflexes", "Both abolish reflexes", "Neither changes reflexes"], "High magnesium blocks nerve and muscle transmission, so reflexes are diminished or absent. Low magnesium makes nerves irritable, causing tremor, tetany and brisk reflexes. That opposite pattern helps tell them apart."),
          Q("What is the drug used to bridge severe hypermagnesemia until dialysis?", "IV calcium", ["IV magnesium", "Insulin with glucose", "Potassium chloride"], "Calcium directly opposes magnesium's effects at the heart and neuromuscular junction, so IV calcium stabilizes the patient while dialysis is arranged. Giving more magnesium would worsen it. Insulin and potassium chloride do not counter magnesium.")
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
              Q("How is most chloride excreted?", "In urine (90%)", ["In stool", "In sweat", "Through the lungs"], "The kidneys excrete about 90 percent of chloride, and the rest leaves in sweat and stool. That is why the kidney is the main regulator. The lungs do not excrete chloride."),
              Q("What is the main dietary source of chloride?", "Salty foods such as canned goods", ["Green leafy vegetables", "Bananas", "Dairy"], "Chloride comes mostly with salt, sodium chloride, so salty foods such as canned goods are the main source. Leafy vegetables and bananas are rich in magnesium and potassium instead. Dairy is not the main source.")
            ]
          }),
          S(99, "Chloride: roles and regulators", {
            why: "<p>Balances <b>blood pH</b>, affects nerve and muscle function, and is a <b>major part of gastric juice</b> (HCl). Reabsorbed in the <b>proximal tubule</b>, in about the same proportion as Na and water.</p>",
            q: [
              Q("Chloride is a major component of which body fluid?", "Gastric juice", ["Bile", "Saliva", "Cerebrospinal fluid only"], "Stomach acid is hydrochloric acid, so chloride is a major part of gastric juice. That is why vomiting and NG suction lose chloride. Bile, saliva and CSF are not where chloride matters most here."),
              Q("Where is chloride mainly reabsorbed in the nephron?", "Proximal tubule", ["Collecting duct", "Distal tubule", "Glomerulus"], "Chloride follows sodium and water out of the tubule, mostly in the proximal tubule where most sodium is reabsorbed. That makes it the main site of chloride reabsorption. The glomerulus only filters.")
            ]
          }),
          S(100, "Chloride: measurement", {
            why: "<p>Normal <b>97-107 mEq/L</b>. It is a <b>concentration</b>: high = extra Cl or <b>lost fluid</b>; low = lost Cl or <b>added fluid</b>.</p>",
            q: [
              Q("What is the deck's normal serum chloride?", "97-107 mEq/L", ["135-145 mEq/L", "3.7-5.2 mEq/L", "22-28 mEq/L"], "The deck's normal chloride range is 97 to 107 mEq/L. The 135 to 145 range is sodium, 3.7 to 5.2 is potassium, and 22 to 28 is bicarbonate."),
              Q("What can lower serum chloride without any chloride lost?", "Added fluid in the ECF", ["Dehydration", "Excess NS", "Vomiting"], "Serum chloride is a concentration, so adding water to the ECF dilutes it without any chloride leaving the body. Dehydration would raise it, and extra normal saline adds chloride. Vomiting actually loses chloride.")
            ]
          }),
          S(101, "Hypochloremia", {
            why: "<p>Section divider.</p>"
          }),
          S(102, "Hypochloremia: definition and MCC", {
            why: "<p>Cl <b>&lt;97</b>; rarely alone (usually with <b>hyponatremia</b>). <b>MCC: volume depletion</b> carrying Cl with it: <b>excess diuresis, vomiting, NG suction</b>.</p>",
            q: [
              Q("What serum chloride defines hypochloremia?", "Below 97 mEq/L", ["Below 107 mEq/L", "Below 90 mEq/L", "Below 135 mEq/L"], "The deck defines hypochloremia as serum chloride below 97 mEq/L. The 107 figure is the top of normal, and 135 is a sodium value."),
              Q("What is the most common cause of hypochloremia?", "Volume depletion from diuresis, vomiting or NG suction", ["Low salt intake", "Hypothyroidism", "Cystic fibrosis"], "Chloride is lost along with fluid in diuresis, vomiting or NG suction, so volume depletion is the most common cause of hypochloremia. Low salt intake is rare in the US. Cystic fibrosis is a rare genetic cause."),
              Q("Hypochloremia usually occurs together with which other abnormality?", "Hyponatremia", ["Hyperkalemia", "Hypermagnesemia", "Hyperphosphatemia"], "Chloride travels with sodium, so the same processes that lower sodium usually lower chloride too. That is why hypochloremia usually occurs with hyponatremia. It is not tied to high potassium, magnesium or phosphate.")
            ]
          }),
          S(103, "Etiologies: extrarenal", {
            why: "<p><b>Extrarenal</b>: low NaCl intake (not a US problem), <b>GI loss</b> (vomiting, NG suction, small bowel fistula), <b>burns</b>.</p>",
            q: [
              Q("Which is an extrarenal cause of hypochloremia?", "Small bowel fistula", ["Diuretic abuse", "Adrenal insufficiency", "Interstitial nephritis"], "A small bowel fistula loses intestinal fluid outside the kidney, so it is an extrarenal cause. Diuretic abuse, adrenal insufficiency and interstitial nephritis all waste chloride through the kidney, so they are renal causes."),
              Q("Why is low salt intake rarely a cause of hypochloremia in the US?", "The US diet is high in salt", ["Chloride isn't in food", "The kidney makes chloride", "Chloride is absorbed from water only"], "The typical US diet is very high in salt, so almost no one runs low on chloride from poor intake. That is why the deck says low intake is not an issue in the US. Chloride is in food.")
            ]
          }),
          S(104, "Etiologies: renal", {
            why: "<p><b>Renal</b>: <b>diuretic abuse</b>, <b>salt-losing nephropathy</b> (interstitial nephritis, adrenal insufficiency).</p>",
            q: [
              Q("Which is a renal cause of hypochloremia?", "Salt-losing nephropathy", ["Vomiting", "Burns", "NG suction"], "In salt-losing nephropathy, damaged tubules cannot hold on to sodium and chloride, so they are lost in the urine. That is a renal cause. Vomiting, burns and NG suction lose chloride outside the kidney.")
            ]
          }),
          S(105, "Etiologies: dilutional (high or low effective volume)", {
            why: "<p><b>Dilution</b> lowers the concentration. High effective volume: <b>hypertonic infusions</b>, early hyperglycemia. Low effective volume (edema states): <b>CHF, cirrhosis, nephrotic syndrome</b>.</p>",
            q: [
              Q("Which edema state causes dilutional hypochloremia?", "Congestive heart failure", ["Dehydration", "Diabetes insipidus", "Burns"], "In heart failure the body retains water, which dilutes chloride even though total chloride is normal or high. That is dilutional hypochloremia. Dehydration and diabetes insipidus concentrate chloride instead.")
            ]
          }),
          S(106, "Etiologies: dilutional (normal effective volume)", {
            why: "<p>Normal effective volume: <b>pathologic water drinking</b>, intrinsic renal disease, <b>hypothyroidism</b>, <b>SIADH</b>, drugs: <b>barbiturates, morphine, nicotine, tricyclics</b>.</p>",
            q: [
              Q("Which drug is listed as causing dilutional hypochloremia?", "Morphine", ["Spironolactone (Aldactone)", "Ceftriaxone (Rocephin)", "Albuterol (ProAir)"], "Morphine is on the deck's list of drugs that cause water retention, like SIADH, which dilutes chloride. Spironolactone (Aldactone), ceftriaxone and albuterol are not listed causes."),
              Q("SIADH lowers chloride by which mechanism?", "Water retention dilutes it", ["Renal chloride wasting", "GI chloride loss", "Shift into cells"], "In SIADH, too much ADH makes the kidney retain water, which dilutes chloride in the blood. No chloride is actually wasted. That is why it is called dilutional.")
            ]
          }),
          S(107, "Etiologies: acid-base and genetic", {
            why: "<p>Acid-base: <b>compensated respiratory acidosis</b>, <b>metabolic alkalosis</b> (HCO3 up, Cl down). Genetic: <b>cystic fibrosis</b>, <b>Bartter's syndrome</b>.</p>",
            q: [
              Q("Which acid-base disorder goes with hypochloremia?", "Metabolic alkalosis", ["Metabolic acidosis with normal gap", "Respiratory alkalosis", "Lactic acidosis"], "The blood must keep its negative charges balanced, so as bicarbonate rises in metabolic alkalosis, chloride falls. That is why hypochloremia goes with metabolic alkalosis. Normal gap metabolic acidosis goes with high chloride.")
            ]
          }),
          S(108, "Etiologies: medications", {
            why: "<p><b>Loop and thiazide diuretics</b>, aldosterone, ACTH, <b>corticosteroids</b>, <b>bicarbonates</b>, <b>laxatives</b>.</p>",
            q: [
              Q("Which drug class lowers chloride?", "Thiazide diuretics", ["ACE inhibitors", "Beta-blockers", "Statins"], "Thiazide and loop diuretics block sodium chloride reabsorption, so chloride is wasted in the urine. ACE inhibitors, beta-blockers and statins do not lower chloride."),
              Q("Which of these is on the deck's hypochloremia drug list?", "Laxatives", ["Spironolactone (Aldactone)", "Heparin", "Trimethoprim"], "Laxatives cause GI fluid loss, carrying chloride out in the stool, so they are on the deck's list. Spironolactone, heparin and trimethoprim tend to raise potassium, not lower chloride.")
            ]
          }),
          S(109, "Hypochloremia: clinical manifestations", {
            why: "<p><b>None are specific.</b> Signs of the fluid loss (vomiting, diarrhea, dehydration), <b>shallow depressed breathing</b> (compensating alkalosis), muscle spasticity and twitching.</p>",
            q: [
              Q("Why might a hypochloremic patient breathe shallowly?", "The body compensates for metabolic alkalosis by retaining CO2", ["Chloride paralyzes the diaphragm", "Low chloride causes pulmonary edema", "Chloride is needed for oxygen binding"], "Hypochloremia usually comes with metabolic alkalosis, and the body compensates by breathing more shallowly to retain CO2 and lower the pH. That is why breathing may be shallow. Chloride does not paralyze the diaphragm.")
            ]
          }),
          S(110, "Hypochloremia: workup", {
            why: "<p>BMP/CMP (Cl with other lytes), <b>serum pH</b>, CO2, serum osmolarity, <b>ABG</b>, 24-hour urine.</p>",
            q: [
              Q("Which test helps confirm the metabolic alkalosis behind hypochloremia?", "Arterial blood gas", ["Lipase", "Troponin", "CBC"], "An arterial blood gas shows the pH and bicarbonate, confirming the metabolic alkalosis that often drives hypochloremia. Lipase, troponin and a CBC do not assess acid-base status.")
            ]
          }),
          S(111, "Hypochloremia: treatment", {
            why: "<p>Treat the cause (metabolic alkalosis), stop offending drugs (loop/thiazide). Replace with <b>IV normal saline</b>; if more Cl is needed, <b>KCl 10-40 mEq PO daily</b> or <b>20 mEq/h IV</b>.</p>",
            q: [
              Q("What is the first-line chloride replacement?", "IV normal saline", ["D5W", "Lactated Ringer's only", "Sodium bicarbonate"], "IV normal saline supplies both chloride and volume, fixing the fluid loss that usually causes hypochloremia. D5W adds water without chloride. Sodium bicarbonate would worsen alkalosis."),
              Q("If saline isn't enough, what adds more chloride?", "Potassium chloride", ["Sodium bicarbonate", "Magnesium oxide", "Calcium carbonate"], "If saline does not raise chloride enough, potassium chloride adds more chloride and also replaces potassium, which is often low too. Sodium bicarbonate would worsen the alkalosis. Magnesium oxide and calcium carbonate do not supply chloride.")
            ]
          }),
          S(112, "Hyperchloremia", {
            why: "<p>Section divider.</p>"
          }),
          S(113, "Hyperchloremia", {
            why: "<p>Cl <b>&gt;107</b>; rarely alone (follows <b>hypernatremia</b>). Usually from <b>too much IV normal saline</b>: be mindful of fluids.</p>",
            q: [
              Q("What serum chloride defines hyperchloremia?", "Above 107 mEq/L", ["Above 97 mEq/L", "Above 145 mEq/L", "Above 120 mEq/L"], "The deck defines hyperchloremia as serum chloride above 107 mEq/L. The 97 figure is the bottom of normal, and 145 is a sodium value."),
              Q("What is the usual cause of hyperchloremia in the hospital?", "Excessive IV normal saline", ["Vomiting", "Loop diuretics", "Cystic fibrosis"], "Normal saline contains more chloride than plasma, so giving large volumes raises serum chloride. That is the usual hospital cause. Vomiting and loop diuretics lower chloride.")
            ]
          }),
          S(114, "Hyperchloremia: that's all", {
            why: "<p>The whole story: <b>NS overload</b>. Watch fluid totals in patients getting liters of saline.</p>",
            q: [
              Q("A patient got 6 L of normal saline and now has Cl 115; what is the lesson?", "Be mindful of fluid management", ["Give more saline", "Start a loop diuretic for Mg", "Give KCl"], "Six liters of normal saline delivered a large chloride load, pushing chloride up to 115. The lesson is to watch fluid totals and not give saline freely. More saline would make it worse.")
            ]
          }),
          S(115, "Two Minute GED: chloride", {
            html: "<ul><li><b>Chloride</b>: major ECF anion, 90% in urine, in gastric juice, reabsorbed in the proximal tubule; normal 97-107.</li><li><b>Hypochloremia</b> (&lt;97): MCC volume loss (diuresis, vomiting, NG suction); GI loss, burns, salt-losing kidney, dilution (CHF, cirrhosis, nephrotic, SIADH, morphine, tricyclics), metabolic alkalosis, CF, Bartter's, loop/thiazide, steroids, bicarbonate, laxatives. Treat: NS ± KCl.</li><li><b>Hyperchloremia</b> (&gt;107): too much NS.</li></ul>" + GED,
            why: "<p>Chloride in two minutes: low = lost with fluid or diluted; high = saline.</p>",
            q: [
              Q("In the chloride recap, what is the one-line cause of hyperchloremia?", "Too much normal saline", ["Vomiting", "Diuretics", "Bartter's syndrome"], "The deck's whole story for hyperchloremia is too much normal saline, since saline carries more chloride than plasma. Vomiting, diuretics and Bartter's syndrome lower chloride.")
            ]
          })
        ],
        review: [
          Q("A patient with weeks of vomiting has Cl 88 and HCO3 34; what treats the chloride?", "IV normal saline", ["Sodium bicarbonate", "D5W", "Furosemide (Lasix)"], "Weeks of vomiting lose stomach acid and fluid, causing low chloride and metabolic alkalosis. IV normal saline replaces the volume and chloride, which lets the kidney excrete the extra bicarbonate. Bicarbonate would worsen it."),
          Q("Which genetic disease lowers chloride?", "Cystic fibrosis", ["Liddle syndrome", "Sickle cell disease", "Hypokalemic periodic paralysis"], "Cystic fibrosis loses chloride through very salty sweat because its chloride channel is faulty, causing hypochloremia. Liddle syndrome causes low potassium. Sickle cell disease and periodic paralysis do not lower chloride."),
          Q("Where does chloride leave the body mostly, and where does it come from?", "Urine; salty foods", ["Stool; leafy vegetables", "Sweat; fruit", "Lungs; dairy"], "About 90 percent of chloride leaves in the urine, and it comes mostly from salt in foods such as canned goods. Stool, sweat and lungs are minor or not routes. Leafy vegetables and fruit are not main sources.")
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
              Q("Phosphate binds with which electrolyte to build bone?", "Calcium", ["Potassium", "Sodium", "Chloride"], "In bone, phosphate binds with calcium to form the mineral that gives bone its strength. That is why the two are so closely regulated together. Potassium, sodium and chloride do not build bone."),
              Q("What share of body phosphate is in bone and teeth?", "85%", ["1%", "60%", "98%"], "About 85 percent of body phosphate is in bone and teeth, mostly bound to calcium. Only about 1 percent is in the ECF. The 98 percent figure is for potassium inside cells."),
              Q("What is the deck's normal serum phosphate?", "2.5-4.5 mg/dL", ["1.5-2.5 mEq/L", "3.7-5.2 mEq/L", "8.5-10.5 mg/dL"], "The deck's normal phosphate range is 2.5 to 4.5 mg/dL, reported in mg/dL unlike most electrolytes. The 1.5 to 2.5 range is magnesium, 3.7 to 5.2 is potassium, and 8.5 to 10.5 is calcium."),
              Q("Why is serum phosphate higher in children?", "Growth hormone raises it", ["Children eat more soda", "Their kidneys can't excrete it", "PTH is absent in childhood"], "Growth hormone increases renal phosphate reabsorption to supply growing bones, so children have higher serum phosphate. Their kidneys work fine, and PTH is present. Soda is not the reason.")
            ]
          }),
          S(118, "Phosphate: sources and absorption", {
            why: "<p>Source: <b>processed foods</b>, <b>soda</b>, protein; the US diet far exceeds need. Intake 1000-1600 mg/day, <b>70-90% absorbed</b> in the small intestine. <b>Calcitriol (vitamin D) raises</b> absorption; <b>antacids</b> (aluminum, calcium, magnesium) and severe diarrhea/malabsorption <b>lower</b> it.</p>",
            q: [
              Q("What is the major dietary source of phosphate in the US?", "Processed foods and soda", ["Green leafy vegetables", "Fresh fruit", "Whole grains only"], "In the US, processed foods and sodas are loaded with added phosphate, along with protein sources. The American diet far exceeds what the body needs. Leafy vegetables and fruit are not the major source."),
              Q("What raises intestinal phosphate absorption?", "Calcitriol (active vitamin D)", ["Aluminum antacids", "Severe diarrhea", "PTH acting on the gut directly"], "Calcitriol, the active form of vitamin D, increases intestinal phosphate absorption. Aluminum antacids bind phosphate and reduce absorption, and diarrhea loses it. PTH acts on the gut only indirectly, by raising calcitriol."),
              Q("Which drug lowers phosphate absorption?", "Aluminum hydroxide antacid (Amphojel)", ["Calcitriol (Rocaltrol)", "Growth hormone", "Furosemide (Lasix)"], "Aluminum hydroxide antacids such as Amphojel bind phosphate in the gut, so it leaves in the stool and is not absorbed. That is why they can cause hypophosphatemia. Calcitriol and growth hormone raise phosphate.")
            ]
          }),
          S(119, "Phosphate: roles", {
            why: "<p><b>Energy (ATP)</b>, cell signaling, protein synthesis, <b>nucleic acids</b>, <b>bone</b> development and integrity, chondrocyte apoptosis.</p>",
            q: [
              Q("Why does severe hypophosphatemia cause weakness and confusion?", "Cells can't make enough ATP", ["Phosphate blocks nerve signals", "It causes hyperkalemia", "It raises intracranial pressure"], "Phosphate is part of ATP, the energy molecule cells run on, so when phosphate is very low, muscle and brain cells cannot make enough energy. That causes weakness and confusion. It does not block nerve signals directly.")
            ]
          }),
          S(120, "Phosphate: sites and regulators", {
            why: "<p>Sites: <b>kidneys, small intestine, skeleton</b>. Regulators: <b>PTH, calcitriol, phosphatonins</b> (FGF23).</p>",
            q: [
              Q("Which three hormones regulate phosphate?", "PTH, calcitriol and phosphatonins (FGF23)", ["Aldosterone, ADH and insulin", "Cortisol, TSH and PTH", "Insulin, glucagon and calcitonin"], "Phosphate is regulated by PTH, calcitriol and phosphatonins such as FGF23. Aldosterone, ADH and insulin regulate sodium, water and glucose. Calcitonin is not one of the three listed regulators.")
            ]
          }),
          S(121, "Regulation: kidneys", {
            why: "<p>The <b>kidney is the primary regulator</b>; reabsorption is mainly in the <b>PCT</b>, and healthy nephrons can reabsorb <b>nearly 100%</b> when needed.</p>",
            q: [
              Q("Where is phosphate mainly reabsorbed?", "Proximal convoluted tubule", ["Loop of Henle", "Distal tubule", "Collecting duct"], "Most filtered phosphate is reabsorbed in the proximal convoluted tubule, where PTH and FGF23 adjust the transporters. The loop of Henle, distal tubule and collecting duct play little role."),
              Q("Why doesn't poor intake alone cause significant hypophosphatemia?", "The kidney can reabsorb nearly all filtered phosphate", ["Bone stores have no phosphate", "The gut makes phosphate", "Phosphate is never excreted"], "Healthy kidneys can reabsorb nearly all filtered phosphate when intake is low, so poor intake alone rarely causes significant hypophosphatemia. Bone also stores large amounts. The gut does not make phosphate.")
            ]
          }),
          S(122, "Regulation: gut and bone", {
            why: "<p>Gut absorption rises with <b>calcitriol</b>. Bone loses ≈ <b>300 mg/day</b> (resorption) and takes up ≈ 300 mg (accumulation) in health.</p>",
            q: [
              Q("In health, how much phosphate does bone release and take up each day?", "About 300 mg each way", ["About 30 mg each way", "About 3 g each way", "None"], "In health, bone releases about 300 mg of phosphate a day through resorption and takes up about the same amount through new bone formation. So bone stays in balance. The other values are wrong.")
            ]
          }),
          S(123, "Regulators: PTH, calcitriol, FGF23", {
            why: "<p><b>PTH</b>: pulls phosphate from bone, <b>cuts PCT reabsorption → more urine phosphate</b>, stimulates calcitriol. <b>Calcitriol</b>: more absorption from gut and bone. <b>FGF23</b>: regulates bone turnover, <b>blocks calcidiol → calcitriol</b>, and reduces renal transporters.</p>",
            q: [
              Q("What does PTH do to urinary phosphate?", "Increases it", ["Decreases it", "No effect", "Stops it completely"], "PTH removes phosphate transporters from the proximal tubule, so less phosphate is reabsorbed and more goes into the urine. That is why high PTH lowers serum phosphate. It increases urinary phosphate, not decreases it."),
              Q("How does FGF23 lower phosphate?", "Blocks calcitriol activation and reduces renal reabsorption", ["Raises calcitriol and gut absorption", "Pushes phosphate into cells", "Blocks PTH release"], "FGF23 is released when phosphate is high, and it blocks calcitriol activation, which lowers gut absorption, and reduces proximal tubule reabsorption, which raises urinary loss. Both lower phosphate. It does not raise calcitriol.")
            ]
          })
        ],
        review: [
          Q("Which pair of electrolytes builds and maintains bone?", "Calcium and phosphate", ["Sodium and chloride", "Potassium and magnesium", "Chloride and bicarbonate"], "Bone mineral is calcium phosphate, so calcium and phosphate together build and maintain the skeleton. Their levels are regulated together by PTH and vitamin D. The other pairs have different jobs."),
          Q("Which hormone both raises bone phosphate release and raises urine phosphate?", "PTH", ["Calcitriol", "FGF23", "Aldosterone"], "PTH pulls calcium and phosphate out of bone and, at the kidney, removes phosphate transporters so more phosphate is lost in the urine. The net effect is lower serum phosphate. Calcitriol raises phosphate and FGF23 does not release it from bone."),
          Q("Serum phosphate 2.2 mg/dL; how is it classified?", "Hypophosphatemia", ["Normal", "Hyperphosphatemia", "Critically low"], "The deck defines hypophosphatemia as below 2.5 mg/dL, so 2.2 is low. Critically low is below 1 mg/dL, so it is not critical. The normal range is 2.5 to 4.5.")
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
              Q("What serum phosphate defines hypophosphatemia?", "Below 2.5 mg/dL", ["Below 4.5 mg/dL", "Below 1.0 mg/dL", "Below 3.5 mg/dL"], "The deck defines hypophosphatemia as serum phosphate below 2.5 mg/dL, the bottom of the normal range. Below 1.0 is critical. The 4.5 figure is the top of normal."),
              Q("What phosphate level is critically low?", "Below 1 mg/dL", ["Below 2.5 mg/dL", "Below 2.0 mg/dL", "Below 1.5 mg/dL"], "Phosphate below 1 mg/dL is critically low, because that is where cells run short of ATP and symptoms like weakness, confusion and respiratory failure appear. Below 2.5 is simple hypophosphatemia.")
            ]
          }),
          S(126, "Shift into cells: glycolysis", {
            why: "<p>Glycolysis (glucose → pyruvate → <b>ATP</b>) uses phosphate inside liver and muscle cells. Anything that <b>speeds glycolysis</b> pulls phosphate from the ECF: <b>more insulin</b>, <b>acute respiratory alkalosis</b>, <b>hungry bone syndrome</b>.</p>",
            q: [
              Q("Why does speeding up glycolysis lower serum phosphate?", "Glycolysis uses phosphate to make ATP inside cells", ["Glycolysis makes the kidney waste phosphate", "Glucose binds phosphate in plasma", "Pyruvate blocks gut absorption"], "Glycolysis uses phosphate to build ATP inside cells, so when it speeds up, cells pull phosphate in from the blood. That lowers serum phosphate without any being lost from the body. The kidney is not involved."),
              Q("Which three situations speed glycolysis and drop phosphate?", "Insulin, acute respiratory alkalosis and hungry bone", ["Acidosis, fasting and dehydration", "Hypothermia, beta-blockers and acidosis", "CKD, acromegaly and vitamin D toxicity"], "Insulin, acute respiratory alkalosis and hungry bone syndrome all drive phosphate into cells or bone, dropping serum levels. Acidosis and fasting tend to keep phosphate outside cells. CKD and vitamin D toxicity raise phosphate.")
            ]
          }),
          S(127, "Insulin and refeeding", {
            why: "<p>Insulin, glucose, glucagon, epinephrine usually matter only with an existing deficit. Classic: <b>treating DKA</b> (the osmotic diuresis already wasted phosphate) and <b>refeeding</b> after malnutrition, <b>alcoholism</b>, <b>anorexia nervosa</b>.</p>",
            q: [
              Q("Phosphate drops on day 2 of DKA treatment; why?", "Insulin shifts phosphate into cells after the diuresis depleted it", ["Ketones bind phosphate", "Saline dilutes phosphate", "DKA raises PTH"], "In DKA, the osmotic diuresis drains phosphate in the urine, but the level may look normal because acidosis and no insulin keep phosphate outside cells. Once insulin is given, phosphate moves into cells and the true deficit appears on day 2. Ketones do not bind phosphate."),
              Q("A malnourished patient with anorexia nervosa starts eating and becomes weak and confused; what is likely?", "Refeeding hypophosphatemia", ["Hyperkalemia", "Hypermagnesemia", "Hyperchloremia"], "In refeeding, carbohydrates trigger insulin, which drives phosphate into cells to make ATP, so a patient whose stores are already depleted becomes severely hypophosphatemic. That causes weakness and confusion. High potassium, magnesium or chloride would not fit.")
            ]
          }),
          S(128, "Respiratory alkalosis and hungry bone", {
            why: "<p><b>Acute respiratory alkalosis</b>: CO2 diffuses out of cells and speeds glycolysis; <b>pCO2 &lt;20</b> can drop phosphate <b>&lt;1</b> (worse with glucose infusions). <b>Hungry bone</b>: after <b>parathyroidectomy</b> (sometimes thyroidectomy) with osteopenia, or on <b>cinacalcet (Sensipar)</b>, bone soaks up calcium and phosphate.</p>",
            q: [
              Q("Severe hyperventilation with pCO2 below 20 can do what to phosphate?", "Drop it below 1 mg/dL", ["Raise it above 4.5", "Leave it normal", "Raise it slightly"], "Hyperventilation lowers CO2, raising the pH inside cells, which speeds glycolysis and pulls phosphate into cells. With pCO2 below 20, phosphate can drop below 1 mg/dL. It does not rise."),
              Q("Low calcium and low phosphate after a parathyroidectomy suggest what?", "Hungry bone syndrome", ["Hypoparathyroidism with high phosphate", "Tumor lysis", "Vitamin D toxicity"], "After a parathyroidectomy, the sudden loss of PTH lets bone rapidly rebuild, taking up large amounts of calcium and phosphate from the blood. That is hungry bone syndrome, with both low. Plain hypoparathyroidism would raise phosphate.")
            ]
          }),
          S(129, "Less absorption: intake and diarrhea", {
            why: "<p>Poor intake alone isn't enough (kidney saves it), unless intake is <b>&lt;100 mg/day</b> for a long time, or poor intake is combined with <b>chronic diarrhea/malabsorption</b>.</p>",
            q: [
              Q("When does poor intake cause significant hypophosphatemia?", "When combined with chronic diarrhea or malabsorption", ["After one missed meal", "In any vegetarian", "Only in children"], "Healthy kidneys can save nearly all filtered phosphate, so poor intake alone rarely causes a significant drop. But when it is combined with chronic diarrhea or malabsorption, losses outpace the kidney's saving. One missed meal does nothing.")
            ]
          }),
          S(130, "Starvation vs refeeding", {
            why: "<p><b>Starvation</b> itself usually doesn't lower phosphate (no insulin, and broken-down cells release phosphate). <b>Refeeding</b> without phosphate does.</p>",
            q: [
              Q("Why does starvation itself rarely cause hypophosphatemia?", "Insulin is low and cell breakdown releases phosphate", ["The kidney makes phosphate", "Bone stops absorbing phosphate", "Starvation raises PTH"], "During starvation, insulin is low and cells break down, releasing their phosphate into the blood, so serum phosphate is preserved. The big drop comes when feeding restarts and insulin drives phosphate back into cells. The kidney does not make phosphate.")
            ]
          }),
          S(131, "Less absorption: medications", {
            why: "<p><b>Antacids</b> (aluminum, magnesium, calcium) and <b>phosphate binders</b> trap gut phosphate (significant only with heavy use or renal disease). <b>Niacin</b> (Niaspan) at very high doses blocks the gut phosphate transporter.</p>",
            q: [
              Q("Which vitamin at very high doses blocks phosphate absorption?", "Niacin (Niaspan)", ["Vitamin C", "Vitamin B12", "Folic acid"], "Very high doses of niacin (Niaspan) interfere with the intestinal phosphate transporter, so less phosphate is absorbed. Vitamin C, B12 and folic acid do not have this effect."),
              Q("When do antacids cause clinically significant hypophosphatemia?", "With heavy use or concurrent renal disease", ["After a single dose", "Only in children", "Never"], "Antacids bind phosphate in the gut, but normal use is not enough to cause trouble because the kidney compensates. Heavy use, or use with kidney disease, can cause significant hypophosphatemia. A single dose does not.")
            ]
          }),
          S(132, "Renal wasting: PTH and vitamin D", {
            why: "<p><b>Hyperparathyroidism</b>: mild hypophosphatemia from urine wasting. <b>Vitamin D deficiency</b>: less gut absorption; low calcium → <b>secondary hyperparathyroidism</b> → more urine phosphate loss.</p>",
            q: [
              Q("How does vitamin D deficiency cause renal phosphate wasting?", "Low calcium triggers secondary hyperparathyroidism", ["It directly blocks PCT transporters", "It raises FGF23 to zero", "It causes metabolic acidosis"], "Without vitamin D, calcium absorption falls and serum calcium drops, which triggers secondary hyperparathyroidism. The extra PTH then makes the kidney waste phosphate. Low vitamin D also cuts gut phosphate absorption."),
              Q("Which phosphate level fits primary hyperparathyroidism?", "Mildly low", ["High", "Normal always", "Critically low always"], "In primary hyperparathyroidism, excess PTH removes phosphate transporters in the proximal tubule, so phosphate is wasted in the urine and the serum level is mildly low. Severe or high values would not fit.")
            ]
          }),
          S(133, "Renal wasting: Fanconi and others", {
            why: "<p><b>Fanconi syndrome</b> (most often from <b>multiple myeloma</b>): general <b>PCT failure</b>, so everything reabsorbed there is lost. Also rare genetic defects, osmotic diuresis (glycosuria), volume expansion, <b>IV iron</b>, chemotherapy.</p>",
            q: [
              Q("Fanconi syndrome is most often seen with which disease?", "Multiple myeloma", ["Lupus", "Sickle cell disease", "Cirrhosis"], "In multiple myeloma, light chains damage the proximal tubule, causing Fanconi syndrome. That is the most common cause the deck lists. Lupus, sickle cell disease and cirrhosis are not typical causes."),
              Q("Why does Fanconi syndrome waste phosphate?", "The proximal tubule fails to reabsorb", ["The loop of Henle is blocked", "PTH is absent", "Calcitriol is too high"], "In Fanconi syndrome the proximal tubule fails overall, so it cannot reabsorb phosphate, glucose, amino acids and bicarbonate. Since phosphate is mainly reabsorbed there, it is wasted in the urine. The loop of Henle is not the problem.")
            ]
          }),
          S(134, "Continuous renal replacement therapy", {
            why: "<p>Dialysis removes phosphate in the effluent, worse with high flow. Avoid it by giving <b>supplemental phosphate</b> and watching levels.</p>",
            q: [
              Q("How is hypophosphatemia prevented during CRRT?", "Supplemental phosphate with level monitoring", ["Phosphate binders", "Stopping dialysis", "IV calcium"], "Continuous dialysis removes phosphate with the effluent, so levels drop, especially with high flow rates. Prevention is supplemental phosphate with regular monitoring. Binders would make it worse.")
            ]
          }),
          S(135, "Clinical manifestations: brain and muscle", {
            why: "<p>Usually symptomatic at <b>&lt;1 mg/dL</b>. Less <b>ATP</b>: irritability, confusion, delirium, <b>seizures</b>, coma; skeletal and smooth muscle weakness: <b>respiratory depression</b> and <b>failure to wean from the ventilator</b>, ileus, dysphagia.</p>",
            q: [
              Q("A ventilated ICU patient can't be weaned; which electrolyte should be checked?", "Phosphate", ["Chloride", "Sodium", "Bicarbonate"], "The diaphragm needs ATP to work, and low phosphate limits ATP, weakening the breathing muscles. That can make it hard to wean a patient off the ventilator. Chloride, sodium and bicarbonate are less likely culprits."),
              Q("At what level is hypophosphatemia usually symptomatic?", "Below 1 mg/dL", ["Below 2.5 mg/dL", "Below 3.5 mg/dL", "Below 2.0 mg/dL"], "Hypophosphatemia usually causes symptoms only when it is severe, below about 1 mg/dL, where ATP production truly falters. Milder levels are usually silent. That is why the critical value is 1.")
            ]
          }),
          S(136, "Clinical manifestations: unstable cells", {
            why: "<p><b>Rhabdomyolysis</b> (released phosphate can hide the deficit), <b>hemolytic anemia</b>, platelet dysfunction (petechiae), white cell impairment (infections).</p>",
            q: [
              Q("Why can rhabdomyolysis hide hypophosphatemia?", "Broken muscle cells release phosphate into the blood", ["It raises PTH", "It blocks lab assays", "It lowers calcium"], "When muscle cells break down, they release their phosphate into the blood, so the serum level may look normal even though the body is depleted. That masks the true deficit. It does not block the lab test."),
              Q("Which blood problem fits severe hypophosphatemia?", "Hemolytic anemia", ["Polycythemia", "Iron overload", "Thrombocytosis"], "Red blood cells need ATP to keep their membranes intact, and without phosphate they cannot make enough, so they break apart. That causes hemolytic anemia. Polycythemia and iron overload do not fit.")
            ]
          }),
          S(137, "Clinical manifestations: bone", {
            why: "<p>New bone can't form: <b>osteomalacia</b>, <b>rickets</b>, delayed growth; chronic bone pain and fractures.</p>",
            q: [
              Q("Chronic hypophosphatemia in a child causes what?", "Rickets", ["Osteoporosis only", "Gout", "Paget disease"], "Bone needs phosphate to mineralize, so chronic hypophosphatemia in a growing child leaves soft, poorly formed bone, which is rickets. In adults it causes osteomalacia. Gout and Paget disease are unrelated.")
            ]
          }),
          S(138, "Hypophosphatemia: urine testing", {
            why: "<p>&lt;2.5 makes the diagnosis. Urine phosphate <b>&gt;100 mg/day</b> (24-h) or <b>≥5%</b> (spot) = <b>renal wasting</b>. <b>&lt;100 mg/day or &lt;5%</b> = kidney appropriately saving it = <b>non-renal</b> cause.</p>",
            q: [
              Q("Phosphate 1.8 with a 24-hour urine phosphate of 250 mg/day; what does it mean?", "Renal phosphate wasting", ["A non-renal cause", "Normal renal response", "Lab error"], "When phosphate is low, a healthy kidney should excrete very little. More than 100 mg per day in a 24-hour urine means the kidney is wasting phosphate. A non-renal cause would show low urine phosphate."),
              Q("Phosphate 1.9 with urine phosphate of 40 mg/day; what is the likely source?", "A non-renal cause such as refeeding or GI loss", ["Fanconi syndrome", "Hyperparathyroidism", "IV iron"], "A low urine phosphate means the kidney is appropriately holding on to phosphate, so the problem lies elsewhere, such as refeeding shifts or GI loss. Fanconi syndrome and hyperparathyroidism cause renal wasting with high urine phosphate.")
            ]
          }),
          S(139, "Hypophosphatemia: other workup", {
            why: "<p>Use clinical judgment: other lytes, kidney function, CBC, <b>PTH</b>, <b>vitamin D</b>, <b>CK</b>; imaging (altered mental status, osteomalacia).</p>",
            q: [
              Q("Why check a CK in severe hypophosphatemia?", "To look for rhabdomyolysis", ["To measure PTH", "To check for MI only", "To estimate phosphate intake"], "Severe hypophosphatemia starves muscle of ATP and can cause rhabdomyolysis. A CK checks for that muscle breakdown. It does not measure PTH or phosphate intake.")
            ]
          }),
          S(140, "Treatment: mild", {
            why: "<p><b>Mild (2.0-2.5)</b>: treat the cause, such as <b>vitamin D</b>; most patients <b>don't need phosphate</b>.</p>",
            q: [
              Q("Phosphate is 2.3 with low vitamin D; what is the plan?", "Vitamin D supplementation", ["IV sodium phosphate", "Oral phosphate 1000 mmol", "Phosphate binders"], "Mild hypophosphatemia between 2.0 and 2.5 is treated by fixing the cause, and here that is vitamin D deficiency, since vitamin D drives gut phosphate absorption. Most patients do not need phosphate itself. Binders would lower it further.")
            ]
          }),
          S(141, "Treatment: moderate", {
            why: "<p><b>Moderate (1.0-2.0)</b>: replace orally, <b>up to 1000 mmol/day in 3 divided doses</b> (250 mmol three times a day = 750 mmol), usually a combined <b>sodium-potassium phosphate</b> (K-Phos Neutral).</p>",
            q: [
              Q("Phosphate is 1.5 in a stable patient; what is the plan?", "Oral phosphate, up to 1000 mmol in 3 divided doses", ["IV sodium phosphate", "Vitamin D only", "No treatment"], "A level of 1.5 is moderate hypophosphatemia, and the deck's plan for a stable patient is oral phosphate, up to 1000 mmol a day in 3 divided doses. IV phosphate is for severe cases below 1.0. Vitamin D alone is for mild cases."),
              Q("Which product is usually used for oral phosphate repletion?", "Sodium-potassium phosphate (K-Phos Neutral)", ["Sevelamer (Renvela)", "Calcium acetate (PhosLo)", "Aluminum hydroxide"], "Oral repletion usually uses combined sodium-potassium phosphate such as K-Phos Neutral. Sevelamer (Renvela), calcium acetate (PhosLo) and aluminum hydroxide are phosphate binders that lower phosphate.")
            ]
          }),
          S(142, "Treatment: severe", {
            why: "<p><b>Severe (&lt;1.0)</b>: <b>IV sodium phosphate</b>, carefully, because overshoot binds calcium → <b>hypocalcemia</b> and fatal arrhythmias. <b>Switch to oral at 1.5 mg/dL.</b></p>",
            q: [
              Q("When is IV phosphate switched to oral?", "When phosphate reaches 1.5 mg/dL", ["When it reaches 2.5 mg/dL", "After 24 hours regardless", "When it reaches 1.0 mg/dL"], "IV phosphate is given until the level reaches 1.5 mg/dL, then oral phosphate takes over to finish repletion more safely. Continuing IV too long risks overshoot. The stop point for all repletion is 2.0."),
              Q("What is the danger of too much IV phosphate?", "It binds calcium and causes hypocalcemia and arrhythmias", ["Hyperkalemia only", "Hypernatremia only", "Hypoglycemia"], "Excess IV phosphate binds calcium in the blood and can precipitate as calcium phosphate, lowering ionized calcium and causing hypocalcemia, tetany and arrhythmias. That is why IV phosphate is given cautiously and switched to oral early.")
            ]
          }),
          S(143, "Treatment: when to stop", {
            why: "<p><b>Stop repletion at ≥2.0 mg/dL</b>; continue long term only if the cause can't be fixed (with monitoring). <b>Treat a concurrent Mg deficit.</b></p>",
            q: [
              Q("When is phosphate repletion stopped?", "At 2.0 mg/dL or higher", ["At 4.5 mg/dL", "At 1.5 mg/dL", "At 3.0 mg/dL"], "Phosphate repletion is stopped once the level reaches 2.0 mg/dL or higher, as the deck states. Patients whose cause cannot be fixed may continue longer. Waiting for 4.5 would risk overshoot."),
              Q("Which other deficit must be treated with hypophosphatemia?", "Magnesium", ["Chloride", "Sodium", "Bicarbonate"], "Low magnesium often occurs with low phosphate, as in alcoholism, and it keeps the kidney wasting potassium and blocks PTH. So magnesium must be checked and corrected too. Chloride and sodium are not the linked deficit.")
            ]
          }),
          S(144, "Hypophosphatemia: disposition", {
            why: "<p>PCP follow-up; refer by cause: <b>nephrology</b> (renal), <b>endocrinology</b> (PTH), <b>GI</b> (gut).</p>",
            q: [
              Q("Hypophosphatemia from primary hyperparathyroidism should be referred to whom?", "Endocrinology", ["Nephrology", "Gastroenterology", "Cardiology"], "Primary hyperparathyroidism is a PTH gland problem, so the referral goes to endocrinology. Nephrology is for renal causes and gastroenterology for GI causes.")
            ]
          })
        ],
        review: [
          Q("An alcoholic patient admitted for withdrawal gets IV dextrose; on day 2 the patient is weak with phosphate 0.8; what is the plan?", "IV sodium phosphate, switch to oral at 1.5, and check Mg", ["Oral phosphate binder", "Vitamin D only", "Stop all glucose and observe"], "Dextrose triggers insulin, which drives phosphate into cells, and an alcoholic patient already has low stores, so phosphate crashes to 0.8 with weakness. That is severe, so IV sodium phosphate is given until 1.5, then oral, and magnesium is checked since it is often low too. Binders would worsen it."),
          Q("What is the correct order of phosphate treatment thresholds?", "Severe below 1.0 IV, moderate 1.0-2.0 oral, mild 2.0-2.5 treat cause", ["Severe below 2.5 IV, mild below 1.0 oral", "All levels get IV phosphate", "All levels get binders"], "The deck's bands are: below 1.0 severe, treated with IV phosphate; 1.0 to 2.0 moderate, treated with oral phosphate; and 2.0 to 2.5 mild, treated by fixing the cause. The other options mix up the bands."),
          Q("A patient with myeloma has low phosphate, glycosuria and high urine phosphate; what is it?", "Fanconi syndrome", ["Hungry bone syndrome", "Refeeding syndrome", "Respiratory alkalosis"], "In multiple myeloma, light chains damage the proximal tubule, causing Fanconi syndrome, so phosphate and glucose are wasted in the urine. That explains low serum phosphate with glycosuria and high urine phosphate. Hungry bone and refeeding would not cause glycosuria."),
          Q("Which finding fits hypophosphatemia rather than hyperphosphatemia?", "Failure to wean from the ventilator", ["Positive Trousseau sign", "Vascular calcification", "Tetany from low calcium"], "Low phosphate limits ATP in the diaphragm, so failure to wean from the ventilator fits hypophosphatemia. A positive Trousseau sign, tetany and vascular calcification come with high phosphate and the low calcium it causes.")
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
              Q("What serum phosphate defines hyperphosphatemia?", "Above 4.5 mg/dL", ["Above 2.5 mg/dL", "Above 5.5 mg/dL", "Above 3.5 mg/dL"], "The deck defines hyperphosphatemia as serum phosphate above 4.5 mg/dL, the top of the normal range. The 2.5 figure is the bottom of normal."),
              Q("What question should you ask when you find hyperphosphatemia?", "What is overwhelming the kidney's ability to excrete phosphate?", ["Is the patient eating enough phosphate?", "Is PTH too high?", "Is the patient hyperventilating?"], "Healthy kidneys excrete extra phosphate easily, so a high level means something is overwhelming that ability, usually kidney failure or a large load. That is the key question. Low intake would never raise phosphate.")
            ]
          }),
          S(147, "Hyperphosphatemia: four mechanisms", {
            why: "<p><b>Less renal clearance</b>, <b>acute phosphate load</b>, <b>shift from ICF to ECF</b>, <b>pseudohyperphosphatemia</b>.</p>",
            q: [
              Q("Which is one of the four mechanisms of hyperphosphatemia?", "Shift from inside cells to the ECF", ["Accelerated glycolysis", "Hungry bone", "Increased urinary loss"], "The four mechanisms are decreased renal clearance, an acute phosphate load, a shift from inside cells to the ECF, and a spurious lab result. Accelerated glycolysis and hungry bone pull phosphate into cells and lower it. Urinary loss lowers it too.")
            ]
          }),
          S(148, "Etiologies: decreased renal clearance", {
            why: "<p><b>MCC: advanced CKD (GFR &lt;20)</b>, also AKI. <b>Hypoparathyroidism</b> (more reabsorption, less bone resorption), <b>acromegaly</b> (GH), <b>bisphosphonates</b> (alendronate (Fosamax)), <b>vitamin D toxicity</b>.</p>",
            q: [
              Q("What is the most common cause of hyperphosphatemia?", "Advanced CKD (GFR below 20)", ["Vitamin D toxicity", "Laxative use", "Acromegaly"], "Failing kidneys cannot excrete phosphate, so advanced CKD with GFR below 20 is the most common cause of hyperphosphatemia. Vitamin D toxicity and acromegaly are less common causes. Laxatives can add phosphate but are not the main cause."),
              Q("Why does hypoparathyroidism raise phosphate?", "Less PTH means more renal reabsorption", ["PTH deficiency increases gut absorption directly", "It causes tumor lysis", "It shifts phosphate out of cells"], "PTH normally makes the kidney excrete phosphate, so with too little PTH, the proximal tubule reabsorbs more and serum phosphate rises. It does not cause tumor lysis or shift phosphate out of cells."),
              Q("Which bone drug raises phosphate by increasing renal reabsorption?", "Alendronate (Fosamax)", ["Calcitriol (Rocaltrol)", "Cinacalcet (Sensipar)", "Denosumab (Prolia)"], "Bisphosphonates such as alendronate (Fosamax) directly stimulate renal phosphate reabsorption, raising serum phosphate. Cinacalcet (Sensipar) lowers PTH and is used to lower phosphate in CKD. Denosumab is not listed this way.")
            ]
          }),
          S(149, "Etiologies: acute phosphate load", {
            why: "<p>Must be <b>large and fast</b> (hours), usually with CKD. <b>Exogenous</b>: vitamin D toxicity, <b>phosphate laxatives/enemas</b> (Fleet), IV sodium phosphate. <b>Endogenous</b>: <b>rhabdomyolysis</b>, <b>tumor lysis syndrome</b>, with <b>hyperkalemia</b> too.</p>",
            q: [
              Q("An older CKD patient uses several sodium phosphate enemas (Fleet); what electrolyte problem is likely?", "Hyperphosphatemia", ["Hypophosphatemia", "Hypokalemia", "Hypochloremia"], "Sodium phosphate enemas (Fleet) deliver a large, rapid phosphate load, and an older patient with CKD cannot excrete it fast enough. That causes hyperphosphatemia, sometimes severe. It does not lower phosphate."),
              Q("Tumor lysis syndrome raises phosphate and which other electrolyte?", "Potassium", ["Sodium", "Chloride", "Magnesium"], "When chemotherapy lyses tumor cells, they release their intracellular contents, which are rich in phosphate and potassium. So both rise. Sodium and chloride are mainly extracellular and do not spike.")
            ]
          }),
          S(150, "Etiologies: shift and acidosis", {
            why: "<p><b>Metabolic acidosis</b> slows glycolysis, so phosphate \"sits around\" in the ECF instead of being used.</p>",
            q: [
              Q("How does metabolic acidosis raise phosphate?", "It slows glycolysis, so phosphate stays in the ECF", ["It increases gut absorption", "It raises PTH", "It blocks phosphate assays"], "Metabolic acidosis slows glycolysis, so cells pull less phosphate inside to make ATP and more stays in the ECF. That raises serum phosphate. It does not raise PTH or block the assay."),
              Q("Respiratory alkalosis lowers phosphate; which acid-base state raises it?", "Metabolic acidosis", ["Metabolic alkalosis", "Respiratory alkalosis", "Normal pH"], "Respiratory alkalosis speeds glycolysis and pulls phosphate into cells, lowering it. Metabolic acidosis does the opposite, slowing glycolysis and leaving phosphate in the ECF. So acidosis raises phosphate.")
            ]
          }),
          S(151, "Pseudohyperphosphatemia", {
            why: "<p>Assay interference gives a <b>falsely high</b> result. Conditions: <b>hyperglobulinemia (multiple myeloma)</b>, <b>hyperlipidemia</b>, <b>hyperbilirubinemia</b>. Drugs: <b>amphotericin B</b> (AmBisome), <b>heparin</b>, <b>recombinant tPA</b> (alteplase (Activase)).</p>",
            q: [
              Q("Which condition can give a falsely high phosphate?", "Multiple myeloma (hyperglobulinemia)", ["Hypoparathyroidism", "CKD", "Rhabdomyolysis"], "In multiple myeloma, high levels of paraproteins interfere with the phosphate lab assay, giving a falsely high result. That is pseudohyperphosphatemia. Hypoparathyroidism and CKD cause true hyperphosphatemia."),
              Q("Which drug can cause pseudohyperphosphatemia?", "Heparin", ["Furosemide (Lasix)", "Insulin", "Albuterol (ProAir)"], "Heparin in the blood sample can interfere with the phosphate assay, giving a falsely elevated result. Furosemide (Lasix), insulin and albuterol (ProAir) do not cause a spurious high phosphate.")
            ]
          }),
          S(152, "Hyperphosphatemia and hypocalcemia", {
            why: "<p>Phosphate <b>precipitates with calcium</b> → low ionized Ca. High phosphate also <b>lowers vitamin D</b> → less gut Ca. Long term, Ca-phosphate deposits in <b>heart valves, joints, eyes and organs</b>.</p>",
            q: [
              Q("Why does hyperphosphatemia cause hypocalcemia?", "Phosphate binds calcium and lowers vitamin D production", ["Phosphate raises PTH too much", "Phosphate increases urinary calcium only", "Phosphate pushes calcium into cells"], "Excess phosphate binds calcium and precipitates, lowering ionized calcium, and high phosphate also reduces calcitriol production, cutting calcium absorption. Both lower calcium. It does not raise PTH too much."),
              Q("What happens with long-standing hyperphosphatemia?", "Calcification of valves, joints, eyes and organs", ["Osteomalacia", "Rickets", "Hemolysis"], "When phosphate stays high, calcium phosphate deposits wherever it can, calcifying heart valves, joints, eyes and organs. That is why phosphate control matters in CKD. Osteomalacia and rickets come from low phosphate.")
            ]
          }),
          S(153, "Hyperphosphatemia: clinical manifestations", {
            why: "<p>Mostly <b>asymptomatic</b>; symptoms come from the <b>hypocalcemia</b>: cramps, <b>tetany</b>, <b>+Trousseau</b>, <b>+Chvostek</b>, hyperreflexia, <b>carpopedal spasm</b>, <b>perioral tingling</b>.</p>",
            q: [
              Q("A dialysis patient with phosphate 8 has perioral tingling and carpopedal spasm; why?", "Concurrent hypocalcemia", ["Hyperkalemia", "Hypermagnesemia", "Hypochloremia"], "High phosphate itself causes few symptoms, but it lowers calcium, and low calcium makes nerves irritable, causing perioral tingling and carpopedal spasm. So the symptoms come from concurrent hypocalcemia. Hyperkalemia and hypermagnesemia do not cause tetany."),
              Q("Which reflex change fits hyperphosphatemia with hypocalcemia?", "Hyperreflexia", ["Absent reflexes", "Hyporeflexia", "No change"], "High phosphate lowers calcium, and low calcium makes nerves and muscles more excitable, so reflexes become brisk. That is hyperreflexia. Absent or reduced reflexes fit high magnesium instead.")
            ]
          }),
          S(154, "Chvostek and Trousseau", {
            pic: "<ul><li>Drawings: tapping the facial nerve in front of the ear (Chvostek) and a BP cuff causing carpal spasm (Trousseau).</li></ul>",
            why: "<p><b>Chvostek</b>: tap in front of the ear over the <b>facial nerve</b> → same-side twitch of mouth, nose or eye. <b>Trousseau</b>: BP cuff <b>20 mmHg above SBP for 5 min</b> → <b>carpal spasm</b>.</p>",
            q: [
              Q("How is Trousseau's sign done?", "BP cuff 20 mmHg above systolic for 5 minutes", ["Tap the facial nerve", "Tap the patellar tendon", "Cuff at diastolic pressure for 1 minute"], "For Trousseau's sign, a blood pressure cuff is inflated 20 mmHg above systolic for 5 minutes, cutting off blood flow and making irritable nerves fire. A positive test causes carpal spasm and signals low calcium. Tapping the facial nerve is Chvostek's sign."),
              Q("A positive Chvostek sign is what?", "Facial twitching after tapping over the facial nerve", ["Carpal spasm from a BP cuff", "Ankle clonus", "Absent knee reflex"], "A positive Chvostek sign is twitching of the face on the same side after tapping over the facial nerve in front of the ear. It shows nerve irritability from low calcium. Carpal spasm with a cuff is Trousseau's sign.")
            ]
          }),
          S(155, "Hyperphosphatemia: workup", {
            why: "<p>&gt;4.5 makes the diagnosis. Then <b>calcium</b>, <b>renal function</b>, vitamin D, 24-hour urine, <b>PTH</b>, others by judgment.</p>",
            q: [
              Q("Which lab is most important to check with a high phosphate?", "Calcium", ["Chloride", "Sodium", "Lipase"], "High phosphate binds calcium and lowers it, and low calcium causes the dangerous symptoms such as tetany and arrhythmias. So calcium is the most important lab to check. Chloride and sodium are not directly affected.")
            ]
          }),
          S(156, "Treatment: acute", {
            why: "<p>Acute severe with symptomatic hypocalcemia can kill. <b>Kidneys working</b>: <b>saline infusion</b> raises excretion; resolves in <b>6-12 h</b>. <b>Kidneys impaired</b>: <b>hemodialysis</b>.</p>",
            q: [
              Q("Acute hyperphosphatemia after tumor lysis with normal kidneys; what treatment?", "Saline infusion", ["Hemodialysis", "Phosphate binder only", "IV calcium only"], "When the kidneys work normally, a saline infusion increases urine flow and phosphate excretion, bringing the level down. Dialysis is for kidney failure. Binders work on dietary phosphate and are too slow for an acute load."),
              Q("How fast does saline usually correct acute hyperphosphatemia?", "Within 6-12 hours", ["Within 10 minutes", "Over 2 weeks", "It never corrects"], "With working kidneys and saline, acute hyperphosphatemia usually resolves within 6 to 12 hours. Minutes is too fast and weeks too slow. It does correct.")
            ]
          }),
          S(157, "Treatment: chronic", {
            why: "<p><b>Chronic (CKD)</b>: <b>low-phosphate diet</b> (cut processed foods and soda), then add a <b>binder</b> if needed.</p>",
            q: [
              Q("What is the first step for chronic hyperphosphatemia in CKD?", "Low-phosphate diet", ["Hemodialysis", "IV saline", "Calcitriol"], "In CKD, the first step is a low-phosphate diet, mainly limiting processed foods and sodas loaded with added phosphate. Binders are added if diet is not enough. Calcitriol would raise phosphate.")
            ]
          }),
          S(158, "Phosphate binders", {
            why: "<p><b>Must be taken with meals.</b> <b>Non-calcium binders preferred</b>: <b>sevelamer carbonate (Renvela)</b>. <b>Calcium binders</b> (<b>calcium carbonate (Tums)</b>, <b>calcium acetate (PhosLo)</b>) if hypocalcemic, but watch for hypercalcemia.</p>",
            q: [
              Q("When must phosphate binders be taken?", "With meals", ["At bedtime", "On an empty stomach", "Once weekly"], "Phosphate binders work by binding phosphate in the food in the gut, so they must be taken with meals. Taken at bedtime or on an empty stomach, there is nothing to bind. Once weekly would not work."),
              Q("Which phosphate binder is preferred?", "Sevelamer carbonate (Renvela)", ["Calcium acetate (PhosLo)", "Aluminum hydroxide", "Calcium carbonate (Tums)"], "Non-calcium binders such as sevelamer carbonate (Renvela) are preferred because they lower phosphate without adding calcium, which could deposit in vessels and tissues. Calcium acetate and calcium carbonate add calcium. Aluminum is toxic with long-term use."),
              Q("When is a calcium-containing binder a reasonable choice?", "When the patient is also hypocalcemic", ["When calcium is high", "Always first-line", "Never"], "Calcium-containing binders add calcium, which is useful when the patient is also hypocalcemic. But they can cause hypercalcemia and calcification, so they are avoided when calcium is high. That is why they are not first line.")
            ]
          }),
          S(159, "Two Minute GED: phosphate", {
            html: "<ul><li><b>Phosphate</b>: 85% bone (with calcium), most abundant ICF anion, 2.5-4.5 mg/dL; processed food and soda; calcitriol ↑ absorption, antacids ↓; PCT reabsorbs; PTH ↑ urine loss, FGF23 ↓ calcitriol.</li><li><b>Hypophosphatemia</b> (&lt;2.5): shift (insulin/DKA/refeeding, resp. alkalosis, hungry bone), gut (diarrhea + poor intake, antacids, niacin), renal (hyperparathyroidism, vitamin D deficiency, Fanconi/myeloma), CRRT. &lt;1: encephalopathy, failure to wean, rhabdo, hemolysis. Urine &gt;100 mg/day = renal. Mild treat cause; moderate oral; severe IV → oral at 1.5 → stop at 2.0; fix Mg.</li><li><b>Hyperphosphatemia</b> (&gt;4.5): CKD GFR &lt;20 = MCC; hypoparathyroidism, acromegaly, bisphosphonates, vitamin D toxicity; loads (enemas, rhabdo, TLS); acidosis; pseudo (myeloma, lipids, bilirubin, amphotericin, heparin, tPA). Low Ca: tetany, Chvostek, Trousseau. Acute saline or dialysis; chronic diet + binders with meals (sevelamer preferred).</li></ul>" + GED,
            why: "<p>Phosphate in two minutes: low = glycolysis and wasting; high = kidneys failing plus low calcium.</p>",
            q: [
              Q("In the phosphate recap, which binder is preferred and when is it taken?", "Sevelamer, with meals", ["Calcium acetate, at bedtime", "Sevelamer, on an empty stomach", "Aluminum, once weekly"], "Sevelamer, a non-calcium binder, is preferred, and like all binders it must be taken with meals to bind dietary phosphate. Calcium acetate adds calcium, and aluminum is toxic long term. Empty-stomach or weekly dosing would not work.")
            ]
          })
        ],
        review: [
          Q("A patient on hemodialysis has phosphate 7.2 and normal calcium; best long-term plan?", "Low-phosphate diet plus sevelamer (Renvela) with meals", ["IV sodium phosphate", "Vitamin D supplements", "Saline infusion"], "A dialysis patient with chronic high phosphate and normal calcium needs a low-phosphate diet plus a non-calcium binder such as sevelamer (Renvela) with meals. IV phosphate and vitamin D would raise phosphate. Saline only works with functioning kidneys."),
          Q("A patient with very high phosphate but no symptoms, normal kidneys and high triglycerides: what is likely?", "Pseudohyperphosphatemia", ["Tumor lysis syndrome", "Hypoparathyroidism", "Vitamin D toxicity"], "Very high phosphate with no symptoms and normal kidneys is suspicious, and high triglycerides can interfere with the lab assay, giving a falsely high result. That is pseudohyperphosphatemia. Tumor lysis would come with a clear trigger."),
          Q("Which pair has opposite effects on phosphate?", "Hypoparathyroidism raises it; hyperparathyroidism lowers it", ["Both raise it", "Both lower it", "Neither changes it"], "PTH makes the kidney excrete phosphate, so too little PTH raises phosphate and too much PTH lowers it. That is why hypoparathyroidism and hyperparathyroidism have opposite effects. They do not both raise it."),
          Q("Rhabdomyolysis raises which pair of electrolytes?", "Phosphate and potassium", ["Sodium and chloride", "Magnesium and calcium", "Chloride and bicarbonate"], "When muscle cells break down, they release their intracellular contents, which are rich in phosphate and potassium. So both rise in rhabdomyolysis. Sodium and chloride are mainly extracellular.")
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
              Q("Second try: the most abundant extracellular cation is which?", "Sodium", ["Potassium", "Magnesium", "Calcium"], "Sodium is the main positive ion outside cells, held there by the Na-K pump. Potassium and magnesium are the main cations inside cells. Calcium is present in much smaller amounts.")
            ]
          }),
          S(161, "Pop quiz again: ICF share", {
            html: "<ul><li>Which best describes the amount of fluid distribution in the intracellular space?</li><li>1/3 of total body fluid</li><li><b>2/3 of total body fluid</b> ← answer</li><li>20% of total body fluid</li><li>50% of total body fluid</li><li>80% of total body fluid</li></ul>" + QUIZ,
            why: "<p>ICF 2/3, ECF 1/3.</p>",
            q: [
              Q("Second try: the extracellular fluid is what share of body water?", "1/3", ["2/3", "80%", "50%"], "Total body water splits into about two thirds intracellular and one third extracellular. So the ECF is the smaller third. The 80 percent figure is the interstitial share of the ECF.")
            ]
          }),
          S(162, "Pop quiz again: mild hypophosphatemia", {
            html: "<ul><li>Which of the following is the most appropriate treatment for mild hypophosphatemia?</li><li>Calcitonin</li><li>Calcitriol</li><li>Magnesium supplementation</li><li>Phosphate binders</li><li><b>Vitamin D</b> ← answer</li></ul>" + QUIZ,
            why: "<p>Mild = treat the cause (vitamin D); moderate = oral; severe = IV.</p>",
            q: [
              Q("Second try: mild hypophosphatemia is managed how?", "Treat the cause, such as vitamin D deficiency", ["IV sodium phosphate", "Oral phosphate 1000 mmol", "Phosphate binders"], "Mild hypophosphatemia is treated by fixing the cause, such as vitamin D deficiency, and most patients do not need phosphate itself. IV phosphate is for severe cases and oral repletion for moderate. Binders would make it worse.")
            ]
          }),
          S(163, "Pop quiz again: hypochloremia", {
            html: "<ul><li>Of the following, which would most likely contribute to hypochloremia?</li><li>Spironolactone</li><li>Vitamin D deficiency</li><li>Risperdal</li><li>Hypomagnesemia</li><li><b>Bartter's syndrome</b> ← answer</li></ul>" + QUIZ,
            why: "<p>Bartter's and CF are the genetic causes of low chloride.</p>",
            q: [
              Q("Second try: which syndrome lowers both chloride and potassium?", "Bartter's syndrome", ["Liddle syndrome", "Cushing syndrome", "Fanconi syndrome"], "Bartter's syndrome is a loop of Henle defect that wastes sodium, chloride and potassium in the urine, so it appears on both the hypokalemia and hypochloremia lists. Liddle and Cushing syndromes cause low potassium with high blood pressure. Fanconi wastes phosphate and glucose.")
            ]
          }),
          S(164, "Pop quiz again: hypermagnesemia ECG", {
            html: "<ul><li>What ECG findings are most consistent with hypermagnesemia?</li><li>U wave formation</li><li>Torsades de pointes</li><li><b>Prolonged P-R interval</b> ← answer</li><li>Shortened QRS</li><li>Peak T waves</li></ul>" + QUIZ,
            why: "<p>High Mg slows conduction: long PR, wide QRS, long QT.</p>",
            q: [
              Q("Second try: match the ECG finding to the electrolyte; peaked T waves go with what?", "Hyperkalemia", ["Hypermagnesemia", "Hypokalemia", "Hypomagnesemia"], "Rising potassium speeds repolarization, so the first ECG sign of hyperkalemia is tall, peaked T waves. Hypermagnesemia prolongs the PR, and hypokalemia gives U waves. Hypomagnesemia causes a long QT and torsades.")
            ]
          }),
          S(165, "Pop quiz again: the orphan", {
            html: "<ul><li>Which of the following electrolytes is considered the \"orphan\"?</li><li>Calcium</li><li>Potassium</li><li>Chloride</li><li><b>Magnesium</b> ← answer</li><li>Phosphate</li></ul>" + QUIZ,
            why: "<p>No hormone looks after magnesium.</p>",
            q: [
              Q("Second try: the orphan electrolyte is controlled mainly by which organs?", "Kidneys and bone", ["Parathyroid and kidney", "Adrenal and kidney", "Liver and gut"], "Magnesium has no hormone that directly controls it, so the kidneys, which adjust excretion, and bone, which stores most of it, regulate it. PTH and the parathyroid regulate calcium. Adrenal hormones regulate sodium and potassium.")
            ]
          }),
          S(166, "End of the lecture", {
            pic: "<ul><li>Closing slide: end of the lecture.</li></ul>",
            why: "<p>Done. Next: the Final test covers every block.</p>"
          })
        ],
        review: [
          Q("Which pairing of electrolyte and \"most common cause\" is correct?", "Hypermagnesemia: renal insufficiency", ["Hypokalemia in the US: diarrhea", "Hyperkalemia overall: renal failure", "Hypochloremia: Bartter's syndrome"], "Failing kidneys cannot excrete magnesium, so renal insufficiency is the most common cause of hypermagnesemia. In the US, drugs, not diarrhea, cause most hypokalemia. Overall, pseudohyperkalemia leads hyperkalemia, and volume loss leads hypochloremia."),
          Q("Which electrolyte disorder is treated with sevelamer (Renvela)?", "Hyperphosphatemia", ["Hyperkalemia", "Hypermagnesemia", "Hyperchloremia"], "Sevelamer (Renvela) is a phosphate binder that traps dietary phosphate in the gut, so it treats hyperphosphatemia, usually in CKD. It does not bind potassium, magnesium or chloride."),
          Q("Which two deficits make hypokalemia refractory and hypocalcemia refractory?", "Hypomagnesemia for both", ["Hypophosphatemia for both", "Hypochloremia for both", "Hyperkalemia for both"], "Low magnesium makes the kidney waste potassium and blocks PTH release and action. So both hypokalemia and hypocalcemia stay refractory until magnesium is corrected. Phosphate and chloride do not block both.")
        ]
      }
    ]
  });
})();
