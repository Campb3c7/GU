/* Sodium Disorders: "Disorders of Sodium and Fluid Balance" (Gulczinski, Tue 12/8), slide by slide. Slide text:
   data/slide-text-sodium-disorders.js (generated from source-material/text/sodium-disorders.md). Pictures: images/na-slides/
   (slide 52's personal photo is blanked). 145 slides in 17 blocks in slide order, labeled by LO. Class questions on the
   slides (8, 23, 25, 51, 58, 68, 108, 117) and the patient cases are answered in the "why" notes; slides 89 and 131 leave
   blanks for class and have html overrides with the answer and an .ss-note. Numbers are tested only where the LOs ask
   (correction rates, sodium bands, osmolality cutoffs, the 3% bolus). Question ids "sodium-disorders|s<slide>|<i>",
   "sodium-disorders|<lo>|r|<i>": only append. */
(function () {
  "use strict";
  var S = SlideStudy.S, Q = SlideStudy.Q;
  var NOTE = "<p class=\"ss-note\">The deck leaves this blank for class; the filled-in answer follows the deck's own slides.</p>";
  var OURS = "<p class=\"ss-note\">The deck gives no answer for this case; this is our read from the deck's rules.</p>";

  SlideStudy.lecture({
    id: "sodium-disorders",
    title: "Sodium Disorders",
    short: "Sodium",
    by: "Gulczinski",
    img: "images/na-slides/slide-{nnn}.webp",
    los: [
      /* ============================================================ 1-16 */
      {
        id: "lo1-compartments", label: "LO 1", title: "Water compartments and the fluid rules",
        objective: "LO 1: Describe the mechanisms by which the body maintains normal fluid, osmolality and volume homeostasis.",
        slides: [
          S(1, "Title: Disorders of Sodium and Fluid Balance", {
            why: "<p>The lecture runs <b>water and volume</b> (compartments, RAAS, ADH, third space) → <b>hypovolemia and hypervolemia</b> → <b>hyponatremia</b> (symptoms, work-up by tonicity and volume, treatment, correction rates, ODS) → <b>hypernatremia</b> → <b>SIADH vs cerebral salt wasting</b> → cases.</p>"
          }),
          S(2, "Water balance: three compartments", {
            pic: "<ul><li>Three boxes sized 1 (intravascular), 3 (interstitial) and 8 (intracellular).</li></ul>",
            why: "<p>Think of boxes <b>1 : 3 : 8</b>. Vessels + interstitium = the <b>extracellular</b> space. Fluid enters or leaves the body only through <b>box 1</b> (the blood: IV, gut, kidney). Every box sits at the <b>same osmolality, about 300</b>.</p>",
            q: [
              Q("What are the relative sizes of the intravascular, interstitial and intracellular compartments?", "1 : 3 : 8", ["1 : 1 : 1", "3 : 1 : 8", "8 : 3 : 1"], "Most body water lives inside cells, a smaller amount sits between cells, and the least is in the vessels, in a ratio of about 1:3:8. That is why fluid given IV spreads out and only a fraction stays in the blood. Remembering the ratio lets you predict where any fluid will end up."),
              Q("Through which compartment can fluid be added or removed?", "The intravascular space", ["The intracellular space", "The interstitial space", "Any compartment directly"], "Everything that enters or leaves the body passes through the blood first: IV fluid, gut absorption, urine and stool. Fluid can only reach the interstitium and cells by crossing out of the vessels. So the intravascular space is the only door in or out.")
            ]
          }),
          S(3, "Water balance: the two membranes", {
            pic: "<ul><li>Green arrow between boxes 1 and 3; blue arrow between boxes 3 and 8.</li></ul>",
            why: "<p>The vessel wall lets <b>water and sodium</b> through (not protein). The cell membrane lets <b>only water</b> through. That is why salt water stays outside cells and free water goes everywhere.</p>",
            q: [
              Q("What can cross the membrane between the vessels and the interstitium?", "Water and sodium", ["Water only", "Sodium only", "Protein and water"], "Capillary walls have pores large enough for water and small solutes like sodium, but too small for proteins like albumin. So water and sodium move freely between plasma and interstitium. Protein stays in the vessels, which is what holds water there."),
              Q("What can cross the cell membrane between ECF and ICF freely?", "Only water", ["Water and sodium", "Sodium only", "Protein"], "Cell membranes let water through easily, but sodium is actively pumped out by the Na-K ATPase. So only water moves freely between ECF and ICF. That is why sodium concentration controls how much water cells hold.")
            ]
          }),
          S(4, "Water balance: volume vs osmolality", {
            pic: "<ul><li>Two dials, Volume and Osmolality, each low-normal-high.</li></ul>",
            why: "<p>Two separate dials. <b>Volume → RAAS</b>. <b>Osmolality → ADH</b>. In extreme volume loss, ADH also defends volume, even at the cost of osmolality (that is how hypovolemic hyponatremia happens).</p>",
            q: [
              Q("Which system is the body's main tool for volume homeostasis?", "RAAS", ["ADH", "Thyroid hormone", "Insulin"], "The renin-angiotensin-aldosterone system controls volume by making the kidney keep or excrete sodium. Water follows sodium, so the ECF expands or shrinks. ADH mainly controls concentration, not volume."),
              Q("Which hormone is the body's main tool for osmolality homeostasis?", "Anti-diuretic hormone", ["Aldosterone", "Renin", "Cortisol"], "ADH adjusts free water: it makes the kidney keep water when osmolality is high and lets water go when it is low. That fixes osmolality and sodium concentration. Aldosterone controls sodium amount, not concentration."),
              Q("When does ADH also defend volume?", "In extreme volume loss", ["Never", "Only in hypernatremia", "Only at night"], "Normally ADH responds to osmolality, but when volume drops severely, survival takes priority. Baroreceptors trigger ADH release even if osmolality is low. That is how severe hypovolemia can cause hyponatremia.")
            ]
          }),
          S(5, "Volume homeostasis: the response to low volume", {
            why: "<p>Fast: <b>tachycardia and vasoconstriction</b> (seconds). Slow: the kidney turns on <b>RAAS over 12-24 hours</b>, and if depletion is severe, <b>ADH</b> from the posterior pituitary.</p>",
            q: [
              Q("What is the immediate response to low intravascular volume?", "Tachycardia and vasoconstriction", ["RAAS activation", "ADH release", "Thirst only"], "Baroreflexes act within seconds by raising heart rate and constricting vessels to keep blood pressure up. Hormonal responses like RAAS take hours. So tachycardia and vasoconstriction come first."),
              Q("How long does the renal response to low volume take?", "12-24 hours", ["Seconds", "1 week", "1 month"], "Aldosterone works by changing gene expression in tubule cells to build more sodium channels and pumps. That takes about 12-24 hours. So the renal response is slow compared with the reflexes.")
            ]
          }),
          S(6, "Tonicity", {
            why: "<p><b>Isotonic</b>: same concentration, no net water movement. <b>Hypertonic</b>: more solute, pulls water in. <b>Hypotonic</b>: less solute, loses water. Water always moves toward the higher solute concentration.</p>",
            q: [
              Q("Two isotonic solutions are separated by a water-permeable membrane. What happens?", "No net water movement", ["Water moves to the left", "Water moves to the right", "Solutes cross"], "Water moves only when there is a difference in solute concentration. Isotonic solutions have the same concentration, so there is no pull either way. There is no net water movement."),
              Q("Which way does water move between a hypotonic and a hypertonic solution?", "Toward the hypertonic solution", ["Toward the hypotonic solution", "It doesn't move", "Both ways equally"], "Water moves from where solutes are dilute to where they are concentrated, to equalize them. That means water moves toward the hypertonic solution. That is the basis of osmosis.")
            ]
          }),
          S(7, "Osmolality and the formula", {
            why: "<p><b>Osm = 2 × Na + BUN/2.8 + glucose/18</b>; it can also be measured. The notes: <b>tonicity = 2 × Na + glucose/18</b>, leaving out BUN because urea crosses cell membranes freely and moves no water.</p>",
            q: [
              Q("Which formula calculates serum osmolality?", "2 × Na + BUN/2.8 + glucose/18", ["Na + K + Cl", "2 × Na + glucose/2.8", "Na/2 + BUN + glucose"], "Sodium is the main extracellular solute, and doubling it accounts for its paired anions like chloride. Urea and glucose are added by converting mg/dL to mmol/L (dividing by 2.8 and 18). That gives calculated osmolality."),
              Q("Why does tonicity leave out BUN?", "Urea crosses cell membranes freely and moves no water", ["BUN is always zero", "BUN is a protein", "BUN is measured separately"], "Urea crosses cell membranes freely, so it is on both sides equally and does not pull water. That makes it an ineffective osmole. Tonicity counts only solutes that stay on one side and move water.")
            ]
          }),
          S(8, "Water balance: drinking water vs saline", {
            pic: "<ul><li>The 1 : 3 : 8 boxes again with two class questions.</li></ul>",
            why: "<p><b>Answers</b>: 1200 mL of <b>water</b> spreads through all three boxes in proportion, so most (8/12) goes into <b>cells</b> and only about 1/12 stays in the vessels. <b>NS or LR</b> stays in the <b>ECF</b> (boxes 1 + 3), because its sodium can't enter cells: about 1/4 stays in the vessels.</p>",
            q: [
              Q("You drink 1200 mL of water. Where does most of it go?", "Into the cells", ["Into the vessels", "Into the interstitium only", "Out in the urine before absorbing"], "Free water has no solute to keep it outside cells, so it spreads into all compartments in proportion to their size. Cells hold about two thirds of body water, so most of it goes into cells. Only a small fraction stays in the vessels."),
              Q("Where does an infused liter of LR go?", "The extracellular space (vessels and interstitium)", ["Mostly into cells", "Only the vessels", "Only the interstitium"], "LR contains sodium at about plasma concentration, and sodium stays outside cells. So LR spreads through the vessels and interstitium but does not enter cells. That is why it expands the ECF.")
            ]
          }),
          S(9, "Normal fluid balance: total body water", {
            why: "<p><b>50-60%</b> of body weight is water, in two compartments: intracellular and extracellular. Fluid in excess of normal in either one is \"<b>third space</b>\" fluid.</p>",
            q: [
              Q("What share of body weight is water?", "50-60%", ["20-30%", "70-80%", "90%"], "Water makes up about 50-60% of body weight. Men tend to be at the higher end because muscle holds more water than fat. Infants have even more."),
              Q("What is 'third space' fluid?", "Fluid in excess of normal volume in a compartment", ["Fluid in the bladder", "Fluid inside cells", "Fluid in the vessels"], "Third space fluid is extra fluid that builds up in a compartment where it does not normally collect, like the belly or pleural space. It is in the body but not in circulation. That is why patients can look overloaded and still have poor perfusion.")
            ]
          }),
          S(10, "Normal fluid balance: the splits and the sensors", {
            why: "<p><b>ICF 2/3, ECF 1/3</b>; ECF is <b>75% interstitial, 25% vascular</b>. Baroreceptors that keep volume: <b>atria, pulmonary vessels, carotids, aortic arch and juxtaglomerular apparatus</b>, plus the kidney.</p>",
            q: [
              Q("What share of total body water is extracellular?", "One third", ["Two thirds", "One quarter", "One half"], "About two thirds of body water is inside cells, and one third is outside. The extracellular part includes plasma and interstitial fluid. That split explains where fluids go."),
              Q("What share of the ECF is interstitial?", "75%", ["25%", "50%", "10%"], "Of the extracellular fluid, about 75% sits in the interstitium and 25% in plasma. That is why only about a quarter of an isotonic infusion stays in the vessels. The rest spreads into tissues."),
              Q("Which structure is NOT a baroreceptor site in the deck?", "The hypothalamic third ventricle", ["The atria", "The carotid sinus", "The juxtaglomerular apparatus"], "Baroreceptors sense pressure and stretch in the atria, carotid sinus, aortic arch and juxtaglomerular apparatus. The hypothalamic third ventricle holds osmoreceptors, which sense concentration. That is why it is not a baroreceptor site.")
            ]
          }),
          S(11, "Hydrostatic vs osmotic pressure", {
            why: "<p><b>Hydrostatic</b> = physical pressure of the contents; <b>pushes water out</b> (or makes walls bulge). <b>Osmotic</b> = chemical pull of molecules; <b>draws water in</b>.</p>",
            q: [
              Q("What does hydrostatic pressure do to water?", "Pushes it out of a compartment", ["Pulls it in", "Locks it in place", "Converts it to vapor"], "Hydrostatic pressure is the physical push of fluid against the walls of its compartment. It forces water out where it can escape. In capillaries, it pushes fluid into tissues."),
              Q("What does osmotic pressure do to water?", "Draws it into a compartment", ["Pushes it out", "Has no effect", "Moves it only into cells"], "Osmotic pressure is the pull created by solutes that cannot leave a compartment. Water moves toward them. In vessels, albumin pulls water back in.")
            ]
          }),
          S(12, "Vasculature vs interstitium", {
            why: "<p><b>Proteins can't cross the vessel pores</b>, so plasma has a high osmotic (oncotic) pressure that <b>keeps water in the vessels</b>. Lose albumin (liver failure, nephrotic syndrome) and water leaks out.</p>",
            q: [
              Q("What keeps water inside the blood vessels?", "Plasma protein's osmotic pressure", ["Plasma sodium", "Hydrostatic pressure", "The cell membrane"], "Proteins like albumin cannot cross capillary pores, so they stay in plasma. Their osmotic (oncotic) pressure pulls water into the vessels. That balances hydrostatic pressure pushing fluid out."),
              Q("A patient loses albumin. What happens to vascular water?", "It leaks into the interstitium", ["It moves into cells", "It stays put", "It is excreted at once"], "Albumin provides most of the oncotic pull that keeps water in the vessels. When it falls, hydrostatic pressure wins and water leaks into the interstitium. That causes edema.")
            ]
          }),
          S(13, "Intracellular vs extracellular", {
            why: "<p>The cell membrane is freely permeable to water, so ICF and ECF are in <b>osmotic equilibrium</b>: same solute concentration on both sides. Water gathers where solute is higher.</p>",
            q: [
              Q("Why do ICF and ECF have the same solute concentration?", "Water crosses the cell membrane freely", ["Sodium crosses freely", "Proteins cross freely", "The kidney equalizes them"], "Because water crosses cell membranes freely, it moves until solute concentrations on both sides are equal. That keeps ICF and ECF in osmotic balance. Sodium and protein do not cross freely.")
            ]
          }),
          S(14, "Fluid balance rules", {
            why: "<p>Three rules to carry through the lecture: <b>sodium stays extracellular</b>; <b>osmotic pressure trumps hydrostatic</b>; <b>the kidney sees any hypoperfusion as volume depletion</b> and retains sodium and water.</p>",
            q: [
              Q("Where is sodium confined?", "The extracellular space", ["The intracellular space", "The vessels only", "The interstitium only"], "The Na-K ATPase pumps sodium out of cells, keeping it in the extracellular space. That makes sodium the main ECF solute. It controls ECF volume."),
              Q("How does the kidney interpret low renal blood flow?", "As volume depletion, so it retains sodium and water", ["As overload, so it dumps salt", "It ignores it", "As high osmolality"], "The kidney cannot tell why blood flow is low, so it assumes the body is volume depleted. It activates RAAS and ADH to retain sodium and water. In heart failure, that worsens overload.")
            ]
          }),
          S(15, "Response to low volume: aldosterone", {
            why: "<p><b>Aldosterone</b> (end of RAAS, adrenal) acts at the <b>distal tubule</b>: reabsorbs <b>sodium</b>, water follows, <b>K⁺ and H⁺ are lost</b>. RAAS and neural paths also stimulate <b>thirst</b>.</p>",
            q: [
              Q("What is lost when aldosterone reabsorbs sodium?", "Potassium and hydrogen", ["Calcium and magnesium", "Glucose", "Free water"], "Aldosterone opens sodium channels in the distal tubule and collecting duct. As sodium moves in, potassium and hydrogen are secreted to balance the charge. That is why high aldosterone causes low potassium and alkalosis."),
              Q("Where is aldosterone produced?", "The adrenal gland", ["The posterior pituitary", "The kidney", "The liver"], "Aldosterone is made in the adrenal cortex. Angiotensin II and high potassium stimulate its release. It is the final step of RAAS.")
            ]
          }),
          S(16, "Response to low volume: ADH", {
            pic: "<ul><li>Loop diagram: ↓ blood volume or ↑ plasma osmolality → osmoreceptors in the hypothalamus → ADH from the posterior pituitary and thirst → kidneys and drinking → ↑ water intake and retention (negative feedback).</li></ul>",
            why: "<p><b>ADH</b> (posterior pituitary) acts at the <b>collecting duct</b> and retains <b>free water only</b>: urine more concentrated, plasma more dilute. It also stimulates thirst.</p>",
            q: [
              Q("What does ADH retain?", "Free water only", ["Sodium and water", "Potassium", "Sodium only"], "ADH inserts water channels (aquaporins) in the collecting duct. Only water moves through them, not sodium. That is why ADH retains free water only."),
              Q("What does ADH do to urine and plasma?", "Urine more concentrated, plasma more dilute", ["Urine more dilute, plasma more concentrated", "Both more dilute", "Both more concentrated"], "ADH moves water from urine back into the blood. That makes urine more concentrated and plasma more dilute. That lowers serum sodium.")
            ]
          })
        ],
        review: [
          Q("A patient gets 1 L of D5W. Roughly how much stays in the vessels?", "About 8%", ["About 25%", "About 100%", "About 50%"], "Dextrose is quickly metabolized, leaving free water. Free water spreads into all compartments by size, so only about 8% stays in the vessels. Most goes into cells."),
          Q("Which hormone acts at the collecting duct and which at the distal tubule?", "ADH at the collecting duct, aldosterone at the distal tubule", ["Aldosterone at the collecting duct, ADH at the proximal tubule", "Both at the loop", "ADH at the glomerulus, aldosterone at the loop"], "ADH acts at the collecting duct to insert water channels. Aldosterone acts at the distal tubule to reabsorb sodium. Each hormone has its own segment."),
          Q("A patient's plasma protein falls sharply. Which rule explains his edema?", "Oncotic pressure holds water in vessels, and it is lost", ["Sodium enters cells", "Hydrostatic pressure rises in cells", "ADH stops"], "Plasma protein provides oncotic pressure that keeps water in the vessels. When it falls, water leaks into tissues. That explains his edema.")
        ]
      },
      /* ============================================================ 17-25 */
      {
        id: "lo2-ecv", label: "LO 1-2", title: "ECV, third spacing, cardiorenal and hepatorenal",
        objective: "LO 1: volume homeostasis and effective circulating volume. LO 2: Describe those situations in which hypovolemia and hypervolemia are likely to occur.",
        slides: [
          S(17, "Volume homeostasis: ECV", {
            why: "<p>Volume control needs <b>working kidneys</b> and <b>afferent sensors</b> (atria, pulmonary vessels, carotid sinus, aortic arch, JGA). They sense fullness and tension in the arteries: the <b>effective circulating volume (ECV)</b>. Usually ECF ≈ ECV.</p>",
            q: [
              Q("What is the effective circulating volume?", "The arterial fullness sensed by the baroreceptors", ["Total body water", "Intracellular volume", "Urine volume per day"], "Effective circulating volume is how full the arteries feel to the baroreceptors. It is what the body uses to decide whether to retain fluid. It can be low even when total body fluid is high."),
              Q("Normally, how do ECF and ECV relate?", "They correlate closely", ["ECV is always higher", "They are unrelated", "ECF is always zero"], "In healthy people, more extracellular fluid means fuller arteries. ECF and ECV rise and fall together. Only diseases that move fluid out of the arteries separate them.")
            ]
          }),
          S(18, "Volume homeostasis: when ECV falls below ECF", {
            why: "<p>In <b>low cardiac output</b> or <b>low oncotic pressure</b>, ECV is much lower than ECF because fluid is hidden in the <b>third space</b>: pleural space (<b>effusions</b>), peritoneum (<b>ascites</b>), tissues (<b>edema, anasarca</b>).</p>",
            q: [
              Q("Which two problems make ECV much lower than ECF?", "Low cardiac output and low oncotic pressure", ["High cardiac output and high albumin", "Dehydration and diarrhea", "SIADH and polydipsia"], "Low cardiac output leaves arteries underfilled, and low oncotic pressure lets fluid leak out of vessels. Both push fluid into the third space, so ECV falls while total ECF rises. The kidney then retains more fluid."),
              Q("Fluid hidden in the peritoneal space is called what?", "Ascites", ["Pleural effusion", "Anasarca", "Edema"], "Fluid in the peritoneal cavity is ascites. It is a classic third space, often from cirrhosis. Pleural effusion is in the chest.")
            ]
          }),
          S(19, "Third spacing: cirrhosis", {
            why: "<p>Cirrhosis/ESLD: the liver makes too little <b>plasma protein</b> → <b>low oncotic pressure</b>; fibrosis congests the <b>portal vein</b> → <b>high hydrostatic pressure</b>. Both push fluid out.</p>",
            q: [
              Q("Which two forces third-space fluid in cirrhosis?", "Low oncotic pressure and high portal hydrostatic pressure", ["High oncotic and low hydrostatic pressure", "High sodium and low potassium", "Low ADH and low renin"], "In cirrhosis, the liver makes less albumin, lowering oncotic pressure, and scarring raises portal venous pressure. Both push fluid out of vessels into the belly. That causes ascites.")
            ]
          }),
          S(20, "Third spacing: HFrEF and nephrotic syndrome", {
            why: "<p><b>HFrEF</b>: weak muscle → congestion → <b>high hydrostatic pressure</b>; fluid is offloaded into the third space. <b>Nephrotic syndrome</b>: proteins lost in urine faster than made → <b>low oncotic pressure</b>.</p>",
            q: [
              Q("How does HFrEF third-space fluid?", "Congestion raises hydrostatic pressure", ["Albumin is lost in the urine", "The liver stops making protein", "Capillaries become leaky from sepsis"], "A weak heart cannot pump blood forward, so it backs up in the veins. That raises hydrostatic pressure and pushes fluid out of capillaries. That causes edema and effusions."),
              Q("How does nephrotic syndrome third-space fluid?", "Protein lost in urine lowers oncotic pressure", ["Congestion raises hydrostatic pressure", "Too much sodium intake", "ADH excess"], "Nephrotic syndrome leaks albumin into the urine. Low albumin lowers oncotic pressure, so water leaves the vessels. That causes edema.")
            ]
          }),
          S(21, "The kidney makes it worse", {
            why: "<p>In these diseases the kidney's response to a <b>low ECV</b> (retain sodium and water) <b>worsens the primary disease</b>: <b>cardiorenal</b> or <b>hepatorenal syndrome</b>.</p>",
            q: [
              Q("Why does the kidney worsen heart failure and cirrhosis?", "It retains sodium and water in response to the low ECV", ["It wastes sodium", "It stops making renin", "It makes too much urine"], "In heart failure and cirrhosis, the kidney senses low ECV and retains sodium and water. That extra fluid ends up in the third space, worsening edema and ascites. The kidney's response worsens the disease.")
            ]
          }),
          S(22, "Cardiorenal syndrome: the story", {
            why: "<p>HFrEF can't squeeze → blood pools → high vascular hydrostatic pressure → the body hides fluid in the third space.</p>",
            q: [
              Q("In HFrEF, why does fluid move into the third space?", "Pooled blood raises vascular hydrostatic pressure", ["Albumin falls", "Sodium enters cells", "The kidney loses water"], "In HFrEF, the weak heart cannot pump blood forward, so blood pools in the veins. That raises hydrostatic pressure and pushes fluid into tissues. Albumin is normal.")
            ]
          }),
          S(23, "Cardiorenal syndrome: what do the kidneys see?", {
            why: "<p><b>Answer</b>: the kidneys see <b>low perfusion</b> (low cardiac output, low ECV) and read it as <b>volume depletion</b> → RAAS and ADH → retain more salt and water → more congestion. A vicious cycle (slide 24).</p>",
            q: [
              Q("In heart failure, what do the kidneys 'see'?", "Low perfusion, read as volume depletion", ["Volume overload", "High osmolality", "Normal perfusion"], "In heart failure, the kidneys get low blood flow from poor cardiac output. They interpret it as volume depletion and activate RAAS and ADH. That makes them retain more fluid.")
            ]
          }),
          S(24, "The cardiorenal syndrome of heart failure", {
            pic: "<ul><li>Cycle: decreased cardiac performance → decreased cardiac output → neurohormonal activation → diminished blood flow → decreased renal perfusion → impaired renal function → increased water and Na⁺ retention → back to decreased cardiac performance.</li></ul>",
            why: "<p>Every step feeds the next: low output → neurohormones (RAAS, ADH, sympathetic) → low renal flow → retention → a more congested, weaker heart.</p>",
            q: [
              Q("In the cardiorenal cycle, what follows impaired renal function?", "Increased water and sodium retention", ["Increased cardiac output", "Decreased neurohormones", "Polyuria"], "When renal function is impaired by low perfusion, the kidney retains more sodium and water. That adds more fluid to the failing heart. The cycle continues.")
            ]
          }),
          S(25, "Hepatorenal syndrome", {
            why: "<p>Failing liver → too little albumin → low oncotic pressure → fluid into the third space. <b>Answer</b>: the kidneys see a <b>low ECV</b> → retain sodium and water → more ascites and edema (and eventually renal failure).</p>",
            q: [
              Q("In hepatorenal syndrome, what starts the cycle?", "Low albumin lowering vascular oncotic pressure", ["High cardiac output", "Excess urine", "Hypernatremia"], "In cirrhosis, the liver makes less albumin, lowering oncotic pressure. Fluid leaks out of vessels into the belly. That starts the hepatorenal cycle."),
              Q("What do the kidneys see in cirrhosis with ascites?", "Low effective circulating volume", ["High effective circulating volume", "Normal volume", "High osmolality"], "Ascites is fluid outside the vessels, so the arteries feel underfilled. The kidneys see low effective circulating volume and retain sodium and water. That worsens ascites.")
            ]
          })
        ],
        review: [
          Q("A patient has anasarca and pleural effusions yet his kidneys retain salt avidly. Which statement explains it?", "His ECV is low even though his ECF is high", ["His ECF is low", "His aldosterone is suppressed", "His kidneys sense overload"], "His fluid is in the third space, so the arteries feel empty even though total ECF is high. The kidneys see low ECV and retain salt. That explains the paradox."),
          Q("Which pairing of disease and main third-spacing force is correct?", "Nephrotic syndrome: low oncotic pressure", ["HFrEF: low oncotic pressure", "Cirrhosis: high oncotic pressure", "Nephrotic syndrome: high hydrostatic pressure"], "Nephrotic syndrome loses albumin in the urine, lowering oncotic pressure. That is its main third-spacing force. HFrEF is driven by high hydrostatic pressure."),
          Q("What is the end result of the cardiorenal cycle?", "More congestion and a weaker heart", ["A stronger heart", "Polyuria and hypovolemia", "Normal renal function"], "The kidney keeps retaining fluid, which overloads the failing heart further. That causes more congestion and a weaker heart. It is a vicious cycle.")
        ]
      },
      /* ============================================================ 26-29 */
      {
        id: "lo1-osm", label: "LO 1", title: "How osmolality is regulated",
        objective: "LO 1: Describe the mechanisms by which the body maintains normal fluid, osmolality and volume homeostasis.",
        slides: [
          S(26, "Plasma osmolality homeostasis", {
            why: "<p>Osmolality stays in a <b>narrow range</b>. Because water crosses cell membranes freely, ECF osmolality changes <b>change cell volume</b>. Sodium is the main ECF cation, so osmolality disorders show up as <b>abnormal sodium</b>.</p>",
            q: [
              Q("Why do disorders of osmolality show up as abnormal sodium?", "Sodium is the main extracellular cation", ["Sodium is inside cells", "Sodium is a protein", "Sodium sets ADH directly"], "Sodium and its anions make up most of the solutes in the ECF. When osmolality changes, sodium concentration changes with it. That is why osmolality disorders show up as abnormal sodium."),
              Q("What does a change in ECF osmolality do to cells?", "Changes their volume", ["Nothing", "Changes their DNA", "Changes only their sodium"], "Water moves across cell membranes to match osmolality. If ECF osmolality rises, water leaves cells and they shrink; if it falls, water enters and they swell. That changes cell volume.")
            ]
          }),
          S(27, "Calculated osmolality and the osmolar gap", {
            why: "<p>The calculated osmolality is accurate <b>unless an extra osmotically active substance</b> is present (glucose, <b>methanol, ethylene glycol</b>). The <b>osmolar gap</b> (measured − calculated) approximates the toxin's concentration.</p>",
            q: [
              Q("What does an osmolar gap estimate?", "The concentration of an unmeasured osmotically active toxin", ["Sodium deficit", "Free water deficit", "Kidney function"], "The osmolar gap is the difference between measured and calculated osmolality. It reflects osmotically active substances the formula does not count, like toxic alcohols. That helps detect poisoning."),
              Q("Which toxin raises the osmolar gap?", "Ethylene glycol", ["Acetaminophen", "Aspirin in small doses", "Digoxin"], "Ethylene glycol is an osmotically active molecule not included in the osmolality formula. It raises measured osmolality and creates a gap. Acetaminophen and digoxin do not.")
            ]
          }),
          S(28, "Osmolality regulation 1: osmoreceptors", {
            pic: "<ul><li>Graph: plasma ADH stays near zero until osmolality reaches about 280-285, then rises steeply; the thirst threshold is a few mOsm/kg higher than the ADH threshold.</li></ul>",
            why: "<p><b>Osmoreceptors in the third ventricle</b> sense rising osmolality → <b>thirst</b> + <b>ADH</b> from the posterior pituitary. ADH switches on at a lower osmolality than thirst.</p>",
            q: [
              Q("What two things do osmoreceptors trigger when osmolality rises?", "Thirst and ADH release", ["Renin and aldosterone", "ANP and BNP", "Cortisol and insulin"], "When osmolality rises, osmoreceptors trigger thirst to bring in water and ADH release to keep water. Both dilute the blood. Renin and aldosterone control volume."),
              Q("Which turns on first as osmolality rises, ADH or thirst?", "ADH", ["Thirst", "Both at exactly the same point", "Neither"], "ADH is released at a slightly lower osmolality than the threshold for thirst. So the kidney starts saving water before you feel thirsty. Thirst is the backup.")
            ]
          }),
          S(29, "Osmolality regulation 2: baroreceptors", {
            why: "<p><b>Baroreceptors</b> sense low ECF volume. A <b>10% drop</b> releases ADH <b>regardless of osmolality</b>. Once volume or osmolality is restored, ADH and thirst are suppressed.</p>",
            q: [
              Q("What happens to ADH when ECF volume drops 10%?", "It is released regardless of osmolality", ["It is suppressed", "It depends only on sodium", "Nothing"], "When ECF volume drops by about 10%, baroreceptors trigger ADH release regardless of osmolality. Survival takes priority over concentration. That is how hypovolemia causes hyponatremia."),
              Q("What turns ADH and thirst off?", "Restoring volume or osmolality", ["Hyponatremia only", "Sleep", "Aldosterone"], "Once volume or osmolality is restored, the stimulus is gone. ADH and thirst shut off. That prevents overcorrection.")
            ]
          })
        ],
        review: [
          Q("A dehydrated patient's osmolality is 300. Which sensor drives his ADH?", "Osmoreceptors in the third ventricle", ["The juxtaglomerular apparatus", "The adrenal cortex", "The liver"], "An osmolality of 300 is high, which stimulates osmoreceptors in the third ventricle. They trigger ADH release. The juxtaglomerular apparatus senses pressure."),
          Q("A patient bleeds 15% of his volume with osmolality 280. Will ADH rise?", "Yes, volume loss over 10% overrides osmolality", ["No, osmolality is low", "Only if sodium rises", "Only after 1 week"], "A 15% volume loss is above the 10% threshold. Baroreceptors trigger ADH release regardless of osmolality. So ADH will rise."),
          Q("Measured osm 330, calculated 290, normal glucose. What next?", "Suspect a toxic alcohol", ["Diagnose SIADH", "Give 3% saline", "Ignore it"], "A measured osmolality 40 points higher than calculated means an unmeasured osmole is present. With normal glucose, a toxic alcohol like methanol or ethylene glycol is likely. That needs urgent evaluation.")
        ]
      },
      /* ============================================================ 30-39 */
      {
        id: "lo3-4-hypovolemia", label: "LO 3-4", title: "Hypovolemia: who, why and how it looks",
        objective: "LO 3: List the populations most vulnerable to hypovolemia and the signs and symptoms of hypovolemia on exam. LO 4: Recall the etiologies of hypovolemia and classify them by pathophysiologic mechanism.",
        slides: [
          S(30, "Hypovolemia: definition and who", {
            why: "<p>Negative fluid balance → cardiopulmonary and electrolyte changes and <b>altered mental status</b>. Most vulnerable: <b>infants</b>, the <b>very elderly</b>, and people with conditions that predispose to volume loss.</p>",
            q: [
              Q("Which groups are most vulnerable to hypovolemia?", "Infants, the very elderly and people prone to volume loss", ["Teenagers", "Pregnant women only", "Endurance athletes only"], "Infants and the very elderly cannot easily get water on their own or sense thirst well. People prone to volume loss, like those with diarrhea, lose fluid faster. That makes them most vulnerable."),
              Q("Which change is part of the definition of hypovolemia?", "Altered mental status", ["Edema", "Hypertension", "Polyuria always"], "The deck defines hypovolemia as negative fluid balance causing cardiopulmonary, electrolyte and mental status changes. Altered mental status comes from poor brain perfusion. Edema and hypertension are signs of overload.")
            ]
          }),
          S(31, "Hypovolemia etiologies: renal loss", {
            why: "<p><b>Renal water loss</b>: osmotic diuresis (<b>uncontrolled DM</b>, nephrotic syndrome), <b>aggressive diuretics</b>, tubulointerstitial disease (<b>ATN, VUR, obstructive uropathy, analgesic</b>), <b>adrenal insufficiency</b>, <b>nephrogenic DI</b>.</p>",
            q: [
              Q("Which is a renal cause of hypovolemia?", "Nephrogenic diabetes insipidus", ["Vomiting", "Burns", "Odynophagia"], "In nephrogenic diabetes insipidus, the kidney cannot respond to ADH, so it cannot concentrate urine. Large amounts of water are lost. That is a renal cause."),
              Q("How does uncontrolled diabetes cause renal water loss?", "Osmotic diuresis", ["Too much ADH", "Capillary leak", "Low thirst"], "High blood glucose spills into the urine and pulls water with it. That osmotic diuresis causes large urine losses. It leads to hypovolemia.")
            ]
          }),
          S(32, "Hypovolemia etiologies: extra-renal loss and low intake", {
            why: "<p><b>Extra-renal</b>: <b>insensible</b> (fast breathing, sweating, fever, heat) and <b>GI</b> (vomiting, diarrhea, ileostomy). <b>Low intake</b>: nausea, stomatitis/esophagitis/odynophagia, can't sense thirst, can't access fluids.</p>",
            q: [
              Q("Which is an insensible loss?", "Sweating during exertion", ["Vomiting", "Diarrhea", "Polyuria"], "Insensible losses are water lost through the skin and lungs without being noticed. Sweating during exertion is one. Vomiting and diarrhea are GI losses."),
              Q("Which is a decreased-intake cause of hypovolemia?", "Inability to access fluids", ["Ileostomy output", "Fever", "Diuretics"], "Some people cannot get to water because of illness, dementia or disability. That is a decreased-intake cause of hypovolemia. Ileostomy output and fever are losses.")
            ]
          }),
          S(33, "Hypovolemia etiologies: fluid shift", {
            why: "<p><b>Fluid shift</b>: fluid leaves the vessels for a third space or is lost through leaky capillaries: <b>ascites</b>, <b>pleural/pericardial effusions</b>, <b>capillary leak</b> (burns, sepsis, tissue ischemia, acute pancreatitis), <b>GI obstruction</b> (small/large bowel, pyloric).</p>",
            q: [
              Q("Which group are all capillary-leak causes of fluid shift?", "Burns, sepsis, tissue ischemia, acute pancreatitis", ["Vomiting, diarrhea, fever", "Diuretics, DM, DI", "Nausea, odynophagia, dementia"], "Burns, sepsis, tissue ischemia and pancreatitis all damage capillaries. Plasma leaks out into tissues. That shifts fluid out of the vessels."),
              Q("Why does a bowel obstruction cause hypovolemia?", "Fluid pools in the obstructed gut", ["The kidney wastes salt", "ADH falls", "Insensible losses rise"], "In a bowel obstruction, fluid builds up inside the blocked gut. That fluid is in the body but out of circulation. That causes hypovolemia.")
            ]
          }),
          S(34, "Hypovolemia history 1", {
            why: "<p>Ask about <b>intake</b>, <b>urine output</b> (last wet diaper, dark vs dilute, blood), <b>stools</b> (frequency, blood, mucus), <b>emesis</b> (volume, bilious, blood), <b>sick contacts/daycare</b>, and comorbidities (<b>CF, DM, hyperthyroid, CKD</b>).</p>",
            q: [
              Q("What urine output question fits an infant?", "When was the last wet diaper?", ["How many times did he void at night?", "Is there foam in the urine?", "What color is the stool?"], "Infants cannot report urination, so wet diapers show urine output. Asking about the last wet diaper estimates how dehydrated they are. Night voiding is not relevant."),
              Q("Which comorbidity does the deck flag in a hypovolemia history?", "Cystic fibrosis", ["Asthma", "Migraine", "Osteoarthritis"], "Cystic fibrosis causes salty sweat and GI problems, so patients lose salt and water easily. The deck flags it in the history. Asthma and migraine do not.")
            ]
          }),
          S(35, "Hypovolemia history 2", {
            why: "<p>Also: <b>how infant formula is mixed</b>, fever, appetite, <b>weight now vs before</b>, <b>travel</b> (traveler's diarrhea), <b>recent antibiotics</b> (Clostridioides difficile colitis).</p>",
            q: [
              Q("Why ask how infant formula is mixed?", "Wrong water-to-powder ratios cause fluid and sodium problems", ["To check for allergies", "To estimate calories only", "To choose a brand"], "Mixing formula with too much or too little water changes its sodium and water content. That can cause dehydration or sodium disorders in infants. That is why the method matters."),
              Q("Why ask about recent antibiotics in a dehydrated patient?", "To look for C. difficile colitis", ["To check for allergy", "To choose IV fluids", "To check kidney function"], "Antibiotics disrupt gut flora and can lead to Clostridioides difficile colitis. That causes severe diarrhea and dehydration. Asking about them helps find the cause.")
            ]
          }),
          S(36, "Clinical picture of hypovolemia", {
            why: "<p>Mild → moderate → severe: LOC <b>alert → lethargic → obtunded</b>; cap refill <b>&lt; 2 → 2-4 → &gt; 4 s + cool skin</b>; MM tacky → dry → parched; BP <b>normal → orthostatic → low</b>; pulse normal → thready → barely palpable; turgor normal → slow → <b>tenting</b>; urine decreased → <b>oliguria → anuria</b>.</p>",
            q: [
              Q("What is the blood pressure in mild hypovolemia?", "Normal", ["Orthostatic", "Low", "High"], "In mild hypovolemia, heart rate and vasoconstriction keep blood pressure normal. That compensation hides the loss. Blood pressure drops later."),
              Q("What is the pulse like in moderate hypovolemia?", "Thready", ["Normal", "Bounding", "Barely palpable"], "As volume drops, the heart pumps less blood per beat. The pulse becomes weak and thready in moderate hypovolemia. In severe cases, it may be barely palpable."),
              Q("What level of consciousness fits severe hypovolemia?", "Obtunded", ["Alert", "Lethargic", "Hyperalert"], "In severe hypovolemia, the brain gets too little blood flow. Patients become obtunded. Mild cases stay alert.")
            ]
          }),
          S(37, "Hypovolemia in children", {
            why: "<p>Young children, especially <b>infants</b>, are particularly vulnerable: dehydration from GI illness is a leading cause of pediatric admissions and, worldwide, of child deaths. (The numbers aren't in the LOs.)</p>",
            q: [
              Q("What is the main cause of dehydration in children on this slide?", "Diarrheal (GI) illness", ["Burns", "Diabetes insipidus", "Heat stroke"], "GI illness with diarrhea is the main cause of dehydration in children. Children lose fluid quickly and have small reserves. Burns and DI are less common.")
            ]
          }),
          S(38, "Hypovolemia in infants", {
            why: "<p>Infant extras: <b>tears</b> normal → decreased → absent; <b>eyes</b> normal → sunken → very sunken; <b>fontanel</b> normal → depressed → sunken.</p>",
            q: [
              Q("What are an infant's tears in severe dehydration?", "Absent", ["Normal", "Decreased", "Increased"], "In severe dehydration, the body conserves every bit of water. Tears stop being produced. Normal tears suggest mild dehydration."),
              Q("What does the fontanel look like in moderate dehydration?", "Depressed", ["Normal", "Bulging", "Very sunken only in mild"], "The fontanel sits over the brain and its fluid. As volume drops, it sinks. In moderate dehydration it is depressed.")
            ]
          }),
          S(39, "Hypovolemia diagnosis", {
            why: "<p>Mostly <b>history and exam</b>. Labs: <b>hemoconcentration (↑ H&amp;H, ↑ BUN)</b>, possible <b>AKI (↑ Cr)</b>, possible <b>lactic acidosis</b>. Sodium may change depending on whether salty fluid was lost or water intake fell.</p>",
            q: [
              Q("How is hypovolemia usually diagnosed?", "History and physical exam", ["CT scan", "Serum osmolality alone", "Urine culture"], "Hypovolemia is recognized by the history of losses and exam findings like tachycardia and dry mucous membranes. Labs support it but are not needed to make the diagnosis. CT and urine culture do not diagnose it."),
              Q("Which lab pattern fits hypovolemia?", "High H&H and BUN, possibly high creatinine", ["Low H&H and low BUN", "Low creatinine", "High albumin only"], "When the body loses water, the same red cells and urea sit in less plasma, so hemoglobin, hematocrit and BUN rise (hemoconcentration). Low kidney perfusion then lowers GFR, so creatinine may rise as a prerenal AKI. Low H&H or low BUN would point the other way.")
            ]
          })
        ],
        review: [
          Q("A 2-year-old with diarrhea is alert, slightly tachycardic, with tacky membranes and cap refill under 2 seconds. How dehydrated?", "Mild", ["Moderate", "Severe", "Not at all"], "This child is alert, has only slight tachycardia, tacky (not dry) membranes and capillary refill under 2 seconds. Every finding falls in the mild column, because compensation is still working. Lethargy, dry membranes or slow refill would mean moderate or severe."),
          Q("A patient with sepsis is edematous but hypotensive. Which hypovolemia mechanism?", "Fluid shift from capillary leak", ["Renal loss", "Decreased intake", "Insensible loss"], "Sepsis damages capillary walls so plasma leaks into the tissues. The patient gains edema but the vessels are underfilled, so blood pressure falls. That is a fluid shift, not a renal or intake problem."),
          Q("A man with Addison's disease is orthostatic and making normal amounts of urine. Which mechanism?", "Renal loss", ["GI loss", "Fluid shift", "Insensible loss"], "Addison's disease means no aldosterone, so the kidney cannot hold onto sodium and water follows it out. He keeps making normal urine even while volume depleted, which is inappropriate. That is a renal loss.")
        ]
      },
      /* ============================================================ 40-42 */
      {
        id: "lo5-treat-hypo", label: "LO 5", title: "Treating hypovolemia: oral and IV fluids",
        objective: "LO 5: Describe the treatment of hypovolemia.",
        slides: [
          S(40, "Hypovolemia treatment", {
            why: "<p><b>Fluid replacement</b> is the mainstay. <b>Oral rehydration solutions</b> (Pedialyte, Infalyte, Rehydralyte) are best. Ginger ale, apple juice, chicken broth: <b>too much carbohydrate, too little sodium</b>. Hospitalized: <b>isotonic IV fluid</b>.</p>",
            q: [
              Q("Which fluid is best for oral rehydration?", "An oral rehydration solution like Pedialyte", ["Ginger ale", "Apple juice", "Plain water only"], "Oral rehydration solutions have a balanced amount of sodium and glucose. Glucose and sodium are absorbed together in the gut, pulling water with them. Plain water or juice lack enough sodium and can worsen hyponatremia."),
              Q("Why is chicken broth a poor rehydration fluid on this slide?", "Most clear liquids have too much carbohydrate and too little sodium for rehydration", ["It has no water", "It contains potassium", "It is hypotonic in protein"], "The deck notes that most traditional clear liquids have too much carbohydrate and too little sodium for proper rehydration. Excess sugar can worsen diarrhea by pulling water into the gut. An ORS has the right balance.")
            ]
          }),
          S(41, "IV solutions", {
            why: "<p><b>NS</b>: Na 154, Cl 154, osm 310, 25% stays intravascular. <b>LR</b>: Na 130, Cl 109, K 4, osm 275, 25%. <b>D5W</b>: dextrose metabolized at once = free water, <b>8.3%</b> stays. Also D5 ½NS and D5 NS.</p>",
            q: [
              Q("Which fluid has sodium 130, chloride 109 and potassium 4?", "Lactated Ringer's", ["0.9% NS", "D5W", "3% saline"], "Lactated Ringer's has sodium 130, chloride 109 and potassium 4, closer to plasma than normal saline. Normal saline has 154 of both sodium and chloride. D5W has no electrolytes."),
              Q("Why does D5W behave like free water?", "Its dextrose is metabolized right away", ["It has 154 of sodium", "It is a colloid", "It stays in the vessels"], "D5W contains glucose dissolved in water. The glucose is quickly taken into cells and metabolized, leaving only water behind. So it acts like free water."),
              Q("What share of a D5W bolus stays in the vessels?", "About 8%", ["About 25%", "100%", "About 50%"], "Once its glucose is used, D5W is free water, which spreads into all compartments by size. Only about 8% stays in the vessels. That is why it does not help low blood pressure.")
            ]
          }),
          S(42, "IV fluid choice in hypovolemia", {
            why: "<p><b>Hypotensive</b> → <b>0.9% NS or LR</b>; they stay 100% extracellular. (The slide calls LR a colloid; it is a crystalloid, standard teaching.) <b>Normal sodium and normo- or hypertensive</b> → the kidney is perfused; don't add extracellular load → give a <b>hypotonic</b> fluid.</p>",
            q: [
              Q("Which fluid fits a hypotensive hypovolemic patient?", "0.9% NS or LR", ["D5W", "Half NS", "Free water by tube"], "Isotonic fluids like NS and LR contain sodium, which keeps them in the extracellular space. That expands the vessels and raises blood pressure. D5W and half NS would spread into cells."),
              Q("Which fluid fits a dehydrated patient with normal sodium and normal BP?", "A hypotonic fluid", ["NS bolus", "3% saline", "Albumin"], "A dehydrated patient with normal sodium and blood pressure has lost mostly water. A hypotonic fluid replaces water without adding extra salt. A saline bolus is for hypotension.")
            ]
          })
        ],
        review: [
          Q("A 30-year-old with gastroenteritis can keep fluids down and has normal vitals. What do you recommend?", "An oral rehydration solution", ["IV NS", "Apple juice", "Fluid restriction"], "Mild hypovolemia from gastroenteritis can be treated by mouth if the patient can keep fluids down. An oral rehydration solution replaces water and sodium. IV fluids are not needed."),
          Q("A trauma patient is hypotensive. Which IV fluid stays in the extracellular space?", "Lactated Ringer's", ["D5W", "Half normal saline", "D5 ½NS"], "Lactated Ringer's is isotonic, so it stays in the extracellular space and expands the vessels. That raises blood pressure. D5W and half saline would move into cells."),
          Q("Which IV fluid would worsen a low serum sodium if given in large amounts?", "D5W", ["0.9% NS", "Lactated Ringer's", "3% saline"], "D5W becomes free water once the glucose is used. Large amounts dilute serum sodium further. NS and LR contain sodium.")
        ]
      },
      /* ============================================================ 43-48 */
      {
        id: "lo2-hyper", label: "LO 2", title: "Hypervolemia",
        objective: "LO 2: Describe those situations in which hypovolemia and hypervolemia are likely to occur.",
        slides: [
          S(43, "Hypervolemia in a healthy person", {
            why: "<p>Intake &gt; excretion → net gain of sodium and/or water. Healthy people handle it: <b>widespread vasodilation</b> and <b>more urine</b>.</p>",
            q: [
              Q("How does a healthy person respond to hypervolemia?", "Vasodilation and increased urine output", ["Third-spacing", "RAAS activation", "Oliguria"], "A healthy person with extra fluid stretches the atria, which release natriuretic peptides and suppress RAAS and ADH. Vessels dilate and the kidneys excrete the excess as urine. Healthy people do not third-space.")
            ]
          }),
          S(44, "Hypervolemia in vulnerable patients", {
            why: "<p>First BP and ECV rise; with a big load or disease, fluid third-spaces. Vulnerable: <b>HFrEF, nephrotic syndrome, cirrhosis</b>, <b>oliguric AKI or glomerulonephritis</b>, <b>later-stage CKD</b>, <b>primary hyperaldosteronism or Cushing's</b>.</p>",
            q: [
              Q("Which patients are vulnerable to hypervolemia?", "HFrEF, cirrhosis, nephrotic syndrome, late CKD, oliguric AKI", ["Healthy marathoners", "Infants with diarrhea", "Patients with DI"], "In HFrEF, cirrhosis, nephrotic syndrome, late CKD and oliguric AKI, the body cannot excrete extra fluid or hold it in the vessels. That makes them vulnerable to hypervolemia. Healthy people excrete it."),
              Q("Which adrenal disorder causes hypervolemia?", "Primary hyperaldosteronism", ["Addison's disease", "Pheochromocytoma", "Adrenal insufficiency"], "Primary hyperaldosteronism means too much aldosterone, so the kidney retains sodium and water. That expands volume and raises blood pressure. Addison's causes hypovolemia.")
            ]
          }),
          S(45, "When third spacing happens", {
            why: "<p>Fluid shifts out from <b>high capillary hydrostatic pressure</b> or <b>low oncotic pressure</b>. The threshold is <b>lowest when ECV is already low</b>: HFrEF, nephrotic syndrome, cirrhosis.</p>",
            q: [
              Q("Who third-spaces at the lowest threshold?", "Patients with a low ECV: HFrEF, nephrotic syndrome, cirrhosis", ["Patients with high ECV", "Healthy adults", "Patients with hypernatremia"], "Patients with low ECV already have fluid leaking out of their vessels from high hydrostatic or low oncotic pressure. Extra fluid quickly moves into the third space. Healthy adults can handle more.")
            ]
          }),
          S(46, "Hypervolemic but intravascularly dry", {
            why: "<p>The patient is <b>hypervolemic but intravascularly dry</b>. The kidney sees hypovolemia → <b>RAAS</b> → more sodium and water retained → more third-spacing → the cycle repeats.</p>",
            q: [
              Q("How can a patient be hypervolemic yet intravascularly dry?", "Excess fluid is in the third space while the arteries are underfilled", ["Total body water is low", "The kidney wastes salt", "The heart is too strong"], "In these patients, excess fluid sits in the tissues and body cavities while the arteries are underfilled. The kidney senses low ECV and retains more fluid. So they are overloaded yet intravascularly dry.")
            ]
          }),
          S(47, "Hypervolemia treatment", {
            why: "<p>Mainstays: <b>sodium restriction 2 g/day</b>, <b>diuretics</b>, <b>volume restriction 1200-1800 mL/day</b> from all sources. All diuretics block tubular sodium reabsorption → natriuresis → water follows.</p>",
            q: [
              Q("What daily sodium limit does the deck use for hypervolemia?", "2 grams", ["10 grams", "500 mg", "No limit"], "The deck uses a 2 gram daily sodium limit for hypervolemia. Less sodium means less water retained. That helps reduce edema."),
              Q("How do all diuretics work?", "They block tubular sodium reabsorption so water follows", ["They block ADH only", "They add sodium", "They pull water into cells"], "All diuretics block sodium reabsorption somewhere in the tubule. Water follows sodium into the urine. That reduces volume.")
            ]
          }),
          S(48, "Diuretic sites of action", {
            pic: "<ul><li>Nephron diagram. 1 proximal tubule: acetazolamide (carbonic anhydrase inhibitor, blocks HCO₃⁻ reabsorption, weak). 3 thick ascending limb: bumetanide, furosemide, torsemide, ethacrynic acid (block Na⁺/K⁺/2Cl⁻; the most effective). 4 distal tubule: thiazides (block Na⁺ and Cl⁻; most commonly used). 5 collecting duct: spironolactone (aldosterone antagonist), amiloride and triamterene (block Na⁺ channels); spare K⁺.</li></ul>",
            why: "<p>Loops are the most potent (thick ascending limb). Thiazides are the most used, and they <b>cause hyponatremia</b> (they impair diluting the urine; standard teaching), which is why stopping thiazides is a treatment step later.</p>",
            q: [
              Q("Where do loop diuretics act?", "The thick ascending limb of the loop of Henle", ["The proximal tubule", "The collecting duct", "The glomerulus"], "Loop diuretics block the Na-K-2Cl cotransporter in the thick ascending limb. That segment reabsorbs a lot of sodium, so loops are powerful. Thiazides act in the distal tubule."),
              Q("Which diuretics spare potassium?", "Spironolactone, amiloride and triamterene", ["Furosemide and bumetanide", "Thiazides", "Acetazolamide"], "Spironolactone blocks aldosterone, and amiloride and triamterene block sodium channels in the collecting duct. That reduces potassium secretion. Loops and thiazides cause potassium loss.")
            ]
          })
        ],
        review: [
          Q("A woman with nephrotic syndrome has anasarca. Which plan fits her volume?", "2 g sodium diet, diuretic and fluid restriction", ["IV NS", "Salt tablets", "D5W"], "Anasarca from nephrotic syndrome is hypervolemia. A 2 g sodium diet, diuretics and fluid restriction remove salt and water. IV saline or salt tablets would worsen it."),
          Q("A healthy man drinks 3 extra liters at a party. What happens?", "He vasodilates and makes more urine", ["He develops ascites", "His RAAS turns on", "He becomes hypervolemic with edema"], "A healthy man's heart and kidneys handle extra fluid easily. He vasodilates and makes more urine. He will not develop edema."),
          Q("Why does a cirrhotic keep reaccumulating ascites even on a salt limit?", "His low ECV keeps RAAS on", ["His aldosterone is low", "He has too much albumin", "His ADH is suppressed"], "In cirrhosis, low ECV keeps RAAS active, so the kidney keeps retaining sodium and water. Even on a salt limit, fluid builds up again. That is why ascites recurs.")
        ]
      },
      /* ============================================================ 49-55 */
      {
        id: "lo6-symptoms", label: "LO 6", title: "Hyponatremia: symptoms and why",
        objective: "LO 6: Detail the general signs and symptoms of hyponatremia and discuss the pathophysiology by which they occur.",
        slides: [
          S(49, "Hyponatremia: definition", {
            why: "<p>Hyponatremia = serum Na <b>&lt; 135</b> (the slide's \"per dL\" means per liter). It is <b>only a concentration</b>: total body sodium can be low, normal or high; osmolality low, normal or high; volume hypo, eu or hyper.</p>",
            q: [
              Q("What does a low serum sodium tell you about total body sodium?", "Nothing on its own: it can be low, normal or high", ["It is always low", "It is always high", "It is always normal"], "Serum sodium is a concentration, so it depends on both sodium and water. Hyponatremia can happen with low, normal or high total body sodium. Water balance is usually the cause."),
              Q("What volume states can a hyponatremic patient have?", "Hypovolemic, euvolemic or hypervolemic", ["Only hypovolemic", "Only hypervolemic", "Only euvolemic"], "Hyponatremia can occur with hypovolemia, euvolemia or hypervolemia. Each has different causes and treatments. That is why volume status must be assessed.")
            ]
          }),
          S(50, "Pathophysiology: neurons swell", {
            why: "<p>Whatever the cause, symptoms are <b>neurologic</b>: neurons are the most sensitive cells to volume and osmolarity change. Falling sodium → water moves <b>into cells</b> → swelling.</p>",
            q: [
              Q("Which cells are most sensitive to changes in osmolarity?", "Neurons", ["Hepatocytes", "Red cells", "Muscle cells"], "Neurons are very sensitive to changes in osmolality, and the skull limits how much the brain can swell. When sodium falls, water enters brain cells and they swell. That causes neurological symptoms.")
            ]
          }),
          S(51, "Acute hyponatremia symptoms", {
            why: "<p>125-130: nausea, malaise. 115-125: headache, lethargy → confusion. &lt; 115: obtundation, <b>seizures</b>, <b>respiratory arrest</b>. <b>Answer to the slide's question</b>: the other factor is <b>how fast</b> the sodium fell.</p>",
            q: [
              Q("What acute symptoms fit a sodium of 115-125?", "Headache and lethargy worsening to confusion", ["Nausea only", "Seizures and respiratory arrest", "No symptoms"], "At sodium 115-125, brain swelling causes headache and lethargy that worsens to confusion. Milder drops cause nausea, and lower levels cause seizures. The symptoms follow the severity."),
              Q("Besides the sodium level, what shapes the symptoms?", "The speed of the drop", ["The patient's sex only", "The potassium level", "The time of day"], "When sodium drops quickly, the brain has no time to adapt, so swelling is worse. Slow drops let neurons adjust. That is why the speed matters as much as the level.")
            ]
          }),
          S(52, "Pathophysiology: neurons adapt", {
            why: "<p>Edematous neurons work poorly (symptoms), so they <b>adapt</b> to shed the extra volume (next slides). The personal photo on this slide is blanked.</p>",
            q: [
              Q("Why do swollen neurons cause symptoms?", "Edematous neurons don't work well", ["They release sodium", "They die instantly", "They stop making ADH"], "Swollen neurons do not work properly. That causes symptoms like confusion and seizures. They do not release sodium.")
            ]
          }),
          S(53, "Cerebral edema and herniation", {
            why: "<p><b>Fatal herniation</b> is the most dreaded complication of acute hyponatremia, almost only in: <b>women and children with acute post-op hyponatremia</b>; <b>hyperacute</b> water intake (<b>psychosis, marathon running, ecstasy</b>); <b>intracranial pathology</b> (brain tumor).</p>",
            q: [
              Q("Which setting carries the herniation risk?", "Acute post-op hyponatremia in women and children", ["Chronic beer potomania", "Hypertonic hyponatremia from glucose", "Mild chronic SIADH in an elder"], "Herniation is reported almost only in acute hyponatremia after surgery, especially in women and children. Their brains swell quickly before adapting. Chronic cases have time to adjust."),
              Q("Which drug is linked to hyperacute hyponatremia and herniation?", "Ecstasy (MDMA)", ["Furosemide", "Lisinopril", "Metformin"], "Ecstasy causes intense thirst and ADH release. Users drink large amounts of water while unable to excrete it. That causes rapid hyponatremia and brain swelling.")
            ]
          }),
          S(54, "CNS adaptation to chronic hyponatremia", {
            why: "<p>1) Swelling pushes <b>extracellular fluid out of the brain into the CSF</b>. 2) Neurons <b>extrude osmolytes</b> (amino acids, carbohydrates). 3) If corrected, <b>reuptake takes time</b>, the root of ODS.</p>",
            q: [
              Q("What do neurons extrude to adapt to hyponatremia?", "Osmolytes such as amino acids and carbohydrates", ["Sodium", "Potassium only", "DNA"], "Neurons pump out osmolytes like amino acids and carbohydrates to lower their internal concentration. Water then leaves the cell and swelling goes down. That is how the brain adapts."),
              Q("What is the first brain adaptation to hyponatremia?", "Extracellular fluid is pushed into the CSF", ["Neurons take up sodium", "The skull expands", "ADH is suppressed"], "The first adaptation is that brain swelling pushes extracellular fluid into the CSF. That makes some room in the skull. Later, neurons lose osmolytes.")
            ]
          }),
          S(55, "Chronic hyponatremia symptoms", {
            why: "<p>Gradual hyponatremia is often \"<b>asymptomatic</b>\", even at <b>115-120</b>. Symptoms, if any: <b>gait disturbance, forgetfulness, dizziness, weakness, malaise, cramps</b>. Correcting it still improves mental function.</p>",
            q: [
              Q("Which symptoms fit chronic hyponatremia?", "Gait disturbance, forgetfulness, cramps", ["Seizures and coma", "Fever and rash", "Polyuria"], "In chronic hyponatremia, the brain has adapted, so symptoms are subtle. Gait problems, forgetfulness and cramps are typical. Seizures are more common in acute cases."),
              Q("Is correcting 'asymptomatic' chronic hyponatremia worthwhile?", "Yes, mental function improves", ["No, it never matters", "Only if Na is below 100", "Only in children"], "Even mild chronic hyponatremia dulls thinking and raises fall risk. Correcting it improves mental function. That is why it is worth treating.")
            ]
          })
        ],
        review: [
          Q("An elderly woman with Na 118 for months is mildly forgetful and unsteady. Why so few symptoms?", "Her brain has adapted by losing osmolytes", ["Her sodium is falsely low", "Elders don't get cerebral edema", "Her potassium protects her"], "Her sodium fell slowly over months, so her brain adapted by losing osmolytes. That limits swelling. That is why she has few symptoms."),
          Q("A teen at a rave drinks water for hours and seizes; Na 120. Why is this dangerous?", "Hyperacute hyponatremia risks herniation", ["It is chronic", "It is hypertonic", "Her ADH is suppressed"], "Drinking large amounts of water at a rave drops sodium very quickly. The brain has no time to adapt, so it swells and can herniate. That is why this is dangerous."),
          Q("What are the main symptoms of hyponatremia from any cause?", "Neurologic", ["Cardiac", "Renal", "Dermatologic"], "Low sodium makes water enter brain cells, which swell. That causes neurological symptoms from any cause. Cardiac and renal symptoms are not the main ones.")
        ]
      },
      /* ============================================================ 56-67 */
      {
        id: "lo7-9-workup", label: "LO 7, 9", title: "Work-up; hypertonic and isotonic hyponatremia",
        objective: "LO 7: Review the diagnostic work-up of hyponatremia and describe the sodium level, total body sodium, and effective circulating volume of isotonic, hypotonic, and hypertonic hyponatremia. LO 9: Discuss the pathophysiology of the etiologies causing hypertonic and isotonic hyponatremia.",
        slides: [
          S(56, "Diagnostic approach: history and labs", {
            why: "<p><b>Most hyponatremia is a water imbalance, not a sodium imbalance.</b> History: weight now vs baseline, fluid intake, urine output, thirst. Labs: serum electrolytes and osmolality, <b>urine sodium and osmolality</b>.</p>",
            q: [
              Q("Most hyponatremia results from an imbalance of what?", "Water", ["Sodium", "Potassium", "Glucose"], "Most hyponatremia comes from having too much water relative to sodium. The kidney retains water or intake exceeds excretion. That dilutes sodium."),
              Q("Which history items matter in hyponatremia?", "Weight now vs baseline, fluid intake, urine output, thirst", ["Family history of cancer", "Immunizations", "Allergies only"], "Weight change, fluid intake, urine output and thirst show whether water is coming in or staying in. That helps find the cause. Family history and immunizations do not.")
            ]
          }),
          S(57, "The four labs and their normals", {
            why: "<p>Serum Na <b>135-145</b> · serum osm <b>280-295</b> · urine Na <b>about 20</b> · urine osm <b>50-1200</b>.</p>",
            q: [
              Q("What is a normal urine sodium on this slide?", "About 20 mEq/L", ["135-145 mEq/L", "Zero", "About 100 mEq/L"], "The deck gives about 20 mEq/L as normal urine sodium. It varies with diet and volume. Low values suggest the kidney is holding onto sodium."),
              Q("What is the normal range of urine osmolality?", "50-1200 mOsm/kg", ["280-295", "135-145", "300-310"], "The kidney can make urine as dilute as 50 or as concentrated as 1200 mOsm/kg. That range lets it keep water balance. 280-295 is serum osmolality.")
            ]
          }),
          S(58, "What each lab tells you", {
            why: "<p>Serum Na diagnoses; serum osm <b>narrows the differential</b>; urine Na and osm show the urine's chemistry (dilute or concentrated? sodium there?). <b>Answer</b>: in hyponatremia the body should make <b>maximally dilute urine with little sodium</b> to shed free water.</p>",
            q: [
              Q("What should a healthy kidney do when the sodium is low?", "Make maximally dilute urine", ["Make concentrated urine", "Retain all water", "Stop making urine"], "When sodium is low, ADH should shut off so the kidney excretes free water. That makes urine maximally dilute and raises sodium. Concentrated urine means ADH is still active."),
              Q("Which lab narrows the hyponatremia differential first?", "Serum osmolality", ["Serum potassium", "Urine culture", "Hemoglobin"], "Serum osmolality sorts hyponatremia into hypertonic, isotonic or hypotonic. That narrows the causes. Potassium and hemoglobin do not.")
            ]
          }),
          S(59, "Two steps, then a third", {
            why: "<p>Step 2: is serum osm <b>hypertonic, isotonic or hypotonic</b>? Step 3, for <b>hypotonic only</b>: assess <b>volume status</b>.</p>",
            q: [
              Q("In which hyponatremia must you assess volume status?", "Hypotonic", ["Hypertonic", "Isotonic", "All three equally"], "In hypotonic hyponatremia, volume status separates the causes into hypovolemic, euvolemic and hypervolemic. Hypertonic and isotonic types have other causes. That is why volume is assessed there.")
            ]
          }),
          S(60, "The hyponatremia algorithm", {
            pic: "<ul><li>Hyponatremia → serum osmolality. Normal (280-295): isotonic (hyperproteinemia; hyperlipidemia: chylomicrons, triglycerides). High (&gt; 295): hypertonic (hyperglycemia; mannitol, sorbitol, glycerol, maltose; radiocontrast). Low (&lt; 280): hypotonic → volume status.</li><li>Hypovolemic: UNa &lt; 10 = extrarenal salt loss (dehydration, diarrhea, vomiting); UNa &gt; 20 = renal salt loss (diuretics, ACE inhibitors, nephropathies, mineralocorticoid deficiency, cerebral salt wasting).</li><li>Euvolemic: SIADH, postoperative, hypothyroidism, psychogenic polydipsia, beer potomania, idiosyncratic drug reaction (thiazides, ACE inhibitors), endurance exercise, adrenocorticotropin deficiency.</li><li>Hypervolemic (edematous states): heart failure, liver disease, nephrotic syndrome (rare), advanced kidney disease.</li></ul>",
            why: "<p>Memorize this tree: <b>osm first</b>, then <b>volume</b>, then <b>urine Na</b> for the hypovolemic branch (&lt; 10 gut, &gt; 20 kidney).</p>",
            q: [
              Q("In hypovolemic hyponatremia, what does a urine Na under 10 mean?", "Extrarenal salt loss", ["Renal salt loss", "SIADH", "Hypervolemia"], "In hypovolemic hyponatremia, a urine sodium under 10 means the kidney is holding onto salt. So the loss is outside the kidney, like vomiting or diarrhea. Renal losses would have high urine sodium."),
              Q("In hypovolemic hyponatremia, what does a urine Na over 20 mean?", "Renal salt loss", ["Extrarenal salt loss", "Psychogenic polydipsia", "Pseudohyponatremia"], "In hypovolemic hyponatremia, a urine sodium over 20 means the kidney is losing salt despite low volume. That points to diuretics or adrenal insufficiency. Extrarenal losses have low urine sodium.")
            ]
          }),
          S(61, "Hypertonic hyponatremia", {
            why: "<p>Serum osm <b>&gt; 295</b>, Na &lt; 135. A <b>dilutional</b> hyponatremia: an osmotically active solute (<b>glucose, mannitol</b>) in the vessels pulls <b>free water out of cells</b>.</p>",
            q: [
              Q("How does hyperglycemia lower the sodium?", "Glucose pulls water out of cells and dilutes the sodium", ["Glucose causes renal salt loss", "Glucose raises ADH", "Glucose binds sodium"], "High glucose pulls water out of cells into the blood. That extra water dilutes the sodium. Total body sodium is unchanged.")
            ]
          }),
          S(62, "Hypertonic hyponatremia: correction", {
            why: "<p>The water shift dilutes a constant amount of sodium. <b>Corrected Na = Na + 2 × (glucose − 100)/100</b>. Treat the cause (lower the glucose).</p>",
            q: [
              Q("By how much does each 100 mg/dL of glucose above 100 lower the sodium?", "About 2 mEq/L", ["About 10 mEq/L", "About 0.5 mEq/L", "About 5 mEq/L"], "The deck uses a correction of about 2 mEq/L of sodium for every 100 mg/dL of glucose above 100. That estimates what sodium will be once glucose is normal. It helps decide if there is real hyponatremia.")
            ]
          }),
          S(63, "Hypertonic hyponatremia case: Hugh", {
            why: "<p><b>Hugh</b>: type 2 DM, glucose 400, β-hydroxybutyrate negative (not DKA), bicarb 20, Na 130. Corrected Na = 130 + 2 × (400 − 100)/100 = <b>136</b>: normal. <b>Treat the hyperglycemia</b>; the sodium will follow.</p>",
            q: [
              Q("Hugh has glucose 400 and Na 130. What is his corrected sodium?", "136", ["130", "122", "142"], "His glucose is 300 above 100, so add 2 times 3 to his sodium. 130 plus 6 is 136. That is normal."),
              Q("What does Hugh's sodium need?", "Nothing beyond treating his glucose", ["3% saline", "Fluid restriction", "Salt tablets"], "His corrected sodium is normal, so the low reading is from glucose pulling water into the blood. Treating his glucose will fix it. He does not need saline or restriction.")
            ]
          }),
          S(64, "Isotonic hyponatremia", {
            why: "<p>Serum osm <b>280-295</b>, Na &lt; 135. Most commonly: absorbing large amounts of <b>iso-osmolar, sodium-free irrigating fluid</b> in the OR: <b>TURP</b>/bladder surgery, <b>hysteroscopy</b>, <b>laparoscopy</b>.</p>",
            q: [
              Q("Which procedure is a classic cause of isotonic hyponatremia?", "TURP", ["Appendectomy", "Tonsillectomy", "Cataract surgery"], "TURP uses large volumes of irrigation fluid without sodium. Some is absorbed into the blood, diluting sodium. That causes isotonic hyponatremia.")
            ]
          }),
          S(65, "Isotonic hyponatremia: irrigation fluids", {
            why: "<p>The fluids contain <b>glycine or sorbitol</b> and are <b>non-conducting</b> (safe with electrocautery) but have almost <b>no sodium</b>. Uncommon because surgeons know the risk. Treatment: <b>0.9% NS</b> to flush out the excess water.</p>",
            q: [
              Q("What is in surgical irrigating solutions that causes isotonic hyponatremia?", "Glycine or sorbitol with almost no sodium", ["Normal saline", "Dextrose 50%", "Potassium chloride"], "Irrigation solutions contain glycine or sorbitol, which keep them iso-osmolar but have almost no sodium. When absorbed, they dilute sodium without lowering osmolality. That causes isotonic hyponatremia."),
              Q("What treats isotonic hyponatremia from irrigation fluid?", "0.9% normal saline", ["Fluid restriction", "Tolvaptan", "Urea"], "Normal saline replaces sodium and helps the kidney excrete the extra fluid. That corrects isotonic hyponatremia. Fluid restriction or tolvaptan are not used.")
            ]
          }),
          S(66, "Isotonic hyponatremia case: Ivan", {
            why: "<p><b>Ivan</b>, 70, BPH on Flomax (tamsulosin) and Avodart (dutasteride), has a <b>TURP prolonged</b> by a urethral laceration repair → Na <b>123</b> on POD 1. Long resection = more irrigation absorbed → <b>isotonic hyponatremia</b>; treat with <b>0.9% NS</b>.</p>",
            q: [
              Q("Why did Ivan's sodium fall after his TURP?", "The prolonged surgery absorbed more sodium-free irrigation fluid", ["Tamsulosin caused SIADH", "He drank too much beer", "His kidneys wasted sodium"], "The longer the TURP, the more irrigation fluid is absorbed. That fluid has almost no sodium, so it dilutes his sodium. Tamsulosin does not cause SIADH.")
            ]
          }),
          S(67, "The algorithm again", {
            pic: "<ul><li>The same hyponatremia flowchart as slide 60 (serum osmolality → isotonic / hypertonic / hypotonic → volume status → urine sodium).</li></ul>",
            why: "<p>Isotonic and hypertonic are done; now the <b>hypotonic</b> branch and <b>volume status</b>.</p>",
            q: [
              Q("Which hyponatremia does the flowchart send on to a volume assessment?", "Hypotonic (serum osm < 280)", ["Hypertonic (> 295)", "Isotonic (280-295)", "All three"], "Only hypotonic hyponatremia is sorted by volume status in the flowchart. Hypertonic and isotonic have other causes. That is why the hypotonic branch splits.")
            ]
          })
        ],
        review: [
          Q("A patient has Na 127, serum osm 302 and glucose 650. Which type and what treatment?", "Hypertonic; treat the hyperglycemia", ["Hypotonic; fluid restrict", "Isotonic; give NS", "Hypotonic; give 3% saline"], "A high osmolality with very high glucose means glucose is pulling water into the blood and diluting sodium. That is hypertonic hyponatremia. Treating the glucose fixes it."),
          Q("A woman's sodium is 124 after a long hysteroscopy, serum osm 288. Which type?", "Isotonic", ["Hypertonic", "Hypotonic euvolemic", "Hypotonic hypervolemic"], "A long hysteroscopy uses sodium-free irrigation fluid, which is absorbed and dilutes sodium. Osmolality stays normal. That is isotonic hyponatremia."),
          Q("A hypotonic, hypovolemic patient has urine Na 6. Where is the salt being lost?", "Outside the kidney, such as the gut", ["The kidney", "Into cells", "Nowhere"], "A low urine sodium means the kidney is holding onto salt. In hypovolemic hyponatremia, the loss is outside the kidney, like the gut. Renal losses would have high urine sodium.")
        ]
      },
      /* ============================================================ 68-77 */
      {
        id: "lo10-hypo-hyper", label: "LO 10", title: "Hypotonic hyponatremia: hypovolemic and hypervolemic",
        objective: "LO 10: Discuss the pathophysiology of the etiologies causing hypovolemic, hypervolemic and euvolemic hypotonic hyponatremia. Describe the patient population that develops these etiologies.",
        slides: [
          S(68, "Assessing volume status", {
            why: "<p>Third step for hypotonic hyponatremia: hypo-, eu- or hypervolemic. <b>How</b>: the exam (orthostatic vitals, mucous membranes, skin turgor, JVD, edema, lung crackles, ascites) plus weight trend and labs such as BUN (standard teaching).</p>",
            q: [
              Q("Which findings suggest hypervolemia?", "JVD, crackles and edema", ["Orthostatic hypotension and dry membranes", "Tenting skin", "Sunken eyes"], "JVD, crackles and edema show fluid overload in the veins, lungs and tissues. Those mark hypervolemia. Dry membranes and orthostasis are signs of hypovolemia.")
            ]
          }),
          S(69, "Hypotonic hyponatremia in general", {
            why: "<p>Serum osm <b>&lt; 280</b>. Possible by drinking more water than the kidney can excrete (up to <b>30 L/day</b>), but <b>much more often</b> the kidney <b>improperly retains free water</b>.</p>",
            q: [
              Q("How much free water can healthy kidneys excrete per day?", "Up to about 30 L", ["About 2 L", "About 5 L", "About 100 L"], "Healthy kidneys can excrete up to about 30 liters of free water a day. Overwhelming them takes enormous intake. That is why most hyponatremia is from retention, not drinking."),
              Q("What usually causes hypotonic hyponatremia?", "The kidney improperly retaining free water", ["Drinking over 30 L/day", "Hyperglycemia", "Irrigation fluid"], "Most hypotonic hyponatremia happens because ADH makes the kidney keep water it should excrete. Drinking over 30 L a day is rare. Hyperglycemia and irrigation cause other types.")
            ]
          }),
          S(70, "Hypovolemic hypotonic hyponatremia", {
            why: "<p>Na &lt; 135, <b>low total body sodium</b>, low ECF and ECV → baroreceptors drive <b>ADH and thirst</b> → more water in and kept despite low osmolality → worse hyponatremia.</p>",
            q: [
              Q("What is total body sodium in hypovolemic hyponatremia?", "Reduced", ["Increased", "Normal", "Unmeasurable"], "In hypovolemic hyponatremia, the patient has lost both salt and water. Total body sodium is reduced. Water replacement without salt dilutes sodium further."),
              Q("Why does a volume-depleted patient keep diluting his sodium?", "Low volume drives ADH and thirst despite low osmolality", ["ADH is suppressed", "Aldosterone is low", "He stops drinking"], "Low volume triggers baroreceptors to release ADH and stimulate thirst, even when osmolality is low. The patient drinks water and keeps it. That dilutes sodium.")
            ]
          }),
          S(71, "Hypovolemic hyponatremia: causes and treatment", {
            why: "<p><b>GI salt loss</b> (emesis, diarrhea): urine Na <b>low</b>. <b>Meds</b> (diuretics, ACEI): urine Na <b>inappropriately high</b>. <b>Disease</b> (mineralocorticoid insufficiency, cerebral salt wasting): urine Na <b>inappropriately high</b>. Treatment: <b>0.9% NS</b>.</p>",
            q: [
              Q("Which medications cause hypovolemic hyponatremia with high urine sodium?", "Diuretics and ACE inhibitors", ["SSRIs and carbamazepine", "Vaptans", "Steroids"], "Diuretics and ACE inhibitors make the kidney lose sodium. Urine sodium stays high even though volume is low. SSRIs and carbamazepine cause SIADH."),
              Q("What treats hypovolemic hypotonic hyponatremia?", "0.9% NS", ["Fluid restriction", "Tolvaptan", "Furosemide"], "Normal saline replaces volume and sodium. Once volume is restored, ADH shuts off and the kidney excretes extra water. Fluid restriction would worsen hypovolemia.")
            ]
          }),
          S(72, "Hypovolemic case: Cleo, part 1", {
            why: "<p><b>Cleo</b>, 46, brain lesion resected; normal pre-op labs. Post-op <b>ileus, nausea</b>, only ice chips, intake never improves. Volume loss (vomiting/ileus) plus <b>no intake</b> sets up hypovolemia.</p>",
            q: [
              Q("What sets Cleo up for hypovolemia after surgery?", "Ileus, nausea and almost no oral intake", ["Too much IV saline", "Heart failure", "SIADH from a lung tumor"], "After surgery, Cleo has ileus and nausea, so she is losing GI fluid and barely drinking. That sets her up for hypovolemia. Heart failure and lung tumors are not present.")
            ]
          }),
          S(73, "Hypovolemic case: Cleo, part 2", {
            why: "<p>Lethargic, uncoordinated, <b>dry mucous membranes</b>, rapid breathing, nonfocal exam, CT only post-op changes. Na <b>127</b>, BUN <b>58</b>, Cr <b>2.3</b> (prerenal). <b>Answer</b>: <b>hypovolemic hypotonic hyponatremia</b> → <b>0.9% NS</b>, recheck sodium often. (Cerebral salt wasting is also on the list after brain surgery; it is treated with saline too.)</p>",
            q: [
              Q("What does Cleo's BUN of 58 with dry membranes suggest?", "Volume depletion with prerenal AKI", ["SIADH", "Hypervolemia", "Isotonic hyponatremia"], "A BUN of 58 with dry mucous membranes means she is volume depleted and her kidneys are underperfused. That is prerenal AKI. SIADH would not cause a high BUN."),
              Q("What fluid does Cleo need?", "0.9% NS", ["D5W", "Fluid restriction", "Half NS"], "Cleo has hypovolemic hyponatremia from GI losses and poor intake. Normal saline replaces volume and sodium, which shuts off ADH. D5W or restriction would worsen it.")
            ]
          }),
          S(74, "Hypervolemic hypotonic hyponatremia", {
            why: "<p>Na &lt; 135, <b>increased total body Na</b>, osm &lt; 280, <b>high ECF, low ECV</b>. Population: <b>HFrEF, advanced liver or kidney disease, cirrhosis, nephrotic syndrome</b>. Third spacing → low ECV → <b>ADH and aldosterone</b> → water and sodium retention.</p>",
            q: [
              Q("Which hormones drive retention in hypervolemic hyponatremia?", "ADH and aldosterone", ["ANP and BNP", "Insulin and glucagon", "Cortisol and thyroxine"], "Low ECV triggers both ADH and aldosterone. ADH retains water and aldosterone retains sodium, but water retention is greater. That causes hypervolemic hyponatremia."),
              Q("Which population develops hypervolemic hyponatremia?", "Patients with HFrEF, cirrhosis or nephrotic syndrome", ["Psychiatric patients", "Runners", "Patients after TURP"], "HFrEF, cirrhosis and nephrotic syndrome cause low ECV with total body fluid overload. ADH retains more water than salt. That leads to hypervolemic hyponatremia.")
            ]
          }),
          S(75, "Hypervolemic treatment 1", {
            why: "<p>1) <b>Improve the underlying condition</b> (hard). 2) <b>Fluid restriction to ≤ 1200 mL/day</b>. 3) <b>Loop diuretics</b> to increase diuresis; theoretically may worsen hyponatremia, so the patient <b>cannot increase free water</b>.</p>",
            q: [
              Q("What fluid limit does the deck use in hypervolemic hyponatremia?", "1200 mL/day or less", ["3 L/day", "500 mL/day", "No limit"], "The deck uses a fluid restriction of 1200 mL a day or less. Limiting water lets the kidney excrete enough to raise sodium. That treats hypervolemic hyponatremia."),
              Q("What is the catch with loop diuretics in hyponatremia?", "They could worsen it if free water intake rises", ["They cause hypernatremia", "They block ADH", "They raise potassium"], "Loop diuretics remove sodium and water, but if free water intake rises, sodium can fall further. Water intake must stay limited. That is the catch.")
            ]
          }),
          S(76, "Hypervolemic treatment 2", {
            why: "<p>4) <b>Vaptans</b>, sparingly, to force a free-water diuresis. 5) <b>Hypertonic saline</b> worsens overload but can be used in severe cases; <b>consider dialysis</b>.</p>",
            q: [
              Q("What is the downside of hypertonic saline in hypervolemic hyponatremia?", "It worsens volume overload", ["It causes hypokalemia", "It has no effect", "It causes diabetes insipidus"], "Hypertonic saline raises sodium but also adds volume. In an overloaded patient, that worsens edema. It is used only in severe cases.")
            ]
          }),
          S(77, "Hypervolemic case: Connie", {
            why: "<p><b>Connie</b>, 56, HFrEF with EF 10%, on a 1 L/day fluid restriction. A new drug dries her mouth, she drinks more → decompensated HF, Na <b>125</b>. <b>Answer</b>: <b>hypervolemic hypotonic</b> → fluid restriction, 2 g Na, loop diuretic; a vaptan (conivaptan is mainly used in HF) if refractory.</p>",
            q: [
              Q("What type of hyponatremia does Connie have?", "Hypervolemic hypotonic", ["Hypovolemic hypotonic", "Euvolemic SIADH", "Isotonic"], "Connie has decompensated HFrEF with low sodium. Low ECV drives ADH, so she retains more water than salt. That is hypervolemic hypotonic hyponatremia."),
              Q("What broke Connie's sodium control?", "Drinking past her fluid restriction", ["Too little salt", "A TURP", "Hyperglycemia"], "Connie drank more water than her fluid restriction allowed because of dry mouth. Her kidneys could not excrete it with high ADH. That dropped her sodium.")
            ]
          })
        ],
        review: [
          Q("A man on HCTZ is orthostatic with Na 127 and urine Na 40. Which branch and cause?", "Hypovolemic, renal salt loss from the diuretic", ["Hypovolemic, GI loss", "Euvolemic, SIADH", "Hypervolemic, heart failure"], "HCTZ makes the kidney lose sodium, so urine sodium is high even though he is volume depleted. That is hypovolemic hyponatremia from renal salt loss. GI loss would have low urine sodium."),
          Q("A cirrhotic with ascites has Na 126 and serum osm 262. What are her total body sodium and ECV?", "High total body sodium, low ECV", ["Low total body sodium, low ECV", "Normal, normal", "High, high"], "In cirrhosis with ascites, the body holds extra salt and water, so total body sodium is high. But fluid is in the belly, so the arteries are underfilled and ECV is low. That drives water retention."),
          Q("Which treatment is wrong for hypervolemic hyponatremia?", "Salt tablets", ["Fluid restriction", "Loop diuretic", "Treating the underlying disease"], "Salt tablets add sodium and water retention in an overloaded patient. That worsens edema. Fluid restriction, diuretics and treating the disease are correct.")
        ]
      },
      /* ============================================================ 78-90 */
      {
        id: "lo8-10-euvolemic", label: "LO 8, 10", title: "Euvolemic hyponatremia: causes and urine clues",
        objective: "LO 8: Discuss the work-up and lab findings in euvolemic hypotonic hyponatremia. LO 10: euvolemic etiologies and the populations that develop them.",
        slides: [
          S(78, "Euvolemic hypotonic hyponatremia", {
            why: "<p>Na <b>&lt; 135</b>, osm <b>&lt; 280</b>, <b>normal ECF</b>: full but not overloaded (no wet lungs, no JVD). Several causes, and one patient may have more than one.</p>",
            q: [
              Q("What does a euvolemic hyponatremic patient look like?", "Volume full without JVD or crackles", ["Dry with orthostasis", "Edematous with JVD", "Hypotensive"], "A euvolemic patient has normal volume without signs of overload or dehydration. There is no JVD, crackles or orthostasis. That points to causes like SIADH."),
              Q("Can one patient have several causes of euvolemic hyponatremia?", "Yes", ["No, only one at a time", "Only in children", "Only with hyperglycemia"], "Euvolemic hyponatremia often has more than one cause at the same time. A post-op patient can have pain and nausea driving ADH while also getting hypotonic IV fluids. Each adds to the water retention, so all of them need fixing.")
            ]
          }),
          S(79, "Euvolemic cause 1: hypotonic IV fluids", {
            why: "<p>Hospitalized patients given <b>hypotonic IV fluids</b>, made worse by <b>inappropriate ADH from pain</b> (a hypertonic urine). Treatment: <b>stop the hypotonic fluids</b> and <b>treat the pain</b>.</p>",
            q: [
              Q("What makes post-op patients on hypotonic fluids hyponatremic?", "Pain-driven ADH retaining the free water", ["Too much sodium", "Hyperglycemia", "Diuretics"], "Pain and nausea after surgery are strong non-osmotic triggers for ADH. ADH makes the kidney keep the free water from hypotonic IV fluids instead of excreting it. That water dilutes the sodium."),
              Q("How is hyponatremia from hypotonic IV fluids treated?", "Stop the hypotonic fluids and treat the pain", ["Start tolvaptan", "Give furosemide", "Add more D5W"], "The problem is free water coming in while ADH keeps it from leaving. Stopping the hypotonic fluids removes the water source, and treating pain removes the ADH stimulus. Then the kidney can excrete the extra water.")
            ]
          }),
          S(80, "Euvolemic cause 2: SIADH", {
            why: "<p>ADH secreted <b>without the normal stimulus</b> (normally: high tonicity or low BP). Water retained, urine <b>inappropriately hypertonic</b>, blood diluted.</p>",
            q: [
              Q("What are the two normal stimuli for ADH?", "High blood tonicity or low blood pressure", ["Low tonicity and high BP", "High potassium and low glucose", "Pain and fever only"], "ADH is normally released when blood is too concentrated or blood pressure is too low. In SIADH, ADH is released without either trigger. That makes the kidney keep water it should excrete."),
              Q("What urine does SIADH produce?", "Inappropriately hypertonic urine", ["Maximally dilute urine", "No urine", "Urine with no sodium"], "In SIADH, ADH keeps the collecting duct permeable to water, so urine stays concentrated even though serum sodium is low. That is inappropriate because the body should be making dilute urine. That is the hallmark of SIADH.")
            ]
          }),
          S(81, "SIADH: most common causes", {
            why: "<p><b>Pain</b> (unpredictable), <b>malignancy</b> (paraneoplastic), <b>reset osmostat</b>, <b>meds</b> (AEDs, antidepressants, antipsychotics, chemo), <b>neurologic and pulmonary disease</b>. Treatment: <b>restrict free water</b>.</p>",
            q: [
              Q("What is a reset osmostat?", "Osmotic sensors reset to a lower normal osmolality", ["Osmoreceptors that stop working entirely", "The kidney ignoring ADH", "An ADH-secreting tumor"], "In a reset osmostat, the brain's osmotic sensors are set to a lower normal osmolality. ADH is released at levels that would normally shut it off. Sodium stays stable at a new lower level."),
              Q("What is the basic treatment of SIADH?", "Free water restriction", ["IV normal saline", "Loop diuretic alone", "D5W"], "In SIADH, the kidney keeps any water that comes in. Restricting free water lets the kidney slowly catch up and raise sodium. Saline or D5W can worsen it.")
            ]
          }),
          S(82, "Euvolemic cause 3: severe hypothyroidism", {
            why: "<p>Uncommon as the sole cause but can <b>contribute</b>; very low thyroid hormone impairs sodium regulation. Treatment: <b>replace thyroid hormone</b> and normalize TSH.</p>",
            q: [
              Q("How is hyponatremia from severe hypothyroidism treated?", "Replace thyroid hormone", ["Fluid restriction only", "NS", "Tolvaptan"], "Very low thyroid hormone lowers cardiac output and GFR, which reduces free water excretion. Replacing thyroid hormone restores normal sodium regulation. Fluid restriction alone does not fix the cause.")
            ]
          }),
          S(83, "Euvolemic cause 4: psychogenic polydipsia", {
            why: "<p>Huge free water intake <b>overwhelms the kidney's ability to excrete it</b>. Often <b>psychiatric patients</b>: <b>anticholinergic dry mouth</b> from meds, or intentional as part of the illness. Treatment: <b>restrict free water</b>.</p>",
            q: [
              Q("Why do psychiatric patients develop polydipsia?", "Anticholinergic dry mouth or as part of their illness", ["Too much salt", "SIADH from lithium", "Diabetes insipidus always"], "Anticholinergic medicines cause dry mouth, which makes patients drink more. Some psychiatric illnesses also cause compulsive drinking. That leads to huge water intake."),
              Q("What treats psychogenic polydipsia?", "Free water restriction", ["NS", "Tolvaptan", "Desmopressin"], "In psychogenic polydipsia, intake overwhelms the kidney's ability to excrete water. Restricting free water lets the normal kidney catch up. Saline or desmopressin are not needed.")
            ]
          }),
          S(84, "Euvolemic cause 5: beer potomania", {
            why: "<p>Heavy beer drinkers: beer has little <b>sodium, potassium and protein</b> but just enough <b>carbohydrate to suppress protein breakdown</b> (so little urea is made).</p>",
            q: [
              Q("Why does beer lack the solute needed to excrete water?", "Little sodium, potassium or protein, and carbs suppress protein breakdown", ["Beer is high in sodium", "Alcohol raises ADH", "Beer contains urea"], "Beer has very little sodium, potassium or protein. Its carbohydrates reduce protein breakdown, so less urea is made. Without enough solute, the kidney cannot excrete all the water.")
            ]
          }),
          S(85, "Beer potomania: tea and toast", {
            why: "<p>Same problem in people who eat <b>very little and drink lots of water</b>: the \"<b>tea and toast</b>\" diet (frail elders). Both groups take in lots of free water and very little solute.</p>",
            q: [
              Q("Who develops 'tea and toast' hyponatremia?", "Frail, poorly nourished people drinking lots of water", ["Marathon runners", "Patients with SIADH from cancer", "Infants"], "Frail, poorly nourished people who eat little and drink lots of water have too little solute. The kidney cannot excrete all the water. That is tea and toast hyponatremia.")
            ]
          }),
          S(86, "Beer potomania: why and what to do", {
            why: "<p>They <b>don't have enough solute to excrete all their free water</b>, even with maximally dilute urine. Fix: <b>more solute in the diet</b>, <b>limit free water</b>; often <b>salt tablets and/or urea</b>.</p>",
            q: [
              Q("Why can't a beer potomania patient excrete his water?", "Too little solute, even with maximally dilute urine", ["Too much ADH", "Kidney failure", "Aldosterone excess"], "The kidney needs solute to carry water into the urine. Even with maximally dilute urine, too little solute limits how much water can be excreted. That dilutes sodium."),
              Q("Which add-ons improve free water excretion in a low-solute diet?", "Salt tablets and/or urea", ["Vaptans", "Desmopressin", "Thiazides"], "Salt tablets and urea add solute to the urine. More solute lets the kidney excrete more free water. That raises sodium.")
            ]
          }),
          S(87, "Euvolemic cause 6: exercise-associated", {
            why: "<p>Endurance events: lots of <b>low-solute fluid</b> plus <b>inappropriately high ADH</b> (exertion, N/V, pain, <b>NSAIDs</b>). <b>Hypernatremia is more common</b> in these settings, so <b>confirm the low sodium</b> before treating.</p>",
            q: [
              Q("What raises ADH during an endurance race?", "Intense exercise, nausea, pain and NSAIDs", ["Hypernatremia", "Low glucose only", "Cold weather"], "Intense exercise, nausea, pain and NSAIDs all stimulate ADH release during a race. Runners who drink a lot of water keep it. That causes hyponatremia."),
              Q("Why confirm the sodium in a collapsed marathoner?", "Hypernatremia is more common in that setting", ["The test is unreliable outdoors", "Sodium is always normal", "Treatment is the same"], "Collapsed marathoners are more often hypernatremic from fluid loss than hyponatremic. Giving water to a hypernatremic runner would be harmful. That is why sodium must be confirmed.")
            ]
          }),
          S(88, "Euvolemic causes 7-9 and others", {
            why: "<p><b>Adrenal insufficiency</b>: low cortisol → low BP → ↑ ADH; replace cortisol. <b>HIV</b>: many causes, often SIADH from pneumonia or CNS disease. <b>Ecstasy</b>: thirst + ADH. Others: idiosyncratic <b>ACEI or diuretic</b> reactions.</p>",
            q: [
              Q("How does low cortisol cause hyponatremia?", "Low BP increases ADH", ["High BP suppresses ADH", "Cortisol blocks water channels", "It causes glucose excess"], "Low cortisol lowers blood pressure, which triggers ADH release through baroreceptors. Cortisol also normally suppresses ADH. Without it, water is retained."),
              Q("What is the usual mechanism of HIV-associated hyponatremia?", "SIADH from pneumonia or CNS disease", ["Hyperglycemia", "Irrigation fluid", "Diuretic overuse"], "HIV patients often get pneumonia or CNS infections, which can cause SIADH. That is the usual mechanism. Hyperglycemia and diuretics are less common.")
            ]
          }),
          S(89, "Making the diagnosis: urine sodium and osmolality", {
            html: "<ul><li>Evaluation of urine sodium levels and urine osmolality will differentiate between SIADH and psychogenic polydipsia/ beer potomania in euvolemic, hypotonic hyponatremia.</li><li>SIADH: urine sodium and osmolality are <b>HIGH</b> (inappropriately concentrated, with sodium in it).</li><li>Psychogenic polydipsia/ beer potomania: urine sodium and osmolality are <b>LOW</b> (maximally dilute).</li></ul>" + NOTE,
            why: "<p>SIADH = the kidney is wrong (ADH on, concentrated salty urine). Polydipsia/potomania = the kidney is right (dilute urine), there is just too much water or too little solute.</p>",
            q: [
              Q("A euvolemic hyponatremic patient has high urine osm and high urine Na. Which diagnosis?", "SIADH", ["Psychogenic polydipsia", "Beer potomania", "Tea and toast diet"], "High urine osmolality means ADH is still active, and high urine sodium means the kidney is not holding salt. In a euvolemic patient, that is SIADH. Polydipsia would make dilute urine."),
              Q("A euvolemic hyponatremic patient has low urine osm and low urine Na. Which diagnoses fit?", "Psychogenic polydipsia or beer potomania", ["SIADH", "Cerebral salt wasting", "Diuretic use"], "Low urine osmolality and sodium mean ADH is off and the kidney is diluting maximally. That fits psychogenic polydipsia or beer potomania, where intake overwhelms excretion. SIADH would make concentrated urine.")
            ]
          }),
          S(90, "SIADH vs reduced ECV", {
            why: "<p>The hardest call. Both have <b>concentrated urine</b>. <b>Reduced ECV</b>: urine Na <b>low</b>, BUN and uric acid <b>high</b>. <b>SIADH</b>: urine Na <b>normal to high</b>, BUN and uric acid <b>low</b>.</p>",
            q: [
              Q("Which labs best separate SIADH from reduced ECV?", "Urine sodium, BUN and uric acid", ["Urine osmolality alone", "Serum potassium", "Hemoglobin"], "Both SIADH and reduced ECV make concentrated urine. In reduced ECV, the kidney holds sodium and urea, so urine sodium is low and BUN and uric acid are high. In SIADH, urine sodium is high and uric acid is low."),
              Q("A patient with concentrated urine has a low uric acid and urine Na 60. Which is more likely?", "SIADH", ["Reduced ECV", "Beer potomania", "Hypertonic hyponatremia"], "In SIADH, extra water dilutes blood and increases uric acid excretion, so uric acid is low. Urine sodium is high because volume is normal. Reduced ECV would show low urine sodium.")
            ]
          })
        ],
        review: [
          Q("A 30-year-old with schizophrenia on anticholinergic meds has Na 122 and urine osm 70. What is the treatment?", "Free water restriction", ["NS bolus", "Tolvaptan", "Desmopressin"], "Anticholinergic meds and psychiatric illness drive huge water intake. Very dilute urine shows ADH is off. Free water restriction lets the kidney catch up."),
          Q("A post-op patient on D5 ½NS with uncontrolled pain becomes hyponatremic and euvolemic. What is the mechanism?", "Hypotonic fluid plus pain-driven ADH", ["Renal salt wasting", "Hyperglycemia", "Third-spacing"], "D5 half NS adds free water, and pain triggers ADH, which keeps that water. That dilutes sodium. There is no salt wasting or third-spacing."),
          Q("Which finding points to reduced ECV rather than SIADH?", "Urine sodium under 10 with a high BUN", ["Urine sodium of 60", "Low uric acid", "Low BUN"], "In reduced ECV, the kidney holds sodium and urea, so urine sodium is low and BUN is high. SIADH has high urine sodium and low BUN. That separates them.")
        ]
      },
      /* ============================================================ 91-98 */
      {
        id: "lo11-urgent", label: "LO 11, 13", title: "Risk stratify and urgent treatment",
        objective: "LO 11: Detail the treatment of both symptomatic and asymptomatic hyponatremia with regards to the etiology. LO 13: Recall the rate of correction within the first 24 and 48 hours and goal serum sodium level.",
        slides: [
          S(91, "Treating hyponatremia: find the cause first", {
            why: "<p>All hyponatremic patients have the <b>same symptoms</b>, but treatments differ markedly by cause. So determine the etiology first with history plus <b>serum osm, urine Na and urine osm</b>.</p>",
            q: [
              Q("Why must you find the cause before treating hyponatremia?", "Treatments differ markedly by cause", ["All causes are treated the same", "Symptoms tell you the cause", "Labs don't matter"], "Hyponatremia from different causes looks the same but needs different treatment. Saline helps hypovolemia but can worsen SIADH or overload. Finding the cause first prevents harm.")
            ]
          }),
          S(92, "Risk stratify: severity", {
            why: "<p><b>Mild 130-134</b> · <b>moderate 121-129</b> · <b>severe ≤ 120</b>. Treatment depends on severity, duration and symptoms.</p>",
            q: [
              Q("What sodium defines severe hyponatremia?", "120 or less", ["Below 135", "121-129", "Below 110 only"], "The deck defines severe hyponatremia as sodium 120 or less. At that level, brain swelling risk rises. Milder levels are 121-134."),
              Q("A sodium of 132 is which severity?", "Mild", ["Moderate", "Severe", "Normal"], "The deck classifies sodium 130-134 as mild. A sodium of 132 falls in that range. Moderate is 121-129.")
            ]
          }),
          S(93, "Risk stratify: duration", {
            why: "<p><b>Hyperacute</b>: a few hours, always water intoxication (polydipsia). <b>Acute</b>: &lt; 24 h. <b>Subacute</b>: 24-48 h. <b>Chronic</b>: &gt; 48 h <b>or unknown</b>. A guess from the history.</p>",
            q: [
              Q("What causes hyperacute hyponatremia?", "Water intoxication", ["SIADH from cancer", "Heart failure", "Diuretics"], "Hyperacute hyponatremia develops within hours and is always from water intoxication. Only massive water intake can drop sodium that fast. SIADH and heart failure develop more slowly."),
              Q("How long does subacute hyponatremia take to develop?", "24-48 hours", ["A few hours", "Less than 24 hours", "More than 1 week"], "Subacute hyponatremia develops over 24-48 hours. It sits between acute and chronic. That timing affects how fast it can be corrected.")
            ]
          }),
          S(94, "Risk stratify: symptoms", {
            why: "<p>Absent · mild-moderate (headache, N/V, gait change, fatigue, confusion) · <b>severe (seizures, obtundation, coma, respiratory arrest)</b>. Notes: in <b>chronic</b> cases mild symptoms don't mean impending herniation, but in <b>acute</b> cases they are <b>ominous</b> and can jump to seizures and herniation without warning.</p>",
            q: [
              Q("Which symptoms are 'severe' in hyponatremia?", "Seizures, obtundation, coma, respiratory arrest", ["Headache and nausea", "Fatigue and gait change", "Cramps"], "Seizures, obtundation, coma and respiratory arrest mean the brain is swelling dangerously. They are severe symptoms. Headache and nausea are mild to moderate."),
              Q("Headache and vomiting with acute hyponatremia are how worrying?", "Ominous, they can progress to seizures without warning", ["Harmless", "Only worrying in chronic cases", "Not related to sodium"], "In acute hyponatremia, the brain has not adapted, so headache and vomiting can quickly progress to seizures or herniation. They are ominous warning signs. They need urgent treatment.")
            ]
          }),
          S(95, "Management: outpatient or admit?", {
            why: "<p><b>Outpatient follow-up</b>: chronic, mild (130-134) <b>and</b> asymptomatic. <b>Hospitalize</b>: acute or subacute onset, <b>Na &lt; 130</b>, or <b>any symptoms</b>.</p>",
            q: [
              Q("Which hyponatremic patient needs admission?", "Any symptomatic patient", ["Chronic, asymptomatic Na 133", "Chronic, asymptomatic Na 131", "Chronic, asymptomatic Na 134"], "Any symptoms mean the brain is affected, so the patient needs inpatient management. Chronic, mild and asymptomatic cases can be followed outpatient. That is the dividing line."),
              Q("Below which sodium should a patient be hospitalized?", "Below 130", ["Below 135", "Below 120 only", "Below 110 only"], "Sodium below 130 is moderate or severe hyponatremia. Those patients need hospitalization for monitoring and treatment. Mild cases above 130 can be outpatient.")
            ]
          }),
          S(96, "Urgent management", {
            why: "<p>Immediate <b>partial</b> correction with <b>hypertonic saline</b> if <b>severe symptoms</b> (seizures, obtundation, respiratory arrest) or <b>rapidly falling sodium</b>. Goal: raise Na <b>no more than 4-6 mEq/L over several hours</b> with <b>3% saline</b>.</p>",
            q: [
              Q("Which two situations call for immediate 3% saline?", "Severe symptoms or a rapidly falling sodium", ["Any Na below 130", "Chronic asymptomatic hyponatremia", "Hypertonic hyponatremia"], "Hypertonic saline is used only when the brain is in danger: severe symptoms or a rapidly falling sodium. It quickly raises sodium out of the danger range. Mild or chronic cases are corrected slowly.")
            ]
          }),
          S(97, "Hypertonic saline: what it is", {
            why: "<p><b>3% saline</b> is a medication that rapidly lifts sodium out of the danger range. <b>513 mmol/L Na, osm 1,025</b>, so a little \"squirt\" raises the sodium a lot.</p>",
            q: [
              Q("How much sodium is in 3% saline?", "513 mmol/L", ["154 mmol/L", "77 mmol/L", "1,025 mmol/L"], "3% saline contains 513 mmol/L of sodium, more than three times normal saline. That high concentration pulls water out of swollen brain cells quickly. That is why it is used in emergencies."),
              Q("What is the role of 3% saline in hyponatremia?", "A quick boost out of the danger range", ["Full correction to 140", "Maintenance fluid", "Treating hypernatremia"], "3% saline gives a quick boost to raise sodium out of the danger range. The rest of the correction is done slowly to avoid osmotic demyelination. It is not used for full correction.")
            ]
          }),
          S(98, "Hypertonic saline: how it's given", {
            why: "<p><b>100 mL bolus over 10 minutes</b>, recheck Na in <b>1-2 hours</b>. Boost by <b>4-6 mEq/L max</b> to get out of danger, then finish slowly with non-emergent treatment.</p>",
            q: [
              Q("How is 3% saline typically given?", "100 mL bolus over 10 minutes", ["1 L over 1 hour", "10 mL per hour for 2 days", "500 mL push"], "A 100 mL bolus of 3% saline over 10 minutes gives a quick, controlled rise in sodium. Larger amounts risk overcorrection. That is the standard dose."),
              Q("When do you recheck the sodium after a 3% bolus?", "In 1-2 hours", ["In 24 hours", "In 1 week", "No recheck needed"], "Sodium can rise quickly after hypertonic saline. Rechecking in 1-2 hours prevents overshooting. Waiting longer could miss overcorrection.")
            ]
          })
        ],
        review: [
          Q("A woman with Na 133 for months has no symptoms. What do you do?", "Outpatient follow-up", ["Admit for 3% saline", "Admit for NS", "Start tolvaptan"], "A chronic, mild, asymptomatic sodium of 133 is not dangerous. The patient can be followed outpatient. Admission or saline is not needed."),
          Q("A patient's sodium fell from 132 to 124 overnight and she has a headache. What do you do?", "Hospitalize; acute and symptomatic", ["Outpatient fluid restriction", "Reassure", "Recheck in a month"], "A drop from 132 to 124 overnight is acute, and headache means the brain is affected. She needs hospitalization. Acute symptomatic cases can progress quickly."),
          Q("A seizing patient has Na 114. What dose of 3% saline do you give?", "100 mL over 10 minutes", ["1 L over 10 minutes", "50 mL per hour", "Nothing until the cause is known"], "A seizing patient with sodium 114 has severe symptoms. A 100 mL bolus of 3% saline over 10 minutes raises sodium out of the danger range. Larger amounts risk overcorrection.")
        ]
      },
      /* ============================================================ 99-106 */
      {
        id: "lo11-12-options", label: "LO 11-12", title: "Non-emergent treatment options and the vaptans",
        objective: "LO 11: which etiologies are best treated by fluid restriction, IV hydration, salt tablets, the vaptans, loop diuretics and urea. LO 12: Recall the mechanism of action for each of these treatments.",
        slides: [
          S(99, "Non-emergent treatment: fix the cause", {
            why: "<p>Not in immediate danger? <b>Treat the underlying disease</b>: stop <b>thiazides, SSRIs or hypotonic IV fluids</b>; replace <b>thyroid</b> or <b>glucocorticoid/mineralocorticoid</b> in deficiency.</p>",
            q: [
              Q("Which drugs should be stopped in non-emergent hyponatremia?", "Thiazides and SSRIs", ["Statins", "Beta-blockers", "Metformin"], "Thiazides and SSRIs are common causes of hyponatremia. Thiazides cause salt loss and SSRIs cause SIADH. Stopping them helps correct sodium."),
              Q("Which hormone replacement can fix hyponatremia?", "Thyroid or glucocorticoid/mineralocorticoid", ["Estrogen", "Insulin", "Growth hormone"], "Hypothyroidism and adrenal insufficiency both cause hyponatremia. Replacing thyroid hormone or glucocorticoids and mineralocorticoids fixes the cause. Estrogen and insulin do not.")
            ]
          }),
          S(100, "Options: fluid restriction and NS", {
            why: "<p><b>Fluid restriction</b>: all liquids to <b>1200 mL/day</b>; most patients won't adhere. <b>0.9% NS</b>: only really helpful in <b>hypovolemic</b> hyponatremia (GI or renal salt loss).</p>",
            q: [
              Q("When does 0.9% NS really help in hyponatremia?", "When it is due to hypovolemia", ["In SIADH", "In heart failure", "In psychogenic polydipsia"], "Normal saline helps when hyponatremia is from hypovolemia. Restoring volume shuts off ADH so the kidney can excrete water. In SIADH or heart failure, it can worsen sodium or overload."),
              Q("What is the main problem with fluid restriction?", "Patients are reluctant to adhere", ["It is dangerous", "It raises sodium too fast", "It is expensive"], "Limiting all fluids to 1200 mL a day is hard to stick to. Many patients do not adhere. That is the main problem.")
            ]
          }),
          S(101, "Options: oral salt tablets", {
            why: "<p><b>1 g NaCl tablets</b>, typically 1-2 g with 2-3 meals. For <b>SIADH, psychogenic polydipsia, low-solute diet</b> when restriction isn't enough. <b>Contraindicated in hypervolemic hyponatremia</b> (HF, cirrhosis). Gentler and slower than 3% saline: 9 g ≈ the sodium in 1 L NS without the water; 1 g ≈ 35 mL of 3% saline.</p>",
            q: [
              Q("In which hyponatremia are salt tablets contraindicated?", "Hypervolemic (HF, cirrhosis)", ["SIADH", "Psychogenic polydipsia", "Low-solute diet"], "In heart failure and cirrhosis, the body already holds too much salt and water. Salt tablets add to that overload. They are contraindicated."),
              Q("How do salt tablets compare with NS?", "They give sodium without the water", ["They give water without sodium", "They are identical", "They contain urea"], "Salt tablets give sodium without water. That raises serum sodium in SIADH. Normal saline adds both, so the water may be kept.")
            ]
          }),
          S(102, "Options: urea", {
            why: "<p><b>Urea</b>, a dietary supplement with meals: an osmolyte <b>freely filtered</b> into urine that pulls free water with it = <b>osmotic diuresis</b>. Mainly for <b>low-solute diet</b>; may pair with fluid restriction at first. <b>Cheap and safe</b>.</p>",
            q: [
              Q("How does urea raise the sodium?", "It is filtered into urine and pulls free water out", ["It blocks ADH receptors", "It adds sodium", "It suppresses thirst"], "Urea is freely filtered into the urine and pulls water with it. That increases free water excretion. That raises sodium."),
              Q("Which cause of hyponatremia is urea primarily used for?", "Low-solute diet", ["Hypovolemia", "Heart failure", "Hypertonic hyponatremia"], "Urea adds the missing solute in a low-solute diet. That lets the kidney excrete more water. It is mainly used for that.")
            ]
          }),
          S(103, "Options: vaptans, and the correction rate", {
            why: "<p><b>Conivaptan, tolvaptan</b>: force a <b>selective free-water diuresis</b>. They cause <b>thirst</b>, and the patient may <b>NOT</b> drink more. Very expensive. Any method: correct at <b>0.5 mEq/L/h</b>, <b>max 8 mEq/L in the first 24 h</b>.</p>",
            q: [
              Q("What kind of diuresis do vaptans cause?", "A selective free-water diuresis", ["A sodium diuresis", "An osmotic diuresis", "A potassium diuresis"], "Vaptans block ADH receptors in the collecting duct. That causes the kidney to excrete water without losing sodium. That is a selective free-water diuresis."),
              Q("At what rate should hyponatremia be corrected by any method?", "0.5 mEq/L/h, max 8 in 24 hours", ["2 mEq/L/h, max 24 in 24 hours", "5 mEq/L/h", "As fast as possible"], "The brain adapts to chronic hyponatremia by losing osmolytes. Correcting too fast can cause osmotic demyelination. The deck limits correction to about 0.5 mEq/L per hour and 8 in 24 hours.")
            ]
          }),
          S(104, "Vaptans: indications and conivaptan", {
            why: "<p>Tolvaptan (<b>Samsca</b>), conivaptan (<b>Vaprisol</b>): for <b>hospitalized</b> patients with <b>symptomatic Na &lt; 125</b> resistant to other methods. <b>Conivaptan</b>: <b>V1A and V2</b> antagonist (V1A can vasoconstrict), limited to <b>4 days</b>, mainly <b>HF with hyponatremia</b>, many DDIs, not recommended in liver/renal disease.</p>",
            q: [
              Q("Who qualifies for a vaptan?", "Hospitalized, symptomatic, Na < 125 resistant to other methods", ["Outpatients with Na 133", "Anyone with SIADH at diagnosis", "Hypovolemic patients"], "Vaptans are used for hospitalized patients with symptomatic hyponatremia below 125 that does not respond to other treatments. They are a last line. Outpatients and hypovolemic patients do not qualify."),
              Q("What is conivaptan's time limit and main use?", "4 days; HF with hyponatremia", ["30 days; cirrhosis", "Lifelong; SIADH", "1 dose; hypovolemia"], "Conivaptan is an IV vaptan limited to 4 days. It is mainly used in heart failure with hyponatremia. It is not used long-term.")
            ]
          }),
          S(105, "Tolvaptan", {
            why: "<p><b>Tolvaptan (Samsca)</b>: selective <b>V2</b> antagonist; <b>oral</b>; euvolemic and hypervolemic; no HF contraindication. Many DDIs; <b>start in hospital</b>; max <b>30 days</b>; <b>contraindicated in liver disease</b>; very expensive. (The price isn't tested.)</p>",
            q: [
              Q("What receptor does tolvaptan block and how is it given?", "V2; orally", ["V1A and V2; IV", "Aldosterone receptor; orally", "V2; IV only"], "Tolvaptan blocks the V2 receptor in the collecting duct. It is given orally. Conivaptan is IV and blocks both V1A and V2."),
              Q("Where must tolvaptan be started?", "In the hospital", ["At home", "In the pharmacy", "In clinic with no monitoring"], "Tolvaptan can raise sodium quickly. It must be started in the hospital with close monitoring. That prevents overcorrection.")
            ]
          }),
          S(106, "Vaptans: cautions and side effects", {
            why: "<p>Hepatic metabolism, many DDIs, <b>grapefruit</b>. May cause <b>liver injury</b>: monitor <b>AST/ALT and sodium</b>. Avoid if <b>CrCl &lt; 10</b> (no effect) or significant liver disease (GI bleed risk). Side effects: <b>nausea, thirst, increased voiding, dry mouth</b>.</p>",
            q: [
              Q("What labs do you monitor on tolvaptan?", "AST/ALT and sodium", ["Hemoglobin and platelets", "TSH and cortisol", "Lipids"], "Tolvaptan can injure the liver and raise sodium too fast. AST/ALT and sodium must be monitored. Hemoglobin and lipids are not."),
              Q("Why avoid vaptans when CrCl is under 10?", "They have no effect", ["They cause hyperkalemia", "They are nephrotoxic", "They cause DI"], "Vaptans work by making the kidney excrete water. When CrCl is under 10, the kidney cannot respond. So they have no effect.")
            ]
          })
        ],
        review: [
          Q("A patient with SIADH fails fluid restriction. Which oral option comes next in the deck?", "Salt tablets with meals", ["Furosemide alone", "D5W", "Desmopressin"], "In SIADH that fails fluid restriction, salt tablets with meals add solute without water. That helps the kidney excrete water. Furosemide alone or D5W are not first options."),
          Q("A malnourished patient on a tea-and-toast diet needs help excreting water. Which cheap, safe supplement fits?", "Urea", ["Tolvaptan", "Conivaptan", "3% saline"], "A tea-and-toast diet has too little solute. Urea is a cheap, safe supplement that adds solute. That helps the kidney excrete water."),
          Q("Which vaptan fact is correct?", "Tolvaptan is oral, V2-selective and contraindicated in liver disease", ["Conivaptan is oral and V2-selective", "Tolvaptan can be used for a year", "Conivaptan is first-line in cirrhosis"], "Tolvaptan is oral, selective for V2 receptors and can injure the liver. That is why it is contraindicated in liver disease. Conivaptan is IV and nonselective.")
        ]
      },
      /* ============================================================ 107-122 */
      {
        id: "lo11-13-cases", label: "LO 11, 13", title: "Apply it: Jerry, Anne, Joe, Tina and the limits",
        objective: "LO 11: treatment by etiology. LO 13: Recall the rate of correction within the first 24 and 48 hours and goal serum sodium level.",
        slides: [
          S(107, "Case: Jerry, part 1", {
            why: "<p><b>Jerry</b>, 18, fraternity retreat, unconscious. His friend says he was \"on something\" that kept him <b>awake and hyper</b>, <b>drinking water all the time</b>, a bit paranoid: classic <b>ecstasy</b> (MDMA): thirst plus ADH.</p>",
            q: [
              Q("What does Jerry's history of being hyper and drinking water nonstop suggest?", "Ecstasy-associated hyponatremia", ["Alcohol withdrawal", "Diabetes insipidus", "Hyperglycemia"], "Being hyper and drinking water nonstop at a party suggests ecstasy use. MDMA causes intense thirst and ADH release. That leads to hyponatremia.")
            ]
          }),
          S(108, "Case: Jerry, part 2", {
            why: "<p>Lethargic, barely withdrawing to pain, dilated pupils. CT non-acute; tox screen cannabinoids and low EtOH (ecstasy isn't on many screens). <b>Na 118</b>. <b>Answer</b>: severe symptoms → <b>100 mL 3% saline over 10 minutes now</b>, recheck in 1-2 h, repeat up to twice; goal +4-6.</p>",
            q: [
              Q("What should the PA do immediately for Jerry (Na 118, barely responsive)?", "Give a 100 mL 3% saline bolus", ["Fluid restrict and observe", "Give 2 L NS", "Start oral salt tablets"], "Jerry has sodium 118 and is barely responsive, which are severe symptoms. A 100 mL bolus of 3% saline raises sodium quickly out of the danger range. Waiting or giving NS would be too slow."),
              Q("How far should Jerry's sodium be raised urgently?", "4-6 mEq/L", ["To 135", "12 mEq/L", "1 mEq/L"], "The goal of urgent correction is to raise sodium 4-6 mEq/L, enough to get out of danger. Raising it more risks osmotic demyelination. Full correction is done slowly.")
            ]
          }),
          S(109, "Urgent hyponatremia management", {
            why: "<p>100 mL 3% over 10 min. Goal: <b>1-2 mEq/L/h</b> for a few hours to <b>4-6 total</b>, <b>no more than 8 in 24 h</b>. <b>Two more boluses</b> if needed; check sodium <b>hourly</b>.</p>",
            q: [
              Q("How many additional 3% saline boluses may be given?", "Two", ["None", "Ten", "Unlimited"], "If symptoms persist, up to two more 100 mL boluses may be given, for three total. Sodium is checked hourly between doses. That prevents overcorrection."),
              Q("How often is sodium checked during urgent correction?", "Hourly", ["Daily", "Every 12 hours", "Every 4 days"], "During urgent correction, sodium can rise quickly. Checking it hourly prevents overcorrection. Daily checks would miss it.")
            ]
          }),
          S(110, "Case: Anne, part 1", {
            why: "<p><b>Anne</b>, 58, drinks a <b>24-pack of beer daily</b>, BMI 16, frail and chronically ill, asking for help to quit. A setup for <b>beer potomania</b> (and high ODS risk: alcoholic, malnourished).</p>",
            q: [
              Q("Which hyponatremia cause does Anne's history set up?", "Beer potomania", ["SIADH from cancer", "Heart failure", "Irrigation fluid"], "Anne drinks a lot of alcohol and eats little. That is a low-solute diet, which sets up beer potomania. SIADH and heart failure are not suggested.")
            ]
          }),
          S(111, "Case: Anne, part 2", {
            why: "<p>Na <b>125</b> (baseline 132-134), serum osm 285, <b>urine Na and osm very low</b>. CIWA 4. Acute on chronic, <b>euvolemic</b>, minimally symptomatic. (The serum osm of 285 is the deck's number; the low urine values make the diagnosis.)</p>",
            q: [
              Q("What do Anne's very low urine sodium and osmolality tell you?", "Her kidney is diluting maximally; the problem is intake", ["She has SIADH", "She is losing salt in urine", "She has heart failure"], "Very low urine sodium and osmolality mean her kidney is diluting maximally. ADH is off, so the problem is too little solute and too much water. SIADH would make concentrated urine.")
            ]
          }),
          S(112, "Anne: management", {
            why: "<p>Euvolemic hypotonic, relatively asymptomatic. Differential: beer potomania, tea and toast, SIADH, polydipsia: <b>check a urine Na</b>. Start with <b>free water restriction (&lt; 1200 mL/day)</b>; she may need <b>salt tabs or urea</b> given her malnutrition. Many patients won't adhere long-term.</p>",
            q: [
              Q("What is the first treatment for Anne?", "Free water restriction under 1200 mL/day", ["3% saline bolus", "NS 2 L", "Tolvaptan"], "Anne has euvolemic hyponatremia and few symptoms. Free water restriction under 1200 mL a day is the first step. 3% saline is for severe symptoms."),
              Q("Why might Anne need salt tablets or urea?", "Her malnutrition means too little solute", ["She is hypervolemic", "She has SIADH", "She is hypotensive"], "Anne's malnutrition means she has too little solute to excrete water. Salt tablets or urea add solute. That helps her kidney excrete water.")
            ]
          }),
          S(113, "Case: Joe", {
            why: "<p><b>Joe</b>, 62, severe HFrEF and chronic liver disease; <b>16-lb gain</b> after Thanksgiving salt, orthopnea, dyspnea, SpO₂ 86% → BiPAP; pulmonary edema; Na <b>123</b> (baseline 132-134). Hypervolemic.</p>",
            q: [
              Q("What triggered Joe's decompensation?", "A high sodium intake at Thanksgiving", ["Too much water restriction", "A new SSRI", "Vomiting"], "Joe went off his low-sodium diet at Thanksgiving. The extra salt overloaded his failing heart. That triggered decompensation.")
            ]
          }),
          S(114, "Joe: management", {
            why: "<p><b>Hypervolemic hypotonic hyponatremia</b>: <b>loop diuretic</b> (IV furosemide, may cause Na loss), <b>2 g sodium diet</b>, <b>fluid restriction 1200-1500 mL/day</b>, optimize the chronic diseases; if not effective, consider a <b>vaptan</b>.</p>",
            q: [
              Q("Which treatments fit Joe?", "IV loop diuretic, 2 g sodium diet, 1200-1500 mL fluid limit", ["NS and salt tablets", "3% saline and free water", "Urea and D5W"], "Joe has hypervolemic hyponatremia from salt overload. An IV loop diuretic, 2 g sodium diet and fluid limit remove salt and water. Saline or salt tablets would worsen it."),
              Q("What is the next step if Joe's measures fail?", "Consider a vaptan", ["Give NS", "Start salt tablets", "Stop all diuretics"], "If diuretics, salt and fluid restriction fail, a vaptan can force a free-water diuresis. That raises sodium without adding volume. Saline would worsen overload.")
            ]
          }),
          S(115, "Case: Tina, part 1", {
            why: "<p><b>Tina</b>, 22, food poisoning on her honeymoon: <b>24 h of bilious vomiting and diarrhea</b>, BP <b>85/66</b>, HR 120, dry membranes.</p>",
            q: [
              Q("What is Tina's volume status?", "Hypovolemic", ["Euvolemic", "Hypervolemic", "Normal"], "After 24 hours of vomiting and diarrhea, Tina is hypotensive, tachycardic and has dry membranes. Those are signs of hypovolemia. She is not euvolemic.")
            ]
          }),
          S(116, "Case: Tina, part 2", {
            why: "<p>Na 128, K 2.4, BUN 50, Cr 2.1. Serum osm <b>271</b> (hypotonic), urine Na <b>low</b>, urine osm <b>high</b>: a dry kidney holding salt and water = <b>extrarenal salt loss</b>.</p>",
            q: [
              Q("What do Tina's low urine Na and high urine osm mean?", "Her kidneys are holding salt and water because of GI losses", ["She has SIADH", "She has renal salt wasting", "She has diabetes insipidus"], "Low urine sodium and high urine osmolality mean her kidneys are holding salt and water. That is the normal response to GI losses. SIADH would have high urine sodium.")
            ]
          }),
          S(117, "Tina: management", {
            why: "<p><b>Hypovolemic hypotonic</b> → <b>0.9% NS</b>. Restoring volume <b>turns off ADH</b> → big water diuresis → <b>too-fast correction</b>. <b>Answer</b>: if it happens, slow it down by giving free water (D5W) to re-lower the sodium, as on slide 126 (desmopressin is also used, standard teaching). Check Na <b>q4h</b>; replace <b>K⁺</b>.</p>",
            q: [
              Q("Why can Tina's sodium overcorrect on NS?", "Restoring volume turns off ADH and she dumps free water", ["NS has too much sodium", "She has SIADH", "Her potassium is low"], "Normal saline restores her volume, which shuts off ADH. Her kidneys then dump the extra free water. That can raise sodium too fast."),
              Q("What extra electrolyte does Tina need?", "Potassium", ["Calcium", "Magnesium only", "Bicarbonate"], "Vomiting and diarrhea drain potassium, and hers is 2.4. She needs potassium replacement. Calcium and bicarbonate are not the main concern.")
            ]
          }),
          S(118, "Maximum correction rates", {
            why: "<p>Any treatment: <b>&lt; 8-10 mEq/L in 24 h</b> and <b>&lt; 18 mEq/L in 48 h</b>. Patients correct faster than expected: <b>low-ball</b> your numbers and check sodium <b>every 4 hours</b> (warn the patient about the lab draws).</p>",
            q: [
              Q("What is the 48-hour maximum sodium rise?", "Less than 18 mEq/L", ["Less than 8 mEq/L", "Less than 30 mEq/L", "Less than 4 mEq/L"], "The deck limits sodium correction to less than 18 mEq/L in 48 hours. That protects the brain from osmotic demyelination. Faster correction is dangerous."),
              Q("Why 'low-ball' the correction target?", "Patients correct faster than expected with any treatment", ["Sodium never rises", "Labs are slow", "It saves money"], "Patients often correct faster than expected with any treatment. Aiming lower prevents accidental overcorrection. That protects the brain.")
            ]
          }),
          S(119, "Why not give everyone NS? (1)", {
            why: "<p>Many clinicians give NS to every hyponatremic patient. <b>Not so</b>: in <b>euvolemic SIADH</b> the response to isotonic saline is different.</p>",
            q: [
              Q("Which patients respond badly to NS for hyponatremia?", "Euvolemic patients with SIADH", ["Hypovolemic patients", "Patients with diarrhea", "Patients after TURP"], "In SIADH, ADH keeps water while the kidney excretes the salt from NS. That can lower sodium further. Hypovolemic patients respond well to NS.")
            ]
          }),
          S(120, "Why not give everyone NS? (2)", {
            why: "<p>In SIADH, aldosterone works normally, so the <b>sodium is excreted</b> in the urine, but <b>ADH retains some of the water</b>: 1 L of NS <b>lowers</b> the serum sodium.</p>",
            q: [
              Q("What happens to serum sodium when NS is given in SIADH?", "It falls further", ["It normalizes", "It rises too fast", "It doesn't change"], "In SIADH, volume is normal and aldosterone works, so the kidney excretes the sodium from NS in concentrated urine. ADH keeps some of the water behind. The net effect is extra free water, so sodium falls further.")
            ]
          }),
          S(121, "Sodium deficit", {
            why: "<p><b>Na deficit = TBW × desired change in Na.</b> TBW = lean weight (kg) × <b>0.5 women</b> (0.45 elderly), <b>0.6 men</b> (0.5 elderly). 3% saline ≈ <b>1 mEq Na per 2 mL</b>.</p>",
            q: [
              Q("What fraction of lean body weight is TBW in a young man?", "60%", ["50%", "45%", "75%"], "Total body water is about 60% of lean body weight in young men and 50% in young women, because muscle holds more water than fat. It is lower in the elderly. That number is used to calculate sodium deficit."),
              Q("About how much sodium is in each 2 mL of 3% saline?", "1 mEq", ["10 mEq", "0.1 mEq", "5 mEq"], "3% saline has about 513 mEq of sodium per liter, or about 0.5 mEq per mL. So each 2 mL gives about 1 mEq. That helps calculate how much to give.")
            ]
          }),
          S(122, "Treatment with hypertonic saline in practice", {
            why: "<p>In practice: the <b>100 mL bolus over 10 min</b>, repeated if symptoms or sodium don't improve, with <b>frequent sodium levels</b> so you don't overshoot.</p>",
            q: [
              Q("When is the 3% saline bolus repeated?", "If symptoms don't improve or sodium doesn't rise", ["Every hour regardless", "Never", "Only after 24 hours"], "The bolus is repeated only if symptoms do not improve or the sodium does not rise. That keeps correction controlled. Giving boluses on a schedule risks overcorrection.")
            ]
          })
        ],
        review: [
          Q("A seizing patient's sodium rises from 116 to 121 after two 3% boluses and the seizures stop. What next?", "Stop boluses and correct slowly, max 8 in 24 hours", ["Keep bolusing to 135", "Give 1 L NS", "Give D5W at once"], "The urgent goal is a 4-6 mEq/L rise, and her sodium went up 5 and seizures stopped. Further correction should be slow, no more than 8 in 24 hours. More boluses would risk osmotic demyelination."),
          Q("A patient's sodium was 120 on Monday 8 AM. What is the most it should be on Wednesday 8 AM?", "Below 138", ["145", "128", "140"], "The deck caps correction at less than 18 mEq/L in 48 hours. Starting at 120, sodium should stay below 138 by Wednesday morning. Going higher risks osmotic demyelination."),
          Q("Which patient should NOT get NS for hyponatremia?", "A euvolemic woman with SIADH from an SSRI", ["A man with vomiting and orthostasis", "A woman after a long TURP", "A man with diuretic-induced volume loss"], "In SIADH, NS can lower sodium further because the salt is excreted and water is kept. A euvolemic woman with SSRI-induced SIADH should not get NS. The others are volume depleted or have isotonic hyponatremia.")
        ]
      },
      /* ============================================================ 123-126 */
      {
        id: "lo14-ods", label: "LO 14", title: "Osmotic demyelination syndrome",
        objective: "LO 14: Describe the pathophysiology, symptoms, signs, treatment and population most at risk of developing osmotic demyelination syndrome.",
        slides: [
          S(123, "What happens with too-rapid correction", {
            why: "<p>As hyponatremia develops, brain cells <b>extrude osmolytes</b> (from day 1). If that adapted brain is corrected rapidly → <b>osmotic demyelination syndrome / central pontine myelinolysis</b> (mechanism poorly understood).</p>",
            q: [
              Q("When does the brain start extruding osmolytes in hyponatremia?", "On the first day", ["After 1 week", "After 1 month", "Only after correction"], "The brain begins extruding osmolytes within the first day of hyponatremia. After about 48 hours, adaptation is significant. That is why hyponatremia over 48 hours is treated as chronic."),
              Q("What is another name for osmotic demyelination syndrome?", "Central pontine myelinolysis", ["Wernicke encephalopathy", "Posterior reversible encephalopathy", "Guillain-Barré"], "Osmotic demyelination syndrome was first described in the pons, so it is also called central pontine myelinolysis. Rapid correction strips myelin from brain cells. Wernicke's is a thiamine deficiency.")
            ]
          }),
          S(124, "ODS: signs and who's at risk", {
            why: "<p>Onset <b>2-6 days</b> after correction; often <b>irreversible</b>. <b>Dysarthria, dysphagia</b>, seizures, <b>paralysis</b>, behavior changes, coma. Highest risk: <b>pre-menopausal women</b>, <b>liver disease</b>, <b>malnourished</b>, <b>alcoholic</b>, and <b>Na &lt; 105</b>.</p>",
            q: [
              Q("How long after correction do ODS symptoms appear?", "2-6 days", ["Within minutes", "After 4 weeks", "After 6 months"], "ODS symptoms appear 2-6 days after rapid correction. The delay makes it easy to miss the connection. That is why correction must be slow from the start."),
              Q("Which patient is at greatest ODS risk?", "A malnourished alcoholic woman with Na 104", ["A healthy man with Na 132", "A diabetic with hypertonic hyponatremia", "A child with mild dehydration"], "Alcoholism, malnutrition, female sex and very low sodium all raise ODS risk. A malnourished alcoholic woman with sodium 104 has all of them. A healthy man with mild hyponatremia is low risk.")
            ]
          }),
          S(125, "Course of osmotic demyelination", {
            pic: "<ul><li>Graph: plasma sodium falls from about 140 to about 105 over 50 hours (pre-surgery → seizures), then is rapidly corrected to about 132 by 100 hours (awake), then the patient deteriorates into coma or a vegetative state. Caption: seven previously healthy women with post-op hyponatremia and seizures; rapid correction was followed by late coma or permanent vegetative state, possibly from osmotic demyelination (Arieff, NEJM 1986).</li></ul>",
            why: "<p>The trap: the patient <b>wakes up</b> after rapid correction, then <b>deteriorates days later</b>.</p>",
            q: [
              Q("What happened to the women in the graph after rapid correction?", "They woke up, then later fell into coma or a vegetative state", ["They recovered fully", "They seized again immediately", "They became hypernatremic"], "In the graph, the women woke up after rapid correction, then days later fell into coma or a vegetative state. That delayed decline is typical of ODS. It is not a full recovery.")
            ]
          }),
          S(126, "ODS: prevention and treatment", {
            why: "<p><b>Prevention</b>: monitor sodium <b>q2-4 h</b> (more often the more severe). MRI may not show it for <b>up to 4 weeks</b>. Treatment: <b>re-lower the sodium with D5W</b>, partly effective at best.</p>",
            q: [
              Q("How is ODS treated?", "Re-lower the plasma sodium with D5W", ["Give more hypertonic saline", "Plasma exchange", "High-dose steroids"], "If sodium was corrected too fast, giving D5W can bring it back down. That may limit damage from ODS. More hypertonic saline would worsen it."),
              Q("Why can't MRI rule out early ODS?", "Demyelination may not show for up to 4 weeks", ["MRI can't see the pons", "MRI is contraindicated", "ODS is a lab diagnosis"], "MRI changes from demyelination can take up to 4 weeks to appear. Early MRI may be normal. So it cannot rule out ODS early.")
            ]
          })
        ],
        review: [
          Q("A cirrhotic woman's Na goes from 106 to 124 in 24 hours. Three days later she can't speak or swallow clearly. What is it?", "Osmotic demyelination syndrome", ["Stroke", "Hepatic encephalopathy only", "Hypernatremia"], "Her sodium rose 18 points in 24 hours, far above the safe limit. Three days later, trouble speaking and swallowing are classic ODS signs. Stroke and hepatic encephalopathy do not fit the timing."),
          Q("What is the best strategy against ODS?", "Prevent it by correcting slowly with frequent sodium checks", ["Early MRI", "Treat with D5W after symptoms", "Avoid treating hyponatremia"], "ODS is often irreversible, and treatment works poorly. The best strategy is to prevent it by correcting slowly and checking sodium often. Early MRI does not help."),
          Q("Why does rapid correction injure an adapted brain?", "Cells low on osmolytes shrink when sodium rises fast", ["Cells swell further", "Sodium enters neurons", "ADH rises"], "In chronic hyponatremia, brain cells have lost osmolytes to adapt. When sodium rises quickly, they cannot take osmolytes back fast enough, so water rushes out and they shrink. That damages myelin.")
        ]
      },
      /* ============================================================ 127-132 */
      {
        id: "lo15-hypernatremia", label: "LO 15", title: "Hypernatremia",
        objective: "LO 15: Discuss the situations predisposing to the development of hypernatremia, symptoms, signs, and treatment of hypernatremia including the rate of correction of the water deficit and consequences of a correction that is too rapid.",
        slides: [
          S(127, "Hypernatremia causes 1: osmotic diuresis", {
            why: "<p>Usually <b>excess water loss</b>, not sodium gain. Cause 1: <b>osmotic diuresis</b>: losing lots of free water to excrete a solute; <b>hyperglycemic hyperosmolar state</b> is frequent.</p>",
            q: [
              Q("What usually causes hypernatremia, water loss or sodium gain?", "Water loss", ["Sodium gain", "Both equally", "Potassium gain"], "Most hypernatremia comes from losing water rather than gaining sodium. The kidney or skin loses free water and the patient cannot drink enough. Sodium gain is less common."),
              Q("Which diabetic emergency commonly causes hypernatremia?", "Hyperglycemic hyperosmolar state", ["Hypoglycemia", "DKA with vomiting only", "Insulinoma"], "In hyperglycemic hyperosmolar state, very high glucose spills into the urine and pulls water with it. That osmotic diuresis loses more water than sodium. That causes hypernatremia.")
            ]
          }),
          S(128, "Hypernatremia causes 2-3: insensible losses and DI", {
            why: "<p>Cause 2: <b>high insensible losses</b> (fever, tachypnea, sweating). Cause 3: <b>diabetes insipidus</b>: can't reabsorb water in the collecting tubule; <b>central</b> or <b>nephrogenic</b>.</p>",
            q: [
              Q("What is the defect in diabetes insipidus?", "Inability to reabsorb water in the collecting tubule", ["Too much ADH", "Glucose in urine", "Salt wasting"], "In diabetes insipidus, ADH is missing or the kidney cannot respond to it. The collecting tubule cannot reabsorb water, so large amounts of dilute urine are lost. That causes hypernatremia."),
              Q("Which of these causes hypernatremia through insensible losses?", "Fever and tachypnea", ["Vomiting", "Diuretics", "Hyperglycemia"], "Fever and fast breathing increase water lost through the skin and lungs. Those insensible losses can cause hypernatremia. Vomiting and diuretics lose salt and water.")
            ]
          }),
          S(129, "Hypernatremia: signs and symptoms", {
            why: "<p><b>Hypovolemia</b>: tachycardia, low-ish BP, dizziness. <b>Severe</b>: <b>delirium, hyperthermia → coma</b>. Elderly may be atypical; <b>any mental status change is ominous</b>.</p>",
            q: [
              Q("Which findings mark severe hypernatremia?", "Delirium, hyperthermia and coma", ["Edema and JVD", "Bradycardia", "Polyphagia"], "In severe hypernatremia, brain cells shrink as water leaves them. That causes delirium, hyperthermia and coma. Edema and JVD are signs of overload."),
              Q("How should you read mild confusion in a hypernatremic elder?", "As ominous", ["As normal aging", "As unrelated", "As a sign of improvement"], "Elderly patients often present atypically. Mild confusion with hypernatremia can mean significant brain cell shrinkage. It should be treated as ominous.")
            ]
          }),
          S(130, "Treatment of hypernatremia: rate", {
            why: "<p>Correct <b>gradually over 48 h</b>: <b>≤ 0.5 mEq/L/h</b> and <b>≤ 10-12 mEq/L/day</b>. Too fast → <b>seizures and cerebral edema</b> (neurons swell). Check sodium <b>every 2-3 h</b> at first, then every 4 h.</p>",
            q: [
              Q("What is the daily limit for lowering sodium in hypernatremia?", "10-12 mEq/L", ["8 mEq/L", "20 mEq/L", "No limit"], "The brain adapts to hypernatremia by making osmolytes. Lowering sodium too fast makes water rush into cells. The deck limits correction to 10-12 mEq/L per day."),
              Q("What does too-rapid correction of hypernatremia cause?", "Seizures and cerebral edema", ["Osmotic demyelination", "Hypokalemia", "Heart block"], "In chronic hypernatremia, brain cells have built up osmolytes. If sodium falls too fast, water rushes into them, causing cerebral edema and seizures. That is the opposite of ODS.")
            ]
          }),
          S(131, "Treatment of hypernatremia: which fluid", {
            html: "<ul><li>Hypotensive patients will need 0.9% NS to expand intravascular volume first, even though this will not treat the elevated serum sodium.</li><li>It is more important to raise the blood pressure than correct the sodium in a hypotensive patient.</li><li>Non-hypotensive patients are best treated with <b>free water replacement: a hypotonic fluid such as D5W (or free water by mouth or feeding tube)</b>.</li></ul>" + NOTE,
            why: "<p><b>BP before sodium.</b> Once the pressure is safe, replace the <b>free water deficit</b> slowly.</p>",
            q: [
              Q("A hypernatremic patient is hypotensive. What comes first?", "0.9% NS to raise the BP", ["D5W to lower the sodium", "Free water by mouth", "3% saline"], "A hypotensive hypernatremic patient needs perfusion first. Normal saline raises blood pressure even though it does not lower sodium. Then free water can be given slowly."),
              Q("What fluid treats a normotensive hypernatremic patient?", "A hypotonic fluid such as D5W", ["0.9% NS", "3% saline", "Albumin"], "A normotensive hypernatremic patient has a free water deficit. A hypotonic fluid like D5W replaces water. Normal saline would add salt.")
            ]
          }),
          S(132, "Hypernatremia case: Yousef", {
            why: "<p><b>Yousef</b>, 92, lives alone, unreachable 3 days. T 99.7, RR 24, HR 112, <b>BP 88/40</b>, dry cracked lips, thick oral secretions, a little confused; <b>Na 153</b>, <b>pyuria</b>. <b>Answer</b>: no access to water plus probable UTI → hypernatremia. <b>NS first</b> for the hypotension, then slow free water replacement (≤ 10-12/day), and treat the UTI.</p>",
            q: [
              Q("Why did Yousef become hypernatremic?", "He couldn't get to water while sick, with fever and fast breathing", ["SIADH", "Beer potomania", "Too much salt in his diet"], "Yousef lives alone and could not get to water while sick, and fever and fast breathing increased his water loss. That caused a free water deficit. That is hypernatremia."),
              Q("What does Yousef need first?", "0.9% NS for his BP of 88/40", ["D5W wide open", "Fluid restriction", "Tolvaptan"], "Yousef's blood pressure is 88/40, so he needs perfusion first. Normal saline raises blood pressure. Then free water can be given slowly to lower sodium.")
            ]
          })
        ],
        review: [
          Q("A post-op pituitary patient makes 6 L of dilute urine and his sodium rises to 150. What is the cause?", "Central diabetes insipidus", ["SIADH", "Osmotic diuresis", "Hypervolemia"], "After pituitary surgery, ADH production can stop. Without ADH, the kidney makes large amounts of dilute urine, and sodium rises. That is central diabetes insipidus."),
          Q("A hypernatremic woman's sodium falls from 158 to 144 overnight and she seizes. Why?", "Correction was too fast and caused cerebral edema", ["Undercorrection", "Osmotic demyelination", "Hypoglycemia"], "Her sodium fell 14 points overnight, more than the 10-12 daily limit. Water rushed into her adapted brain cells, causing cerebral edema and seizures. That is too-rapid correction."),
          Q("A normotensive tube-fed man has Na 156. How do you fix it?", "Slowly replace free water over about 48 hours", ["NS bolus", "3% saline", "Fluid restriction"], "A normotensive tube-fed man with sodium 156 needs free water. It should be replaced slowly over about 48 hours to avoid cerebral edema. Saline or restriction would not help.")
        ]
      },
      /* ============================================================ 133-140 */
      {
        id: "lo16-siadh-csw", label: "LO 16", title: "SIADH vs cerebral salt wasting",
        objective: "LO 16: Review the pathophysiology of and etiologies of SIADH and contrast SIADH to cerebral salt wasting.",
        slides: [
          S(133, "SIADH: pathophysiology", {
            why: "<p>ADH secreted <b>without the normal stimulus</b>. Once ECF expands, the body <b>stops reabsorbing sodium</b> to stay euvolemic, so the urine is <b>inappropriately hypertonic</b> and contains sodium.</p>",
            q: [
              Q("Why are SIADH patients euvolemic despite retaining water?", "Once ECF expands, the kidney stops reabsorbing sodium", ["They lose water through the skin", "They never retain water", "ADH also causes diuresis"], "In SIADH, extra water expands volume, which triggers natriuretic peptides and suppresses aldosterone. The kidney then excretes more sodium. That keeps volume near normal.")
            ]
          }),
          S(134, "SIADH etiologies 1-3", {
            why: "<p><b>Paraneoplastic</b>: carcinomas of <b>lung, pancreas, prostate, kidney</b>. <b>Reset osmostat</b>: ADH released at normal osmolality (<b>elderly, TB, malnutrition</b>). <b>Major surgery / cardiac cath</b> (especially abdominal viscera; likely pain).</p>",
            q: [
              Q("Which carcinomas cause paraneoplastic SIADH on this slide?", "Lung, pancreas, prostate and renal", ["Skin, thyroid, breast", "Colon and rectum", "Brain and bone"], "Lung, pancreas, prostate and renal cancers can secrete ADH on their own. That causes paraneoplastic SIADH. Skin and thyroid cancers are not listed."),
              Q("Which populations get a reset osmostat?", "The elderly and patients with TB or malnutrition", ["Young athletes", "Pregnant teens", "Children with asthma"], "In the elderly and patients with TB or malnutrition, the osmotic threshold for ADH is lower. ADH is released at a lower sodium. That is a reset osmostat.")
            ]
          }),
          S(135, "SIADH etiology 4: medications", {
            why: "<p><b>Increase ADH production</b>: <b>SSRIs, tricyclics</b>, chemotherapy, <b>carbamazepine (Tegretol)</b>, <b>ecstasy</b>, neuroleptics. <b>Potentiate ADH action</b>: <b>carbamazepine</b>, <b>cyclophosphamide</b>, <b>NSAIDs</b>, <b>amiodarone</b>.</p>",
            q: [
              Q("Which drug both increases ADH production and potentiates its action?", "Carbamazepine (Tegretol)", ["Sertraline", "Amiodarone", "Ibuprofen"], "Carbamazepine both increases ADH release and makes the kidney more sensitive to it. That makes it a strong cause of SIADH. Sertraline only increases release."),
              Q("Which drug potentiates ADH action rather than increasing its release?", "Amiodarone", ["Fluoxetine", "Haloperidol", "Ecstasy"], "Amiodarone makes the kidney more sensitive to ADH rather than increasing its release. NSAIDs and cyclophosphamide work the same way. Fluoxetine and haloperidol increase release.")
            ]
          }),
          S(136, "SIADH etiologies 5-7", {
            why: "<p><b>Transsphenoidal pituitary surgery</b>: late complication, ADH leaks from the injured posterior pituitary, worst <b>POD 6-7</b>. <b>Pulmonary disease</b>: pneumonia (rare in asthma). <b>Others</b>: hypothyroidism, adrenal insufficiency, HIV, exogenous <b>DDAVP</b>, genetic.</p>",
            q: [
              Q("When is SIADH worst after transsphenoidal pituitary surgery?", "Post-op day 6-7", ["Post-op day 1", "During surgery", "After 1 year"], "After transsphenoidal pituitary surgery, injured cells leak stored ADH. SIADH is worst around post-op day 6-7. That is a late complication."),
              Q("Which exogenous hormone can cause SIADH?", "DDAVP (desmopressin)", ["Insulin", "Levothyroxine", "Prednisone"], "DDAVP (desmopressin) is a synthetic ADH. Giving it causes water retention like SIADH. Insulin and levothyroxine do not.")
            ]
          }),
          S(137, "SIADH lab picture", {
            why: "<p><b>Euvolemic hypotonic</b>: Na &lt; 135, osm &lt; 280, normal volume. Urine <b>inappropriately hypertonic</b>, <b>not maximally dilute</b>, and <b>contains sodium</b>, even though the body should be dumping free water.</p>",
            q: [
              Q("Which lab picture fits SIADH?", "Na < 135, serum osm < 280, euvolemic, concentrated urine with sodium", ["Na < 135, serum osm > 295, glucose 600", "Na > 145, dilute urine", "Na < 135, orthostatic, urine Na < 10"], "SIADH causes low sodium, low serum osmolality and normal volume, with concentrated urine and high urine sodium. That is the typical lab picture. High glucose would cause hypertonic hyponatremia.")
            ]
          }),
          S(138, "SIADH treatment", {
            why: "<p><b>Step 1</b>: fix reversible causes (stop a drug; treat pain, cancer or infection). <b>Step 2</b>: fluid restrict (often fails long-term). <b>Step 3</b>: <b>salt tablets 1 g three times daily with meals</b>.</p>",
            q: [
              Q("What is step 3 of SIADH treatment?", "Salt tablets with meals", ["NS infusion", "Loop diuretic alone", "Desmopressin"], "After fixing reversible causes and trying fluid restriction, salt tablets with meals are step 3. They add solute without water. NS and desmopressin are not used."),
              Q("What is step 1 of SIADH treatment?", "Fix reversible causes", ["Salt tablets", "Tolvaptan", "Fluid restriction"], "Step 1 is to fix reversible causes like stopping a drug or treating pain, cancer or infection. Removing the stimulus can cure SIADH. Other steps come after.")
            ]
          }),
          S(139, "Cerebral salt wasting: what it is", {
            why: "<p>Hyponatremia <b>and ECF volume depletion</b> from <b>urinary sodium loss</b> after a CNS event, especially <b>SAH</b>. Better called <b>renal salt wasting</b> (can occur without CNS injury). Poor <b>proximal tubule</b> sodium reabsorption; mechanism unclear.</p>",
            q: [
              Q("Which CNS event is most linked to cerebral salt wasting?", "Subarachnoid hemorrhage", ["Migraine", "Concussion without bleeding", "Bell's palsy"], "Cerebral salt wasting is most linked to subarachnoid hemorrhage. The brain injury causes the kidney to lose sodium. Migraine and Bell's palsy do not."),
              Q("Where in the nephron is sodium poorly reabsorbed in CSW?", "The proximal tubule", ["The collecting duct", "The loop of Henle", "The glomerulus"], "The deck says cerebral salt wasting involves poor sodium reabsorption in the proximal tubule. That causes sodium loss in the urine. That is why it is also called renal salt wasting.")
            ]
          }),
          S(140, "Cerebral salt wasting: findings and treatment", {
            why: "<p><b>Volume depleted</b>: hypotension, poor turgor → ADH → water retained, but the kidney keeps wasting sodium → worse dehydration. Treatment: <b>isotonic saline</b> (not water restriction); 3% occasionally; <b>salt tablets</b> chronically. <b>Contrast</b>: SIADH is euvolemic and fluid-restricted.</p>",
            q: [
              Q("What is the treatment of choice for cerebral salt wasting?", "Isotonic saline", ["Water restriction", "Tolvaptan", "Furosemide"], "Cerebral salt wasting causes sodium and volume loss. Isotonic saline replaces both. Water restriction would worsen hypovolemia."),
              Q("What single finding best separates CSW from SIADH?", "Volume status: CSW is hypovolemic, SIADH euvolemic", ["Urine sodium: high in both", "Serum sodium: low in both", "Serum osmolality: low in both"], "Both CSW and SIADH have high urine sodium and low serum sodium. CSW is hypovolemic, while SIADH is euvolemic. Volume status separates them.")
            ]
          })
        ],
        review: [
          Q("Ten days after a subarachnoid hemorrhage, a man is hypotensive with Na 127 and urine Na 90. What is it, and the fix?", "Cerebral salt wasting; isotonic saline", ["SIADH; fluid restriction", "DI; desmopressin", "Beer potomania; urea"], "Ten days after SAH, hypotension with low sodium and high urine sodium fits cerebral salt wasting. He needs isotonic saline. Fluid restriction would worsen hypovolemia."),
          Q("A woman on carbamazepine has euvolemic hyponatremia with concentrated urine. What is step 1?", "Stop or change the carbamazepine", ["Start salt tablets", "Give NS", "Start tolvaptan"], "Carbamazepine is a common cause of SIADH. Step 1 is to stop or change the drug. Other treatments come after."),
          Q("Which pair has opposite treatments despite both having high urine sodium?", "SIADH and cerebral salt wasting", ["SIADH and psychogenic polydipsia", "Heart failure and cirrhosis", "Hypovolemia and diuretic use"], "SIADH and cerebral salt wasting both have high urine sodium. SIADH needs fluid restriction, while CSW needs saline. Volume status decides.")
        ]
      },
      /* ============================================================ 141-145 */
      {
        id: "cases", label: "LO 11, 15, 16", title: "Put it together: Sally, Cherry, Jane",
        objective: "Cases from the end of the deck applying LO 11 (hyponatremia treatment), LO 15 (hypernatremia) and LO 16 (SIADH).",
        slides: [
          S(141, "Case: Sally, part 1", {
            why: "<p><b>Sally</b>, 67, metastatic endometrial cancer, big pelvic resection, DVTs, HIT, aspiration pneumonia. <b>NG tube feeds at 90 mL/h</b>; she <b>responds only to pain</b>. A patient who <b>can't ask for water</b> and depends on what we give her.</p>",
            q: [
              Q("Why is Sally at risk of hypernatremia?", "She can't sense or ask for water and depends on tube feeds", ["She drinks too much water", "She has SIADH", "She is on a fluid restriction"], "Sally cannot sense thirst or ask for water and depends on tube feeds. If free water is not given, she will become hypernatremic. That is her risk.")
            ]
          }),
          S(142, "Case: Sally, part 2", {
            why: "<p>IV out Sunday, not replaced until late Monday; labs first redrawn Tuesday: <b>Na 162</b>. <b>Our answer</b>: a free water deficit (tube feeds without free water flushes, no IV, no thirst response). Check BP: if hypotensive, NS first. Then replace <b>free water</b> (flushes via the NG tube or D5W) slowly: <b>≤ 0.5 mEq/L/h, ≤ 10-12/day</b>, over about 48 h, sodium every 2-3 h at first.</p>" + OURS,
            q: [
              Q("Sally's sodium is 162 and her BP is stable. What do you give?", "Free water via the NG tube or D5W, slowly", ["0.9% NS bolus", "3% saline", "A fluid restriction"], "Sally's sodium is 162 and her blood pressure is stable. She has a free water deficit and needs free water through the NG tube or D5W, given slowly. Saline would add salt."),
              Q("How far may Sally's sodium fall in the first day?", "About 10-12 mEq/L", ["To 140", "About 20 mEq/L", "About 2 mEq/L only"], "The deck limits hypernatremia correction to about 10-12 mEq/L in the first day. Faster correction risks cerebral edema. So Sally's sodium should fall slowly.")
            ]
          }),
          S(143, "Case: Cherry, part 1", {
            why: "<p><b>Cherry</b>, 44, type 2 DM, cervical fusion 2 days ago; <b>dexamethasone</b> for cord edema; morphine PCA with <b>D5 ½NS at 75 mL/h</b>; <b>nausea and vomiting</b> with oral Vicodin, no oral intake. Every arrow points one way: <b>hypotonic fluid + ADH from pain, nausea and opioids</b> (post-op hyponatremia). Steroids can also raise her <b>glucose</b>.</p>",
            q: [
              Q("Which three ADH triggers does Cherry have?", "Pain, nausea and opioids after surgery", ["Thirst, fever and hypertension", "Heart failure, cirrhosis and nephrosis", "Lithium, DI and diuretics"], "After surgery, Cherry has pain, nausea and opioids, all of which trigger ADH. She is also getting hypotonic fluid. That sets her up for hyponatremia.")
            ]
          }),
          S(144, "Case: Cherry, part 2", {
            why: "<p>POD 3: <b>lethargic and inappropriate</b>, oriented, nonfocal. <b>Our answer</b>: check sodium, <b>glucose</b> (steroids + DM: correct the sodium if high), serum osm, urine Na and osm. Likely <b>euvolemic post-op hyponatremia</b> from D5 ½NS plus pain/nausea/opioid ADH: <b>stop the hypotonic fluid</b>, treat pain and nausea, restrict free water; if she seizes or worsens, <b>3% saline 100 mL</b>. Because she is symptomatic and acute, she is high risk.</p>" + OURS,
            q: [
              Q("Cherry is lethargic on POD 3. Which lab besides sodium must you check, given her steroids and diabetes?", "Glucose", ["Lipase", "Troponin", "Ammonia"], "Steroids and diabetes raise blood glucose. High glucose can lower measured sodium by pulling water into the blood. Checking glucose is essential."),
              Q("If Cherry has euvolemic post-op hyponatremia, what is the first fix?", "Stop the D5 ½NS and treat pain and nausea", ["Increase the D5 ½NS", "Give NS 2 L", "Start tolvaptan"], "If Cherry has euvolemic post-op hyponatremia, the first fix is to stop the hypotonic fluid and treat pain and nausea. That removes the water source and ADH triggers. More fluid would worsen it.")
            ]
          }),
          S(145, "Case: Jane Doe", {
            why: "<p><b>Jane Doe</b>, young woman found unresponsive, <b>Na 110</b>. <b>Our answer</b>: severe symptoms → <b>100 mL 3% saline over 10 min now</b> (repeat up to twice), goal +4-6, then ≤ 8 in 24 h. Work-up: serum osm, glucose, urine Na and osm, volume exam, tox (ecstasy, psychosis/polydipsia). She is a <b>young woman with a very low sodium</b>: high risk for both herniation and ODS, so check sodium hourly.</p>" + OURS,
            q: [
              Q("Jane Doe is unresponsive with Na 110. What do you do first?", "Give 100 mL of 3% saline over 10 minutes", ["Restrict fluids", "Wait for urine studies", "Give D5W"], "Jane Doe is unresponsive with sodium 110, which is a severe symptom. A 100 mL bolus of 3% saline over 10 minutes raises sodium out of danger. Waiting would be dangerous."),
              Q("Why is Jane Doe at special risk during correction?", "Young women with very low sodium are at highest ODS risk", ["Men are at higher risk", "Her sodium is too high", "She can't develop ODS"], "Young women with very low sodium are at the highest risk of ODS during correction. Correction must be slow after the urgent boost. That protects her brain.")
            ]
          })
        ],
        review: [
          Q("An obtunded nursing-home resident on tube feeds has Na 160 and BP 84/50. What is the order of treatment?", "NS for BP first, then slow free water", ["Free water first, then NS", "3% saline", "Fluid restriction"], "A hypotensive tube-fed patient with sodium 160 needs perfusion first. Normal saline raises blood pressure, then free water is given slowly. Fixing sodium first would risk shock."),
          Q("A post-op patient on hypotonic fluids with pain and nausea becomes confused; Na 122. What is the first fix if she isn't seizing?", "Stop the hypotonic fluid and treat the pain and nausea", ["Add D5W", "NS 2 L wide open", "Discharge home"], "Hypotonic fluids plus pain and nausea drive ADH and water retention. If she is not seizing, stopping the hypotonic fluid and treating pain and nausea is the first fix. More water would worsen it."),
          Q("A young woman with Na 110 seizes. What is the goal of the first hours of treatment?", "Raise the sodium 4-6 mEq/L with 3% saline", ["Raise it to 135", "Lower it further", "Raise it 15 mEq/L"], "The urgent goal in a seizing woman with sodium 110 is to raise sodium 4-6 mEq/L with 3% saline. That stops the seizure. Raising it further risks ODS.")
        ]
      }
    ]
  });
})();
