/* GU Tiers: GU Anatomy & Physiology (Palmer deck, 108 slides), all three tiers, story format.
   Facts follow source-material/text/gu-anatomy-physiology.md; anything not on the slides is marked "(standard teaching)".
   Chunk ids are progress keys and question order is too: never rename a chunk, only append pages and questions. */
(function () {
  "use strict";
  var T = window.GU_TIERS;
  if (!T) return;
  function Q(prompt, answer, wrong, why) { return { prompt: prompt, answer: answer, wrong: wrong, why: why }; }
  function hy(x) { return '<div class="box-hy"><span class="lbl">Key idea</span>' + x + "</div>"; }
  function mn(x) { return '<div class="box-mnemonic"><span class="lbl">Memory hook</span>' + x + "</div>"; }
  function std(x) { return '<div class="box-fix"><span class="lbl">Standard teaching</span>' + x + "</div>"; }
  var D = "anat";

  /* =============================== TIER 1 · FOUNDATIONS =============================== */
  T.units["t1|gu-anatomy-physiology"] = { chunks: [
    { id: "big-picture", title: "The GU system in one picture", goal: "Both sexes share the same urinary parts (2 kidneys, 2 ureters, 1 bladder, 1 urethra); only the genitals differ.",
      pages: [
        { title: "One drain system, two blueprints", fig: { type: "tract", sex: "m", hi: ["kidney", "ureter", "bladder", "urethra"] },
          html: "<p>Every patient, male or female, has the same <strong>urinary</strong> parts: a <strong>right and left kidney</strong>, a <strong>right and left ureter</strong>, one <strong>urinary bladder</strong> and one <strong>urethra</strong>.</p><p>Blood is cleaned in the kidneys, urine drains down the ureters, waits in the bladder, and leaves through the urethra.</p>" },
        { title: "Where the sexes differ", fig: { type: "vs", a: ["Male genitals", "blue", ["Testes (2)", "Epididymis (2)", "Vas deferens (2)", "Seminal vesicles (2)", "Prostate"]], b: ["Female genitals (external)", "mid", ["Labia majora", "Labia minora", "Vagina", "Clitoris"]], mid: "+" },
          html: "<p>In men the urethra is shared: it carries <strong>urine and semen</strong>. In women it carries urine only, and it is short.</p>" + hy("Same plumbing for urine. Different add-ons for reproduction.") }
      ],
      remember: ["Urinary parts are the same in both sexes: 2 kidneys, 2 ureters, 1 bladder, 1 urethra.", "Male genitals: testes, epididymis, vas deferens, seminal vesicles, prostate.", "The male urethra carries urine and semen; the female urethra carries urine only."],
      check: [
        Q("Which structure is present in BOTH males and females?", "Ureter", ["Prostate", "Seminal vesicle", "Epididymis"], "The urinary parts are the same in both sexes; the others are male genitals."),
        Q("How many ureters does a normal person have?", "Two", ["One", "Three", "Four"], "One ureter drains each kidney."),
        Q("What does the male urethra carry that the female urethra does not?", "Semen", ["Urine", "Blood from the kidney", "Bile"], "The male urethra is shared by the urinary and reproductive tracts.")
      ],
      bank: [Q("Which is a male genital, not a urinary organ?", "Seminal vesicle", ["Kidney", "Bladder", "Urethra"], "Seminal vesicles add fluid to semen; the others make or carry urine.")] },

    { id: "kidney-where", title: "Where the kidney sits and how urine leaves it", goal: "Kidneys are retroperitoneal at T12-L3; cortex filters, medulla pyramids drain through papilla → minor calyx → major calyx → renal pelvis → ureter.",
      pages: [
        { title: "Behind everything", fig: { type: "body", pins: [["kidneyR", "right kidney", ""], ["kidneyL", "left kidney", ""], ["flankL", "felt at the back (flank)", "blue"]] },
          html: "<p>The kidneys lie <strong>retroperitoneally</strong> on the posterior abdominal wall at <strong>T12-L3</strong>, one on each side of the spine.</p><p>Each is wrapped in <strong>perinephric fat</strong> (around the kidney and adrenal), then <strong>renal fascia</strong>, which anchors it to the back wall.</p>" + std("That is why kidney pain is felt in the flank and back, not the front.") },
        { title: "Cut it in half", fig: { type: "kidney", hi: "cortex" },
          html: "<p>Outside is the <strong>cortex</strong>: glomeruli, convoluted tubules and blood vessels. This is the filtering part.</p><p>Inside is the <strong>medulla</strong>: cone-shaped <strong>renal pyramids</strong>. Collecting ducts run down each pyramid.</p>" },
        { title: "The urine's exit route", fig: { type: "flow", steps: ["Collecting duct", "Papilla (pyramid tip)", "Minor calyx", "Major calyx", "Renal pelvis", "Ureter"], hi: 2 },
          html: "<p>Collecting ducts open at the <strong>papilla</strong>. Each <strong>minor calyx</strong> is indented by one papilla: that is where urine is excreted. Minor calyces join into 2-3 <strong>major calyces</strong>, which empty into the <strong>renal pelvis</strong>, the funnel at the top of the ureter.</p>" + mn("Small cups pour into big cups pour into a funnel.") },
        { title: "The door: the hilum", fig: { type: "kidney", hi: "hilum" },
          html: "<p>The <strong>hilum</strong> is the dent on the medial border. Vessels, nerves, lymphatics and the ureter all enter or leave here. It opens into a space called the <strong>renal sinus</strong>.</p>" }
      ],
      remember: ["Kidneys: retroperitoneal, T12-L3.", "Cortex = glomeruli + convoluted tubules; medulla = pyramids + collecting ducts.", "Collecting duct → papilla → minor calyx → major calyx → renal pelvis → ureter.", "Hilum: the door for vessels, nerves and ureter."],
      check: [
        Q("At what vertebral level do the kidneys lie?", "T12-L3", ["T6-T9", "L4-S1", "C7-T2"], "They sit high on the posterior abdominal wall, partly under the ribs."),
        Q("Where are the glomeruli found?", "The cortex", ["The medulla", "The renal pelvis", "The major calyx"], "The cortex holds the glomeruli and convoluted tubules."),
        Q("Urine leaving a papilla first enters which structure?", "Minor calyx", ["Major calyx", "Renal pelvis", "Ureter"], "Each minor calyx is cupped around one papilla.")
      ],
      bank: [Q("A patient has a kidney problem. Where would you expect pain?", "Flank and back", ["Front of the lower abdomen only", "Inner thigh", "Left shoulder"], "The kidneys are retroperitoneal on the back wall (standard teaching).")] },

    { id: "seven-jobs", title: "What the kidney does", goal: "Balance fluid and pH, clear wastes and drugs, set osmolality (ADH), control BP (RAAS), activate vitamin D, make EPO.",
      pages: [
        { title: "Meet Leo", fig: { type: "patient", icon: "👨", name: "Leo, 58", line: "Kidneys failing after years of diabetes and high blood pressure.", chips: [["K⁺", "high", "bad"], ["Bicarbonate", "low", "bad"], ["Hemoglobin", "low", "bad"], ["BP", "high", "bad"]] },
          html: "<p>Leo's labs look like a random list of problems. They aren't. Each one is a <strong>kidney job</strong> that stopped getting done.</p>" },
        { title: "The jobs", fig: { type: "tiles", items: [["⚖️", "Fluid + pH", "Na⁺, K⁺, Cl⁻, HCO₃⁻"], ["🗑️", "Wastes + drugs", "urea, uric acid, creatinine"], ["💧", "Osmolality", "through ADH"], ["🩸", "Blood pressure", "RAAS + salt and water"], ["🦴", "Bones", "activate vitamin D, Ca/PO₄"], ["🔴", "Red cells", "makes erythropoietin"]] },
          html: "<p>The kidney does far more than make urine. It <strong>filters, reabsorbs and eliminates</strong> electrolytes, clears <strong>wastes and drugs</strong>, uses <strong>ADH</strong> to set water balance, runs blood pressure through <strong>renin</strong>, activates <strong>vitamin D</strong>, and makes <strong>erythropoietin</strong>.</p>" },
        { title: "Lose the kidney, lose the jobs", fig: { type: "labs", title: "Leo's labs", rows: [["Potassium", "6.1", "hi", "not excreted"], ["Bicarbonate", "16", "lo", "acid not cleared"], ["BUN / creatinine", "high", "hi", "wastes pile up"], ["Hemoglobin", "9.2", "lo", "no erythropoietin"], ["Calcium", "low", "lo", "no active vitamin D"]] },
          html: "<p>High potassium and acidosis: fluid and pH balance failed. High BUN and creatinine: wastes stayed. Anemia: no EPO. Low calcium and weak bones: no active vitamin D.</p>" + std("These failure patterns are taught in detail in the CKD lectures.") }
      ],
      remember: ["Kidney jobs: fluid/pH, wastes + drugs, osmolality (ADH), BP (RAAS), vitamin D + Ca/PO₄, erythropoietin.", "Kidney failure → high K⁺, acidosis, high BUN/creatinine, anemia, bone disease."],
      check: [
        Q("Which hormone does the kidney MAKE to drive red cell production?", "Erythropoietin", ["ADH", "Aldosterone", "Insulin"], "The kidney produces EPO, which stimulates the bone marrow."),
        Q("Through which hormone does the kidney regulate extracellular osmolality?", "Antidiuretic hormone (ADH)", ["Erythropoietin", "Calcitonin", "Cortisol"], "ADH controls how much water the collecting tubules keep."),
        Q("A patient with failed kidneys has low hemoglobin. Which kidney job was lost?", "Making erythropoietin", ["Activating vitamin D", "Clearing uric acid", "Making renin"], "Without EPO, the marrow makes fewer red cells.")
      ],
      bank: [Q("Which system does the kidney use to raise blood pressure?", "Renin-angiotensin-aldosterone system", ["Parasympathetic nervous system", "Insulin-glucagon axis", "Thyroid axis"], "Renin from the JG cells starts the RAAS.")] },

    { id: "nephron", title: "The nephron: filter first, then fix", goal: "The nephron (renal corpuscle + tubule) makes urine by filtration, reabsorption, secretion and excretion; GFR is how much all glomeruli filter per minute.",
      pages: [
        { title: "A million tiny units", fig: { type: "nephron", hi: ["glom"] },
          html: "<p>The <strong>nephron</strong> is the functional unit of the kidney. Each kidney has <strong>over 1 million</strong>.</p><p>A nephron is a <strong>renal corpuscle</strong> (glomerulus + Bowman's capsule) plus a <strong>renal tubule</strong>.</p>" },
        { title: "Four steps from blood to urine", fig: { type: "flow", steps: ["<b>Filtration</b><br>glomerulus", "<b>Reabsorption</b><br>tubule → blood", "<b>Secretion</b><br>blood → tubule", "<b>Excretion</b><br>collecting duct → minor calyx"] },
          html: "<p>The glomerulus <strong>filters</strong> nearly protein-free plasma into Bowman's space. The tubules <strong>reabsorb</strong> what the body needs and <strong>secrete</strong> extra waste. What's left is <strong>excreted</strong>.</p>" + hy("Filter generously, then take back what you want.") },
        { title: "The tubule's segments", fig: { type: "nephron", hi: ["pct", "dlh", "tal", "dct", "cd"] },
          html: "<p>Four segments: <strong>proximal convoluted tubule</strong> → <strong>loop of Henle</strong> (down, then up) → <strong>distal convoluted tubule</strong> → <strong>collecting duct</strong>.</p><p>Reabsorption moves substances <em>from the tubule into the peritubular capillaries</em>; secretion moves them <em>the other way</em>.</p>" },
        { title: "GFR: the kidney's report card", fig: { type: "meter", label: "eGFR is estimated from serum creatinine", max: 120, value: 95, pin: "healthy", unit: "mL/min", bands: [[15, "failure", "bad"], [60, "reduced", "ok"], [120, "normal", "good"]] },
          html: "<p><strong>GFR</strong> = the fluid filtered by <strong>all the glomeruli in both kidneys per minute</strong>. <strong>eGFR</strong> estimates it from serum <strong>creatinine</strong>, a waste product. It tells how well the kidneys work.</p>" }
      ],
      remember: ["Nephron = renal corpuscle (glomerulus + Bowman's capsule) + tubule; > 1 million per kidney.", "Filtration → reabsorption → secretion → excretion.", "Tubule: PCT → loop of Henle → DCT → collecting duct.", "GFR = fluid filtered by all glomeruli per minute; eGFR comes from creatinine."],
      check: [
        Q("What is the functional unit of the kidney?", "Nephron", ["Renal pyramid", "Calyx", "Hilum"], "The nephron filters and reabsorbs."),
        Q("Reabsorption moves substances in which direction?", "From the tubule into the peritubular capillaries", ["From the capillaries into the tubule", "From Bowman's space into the glomerulus", "From the bladder into the ureter"], "Reabsorption returns useful substances to the blood; secretion is the reverse."),
        Q("eGFR is estimated from which blood test?", "Creatinine", ["Hemoglobin", "Albumin", "Glucose"], "Creatinine is a waste product cleared by filtration.")
      ],
      bank: [Q("What two parts make up the renal corpuscle?", "Glomerulus and Bowman's capsule", ["Loop of Henle and collecting duct", "Cortex and medulla", "Afferent and efferent arterioles"], "The corpuscle is the filter at the start of the nephron.")] },

    { id: "taps", title: "Two taps set the GFR", goal: "The efferent arteriole is narrower, making the glomerulus the highest-pressure capillary bed; afferent constriction lowers GFR, efferent constriction raises it.",
      pages: [
        { title: "A hose between two taps", fig: { type: "glom" },
          html: "<p>Blood enters the glomerulus through the <strong>afferent</strong> arteriole and leaves through the <strong>efferent</strong> arteriole, which leads to the peritubular capillaries.</p><p>The efferent is <strong>narrower</strong> than the afferent, so pressure builds: the glomerulus is the <strong>highest-pressure capillary bed in the body</strong> (2-3 times higher), which makes filtering easy.</p>" },
        { title: "Squeeze the way in", fig: { type: "glom", aff: "tight" },
          html: "<p>Constrict the <strong>afferent</strong>: less blood gets in, glomerular pressure falls, <strong>GFR goes down</strong>.</p>" },
        { title: "Squeeze the way out", fig: { type: "glom", eff: "tight" },
          html: "<p>Constrict the <strong>efferent</strong>: blood backs up inside the glomerulus, pressure rises, <strong>GFR goes up</strong>.</p>" + mn("In-tap tight → GFR down. Out-tap tight → GFR up.") },
        { title: "In shock", fig: { type: "monitor", bp: "78/40", hr: "128", uo: "5 mL/h" },
          html: "<p>Both arterioles have <strong>sympathetic</strong> nerves and respond to hormones like <strong>angiotensin II</strong>. In <strong>shock</strong>, strong sympathetic tone constricts the <strong>afferent</strong> arteriole: renal blood flow and GFR drop, and <strong>urine output can fall dramatically</strong>.</p>" + std("The body protects the brain and heart at the kidney's expense; this is the root of pre-renal AKI.") }
      ],
      remember: ["Efferent is narrower than afferent → highest-pressure capillary bed.", "Afferent constricts → GFR ↓. Efferent constricts → GFR ↑.", "Shock: sympathetic afferent constriction → GFR and urine output fall."],
      check: [
        Q("The afferent arteriole constricts. What happens to GFR?", "It falls", ["It rises", "It doesn't change", "It doubles"], "Less blood enters the glomerulus, so filtration pressure drops."),
        Q("The efferent arteriole constricts. What happens to GFR?", "It rises", ["It falls", "It stops completely", "It doesn't change"], "Blood backs up in the glomerulus and raises its pressure."),
        Q("Why is the glomerulus a high-pressure capillary bed?", "The efferent arteriole is narrower than the afferent", ["The afferent arteriole is narrower than the efferent", "It has no outflow vessel", "It sits next to the aorta"], "A narrow exit holds pressure inside the tuft.")
      ],
      bank: [Q("A patient in septic shock makes almost no urine. Which change explains it?", "Sympathetic constriction of the afferent arteriole", ["Dilation of the efferent arteriole only", "Too much ADH", "A blocked ureter"], "Strong sympathetic tone shuts the inflow and drops GFR.")] },

    { id: "ureter-bladder", title: "Ureter, bladder, urethra", goal: "Ureters enter the bladder obliquely as a one-way flap valve; the detrusor contracts to void, the trigone senses stretch, the internal sphincter is involuntary; the female urethra is about 4 cm.",
      pages: [
        { title: "The ureter's path", fig: { type: "slide", deck: D, n: 26 },
          html: "<p>Each <strong>ureter</strong> is a muscular, <strong>retroperitoneal</strong> tube from the renal pelvis, over the pelvic brim where the common iliac artery splits, down the side wall of the pelvis to the bladder.</p>" },
        { title: "A one-way flap valve", fig: { type: "tract", hi: ["ureter", "bladder"] },
          html: "<p>The ureter tunnels <strong>obliquely</strong> into the inferior posterolateral bladder wall. As the bladder fills, the pressure squeezes that tunnel shut, and during voiding the contracting wall closes it too. Urine can't go back up.</p>" + hy("If that valve fails, infected bladder urine can reflux to the kidney: ascending pyelonephritis.") },
        { title: "Inside the bladder", fig: { type: "tiles", items: [["💪", "Detrusor", "smooth muscle wall: contracts to void"], ["〰️", "Rugae", "folds seen when empty"], ["🔺", "Trigone", "between 2 ureter openings + urethra; senses stretch = urge"], ["🔒", "Internal sphincter", "involuntary, at the bladder neck"]] },
          html: "<p>The bladder is a hollow muscular <strong>storage</strong> organ behind the pubic bones. Most of it floats in fat; only the <strong>neck</strong> is held by ligaments (puboprostatic in men, pubovesical in women).</p>" },
        { title: "Short and straight", fig: { type: "vs", a: ["Female urethra", "bad", ["About 4 cm", "Urine only", "Opens in the vestibule, in front of the vagina"]], b: ["Male urethra", "good", ["Long, 4 segments", "Urine AND semen", "Ends at the tip of the glans"]] },
          html: "<p>Meet <strong>Mia, 24</strong>, with her third bladder infection this year. Her urethra is only about <strong>4 cm</strong> long and opens right in front of the vagina.</p>" + std("The short female urethra is why women get more UTIs.") }
      ],
      remember: ["Ureter: retroperitoneal, crosses the pelvic brim at the common iliac split.", "Oblique entry = one-way flap valve against reflux.", "Detrusor contracts to void; trigone senses stretch (urge); internal sphincter is involuntary.", "Female urethra ~4 cm (more UTIs); male urethra is long and carries urine + semen."],
      check: [
        Q("What stops urine from flowing back up the ureter?", "Its oblique path through the bladder wall acts as a flap valve", ["The trigone contracts around it", "The external sphincter", "The renal pelvis seals shut"], "Bladder pressure compresses the tunneled ureter."),
        Q("Which part of the bladder is most sensitive to stretch and gives the sense of urge?", "Trigone", ["Rugae", "Bladder neck ligaments", "Retropubic space"], "The trigone's smooth mucosa senses filling."),
        Q("Which bladder muscle contracts to empty the bladder?", "Detrusor", ["Internal urethral sphincter", "Levator ani", "Cremaster"], "The detrusor is the smooth muscle wall.")
      ],
      bank: [Q("Why do women get more urinary tract infections than men?", "Their urethra is short (about 4 cm)", ["Their bladder has no trigone", "Their ureters have no flap valve", "Their kidneys are lower"], "A short path lets bacteria reach the bladder (standard teaching).")] },

    { id: "bladder-nerves", title: "Who runs the bladder: store vs pee", goal: "Sympathetic = storage (detrusor relaxes, internal sphincter closes); parasympathetic (sacral) = emptying (detrusor contracts, sphincter relaxes).",
      pages: [
        { title: "Two opposite systems", fig: { type: "vs", a: ["Sympathetic: STORE", "blue", ["From lower thoracic + upper lumbar cord", "Detrusor relaxes", "Internal sphincter contracts", "Bladder fills quietly"]], b: ["Parasympathetic: EMPTY", "good", ["From the sacral cord", "Full bladder triggers the micturition reflex", "Detrusor contracts", "Internal sphincter relaxes → urination"]] },
          html: "<p>Urination is an autonomic reflex. The <strong>sympathetic</strong> side holds urine in; the <strong>parasympathetic</strong> side lets it out.</p>" + mn("<strong>P</strong>arasympathetic = <strong>P</strong>ee. <strong>S</strong>ympathetic = <strong>S</strong>torage. (standard mnemonic)") },
        { title: "When the pee signal is lost", fig: { type: "tract", hi: ["bladder"], block: "", ascend: true },
          html: "<p>A <strong>spinal cord injury</strong> or <strong>diabetic neuropathy</strong> can cut the sacral parasympathetic signal. The bladder becomes <strong>flaccid</strong>: it doesn't contract, urine sits, bacteria grow and can climb to the kidney.</p>" + hy("The deck lists a flaccid bladder as a cause of ascending pyelonephritis.") }
      ],
      remember: ["Sympathetic = storage: detrusor relaxes, internal sphincter contracts.", "Parasympathetic (sacral) = emptying: detrusor contracts, sphincter relaxes.", "Lost sacral input (spinal cord injury, diabetes) → flaccid bladder → infection risk."],
      check: [
        Q("Which nervous system contracts the detrusor to empty the bladder?", "Parasympathetic", ["Sympathetic", "Somatic only", "Enteric"], "Parasympathetic = pee."),
        Q("During bladder filling, what does the sympathetic system do to the internal sphincter?", "Contracts it", ["Relaxes it", "Removes it from the circuit", "Has no effect"], "Keeping the outlet shut lets the bladder store urine."),
        Q("A man with a spinal cord injury has a flaccid bladder. What infection is he at risk for?", "Ascending pyelonephritis", ["Hematogenous meningitis", "Epididymitis only", "Prostate cancer"], "Retained urine lets bacteria grow and climb.")
      ],
      bank: [Q("The parasympathetic fibers to the bladder come from which part of the spinal cord?", "Sacral segments", ["Cervical segments", "Upper thoracic segments", "Lower thoracic + upper lumbar segments"], "Sympathetic fibers come from lower thoracic/upper lumbar; parasympathetic from sacral.")] },

    { id: "disease-big3", title: "When it breaks: the three disorders", goal: "Glomerular disease breaks the filter; pyelonephritis infects the kidney (usually ascending gram-negatives); stones form from concentrated parts on a nidus.",
      pages: [
        { title: "The filter breaks", fig: { type: "barrier", leak: "both" },
          html: "<p>In <strong>glomerular disease</strong> the barrier stops being selective: blood cells and proteins that should stay in the blood leak into the urine. The two patterns are <strong>nephritic</strong> and <strong>nephrotic</strong> syndrome.</p>" },
        { title: "Meet Nora", fig: { type: "patient", icon: "👩", name: "Nora, 26", line: "Fever, chills and right flank pain after a week of burning urination.", chips: [["Temp", "39.2 °C", "bad"], ["CVA tenderness", "right", "bad"], ["Urine", "cloudy", "ok"]] },
          html: "<p>Nora's bladder infection climbed up to her kidney: <strong>pyelonephritis</strong>, an infection of the kidney <strong>parenchyma and renal pelvis</strong>. The usual bugs are <strong>gram-negatives</strong>, led by <strong>E. coli</strong>.</p>" },
        { title: "A stone needs a seed", fig: { type: "tract", stone: ["left"], narrow: true },
          html: "<p><strong>Stones</strong> are crystals built on a <strong>nidus</strong> (a seed) in urine that keeps them growing: lots of stone parts, parts that can stick together, and too few inhibitors. <strong>Calcium oxalate</strong> is the most common type.</p>" + std("Stones lodge at the ureter's three narrow spots: where it leaves the kidney, crosses the iliac vessels, and enters the bladder.") }
      ],
      remember: ["Glomerular disease: the filter leaks blood and/or protein (nephritic vs nephrotic).", "Pyelonephritis: infection of kidney parenchyma + pelvis, usually gram-negative (E. coli).", "Stones: nidus + concentrated parts + too few inhibitors; calcium oxalate most common."],
      check: [
        Q("Which organism is the classic cause of pyelonephritis?", "Escherichia coli", ["Staphylococcus aureus", "Streptococcus pneumoniae", "Candida albicans"], "Gram-negative gut flora, led by E. coli, cause most cases."),
        Q("What is the most common kidney stone type?", "Calcium oxalate", ["Uric acid", "Struvite", "Cystine"], "Calcium stones are the large majority, mostly oxalate."),
        Q("In glomerular disease, what goes wrong with the filter?", "It lets blood cells and protein leak into the urine", ["It stops all filtration of water", "It reabsorbs too much glucose", "It blocks the ureter"], "The barrier loses its selectivity.")
      ],
      bank: [Q("What does a stone need to start forming?", "A nidus", ["An infection always", "A low urine concentration", "Plenty of inhibitors"], "Crystals grow on a seed in supportive urine.")] }
  ] };

  /* =============================== TIER 2 · STANDARD DETAILS =============================== */
  T.units["t2|gu-anatomy-physiology"] = { chunks: [
    { id: "girdle", title: "The pelvic girdle and its jobs", goal: "A basin-shaped ring of two hip bones (ilium + ischium + pubis) joined at the SI joints and pubic symphysis; it bears and transfers weight, anchors muscles and protects pelvic organs.",
      pages: [
        { title: "A ring of bone", fig: { type: "slide", deck: D, n: 4 },
          html: "<p>The <strong>pelvic girdle</strong> is a basin-shaped ring that connects the spine to the legs. Each <strong>hip bone</strong> is three fused bones: <strong>ilium, ischium and pubis</strong>. The two hip bones meet the sacrum at the <strong>sacroiliac joints</strong> and each other at the <strong>pubic symphysis</strong>.</p>" },
        { title: "What the girdle does", fig: { type: "tiles", items: [["🏋️", "Bears weight", "of the upper body, sitting and standing"], ["🚶", "Transfers weight", "axial skeleton → legs"], ["🦵", "Anchors muscles", "motion, posture, abdominal wall"], ["🛡️", "Protects viscera", "with an exit via the perineum"], ["🤰", "Supports", "abdominopelvic organs + pregnant uterus"]] },
          html: "<p>Inner walls bound the <strong>pelvic cavity</strong>; outer walls give attachment for the legs and their muscles.</p>" }
      ],
      remember: ["Hip bone = ilium + ischium + pubis fused.", "Joined at the sacroiliac joints and pubic symphysis.", "Jobs: bear and transfer weight, anchor muscles, protect and support pelvic organs."],
      check: [
        Q("Which three bones fuse to form each hip bone?", "Ilium, ischium and pubis", ["Ilium, sacrum and coccyx", "Femur, pubis and sacrum", "Ischium, coccyx and femur"], "These three fuse into one hip bone on each side."),
        Q("Where do the two hip bones join each other in front?", "Pubic symphysis", ["Sacroiliac joint", "Acetabulum", "Sacral promontory"], "The SI joints are in back; the symphysis is in front."),
        Q("Which is a primary job of the pelvic girdle?", "Transfer upper-body weight to the legs", ["Produce red blood cells for the kidney", "Store urine", "Secrete testosterone"], "It moves weight from the axial skeleton to the lower limbs.")
      ],
      bank: [Q("The pelvic girdle connects the vertebral column to what?", "The lower extremities", ["The rib cage", "The skull", "The upper extremities"], "It joins the spine to the legs.")] },

    { id: "inlet-outlet", title: "Inlet, outlet, and male vs female pelvis", goal: "The pelvic brim splits the greater (false) from the lesser (true) pelvis; the inlet is the brim, the outlet is a diamond; the female pelvis is wider with a pubic arch > 80°.",
      pages: [
        { title: "Above and below the brim", fig: { type: "vs", a: ["Greater (false) pelvis", "mid", ["ABOVE the pelvic brim", "Holds abdominal organs"]], b: ["Lesser (true) pelvis", "blue", ["BELOW the pelvic brim", "Holds bladder, uterus, rectum"]] },
          html: "<p>The <strong>pelvic brim</strong> divides the pelvis in two. The part we care about for GU organs is the <strong>lesser (true) pelvis</strong>.</p>" },
        { title: "The doorway in and out", fig: { type: "vs", a: ["Inlet = the brim", "mid", ["Sacral promontory + ala", "Arcuate line of the ilium", "Pectineal line + pubic crest", "Separates pelvic from abdominal cavity"]], b: ["Outlet = a diamond", "mid", ["Pubic arch (front)", "Ischial tuberosities (sides)", "Sacrotuberous ligament (back-sides)", "Tip of the coccyx"]] },
          html: "<p>The <strong>inlet</strong> is the flat top opening. The <strong>outlet</strong> is the bottom opening, closed by the pelvic floor.</p>" },
        { title: "Built for birth", fig: { type: "slide", deck: D, n: 9 },
          html: "<p><strong>Male</strong>: thick and heavy, deep greater pelvis, narrow lesser pelvis, <strong>heart-shaped</strong> inlet, pubic arch <strong>&lt; 70°</strong>.</p><p><strong>Female</strong>: thin and light, shallow greater pelvis, wide lesser pelvis, <strong>round, wide</strong> inlet, pubic arch <strong>&gt; 80°</strong>.</p>" + mn("Male arch fits about two fingers; female arch fits the whole hand.") }
      ],
      remember: ["Greater (false) pelvis above the brim; lesser (true) pelvis below it.", "Inlet = brim (promontory, arcuate line, pectineal line, pubic crest).", "Outlet = pubic arch, ischial tuberosities, sacrotuberous ligament, coccyx tip.", "Female: round wide inlet, arch > 80°. Male: heart-shaped inlet, arch < 70°."],
      check: [
        Q("Which part of the pelvis holds the bladder, uterus and rectum?", "Lesser (true) pelvis", ["Greater (false) pelvis", "Pelvic inlet", "Iliac fossa"], "The true pelvis lies below the brim."),
        Q("Which forms part of the pelvic OUTLET?", "Ischial tuberosities", ["Sacral promontory", "Arcuate line", "Pectineal line"], "The others mark the inlet (brim)."),
        Q("A pelvis has a heart-shaped inlet and a narrow pubic arch under 70°. Whose is it most likely?", "Male", ["Female", "Either; they're identical", "A child's of either sex"], "Those are the deck's male features.")
      ],
      bank: [Q("What does the pelvic inlet separate?", "The pelvic cavity from the abdominal cavity", ["The bladder from the rectum", "The perineum from the thigh", "The kidney from the ureter"], "The inlet is the plane at the brim.")] },

    { id: "floor-peritoneum", title: "The pelvic floor and the peritoneum's pouches", goal: "Levator ani (puborectalis, pubococcygeus, iliococcygeus) and coccygeus form the floor; the peritoneum drapes over the tops of pelvic organs, making one pouch in men and two in women.",
      pages: [
        { title: "A bowl-shaped floor", fig: { type: "slide", deck: D, n: 13 },
          html: "<p>The <strong>pelvic diaphragm</strong> closes the outlet. Muscles: <strong>piriformis</strong> (posterolateral wall), <strong>obturator internus</strong> (lateral wall), <strong>levator ani</strong> (the floor: puborectalis, pubococcygeus, iliococcygeus), <strong>coccygeus</strong> (posterior floor).</p>" + mn("Levator ani parts are named for where they run: pubis → rectum, pubis → coccyx, ilium → coccyx.") },
        { title: "The peritoneum drapes, it doesn't line", fig: { type: "slide", deck: D, n: 17 },
          html: "<p>The parietal peritoneum comes down from the abdomen but <strong>never reaches the pelvic floor</strong>. It covers only the <strong>tops</strong> (and some sides) of the pelvic organs and folds from one to the next.</p>" },
        { title: "One pouch or two", fig: { type: "vs", a: ["Male", "blue", ["Rectovesical pouch", "between bladder and rectum"]], b: ["Female", "mid", ["Vesicouterine pouch", "Rectouterine pouch (of Douglas)", "uterus sits in between"]] },
          html: "<p>The uterine tubes open <strong>into</strong> the peritoneal cavity: the <strong>only</strong> opening of the cavity. The ovaries are covered by cuboidal epithelium, not directly by peritoneum.</p>" + std("The peritoneum filters and absorbs fluid; peritoneal dialysis uses that to pull waste out of the blood (slide notes).") }
      ],
      remember: ["Floor: levator ani (puborectalis, pubococcygeus, iliococcygeus) + coccygeus; walls: piriformis, obturator internus.", "Peritoneum covers only the tops of pelvic organs; never reaches the floor.", "Male: rectovesical pouch. Female: vesicouterine + rectouterine pouches.", "Uterine tubes = the only opening into the peritoneal cavity."],
      check: [
        Q("Which muscle group forms most of the pelvic floor?", "Levator ani", ["Obturator internus", "Piriformis", "Gluteus maximus"], "Levator ani is the floor; the others form walls."),
        Q("Which peritoneal pouch is found in a male?", "Rectovesical pouch", ["Rectouterine pouch", "Vesicouterine pouch", "Pouch of Douglas"], "With no uterus, there's one pouch between bladder and rectum."),
        Q("What is the only opening into the peritoneal cavity?", "The uterine (fallopian) tube openings", ["The inguinal canal", "The urethra", "The pelvic inlet"], "The tubes open directly into the cavity.")
      ],
      bank: [Q("Which is NOT one of the three parts of levator ani?", "Coccygeus", ["Puborectalis", "Pubococcygeus", "Iliococcygeus"], "Coccygeus is a separate posterior floor muscle.")] },

    { id: "male-route", title: "The sperm's route and the three glands", goal: "Testis → efferent ductules → epididymis → vas deferens → ejaculatory duct → urethra; seminal vesicles add alkaline fuel, the prostate ~20% of semen, Cowper glands pre-ejaculate.",
      pages: [
        { title: "Made, stored, sent", fig: { type: "flow", steps: ["Testis<br><small>sperm + testosterone</small>", "Efferent ductules", "Epididymis<br><small>store + mature</small>", "Vas deferens", "Ejaculatory duct", "Urethra"], hi: 2 },
          html: "<p>The <strong>testes</strong> make sperm and testosterone. Sperm pass through efferent ductules into the <strong>epididymis</strong>, the coiled tube on the back of the testis, where they are <strong>stored and mature</strong>. The tail of the epididymis continues as the <strong>vas deferens</strong>.</p>" },
        { title: "The vas deferens", fig: { type: "slide", deck: D, n: 46 },
          html: "<p>Thick muscular wall, thin lumen: it <strong>feels like a cord</strong>. It is the main part of the spermatic cord, enters the abdomen through the <strong>inguinal canal</strong>, crosses the external iliac vessels, and joins the seminal vesicle duct to form the <strong>ejaculatory duct</strong>.</p>" },
        { title: "Three glands, three jobs", fig: { type: "tiles", items: [["⛽", "Seminal vesicles", "thick alkaline fluid (energy) + a coagulant"], ["🌰", "Prostate", "walnut-sized; about 20% of semen"], ["🫧", "Bulbourethral (Cowper)", "pea-sized; pre-ejaculate lubricant"]] },
          html: "<p>The <strong>prostate</strong> surrounds the urethra below the bladder: 2/3 glandular, 1/3 fibromuscular to squeeze its fluid out. Its <strong>posterior surface is felt on rectal exam</strong>.</p>" },
        { title: "Scrotum and penis", fig: { type: "vs", a: ["Scrotum", "mid", ["Skin + dartos fascia", "Dartos muscle shrinks it in cold or coitus to protect the testes", "Septum divides it; raphe marks the fusion line"]], b: ["Penis", "mid", ["Root, body, glans", "2 corpora cavernosa", "1 corpus spongiosum (holds the urethra, expands into the glans)"]] },
          html: "<p>The external urethral meatus opens at the tip of the <strong>glans</strong>, which is the expanded end of the corpus spongiosum.</p>" }
      ],
      remember: ["Testis → efferent ductules → epididymis → vas deferens → ejaculatory duct → urethra.", "Epididymis stores and matures sperm.", "Seminal vesicles: alkaline fuel + coagulant. Prostate: ~20% of semen, felt on DRE. Cowper: pre-ejaculate.", "Penis: 2 corpora cavernosa + 1 corpus spongiosum (urethra)."],
      check: [
        Q("Where are sperm stored and matured?", "Epididymis", ["Seminal vesicle", "Prostate", "Vas deferens"], "The coiled epididymis on the back of the testis stores them."),
        Q("Which gland adds a thick alkaline fluid that gives sperm energy?", "Seminal vesicles", ["Prostate", "Bulbourethral glands", "Testes"], "Seminal vesicles provide the fuel and a coagulant."),
        Q("Which erectile body contains the urethra?", "Corpus spongiosum", ["Corpus cavernosum", "Tunica albuginea", "Dartos"], "The spongiosum holds the urethra and forms the glans.")
      ],
      bank: [Q("Which structure feels like a firm cord when you palpate the spermatic cord?", "Vas deferens", ["Pampiniform plexus", "Testicular artery", "Epididymal head"], "Its thick muscular wall and thin lumen make it cord-like.")] },

    { id: "cord-canal", title: "Spermatic cord and inguinal canal", goal: "The cord runs from the deep ring through the inguinal canal to the scrotum, wrapped in three layers taken from the abdominal wall; the canal is a 4 cm weak spot where hernias happen.",
      pages: [
        { title: "The cord's path", fig: { type: "hernia" },
          html: "<p>The <strong>spermatic cord</strong> begins at the <strong>deep (internal) inguinal ring</strong>, passes through the <strong>inguinal canal</strong>, exits the <strong>superficial (external) ring</strong>, and ends in the scrotum behind the testis. It suspends the testis.</p><p>The canal is about <strong>4 cm</strong>, oblique, just above the medial half of the inguinal ligament. In women it carries the <strong>round ligament</strong>.</p>" + hy("The inguinal canal is a weak spot in the abdominal wall: hernias happen here.") },
        { title: "What travels in the cord", fig: { type: "tiles", items: [["🧵", "Vas deferens", ""], ["🔴", "Testicular artery", "+ artery of the vas + cremasteric artery"], ["🔵", "Pampiniform plexus", "venous drainage"], ["⚡", "Nerves", "sympathetic fibers, genital branch of genitofemoral"], ["🟢", "Lymphatics", ""]] },
          html: "<p>The testis descended from the abdomen before birth and dragged its blood supply, nerves and lymphatics behind it. That bundle is the cord.</p>" },
        { title: "When the sac stays open", fig: { type: "flow", steps: ["Testis descends with a pouch of peritoneum", "Processus vaginalis", "Closes before birth", "Becomes the tunica vaginalis"], hi: 2 },
          html: "<p>The <strong>tunica vaginalis</strong> is what's left of that peritoneal pouch. It surrounds the testis.</p>" + std("If the processus vaginalis stays open, bowel can follow it (indirect hernia) or fluid can collect (hydrocele).") }
      ],
      remember: ["Cord: deep ring → inguinal canal → superficial ring → scrotum.", "Inguinal canal: ~4 cm, above the medial inguinal ligament; round ligament in women; hernia weak spot.", "Cord contents: vas, three arteries, pampiniform plexus, nerves, lymphatics.", "Processus vaginalis closes to become the tunica vaginalis."],
      check: [
        Q("Where does the spermatic cord begin?", "At the deep (internal) inguinal ring", ["At the superficial ring", "At the pubic symphysis", "At the hilum of the kidney"], "It starts at the deep ring and runs through the canal."),
        Q("What does the inguinal canal carry in women?", "The round ligament of the uterus", ["The ureter", "The ovarian artery", "The urethra"], "In males it carries the spermatic cord."),
        Q("What venous network drains the testis inside the cord?", "Pampiniform plexus", ["Great saphenous vein", "Portal vein", "Azygos vein"], "Testicular venous return runs through the pampiniform plexuses.")
      ],
      bank: [Q("The processus vaginalis normally closes to become what?", "Tunica vaginalis", ["Tunica albuginea", "Dartos fascia", "Cremasteric fascia"], "The closed peritoneal pouch surrounds the testis.")] },

    { id: "female-ext", title: "Female external genitalia, front to back", goal: "Mons, labia majora and minora frame the vestibule; front to back: clitoris, urethral orifice (with Skene ducts), vaginal orifice (Bartholin glands at its back end).",
      pages: [
        { title: "Outer folds", fig: { type: "slide", deck: D, n: 67 },
          html: "<p><strong>Mons pubis</strong>: a fat pad over the symphysis that grows at puberty and shrinks after menopause. <strong>Labia majora</strong>: hairy, fatty folds that indirectly protect the openings; the round ligament ends here. <strong>Labia minora</strong>: hairless folds that directly enclose the vestibule and form the clitoral prepuce and frenulum.</p>" },
        { title: "Front to back in the vestibule", fig: { type: "flow", vertical: true, steps: ["Clitoris (root, body, glans)", "Urethral orifice: 2-3 cm behind the clitoris, Skene ducts beside it", "Vaginal orifice: at the back, partly closed by the hymen"], hi: 1 },
          html: "<p>The <strong>vestibule</strong> is the space enclosed by the labia minora. It holds the urethral and vaginal openings and the gland ducts.</p>" },
        { title: "Who lubricates where", fig: { type: "vs", a: ["Lesser vestibular (Skene)", "mid", ["Beside the urethra, in front of the vaginal orifice", "Ducts open between urethral + vaginal orifices"]], b: ["Greater vestibular (Bartholin)", "mid", ["At the POSTERIOR end of the vaginal orifice", "Open on the side of the labia minora", "Covered by bulbospongiosus"]] },
          html: "<p>Both make lubricating fluid during sexual arousal.</p>" + mn("<strong>S</strong>kene is up front by the urethra; <strong>B</strong>artholin is at the <strong>B</strong>ack of the vaginal opening.") }
      ],
      remember: ["Labia minora enclose the vestibule.", "Front to back: clitoris → urethral orifice → vaginal orifice.", "Skene glands beside the urethra; Bartholin glands at the posterior vaginal orifice."],
      check: [
        Q("Which structure lies directly in front of the vaginal orifice?", "Urethral orifice", ["Clitoral glans", "Anus", "Bartholin gland opening"], "The urethral opening is just anterior to the vaginal opening."),
        Q("Where are the Bartholin (greater vestibular) glands?", "At the posterior end of the vaginal orifice", ["Beside the urethral orifice", "In the mons pubis", "Inside the clitoral body"], "Bartholin glands sit at the back of the vaginal opening."),
        Q("Which folds directly enclose the vestibule?", "Labia minora", ["Labia majora", "Mons pubis", "Perineal body"], "The labia minora frame the vestibule; the majora protect indirectly.")
      ],
      bank: [Q("Where do the Skene (lesser vestibular) gland ducts open?", "Between the urethral and vaginal orifices", ["On the side of the labia minora", "Into the bladder", "On the mons pubis"], "Skene glands sit beside the urethra.")] },

    { id: "barrier", title: "The three-layer filter", goal: "Fenestrated endothelium (big pores, holds cells), basement membrane (sets permeability, keeps protein out), podocyte feet with filtration slits; mesangial cells support and clean.",
      pages: [
        { title: "Layer 1: the sieve", fig: { type: "barrier", hi: "endo" },
          html: "<p>The capillary <strong>endothelium</strong> is very porous with large <strong>fenestrations</strong>. It lets a lot of fluid through and holds back <strong>blood cells</strong>. It has special water channels for fast flow.</p>" },
        { title: "Layer 2: the gatekeeper", fig: { type: "barrier", hi: "gbm" },
          html: "<p>The <strong>basement membrane</strong> is a mesh of collagen, glycoproteins and mucopolysaccharides. <strong>This layer sets the permeability</strong>: its pores keep blood cells and <strong>plasma proteins</strong> out of the filtrate.</p>" + hy("If a question asks which layer determines permeability, it's the basement membrane.") },
        { title: "Layer 3: the feet", fig: { type: "barrier", hi: "podo" },
          html: "<p>The visceral layer of Bowman's capsule is made of <strong>podocytes</strong>. Their foot processes (<strong>pedicels</strong>) wrap the capillaries; the gaps between them, the <strong>filtration slits</strong>, let filtrate into Bowman's space.</p>" },
        { title: "The support crew", fig: { type: "tiles", items: [["🧱", "Mesangial cells", "prop up capillaries where the wall is incomplete"], ["🧹", "Phagocytic", "clear debris from the filtrate"], ["🤏", "Contractile", "change blood flow through the tuft"]] },
          html: "<p>Mesangial cells are <strong>intra-glomerular</strong> (between capillaries) or <strong>extra-glomerular</strong> (between the arterioles). <strong>Mesangial hyperplasia</strong> shows up in many glomerular diseases.</p>" }
      ],
      remember: ["1 Fenestrated endothelium: holds back cells, fast water flow.", "2 Basement membrane: sets permeability, keeps proteins out.", "3 Podocytes: pedicels with filtration slits.", "Mesangial cells: support, phagocytic, contractile."],
      check: [
        Q("Which layer of the filtration barrier determines its permeability?", "Basement membrane", ["Fenestrated endothelium", "Podocyte cell bodies", "Mesangial matrix"], "The basement membrane's pores keep proteins out."),
        Q("What are the gaps between podocyte foot processes called?", "Filtration slits", ["Fenestrations", "Aquaporins", "Tight junctions"], "Filtrate passes through the slits into Bowman's space."),
        Q("Which cells clear debris and can contract to change glomerular flow?", "Mesangial cells", ["Podocytes", "Juxtaglomerular cells", "Macula densa cells"], "Mesangium is phagocytic and contractile.")
      ],
      bank: [Q("The glomerular endothelium mainly restricts the passage of what?", "Blood cells", ["Water", "Sodium", "Glucose"], "Its big fenestrations let fluid through but hold cells back.")] },

    { id: "glom-disease", title: "Why glomeruli get injured", goal: "Glomerular injury is immunologic (anti-GBM antibodies or circulating immune complexes), non-immunologic (diabetes, hypertension, toxins) or hereditary (Alport).",
      pages: [
        { title: "Three kinds of cause", fig: { type: "tiles", items: [["🛡️", "Immunologic", "antibodies to fixed GBM antigens, or circulating immune complexes that lodge there"], ["🍬", "Non-immunologic", "metabolic (diabetes), hemodynamic (HTN), toxic (drugs, chemicals)"], ["🧬", "Hereditary", "Alport syndrome"]] },
          html: "<p>Whatever the cause, the result is the same: the semipermeable membrane stops working, letting out what it should hold back.</p>" },
        { title: "Two ways it shows up", fig: { type: "vs", a: ["Nephritic", "bad", ["Inflammation", "Blood (RBCs, RBC casts) in the urine"]], b: ["Nephrotic", "blue", ["Podocyte / BM damage", "Heavy protein loss"]] },
          html: std("These two patterns are taught in detail in the Glomerular Disorders lecture.") }
      ],
      remember: ["Immunologic: anti-GBM antibodies or immune complexes.", "Non-immunologic: diabetes, hypertension, drugs/chemicals.", "Hereditary: Alport syndrome.", "Nephritic = blood (inflammation); nephrotic = protein."],
      check: [
        Q("Which is a hereditary cause of glomerular injury?", "Alport syndrome", ["Diabetes", "Hypertension", "NSAID toxicity"], "The deck's hereditary example is Alport."),
        Q("Diabetes injures glomeruli through which kind of mechanism?", "Non-immunologic (metabolic)", ["Immunologic", "Hereditary", "Infectious"], "The deck classes diabetes as a metabolic, non-immune cause."),
        Q("Circulating antigen-antibody complexes lodging in the glomerulus are what kind of injury?", "Immunologic", ["Hemodynamic", "Toxic", "Hereditary"], "Immune complexes are an immunologic cause.")
      ],
      bank: [Q("Heavy protein loss without much blood in the urine suggests which pattern?", "Nephrotic", ["Nephritic", "Pyelonephritis", "Nephrolithiasis"], "Podocyte and basement membrane damage leaks protein (standard teaching).")] },

    { id: "pyelo", title: "Pyelonephritis: two ways in", goal: "Ascending (most common) from reflux through an incompetent vesicoureteral orifice, obstruction, or a flaccid bladder; hematogenous from septicemia or endocarditis, usually in the immunocompromised.",
      pages: [
        { title: "Climbing up", fig: { type: "tract", sex: "f", ascend: true },
          html: "<p>Most pyelonephritis is <strong>ascending</strong>: bacteria climb from the lower tract. The deck's causes: an <strong>incompetent vesicoureteral orifice</strong> (the flap valve fails) with downstream obstruction, or a <strong>flaccid bladder</strong> from spinal cord injury or diabetic neurogenic bladder.</p>" },
        { title: "Arriving by blood", fig: { type: "patient", icon: "🧓", name: "Mr. Hale, 71", line: "On chemotherapy, with bacteria in his blood from an infected heart valve.", chips: [["Immune system", "suppressed", "bad"], ["Blood cultures", "positive", "bad"]] },
          html: "<p><strong>Hematogenous</strong> spread is less common. It happens through <strong>septicemia</strong> or <strong>infective endocarditis</strong>, usually in an <strong>immunocompromised</strong> patient.</p>" },
        { title: "The usual bugs", fig: { type: "tiles", items: [["🦠", "E. coli", "most common"], ["🦠", "Proteus", ""], ["🦠", "Klebsiella", ""], ["🦠", "Enterobacter", ""], ["🦠", "Pseudomonas", ""]], hi: 0 },
          html: "<p>All <strong>gram-negative</strong>. Pyelonephritis is classed as a <strong>tubulointerstitial</strong> disorder and can be acute or chronic.</p>" }
      ],
      remember: ["Ascending (most common): incompetent vesicoureteral orifice + obstruction, or flaccid bladder.", "Hematogenous: septicemia or endocarditis, usually immunocompromised.", "Gram-negatives: E. coli, Proteus, Klebsiella, Enterobacter, Pseudomonas.", "A tubulointerstitial disorder."],
      check: [
        Q("What is the most common route for pyelonephritis?", "Ascending from the lower urinary tract", ["Hematogenous from the blood", "Direct spread from the bowel", "Lymphatic from the leg"], "Most kidney infections climb from below."),
        Q("Hematogenous pyelonephritis usually occurs in which patient?", "An immunocompromised patient with septicemia", ["A healthy young woman after intercourse", "A man with BPH and no fever", "A child with a febrile cold"], "Blood-borne seeding needs bacteremia and weak defenses."),
        Q("Pyelonephritis is classified as which kind of renal disorder?", "Tubulointerstitial", ["Glomerular", "Cystic", "Malignant"], "It infects the parenchyma and pelvis, not the glomerulus.")
      ],
      bank: [Q("Which flap-valve failure most often leads to ascending kidney infection?", "Incompetent vesicoureteral orifice", ["Weak external urethral sphincter", "Open processus vaginalis", "Loose renal fascia"], "Reflux carries bladder bacteria up the ureter.")] }
  ] };

  /* =============================== TIER 3 · THE WEEDS =============================== */
  T.units["t3|gu-anatomy-physiology"] = { chunks: [
    { id: "numbers", title: "Sizes and numbers worth knowing", goal: "Kidney 10-12 cm; ~18 pyramids; > 1 million nephrons per kidney; ureter 25-30 cm; female urethra ~4 cm; inguinal canal ~4 cm; prostate 3 × 4 × 2 cm; seminal vesicle ~5 cm; renal blood flow 1000-1300 mL/min (20-25% of cardiac output).",
      pages: [
        { title: "Measure the tract", fig: { type: "bars", items: [["Ureter", 100, "25-30 cm", "blue"], ["Kidney length", 40, "10-12 cm", "good"], ["Seminal vesicle", 17, "~5 cm", "ok"], ["Female urethra", 14, "~4 cm", "bad"], ["Inguinal canal", 14, "~4 cm", "ok"]] },
          html: "<p>Kidney: about <strong>10-12 cm</strong> long, 5-6 cm wide, 2.5 cm thick. Prostate: <strong>walnut-sized</strong>, about 3 × 4 × 2 cm, the largest male gland.</p>" },
        { title: "Count the parts", fig: { type: "tiles", items: [["🔺", "~18", "renal pyramids (each + its cortex = one lobe)"], ["🔢", "> 1 million", "nephrons per kidney"], ["🥤", "2-3", "major calyces per kidney"], ["🧵", "12-14", "efferent ductules into the epididymis head"]] },
          html: "<p>Each pyramid and its cortex form one <strong>lobe</strong>; the pyramid's tip is the papilla.</p>" },
        { title: "How much blood", fig: { type: "eq", terms: [["Renal blood flow", "", "1000-1300 mL/min"], "=", ["20-25%", "", "of cardiac output", true]] },
          html: "<p>The kidneys get a huge share of the cardiac output to keep GFR adequate. Intrinsic feedback (<strong>autoregulation</strong>, local hormones) and extrinsic feedback (<strong>sympathetic nerves</strong>, circulating hormones) keep flow and GFR steady despite changes in blood pressure.</p>" }
      ],
      remember: ["Kidney 10-12 cm; ~18 pyramids; > 1 million nephrons each.", "Ureter 25-30 cm; female urethra ~4 cm; inguinal canal ~4 cm.", "Prostate 3 × 4 × 2 cm; seminal vesicle ~5 cm.", "Renal blood flow 1000-1300 mL/min, 20-25% of cardiac output."],
      check: [
        Q("About how long is an adult kidney?", "10-12 cm", ["3-4 cm", "20-25 cm", "30-35 cm"], "The deck gives 10-12 cm long."),
        Q("What share of cardiac output goes to the kidneys?", "20-25%", ["1-2%", "50-60%", "75-80%"], "About 1000-1300 mL/min reaches the kidneys."),
        Q("Which keeps GFR steady when blood pressure changes?", "Autoregulation and other feedback mechanisms", ["The trigone", "The renal fascia", "The processus vaginalis"], "Intrinsic and extrinsic feedback hold flow constant.")
      ],
      bank: [Q("About how long is the ureter?", "25-30 cm", ["4 cm", "10-12 cm", "60 cm"], "The deck gives 25-30 cm from renal pelvis to bladder.")] },

    { id: "urethra-segments", title: "The male urethra's four segments", goal: "Intramural (pre-prostatic) → prostatic (ejaculatory and prostatic ducts open) → membranous (external sphincter, Cowper glands) → spongy (base of penis to glans).",
      pages: [
        { title: "Four segments in order", fig: { type: "flow", vertical: true, steps: ["<b>Intramural (pre-prostatic)</b>: length varies with bladder filling", "<b>Prostatic</b>: ejaculatory ducts + prostatic ducts open here", "<b>Membranous (intermediate)</b>: through the external sphincter; Cowper glands beside it", "<b>Spongy</b>: base of penis to the meatus at the tip of the glans"], hi: 1 },
          html: "<p>The male urethra is a shared tube for <strong>urine and semen</strong>.</p>" },
        { title: "Where the glands empty", fig: { type: "slide", deck: D, n: 39 },
          html: "<p>Cowper (bulbourethral) glands sit <strong>beside the membranous urethra</strong>, inside the external sphincter, but their ducts open into the <strong>proximal spongy urethra</strong>.</p>" + hy("Glands sit in one segment and empty into the next: a favorite trick question.") }
      ],
      remember: ["Intramural → prostatic → membranous → spongy.", "Ejaculatory + prostatic ducts open in the prostatic urethra.", "Membranous urethra passes the external sphincter; Cowper glands sit there but drain into the spongy urethra."],
      check: [
        Q("In which segment of the male urethra do the ejaculatory ducts open?", "Prostatic", ["Membranous", "Spongy", "Intramural"], "Ejaculatory and prostatic ducts open in the prostatic urethra."),
        Q("Which urethral segment passes through the external urethral sphincter?", "Membranous", ["Prostatic", "Spongy", "Intramural"], "The membranous segment crosses the deep perineal pouch."),
        Q("Where do the bulbourethral (Cowper) gland ducts open?", "Proximal spongy urethra", ["Prostatic urethra", "Bladder neck", "Ejaculatory duct"], "The glands sit by the membranous urethra but drain into the spongy part.")
      ],
      bank: [Q("Which male urethral segment changes length with bladder filling?", "Intramural (pre-prostatic)", ["Spongy", "Membranous", "Prostatic"], "It lies in the bladder wall.")] },

    { id: "jga", title: "The JGA and the mesangium", goal: "The JGA (macula densa, renin-secreting JG cells, extraglomerular mesangial cells) regulates renal blood flow and GFR; low NaCl at the macula densa triggers renin.",
      pages: [
        { title: "Three cells next to the glomerulus", fig: { type: "tiles", items: [["🧂", "Macula densa", "senses NaCl in the distal tubule"], ["💊", "Juxtaglomerular cells", "secrete renin"], ["🧱", "Extraglomerular mesangial cells", "between the arterioles"]] },
          html: "<p>The <strong>juxtaglomerular apparatus</strong> regulates renal blood flow and GFR.</p>" },
        { title: "Low salt → renin", fig: { type: "flow", steps: ["NaCl ↓ at the macula densa", "Signal to the JG cells", "Renin released", "Blood pressure ↑"], hi: 2 },
          html: "<p>When distal tubule NaCl falls, the macula densa tells the JG cells to make <strong>renin</strong>, which raises blood pressure (slide notes).</p>" }
      ],
      remember: ["JGA = macula densa + JG cells (renin) + extraglomerular mesangial cells.", "Low NaCl at the macula densa → renin → BP ↑."],
      check: [
        Q("Which JGA cells secrete renin?", "Juxtaglomerular cells", ["Macula densa cells", "Podocytes", "Intraglomerular mesangial cells"], "JG cells in the arteriole wall make renin."),
        Q("What does the macula densa sense?", "Sodium chloride in the distal tubule", ["Oxygen in the blood", "Glucose in the filtrate", "Stretch of the bladder"], "Falling NaCl signals renin release."),
        Q("What is the main job of the JGA?", "Regulating renal blood flow and GFR", ["Concentrating urine", "Making erythropoietin", "Activating vitamin D"], "The deck says it regulates flow and filtration.")
      ],
      bank: [Q("NaCl delivery to the macula densa falls. What happens next?", "Renin is released", ["ADH is suppressed", "The efferent arteriole dilates", "Podocytes contract"], "Renin starts the RAAS to raise blood pressure.")] },

    { id: "tubule-cells", title: "Tubule cells and concentrating urine", goal: "PCT cells have microvilli and many mitochondria (active transport); the loop has few mitochondria; urine concentration depends on medullary osmolarity, ADH, and ADH acting on collecting tubule cells.",
      pages: [
        { title: "The cell matches the job", fig: { type: "vs", a: ["Proximal tubule", "good", ["Fine villi: more surface area", "Rich in mitochondria", "Energy for active reabsorption"]], b: ["Loop of Henle", "mid", ["Few mitochondria", "Little metabolic activity", "Little reabsorptive work"]] },
          html: "<p>The whole tubule is one layer of epithelium on a basement membrane, but the cell shape changes with the segment's job.</p>" },
        { title: "Three things set urine concentration", fig: { type: "flow", steps: ["1 Osmolarity of the medullary interstitium", "2 ADH", "3 ADH acting on collecting tubule cells"], hi: 1 },
          html: "<p>A salty medulla pulls water out of the collecting duct, but only if ADH has made the duct permeable.</p>" + std("ADH inserts water channels so water leaves into the salty medulla and urine concentrates.") }
      ],
      remember: ["PCT: microvilli + many mitochondria = big reabsorber.", "Loop of Henle: few mitochondria.", "Urine concentration = medullary osmolarity + ADH + ADH's action on the collecting tubule."],
      check: [
        Q("Why do proximal tubule cells have so many mitochondria?", "To power active transport for reabsorption", ["To make erythropoietin", "To store glycogen for the brain", "To produce urea"], "Active reabsorption needs lots of energy."),
        Q("Which is NOT one of the deck's three factors in urine concentration?", "Erythropoietin level", ["Medullary interstitial osmolarity", "ADH", "ADH's action on collecting tubule cells"], "EPO controls red cells, not urine concentration."),
        Q("Which tubule segment has few mitochondria and little reabsorptive work?", "Loop of Henle", ["Proximal convoluted tubule", "Glomerulus", "Renal pelvis"], "The deck describes the loop epithelium that way.")
      ],
      bank: [Q("What feature increases the surface area of proximal tubule cells?", "Fine villi (microvilli)", ["Cilia", "Fenestrations", "Pedicels"], "Villi give more membrane for reabsorption.")] },

    { id: "cord-layers", title: "Cord coverings come from the abdominal wall", goal: "Internal spermatic fascia ← transversalis fascia; cremasteric fascia ← internal oblique; external spermatic fascia ← external oblique aponeurosis.",
      pages: [
        { title: "Three layers, three sources", fig: { type: "grid", cols: ["Cord covering", "Comes from"], rows: [["Internal spermatic fascia", "Transversalis fascia"], ["Cremasteric fascia (+ muscle)", "Internal abdominal oblique"], ["External spermatic fascia", "External oblique aponeurosis"]], hiCol: 1 },
          html: "<p>As the testis descended through the abdominal wall, it took a sleeve from each layer it passed.</p>" + mn("Deepest wall layer → innermost covering. The cremaster comes from the internal oblique (the middle muscle).") },
        { title: "The scrotum's thermostat", fig: { type: "tiles", items: [["🥶", "Cold", "dartos contracts, scrotum shrinks"], ["🛡️", "Coitus", "dartos contracts to protect the testes"]] },
          html: "<p>The <strong>dartos</strong> layer of the scrotum is fat-free fascia with smooth muscle. A septum from the dartos divides the scrotum; the <strong>raphe</strong> marks the fusion line outside.</p>" }
      ],
      remember: ["Internal spermatic fascia ← transversalis fascia.", "Cremasteric fascia ← internal oblique.", "External spermatic fascia ← external oblique aponeurosis.", "Dartos muscle contracts in cold or coitus."],
      check: [
        Q("The cremasteric fascia is derived from which layer?", "Internal abdominal oblique", ["External oblique aponeurosis", "Transversalis fascia", "Rectus abdominis"], "The cremaster comes from the internal oblique."),
        Q("The internal spermatic fascia comes from which layer?", "Transversalis fascia", ["Internal oblique", "External oblique aponeurosis", "Peritoneum"], "The deepest wall layer gives the innermost covering."),
        Q("What makes the scrotum shrink in the cold?", "Dartos muscle contraction", ["Cremasteric fascia relaxation", "Pampiniform plexus dilation", "Tunica vaginalis rupture"], "Dartos smooth muscle tightens the scrotal skin.")
      ],
      bank: [Q("Which cord covering comes from the external oblique aponeurosis?", "External spermatic fascia", ["Internal spermatic fascia", "Cremasteric fascia", "Tunica vaginalis"], "The outermost layer comes from the outermost muscle.")] },

    { id: "prostate-zones", title: "The prostate up close", goal: "Base at the bladder neck, apex at the perineal fascia; posterior surface felt on DRE; four zones (anterior, peripheral, central, transition), the peripheral zone forming the posterior surface.",
      pages: [
        { title: "Base, apex, back", fig: { type: "slide", deck: D, n: 59 },
          html: "<p>The prostate's <strong>base</strong> sits against the bladder neck; its <strong>apex</strong> is anchored at the base of the penis. The anterior surface is muscular; the <strong>posterior surface is palpable from the rectum</strong>.</p>" },
        { title: "Four zones", fig: { type: "tiles", items: [["🅰️", "Anterior zone", "fibromuscular, non-glandular"], ["🔙", "Peripheral zone", "all glandular; the posterior surface you feel on DRE"], ["🎯", "Central zone", "around the ejaculatory ducts (standard teaching)"], ["🔄", "Transition zone", "around the urethra (standard teaching)"]], hi: 1 },
          html: "<p>The slide notes name four zones. The <strong>peripheral zone</strong> makes up the posterior surface.</p>" + std("Most prostate cancers arise in the peripheral zone (felt on DRE); BPH arises in the transition zone around the urethra.") }
      ],
      remember: ["Base at the bladder neck; apex at the penile base; posterior surface felt on DRE.", "Zones: anterior (fibromuscular), peripheral (posterior, glandular), central, transition."],
      check: [
        Q("Which surface of the prostate do you feel on a digital rectal exam?", "Posterior", ["Anterior", "Superior (base)", "Lateral only"], "The posterior surface lies against the rectal wall."),
        Q("Which prostate zone is entirely fibromuscular and non-glandular?", "Anterior zone", ["Peripheral zone", "Central zone", "Transition zone"], "The slide notes describe the anterior zone that way."),
        Q("Which prostate zone makes up the posterior surface?", "Peripheral zone", ["Anterior zone", "Transition zone", "Central zone"], "The peripheral zone wraps the back and sides.")
      ],
      bank: [Q("Where does BPH usually arise?", "Transition zone", ["Peripheral zone", "Anterior zone", "Seminal vesicle"], "The transition zone surrounds the urethra (standard teaching).")] },

    { id: "female-detail", title: "Female genital details", goal: "Clitoris = root (crura under ischiocavernosus), body (corpora cavernosa, suspensory ligament), glans; bulbs of the vestibule are paired erectile tissue under bulbospongiosus, homologous to the penile bulb.",
      pages: [
        { title: "The clitoris in three parts", fig: { type: "flow", steps: ["<b>Root</b><br>crura on the inferior pubic ramus, under ischiocavernosus", "<b>Body</b><br>corpora cavernosa, hung by a suspensory ligament", "<b>Glans</b><br>under the prepuce; rich in nerve endings"] },
          html: "<p>The labia minora form the clitoral <strong>prepuce</strong> in front and the <strong>frenulum</strong> behind.</p>" },
        { title: "Same embryo parts, different shape", fig: { type: "vs", a: ["Female", "mid", ["Clitoral body (corpora cavernosa)", "Bulbs of the vestibule"]], b: ["Male", "blue", ["Corpora cavernosa of the penis", "Bulb of the penis"]], mid: "↔" },
          html: "<p>The <strong>bulbs of the vestibule</strong> are paired erectile masses beside the vaginal orifice. They <strong>don't meet at the midline</strong> and are covered by <strong>bulbospongiosus</strong>.</p>" },
        { title: "Odds and ends", fig: { type: "tiles", items: [["🎗️", "Round ligament", "ends in the labia majora after the inguinal canal; stretches in pregnancy"], ["🟣", "Hymen", "partly closes the vaginal orifice"], ["🌱", "Mons pubis hair", "a secondary sex sign"]] },
          html: "<p>The labia majora join at anterior and posterior commissures; the posterior one usually disappears after childbirth.</p>" }
      ],
      remember: ["Clitoris: root (crura, ischiocavernosus) → body (corpora cavernosa, suspensory ligament) → glans.", "Bulbs of the vestibule ↔ bulb of the penis; covered by bulbospongiosus; don't meet in the midline.", "Round ligament ends in the labia majora."],
      check: [
        Q("The bulbs of the vestibule are homologous to which male structure?", "Bulb of the penis", ["Glans penis", "Prostate", "Scrotum"], "Both are erectile tissue under bulbospongiosus."),
        Q("Which muscle covers the clitoral crura?", "Ischiocavernosus", ["Bulbospongiosus", "Levator ani", "Obturator internus"], "Ischiocavernosus covers the crura at the root."),
        Q("Where does the round ligament of the uterus end?", "In the labia majora", ["In the clitoral body", "In the bladder neck", "At the ovary"], "It exits the inguinal canal and inserts in the labia majora.")
      ],
      bank: [Q("Which muscle covers the bulbs of the vestibule and the Bartholin glands?", "Bulbospongiosus", ["Ischiocavernosus", "Coccygeus", "Piriformis"], "Bulbospongiosus covers both.")] },

    { id: "stone-detail", title: "Stone formation in detail", goal: "Stones are the third most common urinary tract disorder (after UTI and prostate); five contributing factors; type order calcium oxalate > calcium phosphate > uric acid > struvite > cystine.",
      pages: [
        { title: "Five factors", fig: { type: "tiles", items: [["📈", "High stone parts", "in blood and urine"], ["🧭", "Anatomic changes", "in the urinary tract"], ["⚗️", "Metabolic + endocrine", ""], ["🍽️", "Diet + gut absorption", ""], ["🦠", "UTIs", ""]] },
          html: "<p>The cause of stones is complex. Stones are <strong>polycrystalline</strong> structures from urine components.</p>" },
        { title: "Most to least common", fig: { type: "bars", items: [["Calcium oxalate", 70, "70%", "bad"], ["Calcium phosphate", 10, "10%", "ok"], ["Uric acid", 9, "9%", "ok"], ["Struvite", 6, "6%", "blue"], ["Cystine", 5, "5%", "blue"]], note: "Calcium stones together are about 80%." },
          html: "<p>Know the order, not the exact numbers. Stones are the <strong>third</strong> most common urinary tract disorder: only UTIs and prostate disease are more common.</p>" }
      ],
      remember: ["Factors: high stone parts, anatomic change, metabolic/endocrine, diet/absorption, UTIs.", "Order: calcium oxalate > calcium phosphate > uric acid > struvite > cystine.", "Third most common urinary disorder after UTI and prostate disease."],
      check: [
        Q("Which stone type is the second most common?", "Calcium phosphate", ["Uric acid", "Struvite", "Cystine"], "Calcium phosphate follows calcium oxalate."),
        Q("Which stone type is the least common in the deck's list?", "Cystine", ["Struvite", "Uric acid", "Calcium phosphate"], "Cystine stones are the rarest of the five."),
        Q("Which urinary tract disorders are more common than kidney stones?", "UTI and prostate disease", ["Bladder and kidney cancer", "Glomerulonephritis and AKI", "Hydrocele and varicocele"], "The deck ranks stones third after those two.")
      ],
      bank: [Q("Which is NOT one of the deck's stone-forming factors?", "High fluid intake", ["UTIs", "Anatomic changes in the urinary tract", "Dietary and intestinal absorption factors"], "High fluid intake dilutes urine; the others promote stones (standard teaching).")] }
  ] };
}());
