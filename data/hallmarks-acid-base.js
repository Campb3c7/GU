/* Hallmarks: Acid-Base (Lark). Source: source-material/text/acid-base.md. Only APPEND hallmarks; never rename an id. */
(function () {
  "use strict";
  var C = window.Hallmarks.C;
  window.Hallmarks.lecture("acid-base", "Acid-Base", [

    C("hm-met-acidosis", "Metabolic acidosis", "Low pH from a primary fall in HCO₃.",
      "pH < 7.4 + HCO₃ < 24 = metabolic acidosis: calculate the gap.", [
        ["labs", "Low pH with low HCO₃", "HCO₃ moves in the same direction as pH."],
        ["exam", "Tachypnea (Kussmaul breathing)", "The lungs blow off CO₂ to compensate."],
        ["test", "Winters: expected pCO₂ = 1.5 × HCO₃ + 8 ± 2", "This checks whether respiratory compensation is appropriate."],
        ["labs", "Hyperkalemia", "Cells swap K out for H⁺ in."]
      ], { g: "four" }),

    C("hm-met-alkalosis", "Metabolic alkalosis", "High pH from a primary rise in HCO₃.",
      "pH > 7.4 + HCO₃ > 24: check urine chloride.", [
        ["labs", "High pH with high HCO₃", "HCO₃ moves in the same direction as pH."],
        ["test", "Expected pCO₂ = 40 + 0.7 × (HCO₃ − 24)", "Compensation by hypoventilation is weak."],
        ["labs", "Hypokalemia and hypochloremia", "Common companions on the BMP."]
      ], { g: "four" }),

    C("hm-resp-acidosis", "Respiratory acidosis", "Low pH from CO₂ retention.",
      "pH < 7.4 + pCO₂ > 40 = can't breathe it out; BiPAP.", [
        ["labs", "Low pH with high pCO₂", "pCO₂ moves opposite to pH."],
        ["cause", "Opioids, benzos, COPD, neuromuscular disease, obesity hypoventilation", "Anything that weakens breathing traps CO₂."],
        ["test", "HCO₃ rises 1 per 10 pCO₂ acutely, 4 per 10 chronically", "The kidneys take days to compensate."],
        ["tx", "Treat the cause; BiPAP to blow off CO₂", "Noninvasive ventilation improves ventilation."]
      ], { g: "four" }),

    C("hm-resp-alkalosis", "Respiratory alkalosis", "High pH from blowing off CO₂.",
      "pH > 7.4 + pCO₂ < 40 = hyperventilating: check O₂ first.", [
        ["labs", "High pH with low pCO₂", "pCO₂ moves opposite to pH."],
        ["cause", "PE, pneumonia, pregnancy, sepsis, cirrhosis, anxiety, altitude", "These drive breathing."],
        ["dx", "Always check oxygenation first", "Hypoxia points to the lungs; normal O₂ points to pain, anxiety or toxins."],
        ["test", "HCO₃ falls 2 per 10 pCO₂ acutely, 4 per 10 chronically", "The kidneys excrete bicarbonate."]
      ], { g: "four" }),

    C("hm-agma", "Anion gap metabolic acidosis", "Acidosis with extra unmeasured anions.",
      "AG = Na − (Cl + HCO₃) > 12 = MUDPILES / GOLDMARK.", [
        ["cutoff", "Anion gap over 12", "Normal is 8-12."],
        ["cause", "Ketoacidosis, lactic acidosis, uremia, toxic alcohols, salicylates", "MUDPILES and GOLDMARK list the unmeasured anions."],
        ["test", "Delta/delta ratio finds a second disorder", "Under 1 = plus NAGMA; over 2 = plus metabolic alkalosis."],
        ["danger", "An unexplained AGMA can kill", "Investigate until the anion is found."]
      ], { g: "met" }),

    C("hm-nagma", "Non-gap metabolic acidosis", "Hyperchloremic acidosis from lost bicarbonate.",
      "Normal gap + high Cl = diarrhea, RTA or saline (DURHAAM).", [
        ["labs", "Normal anion gap with high chloride", "Lost HCO₃ is replaced by Cl."],
        ["cause", "Diarrhea, RTA, ureteral diversion, acetazolamide, lots of normal saline", "DURHAAM lists the causes."],
        ["test", "Urine anion gap: positive = renal, negative = GI loss", "It separates RTA from diarrhea."]
      ], { g: "met" }),

    C("hm-lactic", "Lactic acidosis", "Lactate builds up from anaerobic metabolism or poor clearance.",
      "Lactate > 4 that won't clear with fluids = something is dying.", [
        ["cutoff", "Lactate over 2 high, over 4 very concerning", "These are the deck's thresholds."],
        ["cause", "Type A: shock or ischemia; type B: liver failure, thiamine deficiency, metformin", "Type A lacks oxygen; type B can't use it or clear lactate."],
        ["danger", "Lactate that won't clear despite fluids suggests ischemic bowel or limb", "Something is still dying."],
        ["tx", "Thiamine before glucose in the malnourished", "Pyruvate dehydrogenase needs thiamine."]
      ], { g: "met" }),

    C("hm-dka", "Diabetic ketoacidosis", "Ketoacids from fat breakdown without insulin.",
      "Diabetic + Kussmaul breathing + ketones + high gap = DKA.", [
        ["labs", "Serum β-hydroxybutyrate (ketones) with a high anion gap", "Fat breakdown makes ketoacids."],
        ["exam", "Kussmaul respirations", "Deep breathing blows off CO₂ to compensate."],
        ["cause", "Also alcoholic and starvation ketoacidosis", "The K in MUDPILES covers all three."]
      ], { g: "met" }),

    C("hm-methanol", "Methanol poisoning", "Wood alcohol becomes formic acid.",
      "Bootleg liquor or windshield fluid + snowfield vision + high gap = methanol: fomepizole.", [
        ["sx", "Vision loss (\"snowfield vision\") with CNS depression", "Formic acid damages the retina and optic nerve."],
        ["timing", "Symptoms 6-24 hours after ingestion", "It takes time to make the toxic metabolite."],
        ["tx", "Fomepizole or ethanol, ± dialysis", "They block alcohol dehydrogenase so less formic acid forms."],
        ["labs", "High osmolar gap early", "Unmetabolized methanol is osmotically active."]
      ], { g: "tox", x: ["hm-ethylene-glycol"] }),

    C("hm-ethylene-glycol", "Ethylene glycol poisoning", "Antifreeze becomes glycolic and oxalic acid.",
      "Drunk-looking + sweet antifreeze + oxalate crystals + low Ca + AKI = ethylene glycol.", [
        ["ua", "Calcium oxalate crystals", "Oxalic acid binds calcium and precipitates in the tubules."],
        ["labs", "Hypocalcemia with AKI", "Calcium is used up by oxalate; crystals injure the kidney."],
        ["tx", "Fomepizole or ethanol to block alcohol dehydrogenase", "Less glycolic and oxalic acid is made; dialysis if severe."]
      ], { g: "tox", x: ["hm-methanol"] }),

    C("hm-salicylate", "Salicylate toxicity", "Aspirin poisoning with a mixed disorder.",
      "Tinnitus + respiratory alkalosis then AGMA = aspirin.", [
        ["labs", "Respiratory alkalosis first, then AGMA", "It stimulates breathing, then blocks mitochondria."],
        ["sx", "Tinnitus, hyperthermia, N/V, confusion", "These are the deck's symptoms."],
        ["tx", "Urine alkalinization with IV sodium bicarbonate; dialysis if no better", "Alkaline urine traps salicylate for excretion."],
        ["tx", "Give dextrose if mental status is altered", "Brain glucose can be low despite normal serum glucose."]
      ], { g: "tox" }),

    C("hm-co-poisoning", "Carbon monoxide poisoning", "CO binds hemoglobin 250× more than oxygen.",
      "House fire or bad heater + headache + cherry red skin = CO: 100% O₂.", [
        ["dx", "CO-oximetry (carboxyhemoglobin)", "Standard pulse oximetry can't see it."],
        ["tx", "100% oxygen by non-rebreather ± hyperbaric oxygen", "High O₂ displaces CO from hemoglobin."],
        ["cause", "Exhaust, fires, poorly ventilated heaters", "Odorless, colorless gas."]
      ], { g: "tox", x: ["hm-cyanide"] }),

    C("hm-cyanide", "Cyanide poisoning", "Blocks cellular respiration despite good oxygen.",
      "House fire with burning plastic or nitroprusside + bitter almonds = cyanide: hydroxocobalamin.", [
        ["cause", "Burning plastics, nitroprusside, fruit pits, poorly processed cassava", "These release cyanide."],
        ["tx", "Hydroxocobalamin", "Its cobalt binds cyanide to form cyanocobalamin, excreted in urine."],
        ["buzz", "Bitter almond odor", "A classic cyanide clue."]
      ], { g: "tox", x: ["hm-co-poisoning"] }),

    C("hm-rta", "Renal tubular acidosis", "Tubules can't excrete acid or keep bicarbonate.",
      "NAGMA + positive urine anion gap = RTA.", [
        ["ua", "Type 1 (distal): urine pH over 5.5", "The distal tubule can't secrete H⁺."],
        ["labs", "Type 4: hyperkalemia", "Low aldosterone or resistance."],
        ["test", "Positive urine anion gap", "The kidney isn't excreting ammonium chloride."]
      ], { g: "met", x: ["hm-nagma"] }),

    C("hm-saline-responsive", "Saline-responsive metabolic alkalosis", "Chloride-depleted alkalosis.",
      "Vomiting or diuretics + urine Cl < 10 + looks dry = give saline.", [
        ["ua", "Urine chloride under 10", "The kidney is holding chloride."],
        ["cause", "Vomiting, NG suction, loop/thiazide diuretics, contraction", "Chloride and volume are lost."],
        ["tx", "0.9% normal saline and replace K, Mg, phosphate", "Chloride lets the kidney excrete HCO₃."]
      ], { g: "alk" }),

    C("hm-saline-unresponsive", "Saline-unresponsive metabolic alkalosis", "Alkalosis not caused by chloride loss.",
      "Urine Cl > 30 + high BP + low K = aldosterone excess.", [
        ["ua", "Urine chloride over 30", "Chloride isn't depleted."],
        ["cause", "Mineralocorticoid excess, severe hypokalemia, alkali intake", "These are the deck's causes."],
        ["tx", "Treat the cause; acetazolamide if volume overloaded", "Acetazolamide makes the kidney dump HCO₃."]
      ], { g: "alk" }),

    C("hm-milk-alkali", "Milk-alkali syndrome", "Calcium carbonate overload.",
      "Tums/calcium supplements + high Ca + alkalosis + AKI = milk-alkali.", [
        ["cause", "Calcium carbonate supplements and antacids", "Ingested alkali plus calcium."],
        ["labs", "Hypercalcemia, metabolic alkalosis and AKI", "This is the triad."],
        ["tx", "Stop the calcium supplements", "Removing the source lets it resolve."]
      ], { g: "alk" }),

    C("hm-copd-retainer", "Chronic CO₂ retainer (COPD)", "Chronic respiratory acidosis with renal compensation.",
      "COPD + pCO₂ 70 + HCO₃ 35 + pH near normal = chronic compensation.", [
        ["labs", "High BMP bicarbonate (around 34-35)", "The kidneys keep HCO₃ over days."],
        ["test", "pH close to normal despite high pCO₂", "Chronic compensation is substantial."],
        ["who", "COPD patients", "They retain CO₂ chronically."]
      ], { g: "four", x: ["hm-resp-acidosis"] })
  ], {});
}());
