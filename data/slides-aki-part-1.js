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
              Q("As renal function declines, which group of serum values rises?", "Urea, creatinine, phosphorus and potassium", ["Sodium, calcium, bicarbonate and glucose", "Albumin, hemoglobin, calcium and magnesium", "Bicarbonate, calcium, sodium and chloride"], "These are wastes and excess electrolytes the kidney normally removes, so they build up when it fails."),
              Q("Which blood tests tell you about the kidney's ability to remove metabolic wastes?", "BUN and creatinine", ["AST and ALT", "Troponin and BNP", "TSH and free T4"], "BUN and creatinine are the waste products the kidney clears.")
            ]
          }),
          S(3, "Urine formation: three steps", {
            why: "<p>Three steps: <b>filtration</b> (passive, driven by pressure), <b>reabsorption</b> (active, takes back what the body needs) and <b>secretion</b> (active, adds waste into the tubule).</p>",
            q: [
              Q("Which step of urine formation is passive?", "Glomerular filtration", ["Tubular reabsorption", "Tubular secretion", "Aldosterone-driven sodium uptake"], "Filtration is pushed by pressure alone, while reabsorption and secretion use energy."),
              Q("Moving waste from the blood into the tubular fluid is called:", "Tubular secretion", ["Glomerular filtration", "Tubular reabsorption", "Countercurrent exchange"], "Secretion adds waste materials into the tubule from the blood.")
            ]
          }),
          S(4, "The glomerulus: a high-pressure capillary bed", {
            pic: "<ul><li>Diagram of the glomerulus: afferent arteriole in, glomerular capillaries in Bowman's capsule, efferent arteriole out, proximal tubule leaving the capsule</li></ul>",
            why: "<p>Every other capillary bed sits between an arteriole and a venule. The glomerulus sits between <b>two arterioles</b> (both high resistance), and the <b>afferent is wider than the efferent</b>, so pressure stays high along the whole bed and pushes fluid out its entire length. That is the \"unique feature\" the objective asks about.</p>",
            q: [
              Q("What two features keep glomerular capillary pressure so high?", "It lies between two arterioles, and the afferent is wider than the efferent", ["It drains into a venule, and the efferent is wider than the afferent", "It has no basement membrane, and blood flow is slow", "It is fed by the renal vein, and drained by the peritubular capillaries"], "Two high-resistance arterioles with a narrower outflow keep pressure high (speaker notes)."),
              Q("Which vessel feeds the glomerulus?", "Afferent arteriole", ["Efferent arteriole", "Peritubular capillary", "Vasa recta vein"], "Afferent means carrying toward, so it brings blood into the glomerulus.")
            ]
          }),
          S(5, "Bowman's capsule and the filtrate", {
            pic: "<ul><li>Labeled glomerulus: mesangial cells, Bowman's capsule, Bowman space, endothelial cells, basement membrane, epithelial cells (podocytes)</li></ul>",
            why: "<p>Fluid crosses three layers (endothelium, basement membrane, podocytes) into the <b>Bowman space</b>. What lands there is the <b>glomerular filtrate</b>.</p>",
            q: [
              Q("Filtered fluid from the glomerular capillaries first collects in the:", "Bowman space", ["Proximal tubule lumen", "Renal pelvis", "Peritubular capillaries"], "Fluid filters into the fluid-filled Bowman space inside the capsule."),
              Q("The portion of blood filtered into Bowman's capsule is called the:", "Glomerular filtrate", ["Tubular secretion", "Effective circulating volume", "Peritubular plasma"], "The slide names the filtered portion the glomerular filtrate.")
            ]
          }),
          S(6, "Glomerular filtration rate", {
            why: "<p>Filtrate looks like plasma <b>minus protein</b> (too big for the basement membrane), so protein in the urine means the filter is damaged. Normal GFR is about <b>125 mL/min</b>; we estimate it with the <b>race-free 2021 CKD-EPI</b> equation (older ones: Cockcroft-Gault, MDRD, 2009 CKD-EPI with race).</p>",
            q: [
              Q("Why does normal glomerular filtrate contain almost no protein?", "Proteins are too large to cross the glomerular basement membrane", ["Proteins are reabsorbed in the collecting duct", "Proteins are destroyed by the podocytes", "Proteins are secreted back into the blood by the loop of Henle"], "Size keeps protein out, so filtrate is plasma without protein."),
              Q("About how much filtrate do the kidneys form each minute?", "125 mL", ["12 mL", "500 mL", "1,200 mL"], "Normal GFR is about 125 mL/min."),
              Q("Which equation does the deck say we use to estimate GFR today?", "The race-free 2021 CKD-EPI equation", ["The 2009 CKD-EPI equation with race", "The MDRD equation", "The Cockcroft-Gault equation"], "The 2021 CKD-EPI equation dropped race and is the current standard.")
            ]
          }),
          S(7, "Afferent versus efferent constriction", {
            html: "<ul><li>The filtration pressure and the GFR are regulated by the constriction and relaxation of the afferent and efferent arterioles.<ul><li>Constriction of the efferent arteriole:<ul><li>Effect on glomerular pressure? <b>↑ (blood backs up in the glomerulus)</b></li><li>Effect on GFR? <b>↑</b></li></ul></li><li>Constriction of the afferent arteriole:<ul><li>Effect on glomerular pressure? <b>↓ (less blood gets in)</b></li><li>Effect on GFR? <b>↓</b></li></ul></li></ul></li></ul><p class=\"ss-note\">The slide leaves the answers blank for class; the bold answers are standard teaching.</p>",
            why: "<p>Think of a hose: squeeze the <b>outflow</b> (efferent) and pressure inside rises, so more fluid is pushed out (GFR ↑). Squeeze the <b>inflow</b> (afferent) and less blood arrives, so pressure and GFR fall. Clinically: angiotensin II squeezes the efferent (props up GFR), so an <b>ACEi/ARB</b> lowers GFR; <b>NSAIDs</b> remove prostaglandin dilation of the afferent, which also lowers GFR (standard teaching).</p>",
            q: [
              Q("Constricting the efferent arteriole does what to glomerular pressure and GFR?", "Both rise", ["Both fall", "Pressure rises, GFR falls", "Neither changes"], "Squeezing the outflow backs blood up in the glomerulus, raising pressure and filtration (standard teaching)."),
              Q("Constricting the afferent arteriole does what to glomerular pressure and GFR?", "Both fall", ["Both rise", "Pressure falls, GFR rises", "Neither changes"], "Less blood gets into the glomerulus, so pressure and filtration drop (standard teaching)."),
              Q("An ACE inhibitor lowers GFR mainly by:", "Removing angiotensin II constriction of the efferent arteriole", ["Constricting the afferent arteriole", "Blocking prostaglandins at the afferent arteriole", "Damaging the glomerular basement membrane"], "Angiotensin II normally squeezes the efferent arteriole, so blocking it drops glomerular pressure (standard teaching).")
            ]
          }),
          S(8, "Peritubular capillaries", {
            pic: "<ul><li>Nephron diagram: proximal convoluted tubule, efferent arteriole, juxtaglomerular apparatus, afferent arteriole, interlobular artery and vein, distal convoluted tubule, collecting duct, peritubular capillary, loop of Henle (descending and ascending limbs), cortex and medulla</li></ul>",
            why: "<p>After the glomerulus, the efferent arteriole becomes a second, <b>low-pressure</b> capillary bed wrapped around the tubule. Low pressure favors <b>reabsorption</b> into the blood, the opposite of the glomerulus.</p>",
            q: [
              Q("The peritubular capillaries come off which vessel?", "Efferent arteriole", ["Afferent arteriole", "Renal vein", "Arcuate artery directly"], "The efferent arteriole drains the glomerulus and leads into the peritubular capillaries."),
              Q("Why are the peritubular capillaries low pressure?", "They are adapted for reabsorption rather than filtration", ["They are adapted for filtration of protein", "They carry urine to the ureter", "They feed the glomerulus"], "Low pressure lets fluid move back into the blood.")
            ]
          }),
          S(9, "From Bowman capsule to the tubule", {
            pic: "<ul><li>Nephron diagram: glomerular filtration, reabsorption and secretion arrows between the tubule and the peritubular capillaries</li></ul>",
            why: "<p>Once filtrate enters the tubule, traffic goes both ways: <b>reabsorption</b> (tubule → peritubular blood) and <b>secretion</b> (peritubular blood → tubule).</p>",
            q: [
              Q("In tubular reabsorption, substances move from:", "Tubular fluid into the peritubular capillaries", ["Peritubular capillaries into the tubular fluid", "Bowman space into the afferent arteriole", "The collecting duct into the glomerulus"], "Reabsorption returns needed substances from the tubule to the blood.")
            ]
          }),
          S(10, "What is reabsorbed and what is secreted", {
            why: "<p>Of 125 mL/min filtered, only about <b>1 mL/min</b> leaves as urine (about <b>60 mL/hr</b>); the other 124 mL is reabsorbed. Most of the kidney's energy goes to the <b>Na/K-ATPase</b> on the basolateral side, which powers sodium-linked <b>secondary active</b> transport of glucose and amino acids (speaker notes).</p>",
            q: [
              Q("Which substances does the slide list as reabsorbed passively?", "Water and urea", ["Glucose and amino acids", "Sodium and potassium", "Hydrogen and urate"], "Water and urea follow passively, while ions, glucose and amino acids need active transport."),
              Q("Which ions does the slide list as secreted into the tubule?", "H+, K+ and urate", ["Na+, Cl- and Ca2+", "Glucose and amino acids", "HCO3- and PO4"], "Hydrogen, potassium and urate are secreted into the tubular fluid."),
              Q("Of 125 mL filtered each minute, about how much leaves as urine?", "1 mL", ["10 mL", "60 mL", "124 mL"], "Only about 1 mL/min is excreted, giving about 60 mL/hr of urine."),
              Q("What directly powers secondary active transport of glucose in the tubule cell?", "The sodium gradient made by the basolateral Na/K-ATPase", ["ATP used by the glucose carrier itself", "Glomerular hydrostatic pressure", "ADH-driven aquaporins"], "Sodium flowing downhill into the cell drags glucose with it (speaker notes).")
            ]
          })
        ],
        review: [
          Q("A drug causes strong efferent arteriole dilation. What happens to GFR?", "It falls", ["It rises", "It stays the same", "It rises, then doubles"], "Relaxing the outflow lowers glomerular pressure, so filtration drops (standard teaching)."),
          Q("Which property of the glomerulus is unique in the body?", "It is a high-pressure capillary bed along its entire length", ["It is a low-pressure bed designed for reabsorption", "It is drained by a venule", "It filters protein freely"], "Arterioles on both sides keep the whole bed at high pressure."),
          Q("A urine output of about 60 mL/hr reflects about how much of the filtrate being excreted?", "About 1 of every 125 mL", ["About half", "About 10%", "All of it"], "Nearly all filtrate is reabsorbed, leaving about 1 mL/min as urine."),
          Q("Large proteinuria most directly suggests damage to:", "The glomerular filter", ["The collecting duct", "The bladder", "The peritubular capillaries"], "Protein is normally kept out by the glomerular basement membrane.")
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
              Q("Renal clearance is defined as:", "The volume of plasma completely cleared of a substance each minute", ["The maximum amount of a substance the tubule can reabsorb", "The plasma level at which a substance appears in urine", "The amount of urine made per hour"], "Clearance is a volume of plasma cleared per minute."),
              Q("Which clearance is used to adjust the dose of some medications?", "Creatinine clearance", ["Glucose clearance", "Urea clearance", "Sodium clearance"], "The slide gives creatinine clearance as the example used for dosing.")
            ]
          }),
          S(12, "Transport maximum", {
            why: "<p><b>Transport maximum (Tm)</b> = the most of a substance the tubule can reabsorb per unit time. It is set by how many <b>carrier proteins</b> there are, and is normally enough to keep every \"valuable\" filtered substance.</p>",
            q: [
              Q("Transport maximum is:", "The maximum amount of a substance the tubule can reabsorb per unit time", ["The volume of plasma cleared of a substance per minute", "The plasma concentration at which a substance appears in urine", "The highest GFR the kidney can reach"], "Tm is the ceiling on reabsorption."),
              Q("What sets the transport maximum?", "The number of carrier proteins in the tubular cells", ["The size of Bowman space", "The amount of ADH", "The renal artery pressure"], "Once every carrier is busy, no more can be reabsorbed.")
            ]
          }),
          S(13, "Renal threshold", {
            pic: "<ul><li>Photo of a dam with water spilling over (the threshold idea)</li></ul>",
            why: "<p>When more is filtered than the carriers can take back (above Tm), the extra <b>spills into urine</b> like water over a dam. The <b>renal threshold</b> is the plasma level where that starts. Glucose: Tm about <b>320 mg/min</b>, spills at a serum level of about <b>160 mg/dL or higher</b>.</p>",
            q: [
              Q("Renal threshold is:", "The plasma concentration at which a substance appears in the urine", ["The maximum a carrier can reabsorb per minute", "The volume of plasma cleared per minute", "The lowest GFR before dialysis"], "Threshold is the plasma level where spillover into urine begins."),
              Q("Glucose starts spilling into the urine at a serum level of about:", "160 mg/dL or higher", ["70 mg/dL", "100 mg/dL", "400 mg/dL"], "Above about 160 mg/dL, filtered glucose exceeds the transport maximum."),
              Q("Why does glucose appear in the urine in uncontrolled diabetes?", "The filtered load exceeds the transport maximum", ["The glomerulus starts filtering protein", "Aldosterone stops glucose uptake", "The collecting duct secretes glucose"], "More glucose is filtered than the carriers can take back, so the rest spills.")
            ]
          })
        ],
        review: [
          Q("A substance's carriers are all saturated. Which term describes that ceiling?", "Transport maximum", ["Renal threshold", "Renal clearance", "Filtration fraction"], "Saturated carriers mark the transport maximum."),
          Q("Glucose is found on a UA in a patient with a serum glucose of 250 mg/dL. Which concept explains it?", "The renal threshold was exceeded", ["Renal clearance of glucose is normally high", "Glucose is secreted in the proximal tubule", "The patient has a damaged glomerular filter"], "Serum glucose above about 160 mg/dL passes the renal threshold."),
          Q("Which term is a volume of plasma per minute?", "Renal clearance", ["Transport maximum", "Renal threshold", "Osmolality"], "Clearance is expressed as plasma volume cleared per minute.")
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
              Q("About what share of all tubular reabsorption and secretion happens in the proximal tubule?", "65%", ["5%", "25%", "95%"], "The proximal tubule does about two-thirds of the work."),
              Q("A segment reabsorbs Na+, Cl−, HCO3−, K+, water, glucose and amino acids, and secretes H+ and organic acids and bases. Which segment is it?", "Proximal tubule", ["Thick ascending loop of Henle", "Early distal tubule", "Late distal tubule and collecting duct"], "Only the proximal tubule box includes glucose, amino acids and organic acid/base secretion.")
            ]
          }),
          S(15, "Proximal tubule: water follows solute", {
            why: "<p>As solutes leave the lumen, water follows, so the proximal tubule reabsorbs <b>sodium and water in equal proportion</b> (filtrate stays the same osmolality here). It also <b>secretes organic cations and anions</b>.</p>",
            q: [
              Q("Why is a large amount of water absorbed in the proximal tubule?", "Solutes leave the lumen and water follows them", ["ADH inserts aquaporins there", "Aldosterone pulls water in", "The tubule is impermeable to solutes"], "Falling solute concentration in the lumen draws water out with it.")
            ]
          }),
          S(16, "Proximal tubule: secreting drugs and organic wastes", {
            why: "<p>Protein-bound drugs (<b>penicillin, aspirin, morphine</b>) barely filter, so the proximal tubule must <b>secrete</b> them, along with organic wastes like <b>urate and oxalate</b>.</p>",
            q: [
              Q("Why must penicillin, aspirin and morphine be secreted by the proximal tubule?", "They are heavily protein bound and are not freely filtered", ["They are too small to filter", "They are reabsorbed in the loop", "They are made in the tubule"], "Protein binding keeps them out of the filtrate, so secretion is the main way out."),
              Q("Which segment secretes urate and oxalate?", "Proximal tubule", ["Thin descending loop", "Early distal tubule", "Collecting duct principal cells"], "Organic anions like urate and oxalate are secreted in the proximal tubule.")
            ]
          }),
          S(17, "The loop of Henle: three segments", {
            why: "<p><b>Descending</b> = water out. <b>Thin ascending</b> = solutes out, no water. <b>Thick ascending</b> = heavy active Na, K, Cl reabsorption plus passive Ca and Mg. Memory hook: \"descending drinks, ascending salts\" (standard teaching).</p>",
            q: [
              Q("Which loop segment is highly permeable to water?", "Thin descending segment", ["Thin ascending segment", "Thick ascending segment", "Early distal tubule"], "The descending limb lets water out into the salty medulla."),
              Q("Which loop segment does heavy active reabsorption of Na, K and Cl, with passive Ca and Mg?", "Thick ascending segment", ["Thin descending segment", "Thin ascending segment", "Proximal tubule"], "The thick ascending limb is the active salt pump of the loop.")
            ]
          }),
          S(18, "Loop diuretics act on the thick ascending limb", {
            why: "<p>The loop as a whole takes back <b>more salt than water</b> (the proximal tubule takes equal amounts). Loop diuretics block the <b>Na/K/2Cl cotransporter</b> in the thick ascending limb: <b>furosemide (Lasix), torsemide (Demadex), bumetanide (Bumex)</b>.</p>",
            q: [
              Q("Where do loop diuretics act?", "Thick ascending loop of Henle", ["Proximal tubule", "Early distal convoluted tubule", "Cortical collecting duct"], "Loop diuretics block the Na/K/2Cl cotransporter in the thick ascending limb."),
              Q("Which transporter do loop diuretics inhibit?", "Na/K/2Cl cotransporter", ["NaCl cotransporter", "Epithelial sodium channel", "Sodium-glucose cotransporter"], "Loop diuretics block Na/K/2Cl in the thick ascending limb."),
              Q("What is the brand name of bumetanide?", "Bumex", ["Lasix", "Demadex", "Aldactone"], "Bumetanide is Bumex, furosemide is Lasix, torsemide is Demadex.")
            ]
          }),
          S(19, "Descending limb: filtrate is most concentrated at the elbow", {
            pic: "<ul><li>Nephron with colored boxes: Proximal tubule (Na+, Cl−, HCO3−, K+, H2O, glucose, amino acids reabsorbed; H+, organic acids and bases secreted); <b>Thin descending loop of Henle</b>: reabsorption of H2O; <b>Thick ascending loop of Henle</b>: reabsorption of Na+, Cl−, K+, Ca++, HCO3−, Mg++; secretion of H+</li></ul>",
            why: "<p>Water leaves the descending limb into the salty medullary interstitium, so filtrate osmolality peaks at the <b>bend (elbow)</b> of the loop.</p>",
            q: [
              Q("Where is the osmolality of the filtrate highest?", "At the elbow of the loop of Henle", ["In Bowman space", "At the start of the proximal tubule", "In the early distal tubule"], "Water leaves all the way down the descending limb, so concentration peaks at the bend."),
              Q("A segment's only listed job is reabsorbing water. Which segment is it?", "Thin descending loop of Henle", ["Thin ascending loop of Henle", "Proximal tubule", "Early distal tubule"], "The thin descending box lists only H2O reabsorption.")
            ]
          }),
          S(20, "Ascending limb: the diluting segment", {
            pic: "<ul><li><b>Thick ascending loop of Henle</b> box (circled): <i>Reabsorption:</i> Na+, Cl−, K+, Ca++, HCO3−, Mg++. <i>Secretion:</i> H+</li></ul>",
            why: "<p>The ascending limb is <b>impermeable to water</b>, so salt leaves and water stays behind: the filtrate gets more dilute. That is how the body can excrete free water, which is why the loop is called the <b>diluting segment</b>.</p>",
            q: [
              Q("A segment reabsorbs Na+, Cl−, K+, Ca++, HCO3− and Mg++ and secretes H+. Which segment is it?", "Thick ascending loop of Henle", ["Early distal tubule", "Proximal tubule", "Late distal tubule and collecting duct"], "Only the thick ascending box lists K+ and HCO3− with Ca and Mg but no glucose."),
              Q("Why does filtrate become more dilute in the ascending limb?", "Solutes are reabsorbed but water cannot follow", ["Water is added by secretion", "ADH removes solutes", "Aldosterone pulls water out"], "The ascending limb is impermeable to water, so only salt leaves."),
              Q("Which part of the nephron is called the diluting segment?", "The loop of Henle", ["The proximal tubule", "The collecting duct", "Bowman's capsule"], "The ascending loop dilutes filtrate and allows free water excretion.")
            ]
          }),
          S(21, "Early distal tubule and thiazides", {
            pic: "<ul><li><b>Early distal tubule</b> box (pink, circled): <i>Reabsorption:</i> Na+, Cl−, Ca++, Mg++</li><li><b>Late distal tubule and collecting duct</b> box (green): Principal cells, <i>Reabsorption:</i> Na+Cl−; <i>Secretion:</i> K+; ADH-mediated H2O reabsorption. Intercalated cells, <i>Reabsorption:</i> HCO3−, K+; <i>Secretion:</i> H+</li></ul>",
            why: "<p>The DCT takes back only about <b>5%</b> of filtered NaCl. Calcium is <b>actively</b> reabsorbed here under <b>PTH</b> control. <b>Thiazides</b> block NaCl reabsorption in the DCT (hydrochlorothiazide, chlorthalidone; standard teaching), which is why thiazides lower urine calcium.</p>",
            q: [
              Q("A segment reabsorbs only Na+, Cl−, Ca++ and Mg++. Which segment is it?", "Early distal tubule", ["Thick ascending loop of Henle", "Proximal tubule", "Late distal tubule and collecting duct"], "The early distal box lists only Na, Cl, Ca and Mg."),
              Q("Where do thiazide diuretics act?", "Distal convoluted tubule", ["Thick ascending loop of Henle", "Proximal tubule", "Thin descending loop"], "Thiazides inhibit NaCl reabsorption in the DCT."),
              Q("Which hormone largely regulates active calcium reabsorption in the early distal tubule?", "Parathyroid hormone", ["Aldosterone", "ADH", "Erythropoietin"], "PTH controls calcium uptake in the early distal tubule."),
              Q("About what share of filtered NaCl is reabsorbed in the DCT?", "5%", ["25%", "50%", "65%"], "The DCT takes back only about 5% of filtered sodium chloride.")
            ]
          }),
          S(22, "Late distal tubule and collecting duct: aldosterone", {
            pic: "<ul><li><b>Late distal tubule and collecting duct</b> box (green, circled): <b>Principal cells</b>, <i>Reabsorption:</i> Na+Cl−; <i>Secretion:</i> K+; ADH-mediated H2O reabsorption. <b>Intercalated cells</b>, <i>Reabsorption:</i> HCO3−, K+; <i>Secretion:</i> H+</li></ul>",
            why: "<p>This is where <b>aldosterone</b> acts (Na in, K out) and the <b>major site of potassium regulation</b>. So aldosterone antagonists (<b>spironolactone/Aldactone, eplerenone/Inspra</b>; standard teaching) act here and are potassium-sparing. The giveaway words in a stem: principal cells, intercalated cells, ADH-mediated water.</p>",
            q: [
              Q("A segment has principal cells (NaCl reabsorption, K+ secretion, ADH-mediated water reabsorption) and intercalated cells (HCO3− and K+ reabsorption, H+ secretion). Which segment is it?", "Late distal tubule and collecting duct", ["Early distal tubule", "Thick ascending loop of Henle", "Proximal tubule"], "Principal and intercalated cells only appear in the late distal tubule and collecting duct box."),
              Q("Where do aldosterone antagonists act?", "Late distal tubule and cortical collecting duct", ["Thick ascending loop of Henle", "Early distal tubule", "Proximal tubule"], "Aldosterone works in the late distal tubule and cortical collecting duct, so its blockers act there."),
              Q("What is the major site of potassium regulation by the kidney?", "Late distal tubule and cortical collecting tubule", ["Proximal tubule", "Thin descending loop", "Bowman's capsule"], "The slide names the late distal and cortical collecting tubule as the main K+ control site.")
            ]
          }),
          S(23, "Summary of urine formation", {
            pic: "<ul><li>Whole-nephron diagram (reabsorption in red, secretion in green): Bowman's capsule; proximal convoluted tubule reabsorbs glucose, amino acids, water, salts and secretes drugs and poisons; descending loop loses water; ascending loop reabsorbs salts; distal convoluted tubule reabsorbs salt, calcium, salt and water and secretes potassium and hydrogen ions; urea; collecting duct reabsorbs water</li></ul>",
            why: "<p>One picture to hold: <b>PCT</b> takes back nutrients and most salt/water and secretes drugs; <b>descending</b> loses water; <b>ascending</b> loses salt; <b>DCT</b> takes salt and calcium and secretes K+ and H+; <b>collecting duct</b> takes water (with ADH).</p>",
            q: [
              Q("On the summary diagram, where are drugs and poisons secreted?", "Proximal convoluted tubule", ["Collecting duct", "Descending loop of Henle", "Ascending loop of Henle"], "The proximal tubule secretes drugs and poisons into the filtrate."),
              Q("On the summary diagram, where are potassium and hydrogen ions secreted?", "Distal convoluted tubule", ["Proximal convoluted tubule", "Descending loop of Henle", "Bowman's capsule"], "K+ and H+ secretion is shown at the distal tubule.")
            ]
          }),
          S(24, "Serum osmolality and ADH", {
            pic: "<ul><li>Diagram: hypothalamus neurosecretory cells → hormone → posterior pituitary → blood vessel; oxytocin (uterine muscles, mammary glands) and ADH (kidney tubules); anterior pituitary</li></ul>",
            why: "<p>Serum osmolality is basically \"how salty is the blood\" since <b>sodium</b> is the main extracellular cation. Brain <b>osmoreceptors</b> sense it and adjust <b>ADH (vasopressin)</b> from the <b>posterior pituitary</b>.</p>",
            q: [
              Q("Serum osmolality is mostly driven by which ion?", "Sodium", ["Potassium", "Calcium", "Chloride"], "Sodium is the major extracellular cation, so it sets osmolality."),
              Q("ADH is released from the:", "Posterior pituitary", ["Anterior pituitary", "Adrenal cortex", "Juxtaglomerular cells"], "Osmoreceptors drive ADH release from the posterior pituitary.")
            ]
          }),
          S(25, "What triggers ADH", {
            pic: "<ul><li>Flowchart: hyperosmolarity, decreased atrial receptor firing, angiotensin II and sympathetic stimulation → hypothalamus → posterior pituitary → vasopressin. V1 → blood vessels (constriction) → increased systemic vascular resistance. V2 → kidneys (fluid reabsorption) → increased blood volume. Both → increased arterial pressure</li></ul>",
            why: "<p>ADH rises with <b>high serum osmolality</b>, but <b>low effective circulating volume</b> also releases it <b>no matter what the osmolality is</b>. That is why volume-depleted or heart failure patients hold onto water and get hyponatremic. V1 = vessels, V2 = kidney.</p>",
            q: [
              Q("Besides rising serum osmolality, what else triggers ADH release regardless of osmolality?", "Low effective circulating volume", ["High serum calcium", "Low serum potassium", "High urine sodium"], "Low ECV releases ADH no matter what the serum osmolality is."),
              Q("Which vasopressin receptor causes water reabsorption in the kidney?", "V2", ["V1", "Alpha-1", "AT1"], "V2 receptors in the kidney drive fluid reabsorption; V1 constricts vessels.")
            ]
          }),
          S(26, "ADH inserts aquaporin 2", {
            pic: "<ul><li>\"ADH acts on kidney\": left panel, no ADH present, the cortical collecting duct is NOT permeable to water, and a large volume of dilute urine is produced. Right panel, ADH is present, making the cortical collecting duct permeable to water; a small volume of concentrated urine is produced</li></ul>",
            why: "<p>ADH puts <b>aquaporin 2</b> channels into the collecting duct, letting free water back in: <b>urine osmolality ↑, serum osmolality ↓</b>. No ADH = lots of dilute urine.</p>",
            q: [
              Q("What does ADH insert into the collecting duct cells?", "Aquaporin 2 channels", ["Na/K/2Cl cotransporters", "Epithelial sodium channels", "Glucose carriers"], "Aquaporin 2 lets free water be reabsorbed."),
              Q("When ADH acts, what happens to urine and serum osmolality?", "Urine osmolality rises and serum osmolality falls", ["Both rise", "Both fall", "Urine osmolality falls and serum osmolality rises"], "Reabsorbing free water concentrates urine and dilutes the blood."),
              Q("With no ADH present, the collecting duct makes:", "A large volume of dilute urine", ["A small volume of concentrated urine", "No urine at all", "Urine full of protein"], "Without ADH the duct is not permeable to water.")
            ]
          }),
          S(27, "Sodium, potassium and aldosterone", {
            why: "<p>With <b>aldosterone</b>, almost all distal sodium is reabsorbed (urine becomes nearly sodium-free) and potassium is secreted. Without it, almost no distal sodium is taken back. Potassium is freely filtered, then reabsorbed and secreted under aldosterone's control.</p>",
            q: [
              Q("With aldosterone present, the distal tubular fluid's sodium is:", "Almost all reabsorbed, leaving nearly sodium-free urine", ["Almost all excreted", "Unchanged", "Converted to potassium"], "Aldosterone drives near-complete distal sodium reabsorption."),
              Q("Without aldosterone, how much sodium does the distal tubule reabsorb?", "Virtually none", ["All of it", "About half", "Only what ADH allows"], "In the absence of aldosterone, virtually no distal sodium is reabsorbed.")
            ]
          })
        ],
        review: [
          Q("Furosemide works in the same segment that reabsorbs which ions?", "Na+, Cl−, K+, Ca++, HCO3− and Mg++, and secretes H+", ["Na+, Cl−, Ca++ and Mg++ only", "Glucose, amino acids and HCO3−", "Only water"], "Furosemide acts on the thick ascending limb, which has that box of ions."),
          Q("Hydrochlorothiazide works in the segment whose box lists:", "Reabsorption of Na+, Cl−, Ca++ and Mg++", ["Principal and intercalated cells", "Reabsorption of glucose and amino acids", "Reabsorption of water only"], "Thiazides act in the early distal tubule, whose box is Na, Cl, Ca and Mg."),
          Q("Spironolactone causes high potassium because it blocks aldosterone at:", "The late distal tubule and collecting duct", ["The thick ascending limb", "The proximal tubule", "The thin descending limb"], "Aldosterone secretes K+ in the late distal tubule, so blocking it keeps K+ in."),
          Q("Which segment reabsorbs sodium and water in equal proportions?", "Proximal tubule", ["Loop of Henle", "Thick ascending limb", "Collecting duct without ADH"], "The proximal tubule takes salt and water together, while the loop takes more salt than water."),
          Q("A patient with low effective circulating volume and a normal serum sodium will still release:", "ADH", ["Atrial natriuretic peptide only", "No ADH until sodium rises", "Calcitriol"], "Low ECV triggers ADH regardless of osmolality.")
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
              Q("About what share of cardiac output goes to the kidneys?", "20-25%", ["5%", "50%", "75%"], "The kidneys get 1000-1300 mL/min, about a fifth to a quarter of cardiac output."),
              Q("Why do the kidneys receive so much blood flow?", "To keep GFR high enough to remove wastes", ["Because kidney tissue has a very high metabolic rate", "To make erythropoietin", "To warm the blood"], "The flow is mainly for filtration, not the kidney's own metabolism.")
            ]
          }),
          S(29, "Autoregulation", {
            pic: "<ul><li>Graph: renal blood flow (% of normal) against mean arterial pressure (mmHg); flow is flat (\"stable blood flow\") between a MAP of about 60 and 160, falling steeply below 60 and rising above 160</li></ul>",
            why: "<p>Using local hormones, the kidney holds its flow <b>steady from a MAP of about 60 to 160</b>. That protects GFR when blood pressure is high.</p>",
            q: [
              Q("Over about what mean arterial pressure range does the kidney keep its blood flow stable?", "60 to 160 mmHg", ["20 to 60 mmHg", "100 to 300 mmHg", "160 to 220 mmHg"], "The autoregulation curve is flat from about 60 to 160 mmHg."),
              Q("Autoregulation protects GFR mainly during:", "Significantly elevated blood pressure", ["Shock", "Severe dehydration", "Cardiac arrest"], "The slide says it protects GFR during high pressure, while shock overwhelms it.")
            ]
          }),
          S(30, "When pressure falls", {
            pic: "<ul><li>Same autoregulation graph: stable blood flow between MAP 60 and 160; below 60 flow drops steeply</li></ul>",
            why: "<p>Below the flat part of the curve (shock), renal perfusion pressure <b>falls steeply</b> and GFR drops fast. That is the setup for pre-renal AKI.</p>",
            q: [
              Q("In shock with a MAP below the autoregulation range, what happens to GFR?", "It declines rapidly", ["It stays stable", "It rises", "It rises, then stays flat"], "Below about 60 mmHg the kidney cannot hold flow, so GFR falls quickly.")
            ]
          }),
          S(31, "The juxtaglomerular complex", {
            pic: "<ul><li>Diagram of the renal corpuscle and juxtaglomerular apparatus: glomerulus, Bowman's capsule, efferent arteriole, granular juxtaglomerular cells, macula densa cells of the distal tubule, mesangial cell, afferent arteriole, proximal convoluted tubule</li></ul>",
            why: "<p>The JG apparatus is where the <b>distal tubule touches its own afferent arteriole</b>. The slide puts inactive renin in the macula densa; in standard teaching the macula densa <b>senses</b> sodium chloride and the granular JG cells of the afferent arteriole <b>store and release renin</b>.</p>",
            q: [
              Q("Where does the deck say inactive renin is stored?", "Macula densa cells in the distal tubule", ["Podocytes of Bowman's capsule", "The adrenal cortex", "Proximal tubule cells"], "The slide places high concentrations of inactive renin in the macula densa cells."),
              Q("In standard teaching, which cells actually release renin?", "Granular juxtaglomerular cells of the afferent arteriole", ["Principal cells of the collecting duct", "Podocytes", "Intercalated cells"], "The macula densa senses and the granular JG cells secrete renin (standard teaching).")
            ]
          }),
          S(32, "What the JG complex monitors", {
            pic: "<ul><li>Diagram: renal perfusion pressure entering the afferent arteriole; sympathetic nerve endings and granular cells on the afferent arteriole; macula densa in the distal tubule sensing Cl−; efferent arteriole, smooth muscle cells, extraglomerular mesangial cells, glomerulus, proximal tubule</li></ul>",
            why: "<p>Three sensors: <b>afferent arteriole stretch</b>, <b>distal tubule stretch</b> (hydrostatic pressure) and <b>urine sodium</b>. The picture also shows <b>sympathetic nerve endings</b> on the afferent arteriole: sympathetic stimulation constricts it and releases renin (standard teaching).</p>",
            q: [
              Q("Which three things does the juxtaglomerular complex monitor?", "Glomerular artery stretch, distal tubule stretch and urine sodium", ["Serum potassium, calcium and pH", "Heart rate, cardiac output and SVR", "Serum osmolality, glucose and urea"], "The slide lists arterial stretch, distal tubule stretch and urine sodium."),
              Q("What does sympathetic stimulation do to renal blood flow?", "Constricts the afferent arteriole and lowers flow, and releases renin", ["Dilates the afferent arteriole and raises flow", "Has no effect on the kidney", "Dilates the efferent arteriole only"], "Sympathetic nerves on the afferent arteriole constrict it and trigger renin release (standard teaching).")
            ]
          }),
          S(33, "Renin starts the RAAS", {
            pic: "<ul><li>RAAS diagram: liver angiotensinogen → (renin from kidney) angiotensin I → (ACE from lung) angiotensin II → vessels vasoconstrict and adrenal gland releases aldosterone → kidney reabsorbs NaCl and H2O</li></ul>",
            why: "<p>Low GFR or low urine sodium → <b>renin</b> → angiotensin I → (ACE, lung) <b>angiotensin II</b> → vasoconstriction + <b>aldosterone</b> → sodium and water retained → blood pressure durably up.</p>",
            q: [
              Q("What makes the juxtaglomerular complex release renin?", "A fall in GFR or a fall in urine sodium", ["A rise in serum potassium", "A rise in blood pressure", "High urine sodium"], "Sensing less filtration or less sodium triggers renin release."),
              Q("Where is angiotensin I converted to angiotensin II?", "The lung, by ACE", ["The liver, by renin", "The adrenal gland, by aldosterone", "The kidney, by ADH"], "ACE in the lung converts angiotensin I to II."),
              Q("How does aldosterone raise blood pressure?", "It makes the kidney reabsorb sodium and water", ["It constricts arteries directly", "It increases heart rate", "It releases ADH"], "Aldosterone retains sodium and water, raising volume and pressure.")
            ]
          }),
          S(34, "Prostaglandins and NSAIDs", {
            why: "<p>Normally prostaglandins are quiet, but they <b>protect the kidney against vasoconstriction</b> from the sympathetic system and angiotensin II by dilating the afferent arteriole. Block them with an <b>NSAID</b> in a patient who depends on them and renal blood flow and GFR fall: <b>AKI</b>.</p>",
            q: [
              Q("What do prostaglandins do for the kidney?", "Protect it against sympathetic and angiotensin II vasoconstriction", ["Constrict the afferent arteriole", "Release renin", "Reabsorb sodium in the loop"], "Prostaglandins dilate and counter vasoconstrictors."),
              Q("How can NSAIDs cause AKI?", "They block prostaglandins, lowering renal blood flow and GFR", ["They constrict the efferent arteriole", "They block ADH", "They directly crystallize in the tubules"], "Without prostaglandin dilation, flow and filtration drop.")
            ]
          }),
          S(35, "High glucose or protein raises GFR", {
            why: "<p>High glucose or protein keeps water in the filtrate (osmotic diuresis), so <b>less sodium reaches the distal tubule</b>; the macula densa reads that as low flow and <b>raises GFR</b>. That is why uncontrolled diabetics can have a <b>supra-physiologic GFR</b> (hyperfiltration).</p>",
            q: [
              Q("Why can a patient with uncontrolled diabetes have a supra-physiologic GFR?", "Osmotic diuresis lowers distal sodium delivery, which raises GFR", ["High glucose constricts the efferent arteriole directly", "Glucose damages the glomerular filter", "Insulin dilates the renal artery"], "Less sodium reaching the distal tubule signals the kidney to raise filtration.")
            ]
          })
        ],
        review: [
          Q("A patient on ibuprofen with heart failure develops AKI. Which normal protective mechanism was lost?", "Prostaglandin dilation of the afferent arteriole", ["Angiotensin II constriction of the efferent arteriole", "ADH release", "Erythropoietin production"], "NSAIDs remove prostaglandin protection against vasoconstriction."),
          Q("Which pair of changes would lower GFR the most?", "Afferent constriction plus efferent dilation", ["Afferent dilation plus efferent constriction", "Afferent dilation alone", "Efferent constriction alone"], "Less inflow and easier outflow both drop glomerular pressure (standard teaching)."),
          Q("During heavy sympathetic stimulation, renal blood flow:", "Falls", ["Rises", "Stays exactly the same", "Rises only at night"], "Sympathetic constriction of the afferent arteriole reduces renal flow (standard teaching)."),
          Q("The JG complex senses low urine sodium. What happens next?", "Renin is released, starting the RAAS", ["ADH secretion stops", "Erythropoietin falls", "Prostaglandins are blocked"], "Low distal sodium triggers renin.")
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
              Q("Which organ is the only one that can eliminate hydrogen ions from the body?", "The kidneys", ["The lungs", "The liver", "The blood buffers"], "Blood buffers and the lungs cannot remove H+; only the kidneys can."),
              Q("What are the three major urine buffers?", "Bicarbonate, phosphate and ammonia", ["Albumin, hemoglobin and globulin", "Sodium, potassium and chloride", "Urea, creatinine and uric acid"], "Bicarbonate, HPO4 and NH3 carry H+ out in the urine.")
            ]
          }),
          S(37, "Bicarbonate and the slow kidney", {
            why: "<p>CO2 + H2O ⇌ H2CO3 ⇌ H+ + HCO3−. The lungs blow off the CO2 and the kidney regenerates the bicarbonate. Each day the kidney makes a <b>set amount</b> of bicarbonate and is <b>slow to adjust</b>, which is why renal compensation takes days.</p>",
            q: [
              Q("How quickly do the kidneys adjust their daily bicarbonate production?", "Slowly", ["Within seconds", "Within a minute", "They never adjust it"], "The kidney makes a pre-set amount and is slow to change it."),
              Q("When bicarbonate buffers acid, the CO2 formed is removed by the:", "Lungs", ["Kidneys", "Liver", "Skin"], "CO2 is carried away and exhaled while the kidney regenerates bicarbonate.")
            ]
          }),
          S(38, "Ammonia and urea", {
            why: "<p>Protein breakdown makes <b>ammonia</b>; the <b>liver</b> converts it to safer <b>urea</b>, which travels as <b>BUN</b> and is excreted by the kidney. If nitrogen wastes build up, they cause <b>encephalopathy</b>.</p>",
            q: [
              Q("Which organ converts ammonia to urea?", "Liver", ["Kidney", "Lung", "Muscle"], "The liver turns ammonia into the safer compound urea."),
              Q("What happens if nitrogenous wastes are not excreted?", "They build up and can cause encephalopathy", ["They are stored in bone", "They lower the BUN", "They cause hypokalemia only"], "Uremic waste buildup affects the brain.")
            ]
          }),
          S(39, "BUN and creatinine", {
            why: "<p>Acidosis lasting <b>more than 24-48 hours</b> speeds ammonia production and worsens encephalopathy. Creatinine comes from <b>muscle</b>, so frail elderly patients often have a <b>very low creatinine</b> that hides poor function. The slide says creatinine is secreted in the distal tubule; slide 51 (and standard teaching) puts that secretion in the <b>proximal</b> tubule.</p>",
            q: [
              Q("Metabolic acidosis lasting more than 24-48 hours worsens encephalopathy by:", "Speeding up ammonia production", ["Lowering the BUN", "Raising serum sodium", "Blocking erythropoietin"], "Prolonged acidosis accelerates ammonia production."),
              Q("Why might a frail 90-year-old have a very low serum creatinine?", "Little muscle mass", ["Excellent kidney function", "High protein intake", "Dehydration"], "Creatinine comes from muscle, so little muscle means little creatinine."),
              Q("Creatinine is the end product of:", "Muscle breakdown", ["Protein digestion in the gut", "Red cell breakdown", "Purine metabolism"], "Creatinine comes from creatine in skeletal muscle.")
            ]
          }),
          S(40, "Uric acid", {
            why: "<p>Uric acid comes from <b>purines</b> (adenine, guanine). It is filtered, then reabsorbed and secreted in the <b>proximal tubule</b>. Too much in the blood = <b>gout</b>; too much in the urine = <b>stones</b>. High cell turnover (<b>malignancy, chemotherapy</b>) raises production.</p>",
            q: [
              Q("Uric acid is a product of:", "Purine metabolism", ["Muscle breakdown", "Heme breakdown", "Fat metabolism"], "Uric acid comes from the purines adenine and guanine."),
              Q("Where is uric acid reabsorbed and secreted?", "Proximal tubule", ["Collecting duct", "Thin descending loop", "Bladder"], "The slide places uric acid handling in the proximal tubule."),
              Q("Which situation increases uric acid production?", "Chemotherapy for a malignancy", ["A vegetarian diet", "Low muscle mass", "Dehydration alone"], "High cell turnover in cancer and chemo releases purines.")
            ]
          }),
          S(41, "Renal drug elimination", {
            why: "<p>Only <b>unbound</b> (free) drug is filtered. Many drugs are weak acids or bases, so making the urine <b>more acidic or alkaline</b> can speed their elimination, for example alkalinizing urine for aspirin overdose (standard teaching).</p>",
            q: [
              Q("Which drugs can be filtered at the glomerulus?", "Only drugs not bound to plasma proteins", ["Only protein-bound drugs", "Only lipid-soluble drugs", "All drugs equally"], "Protein-bound drug is too large to filter."),
              Q("Why can changing urine pH speed elimination of some drugs?", "Many drugs are weak acids or bases", ["It increases GFR", "It blocks drug metabolism", "It releases drugs from protein"], "Changing urine pH traps ionized weak acids or bases in the urine.")
            ]
          })
        ],
        review: [
          Q("A patient has a metabolic acidosis. Which organ actually removes the excess H+ from the body?", "Kidneys", ["Lungs", "Liver", "Bone"], "Only the kidneys eliminate hydrogen ions."),
          Q("A patient with lymphoma starts chemotherapy. Which waste product will the kidney need to handle in larger amounts?", "Uric acid", ["Creatinine", "Bilirubin", "Ammonia from muscle"], "Cell lysis releases purines, which become uric acid."),
          Q("An elderly woman's creatinine is 0.5 mg/dL. Why can that be misleading?", "Low muscle mass can hide reduced kidney function", ["It always means perfect kidney function", "It means she is dehydrated", "Creatinine is not made in elderly patients"], "Low creatinine can reflect low muscle mass rather than good kidneys.")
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
              Q("Which three endocrine jobs does the kidney have?", "Renin for blood pressure, vitamin D activation for calcium, erythropoietin for red cells", ["Insulin, glucagon and somatostatin", "Cortisol, aldosterone and adrenaline", "ADH, oxytocin and prolactin"], "The slide lists RAAS, vitamin D activation and erythropoietin.")
            ]
          }),
          S(43, "Erythropoietin", {
            why: "<p>EPO, mostly made by the <b>kidney</b>, tells the marrow to make red cells. Its trigger is <b>tissue hypoxia</b>: anemia, high altitude, smoking, or heart and lung disease.</p>",
            q: [
              Q("What stimulates erythropoietin synthesis?", "Tissue hypoxia", ["High blood pressure", "High serum calcium", "High urine sodium"], "Low oxygen delivery tells the kidney to make more EPO."),
              Q("Which of these would raise erythropoietin production?", "Living at high altitude", ["Taking a thiazide", "Eating a high-protein diet", "Having low muscle mass"], "High altitude lowers tissue oxygen and stimulates EPO.")
            ]
          }),
          S(44, "Anemia of CKD", {
            pic: "<ul><li>Figure: healthy kidney → normal EPO → normal number of red blood cells → normal oxygen; damaged kidney → reduced EPO → reduced number of red blood cells → reduced oxygen</li></ul>",
            why: "<p>A damaged kidney makes less EPO, so fewer red cells and less oxygen delivery: <b>anemia of CKD</b>. It is treated with <b>recombinant erythropoietin</b> (covered with the ESAs in CKD).</p>",
            q: [
              Q("Why are CKD patients often anemic?", "The kidneys cannot make enough erythropoietin", ["They lose blood in the urine", "They cannot absorb iron because of high calcium", "Their spleen destroys red cells"], "Damaged kidneys produce less EPO."),
              Q("How can the anemia of CKD be treated?", "Recombinant erythropoietin", ["Calcitriol", "Thiazide diuretics", "ACE inhibitors"], "Replacing the missing hormone treats the anemia.")
            ]
          }),
          S(45, "Vitamin D: a hormone", {
            why: "<p>Active vitamin D <b>raises calcium absorption from the gut</b>, helps regulate calcium in bone, and weakly raises renal calcium absorption. It is activated in two steps: liver, then kidney.</p>",
            q: [
              Q("What is the main action of active (dihydroxy) vitamin D?", "Increasing calcium absorption from the GI tract", ["Increasing calcium excretion in the urine", "Lowering serum phosphorus by itself", "Stimulating erythropoietin"], "Active vitamin D mainly increases gut calcium absorption."),
              Q("Where does vitamin D activation (hydroxylation) occur?", "Liver and kidneys", ["Skin and lungs", "Pancreas and gut", "Bone and spleen"], "The two hydroxylations happen in the liver and kidney.")
            ]
          }),
          S(46, "Two hydroxylations; calcitriol in ESRD", {
            why: "<p>Order matters: <b>liver</b> makes <b>25-hydroxycholecalciferol</b>, then the <b>kidney</b> makes <b>1,25-dihydroxycholecalciferol</b> (calcitriol, the active form). ESRD patients cannot do the second step, so they may need <b>calcitriol</b> to keep their bones mineralized.</p>",
            q: [
              Q("Which form of vitamin D is made in the kidney?", "1,25-dihydroxycholecalciferol", ["25-hydroxycholecalciferol", "Cholecalciferol", "7-dehydrocholesterol"], "The kidney adds the second hydroxyl, making the active 1,25 form."),
              Q("Why might a patient with ESRD need calcitriol?", "Their kidneys cannot convert vitamin D to its active form", ["Their liver cannot make 25-hydroxy vitamin D", "They cannot absorb vitamin D from sunlight", "Calcitriol replaces erythropoietin"], "Without the renal step, they must be given the active vitamin.")
            ]
          })
        ],
        review: [
          Q("A dialysis patient has low calcium and bone loss. Which missing kidney step is responsible?", "Converting 25-hydroxy vitamin D to 1,25-dihydroxy vitamin D", ["Converting ammonia to urea", "Releasing renin", "Converting angiotensin I to II"], "The kidney does the final activation of vitamin D."),
          Q("A smoker with COPD has a high hematocrit. Which kidney hormone explains it?", "Erythropoietin", ["Renin", "Calcitriol", "Aldosterone"], "Chronic hypoxia drives EPO, which raises red cell mass."),
          Q("Which is NOT one of the kidney's endocrine functions in this deck?", "Making cortisol", ["Releasing renin", "Activating vitamin D", "Making erythropoietin"], "Cortisol comes from the adrenal gland, not the kidney.")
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
              Q("Why is the race-free 2021 CKD-EPI equation better?", "Older race coefficients could delay recognizing CKD in Black patients", ["It is easier to calculate by hand", "It does not need a serum creatinine", "It is only for children"], "The race term made eGFR look better than it was, hiding CKD."),
              Q("What is creatinine clearance used for today?", "Dosing some medications", ["Staging CKD", "Diagnosing AKI by KDIGO", "Screening for diabetes"], "The slide says CrCl is now used infrequently, mainly to dose some drugs.")
            ]
          }),
          S(48, "Creatinine", {
            why: "<p>Creatinine comes from <b>muscle creatine and dietary meat</b>, is released at a fairly steady rate and is freely filtered. It goes <b>up after a meat meal</b> and <b>down with a vegetarian diet, malnutrition, amputation or muscle wasting</b>, none of which reflect the kidney.</p>",
            q: [
              Q("Which of these lowers serum creatinine without any change in kidney function?", "Amputation", ["A large meat meal", "Heavy weightlifting", "Dehydration"], "Less muscle makes less creatinine."),
              Q("Where does creatinine come from?", "Creatine in skeletal muscle and dietary meat", ["Red cell breakdown", "Liver protein synthesis", "Bone turnover"], "Creatinine is made from muscle creatine and meat intake.")
            ]
          }),
          S(49, "Creatinine clearance", {
            why: "<p>CrCl = blood cleared of creatinine per minute. Normal: <b>97-137 mL/min in males</b>, <b>88-128 mL/min in females</b>. Measuring it directly needs a cumbersome <b>24-hour urine</b>.</p>",
            q: [
              Q("Measuring creatinine clearance directly requires:", "A 24-hour urine collection", ["A renal biopsy", "A CT with contrast", "An arterial blood gas"], "Direct CrCl needs a 24-hour urine creatinine."),
              Q("Normal creatinine clearance in males is about:", "97-137 mL/min", ["30-60 mL/min", "60-90 mL/min", "150-200 mL/min"], "The slide gives 97-137 mL/min for males and 88-128 for females.")
            ]
          }),
          S(50, "Cockcroft-Gault", {
            why: "<p>Instead of a 24-hour urine, CrCl is <b>calculated with Cockcroft-Gault</b> (age, weight, sex, serum creatinine; standard teaching). CrCl is <b>higher</b> with lots of muscle (athletes) and pregnancy, and <b>lower</b> in the old, frail, underweight or amputees.</p>",
            q: [
              Q("Which equation calculates creatinine clearance?", "Cockcroft-Gault", ["2021 CKD-EPI", "MDRD", "Friedewald"], "Cockcroft-Gault estimates CrCl."),
              Q("Creatinine clearance is increased in:", "Pregnancy and athletes with high muscle mass", ["Frail older adults", "Amputees", "Underweight patients"], "More muscle and pregnancy raise CrCl.")
            ]
          }),
          S(51, "Creatinine clearance overestimates GFR", {
            why: "<p>Because the <b>proximal tubule also secretes</b> creatinine, more leaves than was filtered, so CrCl <b>overestimates true GFR by 10-20% or more</b>. Think of CrCl as the <b>upper limit</b> of the real GFR. eGFR (2021 CKD-EPI) is printed on every chemistry panel.</p>",
            q: [
              Q("Why does creatinine clearance overestimate the true GFR?", "Creatinine is also secreted by the proximal tubule", ["Creatinine is reabsorbed in the loop", "Creatinine is made by the kidney", "The 24-hour urine is always incomplete"], "Tubular secretion adds creatinine beyond what was filtered."),
              Q("By about how much does CrCl overestimate GFR?", "10-20% or more", ["1-2%", "50%", "It underestimates GFR"], "The slide says roughly 10-20% or more."),
              Q("Creatinine clearance represents what relative to the true GFR?", "The upper limit", ["The lower limit", "The exact value", "An unrelated number"], "Since it overestimates, the true GFR is at or below it.")
            ]
          }),
          S(52, "Dosing and normal GFR", {
            why: "<p>Some drugs are dosed by CrCl, but <b>more commonly eGFR</b> is used. Normal GFR is about <b>130 (men) and 120 (women) mL/min/1.73 m²</b>, with wide variation by age, sex and size.</p>",
            q: [
              Q("Normal GFR in men and women is about:", "130 and 120 mL/min/1.73 m²", ["60 and 50 mL/min/1.73 m²", "200 and 180 mL/min/1.73 m²", "90 and 90 mL/min/1.73 m²"], "The slide gives about 130 for men and 120 for women."),
              Q("Which measure is more commonly used to dose-adjust drugs for kidney dysfunction?", "eGFR", ["Creatinine clearance", "BUN", "Urine output"], "The slide says eGFR is now used more commonly.")
            ]
          }),
          S(53, "Creatinine and GFR at steady state", {
            why: "<p>When function is <b>stable</b> (normal or stable CKD), a <b>rise in creatinine almost always means GFR fell</b>, and that rise is how AKI is diagnosed.</p>",
            q: [
              Q("In a patient with stable CKD, a rise in serum creatinine almost always means:", "GFR has fallen", ["The patient ate meat", "The lab is wrong", "GFR has risen"], "At steady state, a creatinine rise reflects lower filtration."),
              Q("A rise in serum creatinine in a stable patient leads to which diagnosis?", "Acute kidney injury", ["Nephrotic syndrome", "Renal artery stenosis", "Diabetes insipidus"], "The slide says that patient is diagnosed with AKI.")
            ]
          }),
          S(54, "Losing nephrons does not halve GFR", {
            why: "<p>Remaining nephrons <b>hyperfilter</b> and reabsorb more, so losing <b>half the kidney mass does not mean half the GFR</b>. Creatinine can stay near normal while a lot of nephrons are gone.</p>",
            q: [
              Q("A kidney donor loses half of total kidney mass. What happens to GFR?", "It falls by less than half because remaining nephrons hyperfilter", ["It falls by exactly half", "It falls to zero", "It doubles"], "Compensatory hyperfiltration keeps GFR above half."),
              Q("How do remaining nephrons adapt after nephron loss?", "Compensatory hyperfiltration and more reabsorption", ["They shut down", "They secrete more protein", "They stop responding to ADH"], "Surviving nephrons work harder.")
            ]
          }),
          S(55, "When creatinine misleads", {
            why: "<p>Out of <b>steady state</b> (early AKI), creatinine has not had time to rise, so it <b>lags</b> and overstates GFR. Once <b>dialysis</b> starts, it removes creatinine, so you <b>cannot</b> judge kidney function by creatinine, except that a creatinine that keeps falling on non-dialysis days means recovery (speaker notes).</p>",
            q: [
              Q("Why is serum creatinine unreliable early in AKI?", "Creatinine has not had time to accumulate", ["Creatinine falls in AKI", "AKI raises muscle mass", "Creatinine is secreted faster in AKI"], "Out of steady state, creatinine lags behind the real fall in GFR."),
              Q("A dialysis patient's creatinine keeps falling on days without dialysis. What does that suggest?", "Recovery of renal function", ["Worsening AKI", "Lab error", "Muscle gain"], "The speaker notes say this signals the kidney is recovering."),
              Q("Why can't you assess kidney function by serum creatinine once dialysis starts?", "Dialysis removes creatinine", ["Dialysis raises creatinine", "Creatinine is no longer made", "Dialysis patients have no muscle"], "The machine clears creatinine, so it no longer reflects the kidney.")
            ]
          }),
          S(56, "Case: Sally and Macrobid", {
            why: "<p>An 89-year-old who weighs 105 lb can have a <b>reassuring eGFR (78)</b> but a <b>low CrCl (48)</b>, because Cockcroft-Gault factors in age and weight. Macrobid (nitrofurantoin) is dosed by CrCl and, per the speaker notes, is <b>contraindicated with CrCl &lt; 60</b>, so the pharmacist was right.</p>",
            q: [
              Q("Sally's eGFR is 78 but her CrCl is 48. Why was Macrobid not filled?", "Macrobid is contraindicated when CrCl is below 60", ["Her eGFR is too low for Macrobid", "Macrobid is contraindicated after breast cancer", "Macrobid cannot treat cystitis"], "Per the speaker notes, Macrobid needs a CrCl of at least 60."),
              Q("Why is Sally's CrCl so much lower than her eGFR?", "Cockcroft-Gault factors in her age and low weight", ["Her eGFR was measured with a 24-hour urine", "She has a new AKI", "Her breast cancer has recurred"], "An 89-year-old weighing 105 lb gets a much lower calculated CrCl."),
              Q("What is the generic name of Macrobid?", "Nitrofurantoin", ["Ciprofloxacin", "Trimethoprim-sulfamethoxazole", "Cephalexin"], "Macrobid is nitrofurantoin (standard teaching).")
            ]
          }),
          S(57, "Case: Jordan and Levaquin", {
            why: "<p>Cockcroft-Gault has a sex term, so Jordan's CrCl is <b>31</b> using sex assigned at birth (Levaquin <b>500 mg every 48 h</b>) or <b>38</b> using gender identity (<b>750 mg every 48 h</b>). The point: CrCl is an estimate, and the sex used changes the dose band, so use clinical judgment (and testosterone raises muscle mass; standard teaching).</p>",
            q: [
              Q("With a CrCl of 31, which Levaquin dose does the slide give?", "500 mg every 48 hours", ["750 mg every 48 hours", "750 mg every 24 hours", "250 mg every 24 hours"], "CrCl 20-34 gets 500 mg every 48 hours."),
              Q("Why does Jordan's CrCl change depending on the sex used?", "The Cockcroft-Gault equation includes a sex term", ["eGFR includes a race term", "Testosterone lowers creatinine", "Levaquin is cleared by the liver"], "The female sex factor lowers the calculated CrCl."),
              Q("What is the generic name of Levaquin?", "Levofloxacin", ["Ciprofloxacin", "Moxifloxacin", "Azithromycin"], "Levaquin is levofloxacin (standard teaching).")
            ]
          })
        ],
        review: [
          Q("A muscular 25-year-old bodybuilder has a creatinine of 1.4 mg/dL and a normal UA. What is the most likely explanation?", "High muscle mass raises creatinine", ["He has stage 3 CKD", "He has AKI from ATN", "He has a vegetarian diet"], "More muscle makes more creatinine without kidney disease."),
          Q("A patient's creatinine rose from 0.9 to 1.1 within the first hours of shock. Why might true GFR be much worse than that suggests?", "Creatinine lags because the patient is not at steady state", ["Creatinine overestimates damage early", "Shock lowers creatinine production to zero", "Creatinine is reabsorbed in shock"], "Early in AKI, creatinine has not yet accumulated."),
          Q("Which is a reason eGFR and CrCl can lead to different drug decisions?", "CrCl factors in age and weight, so it can be much lower in small elderly patients", ["eGFR uses a 24-hour urine", "CrCl ignores serum creatinine", "eGFR includes race"], "Cockcroft-Gault uses weight and age, which shift the result."),
          Q("Which equation should a lab use to report eGFR in adults?", "Race-free 2021 CKD-EPI", ["2009 CKD-EPI with race", "Cockcroft-Gault", "MDRD with race"], "The 2021 CKD-EPI equation is race-free and current.")
        ]
      }
    ]
  });
})();
