/* Acid-Base Disorders (Lark), slide by slide. Built from the handout text only (no slide pictures were sent).
   Slide text: data/slide-text-acid-base.js (generated from source-material/text/acid-base.md).
   Question ids "acid-base|s<slide>|<i>", "acid-base|<lo>|r|<i>": only append. */
(function () {
  "use strict";
  var S = SlideStudy.S, Q = SlideStudy.Q;
  var PIC = "<p class=\"ss-note\">This page is a picture in the handout, and the text you sent doesn't include it. The summary here is standard teaching for this spot in the lecture.</p>";

  SlideStudy.lecture({
    id: "acid-base",
    title: "Acid-Base",
    short: "Acid-Base",
    by: "Lark",
    img: "",
    los: [
      {
        id: "lo1", label: "LO 1", title: "How the body keeps pH neutral",
        objective: "Discuss the normal physiologic maintenance of a neutral body pH.",
        slides: [
          S(1, "Title: Acid base", {
            why: "<p>Normal pH control (buffers, lungs, kidneys), symptoms of acidemia and alkalemia, the blood gas, then each of the four disorders with causes, gaps, compensation formulas and toxins, and a step-by-step summary.</p>"
          }),
          S(2, "Homeostasis: pH 7.4", {
            why: "<p>The body wants a pH of <b>7.4</b>. <b>Bases</b> like bicarbonate (HCO3) <b>raise</b> pH; <b>acids</b> like hydrogen ion <b>lower</b> it. The body balances them with bicarbonate and acids such as lactic, uric and carbon dioxide.</p>",
            q: [
              Q("What pH does the body aim for?", "7.4", ["7.0", "7.2", "7.6"], "The slide sets 7.4 as the target."),
              Q("What does adding a base like bicarbonate do to pH?", "Raises it", ["Lowers it", "No change", "Makes it exactly 7.0"], "Bases mop up hydrogen ions.")
            ]
          }),
          S(3, "Henderson-Hasselbalch", {
            why: "<p>pH is calculated by the <b>Henderson-Hasselbalch</b> equation and depends on <b>CO2</b> and <b>HCO3</b>. Normal pH <b>7.35-7.45</b>.</p>",
            q: [
              Q("Which two values determine pH in the Henderson-Hasselbalch equation?", "CO2 and HCO3", ["Na and Cl", "K and Mg", "Glucose and BUN"], "pH depends on the ratio of bicarbonate to CO2."),
              Q("What is the normal pH range?", "7.35-7.45", ["7.20-7.30", "7.45-7.55", "7.00-7.20"], "Normal is 7.35 to 7.45.")
            ]
          }),
          S(4, "Acid production and the HCO3 reserve", {
            why: "<p>Metabolism makes a lot of acid, so the body keeps a <b>reserve of HCO3</b>, which keeps blood slightly basic. The <b>kidneys</b> make and reabsorb HCO3; the <b>lungs</b> breathe out CO2.</p>",
            q: [
              Q("Why does the body keep a reserve of bicarbonate?", "Metabolism constantly makes acid", ["Bicarbonate is a waste product", "To make urine basic", "To store oxygen"], "The reserve neutralizes daily acid production."),
              Q("Which organ makes and reabsorbs bicarbonate?", "Kidney", ["Lung", "Liver", "Spleen"], "Kidneys handle HCO3 while lungs handle CO2.")
            ]
          }),
          S(5, "The carbonic acid equation", {
            html: PIC + "<p>CO2 + H2O ⇌ H2CO3 (carbonic acid) ⇌ H<sup>+</sup> + HCO3<sup>-</sup>. Carbonic anhydrase speeds the first step. More CO2 pushes the reaction right and makes more H<sup>+</sup> (lower pH).</p>",
            why: "<p>This reversible reaction links the lungs (CO2) and the kidneys (HCO3); slide 6 calls it one of the most essential parts of acid-base balance.</p>"
          }),
          S(6, "A reversible process", {
            why: "<p>The CO2 ⇌ carbonic acid ⇌ H<sup>+</sup> + HCO3 reaction runs both ways, so the body can shift it either way to protect pH (standard teaching for the equation itself).</p>",
            q: [
              Q("Which enzyme speeds the joining of CO2 and water into carbonic acid?", "Carbonic anhydrase", ["Alcohol dehydrogenase", "Pyruvate dehydrogenase", "ATP synthase"], "Carbonic anhydrase catalyzes this step.")
            ]
          }),
          S(7, "Three systems keep pH normal", {
            why: "<p>1 <b>Buffer</b> system, 2 <b>respiratory</b> (lungs), 3 <b>renal</b> (kidneys).</p>",
            q: [
              Q("Which three systems maintain pH?", "Buffers, lungs and kidneys", ["Liver, spleen and pancreas", "Heart, brain and gut", "Skin, bone and muscle"], "These are the three systems on the slide.")
            ]
          }),
          S(8, "Buffer system", {
            why: "<p>The <b>first line of defense</b>. Intracellular and extracellular buffers include <b>proteins (hemoglobin), phosphate and bicarbonate</b>.</p>",
            q: [
              Q("Which pH system is the first line of defense?", "Buffer system", ["Kidneys", "Lungs", "Liver"], "Buffers act in seconds."),
              Q("Which of these is a body buffer?", "Hemoglobin", ["Sodium", "Glucose", "Urea"], "Proteins like hemoglobin buffer H+.")
            ]
          }),
          S(9, "Respiratory system: CO2 transport steps", {
            why: "<p>CO2 enters the RBC → with water forms <b>carbonic acid</b> (carbonic anhydrase) → splits into HCO3 + H → HCO3 leaves the RBC in exchange for chloride (<b>chloride shift</b>). Most CO2 rides as plasma HCO3. In the lungs it all reverses and CO2 is exhaled.</p>",
            q: [
              Q("How does bicarbonate leave the red blood cell?", "In exchange for chloride (chloride shift)", ["In exchange for sodium", "By the ATP proton pump", "Bound to albumin"], "The chloride shift swaps HCO3 for Cl."),
              Q("What happens to plasma bicarbonate when it reaches the lungs?", "It re-forms CO2 and water, and CO2 is exhaled", ["It is urinated out", "It binds oxygen", "It stays in plasma"], "The process reverses in the lungs.")
            ]
          }),
          S(10, "Plasma and the RBC", {
            why: "<p><b>Plasma</b> is the reservoir for bicarbonate; the <b>RBC</b> is where CO2 is converted and exchanged.</p>",
            q: [
              Q("Where is CO2 converted to bicarbonate?", "Inside the red blood cell", ["In plasma", "In the alveoli", "In the liver"], "The RBC holds carbonic anhydrase."),
              Q("What serves as the reservoir for bicarbonate?", "Plasma", ["Red blood cells", "Bone", "Urine"], "HCO3 is carried dissolved in plasma.")
            ]
          }),
          S(11, "Dissolved CO2 is only 5%", {
            why: "<p>The pCO2 on a blood gas is <b>dissolved CO2</b>, only <b>5%</b> of the CO2 made by metabolism. Most (<b>75%</b>) travels as HCO3.</p>",
            q: [
              Q("What share of metabolic CO2 is carried as bicarbonate?", "75%", ["5%", "20%", "50%"], "Bicarbonate is the main carrier of CO2."),
              Q("The pCO2 on a blood gas measures what?", "Dissolved CO2, about 5% of the total", ["All CO2 in the body", "Bicarbonate", "Carbaminohemoglobin"], "The gas reports only the dissolved fraction.")
            ]
          }),
          S(12, "Carbaminohemoglobin and the Haldane effect", {
            why: "<p><b>20%</b> of CO2 rides on hemoglobin (carbaminohemoglobin). It binds more in <b>deoxygenated</b> blood; in the lungs higher oxygen releases it (<b>Haldane effect</b>).</p>",
            q: [
              Q("What share of CO2 travels as carbaminohemoglobin?", "20%", ["5%", "75%", "50%"], "The slide gives 20%."),
              Q("Why does hemoglobin release CO2 in the lungs?", "High oxygen tension (Haldane effect)", ["Low pH", "High temperature", "Low chloride"], "Oxygenated hemoglobin holds less CO2.")
            ]
          }),
          S(13, "Goal of the lungs: breathe out CO2", {
            why: "<p>If we don't exhale, CO2 builds up and <b>lowers pH</b>, causing <b>acidosis</b>.</p>",
            q: [
              Q("What happens to pH when CO2 accumulates?", "It falls (acidosis)", ["It rises (alkalosis)", "No change", "It rises then falls"], "CO2 becomes carbonic acid.")
            ]
          }),
          S(14, "Respiratory system picture", {
            html: PIC + "<p>Lungs control pH in minutes: breathing faster blows off CO2 and raises pH; breathing slower keeps CO2 and lowers pH.</p>"
          }),
          S(15, "Renal system", {
            why: "<p>Proximal tubule <b>reabsorbs HCO3</b>; kidneys can <b>make new HCO3</b>; they excrete H<sup>+</sup> by the ATP proton pump and <b>ammoniagenesis</b> (NH3 + H → NH4, urinated out). That's why normal urine pH is about <b>5.5</b>.</p>",
            q: [
              Q("Where in the nephron is most bicarbonate reabsorbed?", "Proximal tubule", ["Loop of Henle", "Collecting duct", "Glomerulus"], "The slide names the proximal tubule."),
              Q("What is ammoniagenesis?", "Ammonia binds H to form ammonium, which is urinated out", ["Liver making urea", "Lungs exhaling ammonia", "Bowel bacteria making gas"], "NH4 carries acid out in urine."),
              Q("What is normal urine pH?", "About 5.5", ["About 7.4", "About 8.0", "About 3.0"], "Kidneys excrete acid so urine is acidic.")
            ]
          }),
          S(16, "What is an acid?", {
            why: "<p>An acid raises H<sup>+</sup> concentration and lowers pH (below 7.4 in blood); <b>pH under 7.2 is deadly</b>. Body acids: carbonic (CO2), <b>lactic</b> (anaerobic glucose use), <b>ketoacids</b> (fat breakdown), sulfuric, phosphoric and uric (protein breakdown).</p>",
            q: [
              Q("Below what pH does the slide call acidemia deadly?", "7.2", ["7.35", "7.0", "6.8"], "The slide warns that pH under 7.2 is deadly."),
              Q("Which acid comes from fat breakdown?", "Ketoacids", ["Lactic acid", "Uric acid", "Carbonic acid"], "Ketosis comes from fat metabolism."),
              Q("Which acids come from protein breakdown?", "Sulfuric, phosphoric and uric acid", ["Lactic and ketoacids", "Carbonic acid only", "Formic and oxalic acid"], "The slide lists these from protein.")
            ]
          }),
          S(17, "Why CO2 makes pH acidic", {
            why: "<p>CO2 itself isn't an acid. In blood it becomes <b>carbonic acid</b>, which releases <b>hydrogen ions</b>, and those lower pH.</p>",
            q: [
              Q("CO2 lowers pH because it is converted into what?", "Carbonic acid that releases H+", ["Lactic acid", "Bicarbonate", "Ammonia"], "Carbonic acid dissociates into hydrogen ions.")
            ]
          }),
          S(18, "What is a base?", {
            why: "<p>Bases raise OH<sup>-</sup>, accept protons and neutralize acid. Examples: <b>bicarbonate</b>, phosphate, amino acids. <b>HCO3 is the primary base</b>; too much causes alkalosis.</p>",
            q: [
              Q("What is the primary base in the body?", "Bicarbonate", ["Phosphate", "Ammonia", "Albumin"], "The slide says HCO3 is the primary base."),
              Q("How do bases neutralize acid?", "By accepting hydrogen ions", ["By releasing hydrogen ions", "By binding oxygen", "By raising CO2"], "Accepting protons removes free H+.")
            ]
          }),
          S(19, "Why bicarbonate raises pH", {
            why: "<p>HCO3 accepts free H<sup>+</sup> to form carbonic acid. Kidneys reabsorb HCO3 and excrete H<sup>+</sup>. Normal ratio of bicarbonate to carbonic acid is <b>20:1</b>.</p>",
            q: [
              Q("What is the normal ratio of bicarbonate to carbonic acid?", "20:1", ["1:1", "10:1", "1:20"], "A large bicarbonate pool protects pH.")
            ]
          })
        ],
        review: [
          Q("A runner's muscles make lactic acid. What first blunts the pH change within seconds?", "Blood buffers like bicarbonate and hemoglobin", ["Kidney ammoniagenesis", "Increased urine output", "Liver gluconeogenesis"], "Buffers act fastest, before lungs and kidneys."),
          Q("A patient stops breathing for a minute. Which value rises first and what happens to pH?", "pCO2 rises and pH falls", ["HCO3 rises and pH rises", "pCO2 falls and pH rises", "Nothing changes for days"], "Retained CO2 forms carbonic acid."),
          Q("Why can't the blood gas pCO2 tell you total body CO2?", "It reports only the dissolved 5%", ["It reports only hemoglobin-bound CO2", "It reports bicarbonate", "It is calculated from sodium"], "Most CO2 travels as HCO3 and carbamino.")
        ]
      },
      {
        id: "lo2", label: "LO 2, 7", title: "Symptoms, the blood gas and the four disorders",
        objective: "List the symptoms and signs of acidemia and alkalemia and recognize the clinical consequences of each. If given a set of blood gas results and a clinical problem, be able to work through the acid-base disturbance.",
        slides: [
          S(20, "Symptoms of acidosis and alkalosis", {
            html: "<table class=\"ss-table\"><tr><td><b>Acidosis (pH &lt;7.4)</b></td><td><b>Alkalosis (pH &gt;7.4)</b></td></tr>" +
              "<tr><td>Confusion, coma</td><td>Cerebral vasoconstriction (decreased intracranial pressure), confusion, HA → seizures, tetany/muscle spasms</td></tr>" +
              "<tr><td>Myocardial suppression → decreased cardiac output → hypotension, arrhythmias</td><td>Increased myocardial contractility with eventual failure when pH &gt;7.7, refractory ventricular arrhythmias</td></tr>" +
              "<tr><td>Pulmonary vasoconstriction, hyperventilation</td><td>Pulmonary vasodilation, hypoventilation</td></tr>" +
              "<tr><td>Systemic vasodilation (impaired smooth muscle contraction) → hypotension</td><td></td></tr>" +
              "<tr><td>Hyperkalemia (acid shifts K out of cells)</td><td>Hypokalemia, hypomagnesemia, hypocalcemia, hypophosphatemia</td></tr>" +
              "<tr><td>Insulin resistance; inhibits ATP synthase</td><td></td></tr></table>",
            why: "<p>Acidosis weakens the heart and dilates vessels (hypotension) and pushes <b>K out of cells</b>. Alkalosis constricts brain vessels, causes <b>tetany and seizures</b>, and drops K, Mg, Ca and phos.</p>",
            q: [
              Q("Which potassium change goes with acidosis?", "Hyperkalemia", ["Hypokalemia", "No change", "Hypokalemia then hypercalcemia"], "Acid shifts K out of cells."),
              Q("Tetany and muscle spasms suggest which state?", "Alkalosis", ["Acidosis", "Normal pH", "Hyperkalemia"], "Alkalosis lowers ionized calcium and excites nerves."),
              Q("What does acidosis do to the heart?", "Suppresses contractility", ["Raises contractility", "Has no effect", "Causes only bradycardia"], "Low pH depresses the myocardium."),
              Q("Above what pH does the slide say contractility finally fails in alkalosis?", "7.7", ["7.45", "7.5", "8.0"], "The slide gives pH over 7.7.")
            ]
          }),
          S(21, "Three numbers: pH, HCO3, CO2", {
            why: "<p>Lungs = CO2 = acid (normal <b>40</b>, 35-45). Kidneys = HCO3 = base (normal <b>24</b>, 22-26). You need <b>pH, HCO3 and CO2</b> to diagnose.</p>",
            q: [
              Q("What is the normal pCO2?", "40 mmHg", ["24 mmHg", "60 mmHg", "100 mmHg"], "Normal range 35 to 45."),
              Q("What is the normal bicarbonate?", "24 mEq/L", ["40 mEq/L", "14 mEq/L", "104 mEq/L"], "Normal range 22 to 26.")
            ]
          }),
          S(22, "Workup: two blood tests", {
            why: "<p>1 <b>VBG or ABG</b> (pH, pCO2). 2 <b>BMP, RFP or CMP</b> (HCO3, and to calculate the anion gap).</p>",
            q: [
              Q("Which two tests are needed to diagnose an acid-base disturbance?", "A blood gas and a metabolic panel", ["A CBC and a UA", "A lipid panel and a TSH", "A chest x-ray and an EKG"], "The gas gives pH and pCO2, the panel gives HCO3."),
              Q("Which test is needed to calculate the anion gap?", "Basic metabolic panel", ["Blood gas", "CBC", "Urinalysis"], "The gap uses Na, Cl and HCO3 from the panel.")
            ]
          }),
          S(23, "VBG and BMP side by side", {
            html: PIC + "<p>The picture shows a venous blood gas result next to a basic metabolic panel; slide 25 labels the parts.</p>"
          }),
          S(24, "The BMP 'CO2' is bicarbonate", {
            why: "<p>The <b>\"CO2\" on a BMP is total CO2</b>, mostly HCO3, so read it as the <b>bicarbonate</b>. Dissolved CO2 is measured only on a blood gas.</p>",
            q: [
              Q("The \"CO2\" on a basic metabolic panel stands for what?", "Bicarbonate", ["Dissolved CO2", "pCO2 from the gas", "Carbon monoxide"], "Total CO2 at normal pH is mostly HCO3."),
              Q("Where do you find dissolved CO2?", "Blood gas", ["BMP", "CBC", "Urinalysis"], "Only the gas measures pCO2.")
            ]
          }),
          S(25, "Labeling the VBG and BMP", {
            why: "<p>pCO2 on the gas = dissolved CO2 (normal 40). \"CO2\" on the BMP = HCO3 (normal 24). The gas <b>calculates</b> HCO3 by Henderson-Hasselbalch, so the <b>BMP HCO3 is more accurate</b>.</p>",
            q: [
              Q("Which bicarbonate is more accurate, the blood gas or the BMP?", "BMP", ["Blood gas", "They are always identical", "Neither"], "The gas calculates HCO3 rather than measuring it."),
              Q("How does a blood gas machine get bicarbonate?", "Calculated with Henderson-Hasselbalch", ["Measured directly", "From the BMP", "From the urine"], "It is derived from pH and pCO2.")
            ]
          }),
          S(26, "VBG versus ABG", {
            html: "<table class=\"ss-table\"><tr><td></td><td><b>VBG</b></td><td><b>ABG</b></td></tr><tr><td>pH</td><td>7.35</td><td>7.4</td></tr><tr><td>PaO2</td><td>X (unreliable, look at pulse ox)</td><td>55</td></tr><tr><td>PCO2</td><td>45</td><td>40</td></tr><tr><td>HCO3</td><td>24</td><td>24</td></tr></table>" +
              "<ul><li>Note differences in values on VBG vs ABG. Remember ABG is more reliable.</li><li>If you do get VBG, just remember that pH will be falsely a little lower d/t the falsely higher pCO2.</li></ul>",
            why: "<p>Venous pCO2 runs a little <b>higher</b>, so venous pH runs a little <b>lower</b>. The VBG PaO2 is useless; use the pulse ox. The ABG is more reliable.</p>",
            q: [
              Q("Compared with an ABG, the VBG pH is usually what?", "Slightly lower", ["Slightly higher", "Much higher", "Identical"], "Venous pCO2 is a little higher."),
              Q("On a VBG, how do you judge oxygenation?", "Pulse oximetry", ["The VBG PaO2", "The BMP", "The HCO3"], "Venous PaO2 is unreliable.")
            ]
          }),
          S(27, "Normal and panic values", {
            why: "<p>pH 7.4 (7.35-7.45), panic <b>&lt;7.2 or &gt;7.6</b>. pCO2 40 (35-45), panic <b>&lt;20 or &gt;70</b>. HCO3 24 (22-26), panic <b>&lt;10 or &gt;40</b>.</p>",
            q: [
              Q("What pH values are panic values?", "Below 7.2 or above 7.6", ["Below 7.35 or above 7.45", "Below 7.0 or above 8.0", "Below 7.3 or above 7.5"], "These are the critical limits on the slide."),
              Q("What pCO2 values are panic values?", "Below 20 or above 70", ["Below 35 or above 45", "Below 30 or above 50", "Below 10 or above 100"], "The slide lists 20 and 70."),
              Q("What bicarbonate values are panic values?", "Below 10 or above 40", ["Below 22 or above 26", "Below 15 or above 30", "Below 5 or above 50"], "The slide lists 10 and 40.")
            ]
          }),
          S(28, "Four acid-base disorders", {
            why: "<p>Metabolic acidosis, metabolic alkalosis, respiratory acidosis, respiratory alkalosis.</p>",
            q: [
              Q("How many primary acid-base disorders are there?", "Four", ["Two", "Three", "Six"], "Acidosis and alkalosis, each metabolic or respiratory.")
            ]
          }),
          S(29, "Metabolic versus respiratory", {
            why: "<p><b>Metabolic acidosis</b>: low pH, low HCO3, compensate by hyperventilating. <b>Metabolic alkalosis</b>: high pH, high HCO3, compensate by hypoventilating. <b>Respiratory acidosis</b>: low pH, high CO2, kidneys retain HCO3. <b>Respiratory alkalosis</b>: high pH, low CO2, kidneys excrete HCO3.</p>",
            q: [
              Q("How do the lungs compensate for metabolic acidosis?", "Hyperventilation", ["Hypoventilation", "Holding breath", "No compensation"], "Blowing off CO2 raises pH."),
              Q("How do the kidneys compensate for respiratory acidosis?", "Retain bicarbonate", ["Excrete bicarbonate", "Excrete potassium", "Make more CO2"], "More HCO3 raises pH."),
              Q("Low pH with high CO2 is which disorder?", "Respiratory acidosis", ["Metabolic acidosis", "Respiratory alkalosis", "Metabolic alkalosis"], "CO2 is the acid driving the pH down.")
            ]
          }),
          S(30, "Compensation uses the other system", {
            why: "<p>A <b>metabolic</b> (HCO3) disorder gets <b>respiratory</b> (CO2) compensation; a <b>respiratory</b> disorder gets <b>metabolic</b> compensation.</p>",
            q: [
              Q("A respiratory disorder is compensated by a change in which value?", "HCO3", ["pCO2", "Sodium", "Chloride"], "Kidneys adjust bicarbonate.")
            ]
          }),
          S(31, "Minute ventilation", {
            why: "<p>Minute ventilation = <b>tidal volume × respiratory rate</b>. More ventilation blows off more CO2.</p>",
            q: [
              Q("Minute ventilation equals what?", "Tidal volume times respiratory rate", ["Heart rate times stroke volume", "Respiratory rate times FiO2", "Tidal volume divided by rate"], "Both depth and rate set CO2 removal.")
            ]
          }),
          S(32, "Ventilation picture", {
            html: PIC + "<p>Raising tidal volume or rate lowers pCO2; lowering either raises pCO2.</p>"
          }),
          S(33, "Compensation", {
            why: "<p>The body changes the <b>other</b> component to bring pH back toward normal. It <b>never overcorrects</b>.</p>",
            q: [
              Q("Does compensation ever overcorrect the pH?", "No, never", ["Yes, always", "Only in chronic disease", "Only in metabolic disorders"], "Compensation brings pH toward normal but not past it.")
            ]
          }),
          S(34, "Your job with a gas", {
            why: "<p>Find the <b>primary</b> disorder, check <b>compensation</b>, look for a <b>second disorder</b>, then <b>treat the cause</b>.</p>",
            q: [
              Q("After naming the primary disorder, what is the next step in reading a gas?", "Check whether compensation is appropriate", ["Give bicarbonate", "Repeat the gas", "Order a chest x-ray"], "Compensation reveals a second disorder.")
            ]
          })
        ],
        review: [
          Q("pH 7.30, pCO2 30, HCO3 15. What is the primary disorder?", "Metabolic acidosis", ["Respiratory acidosis", "Respiratory alkalosis", "Metabolic alkalosis"], "Low pH with low HCO3 is metabolic."),
          Q("pH 7.50, pCO2 28, HCO3 22. What is the primary disorder?", "Respiratory alkalosis", ["Metabolic alkalosis", "Metabolic acidosis", "Respiratory acidosis"], "High pH with low CO2 is respiratory."),
          Q("A BMP shows \"CO2 34\" in a COPD patient. What does the 34 mean?", "Bicarbonate is high", ["Dissolved CO2 is low", "pCO2 is normal", "Carbon monoxide is present"], "BMP CO2 is bicarbonate."),
          Q("A patient's pH is 7.10. Why is this urgent?", "It is below the 7.2 panic value", ["It is mildly abnormal only", "It is normal for a VBG", "It means alkalosis"], "pH under 7.2 is a critical value.")
        ]
      },
      {
        id: "lo3", label: "LO 3, 5", title: "Metabolic acidosis and the anion gap",
        objective: "Describe the common situations predisposing to and pathophysiology of development for respiratory acidosis, respiratory alkalosis, metabolic alkalosis, and metabolic acidosis. Discuss the utility of the anion gap and list the common causes of non-anion gap and high anion gap metabolic acidosis.",
        slides: [
          S(35, "Section: metabolic acidosis", {
            why: "<p>Low pH with low HCO3: causes, symptoms, the anion gap, MUDPILES and GOLDMARK.</p>"
          }),
          S(36, "Gain of acid or loss of HCO3", {
            why: "<p>Primary fall in HCO3 (&lt;24) with pH &lt;7.4, from <b>gain of acid</b> (bicarbonate used up buffering it) or <b>loss of HCO3</b>.</p>",
            q: [
              Q("What are the two ways to develop metabolic acidosis?", "Gain of acid or loss of bicarbonate", ["Gain of CO2 or loss of oxygen", "Loss of acid or gain of bicarbonate", "Gain of sodium or loss of chloride"], "Either adds H+ or removes the base."),
              Q("In acid gain, why does bicarbonate fall?", "It is used up buffering the acid", ["The kidneys excrete it", "The lungs exhale it", "It moves into cells"], "HCO3 is consumed neutralizing H+.")
            ]
          }),
          S(37, "Gain of acid causes", {
            why: "<p><b>More H production</b>: ketoacidosis, lactic acidosis, salicylates, toxins (methanol, ethylene glycol, paraldehyde). <b>Less renal H excretion</b>: uremia, <b>distal (type I) RTA</b>.</p>",
            q: [
              Q("Which RTA type is a gain-of-acid cause from poor H excretion?", "Distal (type I)", ["Proximal (type II)", "Type IV", "Type III"], "Distal RTA fails to excrete hydrogen."),
              Q("Which is a gain-of-acid cause by increased hydrogen production?", "Ketoacidosis", ["Diarrhea", "Proximal RTA", "Acetazolamide"], "Ketones are added acid.")
            ]
          }),
          S(38, "Loss of bicarbonate causes", {
            why: "<p>GI loss from <b>diarrhea</b>, <b>proximal (type II) RTA</b>, renal failure.</p>",
            q: [
              Q("Which GI problem causes bicarbonate loss?", "Diarrhea", ["Vomiting", "Constipation", "GERD"], "Stool is rich in bicarbonate."),
              Q("Which RTA type wastes bicarbonate?", "Proximal (type II)", ["Distal (type I)", "Type IV", "None"], "The proximal tubule fails to reabsorb HCO3.")
            ]
          }),
          S(39, "Symptoms of metabolic acidosis", {
            why: "<p>Headache, N/V, diarrhea, abdominal pain, weakness, flushing, dyspnea, confusion. <b>Tachypnea</b> is often the <b>first sign of critical illness</b>.</p>",
            q: [
              Q("What is often the first sign of critical illness in metabolic acidosis?", "Tachypnea", ["Bradycardia", "Fever", "Rash"], "The lungs start blowing off CO2."),
              Q("Why does the bicarbonate pool fall in metabolic acidosis?", "It is consumed neutralizing acid", ["It is exhaled", "It is stored in bone", "It turns into chloride"], "Acid load exceeds buffer capacity.")
            ]
          }),
          S(40, "Tachypnea as compensation", {
            why: "<p>Breathing out CO2 lowers blood CO2 and raises pH. <b>Kussmaul respirations</b> in DKA are an example.</p>",
            q: [
              Q("Kussmaul breathing in DKA is an example of what?", "Respiratory compensation for metabolic acidosis", ["Respiratory acidosis", "Metabolic alkalosis", "Anxiety"], "Deep fast breaths blow off CO2.")
            ]
          }),
          S(41, "Other effects of acidosis", {
            why: "<p>Poor contractility at pH &lt;7.2, arrhythmias, hypotension. <b>Hyperkalemia</b> by H/K exchange: K rises <b>0.6 mEq/L for every 0.1 drop</b> in pH. Catecholamines bind poorly, so <b>pressors may not work</b>.</p>",
            q: [
              Q("How much does serum K rise for every 0.1 drop in pH?", "0.6 mEq/L", ["0.1 mEq/L", "1.5 mEq/L", "3 mEq/L"], "The slide gives 0.6 per 0.1."),
              Q("Why can norepinephrine fail in severe acidosis?", "Catecholamines bind adrenergic receptors poorly", ["It is excreted faster", "It causes alkalosis", "It is destroyed by bicarbonate"], "Low pH lowers receptor affinity."),
              Q("Why do cells release potassium in acidosis?", "To stay electroneutral while taking in H+", ["To make bicarbonate", "Because the kidneys fail", "To lower CO2"], "Cells swap K out for H in.")
            ]
          }),
          S(42, "The respiratory response", {
            why: "<p>Low pH + low HCO3 = metabolic acidosis; the patient breathes fast to <b>lower CO2</b>, a compensatory respiratory alkalosis.</p>",
            q: [
              Q("In metabolic acidosis, the expected pCO2 change is what?", "Lower than 40", ["Higher than 40", "Exactly 40", "Above 70"], "The lungs blow off CO2.")
            ]
          }),
          S(43, "The anion gap", {
            why: "<p>Next step in metabolic acidosis: <b>AG = Na − (Cl + HCO3)</b>. Normal <b>8-12</b> → NAGMA; <b>&gt;12</b> → AGMA.</p>",
            q: [
              Q("What is the anion gap formula?", "Na − (Cl + HCO3)", ["(Na + K) − Cl", "Cl − (Na + HCO3)", "Na + Cl − HCO3"], "Measured cation minus measured anions."),
              Q("What anion gap range is normal?", "8-12", ["2-6", "14-20", "20-30"], "Above 12 is an elevated gap.")
            ]
          }),
          S(44, "Cations and anions", {
            why: "<p>Cations: Na, K, Ca, Mg, proteins. Anions: HCO3, Cl, phosphates, sulfates, ketones, lactic acid.</p>",
            q: [
              Q("Which of these is an anion?", "Lactate", ["Sodium", "Potassium", "Magnesium"], "Lactate is negatively charged."),
              Q("Which of these is a cation?", "Calcium", ["Chloride", "Sulfate", "Bicarbonate"], "Calcium is positively charged.")
            ]
          }),
          S(45, "What an elevated gap means", {
            why: "<p>An elevated AG means more <b>unmeasured anions</b>. Chloride also differs: <b>NAGMA has high chloride</b>.</p>",
            q: [
              Q("Which electrolyte is high in a non-gap metabolic acidosis?", "Chloride", ["Sodium", "Potassium", "Phosphate"], "Chloride replaces the lost bicarbonate."),
              Q("An elevated anion gap means more of what?", "Unmeasured anions", ["Measured cations", "Chloride", "Bicarbonate"], "Extra acids fill the gap.")
            ]
          }),
          S(46, "Unmeasured anions", {
            why: "<p>β-hydroxybutyrate (ketoacidosis: diabetic, starvation, alcohol), <b>lactic acid</b>, <b>glycol</b> (toxic alcohols), <b>formic acid</b> (methanol), <b>phosphates and sulfates</b> (renal failure), <b>hippuric acid</b> (toluene, paint thinner).</p>",
            q: [
              Q("Which unmeasured anion comes from methanol?", "Formic acid", ["Hippuric acid", "Lactic acid", "Oxalic acid"], "Methanol is metabolized to formic acid."),
              Q("Toluene from paint thinner adds which anion?", "Hippuric acid", ["Formic acid", "β-hydroxybutyrate", "Sulfate"], "Toluene is metabolized to hippuric acid."),
              Q("Which ketone is the main anion in ketoacidosis?", "β-hydroxybutyrate", ["Acetone", "Lactate", "Formate"], "The slide names β-hydroxybutyrate.")
            ]
          }),
          S(47, "Finding the unmeasured anion", {
            why: "<p>These anions aren't on the BMP, so order more tests: <b>lactic acid, serum ketones, ethanol level</b>. Not every anion has its own test.</p>",
            q: [
              Q("An AGMA is found. Which tests look for the unmeasured anion?", "Lactate, ketones and ethanol level", ["CBC and ESR", "TSH and free T4", "Lipase and amylase"], "These identify common gap anions.")
            ]
          }),
          S(48, "Albumin correction", {
            why: "<p>Low albumin falsely <b>lowers</b> the AG. <b>Adjusted AG = AG + 2.5 × (4 − albumin)</b>. Multiple myeloma can also lower the AG.</p>",
            q: [
              Q("How much do you add to the anion gap per 1 g/dL of albumin below 4?", "2.5", ["1", "5", "10"], "Albumin is an unmeasured anion."),
              Q("Which disease besides hypoalbuminemia can lower the anion gap?", "Multiple myeloma", ["DKA", "Diarrhea", "COPD"], "Myeloma proteins are cationic."),
              Q("AG 10 with albumin 2.0. What is the corrected gap?", "15", ["10", "12", "20"], "10 + 2.5 × 2 = 15.")
            ]
          }),
          S(49, "Calculate the gap only for metabolic acidosis", {
            why: "<p>Low pH + low HCO3 → calculate AG; &gt;12 is <b>AGMA</b>. The AG is <b>only needed in metabolic acidosis</b>.</p>",
            q: [
              Q("In which disorder do you calculate the anion gap?", "Metabolic acidosis only", ["All four disorders", "Respiratory acidosis only", "Metabolic alkalosis only"], "The gap separates AGMA from NAGMA.")
            ]
          }),
          S(50, "MUDPILES", {
            why: "<p><b>M</b>ethanol, <b>U</b>remia, <b>D</b>KA (and alcohol and starvation ketoacidosis), <b>P</b>ropylene glycol (IV lorazepam, diazepam, phenytoin, etomidate, esmolol), <b>I</b>ron and isoniazid, <b>L</b>actic acidosis (usually lactate &gt;4), <b>E</b>thylene glycol (antifreeze, brake fluid), <b>S</b>alicylates.</p>",
            q: [
              Q("In MUDPILES, what does the P stand for?", "Propylene glycol", ["Paraldehyde", "Phenytoin", "Pancreatitis"], "Propylene glycol is in some IV drugs."),
              Q("In MUDPILES, what does the I stand for?", "Iron and isoniazid", ["Insulin", "Ibuprofen", "Ischemia"], "Both cause a gap acidosis."),
              Q("Which IV drug's formulation contains propylene glycol?", "Lorazepam", ["Ceftriaxone", "Heparin", "Furosemide"], "The slide lists lorazepam among others.")
            ]
          }),
          S(51, "GOLDMARK", {
            why: "<p><b>G</b>lycols, <b>O</b>xoproline (chronic acetaminophen), <b>L</b>-lactate, <b>D</b>-lactate (gut bacteria), <b>M</b>ethanol, <b>A</b>spirin, <b>R</b>enal failure, <b>K</b>etoacidosis.</p>",
            q: [
              Q("In GOLDMARK, which drug causes oxoproline buildup?", "Chronic acetaminophen", ["Aspirin", "Metformin", "Isoniazid"], "Oxoproline accumulates with chronic APAP."),
              Q("In GOLDMARK, what is the source of D-lactate?", "Gut bacteria", ["Muscle", "Liver", "Red cells"], "Colonic bacteria ferment carbohydrates.")
            ]
          })
        ],
        review: [
          Q("Na 140, Cl 100, HCO3 10. What is the anion gap and what does it mean?", "30, an anion gap metabolic acidosis", ["10, normal gap", "20, normal gap", "50, metabolic alkalosis"], "140 − 110 = 30, well above 12."),
          Q("Na 138, Cl 114, HCO3 14. What kind of acidosis is this?", "Non-anion gap (hyperchloremic)", ["Anion gap", "Respiratory", "Mixed alkalosis"], "138 − 128 = 10, a normal gap."),
          Q("A malnourished patient has AG 11 and albumin 2.0. Why worry?", "The corrected gap is 16, so a gap acidosis is hidden", ["The gap is normal", "Low albumin raises the gap", "Albumin doesn't affect the gap"], "Each gram below 4 hides 2.5 of the gap."),
          Q("A teen in DKA breathes deeply and fast. What is the breathing doing?", "Lowering pCO2 to raise pH", ["Raising pCO2", "Raising bicarbonate", "Causing the acidosis"], "Kussmaul respirations are compensation.")
        ]
      },
      {
        id: "lo4", label: "LO 5-6", title: "Lactic acidosis, toxins and the gaps",
        objective: "Review the common situations in which the following might cause metabolic acidosis: carbon monoxide, cyanide, ethylene glycol, salicylates, and methanol, with regards to signs, symptoms, and emergent treatment indicated. List other medications that can potentially cause metabolic acidosis. Discuss the utility of the delta gap and the osmolar gap.",
        slides: [
          S(52, "Lactic acidosis", {
            why: "<p>Lactate is the end product of pyruvate metabolism, made in RBCs and muscle, and rises with <b>low oxygen delivery or use</b>. The <b>liver clears 70%</b> (kidney the rest), so <b>liver failure</b> raises lactate.</p>",
            q: [
              Q("Which organ clears most lactate?", "Liver", ["Kidney", "Lung", "Spleen"], "The liver removes about 70%."),
              Q("Lactic acid is the end product of what?", "Pyruvate metabolism", ["Fat breakdown", "Protein breakdown", "Alcohol metabolism"], "Pyruvate becomes lactate without oxygen.")
            ]
          }),
          S(53, "Lactate levels", {
            why: "<p>High is <b>&gt;2.0</b>; very concerning is <b>&gt;4.0</b>. A lactate that <b>won't clear with fluids</b> may mean something is dying, like <b>ischemic bowel</b>.</p>",
            q: [
              Q("Above what level is lactate considered high?", "2.0", ["0.5", "1.0", "8.0"], "The slide gives 2.0."),
              Q("A septic patient's lactate stays at 6 after 3 L of fluid. What should you worry about?", "Ischemia, like dead bowel", ["Lab error", "Normal response", "Dehydration only"], "Lactate that won't clear suggests dying tissue.")
            ]
          }),
          S(54, "Type A and type B lactic acidosis", {
            html: "<table class=\"ss-table\"><tr><td><b>Type A = hypoperfusion/tissue hypoxia (\"ischemia\")</b></td><td><b>Type B = nonhypoxic, delayed clearance/impaired cellular metabolism</b></td></tr>" +
              "<tr><td>1. Global hypoperfusion: shock, generalized seizure, severe anemia, hypoxemia, cardiac arrest<br>2. Regional hypoperfusion: acute ischemic limb, mesenteric ischemia or ischemic bowel</td>" +
              "<td>1. Liver failure (liver clears lactic acid)<br>2. Thiamine deficiency (gastric bypass, poor nutrition, alcoholic, TPN)<br>3. Lymphoma/leukemia (high rate of glycolysis)<br>4. B-2 agonists (albuterol, epinephrine)<br>5. Metformin, APAP<br>6. NRTI drugs in HIV<br>7. Alcohols (ethanol, ethylene glycol, methanol)<br>8. Nitroprusside (cyanide accumulation)<br>9. Cyanide, carbon monoxide, propofol<br>10. Iron, cocaine, amphetamines</td></tr></table>",
            why: "<p><b>Type A</b> = not enough oxygen to tissue (shock, seizure, ischemic limb or bowel). <b>Type B</b> = oxygen is fine but lactate is made faster or cleared slower (liver failure, thiamine deficiency, drugs like <b>metformin</b> and <b>albuterol</b>).</p>",
            q: [
              Q("Lactic acidosis from septic shock is which type?", "Type A", ["Type B", "Type D", "Type 4"], "Hypoperfusion is type A."),
              Q("Lactic acidosis from metformin is which type?", "Type B", ["Type A", "Type D", "Type 1"], "Drugs that impair metabolism are type B."),
              Q("Which inhaled asthma drug can raise lactate?", "Albuterol (Ventolin, ProAir)", ["Fluticasone (Flovent)", "Montelukast (Singulair)", "Tiotropium (Spiriva)"], "Beta-2 agonists are a type B cause."),
              Q("Why does a generalized seizure raise lactate?", "Muscles work without enough oxygen", ["The liver stops working", "Thiamine is used up", "Bicarbonate is lost in urine"], "Seizure is a global hypoperfusion cause.")
            ]
          }),
          S(55, "Ischemia clues: POOP and the 6 Ps", {
            why: "<p><b>Mesenteric ischemia</b>: \"pain out of proportion\" (POOP) to the exam. <b>Acute limb ischemia</b>: the 6 Ps (standard teaching: pain, pallor, pulselessness, paresthesia, paralysis, poikilothermia).</p>",
            q: [
              Q("A patient with AF has severe belly pain but a soft, nontender abdomen and lactate 7. What is likely?", "Acute mesenteric ischemia", ["Gastroenteritis", "Constipation", "Kidney stone"], "Pain out of proportion to the exam is the clue."),
              Q("Which lactic acidosis cause is remembered by the 6 Ps?", "Acute limb ischemia", ["Mesenteric ischemia", "Septic shock", "Thiamine deficiency"], "The 6 Ps describe an ischemic limb.")
            ]
          }),
          S(56, "D-lactic acidosis", {
            why: "<p>Colonic bacteria ferment undigested carbs into <b>D-lactate</b>; seen with malabsorption like <b>short bowel syndrome</b>.</p>",
            q: [
              Q("Which patient is at risk for D-lactic acidosis?", "Short bowel syndrome", ["COPD", "Hypothyroidism", "Kidney stones"], "Malabsorbed carbs feed colonic bacteria.")
            ]
          }),
          S(57, "Thiamine deficiency", {
            why: "<p>Without thiamine, <b>pyruvate dehydrogenase</b> fails and pyruvate becomes lactate. Causes: malnutrition, gastric bypass, TPN, alcohol. Before feeding a malnourished patient, check PO4, Mg, K to prevent <b>refeeding syndrome</b>. <b>Always give thiamine before glucose.</b></p>",
            q: [
              Q("Which enzyme needs thiamine to move pyruvate into the Krebs cycle?", "Pyruvate dehydrogenase", ["Carbonic anhydrase", "Alcohol dehydrogenase", "Lactate dehydrogenase"], "Without it pyruvate becomes lactate."),
              Q("An alcoholic with lactic acidosis needs dextrose. What comes first?", "Thiamine", ["Insulin", "Bicarbonate", "Potassium"], "Always give thiamine before glucose."),
              Q("Before starting nutrition in a malnourished patient, which labs are checked for refeeding?", "Phosphate, magnesium and potassium", ["Sodium and chloride", "AST and ALT", "Troponin and BNP"], "These fall dangerously with refeeding.")
            ]
          }),
          S(58, "Salicylate toxicity", {
            why: "<p>Aspirin, Excedrin, <b>wintergreen oil</b>, bismuth subsalicylate (Pepto-Bismol). First a <b>respiratory alkalosis</b> (stimulates the medulla), then an <b>AGMA</b> (lactate, ketones, inorganic acids). Symptoms: N/V, GI bleed, tachypnea, <b>hyperthermia</b>, diaphoresis, CNS changes, <b>tinnitus</b>. Level &gt;30-40 mg/dL, trend q2-4 h. Treat: <b>activated charcoal</b> within 2 h, <b>urine alkalinization</b> with IV sodium bicarbonate to urine pH &gt;7.5, <b>hemodialysis</b> if no improvement.</p>",
            q: [
              Q("Salicylate toxicity first causes which acid-base change?", "Respiratory alkalosis", ["Metabolic alkalosis", "Respiratory acidosis", "None"], "Salicylates stimulate the respiratory center."),
              Q("Which ear symptom points to salicylate toxicity?", "Tinnitus", ["Vertigo only", "Ear pain", "Hearing loss from wax"], "Ringing in the ears is classic."),
              Q("What urine pH is the goal of alkalinization in salicylate toxicity?", "Above 7.5", ["Below 5.5", "Exactly 7.0", "Above 9.0"], "Alkaline urine traps salicylate for excretion."),
              Q("Within what time window is activated charcoal used for salicylate ingestion?", "2 hours", ["12 hours", "24 hours", "Any time"], "Charcoal works early after ingestion.")
            ]
          }),
          S(59, "Salicylate pearls", {
            why: "<p>Serum glucose can be <b>falsely normal</b> while the brain is hypoglycemic, so give <b>empiric dextrose</b> if mental status is altered. Bicarbonate drips cause <b>hypokalemia</b>, so watch K.</p>",
            q: [
              Q("A confused salicylate overdose has a normal serum glucose. What do you give?", "Dextrose anyway", ["Nothing, glucose is normal", "Insulin", "Glucagon only"], "Brain glucose can be low despite normal serum glucose."),
              Q("During a sodium bicarbonate drip, which electrolyte must you follow closely?", "Potassium", ["Sodium only", "Chloride", "Calcium"], "Bicarbonate drives K into cells.")
            ]
          }),
          S(60, "Carbon monoxide poisoning", {
            why: "<p>Odorless, colorless (exhaust, fires, bad heaters). Binds hemoglobin <b>250×</b> more than O2 → carboxyhemoglobin → lactic AGMA. Diagnose by <b>CO-oximetry</b>. 10-20% headache, dizziness, nausea; 30-40% confusion, syncope; 40-60% hypotension, coma, seizures. Treat with <b>100% O2</b> (non-rebreather or HFNC), maybe <b>hyperbaric</b>. Survivors may have permanent neuro deficits.</p>",
            q: [
              Q("How is carbon monoxide poisoning diagnosed?", "CO-oximetry", ["Pulse oximetry", "Chest x-ray", "Urine drug screen"], "A CO-oximeter measures carboxyhemoglobin."),
              Q("What is the first treatment for CO poisoning?", "100% oxygen by non-rebreather", ["Hydroxocobalamin", "Fomepizole", "Activated charcoal"], "High oxygen displaces CO from hemoglobin."),
              Q("How much more does CO bind hemoglobin than oxygen?", "250 times", ["2 times", "25 times", "2,500 times"], "The slide gives 250×."),
              Q("At what carboxyhemoglobin level do coma and seizures appear?", "40-60%", ["10-20%", "30-40%", "1-5%"], "Severe toxicity is 40 to 60%.")
            ]
          }),
          S(61, "Cyanide poisoning", {
            why: "<p>From <b>house fires</b> with burning plastics and drugs like <b>nitroprusside</b>. Blocks mitochondrial oxidative phosphorylation, so cells are hypoxic despite good O2 delivery → lactic AGMA. Cherry red skin, <b>bitter almond odor</b>. Treat with <b>hydroxocobalamin</b> (cobalt binds cyanide → cyanocobalamin, urinated out).</p>",
            q: [
              Q("What is the antidote for cyanide poisoning?", "Hydroxocobalamin (Cyanokit)", ["Fomepizole (Antizol)", "N-acetylcysteine (Acetadote)", "Naloxone (Narcan)"], "Its cobalt binds cyanide."),
              Q("Which blood pressure drug can cause cyanide toxicity?", "Nitroprusside (Nipride)", ["Labetalol (Trandate)", "Nicardipine (Cardene)", "Hydralazine"], "Nitroprusside releases cyanide."),
              Q("What odor suggests cyanide?", "Bitter almond", ["Fruity", "Garlic", "Rotten eggs"], "Bitter almond is classic for cyanide.")
            ]
          }),
          S(62, "Cyanide in plants", {
            why: "<p>Pits of <b>apricots, bitter almond, cherry, peach</b> contain amygdalin, which becomes cyanide. Badly processed <b>cassava</b> causes a cyanide neuro disease called <b>konzo</b>.</p>",
            q: [
              Q("Which food, if poorly soaked, can cause cyanide toxicity called konzo?", "Cassava", ["Rice", "Wheat", "Potato"], "Unprocessed cassava releases cyanide."),
              Q("What chemical in fruit pits turns into cyanide?", "Amygdalin", ["Oxalate", "Formaldehyde", "Salicylate"], "Amygdalin is metabolized to cyanide.")
            ]
          }),
          S(63, "Methanol poisoning", {
            why: "<p>Wood alcohol: paint remover, <b>windshield washer fluid</b>, bootleg alcohol. Methanol → formaldehyde → <b>formic acid</b>. Symptoms delayed <b>6-24 h</b>. Triad: <b>vision changes</b> (\"snowfield vision\", blindness), <b>CNS depression</b>, <b>AGMA</b>. Treat with <b>fomepizole</b> or ethanol, maybe hemodialysis.</p>",
            q: [
              Q("Which toxic alcohol causes blindness?", "Methanol", ["Ethylene glycol", "Isopropanol", "Ethanol"], "Formic acid injures the retina."),
              Q("What is the treatment for methanol poisoning?", "Fomepizole (Antizol)", ["Hydroxocobalamin (Cyanokit)", "Flumazenil", "Physostigmine"], "It blocks alcohol dehydrogenase."),
              Q("How long after methanol ingestion do symptoms usually start?", "6 to 24 hours", ["Minutes", "1 week", "1 month"], "Toxic metabolites take hours to form.")
            ]
          }),
          S(64, "Ethylene glycol poisoning", {
            why: "<p>Antifreeze, radiator fluid; sweet taste. Looks drunk, CNS depression, seizures, coma. Metabolized to <b>oxalic acid</b> → binds calcium → <b>hypocalcemia</b> and <b>calcium oxalate crystals</b> → <b>AKI</b>; glycolic acid → AGMA. Check a UA for crystals. Treat like methanol: <b>fomepizole or ethanol</b> compete for alcohol dehydrogenase.</p>",
            q: [
              Q("Which urine finding points to ethylene glycol?", "Calcium oxalate crystals", ["Uric acid crystals", "RBC casts", "Fatty casts"], "Oxalic acid precipitates with calcium."),
              Q("Why does ethylene glycol cause hypocalcemia?", "Oxalic acid binds calcium", ["It blocks PTH", "It causes diarrhea", "It increases calcium in urine only"], "Calcium is used up forming oxalate crystals."),
              Q("How do fomepizole and ethanol treat toxic alcohols?", "They block alcohol dehydrogenase", ["They bind the toxin in the gut", "They speed urine excretion", "They raise bicarbonate"], "Blocking ADH stops toxic metabolite formation.")
            ]
          }),
          S(65, "Osmolar gap", {
            why: "<p>For suspected toxic alcohols or glycols. <b>Calculated osm = 2 Na + glucose/18 + BUN/2.8 + ethanol/4.6</b>. <b>Osmolar gap = measured − calculated</b>. Normal &lt;10; &gt;10 means unmeasured solutes like toxic alcohols.</p>",
            q: [
              Q("What is a normal osmolar gap?", "Less than 10", ["Less than 2", "20 to 30", "More than 50"], "Above 10 suggests unmeasured solutes."),
              Q("When do you calculate an osmolar gap?", "Suspected toxic alcohol ingestion", ["Every respiratory acidosis", "Every metabolic alkalosis", "Every UTI"], "Toxic alcohols are unmeasured osmoles."),
              Q("What is the osmolar gap?", "Measured minus calculated osmolality", ["Calculated minus 280", "Sodium minus chloride", "Urine minus serum osmolality"], "The difference is unmeasured solute.")
            ]
          }),
          S(66, "AGMA picture", {
            html: PIC + "<p>Toxic alcohols raise the <b>osmolar gap</b> early, before they are metabolized; as they turn into acids the osmolar gap falls and the <b>anion gap</b> rises.</p>"
          }),
          S(67, "Delta/delta gap", {
            why: "<p>Only in AGMA: <b>(AG − 12) / (24 − HCO3)</b>. <b>&lt;1</b>: AGMA plus NAGMA. <b>1-2</b>: pure AGMA. <b>&gt;2</b>: AGMA plus metabolic alkalosis.</p>",
            q: [
              Q("What is the delta/delta formula?", "(AG − 12) / (24 − HCO3)", ["(24 − HCO3) / (AG − 12)", "AG − HCO3", "(Na − Cl) / HCO3"], "Rise in gap over fall in bicarbonate."),
              Q("A delta/delta under 1 means what?", "A NAGMA is also present", ["Pure AGMA", "A metabolic alkalosis is also present", "Respiratory acidosis"], "HCO3 fell more than the gap explains."),
              Q("A delta/delta above 2 means what?", "A metabolic alkalosis is also present", ["A NAGMA is also present", "Pure AGMA", "Lab error"], "HCO3 is higher than the gap predicts.")
            ]
          }),
          S(68, "Don't miss an AGMA", {
            why: "<p>An <b>unexplained AGMA can kill</b>. Investigate it.</p>",
            q: [
              Q("A patient has an unexplained anion gap acidosis. What does the slide say to do?", "Investigate until you find the cause", ["Recheck in a month", "Give bicarbonate and discharge", "Ignore it if pH is above 7.3"], "Unidentified AGMA can be fatal.")
            ]
          })
        ],
        review: [
          Q("A man found in a garage with the car running has a headache and an SpO2 of 99%. What test do you order?", "CO-oximetry", ["Pulse oximetry again", "D-dimer", "Head CT first"], "Pulse ox can't tell carboxyhemoglobin from oxyhemoglobin."),
          Q("A fire victim has lactate 12 and hypotension despite oxygen. What do you give?", "Hydroxocobalamin (Cyanokit)", ["Fomepizole (Antizol)", "Naloxone (Narcan)", "Sodium bicarbonate alone"], "Burning plastics release cyanide."),
          Q("A drunk-looking man has AGMA, osmolar gap 30, low calcium and crystals in urine. What did he drink?", "Ethylene glycol (antifreeze)", ["Methanol", "Ethanol", "Isopropanol"], "Oxalate crystals and hypocalcemia point to ethylene glycol."),
          Q("AG 22, HCO3 14. What is the delta/delta and what does it mean?", "1.0, a pure AGMA", ["0.5, AGMA plus NAGMA", "3, AGMA plus alkalosis", "2.5, pure NAGMA"], "(22 − 12)/(24 − 14) = 1."),
          Q("A woman who took a bottle of aspirin has tinnitus, fever and a pH 7.48 with low pCO2. What next?", "Salicylate level, charcoal and bicarbonate drip", ["Fomepizole", "Hydroxocobalamin", "Observe only"], "Early salicylate toxicity shows respiratory alkalosis.")
        ]
      },
      {
        id: "lo5", label: "LO 5, 7", title: "Non-gap acidosis, RTA and Winters formula",
        objective: "Discuss the utility of the anion gap and list the common causes of non-anion gap and high anion gap metabolic acidosis. If given a set of blood gas results and a clinical problem, be able to work through the acid-base disturbance.",
        slides: [
          S(69, "NAGMA causes", {
            why: "<p><b>Loss of HCO3</b>: diarrhea, high-output ileostomy, <b>ureterosigmoidostomy</b> (colon swaps urine Cl for HCO3), pancreatic or biliary fistulas. <b>Kidney fails to excrete H</b>: RTA, renal failure, early CKD.</p>",
            q: [
              Q("Why does a ureterosigmoidostomy cause NAGMA?", "The colon reabsorbs urine chloride in exchange for bicarbonate", ["It causes vomiting", "It blocks the kidney", "It adds ketones"], "Bicarbonate is lost into the colon."),
              Q("Why can a pancreatic fistula cause NAGMA?", "Pancreatic fluid is rich in bicarbonate", ["It makes lactic acid", "It raises chloride intake", "It releases ketones"], "Draining pancreatic juice loses HCO3.")
            ]
          }),
          S(70, "NAGMA drugs", {
            why: "<p><b>Acetazolamide</b> (blocks carbonic anhydrase, HCO3 not reabsorbed), <b>cholestyramine</b> (intestinal Cl reabsorption → hyperchloremia), <b>normal saline</b>, <b>TPN</b> (chloride in amino acids).</p>",
            q: [
              Q("How does acetazolamide (Diamox) cause acidosis?", "Blocks carbonic anhydrase so HCO3 isn't reabsorbed", ["Adds lactic acid", "Blocks aldosterone", "Causes vomiting"], "Bicarbonate is lost in urine."),
              Q("Which bile acid resin can cause a non-gap acidosis?", "Cholestyramine (Questran)", ["Ezetimibe (Zetia)", "Atorvastatin (Lipitor)", "Fenofibrate (Tricor)"], "It leads to intestinal chloride absorption.")
            ]
          }),
          S(71, "DURHAAM", {
            why: "<p><b>D</b>iarrhea, <b>U</b>reteral diversion, <b>R</b>TA, <b>H</b>yperalimentation (TPN), <b>A</b>cetazolamide, <b>A</b>ddison disease (low aldosterone, type 4 RTA), <b>M</b> (miscellaneous, standard teaching).</p>",
            q: [
              Q("In DURHAAM, what does the H stand for?", "Hyperalimentation (TPN)", ["Hyperkalemia", "Hypoventilation", "Hepatic failure"], "TPN is high in chloride."),
              Q("Which endocrine disease is in DURHAAM?", "Addison disease", ["Cushing syndrome", "Hyperthyroidism", "Diabetes insipidus"], "Low aldosterone causes type 4 RTA.")
            ]
          }),
          S(72, "Normal saline and NAGMA", {
            why: "<p>NS has <b>154 Cl</b>, far above normal. To stay electroneutral the body lowers HCO3 → <b>hyperchloremic NAGMA</b>. High chloride also causes <b>renal vasoconstriction</b> and AKI.</p>",
            q: [
              Q("After 8 L of normal saline in resuscitation, HCO3 drops with a normal gap. Why?", "Hyperchloremia from saline", ["Lactic acidosis", "Ketoacidosis", "Respiratory acidosis"], "Saline's chloride lowers bicarbonate."),
              Q("Which kidney harm can hyperchloremia cause?", "Renal vasoconstriction and AKI", ["Kidney stones", "Nephrotic syndrome", "Polycystic kidneys"], "High chloride constricts renal vessels.")
            ]
          }),
          S(73, "IV fluid chart", {
            html: "<table class=\"ss-table\"><tr><td><b>Fluid</b></td><td>pH</td><td>Osm</td><td>Na</td><td>K</td><td>Cl</td><td>Ca</td><td>Mg</td><td>Other</td></tr>" +
              "<tr><td>NS (0.9% NaCl)</td><td>5.5</td><td>308</td><td>154</td><td>-</td><td>154</td><td>-</td><td>-</td><td></td></tr>" +
              "<tr><td>LR (lactated Ringer's)</td><td>6.6</td><td>275</td><td>130</td><td>4</td><td>109</td><td>1.5</td><td>-</td><td>Lactate</td></tr>" +
              "<tr><td>Plasmalyte</td><td>5.5</td><td>294</td><td>140</td><td>5</td><td>98</td><td>-</td><td>1.5</td><td>Acetate, gluconate</td></tr>" +
              "<tr><td>3% NS</td><td>5.0</td><td>1027</td><td>513</td><td>-</td><td>513</td><td>-</td><td>-</td><td></td></tr>" +
              "<tr><td>0.45% NS</td><td>5.6</td><td>154</td><td>77</td><td>-</td><td>77</td><td>-</td><td>-</td><td></td></tr>" +
              "<tr><td>5% albumin</td><td>7.4</td><td>310</td><td>145</td><td>-</td><td>145</td><td>-</td><td>-</td><td></td></tr>" +
              "<tr><td>25% albumin</td><td>7.4</td><td>312</td><td>145</td><td>-</td><td>145</td><td>-</td><td>-</td><td></td></tr></table>" +
              "<ul><li>Na concentration 130-160 = \"isotonic\" fluid; Na &lt;130 = hypotonic; Na &gt;160 = hypertonic</li><li>Osmolality 280-310 = isotonic; &lt;280 = hypotonic; &gt;310 = hypertonic</li></ul>",
            why: "<p>NS has the most chloride of the isotonic fluids (154); <b>LR (109)</b> and <b>Plasmalyte (98)</b> are closer to plasma and contain buffers (lactate, acetate) that the liver turns into HCO3.</p>",
            q: [
              Q("How much chloride is in normal saline?", "154 mEq/L", ["109 mEq/L", "98 mEq/L", "77 mEq/L"], "Na and Cl are each 154."),
              Q("Which fluid contains lactate as a buffer?", "Lactated Ringer's", ["Normal saline", "3% saline", "0.45% saline"], "The liver turns lactate into bicarbonate."),
              Q("What is the sodium in 3% saline?", "513 mEq/L", ["154 mEq/L", "77 mEq/L", "1027 mEq/L"], "1027 is its osmolarity, 513 is its sodium."),
              Q("0.45% saline, with Na 77, is what tonicity?", "Hypotonic", ["Isotonic", "Hypertonic", "Same as plasma"], "Na under 130 is hypotonic.")
            ]
          }),
          S(74, "Fluids picture", {
            html: PIC + "<p>Balanced fluids (LR, Plasmalyte) cause less hyperchloremic acidosis than large volumes of normal saline.</p>"
          }),
          S(75, "Renal tubular acidosis", {
            why: "<p>Tubules can't excrete H or reabsorb HCO3; <b>GFR is relatively preserved</b>. <b>Type 1 (distal)</b>: can't excrete H, <b>urine pH &gt;5.5</b>. <b>Type 2 (proximal)</b>: wastes HCO3 in urine. <b>Type 4</b>: hypoaldosteronism or resistance, <b>hyperkalemia</b>. All cause hyperchloremic NAGMA. Order urine pH and urine AG.</p>",
            q: [
              Q("Which RTA has hyperkalemia?", "Type 4", ["Type 1", "Type 2", "None"], "Low aldosterone keeps potassium in."),
              Q("Which RTA has urine pH above 5.5 despite acidosis?", "Type 1 (distal)", ["Type 2 (proximal)", "Type 4", "All types equally"], "The distal tubule can't acidify urine."),
              Q("What kind of acidosis do all RTAs cause?", "Hyperchloremic non-gap", ["Anion gap", "Respiratory", "Lactic"], "No unmeasured anion is added."),
              Q("What is GFR like in RTA?", "Relatively preserved", ["Always near zero", "Always doubled", "Unmeasurable"], "The defect is tubular, not glomerular.")
            ]
          }),
          S(76, "RTA picture", {
            html: PIC + "<p>Standard teaching summary: type 1 distal (low K, urine pH &gt;5.5, kidney stones); type 2 proximal (low K, HCO3 wasting, Fanconi); type 4 (high K, low aldosterone, often diabetic kidney disease).</p>"
          }),
          S(77, "Urine anion gap", {
            why: "<p>To tell GI from renal HCO3 loss: <b>urine AG = (urine Na + urine K) − urine Cl</b>. <b>Positive</b> = renal loss (RTA). <b>Negative</b> = GI loss (diarrhea). (Standard memory aid: \"neGUTive\".)</p>",
            q: [
              Q("What is the urine anion gap formula?", "(Urine Na + urine K) − urine Cl", ["Urine Cl − urine Na", "Serum Na − urine Na", "(Urine Na + Cl) − K"], "Cations minus chloride in urine."),
              Q("A NAGMA with a negative urine anion gap suggests what?", "GI loss like diarrhea", ["RTA", "Ketoacidosis", "Methanol"], "The kidneys are excreting acid normally."),
              Q("A NAGMA with a positive urine anion gap suggests what?", "Renal loss like RTA", ["Diarrhea", "Lactic acidosis", "Vomiting"], "Low urine chloride shows poor acid excretion.")
            ]
          }),
          S(78, "Metabolic acidosis workup", {
            why: "<p>Blood gas; BMP (AG, glucose, Cr, BUN, K, Na); check compensation. Then <b>lactate, serum and urine ketones, tox screen (ethanol, salicylates), CK, UA, LFTs</b>.</p>",
            q: [
              Q("Which test in the acidosis workup looks for rhabdomyolysis?", "Creatine kinase", ["Lipase", "TSH", "Troponin"], "CK rises with muscle breakdown."),
              Q("Why are LFTs part of the acidosis workup?", "Liver failure raises lactate", ["To find ketones", "To measure bicarbonate", "To check the anion gap"], "A failing liver can't clear lactate.")
            ]
          }),
          S(79, "Compensation for metabolic acidosis", {
            why: "<p>Metabolic problem → respiratory compensation. Low HCO3 → <b>more ventilation</b> → tachypnea → lower CO2.</p>",
            q: [
              Q("Metabolic acidosis is compensated by a change in what?", "pCO2", ["HCO3", "Chloride", "Albumin"], "The lungs adjust CO2.")
            ]
          }),
          S(80, "Winters formula", {
            why: "<p><b>Predicted pCO2 = 1.5 × HCO3 + 8 (± 2)</b>. Measured <b>higher</b> → co-existing respiratory acidosis. <b>Equal</b> → appropriate. Measured <b>lower</b> → co-existing respiratory alkalosis.</p>",
            q: [
              Q("What is the Winters formula?", "Predicted pCO2 = 1.5 × HCO3 + 8", ["Predicted pCO2 = 40 + 0.7 × (HCO3 − 24)", "Predicted HCO3 = 1.5 × pCO2 + 8", "AG = Na − (Cl + HCO3)"], "Winters predicts CO2 in metabolic acidosis."),
              Q("Measured pCO2 is higher than Winters predicts. What else is present?", "Respiratory acidosis", ["Respiratory alkalosis", "Metabolic alkalosis", "Nothing"], "The lungs aren't blowing off enough CO2."),
              Q("How much leeway does the Winters formula allow?", "Plus or minus 2", ["Plus or minus 10", "None", "Plus or minus 5%"], "Within 2 mmHg is appropriate.")
            ]
          }),
          S(81, "Worked example: AGMA", {
            why: "<p>HCO3 12, Na 142, Cl 100; pH 7.2, pCO2 26. Metabolic acidosis; AG 142 − 112 = <b>30</b> (AGMA); Winters 1.5 × 12 + 8 = <b>26</b> = measured, so <b>appropriate compensation</b>.</p>",
            q: [
              Q("HCO3 12: what pCO2 does Winters predict?", "26", ["20", "30", "40"], "1.5 × 12 + 8 = 26.")
            ]
          }),
          S(82, "Shortcut for compensation", {
            why: "<p>In metabolic acidosis the pCO2 should be about the <b>last two digits of the pH</b>. pH 7.27 → pCO2 about 27 (25 fits).</p>",
            q: [
              Q("pH 7.22 in metabolic acidosis. What pCO2 does the shortcut predict?", "About 22", ["About 40", "About 7", "About 72"], "pCO2 roughly matches the pH's last two digits.")
            ]
          }),
          S(83, "Which bicarbonate to use", {
            why: "<p>Use the <b>blood gas HCO3</b> in compensation equations, but the BMP bicarbonate is the most accurate value.</p>",
            q: [
              Q("Which bicarbonate goes into compensation equations?", "The blood gas bicarbonate", ["The urine bicarbonate", "Always 24", "The CSF bicarbonate"], "The slide says use the gas value in the formulas.")
            ]
          }),
          S(84, "Metabolic acidosis summary steps", {
            why: "<p>1 pH &lt;7.4. 2 HCO3 &lt;24. 3 AG (&gt;12 AGMA, &lt;12 NAGMA). 4 AGMA → delta/delta. 5 Toxic alcohol concern → osmolar gap. 6 Winters. 7 Lactate, ketones, tox. 8 Treat the cause.</p>",
            q: [
              Q("In the summary steps, when do you calculate an osmolar gap?", "When toxic alcohol exposure is a concern", ["In every NAGMA", "In every respiratory disorder", "Never"], "It screens for unmeasured osmoles.")
            ]
          }),
          S(85, "Worked example: diarrhea", {
            why: "<p>80-year-old man, diarrhea and fever 2 days. pH 7.29, pCO2 30, HCO3 14; Na 128, Cl 94. Winters 29 ≈ 30, appropriate. AG 128 − 108 = <b>20</b>, AGMA. Delta/delta (20 − 12)/(24 − 14) = <b>0.8</b>, so also a <b>NAGMA</b> (from the diarrhea).</p>",
            q: [
              Q("In the diarrhea example, why is there both an AGMA and a NAGMA?", "Delta/delta is 0.8, under 1", ["Winters is abnormal", "The gap is normal", "pCO2 is high"], "HCO3 fell more than the gap explains."),
              Q("Na 128, Cl 94, HCO3 14. What is the anion gap?", "20", ["10", "14", "34"], "128 − (94 + 14) = 20.")
            ]
          }),
          S(86, "Metabolic acidosis picture", {
            html: PIC + "<p>A metabolic acidosis flowchart: low pH and low HCO3 → anion gap → AGMA (MUDPILES/GOLDMARK, then delta/delta and osmolar gap) or NAGMA (DURHAAM, then urine anion gap).</p>"
          }),
          S(87, "Metabolic acidosis picture", {
            html: PIC + "<p>Treatment is aimed at the cause: fluids and insulin for DKA, perfusion for lactic acidosis, antidotes or dialysis for toxins.</p>"
          })
        ],
        review: [
          Q("A man with cholera-like diarrhea has pH 7.28, HCO3 14, Na 138, Cl 114. What is it?", "Non-gap metabolic acidosis from GI loss", ["Anion gap acidosis", "Respiratory acidosis", "Metabolic alkalosis"], "Gap is 10 and diarrhea loses bicarbonate."),
          Q("A NAGMA patient has no diarrhea, K 6.0 and diabetes. Which RTA fits?", "Type 4", ["Type 1", "Type 2", "None, it's lactic acidosis"], "Type 4 RTA has hyperkalemia."),
          Q("pH 7.08, HCO3 10, pCO2 35. Is compensation appropriate?", "No, a respiratory acidosis is also present", ["Yes, fully appropriate", "No, a respiratory alkalosis is also present", "There is no acidosis"], "Winters predicts 23 ± 2, and 35 is higher."),
          Q("pH 7.44, HCO3 12, pCO2 18. What else is happening?", "A respiratory alkalosis too", ["A respiratory acidosis too", "Appropriate compensation only", "A metabolic alkalosis only"], "Winters predicts 26 ± 2, and 18 is lower.")
        ]
      },
      {
        id: "lo6", label: "LO 3-4", title: "Metabolic alkalosis",
        objective: "Compare and contrast the etiologies and clinical picture of patients with saline responsive metabolic alkalosis to those with saline unresponsive metabolic alkalosis and detail the treatment strategies to be used in each.",
        slides: [
          S(88, "Section: metabolic alkalosis", {
            why: "<p>High pH with high HCO3: saline-responsive versus saline-unresponsive, workup, treatment, compensation, potassium pearls.</p>"
          }),
          S(89, "Metabolic alkalosis causes", {
            why: "<p>pH &gt;7.4 and HCO3 &gt;24 from <b>H loss</b>, <b>HCO3 gain</b>, or compensation for <b>chronic respiratory acidosis</b> (COPD). Two groups: <b>saline-responsive</b> (chloride depleted) and <b>saline-unresponsive</b>.</p>",
            q: [
              Q("Which chronic lung disease often causes a compensatory metabolic alkalosis?", "COPD", ["Asthma attack", "Pneumothorax", "Pulmonary embolism"], "Chronic CO2 retention makes the kidneys keep HCO3."),
              Q("What are the two groups of metabolic alkalosis?", "Saline-responsive and saline-unresponsive", ["Gap and non-gap", "Acute and chronic", "Type A and type B"], "Grouping by response to saline guides treatment.")
            ]
          }),
          S(90, "Saline-responsive causes", {
            why: "<p>1 <b>Volume depletion</b>: RAAS makes kidneys reabsorb NaHCO3 and excrete H. 2 <b>Vomiting/NG suction</b>: loss of gastric HCl. 3 <b>Loop and thiazide diuretics</b>: volume, Na, Cl and K loss.</p>",
            q: [
              Q("Why does vomiting cause metabolic alkalosis?", "Loss of gastric hydrochloric acid", ["Loss of bicarbonate", "Gain of CO2", "Loss of potassium only"], "Losing H leaves bicarbonate behind."),
              Q("Which diuretics cause metabolic alkalosis?", "Loop and thiazide diuretics", ["Acetazolamide", "Spironolactone", "Mannitol"], "They cause volume, chloride and potassium loss.")
            ]
          }),
          S(91, "Contraction alkalosis", {
            why: "<p>Losing fluid with Na and Cl but not HCO3 <b>concentrates</b> HCO3. Without enough <b>chloride</b>, kidneys can't excrete HCO3 (no HCO3-for-Cl exchange). Fix the <b>chloride and volume with normal saline</b>.</p>",
            q: [
              Q("Why can't the kidneys excrete bicarbonate in chloride depletion?", "Bicarbonate excretion needs chloride exchange", ["The kidneys have failed", "Aldosterone is low", "Bicarbonate is bound to albumin"], "No chloride, no HCO3 secretion."),
              Q("What fixes a contraction alkalosis?", "Normal saline", ["Acetazolamide alone", "Furosemide", "Sodium bicarbonate"], "Saline restores chloride and volume.")
            ]
          }),
          S(92, "Other saline-responsive causes", {
            why: "<p><b>Post-hypercapnic</b> state, chronic diarrhea or <b>laxative abuse</b>, <b>sweating in cystic fibrosis</b>.</p>",
            q: [
              Q("Which genetic disease causes saline-responsive alkalosis through sweat?", "Cystic fibrosis", ["Sickle cell disease", "Hemophilia", "Marfan syndrome"], "CF sweat loses large amounts of chloride."),
              Q("Which chronic GI habit is a saline-responsive cause?", "Laxative abuse", ["Antacid use only", "High-fiber diet", "Probiotic use"], "The slide lists chronic diarrhea or laxatives.")
            ]
          }),
          S(93, "Saline-unresponsive: severe hypokalemia", {
            why: "<p>K &lt;2.0: K moves into cells as H leaves; more proximal HCO3 reabsorption; H/K ATPase secretes H to save K (worsens alkalosis); ammoniagenesis makes new HCO3. <b>Always check magnesium</b>.</p>",
            q: [
              Q("Below what potassium is hypokalemia a saline-unresponsive cause?", "2.0", ["3.5", "4.0", "3.0"], "The slide says severe, under 2.0."),
              Q("Why check magnesium in hypokalemic alkalosis?", "Low Mg makes hypokalemia worse", ["Mg causes the alkalosis", "Mg raises bicarbonate", "Mg is always high"], "Hypomagnesemia enhances potassium loss.")
            ]
          }),
          S(94, "Exogenous alkali", {
            why: "<p><b>Calcium carbonate</b> (milk-alkali), <b>sodium bicarbonate tablets</b>, <b>sodium citrate in blood products</b> (massive transfusion; liver turns citrate into HCO3), <b>TPN with acetate</b>.</p>",
            q: [
              Q("Why does massive transfusion cause alkalosis?", "Citrate is converted to bicarbonate by the liver", ["Blood is alkaline", "Transfusion causes vomiting", "It lowers CO2"], "Citrate is the anticoagulant in stored blood."),
              Q("Which TPN additive can cause metabolic alkalosis?", "Acetate", ["Chloride", "Glucose", "Lipids"], "The liver converts acetate to HCO3.")
            ]
          }),
          S(95, "Milk-alkali syndrome", {
            why: "<p>Triad: <b>hypercalcemia</b>, <b>metabolic alkalosis</b>, <b>AKI</b>. From calcium carbonate (supplements, antacids like Tums). High Ca boosts HCO3 reabsorption and constricts the afferent arteriole, lowering GFR.</p>",
            q: [
              Q("What is the milk-alkali triad?", "Hypercalcemia, metabolic alkalosis and AKI", ["Hypocalcemia, acidosis and AKI", "Hyperkalemia, acidosis and stones", "Hypercalcemia, acidosis and anemia"], "Calcium carbonate drives all three."),
              Q("A woman taking many calcium carbonate (Tums) tablets for reflux has Ca 13 and HCO3 34. What is it?", "Milk-alkali syndrome", ["Primary hyperparathyroidism alone", "Vomiting", "RTA"], "Calcium carbonate causes the triad."),
              Q("How does hypercalcemia lower GFR in milk-alkali syndrome?", "Constricts the afferent arteriole", ["Blocks the ureter", "Dilates the efferent arteriole", "Causes glomerulonephritis"], "Less blood reaches the glomerulus.")
            ]
          }),
          S(96, "Mineralocorticoid excess", {
            why: "<p>Aldosterone increases Na reabsorption and K and H excretion → <b>hypokalemia, alkalosis, volume expansion</b>. Primary (adrenal adenoma, bilateral hyperplasia), secondary (renin tumor, <b>renal artery stenosis</b>, malignant HTN, CHF or cirrhosis on diuretics), <b>Cushing</b>, exogenous fludrocortisone or hydrocortisone, <b>black licorice</b>.</p>",
            q: [
              Q("Hypertension, hypokalemia and metabolic alkalosis suggest what?", "Hyperaldosteronism", ["Vomiting", "Addison disease", "Diarrhea"], "Aldosterone excess causes all three."),
              Q("Which candy can mimic hyperaldosteronism?", "Black licorice", ["Chocolate", "Peppermint", "Gummy bears"], "Licorice causes pseudohyperaldosteronism."),
              Q("Do patients with mineralocorticoid excess usually look dry or full?", "Volume expanded", ["Dry", "Always normal", "Dehydrated with low BP"], "Sodium retention expands volume.")
            ]
          }),
          S(97, "Metabolic alkalosis workup", {
            why: "<p>Gas and BMP (high HCO3, low K, low Cl, high Ca suggests milk-alkali or thiazide); Mg and phos. <b>Urine chloride &lt;10 = saline-responsive; &gt;30 = saline-unresponsive</b>. Renin and aldosterone (PAC/PRA ratio) for hyperaldosteronism.</p>",
            q: [
              Q("Urine chloride under 10 means what kind of alkalosis?", "Saline-responsive", ["Saline-unresponsive", "Respiratory", "Mixed acidosis"], "Low urine Cl shows chloride depletion."),
              Q("Urine chloride above 30 in an alkalotic patient means what?", "Saline-unresponsive", ["Saline-responsive", "Vomiting", "Contraction alkalosis"], "Chloride isn't depleted."),
              Q("Which lab ratio screens for hyperaldosteronism?", "Aldosterone to renin ratio", ["BUN to creatinine ratio", "Albumin to globulin ratio", "AST to ALT ratio"], "PAC/PRA is the screen.")
            ]
          }),
          S(98, "Treating saline-responsive alkalosis", {
            why: "<p><b>0.9% normal saline</b> and replace K, Mg, phos. These patients look <b>dry</b> (dry mucosa, poor turgor, tachycardia, hypotension). <b>Post-hypercapnic</b> alkalosis needs nothing; it corrects with time.</p>",
            q: [
              Q("A vomiting patient with dry mucous membranes and HCO3 36 needs what?", "Normal saline and potassium", ["Acetazolamide", "Furosemide", "Spironolactone only"], "Saline-responsive alkalosis needs volume and chloride."),
              Q("A COPD patient just intubated and ventilated now has HCO3 34 and pH 7.52. What do you do for the alkalosis?", "Nothing, it corrects with time", ["Give HCl", "Give acetazolamide immediately", "Give bicarbonate"], "Post-hypercapnic alkalosis resolves on its own.")
            ]
          }),
          S(99, "Treating saline-unresponsive alkalosis", {
            why: "<p>Treat the cause, correct K and Mg, <b>stop calcium</b>. If <b>hypervolemic</b> (edema, JVD, crackles, HTN), use <b>acetazolamide</b> to dump HCO3.</p>",
            q: [
              Q("A volume-overloaded heart failure patient has HCO3 38. Which drug lowers the bicarbonate?", "Acetazolamide (Diamox)", ["Normal saline", "Furosemide (Lasix) more", "Hydrochlorothiazide"], "Carbonic anhydrase inhibition increases HCO3 excretion."),
              Q("In milk-alkali syndrome, what must be stopped?", "Calcium supplements", ["Potassium", "Saline", "Thiamine"], "Removing calcium carbonate treats the cause.")
            ]
          }),
          S(100, "Compensation for metabolic alkalosis", {
            why: "<p>Poor compensation: you can only hypoventilate until hypoxia drives breathing. <b>Predicted pCO2 = 40 + 0.7 × (HCO3 − 24)</b>.</p>",
            q: [
              Q("What is the predicted pCO2 formula in metabolic alkalosis?", "40 + 0.7 × (HCO3 − 24)", ["1.5 × HCO3 + 8", "40 − 2 × (24 − HCO3)", "HCO3 + 15"], "Each 1 rise in HCO3 raises pCO2 0.7."),
              Q("Why is compensation for metabolic alkalosis limited?", "Hypoventilation causes hypoxia that drives breathing", ["The kidneys stop working", "CO2 can't rise", "Bicarbonate can't be measured"], "Chemoreceptors override the hypoventilation.")
            ]
          }),
          S(101, "Metabolic compensation table", {
            html: "<table class=\"ss-table\"><tr><td><b>Metabolic alkalosis</b></td><td><b>Metabolic acidosis</b></td></tr>" +
              "<tr><td>Predicted pCO2 = 40 + [0.7 × (HCO3 − 24)] ± 2<br>For every 1 mmol INCREASE in HCO3 above 24, pCO2 INCREASES by 0.7 mmHg.</td><td>Predicted pCO2 = 1.5 × HCO3 + 8 (Winters formula) ± 2</td></tr></table>" +
              "<ul><li>If measured pCO2 is higher than predicted, there is a concurrent respiratory acidosis.</li><li>If measured pCO2 is lower than predicted, there is a concurrent respiratory alkalosis.</li></ul>",
            why: "<p>Both metabolic disorders predict a <b>pCO2</b>; compare it to the measured pCO2 to find a second respiratory disorder.</p>",
            q: [
              Q("HCO3 34 in metabolic alkalosis. What is the predicted pCO2?", "47", ["40", "59", "34"], "40 + 0.7 × 10 = 47."),
              Q("In metabolic alkalosis, measured pCO2 is lower than predicted. What else is present?", "Respiratory alkalosis", ["Respiratory acidosis", "Metabolic acidosis", "Nothing"], "CO2 is being blown off beyond compensation.")
            ]
          }),
          S(102, "Potassium supplement pearls", {
            why: "<p>Expect K to rise <b>0.1 per 10 mEq</b> given. Hard-to-fix low K → check and give <b>Mg</b>. Max IV rate <b>10 mEq/h peripheral</b>, <b>20 mEq/h central</b>. Careful in CKD. Very high IV K is lethal.</p>",
            q: [
              Q("How much does 10 mEq of potassium usually raise serum K?", "0.1 mEq/L", ["1 mEq/L", "0.5 mEq/L", "2 mEq/L"], "The slide gives 0.1 per 10 mEq."),
              Q("What is the maximum IV potassium rate through a peripheral line?", "10 mEq/h", ["20 mEq/h", "40 mEq/h", "5 mEq/h"], "Faster peripheral infusion is dangerous."),
              Q("What is the maximum IV potassium rate through a central line?", "20 mEq/h", ["10 mEq/h", "40 mEq/h", "60 mEq/h"], "Central lines allow 20 per hour."),
              Q("K 3.0 needs to reach 4.0. About how much potassium is needed?", "100 mEq", ["10 mEq", "20 mEq", "500 mEq"], "Each 10 mEq raises K about 0.1.")
            ]
          }),
          S(103, "Metabolic alkalosis picture", {
            html: PIC + "<p>Approach: high pH and high HCO3 → check urine chloride → under 10 is saline-responsive (vomiting, diuretics, volume loss) → over 30 is saline-unresponsive (check BP, renin and aldosterone).</p>"
          }),
          S(104, "Metabolic alkalosis picture", {
            html: PIC + "<p>Saline-unresponsive with high blood pressure points to mineralocorticoid excess; with normal blood pressure, think severe hypokalemia or alkali intake.</p>"
          }),
          S(105, "Metabolic alkalosis picture", {
            html: PIC + "<p>Treat the cause: saline for chloride depletion, potassium and magnesium replacement, stop alkali or calcium, acetazolamide if volume overloaded.</p>"
          })
        ],
        review: [
          Q("A bulimic patient has K 2.9, HCO3 36, urine chloride 6. What is it and how do you treat it?", "Saline-responsive alkalosis; give saline and potassium", ["Saline-unresponsive; give acetazolamide", "Hyperaldosteronism; give spironolactone", "Milk-alkali; stop calcium"], "Low urine chloride means saline will fix it."),
          Q("A hypertensive man has K 2.8, HCO3 32, urine chloride 45. Which test next?", "Aldosterone and renin levels", ["Urine drug screen", "Serum ketones", "Osmolar gap"], "Saline-unresponsive with HTN suggests aldosterone excess."),
          Q("A patient on high-dose furosemide (Lasix) has HCO3 33 and looks dry. What kind of alkalosis is it?", "Saline-responsive contraction alkalosis", ["Saline-unresponsive", "Post-hypercapnic", "Milk-alkali"], "Diuretics deplete volume and chloride."),
          Q("HCO3 40 in metabolic alkalosis, measured pCO2 60. What does it mean?", "A respiratory acidosis is also present", ["Appropriate compensation", "A respiratory alkalosis is also present", "Lab error"], "Predicted is 51 ± 2, and 60 is higher.")
        ]
      },
      {
        id: "lo7", label: "LO 3, 7", title: "Respiratory acidosis",
        objective: "Describe the common situations predisposing to and pathophysiology of development for respiratory acidosis, respiratory alkalosis, metabolic alkalosis, and metabolic acidosis. If given a set of blood gas results and a clinical problem, be able to work through the acid-base disturbance.",
        slides: [
          S(106, "Section: respiratory acidosis", {
            why: "<p>Low pH with high CO2: what it does, causes, acute versus chronic compensation, treatment.</p>"
          }),
          S(107, "Respiratory acidosis", {
            why: "<p>pH &lt;7.4 and CO2 &gt;40 because the lungs <b>fail to exhale CO2</b> (<b>hypercapnia</b>). First tachypnea, then if it worsens <b>confusion, agitation, somnolence, coma</b>. Only a blood gas shows pCO2.</p>",
            q: [
              Q("What is another word for high CO2?", "Hypercapnia", ["Hypoxemia", "Hypocapnia", "Hyperkalemia"], "Hypercapnia means CO2 retention."),
              Q("Worsening CO2 retention causes which mental status change?", "Somnolence progressing to coma", ["Mania", "Tetany", "Hallucinations only"], "High CO2 sedates the brain.")
            ]
          }),
          S(108, "Physiologic changes", {
            why: "<p>High CO2 → <b>cerebral vasodilation</b> → raised intracranial pressure → confusion, coma. Acidosis → less contractility → hypotension. Also hyperkalemia, pulmonary vasoconstriction, peripheral vasodilation.</p>",
            q: [
              Q("What does high CO2 do to brain blood vessels?", "Dilates them, raising intracranial pressure", ["Constricts them", "No effect", "Causes them to clot"], "Cerebral vasodilation raises ICP.")
            ]
          }),
          S(109, "Causes: drugs, airways, nerves", {
            why: "<p><b>Respiratory suppression</b>: opioids, alcohol, benzodiazepines. <b>Obstructive</b>: COPD, asthma. <b>Neuro</b>: brainstem lesions, meningitis, cervical cord injury, <b>Guillain-Barré</b>, phrenic palsy, <b>ALS</b>, MS, <b>myasthenia gravis</b>.</p>",
            q: [
              Q("Which drug class commonly causes respiratory acidosis by suppressing breathing?", "Opioids", ["Beta-2 agonists", "Salicylates", "Thiazides"], "Opioids depress the respiratory center."),
              Q("Which neuromuscular junction disease can cause respiratory acidosis?", "Myasthenia gravis", ["Parkinson disease", "Migraine", "Bell palsy"], "Weak breathing muscles retain CO2."),
              Q("Which spinal cord injury level is most likely to cause respiratory acidosis?", "Cervical", ["Lumbar", "Sacral", "Thoracic T12"], "Cervical injury weakens the diaphragm.")
            ]
          }),
          S(110, "Causes: lungs, airway, chest wall", {
            why: "<p>Pneumonia, pneumothorax, pulmonary edema, effusion, PE, ILD; upper airway (foreign body, tumor, angioedema, epiglottitis, Ludwig angina); <b>kyphoscoliosis</b>; <b>obesity hypoventilation</b>, sleep apnea; hypothyroidism, hypokalemia, hypophosphatemia; myopathies.</p>",
            q: [
              Q("Which chest wall problem can cause respiratory acidosis?", "Kyphoscoliosis", ["Costochondritis", "Rib bruise", "Pectus excavatum mild"], "Restriction limits ventilation."),
              Q("Which electrolyte problems can weaken breathing and raise CO2?", "Hypokalemia and hypophosphatemia", ["Hypernatremia and hyperchloremia", "Hypercalcemia only", "Hyperkalemia only"], "Low K and phos weaken respiratory muscles.")
            ]
          }),
          S(111, "Respiratory acidosis picture", {
            html: PIC + "<p>Anything along the breathing pathway (brain, cord, nerves, muscles, chest wall, airways, lungs) can cause CO2 retention.</p>"
          }),
          S(112, "Acute versus chronic compensation", {
            why: "<p>Kidneys increase HCO3 reabsorption. <b>Acute</b>: HCO3 up <b>1 per 10</b> rise in pCO2, pH still acidotic. <b>Chronic</b> (days): HCO3 up <b>4 per 10</b>, pH near normal.</p>",
            q: [
              Q("In acute respiratory acidosis, how much does HCO3 rise per 10 rise in pCO2?", "1", ["2", "4", "5"], "Kidneys haven't had time yet."),
              Q("In chronic respiratory acidosis, how much does HCO3 rise per 10 rise in pCO2?", "4", ["1", "2", "0.7"], "Days of renal compensation add more HCO3."),
              Q("Why is pH closer to normal in chronic respiratory acidosis?", "The kidneys have had days to retain bicarbonate", ["CO2 is lower", "The lungs have recovered", "The liver makes bicarbonate"], "Renal compensation takes days.")
            ]
          }),
          S(113, "Acute example", {
            why: "<p>pH 7.16, pCO2 70, HCO3 27. pCO2 up 30 → HCO3 up 3 → 27 = 27, <b>appropriate acute</b> compensation.</p>",
            q: [
              Q("pCO2 rises acutely from 40 to 60. What HCO3 is expected?", "26", ["24", "32", "30"], "Up 2 tens, 1 each, so 24 + 2.")
            ]
          }),
          S(114, "Chronic example", {
            why: "<p>pH 7.31, pCO2 70, HCO3 35. pCO2 up 30 → HCO3 up 12 → 36, and 35 is within 2, so <b>appropriate chronic</b> compensation.</p>",
            q: [
              Q("pCO2 is chronically 60. What HCO3 is expected?", "32", ["26", "28", "40"], "Up 2 tens, 4 each, so 24 + 8.")
            ]
          }),
          S(115, "Acute versus chronic respiratory acidosis table", {
            html: "<table class=\"ss-table\"><tr><td><b>Acute respiratory acidosis</b></td><td><b>Chronic respiratory acidosis</b></td></tr>" +
              "<tr><td>Minimal metabolic (renal) compensation yet. For every 10 mmHg INCREASE in pCO2 above 40, HCO3 INCREASES by 1 mmol/L ± 2. pH significantly acidotic; likely acute symptoms of hypercapnia.</td>" +
              "<td>Over days, renal compensation is much more substantial. For every 10 mmHg INCREASE in pCO2 above 40, HCO3 INCREASES by 4 mmol/L ± 2. pH much closer to normal.</td></tr></table>" +
              "<ul><li>If the measured HCO3 is higher than predicted, there is a concurrent metabolic alkalosis.</li><li>If the measured HCO3 is lower than predicted, there is a concurrent metabolic acidosis.</li></ul>",
            why: "<p>For respiratory disorders you predict the <b>HCO3</b> and compare to the measured HCO3.</p>",
            q: [
              Q("In respiratory acidosis the measured HCO3 is lower than predicted. What else is present?", "Metabolic acidosis", ["Metabolic alkalosis", "Respiratory alkalosis", "Nothing"], "Bicarbonate is lower than compensation explains."),
              Q("In respiratory acidosis the measured HCO3 is higher than predicted. What else is present?", "Metabolic alkalosis", ["Metabolic acidosis", "Respiratory alkalosis", "Nothing"], "Extra bicarbonate beyond compensation.")
            ]
          }),
          S(116, "Chronic CO2 retainers", {
            html: "<ul><li>Patients can develop a metabolic ALKALOSIS (high bicarb &gt;24) to compensate for a chronic respiratory ACIDOSIS (high CO2 &gt;40).</li><li>This is usually in chronic hypercapnic patients like COPD.</li></ul>" +
              "<table class=\"ss-table\"><tr><td></td><td><b>Acute respiratory acidosis</b></td><td><b>Chronic respiratory acidosis w/ compensatory metabolic alkalosis</b></td></tr><tr><td>pH</td><td>7.2</td><td>7.4</td></tr><tr><td>pCO2</td><td>70</td><td>70</td></tr><tr><td>Bicarb</td><td>24</td><td>35</td></tr></table>",
            why: "<p>Same pCO2 of 70: acute gives pH 7.2 with normal HCO3; chronic gives pH 7.4 with HCO3 35.</p>",
            q: [
              Q("Two patients both have pCO2 70. One has pH 7.2 and HCO3 24, the other pH 7.4 and HCO3 35. Which is chronic?", "The one with HCO3 35", ["The one with HCO3 24", "Both are acute", "Neither has hypercapnia"], "Chronic retention raises HCO3 and normalizes pH.")
            ]
          }),
          S(117, "Seeing it on the BMP", {
            why: "<p>A chronic CO2 retainer shows a <b>high BMP bicarbonate</b> (34 in the example).</p>",
            q: [
              Q("A COPD patient's routine BMP shows HCO3 34 with normal other labs. What is the likely reason?", "Compensation for chronic CO2 retention", ["Vomiting", "Milk-alkali syndrome", "Lab error"], "Kidneys hold bicarbonate in chronic hypercapnia.")
            ]
          }),
          S(118, "Respiratory acidosis picture", {
            html: PIC + "<p>An example blood gas from a CO2 retainer: high pCO2 with a raised bicarbonate.</p>"
          }),
          S(119, "Treatment", {
            why: "<p>Treat the cause. Consider <b>BiPAP</b> to improve ventilation and blow off CO2. Repeat the gas to follow CO2.</p>",
            q: [
              Q("Which noninvasive support helps blow off CO2 in respiratory acidosis?", "BiPAP", ["Nasal cannula at 2 L", "Incentive spirometer only", "Non-rebreather"], "Bilevel pressure improves ventilation."),
              Q("How do you follow CO2 during treatment of respiratory acidosis?", "Repeat blood gas", ["Pulse oximetry", "BMP chloride", "Chest x-ray"], "Only a gas measures pCO2.")
            ]
          })
        ],
        review: [
          Q("A man found after a heroin overdose has pH 7.18, pCO2 70, HCO3 27. What is it?", "Acute respiratory acidosis with appropriate compensation", ["Chronic respiratory acidosis", "Metabolic acidosis", "Mixed alkalosis"], "pCO2 up 30 → HCO3 up 3."),
          Q("A COPD patient has pH 7.36, pCO2 60, HCO3 32. What is it?", "Chronic respiratory acidosis, appropriately compensated", ["Acute respiratory acidosis", "Metabolic alkalosis primary", "Normal gas"], "pCO2 up 20 → HCO3 up 8."),
          Q("pCO2 acutely 80, HCO3 20. What else is going on?", "A metabolic acidosis too", ["A metabolic alkalosis too", "Appropriate compensation only", "A respiratory alkalosis"], "Predicted HCO3 is 28, but 20 is lower."),
          Q("A patient with Guillain-Barré has rising pCO2 and weakness. What is happening?", "Neuromuscular respiratory failure", ["Anxiety hyperventilation", "Metabolic alkalosis", "Salicylate toxicity"], "Weak breathing muscles retain CO2.")
        ]
      },
      {
        id: "lo8", label: "LO 3, 7", title: "Respiratory alkalosis",
        objective: "Describe the common situations predisposing to and pathophysiology of development for respiratory acidosis, respiratory alkalosis, metabolic alkalosis, and metabolic acidosis. If given a set of blood gas results and a clinical problem, be able to work through the acid-base disturbance.",
        slides: [
          S(120, "Section: respiratory alkalosis", {
            why: "<p>High pH with low CO2: causes, oxygen check, acute versus chronic compensation.</p>"
          }),
          S(121, "Respiratory alkalosis", {
            why: "<p>pH &gt;7.4 and CO2 &lt;40, usually from <b>hyperventilation</b>. Kidneys compensate by <b>excreting HCO3</b>.</p>",
            q: [
              Q("How do the kidneys compensate for respiratory alkalosis?", "Excrete bicarbonate", ["Retain bicarbonate", "Excrete chloride", "Retain hydrogen"], "Less HCO3 lowers pH back.")
            ]
          }),
          S(122, "Causes: lung, brain, metabolic", {
            why: "<p><b>Lung</b>: pneumonia, PE, CHF, asthma, ILD (CXR, BNP, D-dimer, CTA). <b>Brain</b>: meningitis, TBI, tumor, stroke (LP, CT, MRI). <b>Metabolic</b>: thyrotoxicosis, <b>pregnancy</b> (progesterone drives breathing), <b>cirrhosis</b>, <b>sepsis</b> (hCG, LFTs, INR, TSH, cultures, lactate).</p>",
            q: [
              Q("Why does pregnancy cause respiratory alkalosis?", "Progesterone increases respiratory drive", ["Estrogen lowers bicarbonate", "The uterus compresses the lungs", "Vomiting"], "The slide names progesterone."),
              Q("Which liver disease is a cause of chronic respiratory alkalosis?", "Cirrhosis", ["Hepatitis A", "Gilbert syndrome", "Gallstones"], "Cirrhosis is on the metabolic list."),
              Q("Which test checks a lung cause of respiratory alkalosis like PE?", "CTA chest", ["Lumbar puncture", "TSH", "Urine hCG"], "CTA looks for pulmonary embolism.")
            ]
          }),
          S(123, "Causes: toxins, mind, altitude", {
            why: "<p><b>Toxins</b>: salicylates, beta agonists, <b>alcohol withdrawal</b> (tox screen, UDS). <b>Anxiety</b>, <b>pain</b>, <b>high altitude</b> (hypoxia drives breathing).</p>",
            q: [
              Q("Why does high altitude cause respiratory alkalosis?", "Hypoxia stimulates chemoreceptors to increase breathing", ["Cold air lowers CO2", "Bicarbonate is lost", "Pressure raises pH directly"], "Low oxygen drives ventilation."),
              Q("Which withdrawal syndrome causes respiratory alkalosis?", "Alcohol withdrawal", ["Opioid overdose", "Caffeine excess", "Nicotine use"], "The slide lists alcohol withdrawal.")
            ]
          }),
          S(124, "Always check oxygen", {
            why: "<p>In respiratory alkalosis <b>always assess oxygenation</b>. SpO2 &lt;90% = hypoxic → CXR, CT chest. If not hypoxic, think <b>pain, anxiety, toxins</b>.</p>",
            q: [
              Q("A hyperventilating patient has SpO2 86%. What next?", "Look for a lung cause with imaging", ["Reassure, it's anxiety", "Have them breathe in a paper bag", "Give a benzodiazepine"], "Hypoxia means a real lung problem."),
              Q("A hyperventilating patient has SpO2 99%. Which causes should you assess?", "Pain, anxiety and toxins", ["Pneumonia only", "PE only", "COPD only"], "Normal oxygen points away from the lungs.")
            ]
          }),
          S(125, "Compensation", {
            why: "<p>Kidneys reabsorb less HCO3. <b>Acute</b>: HCO3 down <b>2 per 10</b> fall in pCO2. <b>Chronic</b>: down <b>4 per 10</b>.</p>",
            q: [
              Q("In acute respiratory alkalosis, how much does HCO3 fall per 10 drop in pCO2?", "2", ["1", "4", "5"], "Acute renal response is 2 per 10."),
              Q("In chronic respiratory alkalosis, how much does HCO3 fall per 10 drop in pCO2?", "4", ["2", "1", "0.7"], "Chronic renal response is 4 per 10.")
            ]
          }),
          S(126, "Acute example: pneumonia", {
            why: "<p>Pneumonia with tachypnea for 8 h: pH 7.55, pCO2 25, HCO3 21. pCO2 down 15 → HCO3 down 3 → 21 = 21, <b>appropriate acute</b>.</p>",
            q: [
              Q("pCO2 acutely falls to 30. What HCO3 is expected?", "22", ["20", "24", "18"], "Down 1 ten, 2 each, so 24 − 2.")
            ]
          }),
          S(127, "Chronic example: cirrhosis", {
            why: "<p>Cirrhotic in clinic: pH 7.48, pCO2 30, HCO3 21. pCO2 down 10 → HCO3 down 4 → 20, and 21 is within 2, so <b>appropriate chronic</b>.</p>",
            q: [
              Q("pCO2 is chronically 20. What HCO3 is expected?", "16", ["20", "22", "12"], "Down 2 tens, 4 each, so 24 − 8.")
            ]
          }),
          S(128, "Acute versus chronic respiratory alkalosis table", {
            html: "<table class=\"ss-table\"><tr><td><b>Acute respiratory alkalosis</b></td><td><b>Chronic respiratory alkalosis</b></td></tr>" +
              "<tr><td>Acutely tachypneic, blowing off CO2. Kidneys haven't adapted yet but start excreting HCO3. For every 10 mmHg DECREASE in pCO2 below 40, HCO3 DECREASES by 2 mmol/L ± 2.</td>" +
              "<td>Over days, kidneys excrete more HCO3, returning pH toward normal. For every 10 mmHg DECREASE in pCO2 below 40, HCO3 DECREASES by 4 mmol/L ± 2.</td></tr></table>" +
              "<ul><li>If the measured HCO3 is higher than predicted, there is a concurrent metabolic alkalosis.</li><li>If the measured HCO3 is lower than predicted, there is a concurrent metabolic acidosis.</li></ul>",
            why: "<p>Respiratory alkalosis: acute 2, chronic 4. Respiratory acidosis: acute 1, chronic 4.</p>",
            q: [
              Q("In respiratory alkalosis the measured HCO3 is lower than predicted. What else is present?", "Metabolic acidosis", ["Metabolic alkalosis", "Respiratory acidosis", "Nothing"], "Bicarbonate fell more than compensation explains.")
            ]
          }),
          S(129, "Treatment", {
            why: "<p>Treat the underlying problem.</p>",
            q: [
              Q("How is respiratory alkalosis treated?", "Treat the underlying cause", ["Give acetazolamide", "Give bicarbonate", "Intubate everyone"], "The slide says treat the underlying problem.")
            ]
          })
        ],
        review: [
          Q("A woman at 30 weeks' pregnancy has pH 7.45, pCO2 30, HCO3 20. What is it?", "Chronic respiratory alkalosis, normal in pregnancy", ["Metabolic acidosis", "Acute respiratory acidosis", "Metabolic alkalosis"], "Progesterone drives breathing for weeks."),
          Q("A septic patient has pH 7.40, pCO2 25, HCO3 15. What two processes are present?", "Respiratory alkalosis and metabolic acidosis", ["Respiratory acidosis and metabolic alkalosis", "Only metabolic acidosis", "Normal gas"], "Sepsis causes both hyperventilation and lactic acidosis."),
          Q("An anxious student with tingling hands has pH 7.56, pCO2 26, SpO2 100%. What is it?", "Acute respiratory alkalosis from anxiety", ["Pulmonary embolism for sure", "Metabolic alkalosis", "Respiratory acidosis"], "Normal oxygen with hyperventilation fits anxiety.")
        ]
      },
      {
        id: "lo9", label: "LO 7", title: "Step by step: reading any gas",
        objective: "If given a set of blood gas results and a clinical problem, be able to work through the acid-base disturbance.",
        slides: [
          S(130, "In summary", {
            why: "<p>The step-by-step approach to any blood gas, then example labs.</p>"
          }),
          S(131, "Three steps", {
            why: "<p>1 <b>pH</b>: acidic or alkalotic. 2 <b>pCO2 and HCO3</b>: metabolic or respiratory (HCO3 more accurate on the BMP). 3 <b>Compensation</b>. If metabolic acidosis: <b>anion gap</b>, and if elevated, <b>delta/delta and osmolar gap</b>.</p>",
            q: [
              Q("What is step 1 in reading a blood gas?", "Look at the pH", ["Calculate the anion gap", "Check compensation", "Look at the chloride"], "First decide acidosis or alkalosis."),
              Q("After finding an elevated anion gap, which two extra calculations follow?", "Delta/delta and osmolar gap", ["Winters and urine chloride", "Urine anion gap and A-a gradient", "Corrected calcium and sodium"], "These find hidden disorders and toxins.")
            ]
          }),
          S(132, "Step 1: pH", {
            why: "<p>&gt;7.4 = alkalosis; &lt;7.4 = acidosis. pH comes from the ABG or VBG.</p>",
            q: [
              Q("pH 7.38 leans toward which side?", "Acidosis", ["Alkalosis", "Neither", "Can't tell without HCO3"], "Below 7.4 is the acid side.")
            ]
          }),
          S(133, "Step 2: which value moved?", {
            why: "<p><b>HCO3 moves the same direction as pH = metabolic</b>. <b>pCO2 moves the opposite direction = respiratory</b>.</p>",
            q: [
              Q("pH and HCO3 both go down. What kind of disorder?", "Metabolic acidosis", ["Respiratory acidosis", "Metabolic alkalosis", "Respiratory alkalosis"], "Same direction means metabolic."),
              Q("pH goes up and pCO2 goes down. What kind of disorder?", "Respiratory alkalosis", ["Metabolic alkalosis", "Respiratory acidosis", "Metabolic acidosis"], "Opposite direction means respiratory.")
            ]
          }),
          S(134, "Quick reference", {
            html: "<table class=\"ss-table\"><tr><td><b>Normal HCO3 is 24</b></td><td>&gt;24 &amp; &gt;7.4 pH = metabolic alkalosis<br>&lt;24 &amp; &lt;7.4 pH = metabolic acidosis</td></tr>" +
              "<tr><td><b>Normal pCO2 is 40</b></td><td>&gt;40 &amp; &lt;7.4 pH = respiratory acidosis<br>&lt;40 &amp; &gt;7.4 pH = respiratory alkalosis</td></tr></table>",
            why: "<p>Anchor on 24 and 40.</p>",
            q: [
              Q("pH 7.32 with pCO2 52. What is it?", "Respiratory acidosis", ["Metabolic acidosis", "Respiratory alkalosis", "Metabolic alkalosis"], "High CO2 with low pH.")
            ]
          }),
          S(135, "Step 3: compensation", {
            why: "<p>Use the formulas on the next three slides.</p>"
          }),
          S(136, "Metabolic compensation formulas", {
            html: "<table class=\"ss-table\"><tr><td><b>Metabolic alkalosis</b></td><td><b>Metabolic acidosis</b></td></tr>" +
              "<tr><td>Predicted pCO2 = 40 + [0.7 × (HCO3 − 24)] ± 2</td><td>Predicted pCO2 = 1.5 × HCO3 + 8 (Winters) ± 2</td></tr></table>" +
              "<ul><li>Measured pCO2 higher than predicted → concurrent respiratory acidosis.</li><li>Measured pCO2 lower than predicted → concurrent respiratory alkalosis.</li></ul>",
            why: "<p>Metabolic disorders: predict <b>pCO2</b>.</p>",
            q: [
              Q("For a metabolic disorder, which value do the compensation formulas predict?", "pCO2", ["HCO3", "pH", "Anion gap"], "The lungs compensate by changing CO2.")
            ]
          }),
          S(137, "Respiratory acidosis formulas", {
            html: "<table class=\"ss-table\"><tr><td><b>Acute respiratory acidosis</b></td><td><b>Chronic respiratory acidosis</b></td></tr>" +
              "<tr><td>HCO3 up 1 per 10 rise in pCO2 ± 2; pH significantly acidotic</td><td>HCO3 up 4 per 10 rise in pCO2 ± 2; pH much closer to normal</td></tr></table>" +
              "<ul><li>Measured HCO3 higher than predicted → concurrent metabolic alkalosis.</li><li>Measured HCO3 lower than predicted → concurrent metabolic acidosis.</li></ul>",
            why: "<p>Respiratory disorders: predict <b>HCO3</b>.</p>",
            q: [
              Q("For a respiratory disorder, which value do the compensation rules predict?", "HCO3", ["pCO2", "pH", "Chloride"], "The kidneys compensate by changing bicarbonate.")
            ]
          }),
          S(138, "Respiratory alkalosis formulas", {
            html: "<table class=\"ss-table\"><tr><td><b>Acute respiratory alkalosis</b></td><td><b>Chronic respiratory alkalosis</b></td></tr>" +
              "<tr><td>HCO3 down 2 per 10 fall in pCO2 ± 2</td><td>HCO3 down 4 per 10 fall in pCO2 ± 2</td></tr></table>" +
              "<ul><li>Measured HCO3 higher than predicted → concurrent metabolic alkalosis.</li><li>Measured HCO3 lower than predicted → concurrent metabolic acidosis.</li></ul>",
            why: "<p>Numbers to know: acidosis 1 and 4, alkalosis 2 and 4 (each per 10 of pCO2).</p>",
            q: [
              Q("Which pair of numbers goes with respiratory alkalosis compensation (acute, chronic)?", "2 and 4", ["1 and 4", "1 and 2", "0.7 and 1.5"], "HCO3 falls 2 acutely and 4 chronically per 10.")
            ]
          }),
          S(139, "Rule of 4s", {
            why: "<p>Na <b>140</b>, Cl <b>104</b>, HCO3 <b>24</b>, pH <b>7.4</b>, pCO2 <b>40</b>, K <b>4.0</b>, PO4 <b>4.0</b>, albumin <b>4.0</b>.</p>",
            q: [
              Q("By the rule of 4s, what is a normal chloride?", "104", ["94", "114", "140"], "The rule lists Cl 104."),
              Q("By the rule of 4s, what is a normal albumin?", "4.0", ["2.4", "3.0", "5.4"], "Albumin 4.0 is also the anion gap correction anchor.")
            ]
          }),
          S(140, "Further reading: AGMA", {
            html: "<ul><li>Link in the handout: EMCrit Internet Book of Critical Care, AGMA chapter (emcrit.org/ibcc/agma).</li></ul>"
          }),
          S(141, "Example: normal bicarbonate", {
            html: PIC + "<p>A BMP example where the \"CO2\" (bicarbonate) is normal.</p>"
          }),
          S(142, "Example: respiratory acidosis (VBG)", {
            html: PIC + "<p>A VBG example with low pH and high pCO2.</p>"
          }),
          S(143, "Example: metabolic alkalosis on BMP", {
            html: PIC + "<p>BMP examples with a high \"CO2\" (bicarbonate).</p>"
          }),
          S(144, "Example: metabolic acidosis with anion gap", {
            html: PIC + "<p>A BMP with a low \"CO2\" (bicarbonate) and a gap above 12.</p>"
          }),
          S(145, "Further reading: one-page acid-base", {
            html: "<ul><li>Link in the handout: onepagericu.com acid-base page.</li></ul>"
          })
        ],
        review: [
          Q("pH 7.50, pCO2 48, HCO3 36. What is it?", "Metabolic alkalosis with appropriate compensation", ["Respiratory acidosis", "Respiratory alkalosis", "Metabolic acidosis"], "Predicted pCO2 is 48.4."),
          Q("pH 7.10, pCO2 60, HCO3 18. What is it?", "Mixed respiratory and metabolic acidosis", ["Pure respiratory acidosis", "Pure metabolic acidosis", "Metabolic alkalosis"], "CO2 is high and HCO3 is low together."),
          Q("pH 7.40, pCO2 40, HCO3 24, but Na 140, Cl 90. What might be hiding?", "An AGMA balanced by a metabolic alkalosis", ["Nothing, the gas is normal", "Respiratory acidosis", "Only a NAGMA"], "A gap of 26 with normal HCO3 means two offsetting disorders."),
          Q("pH 7.60, pCO2 30, HCO3 29. What is it?", "Mixed respiratory and metabolic alkalosis", ["Pure respiratory alkalosis", "Pure metabolic alkalosis", "Metabolic acidosis"], "CO2 low and HCO3 high both raise pH.")
        ]
      }
    ]
  });
})();
