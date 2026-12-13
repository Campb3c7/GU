/* AKI & CKD Part I (Gulczinski): normal renal physiology, slide by slide. Slide text: data/slide-text-aki-part-1.js (generated).
   Pictures: images/aki1-slides/. Anything not on the slides is marked "(standard teaching)".
   Question ids "aki-part-1|s<slide>|<i>", "aki-part-1|<lo>|r|<i>": only append. */
(function () {
  "use strict";
  var S = SlideStudy.S, Q = SlideStudy.Q;

  SlideStudy.lecture({
    id: "aki-part-1",
    title: "AKI Part I: Renal physiology",
    short: "AKI Part I",
    by: "Gulczinski",
    img: "images/aki1-slides/slide-{nnn}.webp",
    los: [
      /* ---------------------------------------------------------------- 1 */
      {
        id: "lo1", label: "LO 1", title: "The glomerulus, filtration and the two arterioles",
        objective: "Describe the normal physiology of the glomerulus and its unique features that allow for ultrafiltration to take place. Know the effect on glomerular pressure and GFR if either the afferent or efferent arteriole is constricted.",
        slides: [
          S(1, "Title: AKI and CKD, Part I", {
            why: "<p>Part I is the <b>normal physiology</b> you need to understand AKI: how urine is made, where each job happens in the nephron, how the kidney protects its own blood flow, its hormone jobs, and how we measure kidney function (CrCl and eGFR). Parts II-IV build on it.</p>"
          }),
          S(2, "Elimination functions of the kidney", {
            why: "<p>The labs you trend in kidney failure are exactly the things the kidney should be clearing: <b>urea (BUN), creatinine, phosphorus and potassium</b> all rise as function falls.</p>",
            q: [
              Q("As renal function declines, which group of serum values rises?", "Urea, creatinine, phosphorus and potassium", ["Sodium, calcium, bicarbonate and glucose", "Albumin, hemoglobin, calcium and magnesium", "Bicarbonate, calcium, sodium and chloride"], "The kidney's job is to clear nitrogen wastes and extra electrolytes from the blood. Urea and creatinine are wastes, and phosphorus and potassium are excreted mainly by the kidney, so when filtration falls they accumulate. Sodium, calcium and bicarbonate tend to stay normal or fall, not rise."),
              Q("Which blood tests tell you about the kidney's ability to remove metabolic wastes?", "BUN and creatinine", ["AST and ALT", "Troponin and BNP", "TSH and free T4"], "BUN and creatinine are metabolic wastes that the kidney filters out, so their blood levels rise when filtration falls. That makes them the standard markers of kidney function. AST/ALT reflect the liver, troponin/BNP the heart, and TSH/T4 the thyroid.")
            ]
          }),
          S(3, "Urine formation: three steps", {
            why: "<p>Three steps: <b>filtration</b> (passive, driven by pressure), <b>reabsorption</b> (active, takes back what the body needs) and <b>secretion</b> (active, adds waste into the tubule).</p>",
            q: [
              Q("Which step of urine formation is passive?", "Glomerular filtration", ["Tubular reabsorption", "Tubular secretion", "Aldosterone-driven sodium uptake"], "Filtration happens because blood pressure in the glomerular capillaries pushes fluid across the filter, which needs no energy from the cells. Reabsorption and secretion require tubular cells to move substances using ATP and transporters, so they are active."),
              Q("Moving waste from the blood into the tubular fluid is called:", "Tubular secretion", ["Glomerular filtration", "Tubular reabsorption", "Countercurrent exchange"], "Secretion moves substances from the peritubular blood into the tubular fluid, adding wastes (like H+, K+ and drugs) to the urine beyond what was filtered. Filtration happens only at the glomerulus, and reabsorption goes the other way, from tubule to blood.")
            ]
          }),
          S(4, "The glomerulus: a high-pressure capillary bed", {
            pic: "<ul><li>Diagram of the glomerulus: afferent arteriole in, glomerular capillaries in Bowman's capsule, efferent arteriole out, proximal tubule leaving the capsule</li></ul>",
            why: "<p>Every other capillary bed sits between an arteriole and a venule. The glomerulus sits between <b>two arterioles</b> (both high resistance), and the <b>afferent is wider than the efferent</b>, so pressure stays high along the whole bed and pushes fluid out its entire length. That is the \"unique feature\" the objective asks about.</p>",
            q: [
              Q("What two features keep glomerular capillary pressure so high?", "It lies between two arterioles, and the afferent is wider than the efferent", ["It drains into a venule, and the efferent is wider than the afferent", "It has no basement membrane, and blood flow is slow", "It is fed by the renal vein, and drained by the peritubular capillaries"], "Most capillary beds drain into veins, but the glomerulus sits between two arterioles. Blood enters through a wider afferent arteriole and leaves through a narrower efferent one, so outflow resistance keeps pressure high along the whole bed (speaker notes). That pressure drives filtration."),
              Q("Which vessel feeds the glomerulus?", "Afferent arteriole", ["Efferent arteriole", "Peritubular capillary", "Vasa recta vein"], "\"Afferent\" means carrying toward, so the afferent arteriole brings blood into the glomerulus. The efferent arteriole carries it away to the peritubular capillaries.")
            ]
          }),
          S(5, "Bowman's capsule and the filtrate", {
            pic: "<ul><li>Labeled glomerulus: mesangial cells, Bowman's capsule, Bowman space, endothelial cells, basement membrane, epithelial cells (podocytes)</li></ul>",
            why: "<p>Fluid crosses three layers (endothelium, basement membrane, podocytes) into the <b>Bowman space</b>. What lands there is the <b>glomerular filtrate</b>.</p>",
            q: [
              Q("Filtered fluid from the glomerular capillaries first collects in the:", "Bowman space", ["Proximal tubule lumen", "Renal pelvis", "Peritubular capillaries"], "Fluid squeezed out of the glomerular capillaries passes into Bowman space, the cavity inside Bowman's capsule. From there it flows into the proximal tubule. The renal pelvis and peritubular capillaries come later or are part of the blood side."),
              Q("The portion of blood filtered into Bowman's capsule is called the:", "Glomerular filtrate", ["Tubular secretion", "Effective circulating volume", "Peritubular plasma"], "The fluid filtered into Bowman's capsule is called the glomerular filtrate (ultrafiltrate). It's essentially plasma without protein, and it becomes urine after the tubules modify it.")
            ]
          }),
          S(6, "Glomerular filtration rate", {
            why: "<p>Filtrate looks like plasma <b>minus protein</b> (too big for the basement membrane), so protein in the urine means the filter is damaged. Normal GFR is about <b>125 mL/min</b>; we estimate it with the <b>race-free 2021 CKD-EPI</b> equation (older ones: Cockcroft-Gault, MDRD, 2009 CKD-EPI with race).</p>",
            q: [
              Q("Why does normal glomerular filtrate contain almost no protein?", "Proteins are too large to cross the glomerular basement membrane", ["Proteins are reabsorbed in the collecting duct", "Proteins are destroyed by the podocytes", "Proteins are secreted back into the blood by the loop of Henle"], "The glomerular basement membrane and podocyte slits act like a size and charge filter. Large proteins like albumin can't pass, so normal filtrate is plasma without protein. When the filter is damaged, protein leaks and shows up as proteinuria."),
              Q("About how much filtrate do the kidneys form each minute?", "125 mL", ["12 mL", "500 mL", "1,200 mL"], "A normal GFR is about 125 mL of filtrate per minute, which adds up to about 180 liters a day. Almost all of it is reabsorbed, leaving only about 1-2 liters of urine."),
              Q("Which equation does the deck say we use to estimate GFR today?", "The race-free 2021 CKD-EPI equation", ["The 2009 CKD-EPI equation with race", "The MDRD equation", "The Cockcroft-Gault equation"], "The 2021 CKD-EPI equation estimates GFR from creatinine, age and sex without a race coefficient, and it's the current standard. The 2009 version included race, MDRD is older, and Cockcroft-Gault estimates creatinine clearance for drug dosing.")
            ]
          }),
          S(7, "Afferent versus efferent constriction", {
            html: "<ul><li>The filtration pressure and the GFR are regulated by the constriction and relaxation of the afferent and efferent arterioles.<ul><li>Constriction of the efferent arteriole:<ul><li>Effect on glomerular pressure? <b>↑ (blood backs up in the glomerulus)</b></li><li>Effect on GFR? <b>↑</b></li></ul></li><li>Constriction of the afferent arteriole:<ul><li>Effect on glomerular pressure? <b>↓ (less blood gets in)</b></li><li>Effect on GFR? <b>↓</b></li></ul></li></ul></li></ul><p class=\"ss-note\">The slide leaves the answers blank for class; the bold answers are standard teaching.</p>",
            why: "<p>Think of a hose: squeeze the <b>outflow</b> (efferent) and pressure inside rises, so more fluid is pushed out (GFR ↑). Squeeze the <b>inflow</b> (afferent) and less blood arrives, so pressure and GFR fall. Clinically: angiotensin II squeezes the efferent (props up GFR), so an <b>ACEi/ARB</b> lowers GFR; <b>NSAIDs</b> remove prostaglandin dilation of the afferent, which also lowers GFR (standard teaching).</p>",
            q: [
              Q("Constricting the efferent arteriole does what to glomerular pressure and GFR?", "Both rise", ["Both fall", "Pressure rises, GFR falls", "Neither changes"], "Narrowing the outflow (efferent arteriole) makes blood back up inside the glomerulus, raising capillary pressure. Higher pressure pushes more fluid across the filter, so GFR rises (standard teaching). This is how angiotensin II supports GFR when flow is low."),
              Q("Constricting the afferent arteriole does what to glomerular pressure and GFR?", "Both fall", ["Both rise", "Pressure falls, GFR rises", "Neither changes"], "Narrowing the inflow (afferent arteriole) lets less blood into the glomerulus, so capillary pressure falls and less fluid is filtered. That's how NSAIDs, which block afferent-dilating prostaglandins, can lower GFR (standard teaching)."),
              Q("An ACE inhibitor lowers GFR mainly by:", "Removing angiotensin II constriction of the efferent arteriole", ["Constricting the afferent arteriole", "Blocking prostaglandins at the afferent arteriole", "Damaging the glomerular basement membrane"], "Angiotensin II constricts the efferent arteriole, which keeps glomerular pressure up. An ACE inhibitor lowers angiotensin II, so the efferent arteriole relaxes, pressure in the glomerulus drops, and GFR falls (standard teaching). That's why creatinine may bump when ACE inhibitors are started.")
            ]
          }),
          S(8, "Peritubular capillaries", {
            pic: "<ul><li>Nephron diagram: proximal convoluted tubule, efferent arteriole, juxtaglomerular apparatus, afferent arteriole, interlobular artery and vein, distal convoluted tubule, collecting duct, peritubular capillary, loop of Henle (descending and ascending limbs), cortex and medulla</li></ul>",
            why: "<p>After the glomerulus, the efferent arteriole becomes a second, <b>low-pressure</b> capillary bed wrapped around the tubule. Low pressure favors <b>reabsorption</b> into the blood, the opposite of the glomerulus.</p>",
            q: [
              Q("The peritubular capillaries come off which vessel?", "Efferent arteriole", ["Afferent arteriole", "Renal vein", "Arcuate artery directly"], "Blood leaves the glomerulus through the efferent arteriole, which branches into the peritubular capillaries that wrap around the tubules. That's how filtered and reabsorbed substances get back into the blood."),
              Q("Why are the peritubular capillaries low pressure?", "They are adapted for reabsorption rather than filtration", ["They are adapted for filtration of protein", "They carry urine to the ureter", "They feed the glomerulus"], "After the efferent arteriole's resistance, pressure in the peritubular capillaries is low, and their plasma has extra protein left behind by filtration. Low pressure and high oncotic pull favor fluid moving into the capillaries, which is what reabsorption needs.")
            ]
          }),
          S(9, "From Bowman capsule to the tubule", {
            pic: "<ul><li>Nephron diagram: glomerular filtration, reabsorption and secretion arrows between the tubule and the peritubular capillaries</li></ul>",
            why: "<p>Once filtrate enters the tubule, traffic goes both ways: <b>reabsorption</b> (tubule → peritubular blood) and <b>secretion</b> (peritubular blood → tubule).</p>",
            q: [
              Q("In tubular reabsorption, substances move from:", "Tubular fluid into the peritubular capillaries", ["Peritubular capillaries into the tubular fluid", "Bowman space into the afferent arteriole", "The collecting duct into the glomerulus"], "Reabsorption returns needed water, salts and nutrients from the tubular fluid back into the blood of the peritubular capillaries. Movement the other way, from blood into the tubule, is secretion.")
            ]
          }),
          S(10, "What is reabsorbed and what is secreted", {
            why: "<p>Of 125 mL/min filtered, only about <b>1 mL/min</b> leaves as urine (about <b>60 mL/hr</b>); the other 124 mL is reabsorbed. Most of the kidney's energy goes to the <b>Na/K-ATPase</b> on the basolateral side, which powers sodium-linked <b>secondary active</b> transport of glucose and amino acids (speaker notes).</p>",
            q: [
              Q("Which substances does the slide list as reabsorbed passively?", "Water and urea", ["Glucose and amino acids", "Sodium and potassium", "Hydrogen and urate"], "Water and urea move passively: water follows solute gradients, and urea diffuses down its concentration gradient. Ions, glucose and amino acids need active transport by carriers and pumps."),
              Q("Which ions does the slide list as secreted into the tubule?", "H+, K+ and urate", ["Na+, Cl- and Ca2+", "Glucose and amino acids", "HCO3- and PO4"], "The tubules secrete hydrogen ions to control acid-base balance, potassium to control potassium levels, and urate to remove uric acid. Sodium, chloride and calcium are reabsorbed, and glucose and amino acids are reclaimed."),
              Q("Of 125 mL filtered each minute, about how much leaves as urine?", "1 mL", ["10 mL", "60 mL", "124 mL"], "The tubules reabsorb about 99% of the filtrate, so of 125 mL filtered each minute only about 1 mL leaves as urine. That's about 60 mL per hour, or roughly 1.5 liters a day."),
              Q("What directly powers secondary active transport of glucose in the tubule cell?", "The sodium gradient made by the basolateral Na/K-ATPase", ["ATP used by the glucose carrier itself", "Glomerular hydrostatic pressure", "ADH-driven aquaporins"], "The Na/K-ATPase on the basolateral side pumps sodium out of the cell, keeping cell sodium low. Sodium then flows into the cell from the lumen down that gradient, and the SGLT carrier drags glucose along with it. So glucose transport is powered indirectly by the sodium gradient (speaker notes).")
            ]
          })
        ],
        review: [
          Q("A drug causes strong efferent arteriole dilation. What happens to GFR?", "It falls", ["It rises", "It stays the same", "It rises, then doubles"], "The efferent arteriole's resistance keeps blood backed up in the glomerulus. Dilating it lets blood flow out easily, so glomerular pressure and filtration drop. That's the same mechanism by which ACE inhibitors lower GFR (standard teaching)."),
          Q("Which property of the glomerulus is unique in the body?", "It is a high-pressure capillary bed along its entire length", ["It is a low-pressure bed designed for reabsorption", "It is drained by a venule", "It filters protein freely"], "Most capillaries lose pressure along their length, but the glomerulus sits between two arterioles, so it stays at high pressure all the way through. That favors filtration along its entire length. Low-pressure beds like the peritubular capillaries favor reabsorption."),
          Q("A urine output of about 60 mL/hr reflects about how much of the filtrate being excreted?", "About 1 of every 125 mL", ["About half", "About 10%", "All of it"], "The kidneys filter about 125 mL per minute but reabsorb nearly all of it, so only about 1 mL per minute (about 60 mL per hour) leaves as urine. That shows how much the tubules reclaim."),
          Q("Large proteinuria most directly suggests damage to:", "The glomerular filter", ["The collecting duct", "The bladder", "The peritubular capillaries"], "Normally the glomerular filter blocks proteins because of their size and charge. Heavy proteinuria means that barrier has been damaged, as in glomerular disease. The collecting duct and bladder don't filter protein.")
        ]
      },
      /* ---------------------------------------------------------------- 2 */
      {
        id: "lo2", label: "LO 2", title: "Renal clearance, transport maximum and renal threshold",
        objective: "Define the following terms: transport maximum, renal threshold, and renal clearance.",
        slides: [
          S(11, "Renal clearance", {
            why: "<p><b>Clearance</b> = the volume of plasma completely cleared of a substance each minute. It depends on how well the glomerulus filters it and how much the tubule reabsorbs or secretes it, so every substance has its own clearance. Creatinine clearance is the one we use to dose drugs.</p>",
            q: [
              Q("Renal clearance is defined as:", "The volume of plasma completely cleared of a substance each minute", ["The maximum amount of a substance the tubule can reabsorb", "The plasma level at which a substance appears in urine", "The amount of urine made per hour"], "Clearance is the volume of plasma from which a substance is completely removed each minute. It reflects how well the kidney filters, reabsorbs and secretes that substance. The other choices describe the transport maximum, the renal threshold and urine output."),
              Q("Which clearance is used to adjust the dose of some medications?", "Creatinine clearance", ["Glucose clearance", "Urea clearance", "Sodium clearance"], "Creatinine is filtered and barely reabsorbed, so its clearance approximates GFR. Many drugs are cleared by the kidney, so creatinine clearance (for example from Cockcroft-Gault) is used to reduce their doses when kidney function is low.")
            ]
          }),
          S(12, "Transport maximum", {
            why: "<p><b>Transport maximum (Tm)</b> = the most of a substance the tubule can reabsorb per unit time. It is set by how many <b>carrier proteins</b> there are, and is normally enough to keep every \"valuable\" filtered substance.</p>",
            q: [
              Q("Transport maximum is:", "The maximum amount of a substance the tubule can reabsorb per unit time", ["The volume of plasma cleared of a substance per minute", "The plasma concentration at which a substance appears in urine", "The highest GFR the kidney can reach"], "The transport maximum is the most of a substance the tubule can reabsorb per unit time. Above it, the extra amount can't be taken back and spills into the urine. Clearance and threshold are different concepts."),
              Q("What sets the transport maximum?", "The number of carrier proteins in the tubular cells", ["The size of Bowman space", "The amount of ADH", "The renal artery pressure"], "Reabsorption depends on carrier proteins in the tubular cells. Once every carrier is busy, adding more substance can't increase reabsorption, so the number of carriers sets the ceiling.")
            ]
          }),
          S(13, "Renal threshold", {
            pic: "<ul><li>Photo of a dam with water spilling over (the threshold idea)</li></ul>",
            why: "<p>When more is filtered than the carriers can take back (above Tm), the extra <b>spills into urine</b> like water over a dam. The <b>renal threshold</b> is the plasma level where that starts. Glucose: Tm about <b>320 mg/min</b>, spills at a serum level of about <b>160 mg/dL or higher</b>.</p>",
            q: [
              Q("Renal threshold is:", "The plasma concentration at which a substance appears in the urine", ["The maximum a carrier can reabsorb per minute", "The volume of plasma cleared per minute", "The lowest GFR before dialysis"], "The renal threshold is the plasma concentration at which the filtered amount exceeds what the tubules can reabsorb, so the substance starts appearing in the urine. For glucose that's about 160-180 mg/dL."),
              Q("Glucose starts spilling into the urine at a serum level of about:", "160 mg/dL or higher", ["70 mg/dL", "100 mg/dL", "400 mg/dL"], "When blood glucose exceeds about 160 mg/dL, the amount filtered exceeds the tubule's transport maximum, and the excess spills into the urine. At normal levels all filtered glucose is reabsorbed."),
              Q("Why does glucose appear in the urine in uncontrolled diabetes?", "The filtered load exceeds the transport maximum", ["The glomerulus starts filtering protein", "Aldosterone stops glucose uptake", "The collecting duct secretes glucose"], "With very high blood glucose, more glucose is filtered than the carriers can take back. The excess stays in the tubule and spills into the urine, pulling water with it, which causes polyuria. The filter isn't damaged.")
            ]
          })
        ],
        review: [
          Q("A substance's carriers are all saturated. Which term describes that ceiling?", "Transport maximum", ["Renal threshold", "Renal clearance", "Filtration fraction"], "When every carrier is occupied, reabsorption has hit its ceiling, which is the transport maximum. The renal threshold is the plasma level at which spillover begins, and clearance is a volume of plasma."),
          Q("Glucose is found on a UA in a patient with a serum glucose of 250 mg/dL. Which concept explains it?", "The renal threshold was exceeded", ["Renal clearance of glucose is normally high", "Glucose is secreted in the proximal tubule", "The patient has a damaged glomerular filter"], "A serum glucose of 250 mg/dL is above the renal threshold of about 160 mg/dL, so more glucose is filtered than the tubules can reabsorb and it spills into the urine. Glucose isn't secreted, and the filter is intact."),
          Q("Which term is a volume of plasma per minute?", "Renal clearance", ["Transport maximum", "Renal threshold", "Osmolality"], "Clearance is measured as milliliters of plasma completely cleared of a substance each minute. Transport maximum is an amount per time, and the threshold is a plasma concentration.")
        ]
      },
      /* ---------------------------------------------------------------- 3 */
      {
        id: "lo3", label: "LO 3, 5", title: "Where it happens in the nephron, and where diuretics act",
        objective: "Recall the location within the nephron if actions are extensively detailed (all the information in a colored box from the nephron diagram), and the site of action of loop diuretics, thiazide diuretics, and aldosterone antagonists. Also: renal regulation of sodium and potassium.",
        slides: [
          S(14, "The proximal tubule", {
            pic: "<ul><li><b>Proximal tubule</b> box (blue): <i>Reabsorption:</i> Na+, Cl−, HCO3−, K+, H2O, glucose, amino acids. <i>Secretion:</i> H+, organic acids and bases</li></ul>",
            why: "<p>The proximal tubule is the <b>bulk</b> worker: about <b>65%</b> of all reabsorption and secretion. If a stem lists glucose AND amino acids AND bicarbonate AND organic acid/base secretion, it is the proximal tubule. It is the only place glucose and amino acids are taken back.</p>",
            q: [
              Q("About what share of all tubular reabsorption and secretion happens in the proximal tubule?", "65%", ["5%", "25%", "95%"], "The proximal tubule handles about 65% of all reabsorption and secretion, including nearly all glucose and amino acids and most sodium and water. That's why injury there, as in acute tubular necrosis, has such a large effect."),
              Q("A segment reabsorbs Na+, Cl−, HCO3−, K+, water, glucose and amino acids, and secretes H+ and organic acids and bases. Which segment is it?", "Proximal tubule", ["Thick ascending loop of Henle", "Early distal tubule", "Late distal tubule and collecting duct"], "Only the proximal tubule reabsorbs glucose and amino acids and secretes organic acids and bases, along with most sodium, bicarbonate and water. Those unique jobs identify it. The other segments handle salts but not glucose.")
            ]
          }),
          S(15, "Proximal tubule: water follows solute", {
            why: "<p>As solutes leave the lumen, water follows, so the proximal tubule reabsorbs <b>sodium and water in equal proportion</b> (filtrate stays the same osmolality here). It also <b>secretes organic cations and anions</b>.</p>",
            q: [
              Q("Why is a large amount of water absorbed in the proximal tubule?", "Solutes leave the lumen and water follows them", ["ADH inserts aquaporins there", "Aldosterone pulls water in", "The tubule is impermeable to solutes"], "As sodium and other solutes are pumped out of the proximal tubule, the fluid left behind becomes dilute, and water follows by osmosis through the permeable wall. That's why the proximal tubule reabsorbs salt and water in equal proportions. ADH acts in the collecting duct.")
            ]
          }),
          S(16, "Proximal tubule: secreting drugs and organic wastes", {
            why: "<p>Protein-bound drugs (<b>penicillin, aspirin, morphine</b>) barely filter, so the proximal tubule must <b>secrete</b> them, along with organic wastes like <b>urate and oxalate</b>.</p>",
            q: [
              Q("Why must penicillin, aspirin and morphine be secreted by the proximal tubule?", "They are heavily protein bound and are not freely filtered", ["They are too small to filter", "They are reabsorbed in the loop", "They are made in the tubule"], "These drugs are mostly bound to plasma proteins, which are too large to filter at the glomerulus. The proximal tubule has transporters that pull them out of the peritubular blood and secrete them into the urine, which is their main route out."),
              Q("Which segment secretes urate and oxalate?", "Proximal tubule", ["Thin descending loop", "Early distal tubule", "Collecting duct principal cells"], "The proximal tubule has transporters for organic anions like urate and oxalate, end products of metabolism, and secretes them into the tubule. Other segments don't do this.")
            ]
          }),
          S(17, "The loop of Henle: three segments", {
            why: "<p><b>Descending</b> = water out. <b>Thin ascending</b> = solutes out, no water. <b>Thick ascending</b> = heavy active Na, K, Cl reabsorption plus passive Ca and Mg. Memory hook: \"descending drinks, ascending salts\" (standard teaching).</p>",
            q: [
              Q("Which loop segment is highly permeable to water?", "Thin descending segment", ["Thin ascending segment", "Thick ascending segment", "Early distal tubule"], "The thin descending limb is very permeable to water, so water leaves it into the salty medulla. That concentrates the filtrate as it descends. The ascending limb is impermeable to water."),
              Q("Which loop segment does heavy active reabsorption of Na, K and Cl, with passive Ca and Mg?", "Thick ascending segment", ["Thin descending segment", "Thin ascending segment", "Proximal tubule"], "The thick ascending limb actively pumps sodium, potassium and chloride out through the Na/K/2Cl cotransporter, and the resulting positive charge in the lumen drives calcium and magnesium out passively. It's the loop's salt pump.")
            ]
          }),
          S(18, "Loop diuretics act on the thick ascending limb", {
            why: "<p>The loop as a whole takes back <b>more salt than water</b> (the proximal tubule takes equal amounts). Loop diuretics block the <b>Na/K/2Cl cotransporter</b> in the thick ascending limb: <b>furosemide (Lasix), torsemide (Demadex), bumetanide (Bumex)</b>.</p>",
            q: [
              Q("Where do loop diuretics act?", "Thick ascending loop of Henle", ["Proximal tubule", "Early distal convoluted tubule", "Cortical collecting duct"], "Loop diuretics block the Na/K/2Cl cotransporter in the thick ascending limb. Because that segment reabsorbs a large share of filtered sodium, blocking it causes a powerful diuresis."),
              Q("Which transporter do loop diuretics inhibit?", "Na/K/2Cl cotransporter", ["NaCl cotransporter", "Epithelial sodium channel", "Sodium-glucose cotransporter"], "Loop diuretics like furosemide block the Na/K/2Cl cotransporter in the thick ascending limb. The NaCl cotransporter is the thiazide target, ENaC is blocked by amiloride, and SGLT2 inhibitors act on glucose transport."),
              Q("What is the brand name of bumetanide?", "Bumex", ["Lasix", "Demadex", "Aldactone"], "Bumetanide is sold as Bumex. Lasix is furosemide, Demadex is torsemide, and Aldactone is spironolactone.")
            ]
          }),
          S(19, "Descending limb: filtrate is most concentrated at the elbow", {
            pic: "<ul><li>Nephron with colored boxes: Proximal tubule (Na+, Cl−, HCO3−, K+, H2O, glucose, amino acids reabsorbed; H+, organic acids and bases secreted); <b>Thin descending loop of Henle</b>: reabsorption of H2O; <b>Thick ascending loop of Henle</b>: reabsorption of Na+, Cl−, K+, Ca++, HCO3−, Mg++; secretion of H+</li></ul>",
            why: "<p>Water leaves the descending limb into the salty medullary interstitium, so filtrate osmolality peaks at the <b>bend (elbow)</b> of the loop.</p>",
            q: [
              Q("Where is the osmolality of the filtrate highest?", "At the elbow of the loop of Henle", ["In Bowman space", "At the start of the proximal tubule", "In the early distal tubule"], "As filtrate travels down the descending limb, water keeps leaving into the salty medulla. So solutes are most concentrated at the bottom of the loop, the elbow. Bowman space and the early tubule have plasma-like osmolality."),
              Q("A segment's only listed job is reabsorbing water. Which segment is it?", "Thin descending loop of Henle", ["Thin ascending loop of Henle", "Proximal tubule", "Early distal tubule"], "The thin descending limb's main job is letting water out into the medulla. It doesn't actively pump salts. The other segments reabsorb solutes.")
            ]
          }),
          S(20, "Ascending limb: the diluting segment", {
            pic: "<ul><li><b>Thick ascending loop of Henle</b> box (circled): <i>Reabsorption:</i> Na+, Cl−, K+, Ca++, HCO3−, Mg++. <i>Secretion:</i> H+</li></ul>",
            why: "<p>The ascending limb is <b>impermeable to water</b>, so salt leaves and water stays behind: the filtrate gets more dilute. That is how the body can excrete free water, which is why the loop is called the <b>diluting segment</b>.</p>",
            q: [
              Q("A segment reabsorbs Na+, Cl−, K+, Ca++, HCO3− and Mg++ and secretes H+. Which segment is it?", "Thick ascending loop of Henle", ["Early distal tubule", "Proximal tubule", "Late distal tubule and collecting duct"], "The thick ascending limb reabsorbs sodium, chloride and potassium actively and calcium and magnesium passively, and also handles bicarbonate and hydrogen. There's no glucose, which is reabsorbed only in the proximal tubule."),
              Q("Why does filtrate become more dilute in the ascending limb?", "Solutes are reabsorbed but water cannot follow", ["Water is added by secretion", "ADH removes solutes", "Aldosterone pulls water out"], "The ascending limb pumps salts out but is impermeable to water, so water stays behind. Removing solute without water makes the filtrate more and more dilute. That's what allows the body to excrete free water."),
              Q("Which part of the nephron is called the diluting segment?", "The loop of Henle", ["The proximal tubule", "The collecting duct", "Bowman's capsule"], "The ascending loop removes salt without water, making the filtrate dilute, which is why the loop is called the diluting segment. That lets the body get rid of excess water.")
            ]
          }),
          S(21, "Early distal tubule and thiazides", {
            pic: "<ul><li><b>Early distal tubule</b> box (pink, circled): <i>Reabsorption:</i> Na+, Cl−, Ca++, Mg++</li><li><b>Late distal tubule and collecting duct</b> box (green): Principal cells, <i>Reabsorption:</i> Na+Cl−; <i>Secretion:</i> K+; ADH-mediated H2O reabsorption. Intercalated cells, <i>Reabsorption:</i> HCO3−, K+; <i>Secretion:</i> H+</li></ul>",
            why: "<p>The DCT takes back only about <b>5%</b> of filtered NaCl. Calcium is <b>actively</b> reabsorbed here under <b>PTH</b> control. <b>Thiazides</b> block NaCl reabsorption in the DCT (hydrochlorothiazide, chlorthalidone; standard teaching), which is why thiazides lower urine calcium.</p>",
            q: [
              Q("A segment reabsorbs only Na+, Cl−, Ca++ and Mg++. Which segment is it?", "Early distal tubule", ["Thick ascending loop of Henle", "Proximal tubule", "Late distal tubule and collecting duct"], "The early distal tubule reabsorbs sodium and chloride through the thiazide-sensitive cotransporter, plus calcium (regulated by PTH) and magnesium. It doesn't handle potassium, glucose or bicarbonate in the deck's box."),
              Q("Where do thiazide diuretics act?", "Distal convoluted tubule", ["Thick ascending loop of Henle", "Proximal tubule", "Thin descending loop"], "Thiazides block the NaCl cotransporter in the distal convoluted tubule. Because only about 5% of sodium is reabsorbed there, they cause a milder diuresis than loop diuretics."),
              Q("Which hormone largely regulates active calcium reabsorption in the early distal tubule?", "Parathyroid hormone", ["Aldosterone", "ADH", "Erythropoietin"], "Parathyroid hormone increases calcium reabsorption in the early distal tubule, helping raise blood calcium. Aldosterone handles sodium and potassium, and ADH handles water."),
              Q("About what share of filtered NaCl is reabsorbed in the DCT?", "5%", ["25%", "50%", "65%"], "By the time filtrate reaches the DCT, most sodium has already been reabsorbed, so only about 5% is taken back there. That's why thiazides, which act there, are weaker diuretics than loop diuretics.")
            ]
          }),
          S(22, "Late distal tubule and collecting duct: aldosterone", {
            pic: "<ul><li><b>Late distal tubule and collecting duct</b> box (green, circled): <b>Principal cells</b>, <i>Reabsorption:</i> Na+Cl−; <i>Secretion:</i> K+; ADH-mediated H2O reabsorption. <b>Intercalated cells</b>, <i>Reabsorption:</i> HCO3−, K+; <i>Secretion:</i> H+</li></ul>",
            why: "<p>This is where <b>aldosterone</b> acts (Na in, K out) and the <b>major site of potassium regulation</b>. So aldosterone antagonists (<b>spironolactone/Aldactone, eplerenone/Inspra</b>; standard teaching) act here and are potassium-sparing. The giveaway words in a stem: principal cells, intercalated cells, ADH-mediated water.</p>",
            q: [
              Q("A segment has principal cells (NaCl reabsorption, K+ secretion, ADH-mediated water reabsorption) and intercalated cells (HCO3− and K+ reabsorption, H+ secretion). Which segment is it?", "Late distal tubule and collecting duct", ["Early distal tubule", "Thick ascending loop of Henle", "Proximal tubule"], "Principal and intercalated cells are found only in the late distal tubule and collecting duct. Principal cells handle sodium, potassium and water under aldosterone and ADH, and intercalated cells handle acid-base."),
              Q("Where do aldosterone antagonists act?", "Late distal tubule and cortical collecting duct", ["Thick ascending loop of Henle", "Early distal tubule", "Proximal tubule"], "Aldosterone acts on the principal cells of the late distal tubule and cortical collecting duct to reabsorb sodium and secrete potassium. Drugs like spironolactone block it there, which is why they can raise potassium."),
              Q("What is the major site of potassium regulation by the kidney?", "Late distal tubule and cortical collecting tubule", ["Proximal tubule", "Thin descending loop", "Bowman's capsule"], "Potassium is fine-tuned in the late distal tubule and cortical collecting duct, where aldosterone drives its secretion. Earlier segments reabsorb most filtered potassium but don't adjust excretion to the body's needs.")
            ]
          }),
          S(23, "Summary of urine formation", {
            pic: "<ul><li>Whole-nephron diagram (reabsorption in red, secretion in green): Bowman's capsule; proximal convoluted tubule reabsorbs glucose, amino acids, water, salts and secretes drugs and poisons; descending loop loses water; ascending loop reabsorbs salts; distal convoluted tubule reabsorbs salt, calcium, salt and water and secretes potassium and hydrogen ions; urea; collecting duct reabsorbs water</li></ul>",
            why: "<p>One picture to hold: <b>PCT</b> takes back nutrients and most salt/water and secretes drugs; <b>descending</b> loses water; <b>ascending</b> loses salt; <b>DCT</b> takes salt and calcium and secretes K+ and H+; <b>collecting duct</b> takes water (with ADH).</p>",
            q: [
              Q("On the summary diagram, where are drugs and poisons secreted?", "Proximal convoluted tubule", ["Collecting duct", "Descending loop of Henle", "Ascending loop of Henle"], "The proximal tubule secretes drugs and toxins, many of which are protein bound and not filtered. That's shown on the summary diagram. The collecting duct and loop don't secrete drugs."),
              Q("On the summary diagram, where are potassium and hydrogen ions secreted?", "Distal convoluted tubule", ["Proximal convoluted tubule", "Descending loop of Henle", "Bowman's capsule"], "The distal tubule secretes potassium and hydrogen ions, under the control of aldosterone, to regulate potassium and acid-base balance. That's where the summary diagram shows them.")
            ]
          }),
          S(24, "Serum osmolality and ADH", {
            pic: "<ul><li>Diagram: hypothalamus neurosecretory cells → hormone → posterior pituitary → blood vessel; oxytocin (uterine muscles, mammary glands) and ADH (kidney tubules); anterior pituitary</li></ul>",
            why: "<p>Serum osmolality is basically \"how salty is the blood\" since <b>sodium</b> is the main extracellular cation. Brain <b>osmoreceptors</b> sense it and adjust <b>ADH (vasopressin)</b> from the <b>posterior pituitary</b>.</p>",
            q: [
              Q("Serum osmolality is mostly driven by which ion?", "Sodium", ["Potassium", "Calcium", "Chloride"], "Sodium is the main cation outside cells, so it accounts for most of the solutes in plasma and sets serum osmolality. That's why serum sodium and osmolality usually move together."),
              Q("ADH is released from the:", "Posterior pituitary", ["Anterior pituitary", "Adrenal cortex", "Juxtaglomerular cells"], "ADH is made in the hypothalamus and released from the posterior pituitary when osmoreceptors sense rising osmolality. The anterior pituitary releases other hormones, and the adrenal cortex releases aldosterone.")
            ]
          }),
          S(25, "What triggers ADH", {
            pic: "<ul><li>Flowchart: hyperosmolarity, decreased atrial receptor firing, angiotensin II and sympathetic stimulation → hypothalamus → posterior pituitary → vasopressin. V1 → blood vessels (constriction) → increased systemic vascular resistance. V2 → kidneys (fluid reabsorption) → increased blood volume. Both → increased arterial pressure</li></ul>",
            why: "<p>ADH rises with <b>high serum osmolality</b>, but <b>low effective circulating volume</b> also releases it <b>no matter what the osmolality is</b>. That is why volume-depleted or heart failure patients hold onto water and get hyponatremic. V1 = vessels, V2 = kidney.</p>",
            q: [
              Q("Besides rising serum osmolality, what else triggers ADH release regardless of osmolality?", "Low effective circulating volume", ["High serum calcium", "Low serum potassium", "High urine sodium"], "When the effective circulating volume falls, the body prioritizes volume over osmolality and releases ADH to hold onto water, even if osmolality is normal or low. That's how hyponatremia develops in heart failure and volume depletion."),
              Q("Which vasopressin receptor causes water reabsorption in the kidney?", "V2", ["V1", "Alpha-1", "AT1"], "V2 receptors in the collecting duct insert aquaporins and cause water reabsorption. V1 receptors constrict blood vessels. Alpha-1 and AT1 are adrenergic and angiotensin receptors.")
            ]
          }),
          S(26, "ADH inserts aquaporin 2", {
            pic: "<ul><li>\"ADH acts on kidney\": left panel, no ADH present, the cortical collecting duct is NOT permeable to water, and a large volume of dilute urine is produced. Right panel, ADH is present, making the cortical collecting duct permeable to water; a small volume of concentrated urine is produced</li></ul>",
            why: "<p>ADH puts <b>aquaporin 2</b> channels into the collecting duct, letting free water back in: <b>urine osmolality ↑, serum osmolality ↓</b>. No ADH = lots of dilute urine.</p>",
            q: [
              Q("What does ADH insert into the collecting duct cells?", "Aquaporin 2 channels", ["Na/K/2Cl cotransporters", "Epithelial sodium channels", "Glucose carriers"], "ADH binds V2 receptors and inserts aquaporin 2 water channels into the collecting duct cells, letting water leave the tubule. The other transporters handle sodium or glucose."),
              Q("When ADH acts, what happens to urine and serum osmolality?", "Urine osmolality rises and serum osmolality falls", ["Both rise", "Both fall", "Urine osmolality falls and serum osmolality rises"], "ADH lets water leave the collecting duct and return to the blood. Removing water from the urine concentrates it (urine osmolality rises), and adding water to the blood dilutes it (serum osmolality falls)."),
              Q("With no ADH present, the collecting duct makes:", "A large volume of dilute urine", ["A small volume of concentrated urine", "No urine at all", "Urine full of protein"], "Without ADH the collecting duct has no aquaporins and stays impermeable to water. Water stays in the tubule, so the kidneys make a large volume of dilute urine, as in diabetes insipidus.")
            ]
          }),
          S(27, "Sodium, potassium and aldosterone", {
            why: "<p>With <b>aldosterone</b>, almost all distal sodium is reabsorbed (urine becomes nearly sodium-free) and potassium is secreted. Without it, almost no distal sodium is taken back. Potassium is freely filtered, then reabsorbed and secreted under aldosterone's control.</p>",
            q: [
              Q("With aldosterone present, the distal tubular fluid's sodium is:", "Almost all reabsorbed, leaving nearly sodium-free urine", ["Almost all excreted", "Unchanged", "Converted to potassium"], "Aldosterone opens sodium channels and pumps in the distal tubule and collecting duct, so almost all the remaining sodium is reabsorbed and the urine becomes nearly sodium free. That's how the body conserves salt when volume is low."),
              Q("Without aldosterone, how much sodium does the distal tubule reabsorb?", "Virtually none", ["All of it", "About half", "Only what ADH allows"], "Without aldosterone, the sodium channels and pumps in the distal tubule aren't activated, so almost no sodium is reabsorbed there. That's why adrenal insufficiency causes salt wasting.")
            ]
          })
        ],
        review: [
          Q("Furosemide works in the same segment that reabsorbs which ions?", "Na+, Cl−, K+, Ca++, HCO3− and Mg++, and secretes H+", ["Na+, Cl−, Ca++ and Mg++ only", "Glucose, amino acids and HCO3−", "Only water"], "Furosemide acts on the thick ascending limb, which reabsorbs sodium, chloride and potassium actively, calcium and magnesium passively, and bicarbonate. That's why loop diuretics can cause low potassium, calcium and magnesium."),
          Q("Hydrochlorothiazide works in the segment whose box lists:", "Reabsorption of Na+, Cl−, Ca++ and Mg++", ["Principal and intercalated cells", "Reabsorption of glucose and amino acids", "Reabsorption of water only"], "Hydrochlorothiazide acts on the early distal tubule, whose box lists sodium, chloride, calcium and magnesium. Blocking sodium entry there actually increases calcium reabsorption, which is why thiazides lower urine calcium."),
          Q("Spironolactone causes high potassium because it blocks aldosterone at:", "The late distal tubule and collecting duct", ["The thick ascending limb", "The proximal tubule", "The thin descending limb"], "Aldosterone makes the late distal tubule and collecting duct secrete potassium. Spironolactone blocks aldosterone there, so less potassium is secreted and blood potassium rises."),
          Q("Which segment reabsorbs sodium and water in equal proportions?", "Proximal tubule", ["Loop of Henle", "Thick ascending limb", "Collecting duct without ADH"], "In the proximal tubule water follows sodium through a permeable wall, so they're reabsorbed in equal proportions and the fluid stays isotonic. The loop removes more salt than water, which dilutes the filtrate."),
          Q("A patient with low effective circulating volume and a normal serum sodium will still release:", "ADH", ["Atrial natriuretic peptide only", "No ADH until sodium rises", "Calcitriol"], "Low effective circulating volume is a strong ADH trigger even when osmolality and sodium are normal. The body holds onto water to protect blood volume.")
        ]
      },
      /* ---------------------------------------------------------------- 4 */
      {
        id: "lo4", label: "LO 4", title: "Renal blood flow: autoregulation, the JGA and prostaglandins",
        objective: "Describe the effect of sympathetic stimulation, prostaglandins, and the juxtaglomerular apparatus on renal blood flow.",
        slides: [
          S(28, "Renal blood flow", {
            why: "<p>The kidneys get <b>1000-1300 mL/min</b>, about <b>20-25% of cardiac output</b>, and almost all of it is for <b>cleaning</b> the blood, not feeding the kidney: about <b>15% to be cleaned, 5% to perfuse</b> the kidney itself. That split comes back in pre-renal AKI.</p>",
            q: [
              Q("About what share of cardiac output goes to the kidneys?", "20-25%", ["5%", "50%", "75%"], "The kidneys receive about 1000-1300 mL of blood per minute, roughly 20-25% of cardiac output, even though they weigh less than 1% of the body. That large flow is what lets them filter about 125 mL of plasma a minute."),
              Q("Why do the kidneys receive so much blood flow?", "To keep GFR high enough to remove wastes", ["Because kidney tissue has a very high metabolic rate", "To make erythropoietin", "To warm the blood"], "The kidneys' own metabolic needs are modest; the huge blood flow exists to keep GFR high so wastes can be filtered out. That's also why any drop in flow, as in shock, quickly lowers GFR.")
            ]
          }),
          S(29, "Autoregulation", {
            pic: "<ul><li>Graph: renal blood flow (% of normal) against mean arterial pressure (mmHg); flow is flat (\"stable blood flow\") between a MAP of about 60 and 160, falling steeply below 60 and rising above 160</li></ul>",
            why: "<p>Using local hormones, the kidney holds its flow <b>steady from a MAP of about 60 to 160</b>. That protects GFR when blood pressure is high.</p>",
            q: [
              Q("Over about what mean arterial pressure range does the kidney keep its blood flow stable?", "60 to 160 mmHg", ["20 to 60 mmHg", "100 to 300 mmHg", "160 to 220 mmHg"], "Through autoregulation, the afferent arteriole constricts when pressure rises and dilates when it falls, so blood flow and GFR stay nearly constant between a MAP of about 60 and 160 mmHg. Outside that range, flow follows pressure."),
              Q("Autoregulation protects GFR mainly during:", "Significantly elevated blood pressure", ["Shock", "Severe dehydration", "Cardiac arrest"], "When blood pressure rises, the afferent arteriole constricts to keep extra pressure from reaching and damaging the glomerulus, protecting GFR. In shock, pressure falls below the range autoregulation can handle, so it can't protect the kidney.")
            ]
          }),
          S(30, "When pressure falls", {
            pic: "<ul><li>Same autoregulation graph: stable blood flow between MAP 60 and 160; below 60 flow drops steeply</li></ul>",
            why: "<p>Below the flat part of the curve (shock), renal perfusion pressure <b>falls steeply</b> and GFR drops fast. That is the setup for pre-renal AKI.</p>",
            q: [
              Q("In shock with a MAP below the autoregulation range, what happens to GFR?", "It declines rapidly", ["It stays stable", "It rises", "It rises, then stays flat"], "Below a MAP of about 60 mmHg, the afferent arteriole is already maximally dilated and can't compensate further. Blood flow and glomerular pressure then fall with blood pressure, and GFR drops quickly, which causes prerenal AKI.")
            ]
          }),
          S(31, "The juxtaglomerular complex", {
            pic: "<ul><li>Diagram of the renal corpuscle and juxtaglomerular apparatus: glomerulus, Bowman's capsule, efferent arteriole, granular juxtaglomerular cells, macula densa cells of the distal tubule, mesangial cell, afferent arteriole, proximal convoluted tubule</li></ul>",
            why: "<p>The JG apparatus is where the <b>distal tubule touches its own afferent arteriole</b>. The slide puts inactive renin in the macula densa; in standard teaching the macula densa <b>senses</b> sodium chloride and the granular JG cells of the afferent arteriole <b>store and release renin</b>.</p>",
            q: [
              Q("Where does the deck say inactive renin is stored?", "Macula densa cells in the distal tubule", ["Podocytes of Bowman's capsule", "The adrenal cortex", "Proximal tubule cells"], "The deck says the macula densa cells of the distal tubule contain high concentrations of inactive renin. In standard teaching, the macula densa senses sodium delivery, and the granular JG cells actually release renin."),
              Q("In standard teaching, which cells actually release renin?", "Granular juxtaglomerular cells of the afferent arteriole", ["Principal cells of the collecting duct", "Podocytes", "Intercalated cells"], "In standard teaching, the macula densa cells sense distal sodium delivery and signal the neighboring granular juxtaglomerular cells in the afferent arteriole wall, which store and release renin. Podocytes and collecting duct cells don't make renin.")
            ]
          }),
          S(32, "What the JG complex monitors", {
            pic: "<ul><li>Diagram: renal perfusion pressure entering the afferent arteriole; sympathetic nerve endings and granular cells on the afferent arteriole; macula densa in the distal tubule sensing Cl−; efferent arteriole, smooth muscle cells, extraglomerular mesangial cells, glomerulus, proximal tubule</li></ul>",
            why: "<p>Three sensors: <b>afferent arteriole stretch</b>, <b>distal tubule stretch</b> (hydrostatic pressure) and <b>urine sodium</b>. The picture also shows <b>sympathetic nerve endings</b> on the afferent arteriole: sympathetic stimulation constricts it and releases renin (standard teaching).</p>",
            q: [
              Q("Which three things does the juxtaglomerular complex monitor?", "Glomerular artery stretch, distal tubule stretch and urine sodium", ["Serum potassium, calcium and pH", "Heart rate, cardiac output and SVR", "Serum osmolality, glucose and urea"], "The JG complex senses stretch of the afferent arteriole (blood pressure), stretch of the distal tubule (flow) and the sodium reaching the macula densa. A drop in any of these signals low perfusion and triggers renin release."),
              Q("What does sympathetic stimulation do to renal blood flow?", "Constricts the afferent arteriole and lowers flow, and releases renin", ["Dilates the afferent arteriole and raises flow", "Has no effect on the kidney", "Dilates the efferent arteriole only"], "Sympathetic nerves constrict the afferent arteriole, which reduces renal blood flow and GFR, and they stimulate the granular cells to release renin (standard teaching). It's part of the body's response to low blood pressure.")
            ]
          }),
          S(33, "Renin starts the RAAS", {
            pic: "<ul><li>RAAS diagram: liver angiotensinogen → (renin from kidney) angiotensin I → (ACE from lung) angiotensin II → vessels vasoconstrict and adrenal gland releases aldosterone → kidney reabsorbs NaCl and H2O</li></ul>",
            why: "<p>Low GFR or low urine sodium → <b>renin</b> → angiotensin I → (ACE, lung) <b>angiotensin II</b> → vasoconstriction + <b>aldosterone</b> → sodium and water retained → blood pressure durably up.</p>",
            q: [
              Q("What makes the juxtaglomerular complex release renin?", "A fall in GFR or a fall in urine sodium", ["A rise in serum potassium", "A rise in blood pressure", "High urine sodium"], "Less filtration or less sodium reaching the macula densa signals that the kidney isn't being perfused well. Renin is released to start the RAAS, which raises blood pressure and restores perfusion. High blood pressure suppresses renin."),
              Q("Where is angiotensin I converted to angiotensin II?", "The lung, by ACE", ["The liver, by renin", "The adrenal gland, by aldosterone", "The kidney, by ADH"], "Angiotensin-converting enzyme, found mainly in the lungs' blood vessels, converts angiotensin I to angiotensin II. Renin converts angiotensinogen (from the liver) to angiotensin I. ACE inhibitors block this step."),
              Q("How does aldosterone raise blood pressure?", "It makes the kidney reabsorb sodium and water", ["It constricts arteries directly", "It increases heart rate", "It releases ADH"], "Aldosterone acts on the late distal tubule and collecting duct to reabsorb sodium, and water follows. That expands blood volume and raises blood pressure. It doesn't directly constrict arteries; angiotensin II does that.")
            ]
          }),
          S(34, "Prostaglandins and NSAIDs", {
            why: "<p>Normally prostaglandins are quiet, but they <b>protect the kidney against vasoconstriction</b> from the sympathetic system and angiotensin II by dilating the afferent arteriole. Block them with an <b>NSAID</b> in a patient who depends on them and renal blood flow and GFR fall: <b>AKI</b>.</p>",
            q: [
              Q("What do prostaglandins do for the kidney?", "Protect it against sympathetic and angiotensin II vasoconstriction", ["Constrict the afferent arteriole", "Release renin", "Reabsorb sodium in the loop"], "Prostaglandins dilate the afferent arteriole, counteracting the constriction caused by the sympathetic system and angiotensin II. This keeps blood flowing to the glomerulus when the body is under stress, such as in volume depletion or heart failure."),
              Q("How can NSAIDs cause AKI?", "They block prostaglandins, lowering renal blood flow and GFR", ["They constrict the efferent arteriole", "They block ADH", "They directly crystallize in the tubules"], "When renal blood flow is threatened, prostaglandins keep the afferent arteriole open. NSAIDs block prostaglandin synthesis, so the afferent arteriole constricts, blood flow and GFR fall, and AKI can result, especially in volume-depleted or heart failure patients.")
            ]
          }),
          S(35, "High glucose or protein raises GFR", {
            why: "<p>High glucose or protein keeps water in the filtrate (osmotic diuresis), so <b>less sodium reaches the distal tubule</b>; the macula densa reads that as low flow and <b>raises GFR</b>. That is why uncontrolled diabetics can have a <b>supra-physiologic GFR</b> (hyperfiltration).</p>",
            q: [
              Q("Why can a patient with uncontrolled diabetes have a supra-physiologic GFR?", "Osmotic diuresis lowers distal sodium delivery, which raises GFR", ["High glucose constricts the efferent arteriole directly", "Glucose damages the glomerular filter", "Insulin dilates the renal artery"], "High glucose in the filtrate holds water in the tubule (osmotic diuresis), diluting the sodium that reaches the macula densa. The macula densa reads low sodium as low filtration and dilates the afferent arteriole, raising GFR above normal.")
            ]
          })
        ],
        review: [
          Q("A patient on ibuprofen with heart failure develops AKI. Which normal protective mechanism was lost?", "Prostaglandin dilation of the afferent arteriole", ["Angiotensin II constriction of the efferent arteriole", "ADH release", "Erythropoietin production"], "In heart failure, renal flow depends on prostaglandins dilating the afferent arteriole against strong vasoconstrictor signals. Ibuprofen blocks prostaglandins, so the afferent arteriole clamps down, GFR falls and AKI develops."),
          Q("Which pair of changes would lower GFR the most?", "Afferent constriction plus efferent dilation", ["Afferent dilation plus efferent constriction", "Afferent dilation alone", "Efferent constriction alone"], "Constricting the afferent arteriole lets less blood into the glomerulus, and dilating the efferent arteriole lets blood out more easily. Both lower glomerular pressure, so together they drop GFR the most (standard teaching)."),
          Q("During heavy sympathetic stimulation, renal blood flow:", "Falls", ["Rises", "Stays exactly the same", "Rises only at night"], "Heavy sympathetic stimulation constricts the afferent arterioles, cutting renal blood flow so blood can go to the heart, brain and muscles (standard teaching). That's why stress, shock and pressors can reduce kidney perfusion."),
          Q("The JG complex senses low urine sodium. What happens next?", "Renin is released, starting the RAAS", ["ADH secretion stops", "Erythropoietin falls", "Prostaglandins are blocked"], "Low sodium at the macula densa signals that the kidney may be underperfused. The JG complex responds by releasing renin, starting the RAAS to raise blood pressure and restore filtration.")
        ]
      },
      /* ---------------------------------------------------------------- 5 */
      {
        id: "lo5", label: "LO 5", title: "pH, urea, creatinine, uric acid and drugs",
        objective: "Briefly review the renal regulation of sodium, potassium, pH, and uric acid.",
        slides: [
          S(36, "Renal regulation of pH", {
            why: "<p>The kidneys keep pH by <b>conserving bicarbonate and excreting H+</b>. Only the kidney can actually remove H+ from the body. It needs urine buffers to carry it: <b>bicarbonate, phosphate (HPO4 2−) and ammonia (NH3)</b>.</p>",
            q: [
              Q("Which organ is the only one that can eliminate hydrogen ions from the body?", "The kidneys", ["The lungs", "The liver", "The blood buffers"], "Blood buffers only bind acid temporarily, and the lungs can only remove CO2, not fixed acids. Only the kidneys can actually excrete hydrogen ions from the body and regenerate bicarbonate."),
              Q("What are the three major urine buffers?", "Bicarbonate, phosphate and ammonia", ["Albumin, hemoglobin and globulin", "Sodium, potassium and chloride", "Urea, creatinine and uric acid"], "Hydrogen ions can't be excreted in large amounts as free acid because urine would become too acidic. Bicarbonate, phosphate and ammonia bind them, letting the kidney excrete large amounts of acid safely.")
            ]
          }),
          S(37, "Bicarbonate and the slow kidney", {
            why: "<p>CO2 + H2O ⇌ H2CO3 ⇌ H+ + HCO3−. The lungs blow off the CO2 and the kidney regenerates the bicarbonate. Each day the kidney makes a <b>set amount</b> of bicarbonate and is <b>slow to adjust</b>, which is why renal compensation takes days.</p>",
            q: [
              Q("How quickly do the kidneys adjust their daily bicarbonate production?", "Slowly", ["Within seconds", "Within a minute", "They never adjust it"], "The kidneys make a set amount of bicarbonate each day and change it slowly, over days. That's why renal compensation for acid-base problems takes days, while the lungs compensate within minutes to hours."),
              Q("When bicarbonate buffers acid, the CO2 formed is removed by the:", "Lungs", ["Kidneys", "Liver", "Skin"], "When bicarbonate buffers acid, it forms carbonic acid, which breaks down to water and CO2. The lungs then exhale the CO2, while the kidneys regenerate the bicarbonate that was used up.")
            ]
          }),
          S(38, "Ammonia and urea", {
            why: "<p>Protein breakdown makes <b>ammonia</b>; the <b>liver</b> converts it to safer <b>urea</b>, which travels as <b>BUN</b> and is excreted by the kidney. If nitrogen wastes build up, they cause <b>encephalopathy</b>.</p>",
            q: [
              Q("Which organ converts ammonia to urea?", "Liver", ["Kidney", "Lung", "Muscle"], "Protein breakdown produces ammonia, which is toxic. The liver converts it into urea, a much safer compound that travels in the blood as BUN and is excreted by the kidneys."),
              Q("What happens if nitrogenous wastes are not excreted?", "They build up and can cause encephalopathy", ["They are stored in bone", "They lower the BUN", "They cause hypokalemia only"], "When the kidneys can't excrete nitrogen wastes, they build up in the blood and affect the brain, causing uremic encephalopathy with confusion and drowsiness. They aren't stored in bone and don't lower the BUN.")
            ]
          }),
          S(39, "BUN and creatinine", {
            why: "<p>Acidosis lasting <b>more than 24-48 hours</b> speeds ammonia production and worsens encephalopathy. Creatinine comes from <b>muscle</b>, so frail elderly patients often have a <b>very low creatinine</b> that hides poor function. The slide says creatinine is secreted in the distal tubule; slide 51 (and standard teaching) puts that secretion in the <b>proximal</b> tubule.</p>",
            q: [
              Q("Metabolic acidosis lasting more than 24-48 hours worsens encephalopathy by:", "Speeding up ammonia production", ["Lowering the BUN", "Raising serum sodium", "Blocking erythropoietin"], "Long-standing metabolic acidosis makes the kidney produce more ammonia to buffer the acid. When the kidneys can't excrete it, that extra ammonia worsens encephalopathy."),
              Q("Why might a frail 90-year-old have a very low serum creatinine?", "Little muscle mass", ["Excellent kidney function", "High protein intake", "Dehydration"], "Creatinine comes from the breakdown of muscle, so a person with very little muscle makes little creatinine. A frail elderly patient may have a \"normal\" or low creatinine even with reduced kidney function, which can hide kidney disease."),
              Q("Creatinine is the end product of:", "Muscle breakdown", ["Protein digestion in the gut", "Red cell breakdown", "Purine metabolism"], "Creatinine is made from creatine, a molecule muscles use for energy, which breaks down at a fairly steady rate. That's why creatinine levels depend on muscle mass. It doesn't come from red cells or purines.")
            ]
          }),
          S(40, "Uric acid", {
            why: "<p>Uric acid comes from <b>purines</b> (adenine, guanine). It is filtered, then reabsorbed and secreted in the <b>proximal tubule</b>. Too much in the blood = <b>gout</b>; too much in the urine = <b>stones</b>. High cell turnover (<b>malignancy, chemotherapy</b>) raises production.</p>",
            q: [
              Q("Uric acid is a product of:", "Purine metabolism", ["Muscle breakdown", "Heme breakdown", "Fat metabolism"], "Uric acid is the end product of breaking down purines (adenine and guanine) from DNA and RNA. That's why conditions with high cell turnover, like cancer treatment, raise uric acid."),
              Q("Where is uric acid reabsorbed and secreted?", "Proximal tubule", ["Collecting duct", "Thin descending loop", "Bladder"], "Uric acid is filtered and then both reabsorbed and secreted in the proximal tubule, which keeps its blood level fairly constant. The collecting duct and loop don't handle urate."),
              Q("Which situation increases uric acid production?", "Chemotherapy for a malignancy", ["A vegetarian diet", "Low muscle mass", "Dehydration alone"], "Chemotherapy kills large numbers of cancer cells, which release their DNA. The purines from that DNA are converted to uric acid, so production rises sharply, which can cause tumor lysis syndrome and uric acid kidney injury.")
            ]
          }),
          S(41, "Renal drug elimination", {
            why: "<p>Only <b>unbound</b> (free) drug is filtered. Many drugs are weak acids or bases, so making the urine <b>more acidic or alkaline</b> can speed their elimination, for example alkalinizing urine for aspirin overdose (standard teaching).</p>",
            q: [
              Q("Which drugs can be filtered at the glomerulus?", "Only drugs not bound to plasma proteins", ["Only protein-bound drugs", "Only lipid-soluble drugs", "All drugs equally"], "Only free drug can pass through the glomerular filter; drug bound to albumin is too large. That's why highly protein-bound drugs must be removed by tubular secretion instead."),
              Q("Why can changing urine pH speed elimination of some drugs?", "Many drugs are weak acids or bases", ["It increases GFR", "It blocks drug metabolism", "It releases drugs from protein"], "Weak acids and bases exist in charged and uncharged forms depending on pH. Changing urine pH can keep a drug in its charged form, which can't be reabsorbed through the tubule wall, so it stays in the urine and is excreted faster. That's the idea behind urine alkalinization for aspirin overdose.")
            ]
          })
        ],
        review: [
          Q("A patient has a metabolic acidosis. Which organ actually removes the excess H+ from the body?", "Kidneys", ["Lungs", "Liver", "Bone"], "Blood buffers only bind acid temporarily, and the lungs remove only CO2. The kidneys are the only organ that can excrete hydrogen ions and regenerate bicarbonate, so they are what actually corrects a metabolic acidosis."),
          Q("A patient with lymphoma starts chemotherapy. Which waste product will the kidney need to handle in larger amounts?", "Uric acid", ["Creatinine", "Bilirubin", "Ammonia from muscle"], "Chemotherapy kills lymphoma cells quickly, and their DNA breaks down into purines, which are converted to uric acid. The kidney must then excrete much more uric acid, and if it can't, uric acid can crystallize and cause AKI."),
          Q("An elderly woman's creatinine is 0.5 mg/dL. Why can that be misleading?", "Low muscle mass can hide reduced kidney function", ["It always means perfect kidney function", "It means she is dehydrated", "Creatinine is not made in elderly patients"], "Creatinine comes from muscle, so an elderly woman with little muscle makes little creatinine. Her level can look normal or low even if her GFR is reduced, so creatinine alone can hide kidney disease.")
        ]
      },
      /* ---------------------------------------------------------------- 7 */
      {
        id: "lo7", label: "LO 7", title: "Endocrine kidney: renin, erythropoietin and vitamin D",
        objective: "Discuss the endocrine functions of the kidney as they relate to calcium and RBC mass maintenance.",
        slides: [
          S(42, "Endocrine functions of the kidney", {
            why: "<p>Three hormone jobs: <b>blood pressure</b> (renin), <b>calcium</b> (activating vitamin D) and <b>red cells</b> (erythropoietin). Lose them in CKD and you get hypertension, bone disease and anemia.</p>",
            q: [
              Q("Which three endocrine jobs does the kidney have?", "Renin for blood pressure, vitamin D activation for calcium, erythropoietin for red cells", ["Insulin, glucagon and somatostatin", "Cortisol, aldosterone and adrenaline", "ADH, oxytocin and prolactin"], "Beyond making urine, the kidney releases renin (controlling blood pressure through RAAS), activates vitamin D (controlling calcium) and makes erythropoietin (controlling red cell production). That's why kidney failure causes hypertension, bone disease and anemia.")
            ]
          }),
          S(43, "Erythropoietin", {
            why: "<p>EPO, mostly made by the <b>kidney</b>, tells the marrow to make red cells. Its trigger is <b>tissue hypoxia</b>: anemia, high altitude, smoking, or heart and lung disease.</p>",
            q: [
              Q("What stimulates erythropoietin synthesis?", "Tissue hypoxia", ["High blood pressure", "High serum calcium", "High urine sodium"], "Specialized kidney cells sense oxygen delivery. When tissues are hypoxic, they release more erythropoietin, which tells the bone marrow to make more red cells to carry oxygen. Blood pressure, calcium and sodium don't drive EPO."),
              Q("Which of these would raise erythropoietin production?", "Living at high altitude", ["Taking a thiazide", "Eating a high-protein diet", "Having low muscle mass"], "At high altitude the air has less oxygen, so tissues become relatively hypoxic. The kidneys respond by making more EPO, which raises red cell production. Thiazides, protein and muscle mass don't affect EPO.")
            ]
          }),
          S(44, "Anemia of CKD", {
            pic: "<ul><li>Figure: healthy kidney → normal EPO → normal number of red blood cells → normal oxygen; damaged kidney → reduced EPO → reduced number of red blood cells → reduced oxygen</li></ul>",
            why: "<p>A damaged kidney makes less EPO, so fewer red cells and less oxygen delivery: <b>anemia of CKD</b>. It is treated with <b>recombinant erythropoietin</b> (covered with the ESAs in CKD).</p>",
            q: [
              Q("Why are CKD patients often anemic?", "The kidneys cannot make enough erythropoietin", ["They lose blood in the urine", "They cannot absorb iron because of high calcium", "Their spleen destroys red cells"], "Erythropoietin is made mainly by the kidneys. When kidney tissue is damaged in CKD, EPO production falls, so the marrow makes fewer red cells and a normocytic anemia develops."),
              Q("How can the anemia of CKD be treated?", "Recombinant erythropoietin", ["Calcitriol", "Thiazide diuretics", "ACE inhibitors"], "The anemia of CKD comes from a lack of erythropoietin, so giving recombinant EPO (an erythropoiesis-stimulating agent) replaces the missing hormone and stimulates red cell production. Calcitriol and the other drugs don't affect red cells.")
            ]
          }),
          S(45, "Vitamin D: a hormone", {
            why: "<p>Active vitamin D <b>raises calcium absorption from the gut</b>, helps regulate calcium in bone, and weakly raises renal calcium absorption. It is activated in two steps: liver, then kidney.</p>",
            q: [
              Q("What is the main action of active (dihydroxy) vitamin D?", "Increasing calcium absorption from the GI tract", ["Increasing calcium excretion in the urine", "Lowering serum phosphorus by itself", "Stimulating erythropoietin"], "Active vitamin D (calcitriol) mainly increases calcium absorption from the gut, raising blood calcium. Its effect on the kidney is weak, and it doesn't stimulate EPO."),
              Q("Where does vitamin D activation (hydroxylation) occur?", "Liver and kidneys", ["Skin and lungs", "Pancreas and gut", "Bone and spleen"], "Vitamin D is inactive when made in the skin or eaten. The liver adds the first hydroxyl group (making 25-hydroxy vitamin D), and the kidney adds the second (making active 1,25-dihydroxy vitamin D).")
            ]
          }),
          S(46, "Two hydroxylations; calcitriol in ESRD", {
            why: "<p>Order matters: <b>liver</b> makes <b>25-hydroxycholecalciferol</b>, then the <b>kidney</b> makes <b>1,25-dihydroxycholecalciferol</b> (calcitriol, the active form). ESRD patients cannot do the second step, so they may need <b>calcitriol</b> to keep their bones mineralized.</p>",
            q: [
              Q("Which form of vitamin D is made in the kidney?", "1,25-dihydroxycholecalciferol", ["25-hydroxycholecalciferol", "Cholecalciferol", "7-dehydrocholesterol"], "The kidney adds the second hydroxyl group, converting 25-hydroxy vitamin D into 1,25-dihydroxycholecalciferol (calcitriol), the active form. The liver makes the 25-hydroxy form."),
              Q("Why might a patient with ESRD need calcitriol?", "Their kidneys cannot convert vitamin D to its active form", ["Their liver cannot make 25-hydroxy vitamin D", "They cannot absorb vitamin D from sunlight", "Calcitriol replaces erythropoietin"], "In ESRD the kidney can't perform the final activation step, so even plenty of vitamin D stays inactive. Giving calcitriol, the already-active form, bypasses that step. The liver step still works.")
            ]
          })
        ],
        review: [
          Q("A dialysis patient has low calcium and bone loss. Which missing kidney step is responsible?", "Converting 25-hydroxy vitamin D to 1,25-dihydroxy vitamin D", ["Converting ammonia to urea", "Releasing renin", "Converting angiotensin I to II"], "Dialysis patients' kidneys can't convert 25-hydroxy vitamin D to active 1,25-dihydroxy vitamin D. Without it, calcium absorption from the gut falls, calcium drops and PTH rises, pulling calcium from bone."),
          Q("A smoker with COPD has a high hematocrit. Which kidney hormone explains it?", "Erythropoietin", ["Renin", "Calcitriol", "Aldosterone"], "COPD causes chronic low oxygen levels, which stimulate the kidneys to make more erythropoietin. More EPO drives red cell production, raising the hematocrit (secondary polycythemia)."),
          Q("Which is NOT one of the kidney's endocrine functions in this deck?", "Making cortisol", ["Releasing renin", "Activating vitamin D", "Making erythropoietin"], "The kidney's endocrine jobs are renin, vitamin D activation and erythropoietin. Cortisol is made by the adrenal cortex, not the kidney.")
        ]
      },
      /* ---------------------------------------------------------------- 6 */
      {
        id: "lo6", label: "LO 6", title: "Measuring kidney function: creatinine, CrCl and eGFR",
        objective: "Explain the clinical use of creatinine clearance and eGFR, including why the 2021 CKD-EPI calculation, which is race-free, better evaluates the severity of CKD.",
        slides: [
          S(47, "Measuring kidney function", {
            why: "<p>Two historic measures: <b>creatinine clearance</b> and <b>GFR</b>. Today we report the <b>race-free 2021 CKD-EPI eGFR</b>, because older equations with a race term <b>overestimated GFR in Black patients and delayed recognizing their CKD</b>. CrCl now mainly guides <b>dosing of some drugs</b>.</p>",
            q: [
              Q("Why is the race-free 2021 CKD-EPI equation better?", "Older race coefficients could delay recognizing CKD in Black patients", ["It is easier to calculate by hand", "It does not need a serum creatinine", "It is only for children"], "The old equations added a race coefficient that made eGFR higher in Black patients, which could make kidney function look better than it was and delay CKD diagnosis and referral. The 2021 equation removed race to make estimates more equitable."),
              Q("What is creatinine clearance used for today?", "Dosing some medications", ["Staging CKD", "Diagnosing AKI by KDIGO", "Screening for diabetes"], "Measured creatinine clearance is cumbersome, and eGFR is used for CKD staging. Calculated creatinine clearance (Cockcroft-Gault) is still used mainly for dosing some drugs, because their labels were based on it.")
            ]
          }),
          S(48, "Creatinine", {
            why: "<p>Creatinine comes from <b>muscle creatine and dietary meat</b>, is released at a fairly steady rate and is freely filtered. It goes <b>up after a meat meal</b> and <b>down with a vegetarian diet, malnutrition, amputation or muscle wasting</b>, none of which reflect the kidney.</p>",
            q: [
              Q("Which of these lowers serum creatinine without any change in kidney function?", "Amputation", ["A large meat meal", "Heavy weightlifting", "Dehydration"], "Amputation removes muscle, so the body makes less creatinine and serum creatinine falls without any change in kidney function. A meat meal and heavy exercise raise creatinine, and dehydration can raise it by lowering GFR."),
              Q("Where does creatinine come from?", "Creatine in skeletal muscle and dietary meat", ["Red cell breakdown", "Liver protein synthesis", "Bone turnover"], "Creatinine comes from creatine in skeletal muscle, plus some from eating meat. That's why muscle mass and diet affect its level, not just the kidneys.")
            ]
          }),
          S(49, "Creatinine clearance", {
            why: "<p>CrCl = blood cleared of creatinine per minute. Normal: <b>97-137 mL/min in males</b>, <b>88-128 mL/min in females</b>. Measuring it directly needs a cumbersome <b>24-hour urine</b>.</p>",
            q: [
              Q("Measuring creatinine clearance directly requires:", "A 24-hour urine collection", ["A renal biopsy", "A CT with contrast", "An arterial blood gas"], "To measure creatinine clearance directly, you need to know how much creatinine the kidneys excrete over time, which requires collecting all urine for 24 hours. That's cumbersome, which is why estimating equations are used instead."),
              Q("Normal creatinine clearance in males is about:", "97-137 mL/min", ["30-60 mL/min", "60-90 mL/min", "150-200 mL/min"], "Normal creatinine clearance is about 97-137 mL/min in men and slightly lower, 88-128 mL/min, in women, mostly because of differences in muscle mass.")
            ]
          }),
          S(50, "Cockcroft-Gault", {
            why: "<p>Instead of a 24-hour urine, CrCl is <b>calculated with Cockcroft-Gault</b> (age, weight, sex, serum creatinine; standard teaching). CrCl is <b>higher</b> with lots of muscle (athletes) and pregnancy, and <b>lower</b> in the old, frail, underweight or amputees.</p>",
            q: [
              Q("Which equation calculates creatinine clearance?", "Cockcroft-Gault", ["2021 CKD-EPI", "MDRD", "Friedewald"], "The Cockcroft-Gault equation estimates creatinine clearance from age, weight, sex and serum creatinine. CKD-EPI estimates GFR, MDRD is an older GFR equation, and Friedewald calculates LDL."),
              Q("Creatinine clearance is increased in:", "Pregnancy and athletes with high muscle mass", ["Frail older adults", "Amputees", "Underweight patients"], "Creatinine clearance is higher in people with more muscle, like athletes, and in pregnancy, when kidney blood flow and filtration increase. Frail, underweight people and amputees have lower values.")
            ]
          }),
          S(51, "Creatinine clearance overestimates GFR", {
            why: "<p>Because the <b>proximal tubule also secretes</b> creatinine, more leaves than was filtered, so CrCl <b>overestimates true GFR by 10-20% or more</b>. Think of CrCl as the <b>upper limit</b> of the real GFR. eGFR (2021 CKD-EPI) is printed on every chemistry panel.</p>",
            q: [
              Q("Why does creatinine clearance overestimate the true GFR?", "Creatinine is also secreted by the proximal tubule", ["Creatinine is reabsorbed in the loop", "Creatinine is made by the kidney", "The 24-hour urine is always incomplete"], "Creatinine is mostly filtered, but some is also secreted by the proximal tubule. Measuring creatinine in urine therefore counts filtered plus secreted creatinine, so clearance is a bit higher than true filtration."),
              Q("By about how much does CrCl overestimate GFR?", "10-20% or more", ["1-2%", "50%", "It underestimates GFR"], "Because the tubules secrete some creatinine, creatinine clearance overestimates the true GFR by about 10-20% or more, especially as kidney function falls."),
              Q("Creatinine clearance represents what relative to the true GFR?", "The upper limit", ["The lower limit", "The exact value", "An unrelated number"], "Since creatinine clearance overestimates GFR, the true GFR is at or below it. So it represents the upper limit of what the GFR could be.")
            ]
          }),
          S(52, "Dosing and normal GFR", {
            why: "<p>Some drugs are dosed by CrCl, but <b>more commonly eGFR</b> is used. Normal GFR is about <b>130 (men) and 120 (women) mL/min/1.73 m²</b>, with wide variation by age, sex and size.</p>",
            q: [
              Q("Normal GFR in men and women is about:", "130 and 120 mL/min/1.73 m²", ["60 and 50 mL/min/1.73 m²", "200 and 180 mL/min/1.73 m²", "90 and 90 mL/min/1.73 m²"], "Normal GFR is about 130 mL/min/1.73 m2 in men and 120 in women, varying with age, sex and body size. It falls gradually with aging."),
              Q("Which measure is more commonly used to dose-adjust drugs for kidney dysfunction?", "eGFR", ["Creatinine clearance", "BUN", "Urine output"], "eGFR is easily calculated from a routine blood test and is now the more common way to adjust drug doses for kidney function. Creatinine clearance is still used for some drugs whose labels were based on it.")
            ]
          }),
          S(53, "Creatinine and GFR at steady state", {
            why: "<p>When function is <b>stable</b> (normal or stable CKD), a <b>rise in creatinine almost always means GFR fell</b>, and that rise is how AKI is diagnosed.</p>",
            q: [
              Q("In a patient with stable CKD, a rise in serum creatinine almost always means:", "GFR has fallen", ["The patient ate meat", "The lab is wrong", "GFR has risen"], "In someone with stable kidney function, creatinine production and excretion are balanced. If creatinine rises, it almost always means the kidneys are filtering less, so GFR has fallen."),
              Q("A rise in serum creatinine in a stable patient leads to which diagnosis?", "Acute kidney injury", ["Nephrotic syndrome", "Renal artery stenosis", "Diabetes insipidus"], "A rise in creatinine in a previously stable patient shows that GFR has dropped acutely, which is the definition of acute kidney injury. The other diagnoses involve protein loss, blood flow or water handling.")
            ]
          }),
          S(54, "Losing nephrons does not halve GFR", {
            why: "<p>Remaining nephrons <b>hyperfilter</b> and reabsorb more, so losing <b>half the kidney mass does not mean half the GFR</b>. Creatinine can stay near normal while a lot of nephrons are gone.</p>",
            q: [
              Q("A kidney donor loses half of total kidney mass. What happens to GFR?", "It falls by less than half because remaining nephrons hyperfilter", ["It falls by exactly half", "It falls to zero", "It doubles"], "After losing half of their nephrons, the remaining nephrons increase their filtration (compensatory hyperfiltration). So GFR falls by less than half, which is why kidney donors usually keep good function."),
              Q("How do remaining nephrons adapt after nephron loss?", "Compensatory hyperfiltration and more reabsorption", ["They shut down", "They secrete more protein", "They stop responding to ADH"], "Surviving nephrons work harder, filtering more and reabsorbing more solute and water to make up for the lost nephrons. That's why GFR doesn't fall in direct proportion to nephron loss.")
            ]
          }),
          S(55, "When creatinine misleads", {
            why: "<p>Out of <b>steady state</b> (early AKI), creatinine has not had time to rise, so it <b>lags</b> and overstates GFR. Once <b>dialysis</b> starts, it removes creatinine, so you <b>cannot</b> judge kidney function by creatinine, except that a creatinine that keeps falling on non-dialysis days means recovery (speaker notes).</p>",
            q: [
              Q("Why is serum creatinine unreliable early in AKI?", "Creatinine has not had time to accumulate", ["Creatinine falls in AKI", "AKI raises muscle mass", "Creatinine is secreted faster in AKI"], "Creatinine builds up slowly after GFR falls. Early in AKI, it hasn't had time to accumulate, so it may still look near normal even though GFR has dropped sharply."),
              Q("A dialysis patient's creatinine keeps falling on days without dialysis. What does that suggest?", "Recovery of renal function", ["Worsening AKI", "Lab error", "Muscle gain"], "Between dialysis sessions, creatinine should rise if the kidneys aren't working. If it keeps falling, the patient's own kidneys must be clearing it, which signals recovery."),
              Q("Why can't you assess kidney function by serum creatinine once dialysis starts?", "Dialysis removes creatinine", ["Dialysis raises creatinine", "Creatinine is no longer made", "Dialysis patients have no muscle"], "Dialysis removes creatinine from the blood, so its level reflects the dialysis machine rather than the patient's kidneys. It can't be used to judge kidney function once dialysis begins.")
            ]
          }),
          S(56, "Case: Sally and Macrobid", {
            why: "<p>An 89-year-old who weighs 105 lb can have a <b>reassuring eGFR (78)</b> but a <b>low CrCl (48)</b>, because Cockcroft-Gault factors in age and weight. Macrobid (nitrofurantoin) is dosed by CrCl and, per the speaker notes, is <b>contraindicated with CrCl &lt; 60</b>, so the pharmacist was right.</p>",
            q: [
              Q("Sally's eGFR is 78 but her CrCl is 48. Why was Macrobid not filled?", "Macrobid is contraindicated when CrCl is below 60", ["Her eGFR is too low for Macrobid", "Macrobid is contraindicated after breast cancer", "Macrobid cannot treat cystitis"], "Macrobid (nitrofurantoin) is avoided when creatinine clearance is below 60 because the drug doesn't concentrate well in urine and can build up and cause toxicity (speaker notes). Sally's eGFR is 78, but her calculated CrCl is 48, below that cutoff, so the pharmacy didn't fill it."),
              Q("Why is Sally's CrCl so much lower than her eGFR?", "Cockcroft-Gault factors in her age and low weight", ["Her eGFR was measured with a 24-hour urine", "She has a new AKI", "Her breast cancer has recurred"], "Cockcroft-Gault uses age and weight, so an 89-year-old who weighs very little gets a much lower creatinine clearance than her eGFR, which is standardized for body size. That difference changed the drug decision."),
              Q("What is the generic name of Macrobid?", "Nitrofurantoin", ["Ciprofloxacin", "Trimethoprim-sulfamethoxazole", "Cephalexin"], "Macrobid is nitrofurantoin, an antibiotic for uncomplicated cystitis (standard teaching). Cipro is ciprofloxacin, Bactrim is TMP-SMX, and Keflex is cephalexin.")
            ]
          }),
          S(57, "Case: Jordan and Levaquin", {
            why: "<p>Cockcroft-Gault has a sex term, so Jordan's CrCl is <b>31</b> using sex assigned at birth (Levaquin <b>500 mg every 48 h</b>) or <b>38</b> using gender identity (<b>750 mg every 48 h</b>). The point: CrCl is an estimate, and the sex used changes the dose band, so use clinical judgment (and testosterone raises muscle mass; standard teaching).</p>",
            q: [
              Q("With a CrCl of 31, which Levaquin dose does the slide give?", "500 mg every 48 hours", ["750 mg every 48 hours", "750 mg every 24 hours", "250 mg every 24 hours"], "The slide's dosing table gives Levaquin 500 mg every 48 hours for a creatinine clearance of 20-34. Jordan's CrCl of 31 falls in that band. 750 mg every 48 hours is for 35-50."),
              Q("Why does Jordan's CrCl change depending on the sex used?", "The Cockcroft-Gault equation includes a sex term", ["eGFR includes a race term", "Testosterone lowers creatinine", "Levaquin is cleared by the liver"], "The Cockcroft-Gault equation multiplies by 0.85 for women, so using a female versus male sex term changes the calculated creatinine clearance. For Jordan, that could move him into a different dosing band."),
              Q("What is the generic name of Levaquin?", "Levofloxacin", ["Ciprofloxacin", "Moxifloxacin", "Azithromycin"], "Levaquin is levofloxacin, a fluoroquinolone used for pneumonia and UTIs (standard teaching). Cipro is ciprofloxacin, and moxifloxacin and azithromycin are different drugs.")
            ]
          })
        ],
        review: [
          Q("A muscular 25-year-old bodybuilder has a creatinine of 1.4 mg/dL and a normal UA. What is the most likely explanation?", "High muscle mass raises creatinine", ["He has stage 3 CKD", "He has AKI from ATN", "He has a vegetarian diet"], "A bodybuilder has a lot of muscle, so he produces more creatinine and has a higher serum level even with normal kidneys. A normal UA supports healthy kidneys, so this isn't CKD or ATN."),
          Q("A patient's creatinine rose from 0.9 to 1.1 within the first hours of shock. Why might true GFR be much worse than that suggests?", "Creatinine lags because the patient is not at steady state", ["Creatinine overestimates damage early", "Shock lowers creatinine production to zero", "Creatinine is reabsorbed in shock"], "In shock, GFR can fall almost immediately, but creatinine takes time to build up. A small rise in the first hours can hide a severe drop in GFR, because the patient isn't in steady state."),
          Q("Which is a reason eGFR and CrCl can lead to different drug decisions?", "CrCl factors in age and weight, so it can be much lower in small elderly patients", ["eGFR uses a 24-hour urine", "CrCl ignores serum creatinine", "eGFR includes race"], "Cockcroft-Gault factors in age and body weight, so in small, elderly patients the calculated creatinine clearance can be much lower than eGFR. A drug labeled by CrCl may then be contraindicated or need a lower dose."),
          Q("Which equation should a lab use to report eGFR in adults?", "Race-free 2021 CKD-EPI", ["2009 CKD-EPI with race", "Cockcroft-Gault", "MDRD with race"], "The 2021 CKD-EPI equation is race-free and the current recommended standard for reporting eGFR in adults. Older equations used a race term, and Cockcroft-Gault estimates creatinine clearance rather than GFR.")
        ]
      }
    ]
  });
})();
