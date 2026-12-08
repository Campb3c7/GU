/* Hallmarks: Sodium Disorders (Gulczinski). Source: source-material/text/sodium-disorders.md. Every condition the 16 LOs
   name, with its hallmark findings. Numbers only where the LOs ask (correction rates, sodium bands, osmolality cutoffs).
   Only APPEND hallmarks; never rename an id. */
(function () {
  "use strict";
  var C = window.Hallmarks.C;
  window.Hallmarks.lecture("sodium-disorders", "Sodium Disorders", [

    /* ---------------- volume */
    C("hm-na-hypovolemia", "Hypovolemia", "A negative fluid balance: more fluid lost (or shifted) than taken in.",
      "Infant or elder + losses or poor intake + tachycardia, dry membranes, orthostasis, ↑ BUN = hypovolemia: ORS or isotonic IV fluid.", [
        ["who", "Infants, the very elderly and people with conditions that lose volume", "They can't keep up with losses or reach water."],
        ["exam", "Orthostatic BP with a thready pulse and dry membranes (moderate)", "Compensation holds BP lying down until standing."],
        ["labs", "Hemoconcentration: ↑ H&H and ↑ BUN, possible ↑ Cr", "Losing water concentrates the blood."],
        ["tx", "Oral rehydration solution; NS or LR if hypotensive", "Isotonic fluid stays extracellular to restore pressure."],
        ["exam", "Infant: absent tears, very sunken eyes, sunken fontanel (severe)", "These mark severe infant dehydration."]
      ], { g: "volume" }),

    C("hm-na-hypervolemia", "Hypervolemia", "A net gain of sodium and/or water because intake exceeds excretion.",
      "HFrEF, cirrhosis, nephrotic, late CKD + edema, effusions, ascites = hypervolemia: 2 g Na, fluid limit, diuretics.", [
        ["who", "HFrEF, nephrotic syndrome, cirrhosis, oliguric AKI, late CKD, hyperaldosteronism", "Their bodies can't excrete a volume load."],
        ["exam", "Edema, effusions, ascites (third-spaced fluid)", "Fluid leaks out from high hydrostatic or low oncotic pressure."],
        ["tx", "2 g sodium diet, diuretics, 1200-1800 mL/day fluid limit", "Remove and limit salt and water."],
        ["buzz", "Hypervolemic but intravascularly dry", "High ECF with a low ECV keeps RAAS on."]
      ], { g: "volume" }),

    C("hm-na-cardiorenal", "Cardiorenal syndrome", "A failing heart lowers renal perfusion, and the kidney's fluid retention worsens the heart.",
      "HFrEF + rising creatinine + more retention and congestion = cardiorenal syndrome.", [
        ["cause", "Low cardiac output reduces renal perfusion", "A weak pump starves the kidney."],
        ["buzz", "A vicious cycle of water and Na⁺ retention and worse cardiac performance", "The kidney's fix feeds the heart failure."]
      ], { g: "volume", x: ["hm-na-hepatorenal"] }),

    C("hm-na-hepatorenal", "Hepatorenal syndrome", "Cirrhosis third-spaces fluid, and the kidney's response to the low ECV worsens the disease.",
      "Cirrhosis + ascites + kidneys retaining salt and failing = hepatorenal syndrome.", [
        ["cause", "Low albumin lowers vascular oncotic pressure and portal congestion raises hydrostatic pressure", "Both push fluid into the third space."],
        ["buzz", "Ascites with kidneys that sense a low effective circulating volume", "Belly fluid doesn't fill the arteries."]
      ], { g: "volume", x: ["hm-na-cardiorenal"] }),

    /* ---------------- hyponatremia types */
    C("hm-na-hypertonic", "Hypertonic hyponatremia", "A dilutional hyponatremia from an extra osmole pulling water out of cells.",
      "Na < 135 + serum osm > 295 + glucose 400 = hypertonic: correct the sodium for glucose, treat the glucose.", [
        ["cutoff", "Serum osmolality above 295 with Na below 135", "The extra osmole raises osmolality."],
        ["cause", "Hyperglycemia or mannitol", "These solutes stay in the vessels and pull water out of cells."],
        ["test", "Corrected Na = Na + 2 × (glucose − 100)/100", "Each 100 of glucose dilutes sodium about 2."],
        ["tx", "Treat the hyperglycemia", "The sodium corrects when the glucose falls."]
      ], { g: "hypona" }),

    C("hm-na-isotonic", "Isotonic hyponatremia", "Sodium diluted by absorbed iso-osmolar, sodium-free fluid.",
      "Low Na after a long TURP or hysteroscopy with serum osm 280-295 = isotonic: give NS.", [
        ["cutoff", "Serum osmolality 280-295 with Na below 135", "The absorbed fluid is iso-osmolar."],
        ["cause", "Glycine or sorbitol irrigation absorbed during TURP, hysteroscopy or laparoscopy", "Non-conducting irrigation has almost no sodium."],
        ["tx", "0.9% normal saline to flush out the water", "NS restores sodium and promotes diuresis."]
      ], { g: "hypona" }),

    C("hm-na-hypo-hypona", "Hypovolemic hypotonic hyponatremia", "Salt and water lost, with ADH and thirst keeping free water.",
      "Dry, orthostatic, osm < 280, high BUN = hypovolemic hyponatremia: NS (watch for overcorrection).", [
        ["exam", "Dry membranes, tachycardia, orthostasis or hypotension", "Low volume is the defining feature."],
        ["labs", "Urine Na < 10 with GI loss; > 20 with diuretics, ACEI, adrenal or CSW", "Urine sodium shows where the salt is being lost."],
        ["cause", "Vomiting, diarrhea, diuretics, ACE inhibitors, mineralocorticoid deficiency", "Each removes salt and water."],
        ["tx", "0.9% normal saline", "Restoring volume turns off ADH."],
        ["danger", "A big water diuresis and overcorrection once ADH turns off", "Volume repletion removes the ADH stimulus."]
      ], { g: "hypona" }),

    C("hm-na-hyper-hypona", "Hypervolemic hypotonic hyponatremia", "Edematous states retaining more water than salt because of a low ECV.",
      "HFrEF or cirrhosis + edema + Na 123 = hypervolemic hyponatremia: restrict fluid and Na, loop, ± vaptan.", [
        ["who", "HFrEF, cirrhosis, nephrotic syndrome, advanced kidney disease", "These diseases third-space fluid."],
        ["labs", "High total body sodium with a low effective circulating volume", "Salt is retained but hidden in the third space."],
        ["tx", "Fluid restriction ≤ 1200 mL/day, 2 g Na diet, loop diuretic; vaptan if refractory", "Remove salt and water, limit free water."],
        ["avoid", "Salt tablets", "Extra salt worsens the overload."]
      ], { g: "hypona" }),

    C("hm-na-postop-fluids", "Post-op hyponatremia from hypotonic IV fluids", "Hospitalized patients given hypotonic fluids while pain drives ADH.",
      "Post-op + D5 ½NS + pain or nausea + euvolemic low Na = stop hypotonic fluid, treat the pain.", [
        ["cause", "Hypotonic IV fluid plus ADH from pain", "Free water is kept instead of excreted."],
        ["tx", "Stop the hypotonic fluid and treat the pain", "Remove the water and the ADH trigger."],
        ["danger", "Herniation risk in women and children with acute post-op hyponatremia", "Fast drops give the brain no time to adapt."]
      ], { g: "euvol" }),

    C("hm-na-polydipsia", "Psychogenic polydipsia", "Drinking more free water than the kidney can excrete.",
      "Psychiatric patient + huge water intake + urine osm very low = polydipsia: restrict water.", [
        ["who", "Psychiatric patients (anticholinergic dry mouth or part of the illness)", "Dry mouth or compulsion drives drinking."],
        ["ua", "Low urine sodium and maximally dilute urine", "ADH is off and the kidney is working."],
        ["tx", "Free water restriction", "Less intake lets a normal kidney catch up."]
      ], { g: "euvol", x: ["hm-na-potomania"] }),

    C("hm-na-potomania", "Beer potomania / tea and toast", "Too little dietary solute to excrete the water taken in.",
      "24-pack a day or tea and toast + low urine Na and osm = low-solute hyponatremia: restrict water, add salt tabs or urea.", [
        ["who", "Heavy beer drinkers and malnourished elders", "Both take in lots of water and little solute."],
        ["cause", "Beer has little Na, K or protein, and its carbs suppress protein breakdown", "Without solute, even dilute urine can't clear the water."],
        ["tx", "Water restriction plus salt tablets and/or urea", "Added solute carries water out."],
        ["danger", "High risk of osmotic demyelination if corrected fast", "Alcoholic, malnourished patients are the highest-risk group."]
      ], { g: "euvol", x: ["hm-na-polydipsia"] }),

    C("hm-na-exercise", "Exercise-associated hyponatremia", "Endurance athletes drinking low-solute fluid while ADH is high.",
      "Marathoner + lots of water + nausea, NSAIDs + confusion = exercise hyponatremia (confirm Na first).", [
        ["cause", "Large volumes of low-solute fluid plus ADH from exertion, nausea, pain or NSAIDs", "Water is kept during and after the race."],
        ["danger", "Hypernatremia is more common in this setting, so confirm the sodium", "Giving water to a hypernatremic runner would harm her."]
      ], { g: "euvol" }),

    C("hm-na-hypothyroid", "Hypothyroidism-related hyponatremia", "Very low thyroid hormone impairing sodium regulation.",
      "Myxedema + euvolemic low Na = replace thyroid hormone.", [
        ["buzz", "Uncommon as the sole cause but contributes", "The deck says it adds to other causes."],
        ["tx", "Replace thyroid hormone and normalize the TSH", "Fixing the hormone restores sodium handling."]
      ], { g: "euvol" }),

    C("hm-na-adrenal", "Adrenal insufficiency (hyponatremia)", "Low cortisol (and aldosterone) driving ADH and salt loss.",
      "Low BP + low Na + high urine Na with no diuretic = think adrenal insufficiency: replace cortisol.", [
        ["cause", "Low cortisol lowers BP and raises ADH", "The deck links cortisol deficiency to ADH."],
        ["ua", "Inappropriately high urine sodium from mineralocorticoid deficiency", "Without aldosterone the kidney wastes salt."],
        ["tx", "Replace cortisol (and mineralocorticoid)", "Hormone replacement fixes the sodium."]
      ], { g: "euvol" }),

    C("hm-na-mdma", "Ecstasy (MDMA) hyponatremia", "MDMA stimulating thirst and ADH.",
      "Party + 'on something' + drinking water nonstop + obtunded = ecstasy hyponatremia: 3% saline now.", [
        ["cause", "Excessive thirst plus ADH secretion", "Users drink a lot and can't excrete it."],
        ["danger", "Hyperacute hyponatremia with herniation", "The brain has no time to adapt."]
      ], { g: "euvol" }),

    /* ---------------- SIADH and CSW */
    C("hm-na-siadh", "SIADH", "ADH secreted without an osmotic or volume stimulus.",
      "Euvolemic + Na < 135 + osm < 280 + concentrated urine with Na + low BUN/uric acid = SIADH: fix cause, restrict, salt tabs.", [
        ["ua", "Inappropriately concentrated urine that contains sodium", "ADH concentrates the urine while the expanded ECF sheds salt."],
        ["labs", "Low BUN and uric acid", "Mild volume expansion clears urea and urate."],
        ["cause", "Pain, malignancy, reset osmostat, drugs, lung and CNS disease", "Each releases or potentiates ADH."],
        ["tx", "Fix the cause, restrict free water, then salt tablets with meals", "That is the deck's three-step plan."],
        ["avoid", "Normal saline", "The sodium is excreted and the water kept, so sodium falls."],
        ["exam", "Euvolemic: no edema, no orthostasis", "The kidney sheds sodium to stay euvolemic."]
      ], { g: "siadh", x: ["hm-na-reset", "hm-na-pituitary"] }),

    C("hm-na-reset", "Reset osmostat", "Osmoreceptors reset so ADH is released at a lower, new normal osmolality.",
      "Elder with TB or malnutrition + stable mild low Na = reset osmostat.", [
        ["who", "The elderly and patients with TB or malnutrition", "These groups reset their osmostat."],
        ["buzz", "ADH released at a normal osmolality", "The threshold has moved down."]
      ], { g: "siadh", x: ["hm-na-siadh"] }),

    C("hm-na-pituitary", "SIADH after transsphenoidal pituitary surgery", "ADH leaking late from an injured posterior pituitary.",
      "Pituitary surgery + Na falling about a week later = late SIADH.", [
        ["timing", "Worst on post-op day 6-7", "ADH leaks late from the injured gland."]
      ], { g: "siadh", x: ["hm-na-siadh"] }),

    C("hm-na-siadh-drugs", "Drug-induced SIADH", "Medications that increase ADH or potentiate its action.",
      "SSRI, TCA, carbamazepine, chemo, MDMA, neuroleptic, cyclophosphamide, NSAID or amiodarone + euvolemic low Na = drug SIADH.", [
        ["cause", "SSRIs, tricyclics, carbamazepine (Tegretol), chemotherapy, neuroleptics", "These increase ADH production."],
        ["cause", "Carbamazepine, cyclophosphamide, NSAIDs, amiodarone potentiate ADH", "These boost ADH's effect on the kidney."],
        ["tx", "Stop or change the drug", "Removing the cause is step one."]
      ], { g: "siadh", x: ["hm-na-siadh", "hm-na-mdma"] }),

    C("hm-na-csw", "Cerebral salt wasting", "Renal sodium wasting with volume depletion after a CNS event.",
      "SAH + hyponatremia + low BP, poor turgor + high urine Na = cerebral salt wasting: isotonic saline.", [
        ["cause", "A CNS event, especially subarachnoid hemorrhage", "SAH is the classic trigger."],
        ["exam", "Volume depletion: hypotension, decreased skin turgor", "Wasted sodium takes volume with it."],
        ["cause", "Poor proximal tubule sodium reabsorption", "The mechanism is unclear but the defect is proximal."],
        ["tx", "Isotonic saline; salt tablets chronically", "They need salt and volume back."],
        ["avoid", "Water restriction", "Restricting a dry patient worsens dehydration."]
      ], { g: "siadh", x: ["hm-na-siadh"] }),

    /* ---------------- severity and complications */
    C("hm-na-acute-severe", "Severe symptomatic hyponatremia", "Hyponatremia with seizures, obtundation or respiratory arrest, or a rapidly falling sodium.",
      "Seizing or obtunded + Na < 120 = 3% saline 100 mL over 10 min, goal +4-6.", [
        ["sx", "Seizures, obtundation, coma, respiratory arrest", "The swollen brain is failing."],
        ["tx", "3% saline 100 mL bolus over 10 minutes, up to two more", "A quick partial correction gets out of danger."],
        ["cutoff", "Raise Na 4-6 mEq/L over a few hours, ≤ 8 in 24 h", "Just enough to stop the danger."],
        ["danger", "Cerebral herniation", "Acute swelling in a closed skull can herniate."]
      ], { g: "severity" }),

    C("hm-na-chronic", "Chronic hyponatremia", "Hyponatremia over more than 48 hours (or of unknown duration).",
      "Slow onset + gait problems, forgetfulness at Na 118 = chronic: correct slowly.", [
        ["sx", "Gait disturbance, forgetfulness, dizziness, cramps (often 'asymptomatic')", "The adapted brain gives vague symptoms."],
        ["timing", "More than 48 hours or unknown duration", "Unknown duration is treated as chronic."],
        ["cutoff", "0.5 mEq/L/h, max 8-10 in 24 h and < 18 in 48 h", "Slow correction prevents demyelination."],
        ["danger", "Osmotic demyelination if corrected too fast", "Adapted neurons can't refill osmolytes quickly."]
      ], { g: "severity" }),

    C("hm-na-ods", "Osmotic demyelination syndrome", "Demyelination (central pontine myelinolysis) after too-rapid correction of chronic hyponatremia.",
      "Na corrected fast + 2-6 days later dysarthria, dysphagia, paralysis = ODS: re-lower with D5W.", [
        ["timing", "2-6 days after the sodium correction", "The injury shows after a delay."],
        ["sx", "Dysarthria, dysphagia, paralysis, seizures, coma", "Pontine damage affects speech, swallowing and movement."],
        ["who", "Pre-menopausal women, liver disease, malnourished, alcoholics, Na < 105", "These patients have the least reserve."],
        ["img", "MRI may stay normal for up to 4 weeks", "Imaging lags behind the clinical picture."],
        ["tx", "Re-lower the sodium with D5W; prevention is the real treatment", "Bringing sodium back down may limit damage."]
      ], { g: "severity" }),

    /* ---------------- hypernatremia */
    C("hm-na-hypernatremia", "Hypernatremia", "A high serum sodium, usually from water loss rather than sodium gain.",
      "Elder alone or tube-fed + confusion + Na 153 = hypernatremia: NS if hypotensive, then free water slowly.", [
        ["cause", "Osmotic diuresis, insensible losses or diabetes insipidus", "All three lose more water than salt."],
        ["sx", "Delirium, hyperthermia, then coma", "Shrinking brain cells fail."],
        ["tx", "NS first if hypotensive, then free water over about 48 h", "BP comes before the sodium."],
        ["cutoff", "≤ 0.5 mEq/L/h and ≤ 10-12 mEq/L per day", "Slow correction protects the brain."],
        ["danger", "Cerebral edema and seizures if corrected too fast", "Water rushes back into adapted neurons."],
        ["who", "People who can't reach or sense water: elders alone, tube-fed, obtunded", "They depend on others for water."]
      ], { g: "hyper" }),

    C("hm-na-di", "Diabetes insipidus", "Inability to reabsorb water in the collecting tubule.",
      "Large volumes of dilute urine + rising Na = DI: central (no ADH) or nephrogenic (no response).", [
        ["cause", "No ADH (central) or a kidney that ignores ADH (nephrogenic)", "Either way the collecting duct can't keep water."],
        ["ua", "Large volumes of dilute urine despite a high sodium", "The kidney can't concentrate (standard teaching)."]
      ], { g: "hyper" }),

    C("hm-na-hhs", "Hyperglycemic hyperosmolar state (hypernatremia)", "Glucose-driven osmotic diuresis losing free water.",
      "Glucose 900 + polyuria + Na 152 = osmotic diuresis causing hypernatremia.", [
        ["cause", "Osmotic diuresis forcing out free water to excrete glucose", "Glucose drags water into the urine."]
      ], { g: "hyper" })
  ], {});
}());
