/* GU Tiers: Acid-Base (Lark handout, 145 pages, text only, no slide pictures), all three tiers, story format.
   Facts follow source-material/text/acid-base.md (pages the handout shows only as pictures are standard teaching there too);
   anything not in the handout is marked "(standard teaching)". The LOs ask students to work through blood gases, so the
   formulas (anion gap, Winters, compensation rules, delta/delta, osmolar gap, urine anion gap) are tested; doses are not.
   Every figure is drawn (abg, labs, eq...) because this lecture has no slide pictures.
   Chunk ids are progress keys and question order is too: never rename a chunk, only append pages and questions. */
(function () {
  "use strict";
  var T = window.GU_TIERS;
  if (!T) return;
  function Q(prompt, answer, wrong, why) { return { prompt: prompt, answer: answer, wrong: wrong, why: why }; }
  function hy(x) { return '<div class="box-hy"><span class="lbl">Key idea</span>' + x + "</div>"; }
  function mn(x) { return '<div class="box-mnemonic"><span class="lbl">Memory hook</span>' + x + "</div>"; }
  function std(x) { return '<div class="box-fix"><span class="lbl">Standard teaching</span>' + x + "</div>"; }

  /* =============================== TIER 1 · FOUNDATIONS =============================== */
  T.units["t1|acid-base"] = { chunks: [
    { id: "ph-balance", title: "The body wants 7.4", goal: "Normal pH is 7.35-7.45 (essentially 7.4). Acids (H⁺) lower pH; bases (HCO3⁻, the primary base) raise it. Metabolism makes a lot of acid, so the body keeps a bicarbonate reserve (about 20:1 bicarbonate to carbonic acid). Three systems hold pH: buffers (first line: proteins like hemoglobin, phosphate, bicarbonate), the lungs (CO2) and the kidneys (HCO3, H⁺). pH < 7.2 is deadly.",
      pages: [
        { title: "A narrow window", fig: { type: "meter", label: "Blood pH", value: 7.4, pin: 7.4, unit: "", min: 6.8, max: 7.8, bands: [[7.2, "deadly", "bad"], [7.35, "acidosis", "ok"], [7.45, "normal", "good"], [7.6, "alkalosis", "ok"], [7.8, "danger", "bad"]] },
          html: "<p>Every enzyme in the body is tuned to a pH near <strong>7.4</strong>. Below 7.35 is <strong>acidosis</strong>, above 7.45 is <strong>alkalosis</strong>, and below <strong>7.2</strong> is deadly.</p>" },
        { title: "Acid vs base", fig: { type: "vs", a: ["Acids", "bad", ["Add H⁺ → LOWER pH", "Carbonic acid (from CO2)", "Lactic acid, ketoacids", "Sulfuric, phosphoric, uric acid"]], b: ["Bases", "blue", ["Accept H⁺ → RAISE pH", "Bicarbonate (HCO3⁻): the main one", "Phosphate, amino acids"]], mid: "vs" },
          html: "<p>Metabolism makes acid all day, so we keep a large <strong>bicarbonate reserve</strong>, about <strong>20 bicarbonate for every 1 carbonic acid</strong>, which keeps blood slightly basic.</p>" },
        { title: "Three defenders", fig: { type: "ladder", steps: [["Buffers", "seconds: hemoglobin, phosphate, bicarbonate", "good"], ["Lungs", "minutes: breathe CO2 in or out", "blue"], ["Kidneys", "hours to days: keep or make HCO3, dump H⁺", "ok"]] },
          html: "<p><strong>Buffers are the first line of defense</strong>. Then the lungs adjust CO2, and the kidneys adjust HCO3." + std("The time scales (seconds, minutes, days) are standard teaching.") + "</p>" }
      ],
      remember: ["Normal pH 7.35-7.45; < 7.2 is deadly.", "Acids (H⁺, CO2) lower pH; HCO3 (main base) raises it; reserve ~20:1.", "Three systems: buffers (first), lungs (CO2), kidneys (HCO3/H⁺)."],
      check: [
        Q("What is the normal range of blood pH?", "7.35-7.45", ["7.0-7.2", "7.5-7.7", "6.8-7.0"], "The body works to stay near 7.4."),
        Q("What is the body's first line of defense against a pH change?", "The buffer system", ["The kidneys", "The liver", "The skin"], "Buffers act immediately, before lungs or kidneys."),
        Q("What is the primary base in the body?", "Bicarbonate (HCO3⁻)", ["Chloride", "Lactate", "Sodium"], "HCO3 accepts H⁺ and raises pH.")
      ],
      bank: [Q("Why does the body keep a large bicarbonate reserve?", "To neutralize the acid that metabolism constantly makes", ["To store energy", "To carry oxygen", "To make urine basic"], "The 20:1 reserve buffers metabolic acid.")] },

    { id: "co2-acid", title: "Why CO2 acts like an acid", goal: "CO2 itself isn't an acid, but CO2 + H2O ⇌ H2CO3 (carbonic acid, via carbonic anhydrase) ⇌ H⁺ + HCO3⁻. More CO2 pushes the reaction right → more H⁺ → lower pH. This reversible reaction is central to acid-base balance. The lungs' job is to breathe CO2 out; if not, CO2 builds up and causes acidosis.",
      pages: [
        { title: "The key equation", fig: { type: "eq", terms: [["CO2 + H2O", "", "from metabolism"], "=", ["H2CO3", "", "carbonic acid"], "=", ["H⁺ + HCO3⁻", "", "acid + base", true]] },
          html: "<p><strong>Carbonic anhydrase</strong> speeds the first step. The reaction runs both ways: add CO2 and it slides right, making more <strong>H⁺</strong>.</p>" + std("The equation drawing is standard teaching (it's a picture in the handout).") },
        { title: "Hold your breath", fig: { type: "flow", steps: ["Breathing slows", "CO2 builds up", "More carbonic acid → H⁺", "pH falls: acidosis"], hi: 3 },
          html: "<p>So the lungs' main acid-base job is to <strong>breathe out CO2</strong>. Breathe less, and you become acidotic; breathe more, and you blow off acid." + hy("CO2 = acid. HCO3 = base. pH depends on the ratio of the two (Henderson-Hasselbalch).") + "</p>" }
      ],
      remember: ["CO2 + H2O ⇌ H2CO3 ⇌ H⁺ + HCO3⁻ (carbonic anhydrase).", "More CO2 → more H⁺ → lower pH.", "pH depends on CO2 and HCO3 (Henderson-Hasselbalch)."],
      check: [
        Q("Why does retained CO2 lower pH?", "It forms carbonic acid, which releases H⁺", ["CO2 binds bicarbonate directly", "CO2 is a strong base", "CO2 destroys hemoglobin"], "CO2 itself isn't an acid until it becomes H2CO3."),
        Q("Which enzyme speeds the conversion of CO2 and water to carbonic acid?", "Carbonic anhydrase", ["Alcohol dehydrogenase", "Pyruvate dehydrogenase", "Lactase"], "It catalyzes the first step."),
        Q("What two values determine pH in the Henderson-Hasselbalch equation?", "CO2 and bicarbonate", ["Sodium and chloride", "Potassium and calcium", "Glucose and BUN"], "pH reflects the HCO3:CO2 balance.")
      ],
      bank: [Q("A patient's breathing is depressed by opioids. What happens to pH?", "It falls (acidosis)", ["It rises (alkalosis)", "It stays exactly 7.4", "It becomes 8.0"], "Less ventilation retains CO2.")] },

    { id: "lungs-kidneys", title: "Lungs fix CO2, kidneys fix HCO3", goal: "Lungs: change CO2 within minutes by changing minute ventilation (tidal volume × rate). Kidneys: reabsorb HCO3 in the proximal tubule, generate new HCO3, and excrete H⁺ by proton pumps and ammoniagenesis (NH3 + H⁺ → NH4⁺ in urine), which is why normal urine pH is acidic (~5.5).",
      pages: [
        { title: "The lungs' dial", fig: { type: "eq", terms: [["Minute ventilation", "", "", true], "=", ["Tidal volume", "", "size of each breath"], "×", ["Respiratory rate", "", "breaths per minute"]] },
          html: "<p>Raise either one and more CO2 leaves; lower either and CO2 builds up. That's the lungs' only acid-base tool, but it works in <strong>minutes</strong>.</p>" },
        { title: "The kidneys' tools", fig: { type: "nephron", hi: ["pct", "cd"], sites: [["pct", "Reabsorb HCO3", "don't pee it out"], ["cd", "Excrete H⁺", "proton pump + NH4⁺"]] },
          html: "<p>The <strong>proximal tubule</strong> reclaims filtered bicarbonate. Further down, the kidney <strong>secretes H⁺</strong> and traps it as <strong>ammonium (NH4⁺)</strong>, making brand-new HCO3 in the process.</p>" },
        { title: "Why urine is acidic", fig: { type: "flow", steps: ["Ammonia (NH3) made in tubule", "Binds H⁺", "Ammonium (NH4⁺)", "Leaves in urine: pH ~5.5"], hi: 2 },
          html: "<p>Ammoniagenesis lets the kidney dump large amounts of acid, so normal <strong>urine pH is about 5.5</strong>.</p>" }
      ],
      remember: ["Lungs: minute ventilation = tidal volume × rate; minutes.", "Kidneys: reabsorb HCO3 (proximal), make new HCO3, excrete H⁺ (pumps, NH4⁺).", "Normal urine pH ~5.5."],
      check: [
        Q("How do the kidneys excrete acid as ammonium?", "Ammonia binds H⁺ to form NH4⁺ in the urine", ["Bicarbonate binds sodium", "Chloride binds potassium", "Urea binds calcium"], "Ammoniagenesis traps H⁺ for excretion."),
        Q("Where is most filtered bicarbonate reabsorbed?", "The proximal tubule", ["The glomerulus", "The bladder", "The loop's thin descending limb only"], "The PCT reclaims HCO3."),
        Q("What is minute ventilation?", "Tidal volume × respiratory rate", ["pH × pCO2", "HCO3 ÷ CO2", "Heart rate × stroke volume"], "It sets how much CO2 is exhaled.")
      ],
      bank: [Q("Which system corrects pH faster: lungs or kidneys?", "The lungs (minutes)", ["The kidneys (minutes)", "Both take weeks", "Neither can correct pH"], "Renal compensation takes days.")] },

    { id: "read-gas", title: "The three numbers", goal: "You need pH, pCO2 (normal 40, 35-45) and HCO3 (normal 24, 22-26). Get them from two tests: a blood gas (ABG or VBG: pH, pCO2) and a BMP/CMP (HCO3; the anion gap). The BMP 'CO2' is actually bicarbonate (total CO2). BMP bicarbonate is more accurate than the gas's calculated HCO3. VBG pH runs slightly lower (higher pCO2); ABG is more reliable. Panic: pH < 7.2 or > 7.6, pCO2 < 20 or > 70, HCO3 < 10 or > 40.",
      pages: [
        { title: "Normal values", fig: { type: "abg", ph: 7.4, co2: 40, hco3: 24, read: "Normal" },
          html: "<p>Memorize three numbers: <strong>pH 7.4, pCO2 40, HCO3 24</strong>." + mn("<strong>Rule of 4s</strong>: pH 7.<strong>4</strong>, pCO2 <strong>4</strong>0, HCO3 2<strong>4</strong>, Na 1<strong>4</strong>0, Cl 10<strong>4</strong>, K <strong>4</strong>.0.") + "</p>" },
        { title: "The BMP trap", fig: { type: "labs", title: "Basic metabolic panel", rows: [["Sodium", "140", "ok", ""], ["Chloride", "104", "ok", ""], ["\"CO2\"", "24", "ok", "this is BICARBONATE"], ["BUN / creatinine", "14 / 0.9", "ok", ""]] },
          html: "<p>The <strong>\"CO2\" on a BMP is bicarbonate</strong>, not dissolved CO2. Dissolved CO2 (pCO2) only comes from a <strong>blood gas</strong>. BMP bicarbonate is <strong>more accurate</strong> than the gas's HCO3, which is calculated.</p>" },
        { title: "VBG vs ABG", fig: { type: "grid", cols: ["", "VBG", "ABG"], rows: [["pH", "7.35", "7.4"], ["pCO2", "45", "40"], ["PaO2", "unreliable (use pulse ox)", "reliable"], ["HCO3", "24", "24"]], hiCol: 2 },
          html: "<p>A VBG's pH is a little <strong>lower</strong> because its pCO2 is a little higher. The <strong>ABG is more reliable</strong>.</p>" }
      ],
      remember: ["pH 7.4, pCO2 40 (35-45), HCO3 24 (22-26).", "Blood gas gives pH + pCO2; BMP 'CO2' = HCO3 (more accurate).", "VBG pH slightly lower; ABG more reliable."],
      check: [
        Q("On a basic metabolic panel, what does the 'CO2' value represent?", "Bicarbonate", ["Dissolved carbon dioxide", "Carbon monoxide", "Carbonic acid"], "The BMP measures total CO2, mostly HCO3."),
        Q("What is the normal pCO2?", "40 mmHg (35-45)", ["24 mmHg", "100 mmHg", "10 mmHg"], "pCO2 40 is the respiratory set point."),
        Q("Which test is required to know the pCO2?", "A blood gas (ABG or VBG)", ["A BMP", "A urinalysis", "A CBC"], "Only a gas measures dissolved CO2.")
      ],
      bank: [Q("Compared with an ABG, how does a VBG's pH usually read?", "Slightly lower", ["Much higher", "Exactly the same always", "It has no pH"], "Venous blood carries a bit more CO2.")] },

    { id: "four-disorders", title: "Four disorders, one rule", goal: "Step 1: pH < 7.4 = acidosis, > 7.4 = alkalosis. Step 2: which value moved the pH? HCO3 moves in the SAME direction as pH → metabolic (low/low = metabolic acidosis, high/high = metabolic alkalosis). pCO2 moves in the OPPOSITE direction → respiratory (high CO2 + low pH = respiratory acidosis; low CO2 + high pH = respiratory alkalosis).",
      pages: [
        { title: "The grid", fig: { type: "quad", x: ["Acidosis (pH < 7.4)", "Alkalosis (pH > 7.4)"], y: ["Metabolic", "Respiratory"], cells: [["Metabolic acidosis", "HCO3 < 24 (same direction)", "bad"], ["Metabolic alkalosis", "HCO3 > 24 (same direction)", "blue"], ["Respiratory acidosis", "pCO2 > 40 (opposite)", "bad"], ["Respiratory alkalosis", "pCO2 < 40 (opposite)", "blue"]] },
          html: "<p>Every primary disorder lands in one of these four boxes.</p>" + mn("<strong>ROME</strong>: <strong>R</strong>espiratory <strong>O</strong>pposite, <strong>M</strong>etabolic <strong>E</strong>qual.") + std("ROME is standard teaching; the handout teaches the same rule.") },
        { title: "Try one", fig: { type: "abg", ph: 7.29, co2: 30, hco3: 14, read: "Metabolic acidosis" },
          html: "<p>pH is low (acidosis). HCO3 is low too: <strong>same direction → metabolic</strong>. The low pCO2 is the lungs trying to help.</p>" },
        { title: "And another", fig: { type: "abg", ph: 7.55, co2: 25, hco3: 21, read: "Respiratory alkalosis" },
          html: "<p>pH is high (alkalosis). pCO2 is low: <strong>opposite direction → respiratory</strong>. A pneumonia patient breathing fast.</p>" }
      ],
      remember: ["pH first: < 7.4 acidosis, > 7.4 alkalosis.", "HCO3 same direction as pH = metabolic.", "pCO2 opposite direction to pH = respiratory (ROME)."],
      check: [
        Q("pH 7.30, pCO2 60, HCO3 26. What is the primary disorder?", "Respiratory acidosis", ["Metabolic acidosis", "Metabolic alkalosis", "Respiratory alkalosis"], "Low pH with high CO2 (opposite directions)."),
        Q("pH 7.50, pCO2 46, HCO3 34. What is the primary disorder?", "Metabolic alkalosis", ["Respiratory alkalosis", "Respiratory acidosis", "Metabolic acidosis"], "High pH with high HCO3 (same direction)."),
        Q("pH 7.25, pCO2 28, HCO3 12. What is the primary disorder?", "Metabolic acidosis", ["Respiratory acidosis", "Respiratory alkalosis", "Metabolic alkalosis"], "Low pH with low HCO3; the low CO2 is compensation.")
      ],
      bank: [Q("pH 7.52, pCO2 28, HCO3 22. What is the primary disorder?", "Respiratory alkalosis", ["Metabolic alkalosis", "Metabolic acidosis", "Respiratory acidosis"], "High pH with low CO2 points to the lungs.")] },

    { id: "compensation", title: "The other system helps", goal: "Compensation: a metabolic (HCO3) disorder triggers respiratory compensation (CO2); a respiratory (CO2) disorder triggers metabolic compensation (HCO3, via kidneys, over days). The body never overcorrects. Your job: find the primary disorder, check compensation, look for a second disorder, then treat the cause.",
      pages: [
        { title: "Cross-over", fig: { type: "vs", a: ["Metabolic problem", "ok", ["HCO3 changes first", "LUNGS respond (CO2)", "Fast: minutes to hours"]], b: ["Respiratory problem", "blue", ["CO2 changes first", "KIDNEYS respond (HCO3)", "Slow: days"]], mid: "→" },
          html: "<p>The system that <strong>isn't</strong> broken does the fixing.</p>" },
        { title: "Kussmaul breathing", fig: { type: "patient", icon: "🧑", name: "Diego, 19", line: "Type 1 diabetes, out of insulin. Deep, rapid breaths; fruity breath.", chips: [["pH", "7.18", "bad"], ["HCO3", "8", "bad"], ["pCO2", "20", "blue"]] },
          html: "<p>His metabolic acidosis is being <strong>compensated by the lungs</strong>: deep, fast <strong>Kussmaul respirations</strong> blow off CO2 to raise pH.</p>" },
        { title: "Never overcorrects", fig: { type: "flow", steps: ["Primary disorder", "Compensation pulls pH back", "pH approaches 7.4", "...but never crosses it"], hi: 3 },
          html: "<p>If the pH has crossed to the <strong>other side</strong> of 7.4, or the compensation is more or less than expected, there's a <strong>second disorder</strong>.</p>" + hy("Your job: <strong>primary disorder → compensation → second disorder? → treat the cause.</strong>") }
      ],
      remember: ["Metabolic disorder → lungs compensate (CO2).", "Respiratory disorder → kidneys compensate (HCO3, days).", "Never overcorrects; wrong amount = second disorder."],
      check: [
        Q("How do the lungs compensate for metabolic acidosis?", "By hyperventilating to lower CO2", ["By holding CO2", "By making bicarbonate", "By excreting chloride"], "Blowing off CO2 raises pH."),
        Q("How do the kidneys compensate for a chronic respiratory acidosis?", "By retaining and making more HCO3", ["By excreting all HCO3", "By breathing faster", "By lowering sodium"], "Extra HCO3 offsets the CO2."),
        Q("Can compensation push pH past 7.4 to the other side?", "No, the body never overcorrects", ["Yes, always", "Only in alkalosis", "Only in children"], "Overshoot means a second disorder.")
      ],
      bank: [Q("What are Kussmaul respirations?", "Deep, rapid breathing that compensates for metabolic acidosis", ["Slow, shallow breathing in alkalosis", "Breath-holding in COPD", "A sign of respiratory acidosis"], "Seen in DKA, they blow off CO2.")] },

    { id: "symptoms", title: "What acidosis and alkalosis feel like", goal: "Acidosis: confusion, coma; myocardial suppression → low output, hypotension, arrhythmias; pulmonary vasoconstriction, hyperventilation; systemic vasodilation; hyperkalemia (cells swap K⁺ out for H⁺ in). Alkalosis: cerebral vasoconstriction, confusion, headache, seizures, tetany/muscle spasms; increased contractility then failure and refractory ventricular arrhythmias when pH > 7.7; hypoventilation; hypokalemia.",
      pages: [
        { title: "Side by side", fig: { type: "grid", cols: ["", "Acidosis", "Alkalosis"], rows: [["Brain", "confusion → coma", "vasoconstriction: headache, confusion, seizures"], ["Muscles", "weakness", "tetany, spasms"], ["Heart", "weak contraction → hypotension, arrhythmias", "irritable → ventricular arrhythmias (pH > 7.7)"], ["Breathing", "hyperventilation", "hypoventilation"], ["Potassium", "HIGH (K⁺ leaves cells)", "LOW (K⁺ enters cells)"]], hiCol: 0 },
          html: "<p>Alkalosis makes nerves and muscles <strong>twitchy</strong> (tetany, seizures); acidosis makes the heart <strong>weak</strong>." + std("Alkalosis lowers ionized calcium, which helps explain the tetany.") + "</p>" },
        { title: "The potassium swap", fig: { type: "flow", steps: ["Acidosis: too much H⁺ outside", "Cells take H⁺ in", "Cells push K⁺ out", "Serum K⁺ rises"], hi: 3 },
          html: "<p>To stay electrically neutral, cells trade one positive ion for another. So <strong>acidosis → hyperkalemia</strong> and <strong>alkalosis → hypokalemia</strong>.</p>" }
      ],
      remember: ["Acidosis: confusion/coma, weak heart, hypotension, hyperkalemia.", "Alkalosis: tetany, seizures, arrhythmias, hypokalemia.", "H⁺/K⁺ swap: acid in → K⁺ out."],
      check: [
        Q("Why does metabolic acidosis cause hyperkalemia?", "Cells take in H⁺ and release K⁺", ["Kidneys absorb all potassium", "Acid destroys potassium channels", "Insulin rises"], "The H⁺/K⁺ exchange keeps cells neutral."),
        Q("Which finding is typical of alkalosis?", "Tetany and muscle spasms", ["Kussmaul breathing", "Hyperkalemia", "Profound hypotension from vasodilation"], "Alkalosis makes nerves and muscles excitable."),
        Q("What does severe acidosis do to the heart?", "Weakens contraction, lowering output", ["Makes it stronger", "Has no effect", "Slows it to zero instantly"], "Myocardial suppression causes hypotension.")
      ],
      bank: [Q("What happens to potassium in alkalosis?", "It moves into cells, lowering serum K⁺", ["It rises sharply", "It stays the same", "It's excreted as ammonium"], "Cells release H⁺ and take up K⁺.")] },

    { id: "anion-gap", title: "Metabolic acidosis: find the gap", goal: "Metabolic acidosis (pH < 7.4, HCO3 < 24) comes from GAINING acid or LOSING HCO3. Next step: anion gap = Na − (Cl + HCO3); normal 8-12. AG > 12 = anion gap metabolic acidosis (AGMA: unmeasured acids like ketones, lactate, toxins; MUDPILES). Normal AG = non-anion gap (NAGMA, hyperchloremic; HCO3 lost, e.g., diarrhea, RTA; DURHAAM). Calculate the AG only for metabolic acidosis. Tachypnea is often the first sign.",
      pages: [
        { title: "Two ways in", fig: { type: "vs", a: ["GAIN of acid", "bad", ["Ketoacidosis, lactic acidosis", "Toxins (methanol, ethylene glycol, salicylates)", "Kidneys can't excrete H⁺ (uremia)"]], b: ["LOSS of HCO3", "blue", ["Diarrhea", "Proximal RTA", "Renal failure"]], mid: "or" },
          html: "<p>Either acid is <strong>added</strong> or base is <strong>lost</strong>. The anion gap tells you which.</p>" },
        { title: "The anion gap", fig: { type: "eq", terms: [["AG", "", "", true], "=", ["Na⁺", "", "140"], "−", ["(Cl⁻ + HCO3⁻)", "", "104 + 24"]] },
          html: "<p>Normal is <strong>8-12</strong> (140 − 128 = 12). A gap above 12 means an <strong>unmeasured acid</strong> is hiding in the blood.</p>" },
        { title: "Diego's gap", fig: { type: "labs", title: "Diego, DKA", rows: [["Sodium", "136", "ok", ""], ["Chloride", "98", "ok", ""], ["HCO3", "8", "crit", ""], ["Anion gap", "30", "hi", "136 − (98 + 8)"]] },
          html: "<p>A gap of 30: <strong>AGMA</strong>, from ketoacids.</p>" },
        { title: "Gap or no gap", fig: { type: "vs", a: ["AGMA (AG > 12)", "bad", ["Added acid", "MUDPILES / GOLDMARK", "Chloride normal"]], b: ["NAGMA (AG 8-12)", "ok", ["Lost HCO3", "DURHAAM", "Chloride HIGH"]], mid: "vs" },
          html: "<p>In NAGMA, chloride rises to replace the lost bicarbonate (<strong>hyperchloremic</strong>)." + mn("AGMA = <strong>MUDPILES</strong>. NAGMA = <strong>DURHAAM</strong>.") + "</p>" }
      ],
      remember: ["Metabolic acidosis = gain of acid or loss of HCO3.", "AG = Na − (Cl + HCO3); normal 8-12.", "> 12 = AGMA (MUDPILES); normal = NAGMA, high Cl (DURHAAM)."],
      check: [
        Q("Na 140, Cl 100, HCO3 10. What is the anion gap?", "30", ["10", "50", "20"], "140 − (100 + 10) = 30."),
        Q("A patient with severe diarrhea has pH 7.30, HCO3 15, Na 138, Cl 113. What type of acidosis?", "Non-anion gap metabolic acidosis", ["Anion gap metabolic acidosis", "Respiratory acidosis", "Metabolic alkalosis"], "138 − (113 + 15) = 10: normal gap, HCO3 lost in stool."),
        Q("When should you calculate the anion gap?", "In metabolic acidosis", ["In every respiratory alkalosis", "Only in metabolic alkalosis", "Never"], "It sorts AGMA from NAGMA.")
      ],
      bank: [Q("What is the normal anion gap?", "8-12", ["0-2", "20-30", "40-50"], "Above 12 means unmeasured anions.")] }
  ] };

  /* =============================== TIER 2 · STANDARD DETAILS =============================== */
  T.units["t2|acid-base"] = { chunks: [
    { id: "winters", title: "Winters formula", goal: "Expected respiratory compensation for metabolic acidosis: predicted pCO2 = 1.5 × HCO3 + 8 (± 2). Measured pCO2 higher = co-existing respiratory acidosis; equal = appropriate; lower = co-existing respiratory alkalosis. Shortcut: pCO2 ≈ the two digits after the decimal of the pH. Use the gas HCO3 in formulas (though BMP HCO3 is more accurate).",
      pages: [
        { title: "The formula", fig: { type: "eq", terms: [["Predicted pCO2", "", "", true], "=", ["1.5 × HCO3", "", ""], "+", ["8", "", "± 2"]] },
          html: "<p>Compare the predicted pCO2 with the <strong>measured</strong> pCO2 on the gas.</p>" },
        { title: "Worked example", fig: { type: "abg", ph: 7.2, co2: 26, hco3: 12, read: "AGMA, appropriately compensated" },
          html: "<p>1.5 × 12 + 8 = <strong>26</strong>. Measured pCO2 is 26: <strong>appropriate compensation</strong>. (Na 142, Cl 100 → AG 30, so AGMA.)</p>" },
        { title: "Reading the result", fig: { type: "ladder", steps: [["Measured > predicted", "also a respiratory ACIDOSIS (lungs failing)", "bad"], ["Measured = predicted (± 2)", "appropriate compensation", "good"], ["Measured < predicted", "also a respiratory ALKALOSIS", "blue"]] },
          html: "<p>A tiring DKA patient whose pCO2 is <strong>higher</strong> than predicted is running out of breath: danger." + mn("Shortcut: pH 7.<strong>27</strong> → pCO2 should be about <strong>27</strong>.") + "</p>" }
      ],
      remember: ["Predicted pCO2 = 1.5 × HCO3 + 8 (± 2).", "Higher than predicted = + respiratory acidosis; lower = + respiratory alkalosis.", "Shortcut: pCO2 ≈ last two digits of pH."],
      check: [
        Q("HCO3 is 10. Using Winters formula, what is the expected pCO2?", "23 (± 2)", ["10", "40", "33"], "1.5 × 10 + 8 = 23."),
        Q("HCO3 14, expected pCO2 29, measured pCO2 38. What does this mean?", "A co-existing respiratory acidosis", ["Appropriate compensation", "A co-existing respiratory alkalosis", "Lab error only"], "CO2 is higher than the lungs should allow."),
        Q("HCO3 12, measured pCO2 18. Interpret the compensation.", "Co-existing respiratory alkalosis", ["Appropriate compensation", "Co-existing respiratory acidosis", "Metabolic alkalosis"], "Predicted 26; 18 is lower, so the lungs are overbreathing.")
      ],
      bank: [Q("Which bicarbonate value goes into Winters formula?", "The blood gas HCO3", ["The urine HCO3", "Always 24", "The CSF HCO3"], "The handout uses the gas value in compensation equations.")] },

    { id: "mudpiles", title: "MUDPILES and GOLDMARK", goal: "AGMA causes, MUDPILES: Methanol, Uremia, DKA (also alcohol and starvation ketoacidosis), Propylene glycol (in IV lorazepam, diazepam, phenytoin, etomidate, esmolol), Iron and isoniazid, Lactic acidosis, Ethylene glycol, Salicylates. GOLDMARK: Glycols, Oxoproline (chronic acetaminophen), L-lactate, D-lactate, Methanol, Aspirin, Renal failure, Ketoacidosis. Work-up: lactate, serum/urine ketones, tox screen (ethanol, salicylates), CK, UA, LFTs. An unexplained AGMA can kill.",
      pages: [
        { title: "MUDPILES", fig: { type: "tiles", items: [["M", "Methanol", ""], ["U", "Uremia", "renal failure"], ["D", "DKA", "+ alcohol, starvation ketoacidosis"], ["P", "Propylene glycol", "IV lorazepam, phenytoin..."], ["I", "Iron, isoniazid", ""], ["L", "Lactic acidosis", ""], ["E", "Ethylene glycol", "antifreeze"], ["S", "Salicylates", "aspirin"]] },
          html: "<p>Each one adds an <strong>unmeasured anion</strong>: ketones, lactate, formic acid, glycolic acid, phosphates and sulfates.</p>" },
        { title: "GOLDMARK", fig: { type: "tiles", items: [["G", "Glycols", "ethylene, propylene"], ["O", "Oxoproline", "chronic acetaminophen"], ["L", "L-lactate", ""], ["D", "D-lactate", "gut bacteria"], ["M", "Methanol", ""], ["A", "Aspirin", ""], ["R", "Renal failure", ""], ["K", "Ketoacidosis", ""]] },
          html: "<p>GOLDMARK adds two that MUDPILES misses: <strong>oxoproline</strong> and <strong>D-lactate</strong>.</p>" },
        { title: "Find the hidden anion", fig: { type: "labs", title: "AGMA work-up", rows: [["Lactate", "?", "ok", "lactic acidosis"], ["Beta-hydroxybutyrate", "?", "ok", "ketoacidosis"], ["Salicylate, ethanol levels", "?", "ok", "toxins"], ["BUN / creatinine", "?", "ok", "uremia"], ["CK, UA, LFTs", "?", "ok", ""]] },
          html: "<p>The unmeasured anions aren't on the BMP, so you have to <strong>order them</strong>." + hy("An unidentified AGMA can <strong>kill</strong>. Always find the cause.") + "</p>" }
      ],
      remember: ["MUDPILES: Methanol, Uremia, DKA, Propylene glycol, Iron/INH, Lactic, Ethylene glycol, Salicylates.", "GOLDMARK adds oxoproline (acetaminophen) and D-lactate.", "Order lactate, ketones, tox screen, BUN/Cr, CK, UA, LFTs."],
      check: [
        Q("Which is a cause of anion gap metabolic acidosis?", "Ethylene glycol", ["Diarrhea", "Acetazolamide", "Normal saline"], "The others cause a normal-gap acidosis."),
        Q("A patient on a long IV lorazepam infusion develops an AGMA. What is the likely culprit?", "Propylene glycol in the IV formulation", ["Chloride in the saline", "Bicarbonate loss in stool", "Hypoaldosteronism"], "Propylene glycol is the P in MUDPILES."),
        Q("Chronic acetaminophen use can cause an AGMA through which anion?", "Oxoproline", ["Formic acid", "Oxalate", "Chloride"], "Oxoproline is the O in GOLDMARK.")
      ],
      bank: [Q("Which isn't a MUDPILES cause?", "Diarrhea", ["Uremia", "Salicylates", "Lactic acidosis"], "Diarrhea loses HCO3 and gives a normal gap.")] },

    { id: "nagma", title: "Non-gap acidosis", goal: "NAGMA (normal AG, high chloride): HCO3 loss through body fluids (diarrhea, high-output ileostomy, ureterosigmoidostomy, pancreatic/biliary fistulas) or failure of the kidney to excrete H⁺ (RTA, early renal failure). Drugs: acetazolamide, cholestyramine, normal saline, TPN. DURHAAM: Diarrhea, Ureteral diversion, RTA, Hyperalimentation, Acetazolamide, Addison's. Large volumes of normal saline cause hyperchloremic NAGMA. Urine anion gap = (UNa + UK) − UCl: positive → renal loss (RTA); negative → GI loss (diarrhea).",
      pages: [
        { title: "DURHAAM", fig: { type: "tiles", items: [["D", "Diarrhea", "+ ileostomy, fistulas"], ["U", "Ureteral diversion", "ureterosigmoidostomy"], ["R", "RTA", ""], ["H", "Hyperalimentation", "TPN"], ["A", "Acetazolamide", ""], ["A", "Addison's", "low aldosterone"], ["M", "Miscellaneous", "saline, cholestyramine"]] },
          html: "<p>Every DURHAAM cause <strong>loses bicarbonate</strong> or stops the kidney from <strong>excreting acid</strong>.</p>" + std("Acetazolamide's brand is Diamox; cholestyramine's is Questran. The last M is our filler for the other causes.") },
        { title: "The saline problem", fig: { type: "grid", cols: ["Fluid", "Na", "Cl", "Buffer"], rows: [["0.9% normal saline", "154", "154", "none"], ["Lactated Ringer's", "130", "109", "lactate"], ["Plasmalyte", "140", "98", "acetate, gluconate"]], hiCol: 2 },
          html: "<p>Normal saline has far more chloride than plasma. To stay neutral the body <strong>drops HCO3</strong>: a <strong>hyperchloremic NAGMA</strong>. High chloride also constricts renal vessels and can cause AKI.</p>" },
        { title: "Gut or kidney?", fig: { type: "eq", terms: [["Urine AG", "", "", true], "=", ["(Urine Na + Urine K)", "", ""], "−", ["Urine Cl", "", ""]] },
          html: "<p>A <strong>negative</strong> urine AG means the kidney is excreting lots of acid as NH4Cl: the loss is <strong>GI</strong> (diarrhea). A <strong>positive</strong> urine AG means the kidney can't: <strong>renal</strong> loss (RTA).</p>" + mn("ne-<strong>GUT</strong>-ive: a negative urine gap means the gut.") }
      ],
      remember: ["NAGMA: lost HCO3 or kidney can't excrete H⁺; chloride high.", "DURHAAM + normal saline, cholestyramine.", "Urine AG = (Na + K) − Cl: negative = GI; positive = renal (RTA)."],
      check: [
        Q("Why does large-volume normal saline cause a metabolic acidosis?", "Its high chloride makes the body lower HCO3", ["It contains lactic acid", "It has too much potassium", "It raises the anion gap"], "Hyperchloremia displaces bicarbonate."),
        Q("A NAGMA patient has urine Na 30, K 20, Cl 80. Where is HCO3 being lost?", "The gut (negative urine anion gap)", ["The kidney (positive gap)", "The lungs", "The skin"], "(30 + 20) − 80 = −30, negative, so GI loss."),
        Q("Which drug causes NAGMA by blocking bicarbonate reabsorption?", "Acetazolamide", ["Furosemide", "Spironolactone only", "Aspirin"], "It inhibits renal carbonic anhydrase.")
      ],
      bank: [Q("A patient with a ureterosigmoidostomy develops NAGMA. Why?", "The colon absorbs urine chloride in exchange for HCO3", ["Urine contains lactic acid", "The colon makes ketones", "The ureters secrete acid"], "Ureteral diversion is the U in DURHAAM.")] },

    { id: "rta", title: "Renal tubular acidosis", goal: "RTA: defective tubules impair H⁺ excretion or HCO3 reabsorption while GFR is relatively preserved; it causes a hyperchloremic NAGMA. Type 1 (distal): fails to excrete H⁺; urine pH > 5.5. Type 2 (proximal): fails to reabsorb HCO3 → HCO3 wasted in urine. Type 4: hypoaldosteronism or aldosterone resistance; hyperkalemia. Work-up: urine pH and urine anion gap.",
      pages: [
        { title: "Where it breaks", fig: { type: "nephron", hi: ["pct", "dct", "cd"], sites: [["pct", "Type 2 (proximal)", "can't reabsorb HCO3"], ["dct", "Type 1 (distal)", "can't excrete H⁺"], ["cd", "Type 4", "no aldosterone effect"]] },
          html: "<p>The kidney is otherwise working (GFR preserved), but one acid-handling job fails.</p>" },
        { title: "The three types", fig: { type: "grid", cols: ["", "Type 1 (distal)", "Type 2 (proximal)", "Type 4"], rows: [["Defect", "H⁺ not excreted", "HCO3 not reabsorbed", "low/resistant aldosterone"], ["Urine pH", "> 5.5", "varies", "< 5.5 (std)"], ["Potassium", "low (std)", "low (std)", "HIGH"], ["Clue", "kidney stones (std)", "Fanconi (std)", "diabetes (std)"]], hiCol: 0 },
          html: "<p>The handout's key facts: <strong>type 1 urine pH > 5.5</strong>, <strong>type 2 wastes HCO3</strong>, <strong>type 4 hyperkalemia</strong>." + std("Cells marked (std) are standard teaching.") + "</p>" + mn("<strong>Proximal leaks, distal can't dump.</strong> Type 2 (proximal) leaks bicarb; type 1 (distal) can't dump H⁺; type 4 is the aldosterone one, the only one with <strong>high K⁺</strong>.") }
      ],
      remember: ["RTA: tubular defect, GFR preserved, hyperchloremic NAGMA.", "Type 1 distal: can't excrete H⁺, urine pH > 5.5; type 2 proximal: HCO3 wasting.", "Type 4: hypoaldosteronism, hyperkalemia."],
      check: [
        Q("A patient with NAGMA has a urine pH of 6.5. Which RTA fits?", "Type 1 (distal)", ["Type 2 (proximal)", "Type 4", "None; RTA always has acidic urine"], "Distal RTA can't acidify urine below 5.5."),
        Q("Which RTA type is associated with hyperkalemia?", "Type 4", ["Type 1", "Type 2", "Type 3 only"], "Low aldosterone means K⁺ isn't excreted."),
        Q("What is the defect in proximal (type 2) RTA?", "Failure to reabsorb bicarbonate", ["Failure to excrete H⁺", "Excess aldosterone", "Low GFR"], "HCO3 is wasted in the urine.")
      ],
      bank: [Q("What kind of anion gap does RTA produce?", "Normal (hyperchloremic NAGMA)", ["High anion gap", "Negative serum gap", "It causes alkalosis"], "The R in DURHAAM.")] },

    { id: "lactic", title: "Lactic acidosis", goal: "Lactate is the end product of anaerobic glycolysis, made in RBCs and muscle and cleared mainly by the liver (also kidney). High > 2, very concerning > 4; lactate that doesn't clear with fluids suggests ischemia (e.g., ischemic bowel). Type A = hypoperfusion/hypoxia (shock, seizure, severe anemia, hypoxemia, arrest; regional: limb or mesenteric ischemia). Type B = non-hypoxic (liver failure, thiamine deficiency, lymphoma/leukemia, β2-agonists, and others). D-lactic acidosis: colonic bacteria in short bowel syndrome.",
      pages: [
        { title: "Not clearing", fig: { type: "line", points: [["Arrival", 5.2], ["2 h", 5.0], ["4 h", 5.6]], max: 7, ylabel: "Lactate (mmol/L)", band: [0, 2, "normal"], tone: "bad", note: "After 3 L of fluid, lactate should fall. This one didn't." },
          html: "<p>Mrs. Pike, 74, with atrial fibrillation, has severe belly pain but a soft abdomen (<strong>pain out of proportion</strong>). Her lactate won't fall with fluids: think <strong>mesenteric ischemia</strong>.</p>" },
        { title: "Type A vs type B", fig: { type: "vs", a: ["Type A: no oxygen", "bad", ["Shock, cardiac arrest", "Seizure, severe anemia, hypoxemia", "Regional: limb or bowel ischemia"]], b: ["Type B: oxygen OK", "ok", ["Liver failure (can't clear)", "Thiamine deficiency", "Lymphoma/leukemia", "β2-agonists (albuterol, epinephrine)"]], mid: "vs" },
          html: "<p>Type A means tissues are starved of oxygen; type B means lactate is made or cleared abnormally despite oxygen.</p>" },
        { title: "Thiamine", fig: { type: "flow", steps: ["No thiamine", "Pyruvate dehydrogenase stalls", "Pyruvate → lactate", "Lactic acidosis"], hi: 1 },
          html: "<p>Thiamine is needed to send pyruvate into the Krebs cycle. Malnutrition, gastric bypass, <strong>TPN</strong> and <strong>alcohol use</strong> deplete it.</p>" }
      ],
      remember: ["Lactate high > 2, very concerning > 4; not clearing = ischemia.", "Type A: hypoperfusion/hypoxia; type B: liver failure, thiamine, malignancy, β2-agonists.", "D-lactate: short bowel bacteria."],
      check: [
        Q("A lactate stays above 4 despite fluids in a patient with pain out of proportion. What should you suspect?", "Mesenteric ischemia", ["Simple dehydration", "Hypothyroidism", "Anxiety"], "Non-clearing lactate suggests dying tissue."),
        Q("Which is a type B (non-hypoxic) cause of lactic acidosis?", "Thiamine deficiency", ["Septic shock", "Cardiac arrest", "Acute limb ischemia"], "Oxygen is fine but pyruvate can't enter the Krebs cycle."),
        Q("Which organ clears most lactate?", "The liver", ["The lungs", "The spleen", "The bladder"], "That's why liver failure raises lactate.")
      ],
      bank: [Q("Which patient is at risk of D-lactic acidosis?", "One with short bowel syndrome", ["One with asthma", "One with hypothyroidism", "One with a UTI"], "Colonic bacteria ferment undigested carbohydrate.")] },

    { id: "met-alk", title: "Metabolic alkalosis: saline or not?", goal: "High pH and high HCO3 from H⁺ loss, HCO3 gain, or compensation for chronic respiratory acidosis. Saline-responsive (chloride-depleted; urine Cl < 10; patient looks dry): volume depletion, vomiting/NG suction, diuretics ('contraction alkalosis'), post-hypercapnia, chronic diarrhea/laxatives, CF sweating. Saline-unresponsive (urine Cl > 30): severe hypokalemia, exogenous alkali (calcium carbonate/milk-alkali, bicarbonate tablets, citrate in massive transfusion, acetate in TPN), mineralocorticoid excess.",
      pages: [
        { title: "Meet Ms. Hart", fig: { type: "abg", ph: 7.52, co2: 47, hco3: 34, read: "Metabolic alkalosis" },
          html: "<p>Ms. Hart, 22, has vomited for three days. She looks dry: sunken eyes, tachycardia. pH and HCO3 are <strong>both high</strong>.</p>" },
        { title: "How vomiting does it", fig: { type: "flow", steps: ["Vomit HCl", "Lose H⁺ and Cl⁻", "Volume drop → kidney keeps NaHCO3", "Alkalosis sustained"], hi: 2 },
          html: "<p>Losing stomach acid raises HCO3. Then <strong>volume depletion</strong> makes the kidney hold on to sodium bicarbonate, and <strong>low chloride</strong> stops it from excreting the extra HCO3.</p>" },
        { title: "Urine chloride sorts it", fig: { type: "vs", a: ["Saline-RESPONSIVE (urine Cl < 10)", "blue", ["Vomiting, NG suction", "Diuretics, dehydration", "Post-hypercapnia, laxatives, CF sweat", "Looks dry"]], b: ["Saline-UNRESPONSIVE (urine Cl > 30)", "bad", ["Severe hypokalemia", "Alkali intake (milk-alkali, citrate)", "Mineralocorticoid excess", "May look overloaded"]], mid: "vs" },
          html: "<p>Ms. Hart's urine chloride is 6: <strong>saline-responsive</strong>.</p>" }
      ],
      remember: ["Metabolic alkalosis: H⁺ loss, HCO3 gain, or compensation.", "Urine Cl < 10 = saline-responsive (vomiting, diuretics, volume loss).", "Urine Cl > 30 = unresponsive (low K⁺, alkali, mineralocorticoid excess)."],
      check: [
        Q("A vomiting patient has metabolic alkalosis and a urine chloride of 5. What type is it?", "Saline-responsive", ["Saline-unresponsive", "Respiratory alkalosis", "Mixed acidosis"], "Low urine chloride means chloride depletion."),
        Q("What is 'contraction alkalosis'?", "Fluid lost without HCO3, concentrating the remaining HCO3", ["Alkalosis from muscle contraction", "Alkalosis from hyperventilation", "Alkalosis from excess chloride"], "Diuretics and vomiting shrink the ECF around the same HCO3."),
        Q("Which cause is saline-unresponsive?", "Primary hyperaldosteronism", ["Vomiting", "NG suction", "Volume depletion"], "Mineralocorticoid excess keeps urine chloride high.")
      ],
      bank: [Q("Why does volume depletion keep a metabolic alkalosis going?", "The kidney reabsorbs NaHCO3 to hold fluid", ["The lungs make HCO3", "The liver burns H⁺", "Chloride rises too high"], "RAAS activation retains sodium bicarbonate.")] },

    { id: "met-alk-treat", title: "Treating metabolic alkalosis", goal: "Saline-responsive: 0.9% normal saline and correct K⁺, Mg²⁺, phosphate (post-hypercapnic alkalosis corrects itself). Saline-unresponsive: treat the cause, correct K⁺ and Mg²⁺, stop calcium; if hypervolemic, acetazolamide (dumps HCO3). Respiratory compensation is limited: predicted pCO2 = 40 + 0.7 × (HCO3 − 24) ± 2. Hard-to-correct hypokalemia: check magnesium.",
      pages: [
        { title: "Saline for the salt-poor", fig: { type: "ladder", steps: [["Saline-responsive", "0.9% NS + replace K⁺, Mg²⁺, phosphate", "blue"], ["Saline-unresponsive", "treat cause; K⁺/Mg²⁺; stop calcium", "mid"], ["...and overloaded", "acetazolamide (excretes HCO3)", "ok"]] },
          html: "<p>Ms. Hart gets <strong>normal saline</strong>: the chloride and volume let the kidney finally excrete the extra HCO3.</p>" + std("Acetazolamide's brand name is Diamox.") },
        { title: "Limited compensation", fig: { type: "eq", terms: [["Predicted pCO2", "", "", true], "=", ["40", "", ""], "+", ["0.7 × (HCO3 − 24)", "", "± 2"]] },
          html: "<p>For HCO3 34: 40 + 0.7 × 10 = <strong>47</strong>. The lungs can only hypoventilate so much before low oxygen drives breathing.</p>" },
        { title: "Magnesium first", fig: { type: "labs", title: "Ms. Hart, day 2", rows: [["Potassium", "2.9", "lo", "not rising with K⁺"], ["Magnesium", "1.2", "lo", "replace this too"], ["HCO3", "29", "hi", "improving"]] },
          html: "<p>Potassium that won't come up usually means <strong>low magnesium</strong>. Always check Mg²⁺.</p>" }
      ],
      remember: ["Saline-responsive: NS + K⁺/Mg²⁺/phos.", "Unresponsive: fix cause, K⁺/Mg²⁺, stop Ca²⁺; acetazolamide if overloaded.", "Predicted pCO2 = 40 + 0.7 × (HCO3 − 24)."],
      check: [
        Q("What is the main treatment for saline-responsive metabolic alkalosis?", "0.9% normal saline", ["Acetazolamide alone", "Bicarbonate infusion", "Hyperventilation"], "Volume and chloride let the kidney excrete HCO3."),
        Q("HCO3 is 34 in metabolic alkalosis. What pCO2 is expected?", "About 47", ["About 30", "About 40", "About 60"], "40 + 0.7 × (34 − 24) = 47."),
        Q("A volume-overloaded patient has saline-unresponsive metabolic alkalosis. Which drug helps?", "Acetazolamide", ["Normal saline", "Sodium bicarbonate", "Calcium carbonate"], "It makes the kidney excrete HCO3.")
      ],
      bank: [Q("Why is a patient's hypokalemia not correcting despite potassium?", "Low magnesium", ["High sodium", "Low glucose", "High phosphate"], "Magnesium is needed to hold on to potassium.")] },

    { id: "resp-acid", title: "Respiratory acidosis", goal: "Low pH + high CO2 (hypercapnia) from failure to exhale CO2. Causes: respiratory suppression (opioids, alcohol, benzodiazepines), COPD/asthma, neuro (brainstem, cervical cord, Guillain-Barré, phrenic nerve, ALS, MS, myasthenia), lung disease (pneumonia, pneumothorax, edema, effusion, PE, ILD), upper airway (foreign body, angioedema, epiglottitis), chest wall (kyphoscoliosis), obesity hypoventilation, sleep apnea, hypothyroidism, hypokalemia, hypophosphatemia, myopathy. Hypercapnia: tachypnea then confusion, somnolence, coma (cerebral vasodilation, raised ICP). Compensation: acute HCO3 +1 per 10 pCO2; chronic +4 per 10. Treat the cause; BiPAP; repeat the gas.",
      pages: [
        { title: "Meet Mr. Dunn", fig: { type: "abg", ph: 7.16, co2: 70, hco3: 27, read: "Acute respiratory acidosis" },
          html: "<p>Mr. Dunn, 30, overdosed on opioids. He's barely breathing. CO2 is 70 and the kidneys haven't had time to help.</p>" },
        { title: "Anywhere along the breathing path", fig: { type: "tiles", items: [["🧠", "Brain", "opioids, benzos, alcohol, stroke"], ["🦴", "Cord + nerves", "C-spine, Guillain-Barré, ALS"], ["💪", "Muscles", "myasthenia, myopathy, low K⁺/PO4"], ["🫁", "Airways + lungs", "COPD, asthma, pneumonia, PE"], ["🧍", "Chest wall", "kyphoscoliosis, obesity"]] },
          html: "<p>Any break in the chain from brainstem to alveoli can trap CO2." + std("The chain diagram is standard teaching (a picture in the handout).") + "</p>" },
        { title: "Acute vs chronic", fig: { type: "grid", cols: ["", "Acute", "Chronic (days)"], rows: [["HCO3 rise per 10 pCO2", "+1", "+4"], ["pCO2 70 example", "HCO3 27, pH 7.16", "HCO3 ~36, pH 7.31"], ["pH", "very acidotic", "near normal"]], hiCol: 2 },
          html: "<p>A COPD patient who has lived with a CO2 of 70 for years has kidneys that have built up HCO3 (a <strong>compensatory metabolic alkalosis</strong>); their pH is nearly normal.</p>" + hy("Treat the cause; consider <strong>BiPAP</strong> to blow off CO2; repeat the gas.") }
      ],
      remember: ["Low pH + high CO2: failure to exhale (drugs, COPD, neuromuscular, lungs, airway, chest wall).", "Acute: HCO3 +1 per 10 pCO2; chronic: +4 per 10.", "Treat cause; BiPAP; repeat gas."],
      check: [
        Q("pH 7.16, pCO2 70, HCO3 27. Is this acute or chronic respiratory acidosis?", "Acute", ["Chronic", "Metabolic acidosis", "Respiratory alkalosis"], "pCO2 up 30 → HCO3 up 3 (×1): acute."),
        Q("A COPD patient's pCO2 is 60. In chronic respiratory acidosis, what HCO3 is expected?", "About 32", ["About 26", "About 24", "About 40"], "pCO2 up 20 → HCO3 up 8 (×4): 24 + 8 = 32."),
        Q("Which noninvasive treatment helps blow off CO2?", "BiPAP", ["High-dose oxygen alone", "Bicarbonate infusion", "Acetazolamide"], "Bilevel pressure improves ventilation.")
      ],
      bank: [Q("Why does high CO2 cause confusion?", "It dilates cerebral vessels and raises intracranial pressure", ["It lowers blood sugar", "It constricts the brain's arteries", "It raises sodium"], "Cerebral vasodilation follows hypercapnia.")] },

    { id: "resp-alk", title: "Respiratory alkalosis", goal: "High pH + low CO2 from hyperventilation. Causes: lung (pneumonia, PE, CHF, asthma, ILD), brain (meningitis, TBI, tumor, stroke), metabolic (thyrotoxicosis, pregnancy, cirrhosis, sepsis), toxins (salicylates, β-agonists, alcohol withdrawal), anxiety, pain, high altitude. Always check oxygenation: if SpO2 < 90%, look for a hypoxic cause; if not, consider pain, anxiety, toxins. Compensation: acute HCO3 −2 per 10 pCO2 drop; chronic −4 per 10. Treat the cause.",
      pages: [
        { title: "Check the oxygen first", fig: { type: "ladder", steps: [["SpO2 < 90%", "hypoxic: CXR, CT chest (pneumonia, PE, CHF)", "bad"], ["SpO2 normal", "pain, anxiety, toxins, pregnancy, sepsis", "ok"]] },
          html: "<p>Never label a fast breather as \"anxiety\" until you've checked the oxygen." + hy("<strong>Always assess oxygenation</strong> in respiratory alkalosis.") + "</p>" },
        { title: "Causes by system", fig: { type: "grid", cols: ["System", "Causes", "Work-up"], rows: [["Lung", "pneumonia, PE, CHF, asthma, ILD", "CXR, BNP, D-dimer, CTA"], ["Brain", "meningitis, TBI, tumor, stroke", "LP, CT, MRI"], ["Metabolic", "thyrotoxicosis, pregnancy, cirrhosis, sepsis", "β-hCG, LFTs, INR, TSH"], ["Toxin", "salicylates, β-agonists, alcohol withdrawal", "tox screen"], ["Other", "anxiety, pain, high altitude", ""]], hiCol: 1 },
          html: "<p>Pregnancy raises progesterone, which drives breathing; altitude's low oxygen stimulates the chemoreceptors.</p>" },
        { title: "Acute vs chronic", fig: { type: "abg", ph: 7.48, co2: 30, hco3: 21, read: "Chronic respiratory alkalosis (cirrhosis)" },
          html: "<p>A stable cirrhotic: pCO2 down 10 → HCO3 down 4 (chronic) → expected 20; measured 21 (within ± 2). Acute would be −2 per 10.</p>" }
      ],
      remember: ["High pH + low CO2 = hyperventilation.", "Always check oxygen: hypoxic causes first; then pain, anxiety, toxins.", "Acute HCO3 −2 per 10; chronic −4 per 10."],
      check: [
        Q("What is the first thing to assess in a patient with respiratory alkalosis?", "Oxygenation", ["Serum calcium", "Urine chloride", "Anion gap"], "Hypoxia from PE or pneumonia must be found."),
        Q("pH 7.55, pCO2 25, HCO3 21 after 8 hours of tachypnea from pneumonia. Interpret it.", "Acute respiratory alkalosis, appropriately compensated", ["Chronic respiratory alkalosis", "Metabolic alkalosis", "Mixed acidosis"], "pCO2 down 15 → HCO3 down 3 (×2): 21."),
        Q("Why do pregnant patients have a mild respiratory alkalosis?", "Progesterone stimulates breathing", ["Estrogen blocks CO2", "The fetus exhales CO2", "Low hemoglobin"], "Increased respiratory drive lowers pCO2.")
      ],
      bank: [Q("Which toxin causes an early respiratory alkalosis?", "Salicylates", ["Methanol", "Ethylene glycol", "Carbon monoxide"], "Aspirin directly stimulates the respiratory center.")] }
  ] };

  /* =============================== TIER 3 · THE WEEDS =============================== */
  T.units["t3|acid-base"] = { chunks: [
    { id: "salicylates", title: "Salicylate toxicity", goal: "Sources: aspirin, Excedrin, wintergreen oil, bismuth subsalicylate (Pepto-Bismol). First a respiratory alkalosis (medullary stimulation), then AGMA (mitochondrial dysfunction → lactate, ketones, inorganic acids). Symptoms: N/V, GI bleed, tachypnea, hyperthermia, diaphoresis, confusion/seizures/coma, tinnitus. Check a salicylate level (trend), gas, BMP. Treat: activated charcoal if early, urine alkalinization with IV sodium bicarbonate, hemodialysis if no improvement. Give dextrose for altered mental status (brain hypoglycemia despite normal serum glucose); watch K⁺ on bicarbonate.",
      pages: [
        { title: "Meet Mr. Cole", fig: { type: "patient", icon: "👨", name: "Mr. Cole, 45", line: "Took a bottle of aspirin. Ringing in his ears, vomiting, breathing fast, sweaty.", chips: [["Tinnitus", "yes", "bad"], ["RR", "32", "bad"], ["Temp", "38.6", "bad"]] },
          html: "<p><strong>Tinnitus</strong> plus tachypnea after an ingestion: think salicylates.</p>" },
        { title: "Two disorders at once", fig: { type: "abg", ph: 7.42, co2: 22, hco3: 14, read: "Respiratory alkalosis + AGMA" },
          html: "<p>Salicylates stimulate breathing (<strong>respiratory alkalosis</strong>) and poison mitochondria (<strong>AGMA</strong>), so the pH can look deceptively normal.</p>" },
        { title: "Treatment", fig: { type: "ladder", steps: [["Early (< 2 h)", "activated charcoal", "ok"], ["Core", "IV sodium bicarbonate: alkalinize the urine", "blue"], ["Not improving", "hemodialysis", "bad"], ["Altered mental status", "give dextrose (brain may be hypoglycemic)", "mid"]] },
          html: "<p>Alkaline urine traps salicylate so it's excreted. Watch <strong>potassium</strong>, which bicarbonate lowers." + std("Alkalinization works by 'ion trapping' the drug in urine.") + "</p>" }
      ],
      remember: ["Aspirin, Excedrin, wintergreen oil, Pepto-Bismol.", "Respiratory alkalosis first, then AGMA; tinnitus, hyperthermia.", "Charcoal early, IV bicarbonate (urine alkalinization), HD if no better; dextrose for AMS; watch K⁺."],
      check: [
        Q("What acid-base pattern is typical of salicylate toxicity?", "Respiratory alkalosis plus anion gap metabolic acidosis", ["Pure metabolic alkalosis", "Pure respiratory acidosis", "Non-gap acidosis"], "Breathing is stimulated while acids build up."),
        Q("What is the core treatment for significant salicylate toxicity?", "IV sodium bicarbonate to alkalinize the urine", ["Fomepizole", "Hydroxocobalamin", "100% oxygen only"], "Alkaline urine speeds salicylate excretion."),
        Q("A salicylate-toxic patient is confused with a normal serum glucose. What should you give?", "Dextrose", ["Insulin", "Potassium chloride", "Nothing; glucose is normal"], "Brain glucose may be low despite normal serum levels.")
      ],
      bank: [Q("Which over-the-counter GI product contains a salicylate?", "Bismuth subsalicylate (Pepto-Bismol)", ["Omeprazole (Prilosec)", "Loperamide (Imodium)", "Calcium carbonate (Tums)"], "Pepto-Bismol is a hidden salicylate source.")] },

    { id: "co-cyanide", title: "Carbon monoxide and cyanide", goal: "CO: odorless, colorless (exhaust, fires, poorly vented heaters); binds hemoglobin about 250× more than O2 → carboxyhemoglobin → anaerobic metabolism → lactic AGMA. Diagnose with CO-oximetry. Symptoms from headache and nausea to confusion, syncope, coma, seizures. Treat: 100% O2 (non-rebreather or HFNC), maybe hyperbaric oxygen; survivors may have lasting neuro deficits. Cyanide: house fires with burning plastics, nitroprusside, pitted fruits (amygdalin), poorly processed cassava; blocks oxidative phosphorylation → cellular hypoxia despite oxygen → lactic AGMA; cherry red skin. Treat: hydroxocobalamin (forms cyanocobalamin, excreted in urine).",
      pages: [
        { title: "A family in winter", fig: { type: "patient", icon: "👪", name: "The Parks family", line: "Everyone has a headache and nausea; worse at home, better at work. Old gas heater.", chips: [["Pulse ox", "99%", "ok"], ["COHb", "high", "bad"]] },
          html: "<p>Several people sick in the <strong>same house</strong> with headaches: <strong>carbon monoxide</strong>. The pulse ox can look normal, so diagnose with <strong>CO-oximetry</strong>.</p>" + std("Standard pulse oximeters can't tell carboxyhemoglobin from oxyhemoglobin.") },
        { title: "Same endpoint, two routes", fig: { type: "vs", a: ["Carbon monoxide", "bad", ["Binds Hb ~250× O2", "Blood can't carry O2", "→ lactic AGMA", "Tx: 100% O2 ± hyperbaric"]], b: ["Cyanide", "bad", ["Blocks oxidative phosphorylation", "Cells can't USE O2", "→ lactic AGMA", "Tx: hydroxocobalamin"]], mid: "vs" },
          html: "<p>Both cause <strong>cellular hypoxia</strong> and lactic acidosis; both can give <strong>cherry red skin</strong>. A house-fire victim may have both.</p>" + std("Hydroxocobalamin's brand name is Cyanokit.") },
        { title: "Hidden cyanide", fig: { type: "tiles", items: [["🔥", "House fires", "burning plastics"], ["💉", "Nitroprusside", "IV antihypertensive"], ["🍑", "Pitted fruit seeds", "apricot, peach, cherry, bitter almond"], ["🌿", "Cassava", "if not soaked properly"]] },
          html: "<p>Cyanide is a potent <strong>neurotoxin</strong>: headache, confusion, seizures, coma, cardiac arrest.</p>" }
      ],
      remember: ["CO: binds Hb ~250×; CO-oximetry; 100% O2 ± hyperbaric.", "Cyanide: blocks O2 use (fires, nitroprusside, pits, cassava); hydroxocobalamin.", "Both → lactic AGMA, cherry red skin."],
      check: [
        Q("How is carbon monoxide poisoning diagnosed?", "CO-oximetry", ["Standard pulse oximetry", "Chest x-ray", "Urine drug screen"], "Only CO-oximetry measures carboxyhemoglobin."),
        Q("What is the antidote for cyanide poisoning?", "Hydroxocobalamin", ["Fomepizole", "Naloxone", "Flumazenil"], "It binds cyanide to form cyanocobalamin."),
        Q("What is the first treatment for carbon monoxide poisoning?", "100% oxygen", ["IV bicarbonate", "Activated charcoal", "Hemodialysis"], "High-flow oxygen displaces CO from hemoglobin.")
      ],
      bank: [Q("Which IV antihypertensive can cause cyanide toxicity?", "Nitroprusside", ["Labetalol", "Nicardipine", "Hydralazine"], "Nitroprusside releases cyanide.")] },

    { id: "toxic-alcohols", title: "Methanol and ethylene glycol", goal: "Methanol (wood alcohol: paint remover, windshield fluid, bootleg alcohol) → formaldehyde → formic acid; symptoms 6-24 h later; triad: vision changes ('snowfield' vision, blindness), CNS depression, AGMA. Ethylene glycol (antifreeze, sweet taste) → glycolic acid (AGMA) and oxalic acid, which binds calcium → hypocalcemia and calcium oxalate crystals → AKI; looks drunk. Treatment: fomepizole or ethanol (block alcohol dehydrogenase); hemodialysis as needed.",
      pages: [
        { title: "Two drinks gone wrong", fig: { type: "vs", a: ["Methanol", "bad", ["Windshield fluid, bootleg liquor", "→ formic acid", "EYES: snowfield vision, blindness", "CNS depression, AGMA"]], b: ["Ethylene glycol", "bad", ["Antifreeze (sweet)", "→ glycolic + oxalic acid", "KIDNEYS: oxalate crystals, AKI", "Low calcium, AGMA"]], mid: "vs" },
          html: "<p>Both look like drunkenness at first.</p>" + mn("<strong>M</strong>ethanol → <strong>M</strong>y eyes. <strong>E</strong>thylene glycol → <strong>E</strong>ats kidneys.") },
        { title: "Block the enzyme", fig: { type: "flow", steps: ["Toxic alcohol", "Alcohol dehydrogenase", "Toxic acids", "Blindness / AKI"], hi: 1 },
          html: "<p>The alcohols themselves aren't the main problem; their <strong>metabolites</strong> are. <strong>Fomepizole</strong> (or ethanol) blocks alcohol dehydrogenase so the toxins can be cleared, by <strong>hemodialysis</strong> if needed.</p>" + std("Fomepizole's brand name is Antizol.") },
        { title: "Look in the urine", fig: { type: "labs", title: "Ethylene glycol ingestion", rows: [["Anion gap", "28", "hi", ""], ["Calcium", "7.4", "lo", "bound by oxalate"], ["Creatinine", "2.6", "hi", "AKI"], ["Urine microscopy", "calcium oxalate crystals", "hi", ""]] },
          html: "<p>A urinalysis showing <strong>calcium oxalate crystals</strong> supports ethylene glycol.</p>" }
      ],
      remember: ["Methanol → formic acid: vision loss, CNS depression, AGMA (6-24 h).", "Ethylene glycol → oxalate: hypocalcemia, crystals, AKI, AGMA.", "Fomepizole or ethanol blocks alcohol dehydrogenase; dialysis."],
      check: [
        Q("A man drank homemade liquor and now has blurry 'snowfield' vision and an AGMA. What did he ingest?", "Methanol", ["Ethylene glycol", "Isopropyl alcohol", "Ethanol only"], "Formic acid injures the retina."),
        Q("Which finding suggests ethylene glycol rather than methanol?", "Calcium oxalate crystals in the urine", ["Vision loss", "Respiratory alkalosis", "Low anion gap"], "Oxalic acid precipitates with calcium."),
        Q("How does fomepizole treat toxic alcohol poisoning?", "It blocks alcohol dehydrogenase", ["It binds cyanide", "It alkalinizes urine", "It replaces calcium"], "Stopping metabolism prevents toxic acids.")
      ],
      bank: [Q("Why does ethylene glycol poisoning cause hypocalcemia?", "Oxalic acid binds calcium", ["The kidneys excrete all calcium", "Vitamin D is destroyed", "Calcium enters cells"], "Calcium oxalate forms and deposits.")] },

    { id: "osmolar-gap", title: "The osmolar gap", goal: "When a toxic alcohol is suspected, calculate the osmolar gap = measured osmolality − calculated osmolality. Calculated = 2 × Na + glucose/18 + BUN/2.8 (+ ethanol/4.6). Normal < 10. A high gap in metabolic acidosis means unmeasured osmotically active substances (methanol, ethylene glycol, other glycols). Early, the osmolar gap is high; as the alcohol is metabolized into acids, the osmolar gap falls and the anion gap rises.",
      pages: [
        { title: "The formula", fig: { type: "eq", terms: [["Calc. osm", "", "", true], "=", ["2 × Na", "", ""], "+", ["glucose ÷ 18", "", ""], "+", ["BUN ÷ 2.8", "", "(+ ethanol ÷ 4.6)"]] },
          html: "<p>Na 140, glucose 90, BUN 14 → 280 + 5 + 5 = <strong>290</strong>. If the lab measures <strong>320</strong>, the gap is <strong>30</strong>: something unmeasured is there.</p>" },
        { title: "The gaps swap over time", fig: { type: "line", points: [["1 h", 30], ["6 h", 20], ["12 h", 10], ["24 h", 5]], max: 35, ylabel: "Osmolar gap", tone: "ok", note: "Meanwhile the anion gap climbs as acids form." },
          html: "<p>Early, the intact alcohol raises the <strong>osmolar</strong> gap. Later it becomes acid, raising the <strong>anion</strong> gap instead. A normal osmolar gap late doesn't rule it out." + std("The time course is standard teaching (a picture in the handout).") + "</p>" }
      ],
      remember: ["Osmolar gap = measured − calculated osm; normal < 10.", "Calculated = 2Na + glucose/18 + BUN/2.8 (+ EtOH/4.6).", "High gap + acidosis = toxic alcohol; osm gap falls as anion gap rises."],
      check: [
        Q("Na 140, glucose 180, BUN 28, measured osm 320. What is the osmolar gap?", "20", ["0", "40", "10"], "280 + 10 + 10 = 300; 320 − 300 = 20."),
        Q("What is a normal osmolar gap?", "Less than 10", ["More than 30", "Exactly 50", "Less than −20"], "Above 10 suggests an unmeasured osmole."),
        Q("Late after ethylene glycol ingestion, why might the osmolar gap be normal?", "The alcohol has been metabolized into acids", ["The kidneys cleared all the acid", "Ethylene glycol has no osmolality", "The lab is wrong"], "As metabolites form, the anion gap rises instead.")
      ],
      bank: [Q("When should you calculate an osmolar gap?", "When a toxic alcohol ingestion is suspected", ["In every respiratory alkalosis", "Before every surgery", "Only for hyponatremia"], "It detects unmeasured osmoles like methanol.")] },

    { id: "delta-albumin", title: "Delta/delta and albumin", goal: "In AGMA only, the delta/delta ratio = (AG − 12) / (24 − HCO3): < 1 = AGMA plus NAGMA; 1-2 = pure AGMA; > 2 = AGMA plus metabolic alkalosis. Low albumin falsely lowers the AG: corrected AG = AG + 2.5 × (4 − albumin). Multiple myeloma can also cause a low AG.",
      pages: [
        { title: "Delta/delta", fig: { type: "eq", terms: [["Δ/Δ", "", "", true], "=", ["(AG − 12)", "", "rise in gap"], "÷", ["(24 − HCO3)", "", "fall in bicarbonate"]] },
          html: "<p>If every added acid used up one bicarbonate, the rise in gap would equal the fall in HCO3 (ratio about 1-2).</p>" },
        { title: "Reading the ratio", fig: { type: "ladder", steps: [["< 1", "HCO3 fell MORE: AGMA + NAGMA", "blue"], ["1-2", "pure AGMA", "good"], ["> 2", "HCO3 fell LESS: AGMA + metabolic alkalosis", "ok"]] },
          html: "<p>The 80-year-old with diarrhea and fever: AG 20, HCO3 14 → 8 ÷ 10 = <strong>0.8</strong>: an AGMA (sepsis) <strong>plus</strong> a NAGMA (diarrhea).</p>" },
        { title: "Albumin hides the gap", fig: { type: "eq", terms: [["Corrected AG", "", "", true], "=", ["AG", "", "measured"], "+", ["2.5 × (4 − albumin)", "", "g/dL"]] },
          html: "<p>Albumin is an unmeasured anion. When it's low, the gap looks falsely normal: AG 10 with albumin 2 → 10 + 5 = <strong>15</strong>, actually high.</p>" }
      ],
      remember: ["Δ/Δ = (AG − 12)/(24 − HCO3), in AGMA only.", "< 1 + NAGMA; 1-2 pure; > 2 + metabolic alkalosis.", "Corrected AG = AG + 2.5 × (4 − albumin); myeloma can lower AG."],
      check: [
        Q("AG 30, HCO3 12. What is the delta/delta, and what does it mean?", "1.5: pure AGMA", ["0.5: AGMA + NAGMA", "3: AGMA + metabolic alkalosis", "It can't be calculated"], "(30 − 12)/(24 − 12) = 18/12 = 1.5."),
        Q("AG 24, HCO3 20. Interpret the delta/delta.", "3: AGMA plus metabolic alkalosis", ["0.5: AGMA plus NAGMA", "1.5: pure AGMA", "No acidosis"], "(24 − 12)/(24 − 20) = 12/4 = 3."),
        Q("AG 11, albumin 2.0. What is the corrected anion gap?", "16", ["11", "6", "21"], "11 + 2.5 × (4 − 2) = 16.")
      ],
      bank: [Q("Which condition can cause a low anion gap?", "Multiple myeloma", ["DKA", "Lactic acidosis", "Methanol poisoning"], "Cationic paraproteins lower the gap.")] },

    { id: "co2-transport", title: "How CO2 travels", goal: "In the RBC, carbonic anhydrase turns CO2 + H2O into carbonic acid, which dissociates to H⁺ and HCO3⁻; HCO3⁻ leaves the cell in exchange for chloride (chloride shift). Most CO2 travels as plasma HCO3, some as carbaminohemoglobin, and a small part dissolved (the pCO2 on a gas). Plasma is the bicarbonate reservoir; the RBC is where CO2 is converted. CO2 binds hemoglobin more readily when deoxygenated; in the lungs, high O2 releases it (Haldane effect).",
      pages: [
        { title: "Inside the red cell", fig: { type: "flow", steps: ["CO2 diffuses into RBC", "Carbonic anhydrase → H2CO3", "→ H⁺ + HCO3⁻", "HCO3⁻ out, Cl⁻ in (chloride shift)"], hi: 3 },
          html: "<p>The <strong>RBC</strong> is the conversion site; <strong>plasma</strong> is the bicarbonate reservoir. In the lungs, the process runs backward and CO2 is exhaled.</p>" },
        { title: "Three ways to travel", fig: { type: "bars", items: [["As bicarbonate", 75, "most", "blue"], ["Carbaminohemoglobin", 20, "some", "ok"], ["Dissolved (the pCO2)", 5, "a little", "mid"]], note: "The pCO2 you measure is only the dissolved part." },
          html: "<p>The pCO2 on a blood gas measures only the <strong>dissolved</strong> CO2, a small slice of the total.</p>" },
        { title: "The Haldane effect", fig: { type: "vs", a: ["In the tissues (low O2)", "blue", ["Deoxygenated Hb", "Grabs CO2 easily"]], b: ["In the lungs (high O2)", "good", ["Oxygen binds Hb", "Hb lets go of CO2 → exhaled"]], mid: "→" },
          html: "<p>Oxygen loading in the lungs pushes CO2 off hemoglobin: the <strong>Haldane effect</strong>.</p>" }
      ],
      remember: ["RBC: carbonic anhydrase makes HCO3; chloride shift moves it to plasma.", "Most CO2 travels as HCO3; some as carbamino-Hb; little dissolved (pCO2).", "Haldane: high O2 in lungs releases CO2 from Hb."],
      check: [
        Q("What is the chloride shift?", "HCO3⁻ leaves the RBC in exchange for Cl⁻", ["Chloride is lost in urine", "Chloride binds hemoglobin", "Chloride makes carbonic acid"], "It keeps the RBC electrically neutral."),
        Q("In what form is most CO2 carried in the blood?", "Bicarbonate", ["Dissolved CO2", "Carboxyhemoglobin", "Carbonic acid gas"], "Most CO2 travels as plasma HCO3."),
        Q("What is the Haldane effect?", "Oxygenation of Hb in the lungs releases CO2", ["CO binds Hb 250× more than O2", "Acid shifts K⁺ out of cells", "CO2 lowers pH"], "Oxygenated Hb holds less CO2.")
      ],
      bank: [Q("What does the pCO2 on a blood gas actually measure?", "Dissolved CO2 only", ["All CO2 in the body", "Bicarbonate", "Carbaminohemoglobin"], "It's a small fraction of total CO2.")] },

    { id: "alk-unresponsive", title: "Milk-alkali and mineralocorticoids", goal: "Milk-alkali syndrome triad: hypercalcemia (raises HCO3 reabsorption; constricts the afferent arteriole), metabolic alkalosis, AKI; from calcium carbonate supplements and antacids. Mineralocorticoid excess (primary hyperaldosteronism: adenoma, bilateral hyperplasia, and others) increases Na reabsorption, K⁺ and H⁺ excretion → hypokalemia, metabolic alkalosis, volume expansion (may look overloaded, hypertensive); check renin and aldosterone. Severe hypokalemia itself sustains alkalosis. Work-up: gas, BMP (K, Cl, Ca), Mg, phosphorus, urine chloride, renin/aldosterone.",
      pages: [
        { title: "Too many antacids", fig: { type: "patient", icon: "👵", name: "Mrs. Ito, 70", line: "Chews calcium carbonate antacids all day for heartburn and takes calcium for her bones.", chips: [["Ca²⁺", "12.8", "bad"], ["HCO3", "33", "bad"], ["Cr", "1.9", "bad"]] },
          html: "<p><strong>Hypercalcemia + metabolic alkalosis + AKI</strong>: the milk-alkali triad. Stop the calcium.</p>" + std("Calcium carbonate antacid brand: Tums.") },
        { title: "Aldosterone excess", fig: { type: "flow", steps: ["Too much aldosterone", "Na⁺ kept; K⁺ and H⁺ excreted", "Hypokalemia + alkalosis", "Volume expanded, hypertensive"], hi: 2 },
          html: "<p>This patient doesn't look dry; often <strong>hypertensive</strong> and overloaded. Saline won't help; urine chloride is high. Check <strong>renin and aldosterone</strong>.</p>" },
        { title: "The work-up", fig: { type: "labs", title: "Metabolic alkalosis work-up", rows: [["Potassium", "low?", "lo", ""], ["Chloride", "low?", "lo", ""], ["Calcium", "high?", "hi", "milk-alkali or thiazide"], ["Mg, phosphorus", "low?", "lo", ""], ["Urine chloride", "< 10 or > 30", "ok", "sorts the type"], ["Renin / aldosterone", "", "ok", "if unresponsive"]] },
          html: "<p>Start with the urine chloride, then follow the clues.</p>" }
      ],
      remember: ["Milk-alkali: hypercalcemia + metabolic alkalosis + AKI from calcium carbonate.", "Mineralocorticoid excess: hypokalemia, alkalosis, volume expansion/HTN; check renin + aldosterone.", "Work-up: K, Cl, Ca, Mg, phos, urine Cl."],
      check: [
        Q("What is the milk-alkali syndrome triad?", "Hypercalcemia, metabolic alkalosis and AKI", ["Hypocalcemia, acidosis and hematuria", "Hyperkalemia, alkalosis and edema", "Hyponatremia, acidosis and seizures"], "Calcium carbonate drives all three."),
        Q("A hypertensive patient has hypokalemia and metabolic alkalosis with a high urine chloride. What should you check?", "Renin and aldosterone", ["Serum lactate", "Osmolar gap", "Salicylate level"], "Mineralocorticoid excess fits."),
        Q("Why doesn't saline fix alkalosis from hyperaldosteronism?", "The patient isn't chloride or volume depleted", ["Saline contains bicarbonate", "Saline raises aldosterone", "Saline is acidic"], "It's a saline-unresponsive alkalosis.")
      ],
      bank: [Q("Why does hypercalcemia worsen metabolic alkalosis?", "It increases renal HCO3 reabsorption", ["It makes the lungs hyperventilate", "It blocks chloride", "It lowers aldosterone"], "High calcium also lowers GFR.")] },

    { id: "full-read", title: "Putting it all together", goal: "Full read: (1) pH: acidosis or alkalosis. (2) pCO2 and HCO3: which moved with/against pH → metabolic or respiratory. (3) Compensation with the right rule (Winters; 0.7 rule; resp acidosis +1/+4; resp alkalosis −2/−4). (4) In metabolic acidosis: anion gap (albumin-corrected); if AGMA, delta/delta and, if a toxic alcohol is possible, osmolar gap; if NAGMA, urine anion gap. (5) Work up and treat the cause.",
      pages: [
        { title: "The checklist", fig: { type: "flow", steps: ["1 pH", "2 Which moved?", "3 Compensation", "4 Gaps", "5 Treat cause"], vertical: true, hi: 3 },
          html: "<p>Walk the same steps every time.</p>" },
        { title: "The compensation rules", fig: { type: "grid", cols: ["Primary disorder", "Expected compensation (± 2)"], rows: [["Metabolic acidosis", "pCO2 = 1.5 × HCO3 + 8"], ["Metabolic alkalosis", "pCO2 = 40 + 0.7 × (HCO3 − 24)"], ["Resp. acidosis, acute / chronic", "HCO3 +1 / +4 per 10 pCO2"], ["Resp. alkalosis, acute / chronic", "HCO3 −2 / −4 per 10 pCO2"]], hiCol: 1 },
          html: "<p>Measured value off from predicted by more than 2 → a <strong>second disorder</strong>.</p>" },
        { title: "Final case", fig: { type: "abg", ph: 7.29, co2: 30, hco3: 14, read: "AGMA + NAGMA, appropriately compensated" },
          html: "<p>80-year-old, diarrhea and fever. Na 128, Cl 94. Metabolic acidosis; Winters 1.5 × 14 + 8 = 29 ≈ 30 (compensated). AG 128 − 108 = 20 (AGMA). Δ/Δ = 8/10 = 0.8 → <strong>also NAGMA</strong> (diarrhea). Look for sepsis and lactate.</p>" }
      ],
      remember: ["pH → which moved → compensation → gaps → cause.", "Use the matching compensation rule; off by > 2 = second disorder.", "AGMA: Δ/Δ ± osmolar gap; NAGMA: urine AG."],
      check: [
        Q("pH 7.31, pCO2 70, HCO3 35 in a COPD patient. Interpret it.", "Chronic respiratory acidosis, appropriately compensated", ["Acute respiratory acidosis", "Metabolic alkalosis primary", "Mixed metabolic acidosis"], "Expected HCO3 24 + 12 = 36 ≈ 35."),
        Q("pH 7.20, pCO2 40, HCO3 15. What is going on?", "Metabolic acidosis with a co-existing respiratory acidosis", ["Pure metabolic acidosis", "Respiratory alkalosis", "Normal gas"], "Winters predicts 30.5; 40 is too high."),
        Q("After finding an AGMA, which calculation checks for a second metabolic disorder?", "Delta/delta ratio", ["Urine anion gap", "Minute ventilation", "Rule of 4s"], "It compares the rise in gap with the fall in HCO3.")
      ],
      bank: [Q("In a NAGMA with an unclear history, which test separates GI from renal HCO3 loss?", "Urine anion gap", ["Osmolar gap", "Delta/delta", "Serum lactate"], "Negative = gut; positive = kidney.")] }
  ] };
}());
