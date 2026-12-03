/* Hallmarks: CKD Part IV (Gulczinski), complications of uremia. Source: source-material/text/ckd-part-4.md.
   No doses or statistics. Only APPEND hallmarks; never rename an id. */
(function () {
  "use strict";
  var C = window.Hallmarks.C;
  window.Hallmarks.lecture("ckd-part-4", "CKD (Part IV)", [

    C("hm-ckd-cad", "Coronary disease in CKD", "Accelerated, recurrent coronary stenosis from uremia.",
      "CKD patient + chest pain: CAD is the leading killer, so work it up fully.", [
        ["cause", "Inflammation, high triglycerides and vascular stress from uremia", "Uremia speeds up atherosclerosis."],
        ["buzz", "CAD causes or contributes to death in more than half of CKD patients", "Heart disease, not kidney failure, usually kills them."],
        ["danger", "Under-investigated and under-treated", "Clinicians hesitate to fully treat these patients."]
      ], { g: "heart" }),

    C("hm-ckd-hf", "Heart failure in CKD", "Heart failure comes easily in kidney failure.",
      "CKD + LVH + anemia + fistula + fluid you can't pee off = heart failure.", [
        ["cause", "LVH, accelerated CAD, fluid overload, anemia, AV fistula shunt", "Each adds work or volume to the heart."],
        ["tx", "ACEi/ARB plus diuretics", "These treat both the heart and the kidney."],
        ["avoid", "Check K and creatinine after every new med or dose change", "ACEi/ARB can raise K⁺ and creatinine in CKD."],
        ["test", "Diuretic doses must be higher in CKD", "Less filtration delivers less drug to the tubule."]
      ], { g: "heart" }),

    C("hm-ckd-pericarditis", "Uremic pericarditis", "Uremic toxins inflame the pericardium.",
      "Dialysis patient + pleuritic chest pain better leaning forward + friction rub = uremic pericarditis: dialyze.", [
        ["sx", "Sharp pleuritic chest pain, better leaning forward", "Sitting forward takes pressure off the inflamed pericardium."],
        ["exam", "Pericardial friction rub", "A rub in uremia means pericarditis."],
        ["tx", "Urgent dialysis", "Removing the uremic toxins is the treatment."],
        ["danger", "Can form an effusion", "Fluid around the heart can compress it."]
      ], { g: "heart" }),

    C("hm-ckd-anemia", "Anemia of CKD", "Low EPO, iron deficiency and hepcidin block together.",
      "CKD + normocytic anemia + low retic = anemia of CKD: rule out other causes, then iron and ESA.", [
        ["cause", "Failing kidneys make less erythropoietin", "That gives a hypoproliferative, normocytic anemia."],
        ["cause", "High hepcidin traps iron in macrophages", "Inflammation raises hepcidin and the kidney can't clear it."],
        ["tx", "ESA: epoetin alfa (Epogen, Procrit) or darbepoetin (Aranesp), plus iron", "Iron overcomes hepcidin resistance so the ESA works."],
        ["cutoff", "Start an ESA when Hgb is under 10; keep it under 11", "Hgb ≥ 11 on an ESA raises death, CV events and stroke."],
        ["test", "Exclude other causes and check iron studies first", "Iron deficiency and blood loss are common and treatable."]
      ], { g: "blood" }),

    C("hm-ckd-esa-risk", "ESA boxed warnings", "The dangers of epoetin and darbepoetin.",
      "ESA + Hgb pushed to 11 or higher = more death, MI and stroke.", [
        ["danger", "Hgb ≥ 11: death, cardiovascular events and stroke", "Raising Hgb too high or too fast causes thrombosis."],
        ["danger", "Cancer progression or shortened survival", "A second boxed warning for patients with cancer."],
        ["avoid", "Raises BP: hold in hypertensive urgency until controlled", "ESAs raise blood pressure."],
        ["avoid", "Use caution with a seizure history", "ESAs can lower the seizure threshold."]
      ], { g: "blood", x: ["hm-ckd-anemia"] }),

    C("hm-ckd-bleeding", "Uremic bleeding", "Bleeding from platelet dysfunction, not a low count.",
      "Uremic patient bleeding with a near-normal platelet count = uremic platelet dysfunction.", [
        ["labs", "Platelet count only mildly low", "The problem is how platelets work, not how many."],
        ["cause", "High BUN impairs platelet adhesion and aggregation", "Uremic toxins block normal platelet function."],
        ["sx", "GI bleeding from gastritis or PUD", "Uremia irritates the gut lining too."]
      ], { g: "blood" }),

    C("hm-ckd-shpt", "Secondary hyperparathyroidism", "High PTH driven by high phosphate, low calcium and low vitamin D.",
      "CKD + PO₄ > 5.5 + low Ca + high PTH = secondary HPT.", [
        ["labs", "PO₄ ↑, Ca ↓, PTH ↑", "The kidney keeps phosphate and can't activate vitamin D, so PTH climbs."],
        ["cause", "Kidney can't make 1,25-vitamin D", "So the gut absorbs less calcium."],
        ["sx", "Renal osteodystrophy: bone pain, fractures, weakness", "PTH pulls calcium out of bone."],
        ["danger", "Calcified heart valves and vessels", "High calcium-phosphate product deposits in tissues."],
        ["tx", "Low-phosphate diet → binders → vitamin D → cinacalcet → parathyroidectomy", "That is the deck's treatment ladder."]
      ], { g: "bone" }),

    C("hm-ckd-binders", "Phosphate binders", "Drugs taken with meals to bind dietary phosphate.",
      "High phosphate in CKD after diet fails = binder with every meal.", [
        ["tx", "Calcium-based: calcium acetate (PhosLo)", "It binds phosphate but adds calcium."],
        ["tx", "Non-calcium: sevelamer (Renvela, Renagel), lanthanum (Fosrenol), sucroferric oxyhydroxide (Velphoro)", "These avoid a calcium load."],
        ["timing", "Taken with meals", "They work only on phosphate in the gut."],
        ["avoid", "Limit colas, beer, dairy, chocolate, organ meats and pizza", "Diet comes before binders on the ladder."]
      ], { g: "bone", x: ["hm-ckd-shpt"] }),

    C("hm-ckd-vitd-cinacalcet", "Vitamin D analogs and cinacalcet", "The later steps that lower PTH.",
      "PTH still high on binders = vitamin D analog; still high on HD = cinacalcet.", [
        ["tx", "Calcitriol (Rocaltrol), doxercalciferol (Hectorol), paricalcitol (Zemplar)", "Active vitamin D suppresses PTH."],
        ["avoid", "Calcifediol (Rayaldee) is for G3-4 only, not ESRD", "It is a prohormone the failed kidney can't activate."],
        ["tx", "Cinacalcet (Sensipar) for persistent SHPT on dialysis", "It sensitizes parathyroid calcium receptors, lowering PTH."],
        ["buzz", "Paricalcitol targets the parathyroid more than gut or bone", "That is its distinguishing feature on the slide."]
      ], { g: "bone", x: ["hm-ckd-shpt"] }),

    C("hm-ckd-tertiary-hpt", "Tertiary hyperparathyroidism", "Autonomous PTH after years of stimulation.",
      "After kidney transplant + high Ca + low PO₄ + high PTH = tertiary HPT: surgery.", [
        ["story", "After a kidney transplant", "Glands stimulated for years keep making PTH on their own."],
        ["labs", "Ca ↑, PO₄ ↓", "PTH now runs unchecked, unlike the low Ca of secondary HPT."],
        ["tx", "Surgery is the only fix", "Autonomous glands don't respond to medicine."]
      ], { g: "bone", x: ["hm-ckd-shpt"] }),

    C("hm-ckd-hungry-bones", "Hungry bone syndrome", "Recurrent low calcium after parathyroidectomy.",
      "Days after parathyroidectomy + tingling, cramps, Chvostek/Trousseau = hungry bones.", [
        ["timing", "Days after parathyroidectomy, lasting 7-10 days", "Bone resorption stops but formation continues."],
        ["sx", "Tingling, cramps, tetany, Chvostek and Trousseau signs", "These are the signs of low calcium."],
        ["ekg", "Long QT", "Hypocalcemia prolongs the QT interval."],
        ["danger", "Seizures", "Severe hypocalcemia can cause them."]
      ], { g: "bone" }),

    C("hm-ckd-hyperk", "Hyperkalemia in CKD", "Late CKD can't excrete potassium.",
      "ESRD + K > 6 or EKG changes = calcium gluconate, insulin + glucose, then binder or dialysis.", [
        ["danger", "The most common cause of sudden death in ESRD", "High K⁺ triggers fatal arrhythmias."],
        ["test", "Rule out hemolysis first", "A tight tourniquet or fist clenching gives a falsely high K⁺."],
        ["tx", "IV calcium gluconate to stabilize the heart", "It protects the membrane but doesn't lower K⁺."],
        ["tx", "Insulin + glucose (D50) to shift K into cells", "The effect is only temporary."],
        ["tx", "GI binder: Kayexalate (SPS) or Lokelma (sodium zirconium cyclosilicate)", "Binders remove K⁺ from the body through the gut."]
      ], { g: "lyte" }),

    C("hm-ckd-uremic-neuro", "Uremic encephalopathy and neuropathy", "Uremic toxins injure brain and nerves.",
      "CKD + asterixis + confusion, or stocking-glove neuropathy and restless legs = uremia.", [
        ["sx", "Early: cognitive decline, insomnia, low reflexes and vibration sense", "Toxins slowly impair the brain and nerves."],
        ["exam", "Late: asterixis, lethargy, encephalopathy, seizures", "These are signs of advanced uremia."],
        ["sx", "Stocking-glove neuropathy, restless legs, foot drop", "Long nerves are damaged first."],
        ["danger", "Low reflexes and vibration sense lead to falls", "Loss of position sense makes patients unsteady."]
      ], { g: "uremia" }),

    C("hm-ckd-uremia-body", "Uremia head to toe", "What toxin build-up does across the body.",
      "Metallic taste + itching + yellow skin + impotence + infections = uremia.", [
        ["sx", "Metallic taste, nausea, anorexia, weight loss", "Gut symptoms come early and often."],
        ["exam", "Yellow skin, severe itching with excoriations, brown distal nail bed", "Toxins and retained pigments affect the skin."],
        ["cause", "Relatively immunosuppressed", "Humoral and cellular immunity both weaken, so infections are worse."],
        ["labs", "Hypoglycemia in a diabetic", "The kidney no longer makes glucose or clears insulin."],
        ["sx", "Low testosterone with impotence; anovulation in women", "Uremia disrupts sex hormones."]
      ], { g: "uremia", x: ["hm-ckd-uremic-neuro"] }),

    C("hm-ckd-nsf", "Nephrogenic systemic fibrosis", "Skin and organ fibrosis after gadolinium in low GFR.",
      "Low GFR + gadolinium MRI weeks ago + woody legs mistaken for cellulitis = NSF.", [
        ["cause", "Gadolinium MRI contrast with a low GFR", "Gadolinium activates fibroblasts and macrophages."],
        ["exam", "Symmetric indurated plaques starting at the ankles, sparing the head", "Fibrosis moves proximally up the limbs."],
        ["sx", "Edema first, mistaken for cellulitis", "Early swelling hides the fibrosis."],
        ["exam", "Woody peau d'orange skin and flexion contractures", "Scarred skin tightens over joints."],
        ["tx", "No treatment; it is chronic and unremitting", "So prevention matters."],
        ["avoid", "Avoid gadolinium when GFR is under 30-44", "Some gadolinium agents are safer."]
      ], { g: "uremia" })
  ], {});
}());
