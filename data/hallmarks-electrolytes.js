/* Hallmarks: Electrolytes K, Mg, Cl, Phos (Wireman). Source: source-material/text/electrolytes.md.
   Doses only where the LOs ask. Only APPEND hallmarks; never rename an id. */
(function () {
  "use strict";
  var C = window.Hallmarks.C;
  window.Hallmarks.lecture("electrolytes", "Electrolytes: K, Mg, Cl, Phos", [

    C("hm-hypok", "Hypokalemia", "Serum K under 3.5 mEq/L.",
      "Diuretic + weakness + U waves = low K; fix Mg first or it won't stick.", [
        ["cutoff", "K under 3.5 (critical under 2.5)", "These are the deck's cutoffs."],
        ["ekg", "Flat, broad T waves with prominent U waves", "Low K delays repolarization."],
        ["cause", "Drugs: loop/thiazide diuretics, β₂-agonists, insulin", "Drugs are the most common cause in the US."],
        ["tx", "Oral KCl if mild; IV no faster than 10 mEq/h, never a push", "Rapid potassium can stop the heart."],
        ["danger", "Paralysis, respiratory failure and rhabdomyolysis", "Below 2.0 the diaphragm can fail."]
      ], { g: "k" }),

    C("hm-hyperk", "Hyperkalemia", "Serum K over 5.5 mEq/L.",
      "CKD + ACEi + peaked T waves = high K: calcium, shift, remove.", [
        ["cutoff", "K over 5.5 (critical over 6.5)", "These are the deck's cutoffs."],
        ["ekg", "Peaked T waves, then long PR, wide QRS, sine wave", "Rising K progressively slows conduction."],
        ["cause", "Kidney failure", "It is the most common cause of TRUE hyperkalemia."],
        ["tx", "Calcium gluconate first to stabilize the heart", "Calcium protects the membrane within minutes but doesn't lower K."],
        ["tx", "Insulin with glucose and albuterol to shift K into cells", "Both drive the Na-K pump."]
      ], { g: "k" }),

    C("hm-pseudohyperk", "Pseudohyperkalemia", "A falsely high K from the sample, not the patient.",
      "High K, normal ECG, hemolyzed or tourniquet draw = repeat it.", [
        ["cause", "Hemolyzed draw, tight tourniquet with fist clenching, or an old sample", "Potassium leaks out of damaged or working cells."],
        ["buzz", "Most common cause of hyperkalemia in the general population", "The deck calls it the most common cause overall."],
        ["dx", "Repeat the serum potassium", "A clean draw shows the true level."],
        ["cause", "Marked thrombocytosis or leukocytosis", "Fragile cells release K in the tube."]
      ], { g: "k", x: ["hm-hyperk"] }),

    C("hm-hypomg", "Hypomagnesemia", "Serum Mg under 1.5 mEq/L.",
      "Alcoholic on a PPI with K and Ca that won't come up = low Mg; torsades.", [
        ["cutoff", "Mg under 1.5 (critical under 0.5)", "These are the deck's cutoffs."],
        ["ekg", "Long QT and torsades de pointes", "Low Mg destabilizes repolarization."],
        ["cause", "Alcoholism, chronic diarrhea, PPI over a year, loop/thiazide diuretics", "These are the deck's main causes."],
        ["labs", "Refractory hypokalemia and hypocalcemia", "Low Mg wastes K in the urine and blocks PTH."],
        ["tx", "IV magnesium sulfate 1-2 g for torsades", "Unstable patients get it over 2-15 minutes."]
      ], { g: "mg" }),

    C("hm-hypermg", "Hypermagnesemia", "Serum Mg over 2.5 mEq/L.",
      "Renal failure or eclampsia drip + absent reflexes + long PR = high Mg.", [
        ["cause", "Renal insufficiency or IV Mg for pre-eclampsia", "The kidney normally dumps excess Mg."],
        ["exam", "Loss of deep tendon reflexes", "Mg blocks neuromuscular transmission."],
        ["ekg", "Prolonged PR interval", "Mg acts like a calcium-channel blocker on conduction."],
        ["tx", "Stop Mg; IV calcium then dialysis if GFR under 15", "Calcium antagonizes Mg until it can be removed."]
      ], { g: "mg" }),

    C("hm-mg-orphan", "Magnesium the \"orphan\"", "The electrolyte with no hormone controlling it.",
      "No hormone guards Mg; bone takes weeks to buffer it.", [
        ["buzz", "No hormone or enzyme directly adjusts magnesium", "That is why it is called the orphan."],
        ["cause", "The kidney (mostly the loop of Henle) is the main regulator", "Most filtered Mg is reabsorbed there."],
        ["timing", "Bone stores take several weeks to equilibrate", "So a deficit persists in the blood."]
      ], { g: "mg" }),

    C("hm-hypocl", "Hypochloremia", "Serum chloride under 97 mEq/L.",
      "Vomiting, NG suction or diuretics + metabolic alkalosis = low Cl: give saline.", [
        ["cause", "Volume loss with chloride: vomiting, NG suction, diuresis", "These are the most common causes."],
        ["cause", "Bartter's syndrome or cystic fibrosis", "These are the genetic causes in the deck."],
        ["tx", "IV normal saline, then KCl if more chloride is needed", "Treat the cause and replace chloride."]
      ], { g: "cl" }),

    C("hm-hypercl", "Hyperchloremia", "Serum chloride over 107 mEq/L.",
      "Lots of normal saline = high Cl: watch your fluids.", [
        ["cause", "Excessive IV normal saline", "Saline has far more chloride than plasma."],
        ["cutoff", "Chloride over 107", "This is the deck's cutoff."],
        ["labs", "Non-gap (hyperchloremic) metabolic acidosis", "Extra chloride drives bicarbonate down (standard teaching link)."]
      ], { g: "cl" }),

    C("hm-hypophos", "Hypophosphatemia", "Serum phosphate under 2.5 mg/dL.",
      "Refed alcoholic or DKA treatment + weakness, confusion, can't wean the vent = low phos.", [
        ["cause", "Refeeding, DKA treatment or insulin surges", "Glycolysis pulls phosphate into cells to make ATP."],
        ["sx", "Encephalopathy, muscle and diaphragm weakness, rhabdo, hemolysis", "Cells run out of ATP."],
        ["test", "Urine phosphate over 100 mg/day means renal wasting", "A low urine phosphate means the kidney is responding properly."],
        ["tx", "Mild: treat the cause (vitamin D); severe under 1: IV phosphate", "Most mild cases don't need replacement."]
      ], { g: "phos" }),

    C("hm-hyperphos", "Hyperphosphatemia", "Serum phosphate over 4.5 mg/dL.",
      "CKD + high phos + low Ca + tetany = hyperphosphatemia: diet and binders.", [
        ["cause", "Advanced CKD (GFR under 20)", "It is the most common cause."],
        ["labs", "Hypocalcemia", "Phosphate binds calcium and lowers vitamin D."],
        ["exam", "Chvostek and Trousseau signs", "Symptoms come from the low calcium."],
        ["tx", "Low-phosphate diet, then a binder like sevelamer with meals", "Non-calcium binders are preferred."]
      ], { g: "phos" }),

    C("hm-pseudohyperphos", "Pseudohyperphosphatemia", "A falsely high phosphate from assay interference.",
      "High phos in myeloma or on heparin/amphotericin/tPA = check for lab interference.", [
        ["cause", "Myeloma (high globulins), hyperlipidemia or hyperbilirubinemia", "These interfere with the assay."],
        ["cause", "Amphotericin B, heparin or tPA", "These drugs falsely raise the result."],
        ["buzz", "A spurious result, not a real excess", "The patient's true phosphate is normal."]
      ], { g: "phos", x: ["hm-hyperphos"] }),

    C("hm-refeeding", "Refeeding syndrome", "Feeding a starved patient crashes phosphate.",
      "Malnourished patient starts eating → phos, K, Mg fall: check and replace.", [
        ["who", "Malnutrition, alcoholism or anorexia", "They have depleted stores."],
        ["cause", "Carbohydrate drives insulin, pushing phosphate into cells", "Starvation alone doesn't lower phosphate; refeeding does."],
        ["tx", "Check and replace phosphate, magnesium and potassium", "These all shift into cells with feeding."]
      ], { g: "phos", x: ["hm-hypophos"] }),

    C("hm-hungry-bone", "Hungry bone syndrome", "Bone soaks up phosphate and calcium after parathyroidectomy.",
      "Just had a parathyroidectomy + low phos = hungry bone.", [
        ["timing", "After parathyroidectomy", "PTH suddenly falls and bone remineralizes."],
        ["labs", "Low phosphate", "Phosphate is deposited into bone."],
        ["cause", "Also seen with cinacalcet or osteopenia", "The deck lists these associations."]
      ], { g: "phos", x: ["hm-hypophos"] })
  ], {});
}());
