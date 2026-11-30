/* Acute Kidney Injury (Gulczinski, AKI & CKD Parts I-II; class Tue 12/1). Learn/Test/Apply by objective, from the decks
   (source-material/text/aki-part-1.md, aki-part-2.md). Anything not on the slides is marked "(standard teaching)".
   q(prompt, answer, [3 wrong], why, card) builds a question with the answer first; app.js shuffles choices.
   Objective ids are progress keys: never rename. Only append questions. */
(function () {
  "use strict";
  function q(prompt, answer, wrong, why, card) {
    var o = { prompt: prompt, choices: [answer].concat(wrong), correct: 0, explanation: why };
    if (card != null) o.card = card;
    return o;
  }
  window.GU_OBJECTIVES = window.GU_OBJECTIVES || {};
  window.GU_OBJECTIVES["aki"] = [
    /* ------------------------------------------------------------ 1 */
    {
      id: "01-glomerulus-and-arterioles",
      title: "1. The glomerulus and the two arterioles",
      description: "Describe the normal physiology of the glomerulus and its unique features that allow for ultrafiltration to take place. Know the effect on glomerular pressure and GFR if either the afferent or efferent arteriole is constricted.",
      cards: [
        { title: "Three steps of urine formation", html:
          "<table><tr><th>Filtration</th><td>Glomerulus makes an ultrafiltrate; <b>passive</b> (pressure)</td></tr>" +
          "<tr><th>Reabsorption</th><td>Tubule takes back water, nutrients, electrolytes; <b>active</b></td></tr>" +
          "<tr><th>Secretion</th><td>Tubule adds waste (H+, K+, urate, drugs); <b>active</b></td></tr></table>" +
          "<p>Of <b>125 mL/min</b> filtered, about <b>1 mL/min</b> becomes urine (about <b>60 mL/hr</b>); 124 mL is reabsorbed.</p>" },
        { title: "Why the glomerulus is unique", highYield: true, html:
          "<ul><li>A <b>high-pressure</b> capillary bed along its <b>entire length</b></li><li>It sits between <b>two arterioles</b> (afferent in, efferent out), both high resistance</li><li>The <b>afferent is wider than the efferent</b>, so pressure stays high</li><li>Filtrate = plasma <b>without protein</b> (too big for the basement membrane)</li><li>Then the efferent becomes the <b>low-pressure peritubular capillaries</b>, built for reabsorption</li></ul>" },
        { title: "Squeeze the inflow or the outflow", highYield: true, html:
          "<table><tr><th></th><th>Glomerular pressure</th><th>GFR</th></tr>" +
          "<tr><th>Constrict <b>efferent</b></th><td>↑</td><td>↑</td></tr>" +
          "<tr><th>Constrict <b>afferent</b></th><td>↓</td><td>↓</td></tr></table>" +
          "<div class=\"callout\">Garden hose: pinch the <b>end</b> (efferent) and pressure inside rises; pinch the <b>tap</b> (afferent) and less gets in. Angiotensin II pinches the efferent, so an <b>ACEi/ARB lowers GFR</b>; prostaglandins open the afferent, so an <b>NSAID lowers GFR</b> (standard teaching).</div>" }
      ],
      test: [
        q("Which step of urine formation is passive?", "Glomerular filtration", ["Tubular reabsorption", "Tubular secretion", "Sodium pumping"], "Filtration is driven by pressure alone.", 0),
        q("About how much filtrate is formed each minute?", "125 mL", ["1 mL", "60 mL", "500 mL"], "Normal GFR is about 125 mL/min.", 0),
        q("What keeps glomerular pressure high along its whole length?", "Arterioles on both sides, with a narrower efferent", ["A venule draining it", "Slow blood flow", "Protein in the filtrate"], "Two high-resistance arterioles with a smaller outflow keep pressure up.", 1),
        q("Constricting the efferent arteriole does what to GFR?", "Raises it", ["Lowers it", "No change", "Stops it"], "Squeezing the outflow raises glomerular pressure.", 2),
        q("Constricting the afferent arteriole does what to glomerular pressure?", "Lowers it", ["Raises it", "No change", "Doubles it"], "Less blood gets into the glomerulus.", 2),
        q("Why is there almost no protein in glomerular filtrate?", "Proteins are too large to cross the basement membrane", ["Proteins are secreted back", "Proteins are digested", "Proteins are reabsorbed in the bladder"], "Size keeps protein in the blood.", 1),
        q("The peritubular capillaries are low pressure because they are built for:", "Reabsorption", ["Filtration", "Secretion of protein", "Renin release"], "Low pressure lets fluid move back into the blood.", 1)
      ],
      apply: [
        q("A patient starts lisinopril and creatinine rises 20%. What is the mechanism?", "Loss of angiotensin II efferent constriction lowers glomerular pressure", ["Afferent constriction from the drug", "Direct tubular toxicity", "Ureteral obstruction"], "ACE inhibitors relax the efferent arteriole and drop GFR (standard teaching).", 2),
        q("A patient in shock gets high-dose norepinephrine that constricts the afferent arteriole. What happens to filtration?", "It falls", ["It rises", "It stays the same", "It becomes protein-rich"], "Afferent constriction lowers glomerular pressure and GFR (standard teaching).", 2),
        q("A patient makes 60 mL of urine per hour. About what share of filtrate is being excreted?", "About 1 of every 125 mL", ["About half", "All of it", "About 10%"], "Nearly all filtrate is reabsorbed.", 0)
      ]
    },
    /* ------------------------------------------------------------ 2 */
    {
      id: "02-clearance-tm-threshold",
      title: "2. Renal clearance, transport maximum and renal threshold",
      description: "Define the following terms: transport maximum, renal threshold, and renal clearance.",
      cards: [
        { title: "Three definitions", highYield: true, html:
          "<table><tr><th>Renal clearance</th><td>Volume of plasma <b>completely cleared</b> of a substance <b>per minute</b>. Depends on filtration plus tubular reabsorption/secretion; every substance has its own (creatinine clearance is used for drug dosing).</td></tr>" +
          "<tr><th>Transport maximum</th><td>The <b>most</b> of a substance the tubule can <b>reabsorb per unit time</b>; set by the number of <b>carrier proteins</b>.</td></tr>" +
          "<tr><th>Renal threshold</th><td>The <b>plasma concentration</b> at which a substance <b>appears in the urine</b> (filtered load exceeds Tm).</td></tr></table>" },
        { title: "Glucose: the classic example", html:
          "<ul><li>Glucose Tm is about <b>320 mg/min</b></li><li>Glucose spills into the urine at a serum level of about <b>160 mg/dL or higher</b> (renal threshold)</li><li>That is why uncontrolled diabetics have glycosuria</li></ul>" +
          "<div class=\"callout\">Picture a dam: Tm is how much the dam can hold; the threshold is the water level where it starts spilling over.</div>" }
      ],
      test: [
        q("Renal clearance is:", "The volume of plasma completely cleared of a substance per minute", ["The maximum a carrier can reabsorb", "The plasma level where a substance appears in urine", "The urine volume per day"], "Clearance is a plasma volume per minute.", 0),
        q("Transport maximum is:", "The maximum amount of a substance the tubule can reabsorb per unit time", ["The plasma level where spillover begins", "The volume of plasma cleared per minute", "The highest GFR possible"], "Tm is the ceiling on reabsorption.", 0),
        q("Renal threshold is:", "The plasma concentration at which a substance appears in urine", ["The maximum reabsorption rate", "The volume cleared per minute", "The lowest urine output"], "Threshold is where spillover starts.", 0),
        q("What determines the transport maximum?", "The number of carrier proteins", ["The renal blood flow", "The amount of ADH", "Urine pH"], "More carriers mean a higher Tm.", 0),
        q("At about what serum glucose does glucose appear in the urine?", "160 mg/dL", ["70 mg/dL", "100 mg/dL", "500 mg/dL"], "The glucose renal threshold is about 160 mg/dL.", 1)
      ],
      apply: [
        q("A patient with a glucose of 310 has 3+ glucose on UA. Which concept explains it?", "The filtered glucose exceeded the transport maximum", ["Glucose is normally secreted", "The glomerulus is leaking protein", "ADH is low"], "Above the threshold, carriers are saturated and glucose spills.", 1),
        q("A pharmacist adjusts a drug dose using a number that is a volume per minute. Which measure is it?", "Creatinine clearance", ["Transport maximum", "Renal threshold", "Urine osmolality"], "Clearance is expressed as mL of plasma per minute.", 0)
      ]
    },
    /* ------------------------------------------------------------ 3 */
    {
      id: "03-nephron-segments-and-diuretics",
      title: "3. Where it happens in the nephron, and where diuretics act",
      description: "Recall the location within the nephron when all the information in a colored box from the nephron diagram is given. Also recall the site of action of loop diuretics, thiazide diuretics, and aldosterone antagonists.",
      cards: [
        { title: "The five colored boxes (memorize whole)", highYield: true, html:
          "<table><tr><th>Proximal tubule</th><td><i>Reabsorbs</i> Na+, Cl−, HCO3−, K+, H2O, <b>glucose, amino acids</b>. <i>Secretes</i> H+, <b>organic acids and bases</b>.</td></tr>" +
          "<tr><th>Thin descending loop</th><td><i>Reabsorbs</i> <b>H2O only</b></td></tr>" +
          "<tr><th>Thick ascending loop</th><td><i>Reabsorbs</i> Na+, Cl−, <b>K+</b>, Ca++, <b>HCO3−</b>, Mg++. <i>Secretes</i> H+.</td></tr>" +
          "<tr><th>Early distal tubule</th><td><i>Reabsorbs</i> Na+, Cl−, Ca++, Mg++ (that's all)</td></tr>" +
          "<tr><th>Late distal tubule and collecting duct</th><td><b>Principal cells</b>: reabsorb NaCl, secrete K+, ADH-mediated H2O. <b>Intercalated cells</b>: reabsorb HCO3−, K+, secrete H+.</td></tr></table>" +
          "<div class=\"callout\">Giveaways: glucose/amino acids = <b>proximal</b>; water only = <b>thin descending</b>; K+ and HCO3− with Ca/Mg = <b>thick ascending</b>; just Na, Cl, Ca, Mg = <b>early distal</b>; principal/intercalated cells = <b>late distal/collecting duct</b>. The exam only asks with the whole box.</div>" },
        { title: "Diuretic sites", highYield: true, html:
          "<table><tr><th>Loop diuretics</th><td><b>Thick ascending limb</b>, block <b>Na/K/2Cl</b>. Furosemide (<b>Lasix</b>), torsemide (<b>Demadex</b>), bumetanide (<b>Bumex</b>)</td></tr>" +
          "<tr><th>Thiazides</th><td><b>Distal convoluted tubule</b>, block NaCl reabsorption. Hydrochlorothiazide, chlorthalidone (standard teaching)</td></tr>" +
          "<tr><th>Aldosterone antagonists</th><td><b>Late distal tubule and cortical collecting duct</b>, where aldosterone reabsorbs Na and secretes K. Spironolactone (<b>Aldactone</b>), eplerenone (<b>Inspra</b>) (standard teaching)</td></tr></table>" },
        { title: "Segment facts to know", html:
          "<ul><li>Proximal tubule: about <b>65%</b> of all reabsorption/secretion; takes <b>Na and water equally</b>; secretes protein-bound drugs (penicillin, aspirin, morphine) and urate/oxalate</li><li>Loop: takes <b>more salt than water</b>; filtrate most concentrated at the <b>elbow</b>; ascending limb is impermeable to water, so it is the <b>diluting segment</b></li><li>DCT: about <b>5%</b> of NaCl; <b>active Ca reabsorption under PTH</b></li><li>Late DCT/collecting duct: <b>aldosterone</b> site and the <b>main site of K+ regulation</b></li></ul>" },
        { title: "ADH and aldosterone", html:
          "<ul><li>Serum osmolality ≈ how salty the blood is (sodium). Osmoreceptors → <b>ADH (vasopressin)</b> from the <b>posterior pituitary</b></li><li>ADH also rises with <b>low effective circulating volume</b>, no matter the osmolality</li><li>ADH inserts <b>aquaporin 2</b> in the collecting duct: urine osm ↑, serum osm ↓. V1 = vessels, V2 = kidney</li><li><b>Aldosterone</b> present: nearly all distal Na reabsorbed, K secreted. Absent: virtually no distal Na reabsorbed</li></ul>" }
      ],
      test: [
        q("A stem lists reabsorption of Na+, Cl−, HCO3−, K+, H2O, glucose and amino acids, and secretion of H+ and organic acids and bases. Where is this?", "Proximal tubule", ["Thick ascending loop", "Early distal tubule", "Collecting duct"], "Glucose and amino acids are only reabsorbed proximally.", 0),
        q("A stem lists only reabsorption of H2O. Where is this?", "Thin descending loop of Henle", ["Thin ascending loop", "Proximal tubule", "Early distal tubule"], "The thin descending box is water only.", 0),
        q("A stem lists reabsorption of Na+, Cl−, K+, Ca++, HCO3− and Mg++ with H+ secretion. Where is this?", "Thick ascending loop of Henle", ["Early distal tubule", "Proximal tubule", "Late distal tubule"], "K+ and HCO3− with Ca and Mg is the thick ascending box.", 0),
        q("A stem lists only reabsorption of Na+, Cl−, Ca++ and Mg++. Where is this?", "Early distal tubule", ["Thick ascending loop", "Proximal tubule", "Collecting duct"], "The early distal box is just those four.", 0),
        q("A stem describes principal cells and intercalated cells. Where is this?", "Late distal tubule and collecting duct", ["Early distal tubule", "Proximal tubule", "Thin ascending loop"], "Those cell types define the late distal and collecting duct.", 0),
        q("Where do loop diuretics act?", "Thick ascending loop of Henle", ["Proximal tubule", "Distal convoluted tubule", "Collecting duct"], "They block Na/K/2Cl in the thick ascending limb.", 1),
        q("Where do thiazide diuretics act?", "Distal convoluted tubule", ["Thick ascending loop", "Collecting duct", "Proximal tubule"], "Thiazides block NaCl reabsorption in the DCT.", 1),
        q("Where do aldosterone antagonists act?", "Late distal tubule and cortical collecting duct", ["Thick ascending loop", "Early distal tubule", "Proximal tubule"], "That is where aldosterone works.", 1),
        q("Furosemide's brand name is:", "Lasix", ["Bumex", "Demadex", "Aldactone"], "Furosemide is Lasix.", 1),
        q("About what share of reabsorption and secretion happens in the proximal tubule?", "65%", ["5%", "25%", "90%"], "The proximal tubule does about two-thirds.", 2),
        q("Which part of the nephron is called the diluting segment?", "Loop of Henle (ascending limb)", ["Proximal tubule", "Bowman's capsule", "Collecting duct with ADH"], "Salt leaves without water, diluting the filtrate.", 2),
        q("Which hormone regulates active calcium reabsorption in the early distal tubule?", "PTH", ["ADH", "Aldosterone", "Renin"], "PTH controls distal calcium uptake.", 2),
        q("ADH inserts which channel in the collecting duct?", "Aquaporin 2", ["Na/K/2Cl", "ENaC", "SGLT2"], "Aquaporin 2 lets free water back in.", 3)
      ],
      apply: [
        q("A heart failure patient on a diuretic develops hypokalemia and hypocalcemia from that drug's site of action. Which drug fits?", "Furosemide", ["Spironolactone", "Hydrochlorothiazide", "Eplerenone"], "Loop diuretics block the segment that reabsorbs K and Ca (standard teaching).", 1),
        q("A patient on a diuretic becomes hyperkalemic. Which drug and site fit?", "Spironolactone at the late distal tubule and collecting duct", ["Furosemide at the thick ascending limb", "Hydrochlorothiazide at the DCT", "Bumetanide at the loop"], "Blocking aldosterone keeps K+ in.", 1),
        q("A stem describes a segment where filtrate is concentrated as water leaves into the medulla, with no solute reabsorption. Where is it?", "Thin descending loop of Henle", ["Thick ascending loop", "Proximal tubule", "Early distal tubule"], "Only water leaves the descending limb.", 0),
        q("A patient with heart failure has a low serum sodium despite low osmolality. Why is ADH still released?", "Low effective circulating volume triggers ADH regardless of osmolality", ["High osmolality triggers it", "ADH is never released in HF", "Aldosterone releases ADH"], "Low ECV overrides the osmolality signal.", 3)
      ]
    },
    /* ------------------------------------------------------------ 4 */
    {
      id: "04-renal-blood-flow",
      title: "4. Renal blood flow: sympathetics, prostaglandins and the JG apparatus",
      description: "Describe the effect of sympathetic stimulation, prostaglandins, and the juxtaglomerular apparatus on renal blood flow.",
      cards: [
        { title: "How much and why", html:
          "<ul><li>Kidneys get <b>1000-1300 mL/min</b> = <b>20-25% of cardiac output</b></li><li>Mostly to keep GFR up for waste removal: about <b>15% to be cleaned, 5% to perfuse</b> the kidney</li><li><b>Autoregulation</b> holds flow flat from a MAP of about <b>60 to 160</b>; below that (shock), flow and GFR fall fast</li></ul>" },
        { title: "Three regulators", highYield: true, html:
          "<table><tr><th>Sympathetic stimulation</th><td>Constricts the <b>afferent</b> arteriole and releases renin: renal blood flow ↓ (standard teaching)</td></tr>" +
          "<tr><th>Prostaglandins</th><td>Little role normally, but <b>protect the kidney against sympathetic and angiotensin II vasoconstriction</b> (afferent dilation). <b>NSAIDs</b> block them: RBF and GFR ↓, AKI</td></tr>" +
          "<tr><th>Juxtaglomerular complex</th><td>Monitors <b>afferent stretch, distal tubule stretch, urine sodium</b>. Low GFR or low urine Na → <b>renin</b> → RAAS</td></tr></table>" },
        { title: "The RAAS chain", html:
          "<p>Renin (kidney) turns angiotensinogen (liver) into angiotensin I → <b>ACE</b> (lung) → <b>angiotensin II</b> → vasoconstriction + <b>aldosterone</b> (adrenal) → Na and water retained → BP durably up.</p>" +
          "<div class=\"callout\">The deck places inactive renin in the macula densa; in standard teaching the macula densa <b>senses</b> NaCl and the granular JG cells of the afferent arteriole <b>release</b> renin.</div>" +
          "<p>Uncontrolled diabetes: osmotic diuresis lowers distal Na delivery, which <b>raises GFR</b> (supra-physiologic GFR).</p>" }
      ],
      test: [
        q("About what share of cardiac output goes to the kidneys?", "20-25%", ["5%", "50%", "75%"], "The kidneys get 1000-1300 mL/min.", 0),
        q("Over about what MAP range is renal blood flow autoregulated?", "60-160 mmHg", ["20-60 mmHg", "160-220 mmHg", "100-120 mmHg only"], "The flow curve is flat from about 60 to 160.", 0),
        q("What do prostaglandins do for the kidney?", "Protect against vasoconstriction by sympathetics and angiotensin II", ["Constrict the afferent arteriole", "Release ADH", "Secrete potassium"], "They dilate the afferent arteriole when vasoconstrictors are high.", 1),
        q("What does sympathetic stimulation do to renal blood flow?", "Decreases it", ["Increases it", "No effect", "Doubles GFR"], "Sympathetic tone constricts the afferent arteriole (standard teaching).", 1),
        q("What three things does the juxtaglomerular complex monitor?", "Arterial stretch, distal tubule stretch and urine sodium", ["Serum K, Ca and pH", "Heart rate and BP", "Glucose and urea"], "Those three signals control renin release.", 1),
        q("What triggers renin release?", "Low GFR or low urine sodium", ["High blood pressure", "High urine sodium", "High potassium alone"], "Less filtration or sodium tells the kidney to raise pressure.", 2),
        q("Where is angiotensin I converted to angiotensin II?", "Lung, by ACE", ["Liver", "Kidney, by renin", "Adrenal"], "ACE in the lung does the conversion.", 2)
      ],
      apply: [
        q("A 70-year-old with cirrhosis takes naproxen for back pain and develops AKI. Why?", "The NSAID removed prostaglandin protection of renal blood flow", ["Naproxen blocks the ureters", "Naproxen raises GFR", "Cirrhosis protects the kidney"], "Patients with low ECV depend on prostaglandins.", 1),
        q("A patient in septic shock has a MAP of 50. What happens to GFR?", "It falls rapidly because autoregulation fails below about 60", ["It stays the same", "It rises", "It is protected by prostaglandins alone"], "Below the autoregulation range, flow falls steeply.", 0),
        q("A patient's blood pressure drops after a bleed. Which response helps restore it over hours?", "Renin release and the RAAS", ["Prostaglandin blockade", "ADH suppression", "Vitamin D activation"], "The JG complex senses low flow and starts the RAAS.", 2)
      ]
    },
    /* ------------------------------------------------------------ 5 */
    {
      id: "05-sodium-potassium-ph-uric-acid",
      title: "5. Renal regulation of sodium, potassium, pH and uric acid",
      description: "Briefly review the renal regulation of sodium, potassium, pH, and uric acid.",
      cards: [
        { title: "Sodium and potassium", html:
          "<ul><li>Sodium sets serum osmolality; <b>ADH</b> controls water, <b>aldosterone</b> controls distal sodium</li><li>Aldosterone: Na in, <b>K out</b>, in the late distal tubule and cortical collecting duct (the <b>main K+ control site</b>)</li><li>K+ is freely filtered, then reabsorbed and secreted</li></ul>" },
        { title: "pH", highYield: true, html:
          "<ul><li>Kidneys <b>conserve bicarbonate and excrete H+</b>; only the kidney can remove H+ from the body</li><li>Urine buffers carry H+: <b>bicarbonate, phosphate (HPO4²−), ammonia (NH3)</b></li><li>CO2 + H2O ⇌ H2CO3 ⇌ H+ + HCO3−; lungs remove CO2, kidney regenerates HCO3−</li><li>The kidney makes a <b>set daily amount</b> of bicarbonate and is <b>slow to adjust</b></li><li>Acidosis lasting &gt; 24-48 hours speeds ammonia production and worsens encephalopathy</li></ul>" },
        { title: "Urea, creatinine and uric acid", html:
          "<table><tr><th>Urea (BUN)</th><td>Ammonia from protein → urea in the <b>liver</b> → excreted by kidney; build-up causes encephalopathy</td></tr>" +
          "<tr><th>Creatinine</th><td>End product of <b>muscle</b>; filtered and secreted; frail elderly have very low values</td></tr>" +
          "<tr><th>Uric acid</th><td>From <b>purines</b>; filtered, reabsorbed and secreted in the <b>proximal tubule</b>; high blood = gout, high urine = stones; production ↑ with malignancy/chemo</td></tr>" +
          "<tr><th>Drugs</th><td>Only <b>unbound</b> drug is filtered; changing urine pH can speed elimination of weak acids/bases</td></tr></table>" }
      ],
      test: [
        q("Which organ is the only one that can eliminate hydrogen ions from the body?", "Kidneys", ["Lungs", "Liver", "Blood buffers"], "Only the kidneys excrete H+.", 1),
        q("Which are the three major urine buffers?", "Bicarbonate, phosphate and ammonia", ["Albumin, globulin and hemoglobin", "Sodium, chloride and potassium", "Urea, creatinine and urate"], "These carry H+ into the urine.", 1),
        q("How fast does the kidney adjust its bicarbonate production?", "Slowly", ["Instantly", "Within a minute", "Never"], "Renal compensation takes days.", 1),
        q("Where is uric acid reabsorbed and secreted?", "Proximal tubule", ["Collecting duct", "Loop of Henle", "Bladder"], "Uric acid is handled proximally.", 2),
        q("Uric acid comes from:", "Purine metabolism", ["Muscle breakdown", "Heme breakdown", "Fat"], "Adenine and guanine break down to uric acid.", 2),
        q("Which hormone causes distal potassium secretion?", "Aldosterone", ["ADH", "PTH", "Calcitriol"], "Aldosterone secretes K+ in the late distal tubule.", 0)
      ],
      apply: [
        q("A patient with lymphoma starts chemotherapy. Which waste product will rise and may cause stones or AKI?", "Uric acid", ["Creatinine", "Bilirubin", "Glucose"], "Cell turnover releases purines.", 2),
        q("A patient has had a metabolic acidosis for 3 days and is getting more confused. Why?", "Prolonged acidosis speeds ammonia production", ["Acidosis lowers BUN", "Acidosis raises glucose", "Acidosis blocks ADH"], "Acidosis over 24-48 hours worsens encephalopathy.", 1),
        q("A patient takes an aspirin overdose and the team alkalinizes the urine. Why does that help?", "Many drugs are weak acids or bases, so urine pH changes their elimination", ["It raises GFR", "It blocks aspirin absorption", "It binds aspirin to albumin"], "Alkaline urine traps weak acids so they are excreted (standard teaching).", 2)
      ]
    },
    /* ------------------------------------------------------------ 6 */
    {
      id: "06-creatinine-clearance-and-egfr",
      title: "6. Creatinine clearance and eGFR",
      description: "Explain the clinical use of creatinine clearance and eGFR, including why the 2021 CKD-EPI calculation, which is race-free, better evaluates the severity of CKD.",
      cards: [
        { title: "eGFR versus CrCl", highYield: true, html:
          "<table><tr><th></th><th>eGFR</th><th>Creatinine clearance</th></tr>" +
          "<tr><th>Equation</th><td><b>2021 CKD-EPI</b> (race-free); on every chem panel</td><td><b>Cockcroft-Gault</b> (age, weight, sex, SCr; standard teaching) or 24-hour urine</td></tr>" +
          "<tr><th>Used for</th><td>Staging CKD; <b>most drug dosing</b></td><td>Dosing <b>some</b> drugs (for example Macrobid, Levaquin)</td></tr>" +
          "<tr><th>Normal</th><td>About <b>130 (men), 120 (women)</b> mL/min/1.73 m²</td><td><b>97-137 (men), 88-128 (women)</b> mL/min</td></tr></table>" +
          "<div class=\"callout\">Why race-free: the old race coefficient <b>overestimated GFR in Black patients</b>, which <b>delayed CKD recognition</b>. The 2009 CKD-EPI had it; the 2021 version dropped it.</div>" },
        { title: "Creatinine quirks", html:
          "<ul><li>From <b>muscle creatine and dietary meat</b>; freely filtered; released at a steady rate</li><li>↑ after a meat meal, with lots of muscle (athletes), pregnancy raises CrCl</li><li>↓ with vegetarian diet, malnutrition, <b>amputation, muscle wasting, frailty</b></li><li>Also <b>secreted by the proximal tubule</b>, so <b>CrCl overestimates GFR by 10-20%+</b> (CrCl = upper limit of true GFR)</li></ul>" },
        { title: "When creatinine misleads", highYield: true, html:
          "<ul><li>At <b>steady state</b> a creatinine rise almost always = lower GFR (that is AKI)</li><li><b>Not at steady state</b> (early AKI): creatinine lags and overstates GFR</li><li>Losing half the nephrons ≠ half the GFR (remaining nephrons <b>hyperfilter</b>)</li><li>Once on <b>dialysis</b>, creatinine no longer reflects kidney function (unless it keeps falling on off days = recovery)</li></ul>" +
          "<p>Cases: Sally, 89 y, 105 lb: eGFR 78 but <b>CrCl 48</b>, so <b>Macrobid (nitrofurantoin)</b> was refused (contraindicated with CrCl &lt; 60 per the notes). Jordan: CrCl 31 by sex at birth (Levaquin 500 mg q48h) versus 38 by gender identity (750 mg q48h).</p>" }
      ],
      test: [
        q("Which equation is used for eGFR in adults now?", "Race-free 2021 CKD-EPI", ["2009 CKD-EPI with race", "Cockcroft-Gault", "MDRD"], "The 2021 version removed race.", 0),
        q("Why is the race-free equation better?", "Race coefficients could delay CKD recognition in Black patients", ["It does not need creatinine", "It is only for children", "It measures cystatin directly"], "Removing race avoids overestimating GFR.", 0),
        q("Which equation estimates creatinine clearance?", "Cockcroft-Gault", ["2021 CKD-EPI", "Friedewald", "Winter's formula"], "Cockcroft-Gault calculates CrCl.", 0),
        q("Why does CrCl overestimate true GFR?", "Creatinine is also secreted by the proximal tubule", ["Creatinine is reabsorbed", "Creatinine is made by the kidney", "Creatinine is cleared by the liver"], "Secretion adds extra creatinine to the urine.", 1),
        q("Which lowers serum creatinine without changing kidney function?", "Muscle wasting", ["A meat meal", "Bodybuilding", "Dehydration"], "Less muscle makes less creatinine.", 1),
        q("Normal GFR for men is about:", "130 mL/min/1.73 m²", ["60 mL/min/1.73 m²", "90 mL/min/1.73 m²", "200 mL/min/1.73 m²"], "Men about 130, women about 120.", 0),
        q("Why is creatinine unreliable once dialysis starts?", "Dialysis removes creatinine", ["Dialysis raises creatinine", "The patient stops making creatinine", "The lab cannot measure it"], "The machine clears creatinine.", 2)
      ],
      apply: [
        q("An 89-year-old 47 kg woman has an eGFR of 78 and a CrCl of 48. You want to prescribe Macrobid. What should you do?", "Choose another antibiotic because her CrCl is below 60", ["Prescribe Macrobid because eGFR is 78", "Double the Macrobid dose", "Check a renal biopsy first"], "Per the deck, Macrobid is contraindicated with CrCl under 60.", 2),
        q("A patient became oliguric 8 hours ago after surgery and creatinine is only 0.1 above baseline. What is the best interpretation?", "Creatinine is lagging and GFR is likely much lower", ["The kidneys are fine", "Oliguria raises GFR", "The creatinine assay is broken"], "Out of steady state, creatinine underestimates the injury.", 2),
        q("A kidney donor's creatinine rises only a little after nephrectomy. Why?", "The remaining kidney hyperfilters", ["The donor has more muscle", "Creatinine is cleared by the liver", "The donor is on dialysis"], "Compensatory hyperfiltration keeps GFR fairly high.", 2),
        q("A Black patient's eGFR was 64 by an old race-based equation and 53 by 2021 CKD-EPI. What is the impact?", "The new value correctly shows stage 3 CKD that was being missed", ["The old value was more accurate", "Neither matters for staging", "The new equation overestimates GFR"], "The race term inflated eGFR and delayed CKD recognition.", 0)
      ]
    },
    /* ------------------------------------------------------------ 7 */
    {
      id: "07-endocrine-kidney",
      title: "7. Endocrine kidney: erythropoietin and vitamin D",
      description: "Discuss the endocrine functions of the kidney as they relate to calcium and RBC mass maintenance.",
      cards: [
        { title: "Three hormone jobs", highYield: true, html:
          "<table><tr><th>Blood pressure</th><td><b>Renin</b> (RAAS)</td></tr>" +
          "<tr><th>Calcium</th><td>Activates <b>vitamin D</b> (1,25-dihydroxy)</td></tr>" +
          "<tr><th>Red cells</th><td>Makes <b>erythropoietin</b></td></tr></table>" },
        { title: "Erythropoietin", html:
          "<ul><li>Polypeptide hormone; most made by the <b>kidney</b>; drives marrow RBC production</li><li>Stimulus: <b>tissue hypoxia</b> (anemia, high altitude, smoking, heart or lung disease)</li><li>CKD → too little EPO → <b>anemia of CKD</b> → treat with <b>recombinant EPO</b></li></ul>" },
        { title: "Vitamin D", highYield: true, html:
          "<ul><li>Skin or diet vitamin D needs <b>two hydroxylations</b>: <b>liver</b> → 25-hydroxycholecalciferol, then <b>kidney</b> → <b>1,25-dihydroxycholecalciferol (calcitriol)</b></li><li>Active D: ↑ <b>gut calcium absorption</b>, regulates bone deposition, weak ↑ renal calcium absorption</li><li>ESRD cannot do the renal step → may need <b>calcitriol</b> to mineralize bone</li></ul>" +
          "<div class=\"callout\">Liver first, kidney last: \"25 in the liver, 1 more in the kidney\" (standard teaching).</div>" }
      ],
      test: [
        q("What stimulates erythropoietin production?", "Tissue hypoxia", ["High blood pressure", "High calcium", "High sodium"], "Low oxygen delivery drives EPO.", 1),
        q("Where is most erythropoietin made?", "Kidney", ["Liver", "Bone marrow", "Spleen"], "The kidney is the main source.", 1),
        q("Which organ performs the second, activating hydroxylation of vitamin D?", "Kidney", ["Liver", "Skin", "Gut"], "The kidney makes 1,25-dihydroxy vitamin D.", 2),
        q("What is the main action of active vitamin D?", "Increases calcium absorption from the gut", ["Increases urinary calcium loss", "Releases renin", "Stimulates EPO"], "Calcitriol mainly raises gut calcium absorption.", 2),
        q("What is the active form of vitamin D called?", "Calcitriol (1,25-dihydroxycholecalciferol)", ["Calcidiol (25-hydroxy)", "Cholecalciferol", "Ergocalciferol"], "The kidney makes calcitriol.", 2)
      ],
      apply: [
        q("A dialysis patient has low calcium and weak bones despite taking regular vitamin D. What should be given?", "Calcitriol", ["More cholecalciferol", "Erythropoietin", "A thiazide"], "ESRD kidneys cannot activate vitamin D.", 2),
        q("A CKD stage 4 patient is tired with a hemoglobin of 8.9 and normal iron. What is the cause?", "Low erythropoietin from the kidneys", ["Vitamin D excess", "Renin deficiency", "Hemolysis from dialysis"], "Anemia of CKD is from low EPO.", 1),
        q("A man who moved to a mountain town has a rising hematocrit. Which hormone explains it?", "Erythropoietin", ["Calcitriol", "Renin", "Aldosterone"], "High altitude hypoxia raises EPO.", 1)
      ]
    },
    /* ------------------------------------------------------------ 8 */
    {
      id: "08-aki-criteria-and-causes",
      title: "8. AKI: KDIGO criteria, classification and causes",
      description: "List the diagnostic criteria for AKI and describe how it is classified, recall each of the etiologies of pre-renal azotemia, intrinsic azotemia, and post-renal azotemia.",
      cards: [
        { title: "KDIGO (2012) definition", highYield: true, html:
          "<p>An abrupt (within 48 hours) drop in kidney function with <b>any one</b> of:</p>" +
          "<table><tr><th>Creatinine</th><td>↑ <b>≥ 0.3 mg/dL within 48 hours</b></td></tr>" +
          "<tr><th>Creatinine</th><td>↑ to <b>≥ 1.5 × baseline within 7 days</b></td></tr>" +
          "<tr><th>Urine output</th><td><b>&lt; 0.5 mL/kg/hr for &gt; 6 hours</b> (about &lt; 35 mL/hr at 150 lb; controversial)</td></tr></table>" +
          "<div class=\"callout\">\"0.3 in 2, 1.5 in 7, 0.5 for 6\" (2 days, 7 days, 6 hours; standard teaching).</div>" +
          "<p>AKI hits <b>10-20%</b> of admissions and <b>40-60%</b> of ICU admits; <b>15%</b> reach ESRD within 3 years.</p>" },
        { title: "Three types", highYield: true, html:
          "<table><tr><th>Pre-renal</th><td>Less blood sent to be filtered (the 15%), kidney tissue still perfused (the 5%). Kidney is intact.</td></tr>" +
          "<tr><th>Intrinsic (renal)</th><td>Tubular cells injured. <b>85% = ATN</b> (ischemia or nephrotoxins); also GN and AIN.</td></tr>" +
          "<tr><th>Post-renal</th><td><b>Obstruction</b> beyond the kidney; urine backs up into the tubules.</td></tr></table>" },
        { title: "Causes by type", html:
          "<table><tr><th>Pre-renal</th><td><b>Volume loss</b>: hemorrhage, vomiting/diarrhea (Aleesha), burns, over-diuresis. <b>Low ECV</b>: HFrEF, cirrhosis, nephrotic syndrome, sepsis. <b>Arteriole changes</b>: NSAIDs, ACEi/ARB, renal artery stenosis (standard teaching)</td></tr>" +
          "<tr><th>Intrinsic</th><td><b>Ischemic ATN</b> (shock, sepsis, surgery); <b>toxic ATN</b>: aminoglycosides, NSAIDs, contrast, cyclosporine, cisplatin, myoglobin, hemoglobin, uric acid, light chains; <b>AIN</b>; GN</td></tr>" +
          "<tr><th>Post-renal</th><td>BPH, prostate or bladder cancer (Ray), pelvic tumors, stones (both sides or a single kidney), strictures, clogged Foley, neurogenic bladder (standard teaching)</td></tr></table>" +
          "<p>Post-renal treatment: image, then <b>restore flow ASAP</b> (Foley, ureteral stents, nephrostomy). Pre-renal: restore perfusion (fluids, pressors) and avoid more injury.</p>" }
      ],
      test: [
        q("Which creatinine rise defines AKI by KDIGO?", "0.3 mg/dL or more within 48 hours", ["0.1 mg/dL within 48 hours", "0.3 mg/dL within 6 months", "1.0 mg/dL within a year"], "KDIGO uses 0.3 within 48 hours.", 0),
        q("Which urine output meets KDIGO?", "Less than 0.5 mL/kg/hr for more than 6 hours", ["Less than 1 L/day", "Less than 2 mL/kg/hr for 1 hour", "Less than 100 mL/hr for 2 hours"], "That is the KDIGO urine criterion.", 0),
        q("A rise to what multiple of baseline creatinine within 7 days meets KDIGO?", "1.5 times", ["1.1 times", "3 times", "5 times"], "1.5 times baseline within 7 days.", 0),
        q("What share of intrinsic AKI is ATN?", "85%", ["15%", "50%", "100%"], "ATN dominates intrinsic AKI.", 1),
        q("What is the pathophysiology of post-renal AKI?", "Obstruction to urine flow", ["Low renal perfusion", "Tubular toxicity", "Glomerular inflammation"], "Post-renal means blocked outflow.", 1),
        q("Which is a pre-renal cause of AKI?", "Hemorrhage", ["BPH", "Gentamicin", "Myeloma light chains"], "Blood loss reduces renal perfusion (standard teaching).", 2),
        q("Which is a post-renal cause of AKI?", "Benign prostatic hyperplasia", ["Heart failure", "Contrast", "Sepsis"], "BPH blocks the bladder outlet (standard teaching).", 2),
        q("Which is an intrinsic cause of AKI?", "Aminoglycoside toxicity", ["Vomiting", "Kidney stones in both ureters", "Clogged Foley"], "Aminoglycosides injure tubules directly.", 2)
      ],
      apply: [
        q("A 67-year-old with HFrEF has 5 days of vomiting and diarrhea, BP 109/62, BUN 65 (baseline 23) and creatinine 1.7 (baseline 1.2). Which type of AKI?", "Pre-renal", ["Post-renal", "Intrinsic ATN from toxins", "AIN"], "Volume loss and a high BUN:Cr ratio fit pre-renal AKI.", 2),
        q("A 79-year-old with muscle-invasive bladder cancer has right flank pain, lethargy and right hydronephrosis. What is the treatment priority?", "Restore urine flow with a stent or nephrostomy", ["IV fluids only", "Stop NSAIDs", "Renal biopsy"], "Post-renal AKI improves once the obstruction is relieved.", 2),
        q("A 60 kg patient makes 20 mL/hr of urine for 8 hours; creatinine is unchanged. Does this meet KDIGO?", "Yes, urine output is under 0.5 mL/kg/hr for more than 6 hours", ["No, creatinine must rise", "No, it must last 24 hours", "Only if BUN is high"], "20 mL/hr is under 30 mL/hr for this patient.", 0),
        q("A septic patient was hypotensive for hours and now has rising creatinine with brown granular casts. Which type of AKI is this?", "Intrinsic (ischemic ATN)", ["Pre-renal only", "Post-renal", "No AKI"], "Prolonged hypoperfusion caused tubular injury.", 1)
      ]
    },
    /* ------------------------------------------------------------ 9 */
    {
      id: "09-history-and-physical",
      title: "9. The H&P in AKI and what each clue points to",
      description: "Discuss the elements of the H&P that would be important to determine the etiology of AKI, along with what type of AKI to which they would predispose a person.",
      cards: [
        { title: "History clue → type of AKI", highYield: true, html:
          "<table><tr><th>Clue</th><th>Points to</th></tr>" +
          "<tr><td>Old creatinine/GFR values</td><td>New (AKI) versus chronic</td></tr>" +
          "<tr><td>Hypotension, surgical EBL, big stool or vomit losses</td><td><b>Pre-renal</b> or ischemic ATN</td></tr>" +
          "<tr><td>Recent surgery/anesthesia, narcotics (vasodilate)</td><td><b>Pre-renal</b> or ischemic ATN</td></tr>" +
          "<tr><td>Hesitancy, retention, frequency, incontinence</td><td><b>Post-renal</b></td></tr>" +
          "<tr><td>Dysuria, frequency, fever</td><td>Infection</td></tr>" +
          "<tr><td>Nephrotoxic meds: diuretics, ACEi/ARB, contrast, NSAIDs, metformin, vancomycin, aminoglycosides</td><td>Pre-renal or <b>intrinsic</b></td></tr>" +
          "<tr><td>Fever + arthralgias + lung lesions</td><td><b>Vasculitis</b>: expedited biopsy</td></tr>" +
          "<tr><td>Recent aortic catheterization + livedo reticularis</td><td><b>Cholesterol emboli</b></td></tr></table>" },
        { title: "Physical exam", highYield: true, html:
          "<table><tr><th>Orthostasis</th><td>SBP ↓ &gt; 20 or DBP ↓ &gt; 10 at 1 and 3 min standing, or HR ↑ ≥ 30 → dry → pre-renal</td></tr>" +
          "<tr><th>Fluid overload</th><td>JVD, rales, edema/anasarca; rapid weight gain = fluid</td></tr>" +
          "<tr><th>Palpable bladder</th><td>Overflow incontinence; check the agitated/restless patient → post-renal</td></tr>" +
          "<tr><th>Rectal exam</th><td>BPH → retention</td></tr>" +
          "<tr><th>Post-void residual</th><td>Bladder scan or straight cath; <b>&gt; 200-250 mL = retention</b></td></tr></table>" },
        { title: "Symptoms", html:
          "<ul><li>Most AKI is <b>asymptomatic</b> or masked by the underlying illness</li><li>If present: low/no urine, flank pain (usually one side), discolored urine, edema/dyspnea, hypertension</li><li>CKD symptoms start around <b>stage 3b</b>: fatigue (anemia), anorexia/nausea, declining cognition</li></ul>" }
      ],
      test: [
        q("Which orthostatic change is significant?", "Systolic drop of more than 20 mmHg", ["Systolic drop of 5 mmHg", "HR rise of 10", "Diastolic rise of 10"], "SBP down over 20, DBP down over 10 or HR up 30.", 1),
        q("What post-void residual defines retention?", "More than 200-250 mL", ["More than 25 mL", "More than 75 mL", "More than 1 L"], "The deck uses 200-250 mL.", 1),
        q("Recent aortic catheterization plus livedo reticularis suggests:", "Cholesterol emboli", ["Vasculitis", "Rhabdomyolysis", "BPH"], "Those clues point to atheroemboli.", 0),
        q("Fever, arthralgias and lung lesions with AKI call for:", "Expedited renal biopsy", ["Foley catheter", "Watchful waiting", "IV contrast CT"], "They suggest a systemic vasculitis.", 0),
        q("Why do anesthesia and narcotics predispose to AKI?", "They vasodilate and lower blood pressure", ["They block the ureter", "They are crystal-forming", "They cause allergy"], "Lower BP lowers renal perfusion.", 0),
        q("At what CKD stage do symptoms usually begin?", "Stage 3b", ["Stage 1", "Stage 2", "Stage 5 only"], "Symptoms start around 3b.", 2)
      ],
      apply: [
        q("An 82-year-old man is restless after surgery, has dribbling and a suprapubic mass. Which test first?", "Bladder scan for post-void residual", ["Renal biopsy", "Serum CK", "Urine eosinophils"], "Retention is a post-renal cause and is quickly checked by scan.", 1),
        q("A patient with AKI took ibuprofen, lisinopril and HCTZ at home. Which history element does this answer?", "Nephrotoxic medications", ["Obstruction", "Infection", "Baseline creatinine"], "All three are on the deck's nephrotoxin list.", 0),
        q("A patient's BP goes from 124/78 lying to 98/66 standing with HR 84 to 118. Which type of AKI does this support?", "Pre-renal from volume depletion", ["Post-renal", "AIN", "Light chain nephropathy"], "Orthostasis means low volume.", 1),
        q("A patient gained 4 kg in 3 days and has rales. What does this suggest?", "Fluid overload", ["Muscle gain", "Pre-renal dehydration", "Rhabdomyolysis"], "Rapid weight gain is almost always fluid.", 1)
      ]
    },
    /* ------------------------------------------------------------ 10 */
    {
      id: "10-labs-fena-imaging-biopsy",
      title: "10. Labs, BUN:Cr, urinalysis, FeNa, imaging and biopsy",
      description: "Detail the laboratory workup of AKI including the diagnostic utility of the fractional excretion of sodium (FeNa) and indications for imaging and renal biopsy in AKI.",
      cards: [
        { title: "Lab normals to know", html:
          "<table><tr><th>Creatinine</th><td>0.8-1.1 mg/dL</td></tr><tr><th>BUN</th><td>8-25 mg/dL</td></tr><tr><th>Potassium</th><td>3.5-5 mEq/L; treat at <b>≥ 5.5</b></td></tr><tr><th>Phosphorus</th><td>2.5-4.5 mg/dL; treat at <b>&gt; 5.5</b></td></tr><tr><th>Bicarbonate</th><td>22-26 mEq/L; AKI drops it to 17-18; tolerated while <b>&gt; 15</b></td></tr></table>" },
        { title: "BUN:Cr ratio", highYield: true, html:
          "<ul><li>Normal about <b>15:1</b></li><li><b>Pre-renal ≥ 20:1</b>: BUN rises two ways (less filtered + more urea reabsorbed from slow filtrate), creatinine one way</li><li><b>Intrinsic stays near 15:1</b>: damaged tubules cannot reabsorb extra urea</li></ul>" },
        { title: "FeNa and urine indices", highYield: true, html:
          "<table><tr><th></th><th>Pre-renal</th><th>ATN</th></tr>" +
          "<tr><th>Urine Na</th><td>&lt; 20</td><td>&gt; 40</td></tr>" +
          "<tr><th>Urine creatinine</th><td>&gt; 40</td><td>&lt; 20</td></tr>" +
          "<tr><th>Urine osm</th><td>&gt; 500</td><td>&lt; 350</td></tr>" +
          "<tr><th>FeNa</th><td><b>&lt; 1%</b></td><td><b>&gt; 2%</b></td></tr>" +
          "<tr><th>Sediment</th><td>Hyaline, fine granular casts</td><td><b>Muddy brown granular casts</b>, tubular epithelial cells</td></tr></table>" +
          "<p>FeNa = (UNa × PCr) / (PNa × UCr) × 100. Logic: a <b>working</b> tubule hoards sodium and concentrates urine; a <b>broken</b> one cannot.</p>" +
          "<p>Urine volume: <b>anuria suggests obstruction</b>; oliguria = &lt; 400 mL/day. UA: <b>protein is the most significant finding</b>; casts are very informative.</p>" },
        { title: "Imaging and biopsy", highYield: true, html:
          "<table><tr><th>Image when</th><td>Obstruction suspected; or to tell if failure is <b>chronic</b> with no baseline labs</td></tr>" +
          "<tr><th>Renal ultrasound</th><td>Preferred with <b>no abdominal pain and low suspicion</b> of obstruction; no radiation or contrast (standard teaching)</td></tr>" +
          "<tr><th>Non-contrast CT A/P</th><td>Suspected obstruction or imaging the abdomen anyway; shows hydronephrosis/hydroureter with stone, mass, big prostate</td></tr>" +
          "<tr><th>Small shrunken kidneys</th><td>Late CKD/ESRD</td></tr>" +
          "<tr><th>Biopsy (few patients)</th><td>Suspected <b>vasculitis</b>; pre-renal and ATN unlikely and not improving; <b>oliguria &gt; 4 weeks</b>. Looks for vasculitis, TTP, GN, HUS</td></tr></table>" }
      ],
      test: [
        q("What FeNa suggests pre-renal AKI?", "Less than 1%", ["More than 2%", "Exactly 5%", "More than 10%"], "Intact tubules hold sodium.", 2),
        q("What FeNa suggests ATN?", "More than 2%", ["Less than 1%", "Less than 0.1%", "Zero"], "Damaged tubules waste sodium.", 2),
        q("What BUN:Cr ratio suggests pre-renal AKI?", "20:1 or more", ["10:1", "15:1", "5:1"], "Extra urea reabsorption raises the ratio.", 1),
        q("Which urine osmolality fits pre-renal AKI?", "More than 500", ["Less than 350", "Exactly 100", "Less than 50"], "Working tubules concentrate urine.", 2),
        q("Muddy brown granular casts indicate:", "ATN", ["Pre-renal azotemia", "Post-renal AKI", "Normal urine"], "Sloughed tubular cells form these casts.", 2),
        q("Anuria most suggests:", "Obstruction", ["Pre-renal AKI", "Aminoglycoside toxicity", "Contrast ATN"], "No urine at all points to a block.", 2),
        q("When is renal ultrasound the preferred imaging?", "No abdominal pain and low suspicion of obstruction", ["Suspected stone with severe pain", "Imaging the abdomen anyway", "Suspected vasculitis"], "Ultrasound is first when obstruction is unlikely.", 3),
        q("Oliguria persisting how long is a biopsy indication?", "More than 4 weeks", ["More than 6 hours", "More than 3 days", "More than 1 year"], "The deck says over 4 weeks.", 3),
        q("Which UA finding is most significant in AKI and CKD?", "Protein", ["Ketones", "Bilirubin", "Nitrites"], "Proteinuria marks kidney damage.", 2)
      ],
      apply: [
        q("A patient with diarrhea has BUN 56, creatinine 2.1, urine Na 9, urine osm 640. What is the diagnosis?", "Pre-renal azotemia", ["ATN", "Post-renal AKI", "AIN"], "Low urine sodium and concentrated urine fit pre-renal.", 2),
        q("After cardiac arrest, a patient has BUN 48, creatinine 3.3, urine Na 62, urine osm 290 and FeNa 3.4%. What is the diagnosis?", "ATN", ["Pre-renal azotemia", "Post-renal AKI", "Normal kidneys"], "Salt-wasting, dilute urine fits ATN.", 2),
        q("A man with AKI and no prior labs has small echogenic kidneys on ultrasound. What does this suggest?", "Longstanding CKD", ["Acute obstruction", "Pre-renal AKI", "Rhabdomyolysis"], "Shrunken kidneys mean chronic disease.", 3),
        q("A woman with AKI has hemoptysis, arthralgias and red cell casts. What is the next step?", "Expedited renal biopsy", ["Foley catheter", "IV fluids and recheck in a week", "Non-contrast CT for stones"], "Suspected vasculitis needs a biopsy.", 3),
        q("A man with AKI has suprapubic fullness and abdominal pain. Which imaging is best?", "Non-contrast CT abdomen and pelvis", ["CT with IV contrast", "MRI with gadolinium", "No imaging"], "Suspected obstruction calls for non-contrast CT.", 3)
      ]
    },
    /* ------------------------------------------------------------ 11 */
    {
      id: "11-causes-of-atn",
      title: "11. Causes of ATN: ischemia, drugs, contrast and endogenous toxins",
      description: "Describe the pathophysiology/ symptoms and special testing (if indicated) of the following common causes of ATN: ischemia, aminoglycosides, NSAIDS/COX-2 inhibitors, radiocontrast, myoglobin, hemoglobin, uric acid, light chains disease.",
      cards: [
        { title: "How ATN happens", highYield: true, html:
          "<p>True necrosis is rare; it is tubular <b>dysfunction</b> with a big GFR drop. Hits the <b>straight proximal tubule and thick ascending limb</b> in the medulla.</p>" +
          "<ol><li><b>Back-leak</b> of filtrate through a broken barrier</li><li>Damaged <b>Na/K-ATPase</b>: Na and Ca build up, cells swell</li><li>Cells <b>slough</b> and clog the lumen: <b>muddy brown granular casts</b></li><li>Less <b>NO and prostacyclin</b>: more vasoconstriction</li><li><b>Free radicals</b>, worst at reperfusion</li></ol>" +
          "<p>Phases: <b>initiation</b> → <b>maintenance</b> (GFR very low 1-2 weeks, uremic complications) → <b>recovery</b> (cells regenerate, heavy diuresis, possible hypovolemia).</p>" },
        { title: "Ischemia, aminoglycosides, NSAIDs", highYield: true, html:
          "<table><tr><th>Ischemic</th><td>Pre-renal that is severe/prolonged → ATN. Shock, sepsis, dehydration, major surgery (vasodilating anesthetics, narcotics)</td></tr>" +
          "<tr><th>Aminoglycosides</th><td>Gentamicin, tobramycin, amikacin (standard teaching). <b>10-25%</b> get ATN even at therapeutic levels. Appears <b>5-10 days</b> in; <b>mild, non-oliguric</b>. Older and CKD most at risk. Stop drug, hydrate gently, monitor</td></tr>" +
          "<tr><th>NSAIDs/COX-2</th><td>Block prostaglandins. Harm only <b>prostaglandin-dependent</b> kidneys: <b>CKD 3+</b>, <b>volume depletion</b> (diuresis, N/V, severe hypercalcemia), <b>low ECV</b> (HFrEF, nephrotic, ESLD) → ischemic ATN. Improves 3-7 days, resolves 1-3 weeks. Rarely <b>AIN</b> (ibuprofen, naproxen, fenoprofen) with nephrotic-range proteinuria</td></tr></table>" },
        { title: "Contrast and AIN", highYield: true, html:
          "<table><tr><th>Iodinated contrast</th><td>Onset <b>24-96 hours</b>, recovery <b>7-10 days</b>, <b>no treatment</b>. Risks: <b>CKD 3+, diabetes, age &gt; 65, low volume/ECV, large or repeated doses</b>. Prevent: lower dose, <b>0.45% NS 4-12 h before and 8-12 h after</b> (care in HF), hold nephrotoxins <b>24-48 h</b> before and after; N-acetylcysteine (Mucomyst) inconsistent</td></tr>" +
          "<tr><th>AIN</th><td>Allergic (type IV, T-cell) inflammation. Drugs: <b>antibiotics</b> (rifampin, PCN, cephalosporins, sulfa, fluoroquinolones), <b>NSAIDs, allopurinol, phenytoin (Dilantin), diuretics, PPIs</b>. Also connective tissue or infectious disease</td></tr>" +
          "<tr><th>Other</th><td><b>Cyclosporine</b> (dose dependent; biopsy to tell from transplant rejection), <b>cisplatin</b>, organic solvents, heavy metals (mercury, cadmium, arsenic)</td></tr></table>" },
        { title: "Endogenous toxins", highYield: true, html:
          "<table><tr><th>Myoglobin (rhabdo)</th><td>Muscle pain; <b>dark brown urine, dipstick + blood, no RBCs</b>; CPK 20,000-50,000+; ↑ K, phos, uric acid; AKI in ~1/3. Treat: fluids <b>100-200 mL/hr</b>, sometimes <b>bicarb in D5</b>; monitor UOP, CK, creatinine</td></tr>" +
          "<tr><th>Hemoglobin</th><td>Massive intravascular hemolysis (transfusion reaction) overwhelms <b>haptoglobin</b>. Treat cause, hydrate vigorously</td></tr>" +
          "<tr><th>Uric acid</th><td>Lymphoma/ALL after chemo; crystals clog tubules. <b>TLS</b>: ↑ K, ↑ phos, ↑ uric acid, <b>↓ Ca</b> → AKI, seizures, arrhythmias. Prevent: UOP <b>3 L/day</b> + <b>allopurinol or rasburicase</b></td></tr>" +
          "<tr><th>Light chains</th><td>Myeloma (CRAB); <b>25%</b> get kidney injury; light chains plug tubules. <b>Not seen on UA</b> (albumin-based): use <b>SPEP/UPEP with immunofixation, serum free light chains</b> (standard teaching). Treat: hydration + treat myeloma</td></tr></table>" }
      ],
      test: [
        q("Which tubular segments are most injured in ATN?", "Straight proximal tubule and thick ascending limb", ["Collecting duct and ureter", "Glomerulus only", "Thin descending limb and bladder"], "These medullary segments use the most energy.", 0),
        q("What forms muddy brown granular casts?", "Sloughed tubular cells", ["Red cells", "White cells", "Uric acid"], "Dead and live tubular cells clog the lumen.", 0),
        q("When does aminoglycoside ATN usually appear?", "5-10 days after starting", ["Within an hour", "24-96 hours after", "After months"], "It shows up 5-10 days in.", 1),
        q("Aminoglycoside ATN is typically:", "Mild and non-oliguric", ["Severe and anuric", "Allergic with rash", "Obstructive"], "Urine output is usually preserved.", 1),
        q("Which patient's kidney depends on prostaglandins?", "A patient with HFrEF", ["A healthy young adult", "A patient with normal volume and GFR", "A patient with BPH only"], "Low ECV makes perfusion prostaglandin dependent.", 1),
        q("When does contrast ATN appear?", "24-96 hours after contrast", ["Within an hour", "5-10 days after", "Months later"], "Onset is 1-4 days.", 2),
        q("What is the treatment of established contrast ATN?", "There is no effective treatment", ["N-acetylcysteine", "Steroids", "Allopurinol"], "Prevention is everything.", 2),
        q("Which IV fluid protocol prevents contrast ATN in the deck?", "0.45% NS 4-12 hours before and 8-12 hours after", ["D5W after only", "No fluids", "3% saline before"], "That is the deck's prehydration plan.", 2),
        q("Which drug class is a common AIN cause?", "PPIs", ["Beta blockers", "Statins", "Insulin"], "PPIs are on the AIN list.", 2),
        q("What urine finding suggests rhabdomyolysis?", "Dipstick positive for blood with no RBCs", ["Many RBCs and RBC casts", "Glucose and ketones", "Nitrites"], "Myoglobin gives a false positive for blood.", 3),
        q("Which electrolyte is low in tumor lysis syndrome?", "Calcium", ["Potassium", "Phosphorus", "Uric acid"], "Phosphate binds calcium.", 3),
        q("How are light chains detected?", "SPEP/UPEP with immunofixation", ["Routine UA dipstick", "Urine culture", "FeNa"], "The UA dipstick detects albumin, not light chains (standard teaching).", 3),
        q("Which protein carries free hemoglobin until it is overwhelmed?", "Haptoglobin", ["Albumin", "Ferritin", "Transferrin"], "Haptoglobin is saturated in massive hemolysis.", 3)
      ],
      apply: [
        q("A 72-year-old diabetic with CKD 3 needs a CT angiogram. What is the best prevention plan?", "Lowest contrast dose, 0.45% NS before and after, hold nephrotoxins 24-48 hours", ["Full-dose contrast and an NSAID after", "No precautions", "Dialysis right after the scan"], "Several risk factors call for all prevention steps.", 2),
        q("An elderly man found down for 2 days has brown urine, CK 38,000 and K+ 6.0. What is the main treatment?", "Aggressive IV fluids, possibly with bicarbonate", ["Fluid restriction", "Furosemide alone", "Renal biopsy"], "Rhabdomyolysis is treated with high-rate hydration.", 3),
        q("On day 7 of gentamicin, creatinine is slowly rising with normal urine output. What should you do?", "Stop gentamicin, hydrate gently and monitor", ["Increase the dose", "Start dialysis now", "Give prednisone"], "Remove the toxin and support the kidney.", 1),
        q("A patient with HFrEF on furosemide starts celecoxib and develops AKI. What is the mechanism?", "Blocked prostaglandins reduce renal blood flow, causing ischemic ATN", ["Crystal deposition", "Allergic AIN only", "Ureteral obstruction"], "Low ECV kidneys need prostaglandin vasodilation.", 1),
        q("Two weeks after starting a cephalosporin, a patient has AKI, fever, rash and eosinophilia. What is it?", "Acute interstitial nephritis", ["Contrast ATN", "Rhabdomyolysis", "Pre-renal AKI"], "A drug allergy picture fits AIN (standard teaching).", 2),
        q("A patient with ALL has K+ 6.5, phosphorus 7.8, uric acid 13 and calcium 7.0 a day after chemo. What should have prevented this?", "Hydration to 3 L/day urine output plus allopurinol or rasburicase", ["Potassium supplements", "NSAIDs", "Fluid restriction"], "TLS prevention flushes the kidneys and lowers uric acid.", 3),
        q("A 70-year-old has anemia, hypercalcemia, bone pain and AKI with a negative urine protein dipstick. What is the likely cause of the AKI?", "Myeloma light chains", ["Contrast", "Aminoglycosides", "BPH"], "CRAB features with a negative dipstick suggest light chains.", 3)
      ]
    },
    /* ------------------------------------------------------------ 12 */
    {
      id: "12-atn-risk-and-treatment",
      title: "12. ATN: who is at risk and general treatment",
      description: "Review the general factors that will predispose a patient to ATN and discuss the treatment guidelines for general management of ATN.",
      cards: [
        { title: "Who and when (prevention first)", highYield: true, html:
          "<table><tr><th>When</th><td>Major surgery, shock, sepsis, hypotension, volume depletion, contrast, nephrotoxic drugs</td></tr>" +
          "<tr><th>Who</th><td><b>Older age, CKD (stage 3+), diabetes</b>, heart failure, liver disease, volume depletion (standard teaching plus the risk lists for contrast and NSAIDs)</td></tr>" +
          "<tr><th>Do</th><td><b>Correct electrolytes, hydrate, avoid nephrotoxic drugs</b></td></tr></table>" },
        { title: "General treatment", highYield: true, html:
          "<ul><li><b>Hydrate gently</b>, avoid nephrotoxins, <b>dose drugs for kidney function</b></li><li><b>Nutrition</b>: catabolic, loses about <b>½ lb/day</b> without support</li><li>Avoid <b>overload and hyperkalemia</b>: volume restriction, <b>loop diuretics</b> (daily or drip)</li><li><b>Dialysis</b> if: K+ not controlled, overload unresponsive to diuresis, worsening acidosis, <b>BUN &gt; 80</b> (dialyze to keep BUN &lt; 80)</li><li><b>Anemia</b>: transfuse only if symptomatic (volume → heart failure)</li><li><b>Infection is the #1 cause of death</b>: remove lines and Foleys early (standard teaching)</li></ul>" },
        { title: "Course", html:
          "<ul><li>Oliguria <b>1-2 weeks</b>, then recovery heralded by <b>diuresis</b></li><li>Prognosis depends most on the <b>underlying disease</b>; mortality can reach <b>50%+</b></li><li>Survivors: modestly lower GFR and cannot concentrate urine maximally for life</li></ul>" }
      ],
      test: [
        q("What is the most frequent cause of death from ATN?", "Infection", ["Hyperkalemia", "Bleeding", "Stroke"], "The deck names infection.", 1),
        q("How much weight does a patient with ATN lose daily without nutrition?", "About ½ lb", ["About 5 lb", "None", "About 2 oz"], "ATN is a catabolic state.", 1),
        q("Patients with ATN are dialyzed to keep the BUN below:", "80 mg/dL", ["25 mg/dL", "50 mg/dL", "150 mg/dL"], "BUN over 80 brings uremic complications.", 1),
        q("Which diuretics are used to manage volume in ATN?", "Loop diuretics", ["Thiazides", "Spironolactone", "Mannitol only"], "Loops are recommended, daily or as a drip.", 1),
        q("What heralds recovery from ATN?", "Diuresis", ["Anuria", "Rising creatinine", "Casts"], "Urine output rises in recovery.", 2),
        q("What three steps prevent ATN in at-risk patients?", "Correct electrolytes, hydrate and avoid nephrotoxins", ["NSAIDs, fluids and contrast", "Fluid restriction, diuretics and contrast", "Antibiotics, steroids and dialysis"], "These are the deck's prevention steps.", 0)
      ],
      apply: [
        q("An oliguric ATN patient has hemoglobin 7.8 and no symptoms. What do you do?", "Watch; transfuse only if symptomatic", ["Transfuse 3 units now", "Start EPO and iron infusion today", "Start dialysis"], "Transfusion adds volume and heart failure risk.", 1),
        q("A patient on day 4 of ATN has crackles despite a furosemide drip and K+ 6.9 despite treatment. What is indicated?", "Hemodialysis", ["More IV fluid", "Stop the diuretic and wait", "Contrast CT"], "Refractory overload and hyperkalemia need dialysis.", 1),
        q("Which patient is at highest risk of ATN during cardiac surgery?", "A 75-year-old diabetic with CKD 3", ["A 40-year-old with normal kidneys", "A 25-year-old athlete", "A 50-year-old with well-controlled hypertension and normal GFR"], "Age, diabetes and CKD raise risk (standard teaching).", 0),
        q("An ATN survivor asks about long-term effects. What is most accurate?", "A modestly lower GFR and less ability to concentrate urine", ["Full return with no change ever", "Guaranteed dialysis for life", "Kidney cancer"], "Survivors often keep some loss.", 2)
      ]
    },
    /* ------------------------------------------------------------ 13 */
    {
      id: "13-discharge-low-vision",
      title: "13. Discharge after AKI: teaching a patient with low vision",
      description: "Practice clinical care and identify barriers to effective treatment by adapting AKI discharge teaching for a patient with low vision.",
      cards: [
        { title: "Discharge after AKI", highYield: true, html:
          "<ul><li>eGFR must <b>improve substantially</b> before discharge; it may not reach baseline</li><li><b>Chemistry panel 3-5 days after discharge</b> to confirm recovery</li><li>Ordered by the <b>hospital provider</b>, result sent to the <b>PCP</b></li></ul>" },
        { title: "Adapting teaching: Marisol", highYield: true, html:
          "<p>27-year-old, type 1 DM, <b>low vision</b> from diabetic retinopathy, AKI from a N/V illness; she cannot read the handout.</p>" +
          "<ul><li>Explain <b>verbally</b>; offer <b>large print, audio or a phone-readable</b> version (standard teaching)</li><li>Use <b>teach-back</b>: \"I want to make sure I explained this clearly. How will you get your blood test, and who will you call if you can't get there?\"</li><li>Confirm <b>who orders and reviews</b> the repeat labs and <b>how results reach her</b></li><li>Review <b>medication changes and return precautions</b> in the same accessible format</li></ul>" +
          "<div class=\"callout\">Barrier → fix: can't read → accessible format; can't get to lab → transport plan; unclear ownership → name who orders and follows up.</div>" }
      ],
      test: [
        q("When is a chemistry panel usually drawn after discharge for AKI?", "3-5 days after discharge", ["The next morning", "In 3 months", "Only if symptomatic"], "That checks that recovery is on track.", 0),
        q("Who orders the post-discharge labs?", "The hospital provider", ["The patient", "The pharmacist", "No one"], "The inpatient provider orders and sends results to the PCP.", 0),
        q("What is teach-back?", "Asking the patient to explain the plan in their own words", ["Giving a longer handout", "Teaching the family only", "Asking if they have questions"], "It shows what the patient actually understood.", 1),
        q("Does eGFR need to be fully back to baseline before discharge?", "No, it needs substantial improvement", ["Yes, always", "It is never checked", "Only for diabetics"], "Substantial improvement is enough.", 0)
      ],
      apply: [
        q("A patient with low vision cannot read the AKI discharge sheet. What is the best response?", "Explain verbally, give an accessible format and use teach-back", ["Give the same sheet and move on", "Delay discharge until she can read", "Tell her to ask a pharmacist"], "Accessible teaching plus teach-back closes the gap.", 1),
        q("Which question best checks that Marisol will get her follow-up labs?", "How will you get your blood test, and who will you call if you can't get there?", ["Do you understand?", "Do you have any questions?", "Did you read the handout?"], "Open questions reveal barriers.", 1),
        q("Besides the lab plan, what else should be reviewed in an accessible format?", "Medication changes and return precautions", ["Her billing codes", "The FeNa formula", "Her family history"], "Med changes and warning signs keep her safe.", 1)
      ]
    },
    /* ------------------------------------------------------------ 14 */
    {
      id: "14-urgent-dialysis",
      title: "14. Indications for urgent hemodialysis",
      description: "List the indications for urgent HD and be able to recognize these if given a clinical scenario.",
      cards: [
        { title: "Urgent HD: unresponsive to medical management", highYield: true, html:
          "<table><tr><th>Volume overload</th><td>Not fixed by a <b>Lasix drip</b></td></tr>" +
          "<tr><th>Hyperkalemia</th><td>Not fixed by <b>multiple meds</b></td></tr>" +
          "<tr><th>Metabolic acidosis</th><td>Not fixed by a <b>bicarbonate infusion</b></td></tr>" +
          "<tr><th>Uremia</th><td><b>Pericarditis, confusion, coma, seizures, coagulopathy, N/V, GI bleed</b></td></tr></table>" +
          "<div class=\"callout\"><b>AEIOU</b> (standard teaching): Acidosis, Electrolytes (K+), Ingestion/intoxication, Overload, Uremia. Key phrase on the exam: <b>\"despite\" or \"unresponsive to\"</b> medical treatment.</div>" },
        { title: "Numbers behind it", html:
          "<ul><li><b>Hyperkalemia</b> is the electrolyte most likely to kill; life-threatening <b>&gt; 5.5</b></li><li>BUN rises <b>10-20 mg/dL/day</b>; uremic symptoms usually at <b>BUN &gt; 80</b></li><li>Bicarb drops to 17-18; well tolerated while <b>&gt; 15</b></li><li>Deadly three: <b>volume overload, metabolic acidosis, hyperkalemia</b></li><li>Other uremic complications: coagulopathy, pericarditis, N/V, encephalopathy to coma, seizures, drug toxicity, severe itching</li></ul>" }
      ],
      test: [
        q("Volume overload needs urgent HD when it does not respond to:", "A Lasix drip", ["One oral furosemide dose", "Fluid restriction for an hour", "Leg elevation"], "Dialysis is for overload despite maximal diuresis.", 0),
        q("Hyperkalemia needs urgent HD when it does not respond to:", "Multiple medications", ["A single repeat lab", "A low-K diet for one meal", "Oral water"], "Refractory hyperkalemia is an indication.", 0),
        q("Which uremic finding is an urgent HD indication?", "Pericarditis", ["Mild fatigue", "Dry skin", "A BUN of 30"], "Uremic pericarditis needs dialysis.", 0),
        q("Which electrolyte abnormality is most likely to kill in AKI?", "Hyperkalemia", ["Hyponatremia", "Hypocalcemia", "Hypophosphatemia"], "High K causes fatal arrhythmias.", 1),
        q("Above what BUN do most patients develop uremic symptoms?", "80 mg/dL", ["20 mg/dL", "40 mg/dL", "200 mg/dL"], "The deck uses BUN over 80.", 1),
        q("Metabolic acidosis is well tolerated while bicarbonate stays above:", "15 mEq/L", ["22 mEq/L", "26 mEq/L", "5 mEq/L"], "Mild acidosis above 15 is tolerated.", 1)
      ],
      apply: [
        q("A patient with AKI has K+ 7.0 and widened QRS despite calcium, insulin/glucose, albuterol and a binder. Next step?", "Urgent hemodialysis", ["Recheck in the morning", "Add an ACE inhibitor", "Give IV fluids only"], "Hyperkalemia unresponsive to multiple meds needs HD.", 0),
        q("A patient with AKI has bicarbonate 9 and pH 7.08 despite a bicarbonate infusion. Next step?", "Urgent hemodialysis", ["More oral water", "Observation", "Start a loop diuretic only"], "Refractory acidosis is an HD indication.", 0),
        q("A patient with AKI and BUN 128 is confused with a pericardial friction rub. What is indicated?", "Urgent hemodialysis", ["Renal ultrasound only", "NSAID for the pericarditis", "Discharge"], "Uremic encephalopathy and pericarditis need HD.", 0),
        q("A patient with AKI has bicarbonate 18, K+ 5.1, no overload and BUN 45. Is urgent HD needed?", "No, none of the urgent indications are present", ["Yes, any AKI needs HD", "Yes, because bicarbonate is below 22", "Yes, because K+ is above 5"], "These values are below the urgent thresholds.", 1),
        q("A patient with AKI has rising oxygen needs and crackles despite a furosemide infusion. What is indicated?", "Urgent hemodialysis", ["A fluid bolus", "Stop all diuretics", "Thiazide alone"], "Overload unresponsive to diuretics needs dialysis.", 0)
      ]
    }
  ];
})();
