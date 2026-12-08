/*
  Medications: Sodium Disorders treatments (GU Medications tool): the vaptans, salt tablets, urea, 3% saline and the
  IV fluids, plus a "which treatment for which hyponatremia" guide. Loop diuretics and thiazides live in
  meds-gu-kidney.js with a Sodium Disorders tag. Source: sodium-disorders slides 40-42, 47, 75-76, 96-106, 109-122, 126,
  130-131, 138-140. The 3% bolus and correction limits are tested because LO 11 and 13 ask for them; no other doses.
  Only append questions.
*/
(function () {
  "use strict";
  var H = window.DiseaseContent, M = window.MedContent;
  var Tbl = H.Tbl, HY = H.HY, Mn = H.Mn, Q = H.Q, L = H.L, Med = M.Med, Guide = M.Guide, ul = M.ul;
  var NA = ["Sodium Disorders"];

  window.GU_MEDS_SODIUM = L("meds-sodium", "Sodium and fluid treatments", [

    Med("med-tolvaptan", "Tolvaptan (Samsca)", "Oral selective V2 (vasopressin) receptor blocker: forces a free-water diuresis", NA, {
      uses: ul(["<strong>Hospitalized</strong> patients with <strong>symptomatic hyponatremia (Na &lt; 125)</strong> resistant to other methods.", "Works in <strong>euvolemic</strong> (SIADH) and <strong>hypervolemic</strong> (heart failure) hyponatremia; no HF contraindication."]),
      moa: "<p>Blocks <strong>V2 receptors</strong> in the collecting duct so ADH can't insert water channels: a <strong>selective free-water diuresis</strong> (aquaresis) that raises serum sodium.</p>",
      avoid: ul(["<strong>Liver disease</strong> (contraindicated): liver injury, and GI bleeding risk in liver disease.", "CrCl &lt; 10: no effect.", "Hypovolemic hyponatremia (standard teaching): they need volume, not water loss."]),
      se: ul(["<strong>Thirst</strong>, dry mouth, increased voiding, nausea.", "Liver injury: <strong>monitor AST/ALT</strong>.", "Overcorrection: monitor sodium closely."]),
      pearls: ul(["<strong>Start in the hospital</strong>; maximum <strong>30 days</strong>.", "Many drug-drug interactions (hepatic metabolism) and a <strong>grapefruit</strong> interaction.", "The patient may <strong>NOT</strong> drink more to quench the thirst.", "Very expensive."]) + HY("Samsca = tolvaptan = oral V2, in hospital, ≤ 30 days, not in liver disease.")
    }, [
      Q("avoid", "A man with cirrhosis and Na 122 has failed fluid restriction. Why is tolvaptan (Samsca) a poor choice?", ["It is contraindicated in liver disease", "It worsens heart failure", "It causes hyperkalemia", "It must be given IV"], 0, "Tolvaptan can injure the liver and raises GI bleeding risk in liver disease."),
      Q("pearls", "Where must tolvaptan (Samsca) be started?", ["In the hospital", "At home with weekly labs", "In clinic with no labs", "Only in the ICU on dialysis"], 0, "Sodium can rise fast, so it is started under close monitoring."),
      Q("se", "A patient on tolvaptan (Samsca) is very thirsty and asks to drink more. What do you say?", ["No, keep fluids restricted", "Yes, drink freely", "Drink only sports drinks", "Stop the drug and drink"], 0, "Drinking more would cancel the free-water diuresis."),
      Q("moa", "Which receptor does tolvaptan (Samsca) block?", ["V2 only", "V1A and V2", "The aldosterone receptor", "The Na-K-2Cl transporter"], 0, "Tolvaptan is the selective V2 antagonist."),
      Q("se", "Which labs do you follow on tolvaptan (Samsca)?", ["AST/ALT and sodium", "Hemoglobin and platelets", "TSH and cortisol", "Lipids and A1c"], 0, "It can cause liver injury and overcorrect sodium.")
    ]),

    Med("med-conivaptan", "Conivaptan (Vaprisol)", "IV V1A and V2 receptor blocker for short inpatient use, mainly heart failure with hyponatremia", NA, {
      uses: ul(["Hospitalized, symptomatic hyponatremia (Na &lt; 125) resistant to other methods, <strong>mainly heart failure with hyponatremia</strong>."]),
      moa: "<p>Blocks <strong>V1A and V2</strong> receptors: V2 blockade causes the free-water diuresis; V1A is the vasoconstrictive vasopressin receptor it also reaches.</p>",
      avoid: ul(["Not recommended in <strong>liver or renal disease</strong>.", "Many drug-drug interactions."]),
      se: ul(["Thirst, polyuria, overcorrection of sodium (standard teaching for the class)."]),
      pearls: ul(["<strong>IV</strong>; use limited to <strong>4 days</strong>.", "Patients must not increase free water intake."]) + HY("Vaprisol = conivaptan = IV V1A + V2, ≤ 4 days, heart failure.")
    }, [
      Q("pearls", "How long can conivaptan (Vaprisol) be used?", ["Up to 4 days", "Up to 30 days", "Lifelong", "One dose only"], 0, "Conivaptan is a short IV course."),
      Q("uses", "A hospitalized woman with decompensated heart failure has symptomatic Na 121 despite restriction and a loop. Which IV vaptan fits?", ["Conivaptan (Vaprisol)", "Tolvaptan (Samsca)", "Desmopressin (DDAVP)", "Spironolactone (Aldactone)"], 0, "Conivaptan is the IV vaptan mainly used in HF with hyponatremia."),
      Q("moa", "Which receptors does conivaptan (Vaprisol) block?", ["V1A and V2", "V2 only", "Beta-1 and beta-2", "Mineralocorticoid"], 0, "Unlike tolvaptan it also reaches V1A receptors.")
    ]),

    Med("med-salt-tabs", "Oral sodium chloride tablets (salt tablets)", "1 g NaCl tablets: a slow, gentle salt load without water", NA, {
      uses: ul(["<strong>SIADH</strong> (step 3, with meals), <strong>psychogenic polydipsia</strong>, <strong>low-solute diet</strong> (beer potomania, tea and toast) when fluid restriction isn't enough.", "<strong>Cerebral salt wasting</strong>: chronic replacement."]),
      moa: "<p>Adds <strong>solute without water</strong>. The kidney must excrete the extra solute, and free water leaves with it, so serum sodium rises.</p>",
      avoid: ul(["<strong>Hypervolemic hyponatremia</strong> (heart failure, cirrhosis): contraindicated; the salt worsens overload."]),
      se: ul(["Edema and fluid retention, GI upset (standard teaching)."]),
      pearls: ul(["Gentler and slower than 3% saline.", "9 g of oral salt has about the sodium of 1 L of NS (154 mEq) without the water; 1 g ≈ 35 mL of 3% saline."]) + HY("Salt tabs: yes in SIADH and low-solute; NO in HF or cirrhosis.")
    }, [
      Q("avoid", "A man with cirrhosis, ascites and Na 127 was prescribed salt tablets. What is wrong?", ["They are contraindicated in hypervolemic hyponatremia", "The dose is too small", "They must be IV", "Nothing is wrong"], 0, "Extra salt worsens ascites and edema."),
      Q("moa", "A woman with SIADH asks how salt tablets help if her problem is too much water. What do you tell her?", ["They give your kidney solute to carry the water out", "They block ADH", "They pull water into your cells", "They make you thirstier"], 0, "More solute in the urine takes more free water with it."),
      Q("uses", "A woman with SIADH is still at Na 128 after a week of fluid restriction. What is the next step in the deck?", ["Salt tablets with meals", "IV normal saline", "D5W", "A loop diuretic alone"], 0, "Salt tablets are step 3 of SIADH treatment.")
    ]),

    Med("med-urea", "Urea (oral)", "An osmolyte taken with meals that causes an osmotic diuresis of free water", NA, {
      uses: ul(["Hyponatremia from a <strong>low-solute diet</strong> (beer potomania, tea and toast); also SIADH (standard teaching).", "May be paired with fluid restriction at first."]),
      moa: "<p>Urea is <strong>freely filtered</strong> into the urine; its osmotic weight pulls free water with it (<strong>osmotic diuresis</strong>), raising serum sodium.</p>",
      avoid: ul(["Not first line when the patient is hypovolemic (they need volume) (standard teaching)."]),
      se: ul(["Poor taste and GI upset (standard teaching)."]),
      pearls: ul(["<strong>Very inexpensive and safe.</strong>", "Given as a dietary supplement with meals."]) + HY("Urea = solute for the low-solute patient.")
    }, [
      Q("uses", "A malnourished elder on a tea-and-toast diet has Na 126 despite fluid restriction. Which cheap, safe add-on fits?", ["Urea with meals", "Tolvaptan (Samsca)", "3% saline infusion", "Desmopressin (DDAVP)"], 0, "Urea supplies the solute she needs to excrete water."),
      Q("moa", "How does urea raise serum sodium?", ["It is filtered and pulls free water into the urine", "It blocks V2 receptors", "It adds sodium to the blood", "It suppresses thirst"], 0, "Urea causes an osmotic diuresis of free water."),
      Q("pearls", "A heavy beer drinker with Na 125 and very dilute urine needs more solute and has little money. Which option does the deck call very inexpensive and safe?", ["Urea", "Tolvaptan (Samsca)", "Conivaptan (Vaprisol)", "3% saline"], 0, "Urea is cheap, safe and supplies the missing solute.")
    ]),

    Med("med-hypertonic-saline", "3% hypertonic saline", "A small, quick salt load to lift sodium out of the danger range in severe hyponatremia", NA, {
      uses: ul(["<strong>Severe symptoms</strong> of hyponatremia (seizures, obtundation, respiratory arrest) or a <strong>rapidly falling sodium</strong>.", "Occasionally cerebral salt wasting; severe hypervolemic cases (it worsens overload; consider dialysis)."]),
      moa: "<p>513 mmol/L sodium, osmolality 1,025: pulls water out of swollen brain cells and raises serum sodium quickly.</p>",
      avoid: ul(["Raising sodium more than <strong>4-6 mEq/L</strong> acutely or <strong>8 in 24 h</strong>: risks osmotic demyelination.", "Chronic, asymptomatic hyponatremia: use slow, non-emergent treatment instead."]),
      se: ul(["<strong>Overcorrection → osmotic demyelination</strong> (2-6 days later).", "Volume overload."]),
      pearls: ul(["Give <strong>100 mL over 10 minutes</strong>; recheck Na in 1-2 h; up to <strong>two more boluses</strong>; check Na hourly.", "Goal: <strong>1-2 mEq/L/h to a total of 4-6</strong>, then slow correction.", "About 1 mEq Na per 2 mL."]) + HY("3%: 100 mL over 10 min, +4-6, never > 8 in 24 h.")
    }, [
      Q("uses", "An 18-year-old who took ecstasy and drank water all day is barely responsive with Na 118. What do you give?", ["100 mL of 3% saline over 10 minutes", "2 L of normal saline", "Oral salt tablets", "Tolvaptan (Samsca)"], 0, "Severe symptoms need a quick partial correction with 3% saline."),
      Q("pearls", "What is the target rise with urgent 3% saline?", ["4-6 mEq/L", "10-12 mEq/L", "To 135", "1 mEq/L total"], 0, "Just enough to get out of danger, then go slow."),
      Q("se", "What is the main danger of giving too much 3% saline in chronic hyponatremia?", ["Osmotic demyelination syndrome", "Hypokalemia", "Cerebral salt wasting", "Diabetes insipidus"], 0, "Fast correction injures an adapted brain.")
    ]),

    Med("med-iv-fluids", "IV fluids: 0.9% NS, lactated Ringer's, D5W", "Isotonic fluids fill the ECF; D5W is free water", NA, {
      uses: ul(["<strong>NS or LR</strong>: hypotensive hypovolemia; <strong>hypovolemic hyponatremia</strong>; isotonic (irrigation-fluid) hyponatremia; hypotensive hypernatremia first; cerebral salt wasting.", "<strong>D5W</strong> (free water): hypernatremia in a non-hypotensive patient; <strong>re-lowering sodium</strong> after overcorrection or in ODS."]),
      moa: Tbl(["Fluid", "Contents", "Stays intravascular"], [["0.9% NS", "Na 154, Cl 154, osm 310", "25% (100% stays in the ECF)"], ["Lactated Ringer's", "Na 130, Cl 109, K 4, osm 275", "25%"], ["D5W", "Dextrose metabolized at once: free water", "8.3%"]]),
      avoid: ul(["<strong>NS in SIADH</strong>: the sodium is excreted and the water kept, so sodium falls further.", "<strong>Hypotonic fluids</strong> (D5W, D5 ½NS) in post-op patients with pain: a classic cause of hyponatremia."]),
      se: ul(["NS in hypovolemic hyponatremia: volume repletion turns off ADH, and a water diuresis can <strong>overcorrect</strong>; check Na every 4 h."]),
      pearls: ul(["Oral rehydration solution (Pedialyte, Infalyte, Rehydralyte) is the first choice for mild hypovolemia; juice and soda have too much sugar and too little sodium.", "The deck calls LR a colloid; it is a crystalloid (standard teaching)."]) + HY("Hypotensive → NS/LR. Free water needed → D5W. SIADH → not NS.")
    }, [
      Q("avoid", "A woman with SIADH from lung cancer is given 1 L of NS and her sodium falls. Why?", ["The sodium was excreted while ADH kept some water", "NS is hypotonic", "The tumor absorbed the sodium", "She was hypovolemic all along"], 0, "In SIADH, saline's salt leaves and its water stays."),
      Q("uses", "A tube-fed, normotensive woman has Na 162. Which fluid replaces her deficit?", ["Free water (D5W or tube flushes)", "0.9% NS", "3% saline", "Lactated Ringer's bolus"], 0, "Hypernatremia without hypotension needs free water, given slowly."),
      Q("uses", "A man with diarrhea and hyponatremia has BP 82/50. Which fluid?", ["0.9% NS", "D5W", "Free water restriction", "3% saline"], 0, "Hypovolemic hyponatremia needs isotonic volume."),
      Q("moa", "About how much of a liter of D5W stays in the vessels?", ["About 8%", "About 25%", "100%", "About 50%"], 0, "D5W behaves as free water and spreads mostly into cells.")
    ]),

    Guide("guide-hyponatremia-tx", "Hyponatremia: which treatment for which cause", "Danger first (3% saline), then match the tool to the cause", NA, [
      H.S("pick", "Treatment by cause", Tbl(["Cause", "Best treatments", "Avoid"], [
        ["Severe symptoms or falling fast", "3% saline 100 mL over 10 min (+4-6)", "Correcting more than 8 in 24 h"],
        ["Hypovolemic (GI loss, diuretics, adrenal, CSW)", "0.9% NS; stop the diuretic; replace steroids", "Fluid restriction"],
        ["SIADH", "Fix cause → restrict water → salt tablets; urea or a vaptan", "Normal saline"],
        ["Polydipsia, beer potomania, tea and toast", "Restrict water; salt tablets and/or urea", "Hypotonic fluids"],
        ["Hypervolemic (HF, cirrhosis, nephrotic)", "Fluid ≤ 1200 mL, 2 g Na, loop diuretic; vaptan if refractory", "Salt tablets; tolvaptan in liver disease"],
        ["Isotonic (irrigation fluid)", "0.9% NS", ""],
        ["Hypertonic (glucose)", "Treat the glucose", "3% saline"]
      ])),
      H.S("limits", "Speed limits", ul(["0.5 mEq/L/h; max 8-10 in 24 h and &lt; 18 in 48 h.", "Check Na every 4 h (hourly on 3%).", "Overcorrected? Re-lower with D5W."]))
    ], [
      Q("pick", "A euvolemic woman with SIADH from sertraline has Na 128 and mild symptoms. What is the first step?", ["Stop or change the sertraline", "Give 2 L of NS", "Start tolvaptan (Samsca)", "Give 3% saline"], 0, "Fixing the cause is step one in SIADH."),
      Q("pick", "A man with HFrEF and pulmonary edema has Na 123. Which plan fits?", ["Loop diuretic, 2 g Na diet, fluid restriction", "Salt tablets and NS", "Urea and free water", "3% saline infusion"], 0, "Hypervolemic hyponatremia needs salt and water removed."),
      Q("limits", "A patient's sodium was 114 this morning. What is the most it should rise in 24 hours?", ["About 8 mEq/L", "About 18 mEq/L", "About 2 mEq/L", "To 135"], 0, "The 24-hour cap is 8 to 10.")
    ])
  ]);
}());
