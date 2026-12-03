/* GU Tiers: Electrolytes (K, Mg, Cl, Phos) (Wireman, 166 slides), all three tiers, story format.
   Facts follow source-material/text/electrolytes.md; anything not in the deck is marked "(standard teaching)".
   This lecture's LOs ask for serum cutoffs and for doses (PO/IV potassium, the hyperkalemia drugs, IV magnesium,
   phosphate repletion thresholds), so those are tested; other statistics are not. Drugs are named by generic AND brand
   (brands not on the slides are standard teaching).
   Chunk ids are progress keys and question order is too: never rename a chunk, only append pages and questions. */
(function () {
  "use strict";
  var T = window.GU_TIERS;
  if (!T) return;
  var D = "lytes";
  function Q(prompt, answer, wrong, why) { return { prompt: prompt, answer: answer, wrong: wrong, why: why }; }
  function hy(x) { return '<div class="box-hy"><span class="lbl">Key idea</span>' + x + "</div>"; }
  function mn(x) { return '<div class="box-mnemonic"><span class="lbl">Memory hook</span>' + x + "</div>"; }
  function std(x) { return '<div class="box-fix"><span class="lbl">Standard teaching</span>' + x + "</div>"; }

  /* =============================== TIER 1 · FOUNDATIONS =============================== */
  T.units["t1|electrolytes"] = { chunks: [
    { id: "compartments", title: "Inside the cell vs outside", goal: "Water is about 60% of body weight. Two thirds sits inside cells (ICF), one third outside (ECF); the ECF is 4/5 interstitial and 1/5 plasma. Inside: potassium and magnesium (cations), phosphate and proteins (anions). Outside: sodium (cation), chloride and bicarbonate (anions). A blood draw measures only the plasma, a small slice of the total.",
      pages: [
        { title: "Where the water is", fig: { type: "slide", deck: D, n: 11 },
          html: "<p>Total body water is about <strong>60% of body weight</strong> (less with more body fat). <strong>Two thirds</strong> is inside cells; <strong>one third</strong> is outside, and of that, 4/5 is between cells (interstitial) and only <strong>1/5 is plasma</strong>.</p>" },
        { title: "Who lives where", fig: { type: "vs", a: ["Inside cells (ICF, 2/3)", "mid", ["Cations: K⁺, Mg²⁺", "Anions: phosphate, proteins"]], b: ["Outside cells (ECF, 1/3)", "mid", ["Cation: Na⁺", "Anions: Cl⁻, HCO3⁻"]] },
          html: "<p>Draw it once and you'll never forget it: a big circle (the cell) full of <strong>K and Mg with phosphate</strong>, sitting in a sea of <strong>salt water: Na and Cl</strong> with bicarbonate.</p>" + mn("Inside the cell: <strong>K</strong>eep <strong>M</strong>y <strong>P</strong>hosphate (K, Mg, phos). Outside: <strong>salt</strong> (NaCl) plus bicarb.") },
        { title: "A blood draw is a keyhole", fig: { type: "bars", items: [["All body water", 100, "60% of weight", "mid"], ["Outside cells", 33, "1/3", "mid"], ["Plasma (what we draw)", 7, "1/5 of ECF", "bad"]], note: "Serum electrolytes measure only the plasma slice." },
          html: "<p>So a serum potassium is a peek at a tiny compartment. Most of the body's potassium is inside cells, so a <strong>shift</strong> between inside and outside can change the number without changing the total.</p>" }
      ],
      remember: ["ICF = 2/3 of body water; ECF = 1/3 (interstitial 4/5, plasma 1/5).", "ICF: K⁺, Mg²⁺, phosphate, proteins.", "ECF: Na⁺, Cl⁻, HCO3⁻.", "Serum levels measure only the plasma."],
      check: [
        Q("What is the most abundant cation in the extracellular fluid?", "Sodium", ["Potassium", "Calcium", "Magnesium"], "Sodium dominates outside the cell; potassium dominates inside."),
        Q("About how much of total body water is inside cells?", "Two thirds", ["One third", "One fifth", "Half"], "The ICF holds 2/3 of body water and the ECF 1/3."),
        Q("Which anion is most abundant inside cells?", "Phosphate", ["Chloride", "Bicarbonate", "Sulfate"], "Phosphate (with proteins) is the main intracellular anion; chloride lives outside.")
      ],
      bank: [Q("A serum electrolyte level measures which compartment?", "Plasma", ["Intracellular fluid", "All extracellular fluid", "Interstitial fluid"], "A blood draw samples the plasma, only 1/5 of the ECF.")] },

    { id: "panels", title: "What's on the panel", goal: "A BMP has Na, K, Cl, CO2/bicarb, BUN, creatinine, glucose, with calcium often the 8th test. A CMP adds albumin, total protein, AST, ALT, bilirubin and ALP. Magnesium and phosphate are on NEITHER, so they must be ordered separately. Units: mEq/L (US) or mmol/L (SI); ranges vary by lab. Urine electrolytes (24-hour or spot) show whether the kidney is wasting or holding an ion. High levels come from too much ion, a shift out of cells, or water loss; low levels from depletion, a shift into cells, or water gain. How fast it changes decides how bad the symptoms are, and correction should match that pace.",
      pages: [
        { title: "The BMP and CMP", fig: { type: "slide", deck: D, n: 16 },
          html: "<p><strong>BMP</strong>: sodium, potassium, chloride, CO2/bicarb, BUN, creatinine, glucose (calcium often the 8th). <strong>CMP</strong>: all of that plus albumin, total protein, AST, ALT, bilirubin, ALP.</p>" + hy("<strong>Magnesium and phosphate are on neither panel.</strong> If you want them, order them.") },
        { title: "Why a number moves", fig: { type: "vs", a: ["High value", "bad", ["Too much of the ion", "Shift out of cells", "Relative water loss"]], b: ["Low value", "bad", ["Too little of the ion", "Shift into cells", "Relative water gain"]] },
          html: "<p>Three reasons each way. Before you replace or remove an ion, ask which one is happening: a <strong>shift</strong> or a <strong>water</strong> problem needs a different fix than a true deficit.</p>" },
        { title: "Speed matters", fig: { type: "vs", a: ["Rapid change", "bad", ["Poorly tolerated", "More symptoms"]], b: ["Slow change", "good", ["Better tolerated", "Fewer symptoms"]] },
          html: "<p>The <strong>rate</strong> of change usually sets the severity. Correct over about the same time it took to develop.</p>" },
        { title: "Asking the kidney", fig: { type: "flow", steps: ["Serum level abnormal", "Check urine level", "Kidney wasting? → renal cause", "Kidney holding? → non-renal cause"], hi: 1 },
          html: "<p><strong>Urine electrolytes</strong> (24-hour, more accurate; or spot, faster) show whether the kidney is excreting or retaining the ion. You'll use this for potassium, magnesium and phosphate.</p>" }
      ],
      remember: ["Mg and phos are not on a BMP or CMP: order them.", "High = excess, shift out, water loss; low = depletion, shift in, water gain.", "Fast change = worse symptoms; correct at the pace it developed.", "Urine electrolytes tell renal from non-renal."],
      check: [
        Q("A patient has muscle cramps; the CMP is normal. Which electrolytes have NOT been checked yet?", "Magnesium and phosphate", ["Sodium and chloride", "Potassium and calcium", "Bicarbonate and glucose"], "Mg and phos are on neither the BMP nor the CMP and must be ordered separately."),
        Q("Which is a cause of a LOW serum level of an ion without any real loss from the body?", "A shift of the ion into cells", ["A shift of the ion out of cells", "Relative water loss", "Excess intake"], "Shifting the ion into cells lowers the serum value while the total stays the same."),
        Q("Two patients have the same potassium; one dropped over hours, one over weeks. Who has more symptoms?", "The one whose level dropped over hours", ["The one whose level dropped over weeks", "Both the same", "Neither; potassium causes no symptoms"], "Rapid changes are less tolerated than slow ones.")
      ],
      bank: [Q("What do urine electrolytes add to a serum level?", "Whether the kidney is wasting or holding the ion", ["The total body amount", "The intracellular level", "The rate of dietary intake"], "Urine levels show the kidney's role: renal loss vs an appropriate response.")] },

    { id: "k-basics", title: "Meet potassium", goal: "Potassium is the major intracellular cation: 98% of it is inside cells, mostly muscle. It comes from fruits and vegetables and about 90% is absorbed in the intestines, mostly the small intestine. The kidneys excrete about 90% (the rest in stool and sweat). Normal serum: about 3.7-5.2 mEq/L (deck range; labs vary). It drives nerve conduction and muscle contraction, so too little or too much hits the heart and muscles.",
      pages: [
        { title: "Almost all of it is inside", fig: { type: "bars", items: [["Inside cells (mostly muscle)", 98, "98%", "good"], ["Outside cells", 2, "2%", "bad"]], note: "The tiny outside slice is what the lab measures." },
          html: "<p>Potassium is the major <strong>intracellular</strong> cation, mostly in <strong>muscle</strong>. Because only ~2% is outside, a small shift in or out makes a big change in the serum level.</p>" },
        { title: "Where it comes from", fig: { type: "slide", deck: D, n: 23 },
          html: "<p><strong>Fruits and vegetables</strong>: dried figs and molasses top the list, then dried fruit, nuts, avocados, bran, lima beans, bananas, oranges, potatoes, spinach. About <strong>90% is absorbed</strong> by passive diffusion, mostly in the <strong>small intestine</strong>.</p>" },
        { title: "Where it goes", fig: { type: "flow", steps: ["Eat 40-120 mEq/day", "Absorb ~90% (small intestine)", "Kidneys excrete ~90%", "Stool and sweat: the rest"], hi: 2 },
          html: "<p>The <strong>kidney</strong> is the main exit. It can raise excretion a lot, but it <strong>always wastes some</strong> potassium, so a person who stops eating it slowly runs low.</p>" },
        { title: "Why it matters", fig: { type: "tiles", items: [["⚡", "Nerve impulses", "Na/K gradient"], ["💪", "Muscle contraction", "skeletal and heart"], ["💧", "Cell volume", "stops cell swelling"], ["🍞", "Glycogen, protein", "stores glucose"]] },
          html: "<p>The sodium-potassium gradient makes the electrical potential for nerves and muscle. That's why potassium problems show up as <strong>weakness, paralysis and arrhythmias</strong>.</p>" }
      ],
      remember: ["98% inside cells, mainly muscle.", "Fruits and veg; ~90% absorbed in the small intestine.", "Kidneys excrete ~90%; they always waste some.", "Normal ~3.7-5.2 mEq/L (lab ranges vary)."],
      check: [
        Q("Which tissue holds most of the body's potassium?", "Skeletal muscle", ["Bone", "Plasma", "Liver"], "98% of potassium is intracellular, mainly in muscle."),
        Q("Where is dietary potassium mostly absorbed?", "The small intestine", ["The stomach", "The colon", "The kidney"], "About 90% is absorbed by passive diffusion, mainly in the small intestine."),
        Q("What is the main route of potassium excretion?", "The kidneys", ["Stool", "Sweat", "The lungs"], "About 90% leaves in urine; stool and sweat carry the rest.")
      ],
      bank: [Q("Why does a small shift of potassium into cells change the serum level so much?", "Only about 2% of potassium is outside cells", ["Potassium is mostly in bone", "The kidney stops working", "Potassium is not measured in plasma"], "With so little outside, moving a little in or out swings the serum value.")] },

    { id: "hypok-core", title: "Low potassium", goal: "Hypokalemia: K < 3.5 mEq/L; critical < 2.5. Four mechanisms: low intake (rarely alone), shift into cells, non-renal loss (GI, sweat) and renal loss. Drugs are the most common cause in the US (diuretics above all). Usually no symptoms until < 3.0: weakness, cramps, constipation. Below 2.5: hyporeflexia, rhabdomyolysis, confusion; below 2.0: flaccid paralysis and respiratory failure. The danger is ventricular arrhythmias. EKG: flat, broad T waves with prominent U waves, long QT.",
      pages: [
        { title: "Where low starts", fig: { type: "meter", label: "Serum potassium (mEq/L)", value: 2.8, pin: "2.8", min: 1.5, max: 5.5, bands: [[2.0, "paralysis", "bad"], [2.5, "critical", "bad"], [3.0, "symptoms", "ok"], [3.5, "mild", "ok"], [5.5, "normal", "good"]] },
          html: "<p><strong>Hypokalemia is K &lt; 3.5 mEq/L</strong>; <strong>critically low is &lt; 2.5</strong>. The worst consequences: dangerous <strong>arrhythmias</strong>, <strong>paralysis</strong> (including respiratory failure) and <strong>rhabdomyolysis</strong>.</p>" },
        { title: "Four ways to run low", fig: { type: "tiles", items: [["🍽️", "Low intake", "rarely alone"], ["➡️", "Shift into cells", "insulin, β-agonists, alkalosis"], ["💩", "Non-renal loss", "diarrhea, sweat"], ["🚽", "Renal loss", "diuretics, aldosterone"]], hi: 3 },
          html: "<p>Low intake almost never does it alone; it makes another cause worse. In the <strong>US the most common cause is drugs</strong>, especially <strong>loop and thiazide diuretics</strong>. Worldwide, it's <strong>diarrhea</strong>.</p>" },
        { title: "Mrs. Ortiz's weak legs", fig: { type: "patient", icon: "👩", name: "Mrs. Ortiz, 68", line: "Started furosemide (Lasix) for swelling 3 weeks ago. Now weak, crampy legs and constipation.", chips: [["K⁺", "2.9 mEq/L", "bad"], ["EKG", "U waves", "bad"]] },
          html: "<p>Symptoms usually wait until <strong>K &lt; 3.0</strong>: thirst, nausea, <strong>constipation</strong>, abdominal distension, generalized <strong>weakness and cramps</strong>. Below 2.5: <strong>hyporeflexia, rhabdomyolysis, confusion</strong>. Below 2.0: <strong>flaccid paralysis and respiratory failure</strong> from a weak diaphragm.</p>" },
        { title: "The low-K EKG", fig: { type: "kwave", stage: "lowk" },
          html: "<p>Hallmark: <strong>flattened, broad T waves with a prominent U wave</strong>; the QT may lengthen. Ectopic ventricular beats can lead to <strong>VT</strong>. Risk is highest in older patients, heart disease and those on antiarrhythmics such as digoxin (Lanoxin).</p>" + mn("Low K: the T wave <strong>sinks</strong> and a little <strong>U</strong> pops up behind it.") }
      ],
      remember: ["< 3.5 = hypokalemia; < 2.5 = critical.", "US: drugs (diuretics) most common; worldwide: diarrhea.", "Symptoms below 3.0; paralysis below 2.0.", "EKG: flat T, U wave, long QT → VT."],
      check: [
        Q("What serum potassium defines hypokalemia?", "Less than 3.5 mEq/L", ["Less than 4.5 mEq/L", "Less than 2.5 mEq/L", "Less than 3.0 mEq/L"], "Hypokalemia is K < 3.5; < 2.5 is critical."),
        Q("What is the hallmark EKG finding of hypokalemia?", "Prominent U waves with flat T waves", ["Peaked T waves", "Prolonged PR interval", "A sine wave"], "Low K flattens and broadens the T and brings out a U wave."),
        Q("What is the most common cause of hypokalemia in the US?", "Drugs, especially diuretics", ["Low dietary intake", "Infectious diarrhea", "Hypokalemic periodic paralysis"], "Medications, chiefly loop and thiazide diuretics, top the US list.")
      ],
      bank: [Q("At about what potassium level do flaccid paralysis and respiratory failure appear?", "Below 2.0 mEq/L", ["Below 3.5 mEq/L", "Below 3.0 mEq/L", "Above 6.0 mEq/L"], "Below 2.0 the diaphragm weakens enough to cause respiratory failure.")] },

    { id: "hyperk-core", title: "High potassium", goal: "Hyperkalemia: K > 5.5 mEq/L; critical > 6.5. Healthy kidneys adapt to high intake, so true hyperkalemia is usually multifactorial. The most common cause overall is pseudohyperkalemia (a bad draw); the most common cause of TRUE hyperkalemia is kidney failure. Usually silent until about 6.0: paresthesias, ascending weakness, arrhythmias. EKG by level: > 6.0 peaked T; > 7.5 long PR and wide QRS; > 9.0 sine wave; then VF and asystole.",
      pages: [
        { title: "Where high starts", fig: { type: "meter", label: "Serum potassium (mEq/L)", value: 7.0, pin: "7.0", min: 3.5, max: 10, bands: [[5.5, "normal", "good"], [6.5, "mild-moderate", "ok"], [7.5, "severe", "bad"], [9, "PR, QRS", "bad"], [10, "sine", "bad"]] },
          html: "<p><strong>Hyperkalemia is K &gt; 5.5 mEq/L</strong>; <strong>critical is &gt; 6.5</strong>. Healthy kidneys raise excretion when you eat more (<strong>potassium adaptation</strong>), so eating potassium alone rarely does it unless it's sudden.</p>" },
        { title: "First, is it real?", fig: { type: "vs", a: ["Pseudohyperkalemia", "ok", ["MCC overall", "Hemolyzed or traumatic draw", "Tight tourniquet, fist clenching", "Old sample; very high platelets or WBCs"]], b: ["True hyperkalemia", "bad", ["MCC: kidney failure (AKI or CKD)", "Drugs, acidosis, cell breakdown", "Usually several causes together"]] },
          html: "<p>Before you treat a surprise high K in a well patient, <strong>repeat it</strong>. Cells broken during or after the draw release potassium into the tube.</p>" },
        { title: "The EKG ladder", fig: { type: "slide", deck: D, n: 57 },
          html: "<p>As K rises: <strong>peaked T waves (&gt; 6.0)</strong> → <strong>long PR and wide QRS (&gt; 7.5)</strong> → <strong>sine wave (&gt; 9.0)</strong> → <strong>VF → asystole</strong>. Symptoms (paresthesias, ascending weakness, arrhythmias) usually start around 6.0.</p>" },
        { title: "Peaked T", fig: { type: "kwave", stage: "peaked" },
          html: "<p>Tall, narrow, <strong>tented T waves</strong> are the first sign. Any EKG change makes it <strong>severe</strong>, whatever the number.</p>" + mn("High K: the T wave <strong>stands up tall</strong>, then the whole beat <strong>melts</strong> into a sine wave.") }
      ],
      remember: ["> 5.5 = hyperkalemia; > 6.5 = critical.", "MCC overall: pseudohyperkalemia; MCC of true: kidney failure.", "Peaked T > 6 → PR/QRS > 7.5 → sine > 9 → VF/asystole.", "Any EKG change = severe."],
      check: [
        Q("What is the most common cause of a high potassium result in the general population?", "Pseudohyperkalemia from the blood draw", ["Kidney failure", "Eating bananas", "Metabolic acidosis"], "Cells lysed during or after the draw release K into the sample."),
        Q("What is the most common cause of TRUE hyperkalemia?", "Kidney failure", ["High dietary potassium", "Beta-agonist use", "Alkalosis"], "Failing kidneys can't excrete potassium; renal failure is the MCC of true hyperkalemia."),
        Q("Which is the first EKG change as potassium rises above 6.0?", "Peaked T waves", ["U waves", "Sine wave", "Widened QRS"], "Tented T waves appear first; PR and QRS changes come above 7.5.")
      ],
      bank: [Q("A potassium of 9.5 mEq/L would most likely show which EKG pattern?", "A sine wave", ["Isolated peaked T waves", "Prominent U waves", "A normal EKG"], "Above 9.0 the QRS and T merge into a sine wave before VF.")] },

    { id: "k-heart", title: "Why potassium is a heart problem", goal: "Both low and high potassium destabilize the cardiac membrane. Low K: flat T, U waves, long QT, ectopy and VT. High K: peaked T, long PR, wide QRS, sine wave, VF, asystole. So both need EKG monitoring when significant, and potassium is never given as an IV push, because a bolus can stop the heart.",
      pages: [
        { title: "Two ways to break the rhythm", fig: { type: "vs", a: ["Low K", "bad", ["Flat, broad T", "U wave", "Long QT", "Ectopy → VT"]], b: ["High K", "bad", ["Peaked T", "Long PR, wide QRS", "Sine wave", "VF → asystole"]] },
          html: "<p>The heart runs on the potassium gradient. Push it either way and the rhythm becomes unstable. That's why both are emergencies when severe.</p>" },
        { title: "Normal, low, high", fig: { type: "kwave", stage: "normal" },
          html: "<p>Keep a normal beat in your head: small P, narrow QRS, a modest T. Low K <strong>sinks the T and adds a U</strong>; high K <strong>spikes the T</strong>, then <strong>widens everything</strong>.</p>" },
        { title: "Never a push", fig: { type: "flow", steps: ["IV potassium given fast", "Serum K jumps", "Heart membrane can't fire", "Cardiac arrest"], hi: 3 },
          html: "<p>Potassium chloride is the drug used to <strong>stop the heart</strong> in lethal injection. So IV potassium is <strong>always diluted, run on a pump</strong>, and <strong>never pushed</strong>.</p>" + hy("Potassium: never IV push. Pump only, with a speed limit.") }
      ],
      remember: ["Low and high K both cause deadly arrhythmias.", "Low: U waves, long QT, VT. High: peaked T, wide QRS, sine, VF.", "IV potassium is never pushed: it can stop the heart."],
      check: [
        Q("Why is IV potassium never given as a push?", "A rapid bolus can cause cardiac arrest", ["It burns the vein only", "It is inactivated in the blood", "It causes hypoglycemia"], "A sudden jump in serum K stops the heart; that's why KCl is used in lethal injection."),
        Q("Which EKG finding fits high potassium rather than low?", "Widened QRS", ["U wave", "Flattened T wave", "Long QT with U wave"], "Wide QRS appears in severe hyperkalemia; U waves mark hypokalemia."),
        Q("Which arrhythmia is the classic end point of severe hyperkalemia?", "Ventricular fibrillation then asystole", ["Atrial flutter", "Sinus tachycardia", "First-degree block only"], "After the sine wave, the rhythm degenerates to VF and asystole.")
      ],
      bank: [Q("A patient with K 2.6 has frequent PVCs. What is the main risk?", "Ventricular tachycardia", ["Peaked T waves", "Sine wave", "Complete heart block from high K"], "Low K causes ventricular ectopy that can progress to VT.")] },

    { id: "mg-core", title: "Magnesium: the orphan", goal: "Magnesium is mostly intracellular (60% bone, the rest soft tissue, < 1% in serum). Normal 1.5-2.5 mEq/L. It is 'the orphan': no hormone directly regulates it and bone/cells don't readily exchange it with the blood, so a deficit or excess in the blood persists for weeks. The kidney (mainly loop of Henle) is the main regulator. Sources: fiber foods, nuts, seeds, leafy greens, legumes. Low Mg (< 1.5) causes refractory low K and low Ca, and torsades. High Mg (> 2.5) is rare and almost always kidney failure or too much given.",
      pages: [
        { title: "No parent to fix it", fig: { type: "tiles", items: [["🚫", "No hormone", "nothing directly adjusts Mg"], ["🦴", "Bone is slow", "weeks to equilibrate"], ["🫘", "Kidney does it all", "loop of Henle reabsorbs most"]], hi: 0 },
          html: "<p>Sodium has ADH and aldosterone, calcium has PTH. <strong>Magnesium has nobody</strong>: it's the <strong>orphan</strong>. It doesn't move readily between bone/cells and blood, so a low or high level in the blood <strong>persists</strong>.</p>" + mn("The <strong>orphan</strong> electrolyte = <strong>M</strong>agnesium: no hormone to look after it.") },
        { title: "Where it comes from", fig: { type: "tiles", items: [["🥜", "Nuts and seeds", ""], ["🥬", "Leafy greens", ""], ["🫘", "Legumes", ""], ["🥣", "Fiber, fortified cereal", ""]] },
          html: "<p>Any food with <strong>dietary fiber</strong>. Magnesium is a cofactor for <strong>300+ enzymes</strong> and helps move calcium and potassium across membranes, which is why low Mg drags K and Ca down with it.</p>" },
        { title: "Low vs high", fig: { type: "vs", a: ["Hypomagnesemia (< 1.5)", "bad", ["Alcohol, diarrhea, diuretics, PPIs", "Refractory low K and low Ca", "Torsades de pointes"]], b: ["Hypermagnesemia (> 2.5)", "bad", ["Kidney failure, or too much given", "Lost reflexes, low BP, slow HR", "Long PR"]] },
          html: "<p>Normal serum Mg: <strong>1.5-2.5 mEq/L</strong>. Low is common (especially in alcohol use). High is <strong>rare</strong> because healthy kidneys dump extra Mg easily.</p>" },
        { title: "The torsades connection", fig: { type: "slide", deck: D, n: 66 },
          html: "<p>Torsades de pointes, polymorphic VT 'twisting about a point', is the rhythm the deck ties to <strong>low magnesium</strong>. It can degenerate into VF.</p>" }
      ],
      remember: ["Mg = the orphan: no hormone, slow bone exchange.", "Kidney (loop of Henle) regulates it.", "Normal 1.5-2.5 mEq/L.", "Low → refractory low K/Ca, torsades. High → kidney failure or overdose."],
      check: [
        Q("Which electrolyte is called 'the orphan'?", "Magnesium", ["Calcium", "Potassium", "Phosphate"], "No hormone directly regulates magnesium and it doesn't readily exchange between bone and blood."),
        Q("Which organ is the main regulator of magnesium?", "The kidney", ["The parathyroid gland", "The adrenal gland", "The liver"], "The kidney reabsorbs or excretes Mg; bone adjusts only over weeks."),
        Q("Which rhythm is classically tied to low magnesium?", "Torsades de pointes", ["Atrial flutter", "Sine wave", "Sinus bradycardia"], "Low Mg prolongs the QT and sets up torsades.")
      ],
      bank: [Q("What is the most likely setting for hypermagnesemia?", "Kidney failure or excess magnesium given", ["Chronic alcohol use", "Long-term PPI use", "Chronic diarrhea"], "Healthy kidneys excrete extra Mg, so high levels need failing kidneys or a big load.")] },

    { id: "cl-core", title: "Chloride follows sodium", goal: "Chloride is the major ECF anion, mainly from salty foods, 90% excreted in urine, reabsorbed in the proximal tubule in proportion with sodium and water, and a major part of gastric acid. Normal 97-107 mEq/L. Low chloride (< 97) rarely occurs alone; the most common cause is volume loss: diuretics, vomiting, NG suction. High chloride (> 107) is usually too much IV normal saline.",
      pages: [
        { title: "Chloride's jobs", fig: { type: "tiles", items: [["🧂", "Salty food in", "canned goods"], ["🫘", "Proximal tubule", "reabsorbed with Na and water"], ["🍋", "Stomach acid", "HCl in gastric juice"], ["⚖️", "Blood pH", "balances bicarbonate"]] },
          html: "<p>Chloride is the main <strong>anion outside cells</strong>. It tags along with sodium, so it is usually reabsorbed in the same proportion as sodium and water.</p>" },
        { title: "Low and high", fig: { type: "meter", label: "Serum chloride (mEq/L)", min: 85, max: 120, bands: [[97, "hypochloremia", "bad"], [107, "normal", "good"], [120, "hyperchloremia", "bad"]] },
          html: "<p>Normal <strong>97-107 mEq/L</strong>. It's a <strong>concentration</strong>, so it rises with extra chloride or water loss, and falls with chloride loss or water gain.</p>" },
        { title: "Lost with the fluid", fig: { type: "tiles", items: [["🤮", "Vomiting", "stomach acid = HCl"], ["🩹", "NG suction", "same loss"], ["💊", "Diuretics", "loop, thiazide"]], hi: 0 },
          html: "<p>Low chloride is <strong>most often volume loss</strong>: chloride leaves with the fluid. Vomiting and NG suction drain <strong>gastric HCl</strong> directly. It usually comes with low sodium.</p>" },
        { title: "Too much saline", fig: { type: "flow", steps: ["Liters of 0.9% NS", "Chloride load", "Hyperchloremia (> 107)"], hi: 0 },
          html: "<p>High chloride is rarely seen alone; it usually follows high sodium, and the usual culprit is <strong>excessive IV normal saline</strong>. Don't fill everyone up with NS without thinking about fluid management.</p>" }
      ],
      remember: ["Major ECF anion; in gastric acid; reabsorbed in the PCT with Na.", "Normal 97-107.", "Low: volume loss (diuretics, vomiting, NG suction).", "High: too much normal saline."],
      check: [
        Q("What is the most common cause of hypochloremia?", "Volume loss such as vomiting or diuresis", ["Too much IV normal saline", "Low salt intake in the US", "Hyperaldosteronism alone"], "Chloride is lost along with the fluid; vomiting and NG suction remove gastric HCl."),
        Q("What usually causes hyperchloremia in the hospital?", "Excessive IV normal saline", ["Vomiting", "Loop diuretics", "Cystic fibrosis"], "Normal saline is a chloride load; the deck warns to be mindful of fluid management."),
        Q("Chloride is a major component of which body fluid?", "Gastric juice", ["Bile", "Saliva only", "Cerebrospinal fluid only"], "Stomach acid is hydrochloric acid, which is why vomiting lowers chloride.")
      ],
      bank: [Q("Where in the nephron is chloride mainly reabsorbed?", "The proximal tubule", ["The collecting duct", "The glomerulus", "The thin descending limb"], "The deck names the proximal tubule, where Cl⁻ follows Na⁺ and water.")] },

    { id: "phos-core", title: "Phosphate and bone", goal: "Phosphate is the most abundant intracellular anion; 85% is in bone and teeth, bound to calcium. Normal 2.5-4.5 mg/dL (higher in children because of growth hormone). It comes mostly from processed foods, sodas and protein. The kidney (proximal tubule) is the main regulator, with gut and bone; PTH, calcitriol and FGF23 set the levels. Low (< 2.5) causes weakness, confusion and broken cells; high (> 4.5) is usually CKD and pulls calcium down with it.",
      pages: [
        { title: "Calcium's partner", fig: { type: "bars", items: [["Bone and teeth", 85, "85%", "good"], ["Inside cells (soft tissue)", 14, "~14%", "mid"], ["Extracellular fluid", 1, "1%", "bad"]] },
          html: "<p>Phosphate binds <strong>calcium</strong> to build and maintain bone. It's also the <strong>most abundant intracellular anion</strong> and part of ATP, DNA and cell signaling.</p>" },
        { title: "Where it comes from", fig: { type: "tiles", items: [["🥤", "Soda", ""], ["🍕", "Processed food", ""], ["🍗", "Protein", ""]] },
          html: "<p>The American diet far <strong>exceeds</strong> what we need. <strong>Vitamin D (calcitriol) increases</strong> absorption; <strong>antacids</strong> (aluminum, calcium, magnesium) and binders <strong>decrease</strong> it.</p>" },
        { title: "Low vs high", fig: { type: "meter", label: "Serum phosphate (mg/dL)", min: 0, max: 7, bands: [[1, "critical", "bad"], [2.5, "low", "ok"], [4.5, "normal", "good"], [7, "high", "bad"]] },
          html: "<p>Normal <strong>2.5-4.5 mg/dL</strong> (note: mg/dL, not mEq/L). <strong>Low</strong> starves cells of ATP: weakness, confusion, respiratory failure. <strong>High</strong> is usually <strong>CKD</strong> and binds calcium, causing hypocalcemia.</p>" + mn("Phosphate's normal range is <strong>2.5 to 4.5</strong>: easy to remember, two and a half to four and a half.") }
      ],
      remember: ["85% in bone with calcium; most abundant ICF anion.", "Normal 2.5-4.5 mg/dL (higher in kids).", "Calcitriol ↑ absorption; antacids ↓.", "High phos is usually CKD and lowers calcium."],
      check: [
        Q("Which two electrolytes bind together to build bone?", "Calcium and phosphate", ["Sodium and chloride", "Potassium and magnesium", "Calcium and chloride"], "85% of phosphate is in bone and teeth, bound to calcium."),
        Q("What is the normal serum phosphate range?", "2.5-4.5 mg/dL", ["1.5-2.5 mEq/L", "3.5-5.5 mEq/L", "97-107 mEq/L"], "Phosphate is reported in mg/dL with a normal range of 2.5-4.5."),
        Q("Which increases intestinal phosphate absorption?", "Calcitriol (active vitamin D)", ["Aluminum antacids", "Calcium carbonate", "Sevelamer"], "Calcitriol boosts phosphate absorption; antacids and binders reduce it.")
      ],
      bank: [Q("Why are phosphate levels higher in children?", "Growth hormone", ["Less dietary phosphate", "Immature kidneys excrete more", "Lower PTH"], "Growth hormone raises phosphate, so pediatric normals run higher.")] }
  ] };

  /* =============================== TIER 2 · STANDARD DETAILS =============================== */
  T.units["t2|electrolytes"] = { chunks: [
    { id: "k-regulation", title: "How the body holds potassium", goal: "Potassium is reabsorbed in the proximal tubule and loop of Henle and secreted in the distal tubule and collecting duct, in exchange for sodium. Aldosterone drives that exchange: sodium kept, potassium wasted. The Na-K-ATPase pump (3 Na out, 2 K in) keeps potassium inside cells and sets the shifts between compartments. Healthy kidneys can excrete up to about 6 mEq/kg/day, and excretion rises with intake (adaptation).",
      pages: [
        { title: "Taken back, then let go", fig: { type: "nephron", hi: ["pct", "tal", "dct", "cd"], sites: [["pct", "Reabsorbed", "proximal tubule"], ["tal", "Reabsorbed", "loop of Henle"], ["dct", "Secreted", "for sodium"], ["cd", "Secreted", "aldosterone acts here"]] },
          html: "<p>Early nephron: potassium is <strong>reabsorbed</strong> (PCT, loop of Henle). Late nephron: potassium is <strong>secreted into urine</strong> (distal tubule and collecting duct) <strong>in exchange for sodium</strong>.</p>" },
        { title: "Aldosterone's trade", fig: { type: "eq", terms: [["Aldosterone", "↑", "", true], "=", ["Na⁺ kept", "↑", "back to blood"], "+", ["K⁺ wasted", "↑", "into urine"]] },
          html: "<p>Aldosterone makes the distal nephron <strong>hold sodium and dump potassium</strong>. Too much aldosterone (Conn syndrome) → low K. Too little (hypoaldosteronism, or drugs that block it) → high K.</p>" },
        { title: "The pump", fig: { type: "flow", steps: ["Na-K-ATPase", "3 Na⁺ out of the cell", "2 K⁺ into the cell", "K⁺ stays inside"], hi: 0 },
          html: "<p>The <strong>Na-K-ATPase pump</strong> in every cell membrane keeps potassium in and sodium out. Anything that <strong>speeds up the pump</strong> pulls potassium into cells and lowers the serum level. If sodium isn't pumped out, water follows it in and the cell swells.</p>" + std("The pump moves 3 Na⁺ out for every 2 K⁺ in.") },
        { title: "Adaptation", fig: { type: "flow", steps: ["Eat more potassium", "Kidney excretes more", "Serum stays normal"], hi: 1 },
          html: "<p>In health, <strong>higher intake = higher urinary excretion</strong> (up to ~6 mEq/kg/day). That's why diet alone rarely causes hyperkalemia unless the load is sudden or the kidneys are failing.</p>" }
      ],
      remember: ["Reabsorbed: PCT and loop. Secreted: DCT and collecting duct (for Na).", "Aldosterone: keep Na, waste K.", "Na-K-ATPase keeps K inside; faster pump = lower serum K.", "Adaptation: more in → more out."],
      check: [
        Q("Where in the nephron is potassium secreted into the urine?", "The distal tubule and collecting duct", ["The proximal tubule", "The glomerulus only", "The thin descending limb"], "K is reabsorbed early and secreted late, in exchange for sodium."),
        Q("What does aldosterone do to potassium?", "Increases its excretion in exchange for sodium", ["Increases its reabsorption", "Moves it into bone", "Has no effect on it"], "Under aldosterone, sodium is conserved and potassium wasted."),
        Q("What does speeding up the Na-K-ATPase pump do to the serum potassium?", "Lowers it by moving K into cells", ["Raises it by moving K out of cells", "Has no effect", "Raises it by blocking excretion"], "The pump pulls K into cells, so more pump activity means less K in the serum.")
      ],
      bank: [Q("A patient with an aldosterone-producing adenoma would most likely have which potassium?", "Low", ["High", "Normal always", "Fluctuating with meals"], "Excess aldosterone (Conn syndrome) wastes potassium in the urine.")] },

    { id: "k-shifts", title: "Shifting potassium in and out", goal: "Insulin, beta-2 agonists (albuterol, terbutaline, dobutamine) and catecholamines (epinephrine, norepinephrine, dopamine) speed up the Na-K-ATPase pump and push K into cells → lower serum K. Alkalosis pushes K in too (H⁺ leaves the cell, K⁺ enters). The reverse raises K: insulin deficiency/hyperglycemia, beta-blockers, digitalis, acidosis (H⁺ in, K⁺ out), tissue breakdown and exercise. These same shifts are the basis of hyperkalemia treatment.",
      pages: [
        { title: "Three pushes inward", fig: { type: "tiles", items: [["💉", "Insulin", "Humulin R, Novolin R"], ["🫁", "β2-agonists", "albuterol (ProAir), terbutaline, dobutamine"], ["⚡", "Catecholamines", "epinephrine, norepinephrine, dopamine"]] },
          html: "<p>All three <strong>increase Na-K-ATPase activity</strong> and drive potassium into cells. A patient on a nebulizer marathon or an epinephrine drip can drop their K.</p>" },
        { title: "Acid and base trade places with K", fig: { type: "vs", a: ["Alkalosis", "mid", ["H⁺ leaves the cell", "K⁺ goes in", "Serum K falls"]], b: ["Acidosis", "mid", ["H⁺ goes into the cell", "K⁺ comes out", "Serum K rises"]] },
          html: "<p>The cell keeps its charge balanced (electroneutrality). In <strong>acidosis</strong>, serum K rises about <strong>0.7 mEq/L for every 0.1 drop in pH</strong>; in alkalosis it falls (about 0.4 per 0.1 rise).</p>" },
        { title: "Outward pushes", fig: { type: "tiles", items: [["🍬", "No insulin", "DKA, hyperglycemia"], ["💊", "β-blockers", "block the pump push"], ["❤️", "Digitalis", "digoxin (Lanoxin) blocks the pump"], ["💥", "Cell breakdown", "crush, exercise, hemolysis"]] },
          html: "<p>Remove the inward push and potassium leaks out. A diabetic given a glucose load without insulin can <strong>raise</strong> their K rather than lower it.</p>" },
        { title: "Treatment uses the same switch", fig: { type: "flow", steps: ["High K, heart at risk", "Give insulin + glucose and albuterol", "Pump speeds up", "K moves into cells (temporary)"], hi: 1 },
          html: "<p>The shifts that cause trouble are the shifts we use. <strong>Insulin and albuterol</strong> are two of the fastest ways to lower a dangerous potassium, but they only <strong>move</strong> it; the body still has to get rid of it.</p>" }
      ],
      remember: ["Into cells (↓ K): insulin, β2-agonists, catecholamines, alkalosis.", "Out of cells (↑ K): no insulin, β-blockers, digitalis, acidosis, cell breakdown.", "Insulin and albuterol treat high K by shifting it."],
      check: [
        Q("A patient gets repeated albuterol nebulizers for asthma. What happens to the serum potassium?", "It falls as K moves into cells", ["It rises as K leaves cells", "It is unchanged", "It rises from renal retention"], "β2-agonists speed the Na-K-ATPase pump and shift K into cells."),
        Q("In metabolic acidosis, what happens to potassium?", "It shifts out of cells and the serum level rises", ["It shifts into cells and the serum level falls", "It is excreted faster", "It binds to bicarbonate"], "H⁺ enters cells and K⁺ leaves to keep the charge balanced."),
        Q("Which drug class raises serum potassium by blunting the inward shift?", "Beta-blockers", ["Beta-2 agonists", "Insulin", "Catecholamines"], "Blocking β-receptors removes a push that moves K into cells.")
      ],
      bank: [Q("Why does insulin lower serum potassium?", "It increases Na-K-ATPase activity, moving K into cells", ["It increases renal K excretion", "It binds K in the gut", "It blocks aldosterone"], "Insulin activates the pump, shifting K inward; total body K is unchanged.")] },

    { id: "hypok-causes", title: "Why is the potassium low?", goal: "Causes of hypokalemia: shift (insulin, beta-agonists, catecholamines, alkalosis, hypokalemic periodic paralysis, hypothermia); low intake (compounds others); extra-renal loss (diarrhea, the MCC in developing countries; sweat); renal loss (loop and thiazide diuretics; mineralocorticoid excess: Cushing, Conn; genetic: Gitelman, Bartter (autosomal recessive), Liddle (autosomal dominant)); and hypomagnesemia, which must be fixed for K to correct. Drugs are the MCC in the US: diuretics, β-agonists, insulin, steroids, high-dose penicillins, aminoglycosides, amphotericin B.",
      pages: [
        { title: "The drug list", fig: { type: "slide", deck: D, n: 37 },
          html: "<p>Drugs are the <strong>most common cause in the US</strong>. Shift: β2-agonists, decongestants, theophylline, caffeine, insulin overdose. Renal loss: <strong>diuretics</strong> (acetazolamide, thiazides, chlorthalidone, <strong>furosemide (Lasix)</strong>), mineralocorticoids (fludrocortisone), high-dose glucocorticoids, high-dose penicillins, <strong>aminoglycosides</strong>, cisplatin, <strong>amphotericin B</strong>.</p>" },
        { title: "Renal loss", fig: { type: "grid", cols: ["Cause", "How"], rows: [["Loop and thiazide diuretics", "more Na to the distal nephron → more K out"], ["Cushing syndrome", "high cortisol acts like aldosterone"], ["Conn syndrome", "aldosterone-producing tumor"], ["Gitelman, Bartter", "autosomal recessive tubule defects"], ["Liddle", "autosomal dominant, Na channel always on"]], hiCol: 0 },
          html: "<p>Anything that raises <strong>mineralocorticoid</strong> effect, or delivers more sodium to the distal nephron, makes the kidney <strong>waste potassium</strong>.</p>" },
        { title: "Low magnesium keeps K low", fig: { type: "flow", steps: ["Low Mg", "More open K channels in the kidney", "More K lost in urine", "K won't correct until Mg does"], hi: 3 },
          html: "<p>Magnesium is a cofactor for keeping potassium inside cells. With low Mg, the kidney <strong>keeps leaking K</strong>, so potassium replacement fails until you <strong>fix the magnesium</strong>.</p>" + hy("Hypokalemia that won't correct? <strong>Check and fix the magnesium.</strong>") },
        { title: "Odd ones", fig: { type: "tiles", items: [["🧊", "Hypothermia", "drives K into cells (late: necrosis raises it)"], ["🧬", "Hypokalemic periodic paralysis", "rare, autosomal dominant"], ["💩", "Diarrhea", "MCC in developing countries"], ["🥵", "Heavy sweating", "extra-renal loss"]] },
          html: "<p>Hypokalemic periodic paralysis causes sudden, sporadic drops in K with muscle paralysis. In end-stage hypothermia, dying tissue releases K and the problem flips to hyperkalemia.</p>" }
      ],
      remember: ["US MCC: drugs (diuretics, β-agonists, steroids, aminoglycosides, amphotericin B).", "Renal: Cushing, Conn, Gitelman/Bartter (AR), Liddle (AD).", "Extra-renal: diarrhea (MCC in developing countries), sweat.", "Low Mg makes low K refractory."],
      check: [
        Q("A patient's potassium won't rise despite days of KCl. What should you check?", "Serum magnesium", ["Serum sodium", "Serum phosphate", "Serum calcium"], "Low Mg keeps the kidney wasting K; K corrects only after Mg does."),
        Q("Which syndrome is an autosomal dominant cause of renal potassium loss?", "Liddle syndrome", ["Gitelman syndrome", "Bartter syndrome", "Cushing syndrome"], "Liddle is autosomal dominant; Gitelman and Bartter are autosomal recessive."),
        Q("What is the most common cause of hypokalemia in developing countries?", "Infectious diarrhea", ["Diuretic use", "Conn syndrome", "Low dietary potassium"], "GI loss from infectious diarrhea leads worldwide; drugs lead in the US.")
      ],
      bank: [Q("Which antibiotic class on the deck's list causes hypokalemia by renal loss?", "Aminoglycosides", ["Macrolides", "Fluoroquinolones", "Tetracyclines"], "Aminoglycosides (and amphotericin B) make the kidney waste potassium.")] },

    { id: "hypok-workup", title: "Working up low potassium", goal: "K < 3.5 makes the diagnosis. The cause is usually obvious from the history (diarrhea, diuretic); take a careful medication history. If unclear: urinary potassium (appropriately LOW < 20 mEq/L = non-renal cause like diarrhea; inappropriately HIGH > 40 mEq/L = renal cause like mineralocorticoid excess), acid-base status, serum magnesium, and an EKG/cardiac monitoring. If not drugs, the usual causes are metabolic alkalosis or stool loss.",
      pages: [
        { title: "History first", fig: { type: "patient", icon: "🧑", name: "Mr. Hale, 45", line: "Two weeks of watery diarrhea after a trip. Weak and crampy. No medications.", chips: [["K⁺", "3.0 mEq/L", "bad"], ["Urine K⁺", "12 mEq/L", "good"]] },
          html: "<p>Most of the time the cause is in the story: <strong>diarrhea, a diuretic</strong>, recent illness. Get an accurate <strong>medication list</strong>; potassium-wasting drugs are the usual culprit.</p>" },
        { title: "Ask the kidney", fig: { type: "vs", a: ["Urine K < 20 mEq/L", "good", ["Kidney is holding K, as it should", "Non-renal cause", "e.g. diarrhea"]], b: ["Urine K > 40 mEq/L", "bad", ["Kidney is wasting K", "Renal cause", "e.g. mineralocorticoid excess, diuretic"]] },
          html: "<p>A healthy kidney facing low K should <strong>hold on</strong> to it. If it's still dumping K into the urine, the kidney (or a hormone acting on it) is the problem.</p>" },
        { title: "The rest of the work-up", fig: { type: "labs", title: "Hypokalemia, cause unclear", rows: [["Urine potassium", "< 20 or > 40", "hi", "renal vs non-renal"], ["Acid-base (ABG / bicarb)", "alkalosis?", "hi", ""], ["Serum magnesium", "low?", "lo", "fix it first"], ["EKG / monitor", "U waves, ectopy", "crit", ""]] },
          html: "<p>If it's not drugs, the deck says the usual causes are <strong>metabolic alkalosis</strong> or <strong>loss in the stool</strong>.</p>" }
      ],
      remember: ["K < 3.5 = diagnosis; history and med list usually give the cause.", "Urine K < 20 = non-renal; > 40 = renal.", "Also: acid-base, Mg, EKG."],
      check: [
        Q("A hypokalemic patient has a urine potassium of 55 mEq/L. Where is the potassium being lost?", "Through the kidneys", ["Through the stool", "Through sweat", "Into cells only"], "A high urine K despite low serum K means renal wasting."),
        Q("A hypokalemic patient with diarrhea has a urine potassium of 10 mEq/L. What does that mean?", "The kidney is appropriately holding K; the loss is non-renal", ["The kidney is wasting K", "The lab is wrong", "Aldosterone is high"], "A low urine K (< 20) is the right response; the loss is from the gut."),
        Q("Which test is part of the hypokalemia work-up because it can block correction?", "Serum magnesium", ["Serum lipase", "Serum TSH", "Serum troponin"], "Low magnesium keeps K low and must be found and fixed.")
      ],
      bank: [Q("Besides drugs, what are the most common causes of hypokalemia per the deck?", "Metabolic alkalosis or stool loss", ["Low intake or hypothermia", "Liddle or Bartter syndrome", "Insulin deficiency or acidosis"], "If drugs aren't to blame, alkalosis or GI loss usually is.")] },

    { id: "hypok-treat", title: "Replacing potassium", goal: "Goals: prevent arrhythmias/paralysis, replace the deficit, fix the cause, fix low Mg, stop or lower K-wasting drugs. Mild-moderate (3.0-3.5, no serious findings): oral is safest; diet plus PO potassium chloride (K-Dur, Klor-Con) 10-20 mEq 2-4 times a day (20-80 mEq/day); potassium bicarbonate if acidotic; 10 mEq raises serum K about 0.1. Severe (< 3.0 or serious findings): IV first, 20 mEq KCl in 250 mL NS at 100 mL/hour on a pump, never more than 10 mEq/hour, continuous EKG, recheck K every 3 hours until > 3.0, then switch to the oral plan. Never push.",
      pages: [
        { title: "Mild or severe?", fig: { type: "ladder", steps: [["3.0-3.5", "Mild-moderate: oral KCl + diet", "ok"], ["< 3.0 or symptoms", "Severe: IV KCl on a pump, EKG", "bad"]] },
          html: "<p><strong>Mild to moderate</strong>: K 3.0-3.5 without serious findings. <strong>Severe</strong>: K &lt; 3.0 and/or arrhythmias, significant weakness, rhabdomyolysis, impaired breathing or paralysis.</p>" },
        { title: "Oral: the safe route", fig: { type: "eq", terms: [["10 mEq KCl", "", "by mouth"], "=", ["+0.1 mEq/L", "↑", "serum K"]] },
          html: "<p><strong>Potassium chloride</strong> (K-Dur, Klor-Con; liquid, tablet or capsule) <strong>10-20 mEq 2-4 times a day</strong> (20-80 mEq/day). Use <strong>potassium bicarbonate</strong> if the patient is acidotic. Add diet: figs, avocados, potatoes, spinach, prunes, tomatoes, bananas. Example: K 3.4 → about 10 mEq brings it to 3.5.</p>" + std("Brand names K-Dur and Klor-Con are standard teaching, not on the slides.") },
        { title: "IV: slow, pumped, watched", fig: { type: "monitor", bp: "118/72", hr: "96", uo: "OK", extra: [["K⁺", "2.6", "mEq/L"], ["KCl", "≤ 10", "mEq/h"]] },
          html: "<p><strong>20 mEq KCl in 250 mL 0.9% NS at 100 mL/hour</strong> on an infusion pump. <strong>Never more than 10 mEq/hour</strong>. <strong>Continuous EKG</strong>. Check K <strong>every 3 hours</strong> until it's above 3.0 and symptoms resolve, then move to the oral regimen.</p>" + hy("IV potassium: pump, ≤ 10 mEq/h, EKG, recheck every 3 h. <strong>Never a push.</strong>") },
        { title: "Don't forget", fig: { type: "tiles", items: [["🧲", "Fix magnesium", "or K won't stick"], ["💊", "Stop the culprit", "or lower the diuretic dose"], ["🏥", "Severe = admit", "PCP follow-up for all"]] },
          html: "<p>Severe cases are <strong>admitted</strong>. Everyone needs PCP follow-up, and some need nephrology or endocrinology.</p>" }
      ],
      remember: ["Mild-moderate (3.0-3.5): PO KCl 10-20 mEq 2-4×/day; 10 mEq ≈ +0.1.", "K bicarbonate if acidotic.", "Severe (< 3.0 or symptoms): IV KCl 20 mEq in 250 mL NS at 100 mL/h, max 10 mEq/h, EKG, K every 3 h.", "Fix Mg; never push K."],
      check: [
        Q("A patient's K is 3.3 with no symptoms. What is the preferred treatment?", "Oral potassium chloride plus diet", ["IV KCl push", "IV KCl at 20 mEq/hour", "Calcium gluconate"], "Mild to moderate hypokalemia is treated orally, which is safest."),
        Q("What is the maximum IV potassium infusion rate in the deck's protocol?", "10 mEq per hour", ["20 mEq per hour", "40 mEq per hour", "No limit with a pump"], "IV KCl cannot exceed 10 mEq/hour, on a pump, with continuous EKG."),
        Q("About how much oral potassium raises the serum K by 0.1 mEq/L?", "10 mEq", ["1 mEq", "40 mEq", "100 mEq"], "The deck's rule: 10 mEq of PO K raises serum K about 0.1.")
      ],
      bank: [Q("Which oral potassium salt is useful when the patient also has metabolic acidosis?", "Potassium bicarbonate", ["Potassium chloride", "Potassium phosphate", "Potassium iodide"], "The bicarbonate salt replaces K and helps correct the acidosis.")] },

    { id: "hyperk-causes", title: "Why is the potassium high?", goal: "Pseudohyperkalemia first (traumatic draw, tourniquet and fist clenching can raise K 1-2, prolonged storage, very high platelets or WBCs). Shift out of cells: metabolic acidosis, tissue breakdown and exercise, beta-blockers, insulin deficiency, digitalis, hyperkalemic periodic paralysis, transfusions. Potassium load: supplements, IV K, old blood, hemolysis, tumor lysis. Less excretion: renal failure (MCC of true), hypoaldosteronism, K-sparing diuretics (spironolactone, eplerenone, amiloride, triamterene), NSAIDs, trimethoprim (Bactrim, Septra), ACE inhibitors/ARBs, chronic heparin.",
      pages: [
        { title: "Four sources", fig: { type: "tiles", items: [["🩸", "Pseudo", "the tube, not the patient"], ["⬅️", "Shift out", "acidosis, no insulin, β-blockers, digoxin"], ["➕", "Load", "supplements, IV K, old blood, tumor lysis"], ["🚫", "Less excretion", "kidney failure, drugs"]], hi: 3 },
          html: "<p>True hyperkalemia is usually <strong>several of these at once</strong>: a CKD patient on an ACE inhibitor who also takes ibuprofen, for example.</p>" },
        { title: "Drugs that hold potassium", fig: { type: "grid", cols: ["Drug", "How"], rows: [["Spironolactone (Aldactone), eplerenone (Inspra)", "block aldosterone"], ["Amiloride (Midamor), triamterene", "block the distal Na channel"], ["ACE inhibitors, ARBs", "less aldosterone"], ["NSAIDs", "less renin, less aldosterone (std)"], ["Trimethoprim (Bactrim, Septra)", "acts like amiloride (std)"], ["Chronic heparin", "lowers aldosterone (std)"]], hiCol: 0 },
          html: "<p>Every drug here makes the distal nephron <strong>less able to secrete potassium</strong>, mostly by reducing aldosterone or blocking the sodium channel it works through.</p>" + std("The mechanisms for NSAIDs, trimethoprim and heparin, and the brand names Aldactone, Inspra and Midamor, are standard teaching.") },
        { title: "Mr. Webb's Bactrim", fig: { type: "patient", icon: "👴", name: "Mr. Webb, 74", line: "CKD stage 3 on lisinopril (Zestril). Started TMP-SMX (Bactrim) for a UTI 4 days ago. Tingling hands.", chips: [["K⁺", "6.4 mEq/L", "bad"], ["Creatinine", "2.1", "bad"]] },
          html: "<p>Three hits: weak kidneys, an ACE inhibitor, and trimethoprim. The deck's example of fixing the cause: <strong>stop the Septra/Bactrim</strong>.</p>" },
        { title: "Acidosis and insulin", fig: { type: "slide", deck: D, n: 53 },
          html: "<p>In <strong>metabolic acidosis</strong> K rises ~0.7 mEq/L per 0.1 drop in pH. In diabetics, a glucose load without enough <strong>insulin</strong> can <strong>raise</strong> plasma K (the graph on this slide).</p>" }
      ],
      remember: ["Pseudo: draw trauma, tourniquet/fist clenching, old sample, very high platelets/WBCs.", "Shift: acidosis, no insulin, β-blockers, digitalis, cell breakdown.", "Load: supplements, IV K, old blood, tumor lysis.", "Less out: renal failure, K-sparing diuretics, NSAIDs, trimethoprim, ACEi/ARB, heparin."],
      check: [
        Q("A CKD patient on lisinopril (Zestril) starts TMP-SMX (Bactrim) and develops K 6.3. Which drug most directly added to the rise?", "Trimethoprim", ["Sulfamethoxazole", "Acetaminophen", "Furosemide (Lasix)"], "Trimethoprim reduces distal K secretion like a potassium-sparing diuretic."),
        Q("Which diuretic causes HIGH potassium?", "Spironolactone (Aldactone)", ["Furosemide (Lasix)", "Hydrochlorothiazide (Microzide)", "Acetazolamide (Diamox)"], "Spironolactone blocks aldosterone, so the kidney keeps potassium."),
        Q("A lab K of 6.8 comes back on a well patient whose draw needed a tight tourniquet and fist clenching. What next?", "Repeat the potassium with a clean draw", ["Give calcium gluconate now", "Start dialysis", "Give insulin and glucose"], "Fist clenching and a tourniquet can raise K 1-2 mEq/L; rule out pseudohyperkalemia.")
      ],
      bank: [Q("Which condition releases a large potassium load from dying cells during chemotherapy?", "Tumor lysis syndrome", ["Conn syndrome", "Gitelman syndrome", "Hypothermia"], "Cell lysis dumps intracellular potassium into the blood.")] },

    { id: "hyperk-treat", title: "The three pillars", goal: "Severe hyperkalemia (≥ 6.5, symptoms, EKG changes, or a rise expected as in rhabdo or crush injury): 1) Stabilize the heart: calcium gluconate 10% 30 mL over 10 min, or calcium chloride 10% 10 mL over 10 min (more potent, needs a central line). 2) Shift K into cells: regular insulin 10 units in 500 mL D10 over 60 min, or 10 units IV bolus with an amp of D50 (25 g glucose) first; albuterol 10 mg nebulized; sodium bicarbonate 50-100 mEq IV slowly if acidotic (not alone). 3) Remove K: IV furosemide (Lasix) 40-160 mg, a GI cation exchanger like patiromer (Veltassa), dialysis if available.",
      pages: [
        { title: "Shield, shift, remove", fig: { type: "flow", steps: ["1 Shield the heart: calcium", "2 Shift K into cells: insulin + glucose, albuterol", "3 Remove K: furosemide, patiromer, dialysis"], hi: 0, vertical: true },
          html: "<p>Order matters. <strong>Calcium first</strong> because the heart is what kills. Then buy time by <strong>shifting</strong>. Then actually <strong>remove</strong> potassium from the body.</p>" + mn("<strong>C BIG K</strong>: Calcium, Bicarb/β-agonist, Insulin + Glucose, Kayexalate-type binders (and dialysis). (standard teaching)") },
        { title: "Pillar 1: calcium", fig: { type: "vs", a: ["Calcium gluconate 10%", "good", ["30 mL over 10 min", "Peripheral IV OK"]], b: ["Calcium chloride 10%", "ok", ["10 mL over 10 min", "More potent", "Needs a central line"]] },
          html: "<p>Calcium <strong>doesn't lower the potassium</strong>; it <strong>stabilizes the cardiac membrane</strong> so the heart stops misfiring while you do the rest.</p>" },
        { title: "Pillar 2: shift", fig: { type: "grid", cols: ["Drug", "Dose"], rows: [["Regular insulin (Humulin R, Novolin R) + glucose", "10 units in 500 mL D10 over 60 min, OR 10 units IV bolus after an amp of D50 (25 g)"], ["Albuterol (ProAir, Ventolin)", "10 mg nebulized"], ["Sodium bicarbonate", "50-100 mEq IV slowly, only if acidotic, never alone"]], hiCol: 0 },
          html: "<p>Insulin pushes K into cells; the <strong>glucose prevents hypoglycemia</strong>. Albuterol does the same through β2-receptors.</p>" + std("Brand names Humulin R, Novolin R, ProAir and Ventolin are standard teaching.") },
        { title: "Pillar 3: remove", fig: { type: "tiles", items: [["🚽", "Loop diuretic", "IV furosemide (Lasix) 40-160 mg"], ["🧲", "GI cation exchanger", "patiromer (Veltassa)"], ["🩸", "Dialysis", "especially AKI or CKD"]], hi: 2 },
          html: "<p>Patiromer binds potassium in the gut in exchange for other cations. <strong>Dialysis</strong> is the definitive fix, especially when the kidneys have failed.</p>" + std("Veltassa (patiromer) is the brand name; also standard teaching: sodium zirconium cyclosilicate (Lokelma).") }
      ],
      remember: ["Severe: ≥ 6.5, symptoms, EKG changes, or expected rise.", "1 Calcium: gluconate 10% 30 mL over 10 min, or chloride 10% 10 mL (central line).", "2 Shift: insulin 10 units + glucose; albuterol 10 mg neb; bicarb only if acidotic.", "3 Remove: furosemide 40-160 mg IV, patiromer, dialysis."],
      check: [
        Q("K is 7.2 with peaked T waves. What is the FIRST drug?", "Calcium gluconate", ["Patiromer (Veltassa)", "Furosemide (Lasix)", "Sodium bicarbonate alone"], "Calcium stabilizes the cardiac membrane first; it doesn't lower K."),
        Q("Why is glucose given with insulin for hyperkalemia?", "To prevent hypoglycemia", ["To push more potassium out of cells", "To stabilize the heart", "To bind potassium in the gut"], "Insulin does the shifting; glucose keeps the blood sugar safe."),
        Q("Which calcium preparation needs a central line?", "Calcium chloride 10%", ["Calcium gluconate 10%", "Calcium carbonate (Tums)", "Calcium acetate (PhosLo)"], "Calcium chloride is more potent and irritating, so it goes through a central line.")
      ],
      bank: [Q("What dose of nebulized albuterol does the deck give for severe hyperkalemia?", "10 mg", ["2.5 mg", "0.5 mg", "50 mg"], "The deck lists albuterol 10 mg nebulized, several times the asthma dose.")] },

    { id: "hypomg", title: "Low magnesium", goal: "Hypomagnesemia: Mg < 1.5 mEq/L; critical < 0.5. Suspect it with risk factors (alcohol, diuretics, chronic diarrhea, PPIs) or unexplained low Ca, refractory low K, neuromuscular signs or ventricular arrhythmias. Causes: chronic alcoholism, diarrhea/malabsorption (Crohn, celiac), diabetes (osmotic diuresis), the elderly; drugs: PPIs like omeprazole (Prilosec) > 1 year, loop and thiazide diuretics, aminoglycosides, amphotericin B, cisplatin, cyclosporine. Low Mg causes PTH resistance (and, if severe and long, less PTH) → low vitamin D and low Ca, and increases urinary K loss; both stay refractory until Mg is fixed. Signs: nausea, weakness, tingling, cramps, seizures, arrhythmias; EKG long QT and torsades. Urine Mg > 30 mg/day on a 24-hour urine = renal wasting.",
      pages: [
        { title: "Who runs low", fig: { type: "tiles", items: [["🍺", "Chronic alcohol use", "poor diet, vomiting, kidney losses"], ["💩", "Diarrhea, malabsorption", "Crohn, celiac"], ["🍬", "Diabetes", "glucose diuresis"], ["👵", "Elderly", "less in, less absorbed"]], hi: 0 },
          html: "<p>Alcohol is the classic: poor nutrition, vomiting, diarrhea, pancreatitis, and the kidney wasting Mg all at once.</p>" },
        { title: "Drugs that drain Mg", fig: { type: "grid", cols: ["Drug", "Note"], rows: [["Omeprazole (Prilosec) and other PPIs", "chronic use > 1 year"], ["Loop and thiazide diuretics", "same as low K"], ["Aminoglycosides", "e.g. gentamicin"], ["Amphotericin B (AmBisome)", "kidney wasting"], ["Cisplatin (Platinol)", "chemotherapy"], ["Cyclosporine (Sandimmune, Neoral)", "transplant drug"]], hiCol: 0 },
          html: "<p>The PPI one is easy to miss: <strong>more than a year</strong> of omeprazole can do it.</p>" + std("Brand names Prilosec, AmBisome, Platinol, Sandimmune and Neoral are standard teaching.") },
        { title: "Low Mg drags K and Ca down", fig: { type: "flow", steps: ["Low Mg", "PTH resistance, less PTH", "Low vitamin D, low Ca", "Kidney wastes K too"], hi: 0 },
          html: "<p>Low Mg causes <strong>PTH resistance</strong> (and in severe, prolonged cases <strong>less PTH secretion</strong>), so vitamin D and calcium fall. It also makes the kidney <strong>waste potassium</strong>. Neither calcium nor potassium will correct <strong>until Mg is normal</strong>.</p>" + hy("Refractory low K or low Ca? <strong>Fix the magnesium.</strong>") },
        { title: "What it looks like", fig: { type: "slide", deck: D, n: 80 },
          html: "<p>Symptoms overlap with low Ca and low K: anorexia, nausea, fatigue, weakness, <strong>numbness and tingling, cramps</strong>, seizures, personality changes, arrhythmias, coronary spasm. EKG: <strong>long QT and torsades de pointes</strong>. Work-up: Mg and other lytes (Ca often low), kidney function, 24-hour urine Mg (<strong>&gt; 30 mg/day = renal wasting</strong>), PTH (often low), vitamin D (often low).</p>" }
      ],
      remember: ["< 1.5 = low; < 0.5 = critical.", "Alcohol, diarrhea/malabsorption, diabetes, elderly; PPIs > 1 yr, diuretics, aminoglycosides, amphotericin B, cisplatin, cyclosporine.", "Low Mg → PTH resistance → low Ca; renal K wasting → low K. Both refractory until Mg fixed.", "Torsades, long QT. Urine Mg > 30 mg/day = renal."],
      check: [
        Q("A woman on omeprazole (Prilosec) for 3 years has tingling, cramps and a low calcium that won't correct. What is the likely root problem?", "Hypomagnesemia", ["Hyperkalemia", "Hyperphosphatemia", "Hypernatremia"], "Long-term PPI use lowers Mg, and low Mg causes PTH resistance with refractory low Ca."),
        Q("Why does hypomagnesemia cause hypocalcemia?", "It causes PTH resistance and less PTH", ["It binds calcium in the blood", "It raises vitamin D too much", "It increases calcium absorption"], "Without Mg, PTH doesn't work well, so vitamin D and calcium fall."),
        Q("A 24-hour urine magnesium of 80 mg/day in a hypomagnesemic patient means what?", "Renal magnesium wasting", ["Appropriate renal conservation", "GI magnesium loss", "Low dietary intake"], "More than 30 mg/day while the serum is low means the kidney is losing Mg.")
      ],
      bank: [Q("Which group of drugs on the deck's list causes BOTH low K and low Mg?", "Loop and thiazide diuretics", ["ACE inhibitors", "Potassium-sparing diuretics", "Beta-blockers"], "Loops and thiazides waste both potassium and magnesium in the urine.")] },

    { id: "hypomg-treat", title: "Giving magnesium back", goal: "Mild (0.8-1.4 mEq/L), chronic, no symptoms: outpatient oral elemental magnesium 240-1000 mg/day in divided doses, sustained-release preferred (Slo-Mag, Mag-Delay, magnesium oxide). Severe (< 0.8) or symptomatic (tetany, arrhythmias, seizures): ER/admit, continuous cardiac monitoring. Unstable (torsades): magnesium sulfate 1-2 g IV in 10 mL dextrose over 2-15 min. Stable: 1-2 g in 50-100 mL D5W or NS over 5-60 min, then 4-8 g over 12-24 hours, repeated until Mg > 0.8. In kidney failure, halve the dose and check Mg before each dose. Potassium-sparing diuretics can help by increasing Mg reabsorption.",
      pages: [
        { title: "Mild: by mouth", fig: { type: "tiles", items: [["💊", "Slo-Mag, Mag-Delay", "sustained release preferred"], ["💊", "Magnesium oxide (Mag-Ox)", ""], ["📏", "240-1000 mg/day", "elemental Mg, divided doses"]] },
          html: "<p><strong>Mild</strong> (0.8-1.4 mEq/L), chronic and asymptomatic: outpatient <strong>oral elemental Mg 240-1000 mg/day</strong> in divided doses. Sustained release is preferred because it's absorbed better with less diarrhea.</p>" + std("Mag-Ox brand name and the reason SR is preferred are standard teaching.") },
        { title: "Severe: is the patient stable?", fig: { type: "vs", a: ["Unstable (torsades)", "bad", ["MgSO4 1-2 g IV", "in 10 mL dextrose", "over 2-15 minutes"]], b: ["Stable", "ok", ["MgSO4 1-2 g IV in 50-100 mL", "over 5-60 minutes", "then 4-8 g over 12-24 h, repeat until > 0.8"]] },
          html: "<p><strong>Severe</strong> (&lt; 0.8) or symptomatic (tetany, arrhythmias, seizures): ER or admission with <strong>continuous cardiac monitoring</strong>. The difference between the two arms is <strong>speed</strong>: torsades gets it fast.</p>" },
        { title: "Torsades on the monitor", fig: { type: "monitor", bp: "82/50", hr: "190", uo: "↓", extra: [["Rhythm", "TdP", ""], ["Mg²⁺", "0.6", "mEq/L"]] },
          html: "<p>Unstable torsades with a low Mg: <strong>magnesium sulfate 1-2 g IV over 2-15 minutes</strong>.</p>" },
        { title: "Careful with weak kidneys", fig: { type: "flow", steps: ["Kidney failure", "Can't excrete extra Mg", "Risk of severe hypermagnesemia", "Halve the dose; check Mg before each"], hi: 3 },
          html: "<p>Normal kidneys excrete extra Mg, so overshoot is unlikely. In <strong>renal failure</strong>, reduce the dose by <strong>50%</strong> and <strong>check Mg before each dose</strong>. Fix the cause, and consider a <strong>potassium-sparing diuretic</strong>, which helps the kidney reabsorb Mg.</p>" }
      ],
      remember: ["Mild 0.8-1.4: PO elemental Mg 240-1000 mg/day, SR preferred (Slo-Mag, Mag-Delay, Mg oxide).", "Severe < 0.8 or symptoms: monitor.", "Unstable/torsades: MgSO4 1-2 g IV over 2-15 min.", "Stable: 1-2 g over 5-60 min, then 4-8 g over 12-24 h.", "Kidney failure: half dose, level before each dose."],
      check: [
        Q("A patient in torsades with Mg 0.6 is hypotensive. What do you give?", "Magnesium sulfate 1-2 g IV over 2-15 minutes", ["Oral magnesium oxide", "Magnesium sulfate 4-8 g over 24 hours only", "Calcium gluconate"], "Unstable torsades gets IV MgSO4 1-2 g quickly."),
        Q("An asymptomatic outpatient has Mg 1.2. What is the plan?", "Oral sustained-release magnesium", ["IV magnesium sulfate push", "Dialysis", "No treatment ever"], "Mild, chronic, asymptomatic low Mg is treated with oral elemental Mg."),
        Q("How should IV magnesium be adjusted in renal failure?", "Reduce the dose by 50% and check Mg before each dose", ["Double the dose", "Give it faster", "No change is needed"], "Failing kidneys can't excrete Mg, so overshoot into hypermagnesemia is a risk.")
      ],
      bank: [Q("Which diuretic type can help correct low magnesium?", "Potassium-sparing diuretics", ["Loop diuretics", "Thiazide diuretics", "Osmotic diuretics"], "K-sparing diuretics stimulate renal Mg reabsorption; loops and thiazides waste it.")] },

    { id: "hypophos", title: "Low phosphate", goal: "Hypophosphatemia: < 2.5 mg/dL; critical < 1. Four mechanisms: shift into cells (anything that speeds glycolysis, which uses phosphate to make ATP: insulin, DKA treatment, refeeding after malnutrition/alcoholism/anorexia, acute respiratory alkalosis, hungry bone after parathyroidectomy or with cinacalcet), less absorption (poor intake PLUS diarrhea/malabsorption, heavy antacid or binder use, very high-dose niacin), renal wasting (hyperparathyroidism, vitamin D deficiency, Fanconi syndrome often from multiple myeloma, osmotic diuresis, IV iron, chemo) and removal by CRRT. Starvation alone usually doesn't drop phosphate; refeeding does.",
      pages: [
        { title: "Sugar burns phosphate", fig: { type: "slide", deck: D, n: 126 },
          html: "<p>Glycolysis turns glucose into pyruvate and makes <strong>ATP</strong>, and each step uses <strong>phosphate</strong>. Anything that speeds glycolysis pulls phosphate <strong>into cells</strong> (liver, muscle) and drops the serum level.</p>" },
        { title: "Refeeding", fig: { type: "flow", steps: ["Starved: no insulin, cells break down", "Phosphate looks normal", "Feed carbs → insulin surges", "Phosphate rushes into cells"], hi: 2 },
          html: "<p><strong>Starvation alone</strong> usually doesn't cause hypophosphatemia: no insulin, and breaking-down cells release phosphate. <strong>Refeeding</strong> without phosphate does. Same idea during <strong>DKA treatment</strong> (and DKA's glucose diuresis has already washed phosphate out).</p>" },
        { title: "Four mechanisms", fig: { type: "grid", cols: ["Mechanism", "Examples"], rows: [["Shift into cells", "insulin, DKA treatment, refeeding, respiratory alkalosis, hungry bone"], ["Less gut absorption", "poor intake + diarrhea, heavy antacids/binders, high-dose niacin"], ["Renal wasting", "hyperparathyroidism, vitamin D deficiency, Fanconi (myeloma), IV iron"], ["Removed", "continuous renal replacement therapy"]], hiCol: 0 },
          html: "<p><strong>Respiratory alkalosis</strong> (PCO2 &lt; 20 with hyperventilation) speeds glycolysis and can drop phosphate below 1. <strong>Hungry bone</strong>: after parathyroidectomy, bones soak up phosphate (and calcium).</p>" },
        { title: "Ms. Bryant's refeeding", fig: { type: "patient", icon: "👩", name: "Ms. Bryant, 24", line: "Admitted with anorexia nervosa, started on tube feeds. Day 3: confused and weak, short of breath.", chips: [["Phosphate", "0.8 mg/dL", "bad"], ["CK", "high", "bad"]] },
          html: "<p>Classic <strong>refeeding syndrome</strong>: carbs → insulin → phosphate into cells. Below 1 mg/dL, cells run out of ATP.</p>" }
      ],
      remember: ["< 2.5 mg/dL = low; < 1 = critical.", "Shift: insulin, DKA treatment, refeeding, respiratory alkalosis, hungry bone.", "Gut: intake + diarrhea, antacids/binders, niacin.", "Renal: hyperparathyroidism, vitamin D deficiency, Fanconi (myeloma). CRRT removes it."],
      check: [
        Q("A malnourished alcoholic is given IV dextrose and food; two days later phosphate is 0.9. Why?", "Insulin from refeeding pushed phosphate into cells", ["Starvation itself lowered it", "The kidneys stopped excreting phosphate", "The dextrose bound the phosphate"], "Refeeding triggers insulin and glycolysis, which pull phosphate into cells."),
        Q("Which condition causes hypophosphatemia by renal wasting?", "Hyperparathyroidism", ["Hypoparathyroidism", "Acromegaly", "Advanced CKD"], "PTH reduces proximal tubule phosphate reabsorption, so more is lost in urine."),
        Q("Which acid-base disorder can drive phosphate below 1 mg/dL?", "Acute respiratory alkalosis", ["Metabolic acidosis", "Respiratory acidosis", "Lactic acidosis"], "Hyperventilation speeds intracellular glycolysis, pulling phosphate in.")
      ],
      bank: [Q("Fanconi syndrome causing hypophosphatemia is most often seen with which disease?", "Multiple myeloma", ["Diabetes", "Hypothyroidism", "Sarcoidosis"], "Myeloma damages the proximal tubule, where phosphate is reabsorbed.")] },

    { id: "hypophos-treat", title: "Replacing phosphate", goal: "Mild (2.0-2.5 mg/dL): treat the cause (e.g. vitamin D supplementation); most won't need phosphate. Moderate (1.0-2.0): oral repletion, usually a combined sodium-potassium-phosphate supplement in three divided doses. Severe (< 1.0): IV sodium phosphate, with caution (it can overshoot and precipitate with calcium → hypocalcemia and fatal arrhythmias); switch to oral at 1.5; stop repletion at ≥ 2.0. Treat any concurrent magnesium deficit. Long-term repletion if the cause can't be fixed.",
      pages: [
        { title: "Three levels", fig: { type: "ladder", steps: [["2.0-2.5 (mild)", "Treat the cause, e.g. vitamin D", "good"], ["1.0-2.0 (moderate)", "Oral Na-K-phosphate, divided doses", "ok"], ["< 1.0 (severe)", "IV sodium phosphate, carefully", "bad"]] },
          html: "<p>Most hypophosphatemia <strong>doesn't need phosphate</strong>: fix the cause. The deck's pop quiz answer for mild hypophosphatemia is <strong>vitamin D</strong>.</p>" },
        { title: "IV, then oral, then stop", fig: { type: "meter", label: "Phosphate during IV repletion (mg/dL)", value: 1.5, pin: "switch", min: 0, max: 3, bands: [[1.5, "IV", "bad"], [2.0, "oral", "ok"], [3, "stop", "good"]] },
          html: "<p>Severe: <strong>IV sodium phosphate</strong>. Switch to <strong>oral at 1.5 mg/dL</strong>. Stop repletion once phosphate is <strong>≥ 2.0</strong>. Those with a cause that can't be fixed may stay on oral phosphate long term, with monitoring.</p>" + mn("<strong>1, 1.5, 2</strong>: below 1 = IV; at 1.5 = switch to oral; at 2 = stop.") },
        { title: "Why IV is risky", fig: { type: "flow", steps: ["Too much IV phosphate", "Binds calcium", "Hypocalcemia", "Fatal arrhythmia"], hi: 1 },
          html: "<p>Phosphate <strong>precipitates with calcium</strong>. Overshoot and you trade a phosphate problem for a <strong>calcium</strong> emergency. And as always: <strong>fix the magnesium</strong> too.</p>" + std("Oral sodium-potassium-phosphate brands include K-Phos Neutral and Phospha 250 Neutral.") }
      ],
      remember: ["Mild 2.0-2.5: treat cause (vitamin D).", "Moderate 1.0-2.0: oral Na-K-phosphate.", "Severe < 1.0: IV sodium phosphate; oral at 1.5; stop at ≥ 2.0.", "Overshoot → binds Ca → hypocalcemia, arrhythmias. Treat low Mg."],
      check: [
        Q("What is the most appropriate treatment for mild hypophosphatemia (2.2 mg/dL) from vitamin D deficiency?", "Vitamin D", ["IV sodium phosphate", "Phosphate binders", "Calcitonin"], "Mild cases need the cause treated, not phosphate; this was the deck's pop quiz."),
        Q("During IV phosphate repletion, at what level do you switch to oral?", "1.5 mg/dL", ["1.0 mg/dL", "2.5 mg/dL", "4.5 mg/dL"], "The deck says to stop IV and switch to oral once phosphate reaches 1.5."),
        Q("What is the danger of giving too much IV phosphate?", "It binds calcium and causes hypocalcemia", ["It causes hyperkalemia only", "It causes alkalosis", "It raises magnesium"], "Phosphate precipitates with calcium, which can cause fatal arrhythmias.")
      ],
      bank: [Q("At what phosphate level is repletion stopped?", "2.0 mg/dL or higher", ["1.0 mg/dL", "1.5 mg/dL", "4.5 mg/dL"], "Repletion stops once the serum phosphate reaches 2.0.")] }
  ] };

  /* =============================== TIER 3 · THE WEEDS =============================== */
  T.units["t3|electrolytes"] = { chunks: [
    { id: "hyperk-mild", title: "Mild hyperkalemia and prevention", goal: "Mild-moderate (5.5-6.5, no symptoms or EKG changes, no rise expected): one or more of hemodialysis for severe renal impairment, a potassium-restricted diet, correcting the cause (e.g. stopping Septra), a loop or thiazide diuretic, or a GI cation exchanger (patiromer). Work-up for any high K: repeat K, rule out pseudohyperkalemia, CBC, EKG, H&P. Prevention: check labs within a week of starting or raising K-raising drugs (ACEi, ARB); in ESRD, low-K diet, avoid fasting, IV dextrose if NPO for surgery, and avoid K-raising drugs.",
      pages: [
        { title: "Mild means no EKG change", fig: { type: "vs", a: ["Mild-moderate", "ok", ["5.5-6.5", "No symptoms", "No EKG changes", "No further rise expected"]], b: ["Severe", "bad", ["≥ 6.5", "or symptoms", "or EKG changes", "or a rise expected (rhabdo, crush, big ingestion)"]] },
          html: "<p>Any one of the right-hand features makes it <strong>severe</strong> and triggers the three pillars, whatever the number.</p>" },
        { title: "The mild toolbox", fig: { type: "tiles", items: [["🥗", "Low-K diet", ""], ["🛑", "Stop the cause", "e.g. Septra (TMP-SMX)"], ["🚽", "Loop or thiazide", "furosemide (Lasix), HCTZ (Microzide)"], ["🧲", "Patiromer (Veltassa)", "if needed"], ["🩸", "Hemodialysis", "if severe renal impairment"]] },
          html: "<p>Here the fix is slow and steady: <strong>stop what's raising it</strong> and help the body excrete more.</p>" },
        { title: "Work-up", fig: { type: "labs", title: "High potassium result", rows: [["Repeat K⁺", "real?", "hi", "rule out pseudo"], ["CBC", "platelets, WBCs", "ok", "pseudo clue"], ["EKG", "peaked T?", "crit", "sets severity"], ["BMP", "creatinine, glucose, bicarb", "ok", "cause"]] },
          html: "<p>Plus a thorough H&amp;P, especially the medication list.</p>" },
        { title: "Preventing it", fig: { type: "tiles", items: [["🧪", "Labs within 1 week", "of starting or raising ACEi/ARB"], ["🥗", "ESRD: low-K diet", ""], ["⏰", "ESRD: don't fast", "no insulin → K leaks out"], ["💉", "NPO for surgery", "give IV dextrose"]], hi: 0 },
          html: "<p>Why avoid fasting in ESRD? Fasting lowers insulin, and without insulin's inward push potassium leaks out of cells. IV dextrose keeps insulin going.</p>" + std("The insulin explanation for avoiding fasting is standard teaching.") }
      ],
      remember: ["Mild: 5.5-6.5, no symptoms/EKG changes, no rise expected.", "Mild tools: low-K diet, stop the cause, loop/thiazide, patiromer, HD if severe renal impairment.", "Labs within 1 week of starting ACEi/ARB.", "ESRD: low-K diet, no fasting, IV dextrose if NPO."],
      check: [
        Q("K is 5.9 with a normal EKG in a patient who just started an ARB. Best plan?", "Low-K diet, review the drug, and recheck", ["Calcium gluconate and insulin now", "Emergency dialysis", "Ignore it"], "Mild hyperkalemia without EKG changes is managed by addressing causes and diet."),
        Q("How soon after starting an ACE inhibitor should potassium be checked?", "Within one week", ["Within one year", "Only if symptoms appear", "Never routinely"], "The deck says to check labs within a week of starting or raising K-raising drugs."),
        Q("An ESRD patient will be NPO for surgery. What does the deck advise?", "Give IV dextrose", ["Give IV potassium", "Stop all fluids", "Give extra ACE inhibitor"], "Fasting raises K in ESRD; dextrose keeps insulin pushing K into cells.")
      ],
      bank: [Q("Which situation makes hyperkalemia 'severe' even at a K of 6.0?", "A crush injury where K is expected to rise", ["A normal EKG and no symptoms", "A stable CKD patient", "A recent banana"], "An expected further rise (rhabdo, crush, big ingestion) counts as severe.")] },

    { id: "hypermg", title: "High magnesium", goal: "Hypermagnesemia: Mg > 2.5 mEq/L; rare. MCC: renal insufficiency (Mg-containing antacids and laxatives are contraindicated in renal failure). Other causes: IV Mg for pre-eclampsia/eclampsia (levels 5-7), Epsom salt (magnesium sulfate) poisoning, Mg enemas and laxatives (magnesium citrate). High Mg blocks neuromuscular transmission, acts like a calcium-channel blocker on the heart and suppresses PTH. Symptoms by level: < 4 none; 4-6 nausea, flushing, headache, drowsiness, diminished DTRs; 6-10 somnolence, absent DTRs, hypotension, bradycardia, hypocalcemia, EKG long PR, wide QRS, long QT; > 10 flaccid paralysis, apnea, complete heart block, arrest (respiratory failure first). Treatment by GFR: > 45 stop Mg ± loop diuretic; 15-45 stop Mg, IV NS, loop diuretic; < 15 IV calcium (100-200 mg elemental over 5-10 min) while awaiting hemodialysis.",
      pages: [
        { title: "Who gets it", fig: { type: "tiles", items: [["🫘", "Renal insufficiency", "MCC"], ["🤰", "Pre-eclampsia treatment", "IV magnesium"], ["🛁", "Epsom salt poisoning", "magnesium sulfate"], ["💩", "Mg laxatives, enemas", "magnesium citrate"]], hi: 0 },
          html: "<p>Healthy kidneys dump extra Mg, so it takes <strong>failing kidneys</strong> or a <strong>big load</strong>. Magnesium-containing <strong>antacids and laxatives are contraindicated in renal failure</strong>.</p>" },
        { title: "Climbing the ladder", fig: { type: "ladder", steps: [["< 4", "Usually no symptoms", "good"], ["4-6", "Nausea, flushing, headache, drowsy, ↓ DTRs", "ok"], ["6-10", "Absent DTRs, low BP, slow HR, low Ca, long PR/QRS/QT", "bad"], ["> 10", "Paralysis, apnea, complete heart block, arrest", "bad"]] },
          html: "<p>Reflexes are your bedside meter: <strong>diminished</strong> at 4-6, <strong>absent</strong> at 6-10. <strong>Respiratory failure usually comes before cardiac collapse.</strong></p>" + mn("High Mg <strong>m</strong>akes everything <strong>m</strong>ellow: slow reflexes, slow heart, low BP, slow breathing.") },
        { title: "Why it does that", fig: { type: "tiles", items: [["🦵", "Nerve-muscle block", "weakness, lost reflexes"], ["❤️", "Like a CCB", "low BP, bradycardia, long PR"], ["🦴", "PTH suppressed", "hypocalcemia"]] },
          html: "<p>The deck's pop quiz: the EKG finding most consistent with hypermagnesemia is a <strong>prolonged PR interval</strong>. (Both high and low Mg disturb PTH.)</p>" },
        { title: "Treat by kidney function", fig: { type: "ladder", steps: [["GFR > 45", "Stop Mg; may add a loop diuretic", "good"], ["GFR 15-45", "Stop Mg; IV normal saline; loop diuretic (furosemide, torsemide)", "ok"], ["GFR < 15", "IV calcium 100-200 mg elemental over 5-10 min; hemodialysis", "bad"]] },
          html: "<p>Loop diuretics: <strong>furosemide (Lasix)</strong>, <strong>torsemide (Demadex)</strong>. With nearly no kidney function, <strong>IV calcium</strong> protects the heart while you wait for <strong>dialysis</strong>.</p>" + std("Brand names Lasix and Demadex are standard teaching.") }
      ],
      remember: ["> 2.5 = high; MCC renal insufficiency.", "Also pre-eclampsia Mg, Epsom salts, Mg laxatives/enemas.", "4-6 ↓ DTR; 6-10 absent DTR, low BP, brady, low Ca, long PR; > 10 paralysis, apnea, heart block.", "GFR > 45 stop ± loop; 15-45 stop + NS + loop; < 15 IV calcium + HD."],
      check: [
        Q("A pre-eclamptic patient on IV magnesium has absent patellar reflexes. About what is her Mg?", "6-10 mEq/L", ["2.0-2.5 mEq/L", "3-4 mEq/L", "Below 1.5 mEq/L"], "DTRs diminish at 4-6 and disappear at 6-10."),
        Q("Which EKG finding is most consistent with hypermagnesemia?", "Prolonged PR interval", ["U waves", "Torsades de pointes", "Peaked T waves"], "High Mg acts like a calcium-channel blocker, slowing AV conduction."),
        Q("A dialysis-dependent patient (GFR < 15) has Mg 8 and bradycardia. Next step?", "IV calcium while arranging hemodialysis", ["Oral magnesium oxide", "Loop diuretic alone", "More normal saline only"], "With GFR < 15 the kidneys can't clear Mg; calcium protects the heart until dialysis.")
      ],
      bank: [Q("Which commonly comes first as magnesium climbs above 10 mEq/L?", "Respiratory failure", ["Cardiac arrest", "Seizures", "Hyperreflexia"], "The deck says respiratory failure usually precedes cardiac collapse.")] },

    { id: "hypocl-causes", title: "The long list for low chloride", goal: "Hypochloremia (< 97) causes: extra-renal (low NaCl intake, not a US issue; vomiting, NG suction, small bowel fistulas, burns), renal (diuretic abuse, salt-losing nephropathy, interstitial nephritis, adrenal insufficiency), dilutional (high effective volume: hypertonic infusions, early hyperglycemia; low effective volume: CHF, cirrhosis, nephrotic syndrome; normal volume: psychogenic water drinking, renal disease, hypothyroidism, SIADH, drugs like barbiturates, morphine, nicotine, tricyclics), acid-base (metabolic alkalosis, compensated respiratory acidosis), genetic (cystic fibrosis, Bartter) and drugs (loop and thiazide diuretics, aldosterone, ACTH, corticosteroids, bicarbonates, laxatives). Symptoms are nonspecific. Work-up: BMP/CMP, pH, CO2, serum osmolality, ABG, 24-hour urine. Treat: the cause, stop diuretics, IV normal saline; if more is needed, KCl 10-40 mEq PO daily or 20 mEq IV per hour.",
      pages: [
        { title: "Lost, wasted or diluted", fig: { type: "grid", cols: ["Group", "Examples"], rows: [["Extra-renal loss", "vomiting, NG suction, small bowel fistula, burns"], ["Renal loss", "diuretic abuse, salt-losing nephropathy, interstitial nephritis, adrenal insufficiency"], ["Diluted", "CHF, cirrhosis, nephrotic, SIADH, water drinking, hypothyroidism"], ["Acid-base", "metabolic alkalosis, compensated respiratory acidosis"], ["Genetic", "cystic fibrosis, Bartter syndrome"]], hiCol: 0 },
          html: "<p>Think of chloride the way you think of sodium: it can be <strong>lost</strong> (gut or kidney) or <strong>diluted</strong> by extra water.</p>" },
        { title: "Drugs on both sides", fig: { type: "vs", a: ["Lower chloride", "bad", ["Loop and thiazide diuretics", "Aldosterone, ACTH, corticosteroids", "Bicarbonates, laxatives", "Dilution: morphine, tricyclics, barbiturates, nicotine"]], b: ["Not on the list", "mid", ["Spironolactone (Aldactone)", "Risperidone (Risperdal)", "Vitamin D deficiency"]] },
          html: "<p>The deck's pop quiz asked which would most likely contribute to hypochloremia: <strong>Bartter syndrome</strong> (not spironolactone, Risperdal, vitamin D deficiency or low Mg).</p>" },
        { title: "A teenager with CF", fig: { type: "patient", icon: "🧒", name: "Eli, 16", line: "Cystic fibrosis. Summer football practice, heavy sweating, cramps and twitching.", chips: [["Cl⁻", "91 mEq/L", "bad"], ["Na⁺", "131", "bad"]] },
          html: "<p>Symptoms aren't specific: signs of <strong>fluid loss</strong>, <strong>shallow breathing</strong>, <strong>muscle spasticity and twitching</strong>. Cystic fibrosis loses salt in sweat.</p>" + std("Salty sweat as the mechanism in cystic fibrosis is standard teaching.") },
        { title: "Work-up and treatment", fig: { type: "flow", steps: ["BMP/CMP, pH, CO2, serum osm, ABG, 24-h urine", "Treat the cause; stop diuretics", "IV normal saline", "If needed: KCl 10-40 mEq PO daily or 20 mEq IV/h"], hi: 2 },
          html: "<p><strong>Normal saline</strong> is the first replacement. If more chloride is needed, <strong>potassium chloride</strong> supplies it.</p>" }
      ],
      remember: ["Extra-renal: vomiting, NG, fistula, burns. Renal: diuretic abuse, salt-losing kidney, adrenal insufficiency.", "Dilutional: CHF, cirrhosis, nephrotic, SIADH, water drinking.", "Metabolic alkalosis; CF, Bartter.", "Drugs: loop/thiazide, steroids, ACTH, aldosterone, bicarb, laxatives.", "Treat: cause, stop diuretic, NS, then KCl."],
      check: [
        Q("Which would most likely contribute to hypochloremia?", "Bartter syndrome", ["Spironolactone (Aldactone)", "Risperidone (Risperdal)", "Vitamin D deficiency"], "Bartter is a genetic salt-wasting syndrome on the deck's list; this was the pop quiz."),
        Q("Which acid-base disorder goes with hypochloremia?", "Metabolic alkalosis", ["Metabolic acidosis with normal gap", "Acute respiratory alkalosis", "Lactic acidosis"], "Losing HCl (vomiting) leaves bicarbonate behind; low Cl and alkalosis travel together."),
        Q("What is the initial replacement for hypochloremia?", "IV normal saline", ["Sodium bicarbonate", "D5W", "Furosemide (Lasix)"], "Normal saline supplies chloride; KCl is added if more is needed.")
      ],
      bank: [Q("Hypochloremia from heart failure or cirrhosis happens by which mechanism?", "Dilution with low effective circulating volume", ["Renal salt wasting", "GI loss", "Genetic tubular defect"], "Edema states retain water that dilutes chloride.")] },

    { id: "phos-regulation", title: "Who controls phosphate", goal: "Sites: kidneys (primary; the proximal tubule can reabsorb nearly 100% if needed), small intestine (absorption, increased by calcitriol), skeleton (about 300 mg resorbed and 300 mg laid down daily in health). Regulators: PTH (pulls phosphate out of bone, REDUCES PCT reabsorption so more is lost in urine, and stimulates calcitriol), calcitriol (raises absorption from gut and bone), and phosphatonins like FGF23 (regulate bone turnover, can block activation of vitamin D to calcitriol, and reduce renal phosphate transporters).",
      pages: [
        { title: "Three sites", fig: { type: "tiles", items: [["🫘", "Kidney (PCT)", "main regulator; can reabsorb ~100%"], ["🍽️", "Small intestine", "absorption, ↑ by calcitriol"], ["🦴", "Bone", "in and out daily, balanced"]], hi: 0 },
          html: "<p>When phosphate is scarce, healthy nephrons can reabsorb <strong>nearly all</strong> of it, which is why poor intake alone rarely causes low phosphate.</p>" },
        { title: "Three regulators", fig: { type: "grid", cols: ["Regulator", "Bone", "Kidney", "Gut / vitamin D"], rows: [["PTH", "pulls phos out", "less reabsorbed → more in urine", "↑ calcitriol"], ["Calcitriol", "pulls phos out", "", "↑ gut absorption"], ["FGF23 (phosphatonin)", "regulates turnover", "fewer transporters → more in urine", "↓ calcitriol"]], hiCol: 0 },
          html: "<p>Note PTH's two faces: it <strong>adds</strong> phosphate to the blood from bone but <strong>dumps</strong> it in the urine. Net effect of high PTH: <strong>low phosphate</strong> (and high calcium).</p>" + mn("<strong>PTH</strong> = <strong>P</strong>hosphate <strong>T</strong>rashing <strong>H</strong>ormone at the kidney.") },
        { title: "PTH at the kidney", fig: { type: "nephron", hi: ["pct"], sites: [["pct", "Phosphate reabsorbed here", "PTH and FGF23 cut transporters"]] },
          html: "<p>The <strong>proximal tubule</strong> does phosphate's reabsorption. PTH and FGF23 remove transporters there, so phosphate escapes into urine.</p>" }
      ],
      remember: ["Kidney (PCT) is the main regulator; can reabsorb ~100%.", "PTH: bone → blood, but ↓ PCT reabsorption (more urine loss), ↑ calcitriol.", "Calcitriol: ↑ gut and bone phosphate.", "FGF23: ↓ calcitriol, ↓ renal transporters."],
      check: [
        Q("What does PTH do to renal phosphate handling?", "Reduces proximal tubule reabsorption, increasing urinary loss", ["Increases reabsorption", "Has no renal effect", "Increases secretion in the collecting duct only"], "PTH removes PCT phosphate transporters, so more phosphate is excreted."),
        Q("Which regulator blocks conversion of vitamin D to calcitriol?", "FGF23", ["PTH", "Aldosterone", "Insulin"], "The phosphatonin FGF23 can inhibit activation to calcitriol and reduce renal transporters."),
        Q("Where is phosphate mainly reabsorbed in the nephron?", "The proximal convoluted tubule", ["The loop of Henle", "The collecting duct", "The distal tubule"], "The PCT is the main site, and where PTH and FGF23 act.")
      ],
      bank: [Q("What is the net effect of high PTH on serum phosphate?", "It lowers it", ["It raises it", "No change", "It doubles it"], "Urinary phosphate wasting outweighs the bone release, so hyperparathyroidism causes mild hypophosphatemia.")] },

    { id: "hypophos-signs", title: "When cells run out of phosphate", goal: "Symptoms usually appear below 1 mg/dL, from lack of ATP: brain (irritability, confusion, delirium, seizures, coma), muscle (weakness, respiratory depression from a weak diaphragm, trouble weaning from the ventilator, ileus, dysphagia), unstable cells (rhabdomyolysis, which can hide the deficit; hemolytic anemia; platelet dysfunction and petechiae; poor leukocyte function and infections) and bone (osteomalacia, rickets, poor growth, bone pain, fractures). Work-up: urinary phosphate > 100 mg/day on a 24-hour urine (or ≥ 5% on a spot urine) = renal wasting; < 100 mg/day (< 5%) = the kidney is responding properly. Also other lytes, kidney function, CBC, PTH, vitamin D, CK, imaging as needed. Follow-up with PCP; nephrology, endocrinology or GI by cause.",
      pages: [
        { title: "No phosphate, no ATP", fig: { type: "body", pins: [["brain", "confusion, seizures", "bad"], ["lungs", "weak diaphragm", "bad"], ["stomach", "ileus", "ok"], ["legs", "weakness, rhabdo", "bad"], ["bones", "osteomalacia", "ok"], ["skin", "petechiae", "ok"]] },
          html: "<p>Every cell needs ATP, so every system suffers below <strong>1 mg/dL</strong>: encephalopathy, muscle weakness (including the diaphragm, so patients <strong>won't wean off the ventilator</strong>), ileus and dysphagia.</p>" },
        { title: "Cells fall apart", fig: { type: "tiles", items: [["💪", "Rhabdomyolysis", "can hide the true deficit"], ["🩸", "Hemolytic anemia", ""], ["🔴", "Platelet dysfunction", "petechiae"], ["🦠", "Weak leukocytes", "infections"]] },
          html: "<p>When muscle cells break down, they <strong>release their phosphate</strong>, so the serum level can look better than the real deficit.</p>" },
        { title: "Ask the kidney again", fig: { type: "vs", a: ["Urine phos > 100 mg/day (spot ≥ 5%)", "bad", ["Kidney is wasting phosphate", "Renal cause: hyperparathyroidism, Fanconi"]], b: ["Urine phos < 100 mg/day (spot < 5%)", "good", ["Kidney is holding phosphate", "Shift or gut cause"]] },
          html: "<p>Same logic as potassium: a kidney facing low phosphate should hold on. Also check other electrolytes, kidney function, CBC, PTH, vitamin D, CK, and image if needed (mental status, osteomalacia).</p>" }
      ],
      remember: ["Symptoms below 1 mg/dL: no ATP.", "Brain: confusion → coma. Muscle: weakness, diaphragm, ventilator weaning, ileus.", "Cells: rhabdo (hides deficit), hemolysis, platelets, WBCs. Bone: osteomalacia, rickets.", "Urine phos > 100 mg/day or ≥ 5% spot = renal wasting."],
      check: [
        Q("An ICU patient can't be weaned off the ventilator; phosphate is 0.7. Why?", "Diaphragm weakness from low ATP", ["Bronchospasm from high phosphate", "Pulmonary edema from phosphate", "Low phosphate causes no muscle effects"], "Severe hypophosphatemia weakens respiratory muscles."),
        Q("A hypophosphatemic patient's 24-hour urine phosphate is 400 mg/day. What does it suggest?", "Renal phosphate wasting", ["Appropriate renal conservation", "Low intake only", "A shift into cells only"], "Over 100 mg/day while the serum is low means the kidney is losing phosphate."),
        Q("Why can rhabdomyolysis hide the true phosphate deficit?", "Dying muscle cells release phosphate into the blood", ["It lowers the lab assay", "It increases renal reabsorption", "It blocks PTH"], "Phosphate leaking from broken cells props up the serum value.")
      ],
      bank: [Q("Which blood finding fits severe hypophosphatemia?", "Hemolytic anemia", ["Polycythemia", "Thrombocytosis", "Eosinophilia"], "ATP-starved red cells become fragile and hemolyze.")] },

    { id: "hyperphos", title: "High phosphate", goal: "Hyperphosphatemia: > 4.5 mg/dL. Ask: what is overwhelming the kidney? Usually CKD. Mechanisms: decreased renal clearance (advanced CKD with GFR < 20 is the MCC, also AKI; hypoparathyroidism; acromegaly; bisphosphonates; vitamin D toxicity), acute load (exogenous: vitamin D toxicity, phosphate laxatives/enemas, IV sodium phosphate; endogenous: cell breakdown like tumor lysis, rhabdo, hemolysis), shift out of cells (metabolic acidosis slows glycolysis), and pseudohyperphosphatemia (assay interference: hyperglobulinemia such as myeloma, hyperlipidemia, hyperbilirubinemia; amphotericin B, heparin, tPA).",
      pages: [
        { title: "What's overwhelming the kidney?", fig: { type: "tiles", items: [["🫘", "Less clearance", "CKD (GFR < 20) = MCC"], ["➕", "Acute load", "enemas, IV phosphate, tumor lysis"], ["⬅️", "Shift out", "metabolic acidosis"], ["🧪", "Pseudo", "assay interference"]], hi: 0 },
          html: "<p>Healthy kidneys excrete extra phosphate easily, so the deck's question is: <strong>what is overwhelming the kidney?</strong> Most often: <strong>the kidneys are failing (CKD)</strong>.</p>" },
        { title: "Holding on too tightly", fig: { type: "grid", cols: ["Cause", "Why"], rows: [["Advanced CKD (GFR < 20), AKI", "can't excrete"], ["Hypoparathyroidism", "no PTH → more reabsorption, less bone resorption"], ["Acromegaly", "growth hormone ↑ reabsorption"], ["Bisphosphonates", "↑ renal reabsorption"], ["Vitamin D toxicity", "↑ absorption and reabsorption"]], hiCol: 0 },
          html: "<p>Each of these makes the proximal tubule keep phosphate it should let go.</p>" },
        { title: "Loads and fakes", fig: { type: "vs", a: ["Real load", "bad", ["Phosphate enemas, laxatives, IV sodium phosphate", "Tumor lysis, rhabdo, hemolysis", "Usually on top of CKD"]], b: ["Pseudohyperphosphatemia", "ok", ["Myeloma (hyperglobulinemia)", "High lipids, high bilirubin", "Amphotericin B, heparin, tPA"]] },
          html: "<p>A load has to be <strong>big and fast</strong> (hours, not days) to beat a working kidney, so it usually happens in someone with CKD. <strong>Pseudo</strong> results come from substances that interfere with the lab assay.</p>" + std("The deck's LO says pseudohyperkalemia here; the slides teach pseudohyperphosphatemia, and this follows the slides.") },
        { title: "Mr. Doyle's colonoscopy prep", fig: { type: "patient", icon: "👨", name: "Mr. Doyle, 70", line: "CKD stage 4. Used a sodium phosphate bowel prep before his colonoscopy. Now tingling lips and cramps.", chips: [["Phosphate", "9.1 mg/dL", "bad"], ["Calcium", "6.9 mg/dL", "bad"]] },
          html: "<p>A fast exogenous load on kidneys that can't clear it, and the calcium has dropped with it (next chunk).</p>" }
      ],
      remember: ["> 4.5 mg/dL; MCC: advanced CKD (GFR < 20).", "Less clearance: CKD/AKI, hypoparathyroidism, acromegaly, bisphosphonates, vitamin D toxicity.", "Load: enemas, IV phosphate, tumor lysis, rhabdo, hemolysis.", "Shift: metabolic acidosis. Pseudo: myeloma, lipids, bilirubin, amphotericin B, heparin, tPA."],
      check: [
        Q("What is the most common cause of hyperphosphatemia?", "Advanced chronic kidney disease", ["Hyperparathyroidism", "Vitamin D deficiency", "Refeeding syndrome"], "When GFR falls below about 20, the kidney can't excrete phosphate."),
        Q("Which endocrine condition raises phosphate by increasing renal reabsorption?", "Hypoparathyroidism", ["Hyperparathyroidism", "Hyperthyroidism", "Addison disease"], "Without PTH, the proximal tubule keeps phosphate."),
        Q("A myeloma patient's phosphate is 8 but they feel fine and calcium is normal. Most likely?", "Pseudohyperphosphatemia from hyperglobulinemia", ["Tumor lysis syndrome", "Hypoparathyroidism", "Vitamin D deficiency"], "High globulins interfere with the assay, giving a falsely high phosphate.")
      ],
      bank: [Q("How does metabolic acidosis raise phosphate?", "It slows glycolysis, so phosphate stays outside cells", ["It increases gut absorption", "It blocks PTH", "It increases bone formation"], "Less glycolysis means less phosphate pulled into cells.")] },

    { id: "phos-calcium", title: "High phosphate, low calcium", goal: "High phosphate binds (precipitates with) calcium → low ionized calcium; it also lowers vitamin D production → less gut calcium absorption; prolonged high phosphate precipitates with calcium in tissues (valves, joints, eyes, organs). Most hyperphosphatemia is silent; symptoms come from the low calcium: cramps, tetany, Chvostek (tap the facial nerve in front of the ear → twitch), Trousseau (BP cuff 20 mmHg above systolic for 5 min → carpal spasm), hyperreflexia, carpopedal spasm, perioral tingling. Work-up: calcium, kidney function, vitamin D, 24-hour urine, PTH. Acute severe with symptomatic hypocalcemia: saline if kidneys work (resolves in 6-12 h), hemodialysis if not. Chronic (CKD): low-phosphate diet (limit processed foods and drinks), then phosphate binders WITH MEALS: noncalcium binders preferred (sevelamer carbonate, Renvela); calcium binders (calcium carbonate, Tums; calcium acetate, PhosLo) if also hypocalcemic, watching for hypercalcemia.",
      pages: [
        { title: "Phosphate grabs calcium", fig: { type: "flow", steps: ["High phosphate", "Binds calcium in the blood", "Less vitamin D made", "Low ionized calcium"], hi: 1 },
          html: "<p>Over time, the calcium-phosphate pairs <strong>deposit in tissues</strong>: heart valves, joints, eyes, solid organs.</p>" },
        { title: "Low calcium signs", fig: { type: "slide", deck: D, n: 154 },
          html: "<p><strong>Chvostek</strong>: tap in front of the ear over the facial nerve → twitch of the mouth, nose or eye. <strong>Trousseau</strong>: inflate a BP cuff 20 mmHg above systolic for 5 minutes → carpal spasm. Also cramps, <strong>tetany</strong>, hyperreflexia, carpopedal spasm, <strong>perioral numbness</strong>.</p>" + mn("<strong>C</strong>hvostek = <strong>C</strong>heek. <strong>T</strong>rousseau = <strong>T</strong>ourniquet (cuff).") },
        { title: "Acute vs chronic", fig: { type: "vs", a: ["Acute, symptomatic", "bad", ["Kidneys OK: saline infusion", "Resolves in 6-12 h", "Kidneys failing: hemodialysis"]], b: ["Chronic (CKD)", "ok", ["Low-phosphate diet: cut processed food, soda", "Then a phosphate binder with meals"]] },
          html: "<p>Saline helps the kidney excrete phosphate, but only if the kidney works.</p>" },
        { title: "Which binder?", fig: { type: "vs", a: ["Noncalcium (preferred)", "good", ["Sevelamer carbonate (Renvela)"]], b: ["Calcium-based", "ok", ["Calcium carbonate (Tums)", "Calcium acetate (PhosLo)", "If also hypocalcemic; watch for high Ca"]] },
          html: "<p>Binders <strong>must be taken with meals</strong>: they grab the phosphate in that meal so it leaves in the stool.</p>" + std("Brand names Renvela, Tums and PhosLo are standard teaching.") }
      ],
      remember: ["High phos binds Ca and lowers vitamin D → hypocalcemia; chronic → tissue calcification.", "Symptoms are hypocalcemia: tetany, Chvostek, Trousseau, perioral tingling.", "Acute: saline (kidneys OK) or dialysis.", "Chronic: low-phos diet, then binders WITH meals; sevelamer (Renvela) preferred; calcium binders if hypocalcemic."],
      check: [
        Q("A CKD patient with high phosphate and normal calcium needs a binder. Which is preferred?", "Sevelamer carbonate (Renvela)", ["Calcium acetate (PhosLo)", "Calcium carbonate (Tums)", "Aluminum hydroxide"], "Noncalcium binders are preferred so you don't push calcium too high."),
        Q("When must phosphate binders be taken?", "With meals", ["At bedtime", "On an empty stomach", "Once a week"], "Binders grab the phosphate in food, so they have to be in the gut with the meal."),
        Q("Tapping in front of the ear causes the corner of the mouth to twitch. What is this sign and what does it suggest?", "Chvostek sign; hypocalcemia", ["Trousseau sign; hypercalcemia", "Chvostek sign; hyperkalemia", "Babinski sign; hypomagnesemia"], "Chvostek is facial nerve irritability from low calcium, seen with high phosphate.")
      ],
      bank: [Q("Acute hyperphosphatemia with symptomatic hypocalcemia in a patient with normal kidneys: first treatment?", "IV saline infusion", ["Hemodialysis", "Calcium acetate with meals", "Oral sodium phosphate"], "Saline increases renal phosphate excretion when kidneys work; it resolves in 6-12 hours.")] },

    { id: "put-together", title: "Put it together", goal: "Match each picture to its electrolyte: U waves (low K), peaked T (high K), torsades (low Mg), long PR and lost reflexes (high Mg), refractory low K or Ca (fix Mg), volume loss and alkalosis (low Cl), too much saline (high Cl), refeeding and ventilator weaning (low phos), CKD with tetany (high phos). Most common causes: drugs (low K, US), pseudo (high K overall), renal failure (true high K, high Mg, high phos), volume loss (low Cl), saline (high Cl).",
      pages: [
        { title: "The EKG clues", fig: { type: "grid", cols: ["EKG", "Think"], rows: [["U wave, flat T, long QT", "low potassium"], ["Peaked T → wide QRS → sine", "high potassium"], ["Torsades, long QT", "low magnesium"], ["Long PR, heart block", "high magnesium"]], hiCol: 1 },
          html: "<p>Four rhythm clues, four electrolytes. The deck tested two of them in the pop quiz: <strong>long PR = high Mg</strong>, <strong>torsades = low Mg</strong>.</p>" },
        { title: "Most common causes", fig: { type: "grid", cols: ["Problem", "MCC"], rows: [["Low K (US)", "drugs (diuretics)"], ["High K (overall)", "pseudohyperkalemia"], ["High K (true)", "kidney failure"], ["High Mg", "renal insufficiency"], ["Low Cl", "volume loss: diuresis, vomiting, NG suction"], ["High Cl", "too much normal saline"], ["High phos", "advanced CKD"]], hiCol: 1 },
          html: "<p>Notice how often the answer is <strong>the kidney</strong>: it's the main exit for K, Mg, Cl and phosphate.</p>" },
        { title: "The magnesium rule", fig: { type: "flow", steps: ["Low K won't correct", "Low Ca won't correct", "Check magnesium", "Fix Mg first"], hi: 2 },
          html: "<p>Three different lectures' worth of patients come back to this: <strong>refractory hypokalemia or hypocalcemia = fix the magnesium</strong>. And when replacing phosphate, treat low Mg too.</p>" },
        { title: "Five patients", fig: { type: "grid", cols: ["Patient", "Electrolyte"], rows: [["Weak, on furosemide, U waves", "low K"], ["CKD on ACEi + Bactrim, peaked T", "high K"], ["Pre-eclampsia on Mg drip, no reflexes", "high Mg"], ["Anorexia, day 3 of tube feeds, confused", "low phos"], ["CKD after phosphate enema, tetany", "high phos, low Ca"]], hiCol: 1 },
          html: "<p>Each one is a story you've already met in this lecture.</p>" }
      ],
      remember: ["U wave = low K; peaked T = high K; torsades = low Mg; long PR = high Mg.", "The kidney is the main exit for K, Mg, Cl and phos.", "Refractory low K or Ca: fix the Mg."],
      check: [
        Q("A patient has torsades and a long QT. Which electrolyte is most likely low?", "Magnesium", ["Phosphate", "Chloride", "Sodium"], "Low Mg is the classic cause of torsades; the deck's magnesium section opens with it."),
        Q("A woman on a magnesium drip has absent reflexes and a long PR interval. What is happening?", "Hypermagnesemia", ["Hypokalemia", "Hypophosphatemia", "Hyperchloremia"], "High Mg blocks neuromuscular transmission and slows AV conduction."),
        Q("After 6 liters of normal saline, which lab is most likely high?", "Chloride", ["Potassium", "Phosphate", "Magnesium"], "Normal saline is a chloride load; excess NS is the usual cause of hyperchloremia.")
      ],
      bank: [Q("A patient's calcium won't correct with IV calcium. Which level should you check?", "Magnesium", ["Chloride", "Sodium", "Glucose"], "Low Mg causes PTH resistance, so calcium stays low until Mg is fixed.")] }
  ] };
})();
