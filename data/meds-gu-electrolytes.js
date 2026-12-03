/*
  Medications: potassium, magnesium, phosphate and chloride drugs (GU Medications tool).
  Source: electrolytes slides 33, 46-47, 60-62, 81, 83, 88-89, 94-95, 111, 141-142, 156-158;
  ckd-part-4 slides 46-48. Doses ARE tested here because the Electrolytes LOs ask for them.
  Only append questions.
*/
(function () {
  "use strict";
  var H = window.DiseaseContent, M = window.MedContent;
  var Tbl = H.Tbl, HY = H.HY, Q = H.Q, L = H.L, Med = M.Med, Guide = M.Guide, ul = M.ul;
  var LY = ["Electrolytes"];

  window.GU_MEDS_POTASSIUM = L("meds-potassium", "Potassium: replacing and lowering", [

    Med("med-kcl-oral", "Oral potassium chloride (K-Dur, Klor-Con) and potassium bicarbonate", "First choice for mild to moderate hypokalemia; 10 mEq raises the serum K about 0.1", LY, {
      uses: ul(["Mild to moderate <strong>hypokalemia</strong> (K 3.0-3.5 without serious symptoms).",
        "<strong>Potassium chloride</strong> is used most often (liquid, tablet or capsule).",
        "<strong>Potassium bicarbonate</strong> when there is also a <strong>metabolic acidosis</strong> (pH &lt; 7.4).",
        "Hypochloremia needing more chloride after saline: KCl 10-40 mEq PO daily."]),
      moa: "<p>Replaces the potassium the body is missing; the chloride also corrects the hypochloremia and alkalosis that usually come with it (standard teaching).</p>",
      avoid: ul(["Hyperkalemia or kidney failure without close monitoring (standard teaching).", "Self-treating cramps with supplements is a cause of <strong>hyperkalemia</strong>."]),
      se: ul(["GI upset; the <strong>20 mEq tablet is a large \"horse pill\"</strong> some patients cannot swallow.", "Overshoot into hyperkalemia."]),
      pearls: ul(["Dose: <strong>10-20 mEq 2-4 times a day</strong> (20-80 mEq/day total).",
        "<strong>10 mEq raises serum K by about 0.1 mEq/L</strong>: a K of 3.4 needs about 10 mEq to reach 3.5.",
        "Low magnesium must be fixed too, or the potassium won't stay up (standard teaching)."]) +
        HY("PO KCl 10-20 mEq 2-4×/day; 10 mEq ≈ +0.1. Acidotic? Use potassium bicarbonate.")
    }, [
      Q("pearls", "A 50-year-old on hydrochlorothiazide has a potassium of 3.3 and no symptoms. About how much oral KCl brings him to 3.5?", ["About 20 mEq", "About 5 mEq", "About 80 mEq", "About 200 mEq"], 0, "Each 10 mEq of oral potassium raises the serum level about 0.1 mEq/L, so 0.2 needs about 20 mEq."),
      Q("uses", "A 34-year-old with chronic diarrhea has a potassium of 3.1 and a pH of 7.30. Which oral potassium salt fits best?", ["Potassium bicarbonate", "Potassium chloride only", "Potassium phosphate only", "Magnesium oxide (Mag-Ox)"], 0, "Potassium bicarbonate replaces potassium and also treats the metabolic acidosis."),
      Q("pearls", "What is the usual oral KCl regimen for mild hypokalemia in the Electrolytes lecture?", ["10-20 mEq 2-4 times a day", "40 mEq IV push once", "100 mEq once a week", "5 mEq at bedtime only"], 0, "Oral repletion is 10-20 mEq two to four times a day, 20-80 mEq total."),
      Q("se", "An 80-year-old stops taking her potassium after one day and says she cannot swallow it. Which product is she probably on?", ["The 20 mEq KCl tablet", "Potassium chloride liquid", "Potassium bicarbonate powder", "Intravenous potassium chloride"], 0, "The 20 mEq tablet is a large pill that some patients cannot tolerate, so liquid or smaller tablets help.")
    ]),

    Med("med-kcl-iv", "Intravenous potassium chloride", "For K under 3.0 or serious symptoms: 20 mEq in 250 mL NS at 100 mL/h, never over 10 mEq/h, on a monitor", LY, {
      uses: ul(["<strong>Severe hypokalemia</strong>: K &lt; 3.0 and/or serious findings (arrhythmias, marked weakness, rhabdomyolysis, poor breathing, paralysis).", "Then switch to the oral regimen."]),
      moa: "<p>Delivers potassium straight into the ECF; given slowly because a fast rise in serum K stops the heart (standard teaching).</p>",
      avoid: ul(["<strong>Never a rapid bolus or IV push</strong>: use an infusion pump.", "Do not exceed <strong>10 mEq per hour</strong>."]),
      se: ul(["Hyperkalemic arrhythmia if given too fast.", "Burning at the IV site (standard teaching)."]),
      pearls: ul(["Recipe: <strong>20 mEq KCl in 250 mL of 0.9% NS at 100 mL/hour</strong>.",
        "<strong>Continuous EKG monitoring</strong>.",
        "Recheck <strong>K every 3 hours</strong> until above 3.0 and symptoms resolve, then go to oral.",
        "Hypochloremia needing chloride after saline: KCl 20 mEq IV per hour."]) +
        HY("IV KCl: 20 mEq in 250 mL NS at 100 mL/h, ≤ 10 mEq/h, pump + monitor, K every 3 h.")
    }, [
      Q("pearls", "A 62-year-old has a potassium of 2.6 with PVCs. What is the IV potassium order from the lecture?", ["20 mEq KCl in 250 mL NS at 100 mL/h", "40 mEq KCl IV push over 1 minute", "10 mEq KCl in 50 mL over 5 minutes", "80 mEq KCl in 1 L over 1 hour"], 0, "Severe hypokalemia gets 20 mEq in 250 mL of normal saline at 100 mL/h on a pump."),
      Q("avoid", "A nurse asks how fast IV potassium can run on the floor. What is the limit?", ["No more than 10 mEq per hour", "No more than 40 mEq per hour", "Any rate if on a pump", "No more than 1 mEq per hour"], 0, "IV potassium cannot exceed 10 mEq/h because a fast rise in potassium causes arrhythmias."),
      Q("pearls", "A 70-year-old is getting IV KCl for a potassium of 2.7 with weakness. How often is potassium rechecked?", ["Every 3 hours until above 3.0", "Once at 24 hours", "Only if symptoms return", "Every 15 minutes for a day"], 0, "Potassium is checked every 3 hours until it is above 3.0 and the symptoms resolve."),
      Q("uses", "A 45-year-old has a potassium of 2.8 and new muscle weakness that is making it hard to breathe. Which route?", ["Intravenous KCl with an EKG monitor", "Oral KCl 10 mEq once daily", "Potassium-rich diet only", "Spironolactone (Aldactone) alone"], 0, "A level under 3.0 with serious symptoms like respiratory weakness needs IV replacement on a monitor.")
    ]),

    Med("med-calcium-iv", "IV calcium (calcium gluconate 10%, calcium chloride 10%)", "Pillar 1 of severe hyperkalemia: stabilizes the cardiac membrane; also treats hypermagnesemia while awaiting dialysis", ["Electrolytes", "CKD Part IV"], {
      uses: ul(["<strong>Severe or symptomatic hyperkalemia</strong> (K &gt; 6, EKG changes): pillar 1, given first.",
        "<strong>Hypermagnesemia</strong> with GFR &lt; 15: 100-200 mg elemental calcium IV over 5-10 minutes while awaiting dialysis."]),
      moa: "<p><strong>Stabilizes the cardiac membrane</strong> against the high potassium; it does <strong>not lower the potassium</strong> at all.</p>",
      avoid: ul(["<strong>Calcium chloride needs a central line</strong> (it is more potent and harsh on veins)."]),
      se: ul(["Vein irritation; hypercalcemia (standard teaching)."]),
      pearls: ul(["<strong>Calcium gluconate 10%: 30 mL over 10 minutes</strong>.",
        "<strong>Calcium chloride 10%: 10 mL over 10 minutes</strong> (more potent, central line).",
        "Buys time only: follow with a shift (pillar 2) and removal (pillar 3)."]) +
        HY("Calcium protects the heart, it doesn't lower K.")
    }, [
      Q("moa", "A 68-year-old on dialysis has a potassium of 7.1 and peaked T waves. Calcium gluconate is given first. What does it do?", ["Stabilizes the cardiac membrane", "Moves potassium into cells", "Removes potassium in the stool", "Raises urine potassium output"], 0, "Calcium protects the heart from the high potassium but does not lower the potassium level."),
      Q("pearls", "What is the calcium gluconate order for severe hyperkalemia in the Electrolytes lecture?", ["10% solution, 30 mL over 10 minutes", "10% solution, 300 mL over 3 hours", "1% solution, 1 mL IV push", "Oral calcium carbonate 500 mg"], 0, "Calcium gluconate 10%, 30 mL over 10 minutes, is pillar 1."),
      Q("avoid", "A 55-year-old with a potassium of 7.4 has only a hand IV. Which calcium is the better choice?", ["Calcium gluconate 10%", "Calcium chloride 10%", "Calcium acetate (PhosLo)", "Calcium carbonate (Tums)"], 0, "Calcium chloride is more potent but needs a central line, so gluconate goes through a peripheral IV."),
      Q("uses", "A 77-year-old with a GFR of 10 took magnesium laxatives and is now hypotensive with no reflexes. What do you give while dialysis is set up?", ["IV calcium, 100-200 mg elemental", "IV magnesium sulfate 2 g", "Oral magnesium citrate", "IV potassium chloride 20 mEq"], 0, "Calcium antagonizes magnesium on the membrane while awaiting dialysis in severe kidney failure.")
    ]),

    Med("med-k-shift", "Shifting potassium into cells: regular insulin with glucose, albuterol (Ventolin, Proventil), sodium bicarbonate", "Pillar 2 of severe hyperkalemia: drives potassium into cells for a few hours", ["Electrolytes", "CKD Part IV"], {
      uses: ul(["Severe hyperkalemia, after calcium: <strong>push extracellular potassium into the cells</strong>."]),
      moa: "<p>Insulin and beta-2 agonists switch on the <strong>Na-K-ATPase pump</strong>, pulling potassium into cells; bicarbonate raises pH so hydrogen leaves cells and potassium enters.</p>",
      avoid: ul(["<strong>Sodium bicarbonate is not monotherapy</strong>; use it mainly when a metabolic acidosis is present.", "Insulin without glucose causes hypoglycemia unless the patient is already hyperglycemic (standard teaching)."]),
      se: ul(["Hypoglycemia (insulin).", "Tachycardia and tremor (albuterol) (standard teaching).", "These same drugs <strong>cause hypokalemia</strong> when given for other reasons (insulin, albuterol, terbutaline, dobutamine, catecholamines)."]),
      pearls: ul(["<strong>Insulin</strong>: 10 units regular insulin in 500 mL D10 over 60 minutes, OR 10 units IV bolus with an amp of <strong>D50</strong> (50 mL, 25 g glucose) first.",
        "<strong>Albuterol 10 mg nebulized</strong>.",
        "<strong>Sodium bicarbonate 50-100 mEq IV slowly</strong> (the slide prints mg), mainly with acidosis.",
        "<strong>Temporary</strong>: potassium comes back out, so follow with removal (binder, loop diuretic or dialysis)."]) +
        HY("Shift = insulin + glucose, albuterol 10 mg neb, bicarbonate if acidotic. Temporary.")
    }, [
      Q("pearls", "A 60-year-old with a potassium of 6.9 got calcium. Next you give 10 units of regular IV insulin. What goes with it?", ["An amp of D50 (25 g glucose)", "20 mEq potassium chloride", "1 L of 3% saline", "Calcium chloride via central line"], 0, "Insulin is given with glucose, either an amp of D50 or in D10, to prevent hypoglycemia."),
      Q("moa", "Why does nebulized albuterol lower serum potassium in hyperkalemia?", ["It activates the Na-K-ATPase pump", "It makes the kidney excrete potassium", "It binds potassium in the colon", "It stabilizes the cardiac membrane"], 0, "Beta-2 agonists switch on the Na-K-ATPase pump, which moves potassium into cells."),
      Q("pearls", "What albuterol dose shifts potassium in severe hyperkalemia per the lecture?", ["10 mg nebulized", "2 puffs of an inhaler", "0.5 mg subcutaneous", "100 mg orally"], 0, "Albuterol for hyperkalemia is 10 mg by nebulizer, far more than an asthma dose."),
      Q("avoid", "A 58-year-old has a potassium of 6.6 and a normal pH. A student wants to treat with sodium bicarbonate alone. Why not?", ["Bicarbonate is not monotherapy", "Bicarbonate raises potassium", "Bicarbonate needs a central line", "Bicarbonate causes hypercalcemia"], 0, "Bicarbonate is an add-on, used mainly when there is a metabolic acidosis, never alone."),
      Q("se", "A 30-year-old with asthma gets continuous albuterol and dobutamine in the ICU. Which electrolyte problem do you expect?", ["Hypokalemia", "Hyperkalemia", "Hypermagnesemia", "Hyperphosphatemia"], 0, "Beta-adrenergic drugs drive potassium into cells and are a listed cause of hypokalemia.")
    ]),

    Med("med-k-binders", "GI potassium binders (sodium polystyrene sulfonate (Kayexalate), sodium zirconium cyclosilicate (Lokelma), patiromer (Veltassa))", "Pillar 3 / non-emergent: bind potassium in the gut so it leaves in the stool", ["Electrolytes", "CKD Part IV"], {
      uses: ul(["<strong>Mild, asymptomatic hyperkalemia</strong> in CKD: an oral/rectal binder alone.",
        "After calcium and insulin in severe hyperkalemia: remove the potassium (with a loop diuretic or dialysis)."]),
      moa: "<p>Cation exchangers: <strong>bind potassium in the GI tract in exchange for other cations</strong>, and it leaves in the stool.</p>" +
        Tbl(["Binder", "How it acts"], [
          ["<strong>Kayexalate</strong> (sodium polystyrene sulfonate)", "Oral or rectal; works within hours, mainly in the <strong>large intestine</strong>; <strong>non-selective</strong> (also binds Mg and Ca); BM within 1-2 hours"],
          ["<strong>Lokelma</strong> (sodium zirconium cyclosilicate)", "Oral; <strong>selective</strong> for potassium; works <strong>within 1 hour</strong> in small and large intestine"],
          ["<strong>Veltassa</strong> (patiromer)", "Oral GI cation exchanger named in the Electrolytes lecture"]
        ]),
      avoid: ul(["Too slow alone for an unstable patient: calcium and shift come first."]),
      se: ul(["Kayexalate also lowers <strong>magnesium and calcium</strong> (non-selective) and causes diarrhea.", "Bowel injury with Kayexalate (standard teaching)."]),
      pearls: ul(["Expect a bowel movement in 1-2 hours after Kayexalate.", "Lokelma is selective and faster."]) +
        HY("Kayexalate = large bowel, non-selective, hours. Lokelma = selective, within 1 hour.")
    }, [
      Q("uses", "A 66-year-old with CKD 4 has a potassium of 5.8, a normal EKG and no symptoms. What is the usual treatment?", ["An oral or rectal potassium binder", "IV calcium chloride via a central line", "Emergency hemodialysis tonight", "IV potassium chloride 20 mEq"], 0, "Mild asymptomatic hyperkalemia gets an oral or rectal GI binder."),
      Q("se", "A 70-year-old takes sodium polystyrene sulfonate (Kayexalate) for weeks and develops a low magnesium. Why?", ["Kayexalate is non-selective", "Kayexalate blocks vitamin D", "Kayexalate is a loop diuretic", "Kayexalate causes renal Mg wasting"], 0, "Kayexalate binds magnesium and calcium as well as potassium."),
      Q("moa", "Which binder is selective for potassium and starts working within 1 hour?", ["Sodium zirconium cyclosilicate (Lokelma)", "Sodium polystyrene sulfonate (Kayexalate)", "Sevelamer carbonate (Renvela)", "Calcium acetate (PhosLo)"], 0, "Lokelma is a selective binder that works within an hour in the small and large intestine."),
      Q("pearls", "A patient asks what to expect after a dose of Kayexalate. What do you tell him?", ["A bowel movement within 1-2 hours", "Dark urine for a few days", "Muscle cramps for a week", "No effect for 3 days"], 0, "Kayexalate works in the large intestine and usually brings a bowel movement in 1-2 hours.")
    ]),

    Guide("guide-hyperk", "Hyperkalemia: the three pillars", "Stabilize, shift, remove, with the doses from the Electrolytes lecture", ["Electrolytes", "CKD Part IV"], [
      H.S("pillars", "The three pillars", Tbl(["Pillar", "Drugs and doses", "Lowers K?"], [
        ["1. <strong>Stabilize</strong> the cardiac membrane", "Calcium gluconate 10% 30 mL over 10 min, or calcium chloride 10% 10 mL over 10 min (central line)", "No"],
        ["2. <strong>Shift</strong> K into cells", "Regular insulin 10 U with D50 (or in 500 mL D10 over 60 min); albuterol 10 mg neb; sodium bicarbonate 50-100 IV if acidotic", "Yes, temporarily"],
        ["3. <strong>Remove</strong> K from the body", "IV furosemide (Lasix) 40-160 mg; GI binder (Kayexalate, Lokelma, patiromer (Veltassa)); dialysis", "Yes, for good"]
      ])),
      H.S("when", "Which situation", ul(["K &gt; 5.5 or symptoms = significant; first rule out a <strong>hemolyzed sample</strong>.",
        "Mild and asymptomatic: oral/rectal binder.", "K &gt; 6 or symptomatic: IV calcium, then insulin + D50, then a binder or dialysis.",
        "Correcting acidemia also helps.", "Causes to stop: potassium supplements, K-sparing diuretics, ACE inhibitors/ARBs (standard teaching)."]))
    ], [
      Q("pillars", "A 64-year-old has a potassium of 7.0 with wide QRS complexes. What is the right order?", ["Calcium, then insulin and glucose, then removal", "Binder, then calcium, then insulin", "Insulin, then dialysis, then calcium", "Loop diuretic, then calcium, then albuterol"], 0, "Protect the heart first, shift potassium in second, then remove it from the body."),
      Q("pillars", "Which drug in the hyperkalemia pillars actually removes potassium from the body?", ["IV furosemide (Lasix)", "Calcium gluconate", "Regular insulin", "Albuterol (Ventolin)"], 0, "Loop diuretics, binders and dialysis remove potassium; calcium, insulin and albuterol do not."),
      Q("when", "A lab calls a potassium of 6.4 on a healthy 25-year-old with a normal EKG; the tube was hard to draw. What first?", ["Repeat the sample to rule out hemolysis", "IV calcium chloride now", "Emergency dialysis", "Insulin and D50 now"], 0, "A hemolyzed sample falsely raises potassium, so it must be ruled out first.")
    ])
  ]);

  window.GU_MEDS_MG_PHOS = L("meds-mg-phos", "Magnesium, phosphate and chloride", [

    Med("med-mg-oral", "Oral magnesium (Slo-Mag, Mag-Delay, magnesium oxide (Mag-Ox))", "Mild, chronic, asymptomatic hypomagnesemia: 240-1000 mg elemental magnesium a day in divided doses", LY, {
      uses: ul(["<strong>Outpatient hypomagnesemia</strong>: mild (0.8-1.4 mEq/L), chronic and asymptomatic."]),
      moa: "<p>Replaces magnesium by mouth; <strong>sustained-release</strong> forms are preferred because they are absorbed better and cause less diarrhea (standard teaching on the reason).</p>",
      avoid: ul(["<strong>Kidney failure</strong>: magnesium as antacids or laxatives is <strong>contraindicated in renal failure</strong> (renal insufficiency is the most common cause of hypermagnesemia)."]),
      se: ul(["Diarrhea (magnesium is a laxative) (standard teaching)."]),
      pearls: ul(["<strong>240-1000 mg elemental magnesium a day</strong>, divided.", "Sustained-release preferred (Slo-Mag, Mag-Delay).", "Common causes to look for: alcohol use, diarrhea/malabsorption, PPIs, diuretics, cisplatin, cyclosporine (standard teaching for some)."]) +
        HY("Mild chronic low Mg: 240-1000 mg/day PO, sustained release.")
    }, [
      Q("pearls", "A 52-year-old with Crohn's disease has a magnesium of 1.2 mEq/L and no symptoms. What is the plan?", ["Oral sustained-release Mg, 240-1000 mg/day", "IV magnesium sulfate 2 g push", "Magnesium citrate 960 mL once", "No treatment until below 0.5"], 0, "Mild chronic asymptomatic hypomagnesemia is treated outpatient with oral sustained-release magnesium."),
      Q("avoid", "A 74-year-old on hemodialysis asks if he can take milk of magnesia for constipation. Why not?", ["Mg products are contraindicated in renal failure", "It causes hypokalemia on dialysis", "It binds his phosphate binder", "It raises his blood sugar"], 0, "Failing kidneys can't excrete magnesium, so magnesium antacids and laxatives cause hypermagnesemia."),
      Q("pearls", "Which form of oral magnesium does the lecture prefer?", ["Sustained-release", "Immediate-release liquid", "Magnesium enema", "Epsom salt baths"], 0, "Sustained-release products like Slo-Mag and Mag-Delay are preferred.")
    ]),

    Med("med-mg-iv", "IV magnesium sulfate", "Unstable or symptomatic hypomagnesemia (torsades); also given for pre-eclampsia, which can cause hypermagnesemia", LY, {
      uses: ul(["<strong>Unstable (torsades)</strong>: 1-2 g IV in 10 mL dextrose over 2-15 minutes.",
        "<strong>Stable but needing IV</strong>: 1-2 g in 50-100 mL D5W or NS over 5-60 minutes, then <strong>4-8 g over 12-24 hours</strong>, repeated until Mg &gt; 0.8 mEq/L.",
        "<strong>Pre-eclampsia/eclampsia</strong> (usual level 5-7 mEq/L)."]),
      moa: "<p>Replaces magnesium directly; magnesium also stabilizes the myocardium in torsades (standard teaching).</p>",
      avoid: ul(["Kidney failure: reduce the dose and monitor; failing kidneys can't clear it (standard teaching)."]),
      se: ul(["<strong>Hypermagnesemia</strong>: loss of reflexes, hypotension, respiratory depression (standard teaching).", "Flushing with fast infusion (standard teaching)."]),
      pearls: ul(["Epsom salt (magnesium sulfate) poisoning and magnesium enemas/laxatives are causes of hypermagnesemia."]) +
        HY("Torsades: 1-2 g Mg sulfate IV over 2-15 min. Stable: 1-2 g over 5-60 min then 4-8 g over 12-24 h.")
    }, [
      Q("uses", "A 48-year-old with alcohol use disorder has torsades de pointes and a magnesium of 0.9. What is the order?", ["1-2 g magnesium sulfate IV over 2-15 min", "Oral magnesium oxide 400 mg daily", "20 mEq KCl IV push", "Calcium gluconate 30 mL over 10 min"], 0, "Unstable hypomagnesemia with torsades gets 1-2 g magnesium sulfate IV over 2-15 minutes."),
      Q("uses", "A stable 60-year-old has a magnesium of 0.6 and a tremor. After 1-2 g IV over an hour, what follows?", ["4-8 g over 12-24 hours", "No more magnesium is needed", "10 g IV push", "Oral Mg only, starting next week"], 0, "Stable patients get a 1-2 g load, then 4-8 g over 12-24 hours until magnesium is above 0.8."),
      Q("se", "A 26-year-old on IV magnesium for pre-eclampsia loses her patellar reflexes. Why?", ["Hypermagnesemia from the infusion", "Hypomagnesemia from the eclampsia", "Hypokalemia from magnesium", "Hypophosphatemia from dextrose"], 0, "IV magnesium for pre-eclampsia is a listed cause of hypermagnesemia, which blunts reflexes.")
    ]),

    Med("med-phos", "Phosphate repletion (oral sodium-potassium phosphate (K-Phos Neutral, Phospha 250 Neutral), IV sodium phosphate)", "Oral for 1.0-2.0 mg/dL; IV for under 1.0, switching to oral at 1.5", LY, {
      uses: ul(["<strong>Moderate hypophosphatemia (1.0-2.0 mg/dL)</strong>: oral combined sodium-potassium phosphate, up to 1000 mmol in 3 divided doses (e.g. 250 three times a day).",
        "<strong>Severe (&lt; 1.0 mg/dL)</strong>: <strong>IV sodium phosphate</strong>, switching to oral once the level reaches <strong>1.5 mg/dL</strong>.",
        "Supplemental phosphate during CRRT prevents dialysis-related hypophosphatemia."]),
      moa: "<p>Replaces phosphate needed for ATP; hypophosphatemia is a level under 2.5 mg/dL.</p>",
      avoid: ul(["<strong>IV phosphate can overshoot</strong> into hyperphosphatemia and <strong>precipitate with calcium</strong>, causing <strong>hypocalcemia and fatal arrhythmias</strong>."]),
      se: ul(["Hyperphosphatemia, hypocalcemia, diarrhea (oral) (standard teaching for diarrhea)."]),
      pearls: ul(["Excess phosphate laxatives/enemas and IV sodium phosphate are causes of hyperphosphatemia.", "Antacids and phosphate binders can cause hypophosphatemia with heavy use."]) +
        HY("Phos 1-2 = oral, 3 divided doses. Under 1 = IV, back to oral at 1.5. IV phos + calcium = precipitate.")
    }, [
      Q("uses", "A 40-year-old being refed after starvation has a phosphate of 1.6 mg/dL. What is the treatment?", ["Oral sodium-potassium phosphate, divided doses", "IV sodium phosphate bolus", "Sevelamer (Renvela) with meals", "No treatment needed"], 0, "Moderate hypophosphatemia of 1.0-2.0 is repleted orally in three divided doses."),
      Q("uses", "A 58-year-old in the ICU has a phosphate of 0.8 mg/dL and weakness. IV sodium phosphate is started. When do you switch to oral?", ["When the level reaches 1.5 mg/dL", "When it reaches 4.5 mg/dL", "After exactly 24 hours", "Never; finish IV for a week"], 0, "IV phosphate is stopped and changed to oral once the level reaches 1.5 mg/dL."),
      Q("avoid", "Why is IV sodium phosphate given cautiously?", ["It can precipitate calcium and cause arrhythmias", "It causes severe hypokalemia", "It raises magnesium sharply", "It causes metabolic alkalosis"], 0, "Too much IV phosphate binds calcium, causing hypocalcemia and possibly fatal arrhythmias.")
    ]),

    Med("med-chloride-fluids", "Normal saline for chloride (0.9% sodium chloride)", "First chloride replacement for hypochloremia; too much causes hyperchloremia", LY, {
      uses: ul(["<strong>Hypochloremia</strong>: treat the cause (often metabolic alkalosis), stop loop or thiazide diuretics, give <strong>IV normal saline</strong> first; then KCl 10-40 mEq PO daily or 20 mEq IV per hour if more is needed.",
        "<strong>Hypermagnesemia</strong> with GFR 15-45: stop magnesium, give IV saline and a loop diuretic.",
        "<strong>Acute hyperphosphatemia</strong> with working kidneys: saline infusion increases phosphate excretion."]),
      moa: "<p>Delivers sodium and chloride and expands volume, which helps the kidneys excrete magnesium and phosphate and corrects a chloride-responsive alkalosis.</p>",
      avoid: ul(["<strong>Hyperchloremia</strong> (&gt; 107) is usually from <strong>too much IV normal saline</strong>: be mindful of fluid management.", "Volume overload (standard teaching)."]),
      se: ul(["Hyperchloremic (non-gap) metabolic acidosis with large volumes (standard teaching)."]),
      pearls: ul(["Drugs that cause hypochloremia: loop and thiazide diuretics, aldosterone, ACTH, corticosteroids, bicarbonates, laxatives."]) +
        HY("Low Cl: saline, then KCl. High Cl: usually too much saline.")
    }, [
      Q("uses", "A 35-year-old has vomited for days: chloride 88, bicarbonate 34. What is the first chloride replacement?", ["IV normal saline", "IV sodium bicarbonate", "Oral magnesium oxide (Mag-Ox)", "IV 3% saline push"], 0, "Hypochloremia from vomiting is treated with normal saline first, which also corrects the alkalosis."),
      Q("avoid", "A 70-year-old has had 8 L of normal saline in two days and now has a chloride of 115. Why?", ["Too much normal saline", "A potassium binder", "Loop diuretics", "Vomiting"], 0, "Hyperchloremia is usually from excessive normal saline infusion."),
      Q("uses", "A 65-year-old with a GFR of 30 has a magnesium of 5 after antacid use. Besides stopping the antacid, what helps?", ["IV saline plus a loop diuretic", "IV magnesium sulfate", "Oral potassium bicarbonate", "Thiazide diuretic alone"], 0, "With GFR 15-45, saline and a loop diuretic help the kidneys waste magnesium.")
    ])
  ]);
}());
