/* GU Tiers: AKI & CKD Part I (Gulczinski, renal physiology, 57 slides), all three tiers, story format.
   Facts follow source-material/text/aki-part-1.md; anything not on the slides is marked "(standard teaching)".
   Chunk ids are progress keys and question order is too: never rename a chunk, only append pages and questions. */
(function () {
  "use strict";
  var T = window.GU_TIERS;
  if (!T) return;
  function Q(prompt, answer, wrong, why) { return { prompt: prompt, answer: answer, wrong: wrong, why: why }; }
  function hy(x) { return '<div class="box-hy"><span class="lbl">Key idea</span>' + x + "</div>"; }
  function mn(x) { return '<div class="box-mnemonic"><span class="lbl">Memory hook</span>' + x + "</div>"; }
  function std(x) { return '<div class="box-fix"><span class="lbl">Standard teaching</span>' + x + "</div>"; }
  var D = "aki1";

  /* =============================== TIER 1 · FOUNDATIONS =============================== */
  T.units["t1|aki-part-1"] = { chunks: [
    { id: "three-steps", title: "Urine is made in three steps", goal: "Filtration at the glomerulus (passive) → tubular reabsorption of what the body needs (active) → tubular secretion of wastes (active). As kidney function falls, urea, creatinine, phosphorus and potassium rise in the blood.",
      pages: [
        { title: "Filter, take back, add", fig: { type: "flow", steps: ["Glomerulus FILTERS the blood (passive)", "Tubule REABSORBS water, nutrients, electrolytes (active)", "Tubule SECRETES wastes (active)", "Urine"], hi: 0 },
          html: "<p>The kidney makes urine in three steps. The <strong>glomerulus filters</strong> the blood into an ultrafiltrate, with no energy needed. The <strong>tubule reabsorbs</strong> what the body wants to keep and <strong>secretes</strong> the wastes it wants gone; both take energy.</p>" },
        { title: "Most of the filtrate comes back", fig: { type: "eq", terms: [["Filtered", "", "≈ 125 mL/min"], "=", ["Reabsorbed", "", "≈ 124 mL/min", true], "+", ["Urine", "", "≈ 1 mL/min"]] },
          html: "<p>About <strong>125 mL</strong> of filtrate forms each minute (the GFR), but only about <strong>1 mL</strong> leaves as urine: roughly 60 mL an hour. The tubules reclaim the rest.</p>" },
        { title: "When the kidney fails, the blood fills up", fig: { type: "labs", title: "Blood tests as kidney function falls", rows: [["BUN (urea)", "↑", "hi", "nitrogen waste"], ["Creatinine", "↑", "hi", "muscle waste"], ["Phosphorus", "↑", "hi", ""], ["Potassium", "↑", "hi", "the dangerous one"]] },
          html: "<p>Blood tests show how well the kidneys clear wastes and keep electrolytes and pH normal. As function declines, <strong>urea, creatinine, phosphorus and potassium</strong> rise.</p>" }
      ],
      remember: ["Filtration (passive) → reabsorption (active) → secretion (active).", "≈ 125 mL/min filtered, ≈ 1 mL/min becomes urine.", "Falling function: urea, creatinine, phosphorus, potassium rise."],
      check: [
        Q("Which step of urine formation is passive?", "Glomerular filtration", ["Tubular reabsorption", "Tubular secretion", "All three are active"], "Blood pressure alone pushes fluid out of the glomerulus."),
        Q("Which blood values rise as kidney function declines?", "Urea, creatinine, phosphorus and potassium", ["Sodium, glucose and albumin", "Bicarbonate and calcium", "Hemoglobin and platelets"], "The kidney can no longer clear them."),
        Q("Where do most of the 125 mL of filtrate formed each minute go?", "Back into the blood through the tubules", ["Out as urine", "Into the lymph", "Into the bladder wall"], "About 124 mL is reabsorbed and only about 1 mL becomes urine.")
      ],
      bank: [Q("Which process moves wastes from the blood INTO the tubular fluid?", "Secretion", ["Filtration", "Reabsorption", "Diffusion into the bladder"], "Secretion is the tubule actively adding wastes such as H⁺, K⁺ and urate.")] },

    { id: "glomerulus", title: "The glomerulus: a high-pressure filter", goal: "The glomerulus is a capillary bed between TWO arterioles; both are high-resistance and the afferent is wider than the efferent, so pressure stays high along its whole length and pushes out everything smaller than protein. The filtrate looks like plasma without protein.",
      pages: [
        { title: "A capillary bed between two arterioles", fig: { type: "slide", deck: D, n: 4 },
          html: "<p>The glomerulus is unique: a capillary bed fed by the <strong>afferent arteriole</strong> and drained by the <strong>efferent arteriole</strong>. Everywhere else, capillaries drain into low-resistance venules. Here both ends are high-resistance arterioles.</p>" },
        { title: "Why the pressure stays high", fig: { type: "glom" },
          html: "<p>Two reasons: (1) it is fed and drained by arterioles, and (2) the <strong>afferent is wider than the efferent</strong>. Pressure stays high along the <strong>entire</strong> bed, forcing fluid and solutes into <strong>Bowman space</strong>.</p>" + mn("Wide door in, narrow door out: the room stays crowded.") },
        { title: "Filtrate = plasma minus protein", fig: { type: "barrier" },
          html: "<p>The glomerular filtrate is chemically like plasma but has <strong>almost no protein</strong>: proteins are too big to cross the glomerular basement membrane.</p>" }
      ],
      remember: ["Glomerulus = capillary bed between two arterioles.", "Afferent wider than efferent → high pressure along the whole bed.", "Filtrate = plasma without protein."],
      check: [
        Q("What makes the glomerulus different from other capillary beds?", "It sits between two arterioles", ["It drains into a venule", "It has no basement membrane", "It runs at low pressure"], "Both ends are high-resistance arterioles, so pressure stays high."),
        Q("Which arteriole is wider?", "The afferent", ["The efferent", "They are identical", "Neither; both are venules"], "A wide inflow and narrow outflow keep glomerular pressure high."),
        Q("Why does normal filtrate contain almost no protein?", "Proteins are too large to cross the basement membrane", ["Proteins are reabsorbed before filtration", "The liver removes them first", "Filtrate is made in the bladder"], "Size keeps protein in the blood.")
      ],
      bank: [Q("What is the space that receives the filtrate called?", "Bowman space", ["The renal pelvis", "The peritubular capillary", "The loop of Henle"], "Filtrate is pushed into Bowman space inside the capsule.")] },

    { id: "two-taps", title: "Squeeze the inflow or the outflow", goal: "Constrict the AFFERENT → glomerular pressure ↓, GFR ↓. Constrict the EFFERENT → glomerular pressure ↑, GFR ↑. Filtration pressure and GFR are set by these two arterioles.",
      pages: [
        { title: "Squeeze the inflow", fig: { type: "glom", aff: "tight" },
          html: "<p>Constrict the <strong>afferent</strong> arteriole and less blood gets in: <strong>glomerular pressure falls and GFR falls</strong>.</p>" },
        { title: "Squeeze the outflow", fig: { type: "glom", eff: "tight" },
          html: "<p>Constrict the <strong>efferent</strong> arteriole and blood backs up in the glomerulus: <strong>glomerular pressure rises and GFR rises</strong>.</p>" + mn("Like a garden hose: pinch the faucet end and nothing comes out; pinch the far end and the pressure behind it builds.") },
        { title: "Why this matters for drugs", fig: { type: "quad", x: ["Afferent", "Efferent"], y: ["Constricted", "Dilated"], cells: [["Pressure ↓, GFR ↓", "NSAIDs (lost prostaglandins), sympathetic tone", "bad"], ["Pressure ↑, GFR ↑", "angiotensin II", "ok"], ["Pressure ↑, GFR ↑", "prostaglandins", "ok"], ["Pressure ↓, GFR ↓", "ACE inhibitors / ARBs", "bad"]] },
          html: "<p>The deck says the two arterioles set filtration pressure and GFR. The drug examples are how that shows up at the bedside.</p>" + std("Angiotensin II constricts the efferent arteriole, so ACE inhibitors and ARBs lower glomerular pressure; prostaglandins dilate the afferent, so NSAIDs lower it.") }
      ],
      remember: ["Afferent constricted → pressure ↓, GFR ↓.", "Efferent constricted → pressure ↑, GFR ↑.", "The two arterioles set filtration pressure."],
      check: [
        Q("The afferent arteriole constricts. What happens to glomerular pressure and GFR?", "Both decrease", ["Both increase", "Pressure rises, GFR falls", "No change"], "Less blood enters the glomerulus."),
        Q("The efferent arteriole constricts. What happens to glomerular pressure and GFR?", "Both increase", ["Both decrease", "Pressure falls, GFR rises", "No change"], "Blood backs up behind the narrowed outflow."),
        Q("What regulates filtration pressure and GFR?", "Constriction and relaxation of the afferent and efferent arterioles", ["The size of the bladder", "The loop of Henle", "Aquaporin channels"], "The two arterioles act as taps on the glomerulus.")
      ],
      bank: [Q("An ACE inhibitor removes angiotensin II's squeeze on the efferent arteriole. What happens to GFR?", "It falls", ["It rises", "It doubles", "It is unchanged"], "Relaxing the outflow lets glomerular pressure drop (standard teaching).")] },

    { id: "nephron-tour", title: "A tour of the nephron", goal: "Proximal tubule: about 65% of all reabsorption and secretion; nearly all glucose and amino acids. Loop of Henle: descending drops water, ascending drops salt (diluting segment). Distal tubule: Ca²⁺ (PTH), NaCl. Late distal + collecting duct: aldosterone (Na⁺ in, K⁺ out) and ADH (water).",
      pages: [
        { title: "The proximal tubule does most of the work", fig: { type: "nephron", hi: ["pct"], sites: [["pct", "65% of the work", "glucose, amino acids, HCO₃⁻"]] },
          html: "<p>About <strong>65%</strong> of all reabsorption and secretion happens in the <strong>proximal tubule</strong>: almost all glucose, amino acids, lactate and water-soluble vitamins, plus most Na⁺, K⁺, Cl⁻ and bicarbonate. Water follows the solutes in equal proportion.</p>" },
        { title: "The loop: water out, then salt out", fig: { type: "nephron", hi: ["dlh", "tal"], sites: [["dlh", "water leaves", "highest osmolality at the bend"], ["tal", "Na⁺ K⁺ 2Cl⁻ pumped out", "water stays: diluting"]] },
          html: "<p>The <strong>thin descending</strong> limb lets water out, so the fluid is most concentrated at the bend. The <strong>ascending</strong> limb is <strong>impermeable to water</strong> but pulls salt out, so the fluid gets more and more dilute: the <strong>diluting segment</strong>.</p>" },
        { title: "The fine-tuning end", fig: { type: "nephron", hi: ["dct", "cd"], sites: [["dct", "Ca²⁺ (PTH), NaCl", "early distal tubule"], ["cd", "aldosterone: Na⁺ in, K⁺ out", "ADH: water in"]] },
          html: "<p>The <strong>distal tubule</strong> reabsorbs about 5% of filtered NaCl and actively takes back <strong>calcium under PTH</strong>. The <strong>late distal tubule and cortical collecting duct</strong> are where <strong>aldosterone</strong> works and where <strong>potassium excretion</strong> is mainly regulated. ADH makes the collecting duct let water back in.</p>" }
      ],
      remember: ["Proximal: ~65% of the work; all glucose and amino acids.", "Descending loop: water out. Ascending loop: salt out, water stays (diluting).", "Distal: Ca²⁺ under PTH. Late distal/collecting duct: aldosterone, K⁺, ADH."],
      check: [
        Q("Where is nearly all filtered glucose reabsorbed?", "Proximal tubule", ["Thick ascending limb", "Distal tubule", "Collecting duct"], "The proximal tubule reclaims almost all glucose and amino acids."),
        Q("Which segment is impermeable to water and called the diluting segment?", "The ascending limb of the loop of Henle", ["The thin descending limb", "The proximal tubule", "The collecting duct with ADH"], "Salt leaves but water can't follow, so the fluid gets dilute."),
        Q("Where does aldosterone act?", "Late distal tubule and cortical collecting duct", ["Glomerulus", "Proximal tubule", "Thin descending limb"], "That is where it drives Na⁺ reabsorption and K⁺ secretion.")
      ],
      bank: [Q("Where is the tubular fluid most concentrated?", "At the bend (elbow) of the loop of Henle", ["In Bowman space", "At the start of the proximal tubule", "In the early distal tubule"], "Water leaves all the way down the descending limb.")] },

    { id: "diuretics", title: "Where the diuretics hit", goal: "Loop diuretics (furosemide/Lasix, torsemide/Demadex, bumetanide/Bumex) block the Na⁺/K⁺/2Cl⁻ cotransporter in the thick ascending limb. Thiazides block NaCl reabsorption in the distal convoluted tubule. Aldosterone antagonists act at the late distal tubule/collecting duct.",
      pages: [
        { title: "Three drugs, three addresses", fig: { type: "nephron", sites: [["tal", "LOOP diuretics", "block Na⁺/K⁺/2Cl⁻"], ["dct", "THIAZIDES", "block NaCl"], ["cd", "ALDOSTERONE ANTAGONISTS", "late distal / collecting duct"]] },
          html: "<p>Know each class by its spot on the nephron. The <strong>thick ascending limb</strong> moves a lot of salt, so blocking it (loop diuretics) is the most powerful.</p>" },
        { title: "Names to know", fig: { type: "grid", cols: ["Class", "Generic (brand)", "Where"], rows: [["Loop", "furosemide (Lasix), torsemide (Demadex), bumetanide (Bumex)", "thick ascending limb"], ["Thiazide", "hydrochlorothiazide, chlorthalidone (standard teaching)", "distal convoluted tubule"], ["Aldosterone antagonist", "spironolactone (Aldactone), eplerenone (Inspra) (standard teaching)", "late distal tubule / collecting duct"]], hiCol: 2 },
          html: "<p>The deck names the loop diuretics; the thiazide and aldosterone-antagonist examples are standard teaching.</p>" + mn("Loop = the loop. Thiazide = the twisty Distal tube (T for twisty). Aldosterone antagonist = the Aldosterone site at the end.") }
      ],
      remember: ["Loop diuretics → thick ascending limb (Na⁺/K⁺/2Cl⁻).", "Thiazides → distal convoluted tubule (NaCl).", "Aldosterone antagonists → late distal tubule / collecting duct."],
      check: [
        Q("Where does furosemide (Lasix) act?", "Thick ascending limb of the loop of Henle", ["Distal convoluted tubule", "Collecting duct", "Proximal tubule"], "It blocks the Na⁺/K⁺/2Cl⁻ cotransporter there."),
        Q("Where do thiazide diuretics act?", "Distal convoluted tubule", ["Thick ascending limb", "Glomerulus", "Thin descending limb"], "Thiazides block NaCl reabsorption in the DCT."),
        Q("Which transporter do loop diuretics inhibit?", "Na⁺/K⁺/2Cl⁻ cotransporter", ["Na⁺/Cl⁻ cotransporter", "Aquaporin 2", "Na⁺/glucose cotransporter"], "That cotransporter drives salt reabsorption in the thick ascending limb.")
      ],
      bank: [Q("Bumetanide (Bumex) belongs to which diuretic class?", "Loop diuretic", ["Thiazide", "Aldosterone antagonist", "Carbonic anhydrase inhibitor"], "The deck lists furosemide, torsemide and bumetanide as loop diuretics.")] },

    { id: "protect-flow", title: "How the kidney protects its blood flow", goal: "Kidneys get 20-25% of cardiac output and autoregulate flow over a wide BP range, but GFR falls fast in shock. The juxtaglomerular complex senses falling GFR or low urine sodium → renin → angiotensin II (vasoconstriction) + aldosterone (Na⁺ and water). Prostaglandins protect against sympathetic and angiotensin II vasoconstriction, so NSAIDs can cause AKI.",
      pages: [
        { title: "A steady flow, until shock", fig: { type: "slide", deck: D, n: 29 },
          html: "<p>The kidneys get <strong>20-25% of the cardiac output</strong>, mostly to keep GFR up for cleaning the blood. Local hormones keep glomerular perfusion <strong>flat across a wide range of blood pressures</strong>. But when BP falls far, as in <strong>shock</strong>, perfusion and GFR drop fast.</p>" },
        { title: "The juxtaglomerular complex calls for help", fig: { type: "flow", steps: ["GFR falls or urine Na⁺ falls", "JG complex releases RENIN", "Angiotensin II: vasoconstriction", "Aldosterone: Na⁺ + water kept", "Blood pressure rises"], hi: 1 },
          html: "<p>The <strong>juxtaglomerular complex</strong> watches arteriole stretch, distal tubule stretch and urine sodium. When it senses less filtration or less sodium, it releases <strong>renin</strong> and starts the RAAS.</p>" },
        { title: "Prostaglandins guard the inflow", fig: { type: "patient", icon: "👴", name: "Mr. Lee, 72", line: "Heart failure on lisinopril; took ibuprofen all week for knee pain. Creatinine up from 1.0 to 1.9.", chips: [["NSAID", "daily", "bad"], ["Creatinine", "1.9", "bad"], ["BP", "low-normal", "ok"]] },
          html: "<p>Prostaglandins don't matter much normally, but they <strong>protect the kidney against the vasoconstriction</strong> of the sympathetic system and angiotensin II. <strong>NSAIDs</strong> block prostaglandins, so renal blood flow and GFR can fall into <strong>AKI</strong>.</p>" + std("Sympathetic stimulation constricts the afferent arterioles and lowers renal blood flow and GFR.") }
      ],
      remember: ["Kidneys: 20-25% of cardiac output; autoregulate, but fail fast in shock.", "JG complex senses low GFR / low urine Na⁺ → renin → angiotensin II + aldosterone.", "Prostaglandins protect against vasoconstriction; NSAIDs can cause AKI."],
      check: [
        Q("What triggers renin release from the juxtaglomerular complex?", "A fall in GFR or urine sodium", ["A rise in blood glucose", "High urine output", "High blood pressure"], "Renin starts the RAAS to restore pressure and sodium."),
        Q("Why can NSAIDs cause AKI?", "They block the prostaglandins that protect renal blood flow", ["They constrict the efferent arteriole", "They are filtered as crystals", "They raise blood pressure too much"], "Without prostaglandins, vasoconstriction lowers flow and GFR."),
        Q("What happens to GFR during shock?", "It falls rapidly", ["It stays perfectly constant", "It rises", "It doubles"], "Autoregulation fails when blood pressure falls too far.")
      ],
      bank: [Q("What does sympathetic stimulation do to renal blood flow?", "Decreases it", ["Increases it", "Has no effect", "Reverses it"], "Sympathetic vasoconstriction lowers flow, and prostaglandins buffer it (standard teaching).")] },

    { id: "measure", title: "Measuring kidney function", goal: "Creatinine comes from muscle at a steady rate and is freely filtered. eGFR (race-free 2021 CKD-EPI) is reported on every chemistry panel and used for CKD and most drug dosing; creatinine clearance (Cockcroft-Gault or 24-h urine) is used to dose some drugs and overestimates true GFR because the tubule secretes creatinine.",
      pages: [
        { title: "Creatinine: the muscle marker", fig: { type: "flow", steps: ["Muscle creatine", "Creatinine released at a steady rate", "Freely filtered", "Rising serum creatinine = falling GFR"], hi: 3 },
          html: "<p>When kidney function is stable, a <strong>rise in serum creatinine almost always means a fall in GFR</strong>. Creatinine also depends on muscle and diet: high after a meat meal or in athletes, low in the frail elderly, vegetarians or amputees.</p>" },
        { title: "eGFR: the number on the panel", fig: { type: "meter", label: "eGFR (2021 CKD-EPI, race-free)", max: 130, value: 95, pin: "95", unit: "mL/min/1.73 m²", bands: [[60, "reduced", "bad"], [90, "mildly reduced", "ok"], [130, "normal ≈ 120-130", "good"]] },
          html: "<p>We use the <strong>race-free 2021 CKD-EPI</strong> equation for eGFR in adults. Older equations that included race could <strong>delay recognizing CKD in Black patients</strong>. Normal is about 130 (men) and 120 (women) mL/min/1.73 m².</p>" },
        { title: "Creatinine clearance: an upper limit", fig: { type: "vs", a: ["eGFR (2021 CKD-EPI)", "good", ["On every chemistry panel", "Stage CKD", "Dose most drugs"]], b: ["Creatinine clearance", "ok", ["24-h urine or Cockcroft-Gault", "Dose SOME drugs", "Overestimates GFR (tubule secretes creatinine)"]] },
          html: "<p>Because the tubule <strong>secretes</strong> some creatinine, clearance runs <strong>above</strong> the true GFR: it is the upper limit of what GFR could be.</p>" }
      ],
      remember: ["Stable patient: creatinine up = GFR down.", "eGFR: race-free 2021 CKD-EPI; on every panel; normal ≈ 120-130.", "CrCl (Cockcroft-Gault, 24-h urine) overestimates GFR; used to dose some drugs."],
      check: [
        Q("Which equation is used for eGFR in adults?", "The race-free 2021 CKD-EPI equation", ["The 2009 CKD-EPI with race", "The Friedewald equation", "The anion gap"], "The 2021 version removed race."),
        Q("Why does creatinine clearance overestimate true GFR?", "The tubule secretes creatinine", ["Creatinine is reabsorbed", "The liver makes creatinine", "Creatinine is bound to protein"], "Secreted creatinine adds to what is filtered."),
        Q("Why is the race-free 2021 CKD-EPI better?", "Race coefficients could delay recognizing CKD in Black patients", ["It is easier to spell", "It ignores creatinine", "It always gives higher numbers"], "Removing race avoids overestimating GFR and missing CKD.")
      ],
      bank: [Q("Which patient is likely to have a misleadingly LOW serum creatinine?", "A frail 90-year-old with little muscle", ["A bodybuilder", "A man after a large steak dinner", "A patient with AKI"], "Less muscle makes less creatinine.")] },

    { id: "hormones", title: "The kidney as a gland", goal: "Three endocrine jobs: renin (blood pressure via RAAS), activating vitamin D (second hydroxylation to 1,25-dihydroxy → calcium absorption and bone), and erythropoietin (red cell mass; made in response to tissue hypoxia). CKD → anemia (treat with recombinant EPO) and low active vitamin D (calcitriol).",
      pages: [
        { title: "Three hormones", fig: { type: "tiles", items: [["🩸", "Erythropoietin", "red cell production"], ["☀️", "Active vitamin D", "calcium + bone"], ["⚖️", "Renin", "blood pressure (RAAS)"]] },
          html: "<p>Besides filtering, the kidney is an <strong>endocrine organ</strong>: it controls blood pressure through renin, activates vitamin D for calcium, and makes erythropoietin for red cells.</p>" },
        { title: "EPO: the kidney reads oxygen", fig: { type: "slide", deck: D, n: 44 },
          html: "<p>Most <strong>erythropoietin</strong> comes from the kidney, triggered by <strong>tissue hypoxia</strong>: anemia, high altitude, smoking, heart or lung disease. In <strong>CKD</strong> the kidney can't make it, so patients become <strong>anemic</strong>; treat with <strong>recombinant erythropoietin</strong>.</p>" },
        { title: "Vitamin D needs two stops", fig: { type: "flow", steps: ["Skin (UV) or diet", "Liver: 25-hydroxy", "KIDNEY: 1,25-dihydroxy (active)", "Gut absorbs calcium; bone mineralizes"], hi: 2 },
          html: "<p>The <strong>second hydroxylation</strong> happens in the <strong>kidney</strong>. In end-stage renal disease it can't, so patients may need the active drug, <strong>calcitriol</strong>, to keep bones mineralized.</p>" }
      ],
      remember: ["Kidney hormones: EPO, active vitamin D, renin.", "EPO responds to hypoxia; CKD → anemia → recombinant EPO.", "Kidney does vitamin D's 2nd hydroxylation (1,25); ESRD → calcitriol."],
      check: [
        Q("Why are patients with CKD often anemic?", "Their kidneys make too little erythropoietin", ["They lose blood in the urine every day", "Their bone marrow makes too much EPO", "Iron is filtered out completely"], "The kidney is the main EPO source."),
        Q("Where does the second (activating) hydroxylation of vitamin D happen?", "Kidney", ["Liver", "Skin", "Small intestine"], "The kidney makes 1,25-dihydroxy vitamin D."),
        Q("Which drug replaces active vitamin D in end-stage renal disease?", "Calcitriol", ["Cholecalciferol only", "Erythropoietin", "Furosemide"], "Calcitriol is the active form the kidney can no longer make.")
      ],
      bank: [Q("What stimulates erythropoietin production?", "Tissue hypoxia", ["High blood pressure", "High serum sodium", "A full bladder"], "Low oxygen from anemia, altitude, smoking or heart/lung disease drives EPO.")] }
  ] };

  /* =============================== TIER 2 · STANDARD DETAILS =============================== */
  T.units["t2|aki-part-1"] = { chunks: [
    { id: "clearance-terms", title: "Clearance, transport maximum, renal threshold", goal: "Renal clearance = volume of plasma completely cleared of a substance per minute. Transport maximum = the most a tubule can reabsorb per unit time (set by the number of carriers). Renal threshold = the plasma level at which the substance appears in the urine (glucose ≈ 160 mg/dL).",
      pages: [
        { title: "Three words to define", fig: { type: "tiles", items: [["🧽", "Renal clearance", "plasma volume completely cleared of a substance each minute"], ["🚚", "Transport maximum", "the most the tubule can reabsorb per unit time"], ["🌊", "Renal threshold", "the plasma level at which it spills into urine"]] },
          html: "<p>Every substance has its own clearance, set by how well it is filtered and how much the tubule reabsorbs or secretes. We use <strong>creatinine clearance</strong> to dose some drugs.</p>" },
        { title: "The carriers can only carry so much", fig: { type: "slide", deck: D, n: 13 },
          html: "<p>The <strong>transport maximum</strong> depends on how many <strong>carrier proteins</strong> the tubular cells have. Normally it is high enough to save every valuable molecule. When more is filtered than the carriers can take, the rest spills over, like water over a dam.</p>" },
        { title: "Glucose in uncontrolled diabetes", fig: { type: "meter", label: "Blood glucose", max: 400, value: 260, pin: "260", unit: "mg/dL", bands: [[160, "carriers keep up: no glucosuria", "good"], [400, "above threshold: glucose in urine", "bad"]] },
          html: "<p>In uncontrolled diabetes, filtered glucose exceeds the transport maximum, and glucose appears in the urine once blood glucose is about <strong>160 mg/dL or higher</strong>: the <strong>renal threshold</strong> for glucose.</p>" }
      ],
      remember: ["Clearance = plasma volume cleared per minute.", "Transport maximum = carrier limit for reabsorption.", "Renal threshold = plasma level where it shows up in urine (glucose ≈ 160 mg/dL)."],
      check: [
        Q("What is the renal threshold?", "The plasma concentration at which a substance appears in the urine", ["The highest blood pressure the kidney tolerates", "The plasma volume cleared each minute", "The number of nephrons left"], "Above it, the carriers are saturated and the rest spills."),
        Q("What determines the transport maximum?", "The number of carrier proteins in the tubular cells", ["The size of the bladder", "The blood pressure", "The amount of ADH"], "Each carrier can only move so much per unit time."),
        Q("What is renal clearance?", "The volume of plasma completely cleared of a substance each minute", ["The urine volume per day", "The glucose level that causes glucosuria", "The weight of both kidneys"], "Clearance is a volume of plasma per minute.")
      ],
      bank: [Q("At about what blood glucose does glucose start to appear in the urine?", "160 mg/dL", ["60 mg/dL", "100 mg/dL", "600 mg/dL"], "That is the renal threshold for glucose given in the deck.")] },

    { id: "proximal", title: "The proximal tubule in detail", goal: "Reabsorbs nearly all glucose, amino acids, lactate, water-soluble vitamins and 65-80% of Na⁺, K⁺, Cl⁻, HCO₃⁻, with water following in equal proportion. Secretes organic anions and cations (urate, oxalate) and protein-bound drugs (penicillin, aspirin, morphine) that filtration can't clear.",
      pages: [
        { title: "What the proximal tubule takes back", fig: { type: "slide", deck: D, n: 14 },
          html: "<p>As solutes leave the lumen, water follows, so the proximal tubule reabsorbs sodium and water <strong>in equal proportions</strong>. The fluid leaving it is the same concentration as plasma (standard teaching).</p>" },
        { title: "What it adds: bound drugs", fig: { type: "vs", a: ["Freely filtered", "good", ["Small, unbound molecules", "Cleared by filtration"]], b: ["Protein-bound", "ok", ["Penicillin, aspirin, morphine", "Not freely filtered", "Must be SECRETED by the proximal tubule"]] },
          html: "<p>Drugs bound to plasma proteins aren't filtered much, so filtration alone would clear only a little. The proximal tubule <strong>secretes</strong> them, along with metabolic end products like <strong>urate</strong> and <strong>oxalate</strong>.</p>" }
      ],
      remember: ["Proximal tubule: nearly all glucose/amino acids; 65-80% of Na⁺, K⁺, Cl⁻, HCO₃⁻.", "Na⁺ and water reabsorbed in equal proportion.", "Secretes urate, oxalate and protein-bound drugs (penicillin, aspirin, morphine)."],
      check: [
        Q("How does the proximal tubule handle sodium and water?", "Reabsorbs them in equal proportions", ["Reabsorbs salt but no water", "Reabsorbs water but no salt", "Secretes both"], "Water follows the solutes there."),
        Q("Why must penicillin be secreted by the proximal tubule?", "It is protein-bound, so little is filtered", ["It is too small to filter", "It is made in the kidney", "It only works in urine"], "Bound drugs need secretion to be cleared."),
        Q("Which is secreted by the proximal tubule?", "Urate", ["Glucose", "Albumin", "Red blood cells"], "Organic anions like urate and oxalate are secreted there.")
      ],
      bank: [Q("About what share of filtered Na⁺, K⁺, Cl⁻ and HCO₃⁻ does the proximal tubule reabsorb?", "65-80%", ["5%", "20%", "100%"], "The proximal tubule takes back most of the filtered electrolytes.")] },

    { id: "loop-detail", title: "The loop of Henle in detail", goal: "Thin descending: very permeable to water. Thin ascending: impermeable to water, solutes leave. Thick ascending: heavy active Na⁺, K⁺, Cl⁻ reabsorption and passive Ca²⁺ and Mg²⁺. Overall the loop reabsorbs more salt than water, making the fluid dilute so free water can be excreted.",
      pages: [
        { title: "Three segments", fig: { type: "slide", deck: D, n: 20 },
          html: "<p><strong>Thin descending</strong>: highly permeable to water. <strong>Thin ascending</strong>: water can't cross, solutes leave. <strong>Thick ascending</strong>: heavy <strong>active</strong> Na⁺, K⁺ and Cl⁻ reabsorption plus <strong>passive</strong> Ca²⁺ and Mg²⁺.</p>" },
        { title: "More salt than water", fig: { type: "line", points: [["Start", 300, "300"], ["Bend", 1200, "≈ 1200"], ["Top", 100, "≈ 100"]], max: 1400, unit: "", ylabel: "mOsm/kg", note: "Tubular fluid osmolality: water leaves going down; salt leaves coming up." },
          html: "<p>Taken as a whole, the loop <strong>always reabsorbs more sodium and chloride than water</strong>, unlike the proximal tubule. That leaves dilute fluid, which lets the body get rid of <strong>free water</strong>.</p>" + std("The osmolality numbers on the curve are typical textbook values.") }
      ],
      remember: ["Descending: water out. Ascending: salt out, water stays.", "Thick ascending: active Na⁺/K⁺/Cl⁻, passive Ca²⁺ and Mg²⁺.", "Loop reabsorbs more salt than water → dilute fluid → free water excreted."],
      check: [
        Q("Which segment passively reabsorbs calcium and magnesium?", "Thick ascending limb", ["Thin descending limb", "Collecting duct", "Bowman capsule"], "Ca²⁺ and Mg²⁺ follow passively in the thick ascending limb."),
        Q("Which segment is highly permeable to water?", "Thin descending limb", ["Thin ascending limb", "Thick ascending limb", "Collecting duct without ADH"], "Water leaves as the fluid descends."),
        Q("Overall, the loop of Henle reabsorbs:", "More sodium and chloride than water", ["Equal sodium and water", "More water than sodium", "Only glucose"], "That is how it dilutes the fluid.")
      ],
      bank: [Q("Why is the loop of Henle called the diluting segment?", "The ascending limb removes salt but not water", ["It adds water to the filtrate", "It removes all urea", "It secretes glucose"], "Salt leaves and water stays, so the fluid gets more dilute.")] },

    { id: "distal-k", title: "Distal tubule, aldosterone and potassium", goal: "Early distal tubule: ~5% of NaCl, Ca²⁺ reabsorbed under PTH, thiazide site. Late distal tubule + cortical collecting duct: aldosterone reabsorbs Na⁺ and secretes K⁺; with aldosterone almost all distal Na⁺ is reabsorbed, without it almost none. Main site of K⁺ excretion control.",
      pages: [
        { title: "With and without aldosterone", fig: { type: "vs", a: ["Aldosterone present", "good", ["Almost ALL distal Na⁺ reabsorbed", "Urine nearly sodium-free", "K⁺ secreted into urine"]], b: ["Aldosterone absent", "bad", ["Virtually NO distal Na⁺ reabsorbed", "Na⁺ lost in urine", "K⁺ held in the blood (standard teaching)"]] },
          html: "<p>Potassium is freely filtered and then both reabsorbed and secreted under aldosterone's control. The <strong>late distal tubule and cortical collecting tubule</strong> are the main place the kidney sets K⁺ excretion.</p>" },
        { title: "Meet Ms. Ruiz", fig: { type: "labs", title: "Started spironolactone (Aldactone) for heart failure", rows: [["Potassium", "5.8 mEq/L", "hi", "aldosterone blocked"], ["Sodium", "134 mEq/L", "lo", "Na⁺ lost in urine"], ["Creatinine", "1.1 mg/dL", "ok", ""]] },
          html: "<p>Blocking aldosterone at the collecting duct keeps potassium in and lets sodium out, so watch potassium.</p>" + std("Spironolactone can cause hyperkalemia.") }
      ],
      remember: ["Early distal: Ca²⁺ under PTH, ~5% NaCl, thiazide site.", "Aldosterone: Na⁺ in, K⁺ out at late distal / cortical collecting duct.", "That spot is the main regulator of K⁺ excretion."],
      check: [
        Q("Which hormone controls calcium reabsorption in the early distal tubule?", "Parathyroid hormone", ["Aldosterone", "ADH", "Erythropoietin"], "PTH drives active calcium reabsorption there."),
        Q("What does aldosterone do at the collecting duct?", "Reabsorbs sodium and secretes potassium", ["Secretes sodium and reabsorbs potassium", "Inserts aquaporins only", "Filters protein"], "Na⁺ comes in and K⁺ goes out."),
        Q("What is the main site of potassium excretion control?", "Late distal tubule and cortical collecting tubule", ["Proximal tubule", "Glomerulus", "Thin descending limb"], "Aldosterone regulates K⁺ secretion there.")
      ],
      bank: [Q("What happens to distal sodium reabsorption without aldosterone?", "Virtually none is reabsorbed", ["All of it is reabsorbed", "It doubles", "It moves to the glomerulus"], "The deck says almost no distal sodium is reabsorbed without aldosterone.")] },

    { id: "adh", title: "ADH and water", goal: "Osmoreceptors sense rising serum osmolality → posterior pituitary releases ADH (also released for low effective circulating volume regardless of osmolality). ADH inserts aquaporin-2 into collecting duct cells → water reabsorbed → small volume of concentrated urine and lower serum osmolality. No ADH → large volume of dilute urine.",
      pages: [
        { title: "The brain watches how salty the blood is", fig: { type: "slide", deck: D, n: 25 },
          html: "<p><strong>Serum osmolality</strong> is how concentrated (\"salty\") the blood is, mostly from sodium. Brain <strong>osmoreceptors</strong> trigger <strong>ADH (vasopressin)</strong> from the <strong>posterior pituitary</strong> when osmolality rises. Low <strong>effective circulating volume</strong> also releases ADH, <strong>no matter what the osmolality is</strong>.</p>" },
        { title: "ADH opens water doors", fig: { type: "vs", a: ["No ADH", "ok", ["Collecting duct NOT permeable to water", "Large volume of dilute urine"]], b: ["ADH present", "blue", ["Aquaporin-2 channels inserted", "Water reabsorbed", "Small volume of concentrated urine", "Serum osmolality falls"]] },
          html: "<p>ADH puts <strong>aquaporin-2</strong> channels into the tubular cells, so free water goes back to the blood.</p>" }
      ],
      remember: ["Osmolality ↑ → ADH from the posterior pituitary.", "Low effective circulating volume also releases ADH.", "ADH → aquaporin-2 → concentrated urine; no ADH → dilute urine."],
      check: [
        Q("What does ADH insert into collecting duct cells?", "Aquaporin-2 channels", ["Na⁺/K⁺/2Cl⁻ cotransporters", "Glucose carriers", "Calcium channels"], "Aquaporins let water back into the blood."),
        Q("Which gland releases ADH?", "Posterior pituitary", ["Anterior pituitary", "Adrenal cortex", "Kidney"], "ADH is stored and released from the posterior pituitary."),
        Q("A patient bleeding heavily has normal serum osmolality. Will ADH rise?", "Yes, low effective circulating volume releases ADH", ["No, only osmolality controls ADH", "No, bleeding lowers ADH", "Only if sodium is high"], "Low volume triggers ADH regardless of osmolality.")
      ],
      bank: [Q("What urine results when no ADH is present?", "A large volume of dilute urine", ["A small volume of concentrated urine", "No urine at all", "Urine full of protein"], "Without ADH the collecting duct can't reabsorb water.")] },

    { id: "ph", title: "How the kidney handles acid", goal: "Only the kidneys eliminate hydrogen ions from the body; they also conserve and regenerate bicarbonate. H⁺ excretion needs urine buffers: bicarbonate, phosphate (HPO₄²⁻) and ammonia (NH₃). The kidney makes a fixed amount of bicarbonate each day and is slow to adjust.",
      pages: [
        { title: "Only the kidney can remove acid", fig: { type: "vs", a: ["Blood buffers + lungs", "ok", ["Buffer H⁺", "Blow off CO₂", "CANNOT remove H⁺ from the body"]], b: ["Kidneys", "good", ["Excrete H⁺", "Regenerate bicarbonate"]] },
          html: "<p>Buffers and breathing only hold acid in check. <strong>Eliminating hydrogen ions</strong> from the body is done <strong>exclusively by the kidneys</strong>.</p>" },
        { title: "Acid needs a ride: urine buffers", fig: { type: "tiles", items: [["🧪", "Bicarbonate", "HCO₃⁻"], ["🦴", "Phosphate", "HPO₄²⁻"], ["💨", "Ammonia", "NH₃"]] },
          html: "<p>The kidney can only excrete H⁺ bound to a <strong>urine buffer</strong>. Bicarbonate in the blood soaks up acid and becomes CO₂ + H₂O; the lungs blow off the CO₂ and the kidney makes new bicarbonate.</p>" + hy("The kidney makes a set amount of bicarbonate each day and is SLOW to change it, which is why renal compensation takes days.") }
      ],
      remember: ["Only the kidneys remove H⁺ from the body.", "Urine buffers: bicarbonate, phosphate, ammonia.", "Bicarbonate production is fixed daily and slow to adjust."],
      check: [
        Q("Which organ is the only one that can eliminate hydrogen ions from the body?", "The kidneys", ["The lungs", "The liver", "The blood buffers"], "Lungs remove CO₂, but only the kidneys remove H⁺."),
        Q("Which is one of the three major urine buffers?", "Ammonia", ["Albumin", "Glucose", "Creatinine"], "Bicarbonate, phosphate and ammonia carry H⁺ out."),
        Q("Why is renal acid-base compensation slow?", "The kidney makes a fixed amount of bicarbonate and adjusts it slowly", ["The kidney can't make bicarbonate", "The lungs block it", "ADH stops it"], "The deck says the kidneys are slow to adjust bicarbonate production.")
      ],
      bank: [Q("What happens to the CO₂ formed when bicarbonate buffers acid in the blood?", "The lungs exhale it", ["The kidney excretes it as CO₂", "It turns into urea", "It stays in the blood forever"], "CO₂ is carried to the lungs and breathed out.")] },

    { id: "wastes", title: "Urea, uric acid and drugs", goal: "Protein → ammonia → liver makes urea → BUN excreted by the kidney; buildup → encephalopathy (acidosis > 24-48 h speeds ammonia production). Uric acid from purines: filtered, reabsorbed and secreted in the proximal tubule; high cell turnover (malignancy, chemo) raises it → gout, stones. Only unbound drugs are filtered; urine pH can speed elimination of some.",
      pages: [
        { title: "From protein to urine", fig: { type: "flow", steps: ["Protein broken down", "Ammonia (toxic)", "Liver makes UREA", "Blood (BUN)", "Kidney excretes it"], hi: 2 },
          html: "<p>If nitrogen wastes build up they cause <strong>encephalopathy</strong>. <strong>Metabolic acidosis</strong> lasting more than 24-48 hours speeds ammonia production and makes it worse.</p>" },
        { title: "Uric acid", fig: { type: "patient", icon: "🧑‍🦲", name: "Mr. Hart, 58", line: "Starting chemotherapy for lymphoma. Uric acid climbing; toe pain last year.", chips: [["Cell turnover", "high", "bad"], ["Uric acid", "high", "bad"]] },
          html: "<p>Uric acid comes from <strong>purines</strong> (adenine, guanine). It is filtered, then reabsorbed and secreted in the <strong>proximal tubule</strong> to keep the level steady. <strong>High cell turnover</strong> (cancer, chemotherapy) raises it. High blood uric acid causes <strong>gout</strong>; too much in the urine causes <strong>stones</strong>.</p>" },
        { title: "Drugs the kidney clears", fig: { type: "tiles", items: [["🔓", "Only unbound drug is filtered", "protein-bound drug isn't"], ["🔁", "Can be reabsorbed or secreted", ""], ["⚗️", "Urine pH matters", "acidify or alkalinize to speed some weak acids/bases out"]] },
          html: "<p>Many drugs leave in the urine, which is why kidney function changes drug doses.</p>" }
      ],
      remember: ["Ammonia → urea (liver) → BUN → urine; buildup → encephalopathy.", "Uric acid from purines; high turnover raises it → gout, stones.", "Only unbound drug is filtered; urine pH can speed elimination."],
      check: [
        Q("Which organ converts ammonia into urea?", "Liver", ["Kidney", "Lung", "Spleen"], "The liver makes the safer compound urea."),
        Q("Why does chemotherapy raise uric acid?", "High cell turnover releases purines", ["It blocks the liver", "It increases protein intake", "It destroys the bladder"], "Dying cells release DNA and RNA purines."),
        Q("Which drugs can the glomerulus filter?", "Only drugs not bound to plasma proteins", ["Only protein-bound drugs", "All drugs equally", "No drugs at all"], "Bound drug is too big to cross with the protein.")
      ],
      bank: [Q("What can nitrogen waste buildup from failing kidneys cause?", "Encephalopathy", ["Polycythemia", "Hypoglycemia only", "Hypertrophic cardiomyopathy"], "The deck links accumulated nitrogenous wastes to encephalopathy.")] },

    { id: "crcl", title: "Creatinine clearance in detail", goal: "CrCl = blood completely cleared of creatinine per minute (normal ≈ 97-137 men, 88-128 women). Measured with a 24-h urine (cumbersome) or calculated with Cockcroft-Gault. Higher with big muscle mass and pregnancy; lower with age, frailty, low weight, amputation. Overestimates GFR by about 10-20%.",
      pages: [
        { title: "Who has a high or low CrCl", fig: { type: "vs", a: ["CrCl ↑", "good", ["High muscle mass (athletes)", "Pregnancy"]], b: ["CrCl ↓", "bad", ["Older, frail", "Low muscle mass", "Underweight", "Amputation"]] },
          html: "<p>Measuring CrCl directly needs a <strong>24-hour urine</strong>, so we usually calculate it with <strong>Cockcroft-Gault</strong>, which uses age, weight and creatinine.</p>" + std("Cockcroft-Gault includes the patient's weight, which is why it can differ a lot from eGFR in small or elderly patients.") },
        { title: "Meet Sally", fig: { type: "labs", title: "Sally, 89, 105 lb: cystitis", rows: [["eGFR (last month)", "78 mL/min/1.73 m²", "ok", "looks fine"], ["CrCl (Cockcroft-Gault)", "48 mL/min", "lo", "below 60"], ["Nitrofurantoin (Macrobid)", "contraindicated", "crit", "CrCl < 60"]] },
          html: "<p>The PA prescribed <strong>nitrofurantoin (Macrobid)</strong> based on Sally's eGFR. The pharmacist refused: her <strong>creatinine clearance</strong> is 48, and Macrobid is contraindicated below 60. Small, old patients can look fine by eGFR but not by CrCl.</p>" }
      ],
      remember: ["CrCl: 24-h urine or Cockcroft-Gault.", "↑ athletes, pregnancy; ↓ old, frail, underweight, amputee.", "Some drugs (like Macrobid) are dosed by CrCl, not eGFR."],
      check: [
        Q("How is creatinine clearance usually calculated instead of a 24-hour urine?", "Cockcroft-Gault equation", ["Friedewald equation", "Anion gap formula", "Henderson-Hasselbalch equation"], "Cockcroft-Gault estimates CrCl from age, weight and creatinine."),
        Q("Which patient has a higher creatinine clearance?", "A pregnant woman", ["A frail 90-year-old", "A man with a leg amputation", "An underweight teenager"], "Pregnancy and high muscle mass raise CrCl."),
        Q("An 89-year-old weighing 105 lb has eGFR 78 but CrCl 48. Why was Macrobid refused?", "Macrobid is contraindicated with CrCl below 60", ["eGFR must be above 100", "Macrobid causes alopecia", "Her eGFR was too high"], "This drug is dosed by creatinine clearance.")
      ],
      bank: [Q("Why is measuring creatinine clearance directly cumbersome?", "It requires a 24-hour urine collection", ["It needs a kidney biopsy", "It needs a CT scan", "It can only be done at night"], "Collecting every drop for 24 hours is hard.")] }
  ] };

  /* =============================== TIER 3 · THE WEEDS =============================== */
  T.units["t3|aki-part-1"] = { chunks: [
    { id: "jga-detail", title: "The juxtaglomerular complex up close", goal: "Macula densa cells in the distal tubule hold inactive renin; the complex monitors afferent arteriole stretch, distal tubule stretch (hydrostatic pressure) and urine sodium. Less filtration or less urine sodium → renin → angiotensin II + aldosterone durably raise BP.",
      pages: [
        { title: "Where the sensor sits", fig: { type: "slide", deck: D, n: 32 },
          html: "<p>The distal tubule loops back to touch its own glomerulus. There, <strong>macula densa</strong> cells (with high concentrations of inactive renin) sit next to the arterioles.</p>" },
        { title: "Three things it watches", fig: { type: "tiles", items: [["🎈", "Arteriole stretch", "glomerular artery pressure"], ["💧", "Distal tubule stretch", "hydrostatic pressure"], ["🧂", "Urine sodium", "how much reaches the distal tubule"]] },
          html: "<p>When any of these says \"not enough,\" renin is released and the RAAS cascade starts.</p>" },
        { title: "The cascade", fig: { type: "slide", deck: D, n: 33 },
          html: "<p><strong>Angiotensin II</strong> constricts vessels; <strong>aldosterone</strong> brings back sodium and water. Together they <strong>durably</strong> raise blood pressure.</p>" }
      ],
      remember: ["Macula densa (distal tubule) holds inactive renin.", "Senses arteriole stretch, distal stretch, urine Na⁺.", "Renin → Ang II (constrict) + aldosterone (Na⁺, water)."],
      check: [
        Q("Which cells of the juxtaglomerular complex sit in the distal tubule?", "Macula densa cells", ["Podocytes", "Mesangial cells only", "Principal cells"], "Macula densa cells sense the distal tubular fluid."),
        Q("Which is NOT monitored by the juxtaglomerular complex?", "Blood glucose", ["Glomerular artery stretch", "Distal tubule stretch", "Urine sodium concentration"], "It tracks pressure, stretch and sodium."),
        Q("What does angiotensin II do in the RAAS cascade?", "Constricts blood vessels", ["Inserts aquaporins", "Secretes potassium", "Activates vitamin D"], "Vasoconstriction raises blood pressure.")
      ],
      bank: [Q("What does aldosterone add to angiotensin II's effect?", "Sodium and water reabsorption", ["Potassium reabsorption", "Erythropoietin release", "Vasodilation"], "Holding sodium and water expands volume and raises BP.")] },

    { id: "hyperfiltration", title: "When GFR looks too high", goal: "High blood glucose or protein holds water in the tubule (osmotic diuresis) → less sodium reaches the distal tubule → GFR rises; this may explain supranormal calculated GFR in uncontrolled DM. Nephron loss isn't linear with GFR because remaining nephrons hyperfilter.",
      pages: [
        { title: "Sugar fools the sensor", fig: { type: "flow", steps: ["High glucose or protein in filtrate", "Water held in tubule (osmotic diuresis)", "Less Na⁺ concentration reaches the distal tubule", "JG complex reads 'low' → GFR rises"], hi: 3 },
          html: "<p>This may explain the <strong>supraphysiologic GFR</strong> values often calculated in people with <strong>uncontrolled diabetes</strong>.</p>" },
        { title: "Half the nephrons, not half the GFR", fig: { type: "bars", items: [["Kidney mass left", 50, "50%", "bad"], ["GFR left", 75, "more than 50%", "good"]], note: "Remaining nephrons hyperfilter and reabsorb more." },
          html: "<p>Losing half the kidney mass does <strong>not</strong> mean losing half the GFR: the remaining nephrons <strong>hyperfilter</strong> and step up reabsorption. So creatinine can stay near normal while many nephrons are already gone.</p>" + std("The bar heights are illustrative, not measured values.") }
      ],
      remember: ["Osmotic diuresis → less distal Na⁺ → higher GFR (uncontrolled DM).", "Nephron loss and GFR decline aren't linear.", "Hyperfiltration hides early nephron loss."],
      check: [
        Q("Why can uncontrolled diabetes show a supranormal calculated GFR?", "Osmotic diuresis lowers distal sodium, which raises GFR", ["Glucose is a vasodilator of the efferent", "Insulin makes new nephrons", "Creatinine is reabsorbed"], "The deck links osmotic diuresis to increased GFR."),
        Q("A man donated one kidney. Is his GFR now half of normal?", "No, the remaining nephrons hyperfilter", ["Yes, exactly half", "It falls to zero", "It doubles above normal"], "Compensatory hyperfiltration keeps GFR above half."),
        Q("Why can serum creatinine stay normal early in kidney disease?", "Remaining nephrons compensate by hyperfiltering", ["Creatinine stops being made", "The liver clears creatinine", "Dialysis starts automatically"], "Adaptation hides the loss of nephrons.")
      ],
      bank: [Q("What does high protein or glucose in the filtrate cause in the tubule?", "Water retention in the filtrate (osmotic diuresis)", ["Protein crystals", "Aquaporin insertion", "Total sodium reabsorption"], "Solutes hold water in the tubule.")] },

    { id: "transport", title: "How tubule cells move things", goal: "Two membranes: luminal (facing the filtrate) and basolateral (facing the interstitium). The basolateral Na⁺/K⁺-ATPase keeps cell sodium low; sodium flowing in down its gradient carries glucose and amino acids with it (secondary active transport / cotransport). Most of the kidney's energy goes to sodium transport.",
      pages: [
        { title: "Two sides of a tubule cell", fig: { type: "vs", a: ["Luminal membrane", "blue", ["Faces the filtrate", "Na⁺ flows IN down its gradient", "Glucose rides along (cotransport)"]], b: ["Basolateral membrane", "good", ["Faces the interstitium and capillary", "Na⁺/K⁺-ATPase pumps Na⁺ OUT", "Keeps cell Na⁺ low"]] },
          html: "<p>Substances usually enter the cell down a gradient, then need carriers to cross the basolateral side into the blood.</p>" },
        { title: "Sodium pays for the trip", fig: { type: "flow", steps: ["ATPase spends ATP (basolateral)", "Cell Na⁺ stays low", "Na⁺ rushes in from lumen", "Glucose/amino acids dragged in with it"], hi: 3 },
          html: "<p>This is <strong>secondary active transport</strong>: glucose uses no ATP itself; it rides on the sodium gradient the pump made. A few things like <strong>H⁺</strong> go the <strong>opposite</strong> way (countertransport). The bulk of the kidney's energy goes to these sodium pumps.</p>" }
      ],
      remember: ["Luminal faces filtrate; basolateral faces blood.", "Na⁺/K⁺-ATPase (basolateral) keeps cell Na⁺ low.", "Na⁺ gradient powers glucose/amino acid cotransport (secondary active)."],
      check: [
        Q("What powers glucose reabsorption in the tubule?", "The sodium gradient made by the Na⁺/K⁺-ATPase", ["ATP used directly by the glucose carrier", "ADH", "Glomerular pressure"], "That is secondary active transport."),
        Q("Where is the Na⁺/K⁺-ATPase pump located?", "Basolateral membrane", ["Luminal membrane", "Glomerular basement membrane", "Bowman capsule"], "It pumps sodium out toward the blood side."),
        Q("Hydrogen ion secretion in exchange for sodium is an example of:", "Secondary active countertransport", ["Simple filtration", "Primary passive diffusion only", "Osmosis"], "Sodium moving in drives H⁺ out the opposite way.")
      ],
      bank: [Q("What uses most of the kidney's energy?", "Active sodium transport", ["Making urine yellow", "Producing erythropoietin", "Filtering protein"], "Sodium pumps power most reabsorption.")] },

    { id: "creat-limits", title: "When creatinine lies", goal: "Creatinine reflects GFR only in steady state; in rapid change it lags. Once dialysis starts, creatinine can't assess kidney function (except a fall on non-dialysis days = recovery). Creatinine rises after a meal, falls with vegetarian diet, malnutrition, amputation or wasting.",
      pages: [
        { title: "Steady state only", fig: { type: "line", points: [["Day 0", 1.0], ["Day 1", 1.3], ["Day 2", 2.0], ["Day 3", 2.8]], max: 3.5, unit: "mg/dL", ylabel: "serum creatinine", note: "GFR crashed on day 0, but creatinine takes days to climb." },
          html: "<p>When a patient is <strong>not in steady state</strong>, serum creatinine <strong>does not</strong> reflect GFR: it hasn't had time to build up or wash out.</p>" + std("The curve shows a typical lag after a sudden drop in GFR.") },
        { title: "Dialysis erases the signal", fig: { type: "patient", icon: "🧑", name: "Mr. Diaz, on hemodialysis", line: "Creatinine keeps falling even on days without dialysis.", chips: [["Dialysis", "3x/week", "ok"], ["Off-day creatinine", "falling", "good"]] },
          html: "<p>Dialysis removes creatinine, so once it starts, creatinine can't measure kidney function. The <strong>exception</strong>: creatinine still falling on <strong>non-dialysis days</strong> means the kidneys are <strong>recovering</strong>.</p>" }
      ],
      remember: ["Creatinine = GFR only in steady state.", "On dialysis, creatinine is useless, except a fall on off days = recovery.", "Diet and muscle shift creatinine."],
      check: [
        Q("Why doesn't creatinine reflect GFR on the first day of a sudden AKI?", "It hasn't had time to accumulate", ["It is filtered faster", "It is destroyed by the liver", "AKI lowers muscle mass instantly"], "Creatinine lags behind a sudden change."),
        Q("A dialysis patient's creatinine keeps falling on non-dialysis days. What does it suggest?", "Kidney recovery", ["Worsening failure", "Muscle building", "Lab error only"], "Falling creatinine without dialysis means the kidneys are clearing it."),
        Q("Which lowers serum creatinine independent of GFR?", "A vegetarian diet", ["A large meat meal", "Bodybuilding", "Dehydration"], "Less dietary creatine and meat lowers creatinine.")
      ],
      bank: [Q("Once hemodialysis is started, why can't serum creatinine assess kidney function?", "Dialysis removes creatinine", ["Dialysis makes creatinine", "Creatinine binds the filter permanently", "Creatinine stops being measured"], "The machine, not the kidney, is clearing it.")] },

    { id: "dosing-cases", title: "When eGFR and CrCl change a decision", goal: "Some drugs are dosed by CrCl (Cockcroft-Gault), most by eGFR. Small or elderly patients can have a fine eGFR but low CrCl. In a transgender patient on hormones, the sex used in the formula changes CrCl and can change the dose: a clinical judgment.",
      pages: [
        { title: "Meet Jordan", fig: { type: "labs", title: "Jordan: CKD stage 3b, pneumonia", rows: [["Serum creatinine", "2.2 mg/dL", "hi", ""], ["CrCl (sex assigned at birth)", "31 mL/min", "lo", "falls in the 20-34 dosing band"], ["CrCl (gender identity)", "38 mL/min", "lo", "falls in the 35-50 dosing band"]] },
          html: "<p>Jordan is a transgender man on testosterone with CKD stage 3b. The PA plans <strong>levofloxacin (Levaquin)</strong>, which is dose-adjusted by creatinine clearance. The two calculations land in <strong>different dosing bands</strong>.</p>" },
        { title: "Why the answer isn't automatic", fig: { type: "vs", a: ["Use sex assigned at birth", "ok", ["CrCl 31", "Lower-dose band"]], b: ["Use gender identity", "blue", ["CrCl 38", "Higher-dose band"]] },
          html: "<p>The deck leaves the question open on purpose: formulas use sex because of average muscle mass, and testosterone changes muscle. Clinicians weigh the patient's body, hormones and drug risk.</p>" + std("Many pharmacists choose the value that best matches the patient's current muscle mass, or use a measured clearance when it matters.") }
      ],
      remember: ["Some drugs are dosed by CrCl, most by eGFR.", "Low body weight or old age: eGFR can look fine while CrCl is low.", "Sex in the formula can change the dosing band: use judgment."],
      check: [
        Q("Why can an 89-year-old with eGFR 78 still have a low creatinine clearance?", "Cockcroft-Gault uses her low weight and age", ["eGFR includes weight", "Her eGFR was measured wrong", "Clearance is always higher than eGFR"], "Weight and age pull CrCl down in small elderly patients."),
        Q("Which is used to dose MOST drugs for renal function?", "eGFR", ["Serum sodium", "BUN alone", "Urine color"], "The deck says eGFR is more commonly used now."),
        Q("Why does the sex entered into a CrCl formula matter?", "It changes the estimate, and that can change the dose band", ["It doesn't matter at all", "Only eGFR uses sex", "Sex only changes potassium"], "Jordan's CrCl was 31 or 38 depending on the sex used.")
      ],
      bank: [Q("Which drug from the deck's cases is contraindicated when CrCl is below 60?", "Nitrofurantoin (Macrobid)", ["Levofloxacin (Levaquin)", "Furosemide (Lasix)", "Calcitriol"], "Sally's Macrobid was refused for CrCl 48.")] }
  ] };
}());
