/* GU Tiers: AKI & CKD Part IV (Gulczinski: complications of uremia, ESAs, NSF, secondary HPT drugs, hyperkalemia,
   prognosis, review questions and the Doug/Martin/Harlan cases; 65 slides), all three tiers, story format.
   Facts follow source-material/text/ckd-part-4.md and the class-blank answers in data/slides-ckd-part-4.js;
   anything not on the slides is marked "(standard teaching)". No doses are tested (the LOs don't ask for them).
   Chunk ids are progress keys and question order is too: never rename a chunk, only append pages and questions. */
(function () {
  "use strict";
  var T = window.GU_TIERS;
  if (!T) return;
  function Q(prompt, answer, wrong, why) { return { prompt: prompt, answer: answer, wrong: wrong, why: why }; }
  function hy(x) { return '<div class="box-hy"><span class="lbl">Key idea</span>' + x + "</div>"; }
  function mn(x) { return '<div class="box-mnemonic"><span class="lbl">Memory hook</span>' + x + "</div>"; }
  function std(x) { return '<div class="box-fix"><span class="lbl">Standard teaching</span>' + x + "</div>"; }
  var D = "ckd4";

  /* =============================== TIER 1 · FOUNDATIONS =============================== */
  T.units["t1|ckd-part-4"] = { chunks: [
    { id: "why-complications", title: "Why the whole body suffers", goal: "Complications of CKD start in late stage 3 and worsen in stages 4-5. Four drivers: the pro-inflammatory state of uremia, electrolyte abnormalities, vascular stress from high BP, and tissue dysfunction from retained waste products.",
      pages: [
        { title: "Meet Mr. Okafor", fig: { type: "patient", icon: "👨🏾", name: "Mr. Okafor, 61", line: "Diabetic kidney disease, now stage 4. Tired, itchy, off his food, and his hemoglobin keeps drifting down.", chips: [["eGFR", "22", "bad"], ["Stage", "G4", "bad"], ["Hgb", "9.4", "bad"]] },
          html: "<p>Mr. Okafor will walk us through this lecture. His kidneys can no longer clear waste, balance electrolytes or make hormones, and <strong>every organ notices</strong>.</p>" },
        { title: "When it starts", fig: { type: "kdigo", g: "G4", a: "A2" },
          html: "<p>Complications begin to show in <strong>late stage 3</strong>, then <strong>worsen in stages 4 and 5</strong>. Earlier stages are usually quiet.</p>" },
        { title: "The four drivers", fig: { type: "tiles", items: [["🔥", "Inflammation", "uremia is pro-inflammatory"], ["⚡", "Electrolytes", "K⁺, Ca²⁺, phosphate, acid"], ["🩸", "Vascular stress", "from high BP"], ["🧪", "Waste build-up", "tissues stop working well"]] },
          html: "<p>Almost every complication in this lecture traces back to one of these four." + hy("Uremia = the toxic state of failing kidneys. It inflames vessels, upsets electrolytes and poisons enzymes and cells.") + "</p>" }
      ],
      remember: ["Complications start in late stage 3, worsen in 4-5.", "Drivers: inflammation, electrolytes, vascular stress (BP), waste build-up.", "Uremia touches every organ system."],
      check: [
        Q("When do complications of CKD usually begin to appear?", "Late stage 3, then worse in 4-5", ["Stage 1, right at diagnosis", "Only after a transplant", "Only once on dialysis"], "The deck says late stage III, worsening in IV and V."),
        Q("Which is one of the four reasons CKD complications occur?", "A pro-inflammatory state from uremia", ["Too much erythropoietin", "Low blood urea nitrogen", "Excess vitamin D activation"], "Uremia drives inflammation throughout the body."),
        Q("Why does high blood pressure in CKD cause complications?", "It puts constant stress on the vessels", ["It raises the hemoglobin", "It protects the nephrons", "It lowers potassium"], "Vascular stress from high BP is one of the four drivers.")
      ],
      bank: [Q("Retained waste products cause complications mainly by what?", "Making tissues and enzymes work poorly", ["Raising red cell production", "Blocking all infections", "Increasing bone formation"], "Tissue dysfunction from waste build-up is a core driver.")] },

    { id: "heart", title: "Uremia and the heart", goal: "CVD is the leading cause of death in CKD/ESRD (then sepsis and stroke). Uremia causes severe, accelerated and recurrent CAD (inflammation, high triglycerides, vascular stress), metastatic calcification of valves and pericardium from secondary hyperparathyroidism, extra workload from chronic anemia, and the stress of hemodialysis. Uremic toxins inflame the pericardium: pericarditis with a friction rub.",
      pages: [
        { title: "The number one killer", fig: { type: "ladder", steps: [["1", "Cardiovascular disease", "bad"], ["2", "Sepsis", "ok"], ["3", "Stroke", "mid"]], hi: 0, note: "Causes of death in ESRD, in order." },
          html: "<p>Most people with CKD don't die of kidney failure itself. They die of <strong>heart disease</strong>, then infection and stroke.</p>" },
        { title: "Four ways uremia hurts the heart", fig: { type: "tiles", items: [["🫀", "Accelerated CAD", "inflammation, high TG, vascular stress"], ["🦴", "Calcified valves + pericardium", "from secondary HPT"], ["🩸", "Chronic anemia", "heart works harder"], ["🔁", "Hemodialysis", "extra CV stress"]] },
          html: "<p>Coronary arteries narrow fast and <strong>re-stenose</strong> after treatment. Excess calcium-phosphate deposits on valves and the pericardium. Anemia makes the heart pump harder to deliver oxygen.</p>" },
        { title: "The rub", fig: { type: "body", pins: [["heart", "friction rub", "bad"], ["lungs", "pleuritic chest pain", "ok"]] },
          html: "<p>Metabolic toxins inflame the pericardium and fluid collects: <strong>uremic pericarditis</strong>. A <strong>friction rub</strong> on exam in a uremic patient means pericarditis until proven otherwise.</p>" }
      ],
      remember: ["CVD = leading cause of death in ESRD (then sepsis, stroke).", "Accelerated CAD, calcified valves/pericardium (SHPT), anemia, HD stress.", "Friction rub in uremia = pericarditis."],
      check: [
        Q("What is the leading cause of death in patients with ESRD?", "Cardiovascular disease", ["Sepsis", "Stroke", "Hyperkalemia"], "CVD comes first, followed by sepsis and stroke."),
        Q("A uremic patient has a friction rub on exam. What is most likely?", "Pericarditis", ["Myocardial infarction", "Heart block", "Aortic stenosis"], "Uremic toxins inflame the pericardium."),
        Q("Why do valves calcify in advanced CKD?", "Secondary hyperparathyroidism causes metastatic calcification", ["Too much erythropoietin", "Low phosphate levels", "High estrogen levels"], "High PTH and phosphate deposit calcium in valves and the pericardium.")
      ],
      bank: [Q("How does chronic anemia of CKD stress the heart?", "It increases the heart's workload", ["It lowers cardiac output needs", "It slows the heart rate", "It prevents coronary disease"], "The heart must pump more to deliver enough oxygen.")] },

    { id: "gut-brain-skin", title: "The gut, the brain and the skin", goal: "GI is affected early and often: metallic taste, nausea, anorexia, weight loss, gastritis/PUD and GI bleeding (platelet dysfunction). CNS early: cognitive dysfunction, memory problems, insomnia, decreased DTRs and vibration sense (falls). Late: irritability, asterixis, lethargy, encephalopathy, seizures. Peripheral neuropathy: stocking-glove paresthesias, restless legs, foot drop. Skin: yellowish color, severe pruritus, nail changes.",
      pages: [
        { title: "Head to toe", fig: { type: "body", pins: [["brain", "confusion, asterixis", "bad"], ["mouth", "metallic taste", "ok"], ["stomach", "nausea, gastritis, PUD", "ok"], ["skin", "yellow, itchy", "ok"], ["hands", "glove paresthesias", "blue"], ["feet", "foot drop", "blue"], ["legs", "restless legs", "blue"]] },
          html: "<p>Mr. Okafor's first complaints were in his <strong>gut</strong>: a metallic taste, nausea and no appetite. The GI tract is hit <strong>early and frequently</strong>.</p>" },
        { title: "The brain: early to late", fig: { type: "ladder", steps: [["Early", "memory loss, insomnia, ↓ DTRs + vibration", "ok"], ["Late", "irritability, asterixis, lethargy", "mid"], ["Latest", "encephalopathy, seizures", "bad"]], note: "Uremia slowly poisons the brain." },
          html: "<p>Early losses are subtle. Decreased reflexes and vibration sense make patients <strong>unsteady and likely to fall</strong>. Asterixis and encephalopathy are late signs.</p>" },
        { title: "The skin", fig: { type: "tiles", items: [["🟡", "Yellowish skin", ""], ["🤚", "Pruritus", "often severe; excoriation wounds"], ["💅", "Nail changes", "brown distal bed, splinters, pale"]] },
          html: "<p>The itch can be so severe that patients <strong>scratch themselves into wounds</strong>.</p>" }
      ],
      remember: ["GI first: metallic taste, nausea, anorexia, gastritis/PUD, GI bleeding.", "CNS early: memory, insomnia, ↓ DTRs (falls); late: asterixis, encephalopathy, seizures.", "Skin: yellow, severe itch, nail changes."],
      check: [
        Q("Which organ system does CKD affect early and frequently?", "The GI tract", ["The eyes", "The thyroid only", "The liver"], "Metallic taste, nausea and anorexia come early."),
        Q("Which CNS finding is a LATE effect of uremia?", "Asterixis", ["Mild memory problems", "Insomnia", "Decreased vibration sense"], "Asterixis, lethargy, encephalopathy and seizures come late."),
        Q("Why are patients with early uremic CNS effects prone to falls?", "Decreased reflexes and vibration sense", ["Too much erythropoietin", "High blood sugar", "Overactive thyroid"], "Losing DTRs and vibratory sense causes disequilibrium.")
      ],
      bank: [Q("What is the typical skin complaint of ESRD?", "Severe itching", ["Painful blisters", "Hair overgrowth", "Butterfly rash"], "Pruritus is often severe enough to cause excoriations.")] },

    { id: "anemia", title: "Anemia: the kidney stops making EPO", goal: "Three anemias in uremia: low EPO (hypoproliferative, normocytic), iron deficiency, and anemia of chronic disease (inflammation, hepcidin). Treat with iron and an ESA: epoetin alfa (Epogen, Procrit) or darbepoetin alfa (Aranesp). Start once Hgb < 10 g/dL after excluding other causes; reduce the dose to keep Hgb < 11 (thrombosis).",
      pages: [
        { title: "The hormone that's missing", fig: { type: "flow", steps: ["Kidneys fail", "Less erythropoietin (EPO)", "Marrow makes fewer RBCs", "Normocytic anemia"], hi: 1 },
          html: "<p>Healthy kidneys make <strong>erythropoietin</strong>, which tells the marrow to make red cells. Failing kidneys make less, so the anemia is <strong>hypoproliferative and normocytic</strong>.</p>" },
        { title: "Three anemias at once", fig: { type: "tiles", items: [["1️⃣", "Low EPO", "hypoproliferative, normocytic"], ["2️⃣", "Iron deficiency", "blood loss, poor absorption"], ["3️⃣", "Chronic disease", "inflammation, hepcidin"]] },
          html: "<p>Mr. Okafor likely has all three. That's why treatment has <strong>two parts: iron plus an ESA</strong>.</p>" },
        { title: "The Hgb target", fig: { type: "meter", label: "Hemoglobin", value: 9.4, pin: 9.4, unit: "g/dL", max: 14, bands: [[10, "start ESA", "bad"], [11, "target", "good"], [14, "reduce dose", "bad"]] },
          html: "<p>Start an ESA once <strong>Hgb falls below 10</strong> (after excluding other causes). Reduce the dose to keep <strong>Hgb below 11</strong>, because higher targets raise the risk of thrombosis." + mn("<strong>10 to start, 11 to stop</strong>: aim between them.") + "</p>" },
        { title: "The two ESAs", fig: { type: "vs", a: ["Epoetin alfa", "blue", ["Epogen, Procrit", "Replaces the kidney's EPO", "IV (preferred) or SQ; often at the end of HD"]], b: ["Darbepoetin alfa", "good", ["Aranesp", "Longer-acting EPO cousin", "Same uses and warnings"]], mid: "ESAs" },
          html: "<p>Know both by brand and generic: <strong>epoetin alfa (Epogen, Procrit)</strong> and <strong>darbepoetin alfa (Aranesp)</strong>.</p>" + std("Darbepoetin is longer-acting than epoetin.") }
      ],
      remember: ["Three anemias: low EPO, iron deficiency, chronic disease (hepcidin).", "Start ESA at Hgb < 10; keep Hgb < 11.", "Epoetin alfa (Epogen, Procrit); darbepoetin alfa (Aranesp)."],
      check: [
        Q("What is the main reason patients with CKD become anemic?", "The kidneys make less erythropoietin", ["The spleen destroys all red cells", "Too much iron is absorbed", "Vitamin C deficiency"], "Low EPO gives a hypoproliferative anemia."),
        Q("A CKD patient's Hgb is 9.2 g/dL with other causes excluded. What is the next step?", "Start an ESA with iron as needed", ["Transfuse to a Hgb of 14", "No treatment until Hgb is 6", "Start a phosphate binder"], "ESAs start once Hgb falls below 10."),
        Q("What is Aranesp's generic name?", "Darbepoetin alfa", ["Epoetin alfa", "Cinacalcet", "Sevelamer"], "Epogen and Procrit are epoetin alfa; Aranesp is darbepoetin.")
      ],
      bank: [Q("A patient on an ESA has a Hgb of 11.6 g/dL. What should you do?", "Reduce the ESA dose", ["Double the ESA dose", "Add a second ESA", "Stop iron forever"], "Hgb is kept below 11 to limit thrombosis risk.")] },

    { id: "bleeding", title: "Uremic bleeding", goal: "The bleeding tendency of uremia is due to platelet DYSFUNCTION, not thrombocytopenia. A mild-moderate drop in platelet count is common, but the real problem is poor platelet adhesion and aggregation caused by high BUN. It contributes to GI bleeding.",
      pages: [
        { title: "Count vs function", fig: { type: "vs", a: ["Platelet count", "ok", ["Mildly to moderately low", "Not the main problem"]], b: ["Platelet function", "bad", ["Poor adhesion + aggregation", "Caused by high BUN", "The real cause of bleeding"]], mid: "vs" },
          html: "<p>Mr. Okafor bruises easily and his gums bleed, yet his platelet count is only slightly low. His platelets are there; they just <strong>don't stick</strong>.</p>" },
        { title: "Where it shows", fig: { type: "body", pins: [["stomach", "GI bleeding", "bad"], ["skin", "easy bruising", "ok"]] },
          html: "<p>Combined with uremic gastritis and peptic ulcers, platelet dysfunction makes <strong>GI bleeding</strong> common." + hy("Uremic bleeding = <strong>platelet dysfunction from high BUN</strong>, not low platelets.") + "</p>" }
      ],
      remember: ["Uremic bleeding = platelet dysfunction, not thrombocytopenia.", "High BUN impairs adhesion and aggregation.", "Shows up as bruising and GI bleeding."],
      check: [
        Q("What is the main cause of the bleeding tendency in uremia?", "Platelet dysfunction", ["Severe thrombocytopenia", "Vitamin K deficiency", "Factor VIII deficiency"], "Platelets are present but don't adhere or aggregate well."),
        Q("What causes the platelet problem in uremia?", "A high blood urea nitrogen", ["A high hemoglobin", "Low potassium", "Too much vitamin D"], "High BUN impairs platelet adhesiveness and aggregation."),
        Q("A uremic patient has a platelet count of 120,000 and bleeding gums. What explains the bleeding?", "Poorly functioning platelets", ["The low count alone", "Excess erythropoietin", "High calcium levels"], "A mild drop in count is routine; dysfunction causes the bleeding.")
      ],
      bank: [Q("Why is GI bleeding common in uremia?", "Gastritis/PUD plus platelet dysfunction", ["Too many platelets", "High stomach pH only", "Low BUN levels"], "Mucosal injury plus poorly sticking platelets.")] },

    { id: "bones", title: "Calcium, phosphate and PTH", goal: "Failing kidneys excrete calcium in place of phosphate: phosphate rises, calcium falls, PTH rises. They also make too little active (1,25-dihydroxy) vitamin D, so gut calcium absorption drops. Constant stimulation makes the parathyroids hyperplastic (secondary HPT). PTH pulls calcium from bone → renal osteodystrophy: bone pain, osteomalacia, fractures, weakness, metastatic calcification.",
      pages: [
        { title: "The vicious cycle", fig: { type: "cycle", nodes: ["Phosphate ↑", "Calcium ↓", "PTH ↑", "Bone gives up Ca²⁺", "CKD worsens"], center: "Secondary HPT" },
          html: "<p>The failing kidney holds on to phosphate. Phosphate pulls calcium down, so the parathyroids pump out PTH. PTH takes calcium from bone, but the fix is <strong>temporary</strong>, and the cycle keeps turning.</p>" },
        { title: "No active vitamin D", fig: { type: "flow", steps: ["Kidney can't activate vitamin D", "Less 1,25-(OH)₂ D", "Gut absorbs less Ca²⁺", "Calcium falls further"], hi: 1 },
          html: "<p>The kidney does the final activation step of vitamin D. Without it, the gut absorbs less calcium, which pushes PTH even higher. Over time the glands become <strong>hyperplastic</strong>.</p>" },
        { title: "Mr. Okafor's labs", fig: { type: "labs", title: "Secondary hyperparathyroidism", rows: [["Calcium (corrected)", "low", "lo", "correct for albumin"], ["Ionized calcium", "low", "lo", ""], ["Phosphate", "> 5.5", "hi", ""], ["PTH", "high", "hi", ""]] },
          html: "<p>Low calcium, high phosphate, high PTH: the signature of <strong>secondary hyperparathyroidism</strong>. Remember to correct the calcium for albumin.</p>" },
        { title: "What happens to the bones", fig: { type: "tiles", items: [["🦴", "Bone pain", "osteomalacia"], ["💥", "Spontaneous fractures", "adynamic bone disease"], ["💪", "Muscle weakness", ""], ["🫀", "Metastatic calcification", "valves, vessels"]] },
          html: "<p>This is <strong>renal osteodystrophy</strong>: demineralized, weak bones from CKD.</p>" }
      ],
      remember: ["Kidneys excrete Ca²⁺ instead of phosphate: PO₄ ↑, Ca²⁺ ↓, PTH ↑.", "No active vitamin D → less gut Ca²⁺ absorption.", "Renal osteodystrophy: pain, osteomalacia, fractures, weakness, calcification."],
      check: [
        Q("What lab pattern is typical of secondary hyperparathyroidism in CKD?", "Low calcium, high phosphate, high PTH", ["High calcium, low phosphate, low PTH", "Normal calcium, low PTH", "High calcium, high phosphate, low PTH"], "Phosphate retention lowers calcium and drives PTH up."),
        Q("Why does gut calcium absorption fall in CKD?", "The kidney makes too little active vitamin D", ["The gut wall thickens", "Phosphate binders are absorbed", "Erythropoietin blocks calcium"], "1,25-dihydroxy vitamin D is made in the kidney."),
        Q("A dialysis patient has bone pain and a fracture after a minor fall. What is the likely cause?", "Renal osteodystrophy", ["Primary bone cancer", "Vitamin D toxicity", "Osteopetrosis"], "Demineralized bone from CKD fractures easily.")
      ],
      bank: [Q("What happens to the parathyroid glands under constant stimulation in CKD?", "They become hyperplastic", ["They atrophy", "They stop making PTH", "They turn into adenomas only"], "Constant drive enlarges all the glands.")] },

    { id: "phos-binders", title: "Lowering phosphate", goal: "Step 1: low-phosphate diet from late stage 3b (avoid colas, beer, dairy, organ meats, sardines, pizza, chocolate). Step 2: phosphate binders taken WITH MEALS bind dietary phosphate in the gut. Calcium-based: calcium acetate (PhosLo). Non-calcium: sevelamer (Renvela, Renagel), lanthanum (Fosrenol, chewable), sucroferric oxyhydroxide (Velphoro).",
      pages: [
        { title: "Step 1: the diet", fig: { type: "tiles", items: [["🥤", "Colas + beer", "dark sodas, canned teas"], ["🧀", "Dairy", "milk, cheese, pudding"], ["🦪", "Organ meats + seafood", "oysters, sardines, caviar"], ["🍕", "Pizza + chocolate", "caramels too"]] },
          html: "<p>Phosphate restriction starts as the patient reaches <strong>late stage 3b</strong>. Mr. Okafor gives up his daily cola.</p>" },
        { title: "Step 2: bind it in the gut", fig: { type: "flow", steps: ["Meal with phosphate", "Binder taken WITH the meal", "Binder grabs phosphate", "Passes out in stool"], hi: 1 },
          html: "<p>If phosphate stays high despite the diet, add a <strong>phosphate binder</strong>. It must be taken <strong>with meals</strong>, because it only works on phosphate that's in the gut.</p>" },
        { title: "The binders", fig: { type: "vs", a: ["Calcium-based", "ok", ["Calcium acetate (PhosLo)", "Contains calcium"]], b: ["Non-calcium", "good", ["Sevelamer (Renvela, Renagel)", "Lanthanum (Fosrenol): chewable", "Sucroferric oxyhydroxide (Velphoro)"]], mid: "vs" },
          html: "<p>Know them by brand and generic." + mn("<strong>PhosLo</strong> = calcium acetate: it has <em>Ca</em> in it. <strong>Renvela/Renagel</strong> = sevelamer (\"sever\" the phosphate). <strong>Fosrenol</strong> = lanthanum (chew it).") + "</p>" + std("Calcium-based binders add to the calcium load, which matters when calcium is already high or vessels are calcified.") }
      ],
      remember: ["Low-phosphate diet from late 3b: colas, dairy, organ meats, pizza.", "Binders taken WITH meals.", "PhosLo = calcium acetate; Renvela/Renagel = sevelamer; Fosrenol = lanthanum; Velphoro."],
      check: [
        Q("When should a phosphate binder be taken?", "With meals", ["At bedtime only", "On an empty stomach", "Once a week"], "It binds the phosphate in the food being eaten."),
        Q("Which phosphate binder contains calcium?", "Calcium acetate (PhosLo)", ["Sevelamer (Renvela)", "Lanthanum (Fosrenol)", "Sucroferric oxyhydroxide (Velphoro)"], "PhosLo is the calcium-based binder."),
        Q("What is the generic name of Renvela and Renagel?", "Sevelamer", ["Lanthanum", "Calcium acetate", "Cinacalcet"], "Renvela and Renagel are sevelamer.")
      ],
      bank: [Q("A stage 4 CKD patient drinks two colas a day and has a high phosphate. What is the FIRST step?", "Restrict dietary phosphate", ["Start cinacalcet", "Schedule parathyroidectomy", "Give IV calcium"], "Diet comes first; binders are added if phosphate stays high.")] },

    { id: "hyperk", title: "Hyperkalemia: the fast killer", goal: "Significant when K⁺ > 5.5 or symptomatic. First rule out hemolysis (pseudohyperkalemia): redraw without a tight tourniquet or fist clenching. Mild and asymptomatic: an oral/rectal K⁺ binder (Kayexalate, Lokelma). K⁺ > 6 or symptomatic: IV calcium gluconate to stabilize the heart, insulin + glucose (D50) to shift K⁺ into cells, then a binder or HD; correcting acidemia helps.",
      pages: [
        { title: "Is it real?", fig: { type: "labs", title: "Mr. Okafor, routine labs", rows: [["Potassium", "6.1", "crit", "sample hemolyzed?"], ["Creatinine", "3.4", "hi", ""], ["Bicarbonate", "17", "lo", "acidosis"]] },
          html: "<p>Before treating, rule out <strong>hemolysis</strong> (pseudohyperkalemia): red cells broken in the tube release potassium. Redraw <strong>without a tight tourniquet or fist clenching</strong>." + std("Answer to the slide's class question.") + "</p>" },
        { title: "What potassium does to the heart", fig: { type: "kwave", stage: "peaked" },
          html: "<p>High potassium makes the heart electrically unstable: <strong>peaked T waves</strong> first, then wider complexes and a sine wave.</p>" + std("The EKG progression is standard teaching.") },
        { title: "The treatment ladder", fig: { type: "ladder", steps: [["Mild, no symptoms", "oral/rectal K⁺ binder", "ok"], ["K⁺ > 6 or symptoms", "IV calcium gluconate: protect the heart", "bad"], ["Then", "insulin + glucose (D50): shift K⁺ into cells", "mid"], ["Finally", "binder or HD: remove it", "good"]] },
          html: "<p>Calcium <strong>doesn't lower potassium</strong>; it stabilizes the cardiac membrane. Insulin <strong>moves</strong> potassium temporarily. Only a binder or dialysis actually <strong>removes</strong> it." + mn("<strong>Protect, shift, remove.</strong>") + "</p>" }
      ],
      remember: ["Significant if K⁺ > 5.5 or symptoms; rule out hemolysis first.", "Mild: K⁺ binder (Kayexalate, Lokelma).", "K⁺ > 6 or symptoms: IV Ca gluconate → insulin + D50 → binder or HD."],
      check: [
        Q("What must be ruled out first when a potassium comes back high?", "Hemolysis of the sample", ["Hypothyroidism", "Kidney stones", "Low magnesium"], "Broken red cells release K⁺ into the tube: pseudohyperkalemia."),
        Q("A CKD patient has K⁺ 6.4 with peaked T waves. What is given FIRST?", "IV calcium gluconate", ["An oral potassium binder", "A loop diuretic only", "Sodium bicarbonate tablets"], "Calcium stabilizes the heart before anything else."),
        Q("Why are insulin and glucose given in hyperkalemia?", "Insulin shifts potassium into cells", ["Insulin removes potassium in urine", "Glucose binds potassium", "They stabilize the cardiac membrane"], "The shift is temporary; glucose prevents hypoglycemia.")
      ],
      bank: [Q("A CKD patient has K⁺ 5.8 and feels well, with a normal EKG. What is appropriate?", "An oral or rectal potassium binder", ["Emergency dialysis now", "IV calcium immediately", "No action ever"], "Mild, asymptomatic hyperkalemia gets a GI binder.")] },

    { id: "nsf", title: "Gadolinium and NSF", goal: "Nephrogenic systemic fibrosis: gadolinium-based MRI contrast given with poor kidney function abnormally activates fibroblasts and macrophages → symmetric, woody thickening of the skin (legs, feet, hands first) and sometimes deeper organs. No known treatment; prevent it by avoiding gadolinium when GFR < 30 (to 44).",
      pages: [
        { title: "An MRI request", fig: { type: "flow", steps: ["MRI with gadolinium", "Kidneys can't clear it", "Fibroblasts activated", "Skin and organs fibrose"], hi: 0 },
          html: "<p>Mr. Okafor needs an MRI. With an eGFR of 22, <strong>gadolinium contrast</strong> could trigger <strong>nephrogenic systemic fibrosis (NSF)</strong>.</p>" },
        { title: "What NSF looks like", fig: { type: "slide", deck: D, n: 28 },
          html: "<p>Symmetric, thickened, woody skin with an orange-peel (<em>peau d'orange</em>) surface. It is <strong>irreversible</strong> and has <strong>no known treatment</strong>.</p>" },
        { title: "Prevent it", fig: { type: "meter", label: "eGFR", value: 22, pin: 22, unit: "mL/min", max: 90, bands: [[30, "avoid Gd", "bad"], [45, "caution", "ok"], [90, "lower risk", "good"]] },
          html: "<p>The best advice: <strong>avoid gadolinium when GFR is below 30-44</strong>. Some agents are safer than others." + hy("No treatment exists, so <strong>prevention is everything</strong>.") + "</p>" }
      ],
      remember: ["NSF = gadolinium + poor kidney function → fibrosis.", "Symmetric woody skin, legs/hands first; can involve deeper organs.", "No treatment: avoid gadolinium if GFR < 30-44."],
      check: [
        Q("Which contrast agent causes nephrogenic systemic fibrosis?", "Gadolinium (MRI contrast)", ["Iodinated CT contrast", "Barium", "Technetium"], "Gadolinium-based agents trigger NSF in CKD."),
        Q("How is NSF treated?", "There is no known treatment", ["High-dose steroids cure it", "Dialysis reverses it", "Antibiotics for 2 weeks"], "It's chronic and unremitting, so prevention matters."),
        Q("Below what GFR should gadolinium be avoided?", "About 30-44 mL/min", ["About 90 mL/min", "Only below 5 mL/min", "Never; it's always safe"], "The deck says avoid it at GFR < 30-44.")
      ],
      bank: [Q("What does NSF skin look like?", "Symmetric, thickened, woody plaques", ["A single painless ulcer", "Silvery scaly patches", "Clear fluid blisters"], "Bilateral indurated papules and plaques, often peau d'orange.")] }
  ] };

  /* =============================== TIER 2 · STANDARD DETAILS =============================== */
  T.units["t2|ckd-part-4"] = { chunks: [
    { id: "pericarditis", title: "Uremic pericarditis up close", goal: "Toxins inflame the pericardium and fluid accumulates (effusion). Signs: fluid overload, pleuritic and positional chest pain (sharp, worse lying flat and with a deep breath, better sitting up and leaning forward), fever, friction rub.",
      pages: [
        { title: "Meet Mrs. Haines", fig: { type: "patient", icon: "👩🏼", name: "Mrs. Haines, 58", line: "ESRD, has missed several dialysis sessions. Sharp chest pain, worse lying down, better leaning forward.", chips: [["Temp", "38.2", "bad"], ["Rub", "yes", "bad"]] },
          html: "<p>Her uremic toxins have built up and <strong>inflamed her pericardium</strong>.</p>" },
        { title: "The signs", fig: { type: "tiles", items: [["🌊", "Fluid overload", ""], ["🔪", "Pleuritic, positional pain", "worse flat, better leaning forward"], ["🌡️", "Fever", ""], ["👂", "Friction rub", ""]] },
          html: "<p>The pain is <strong>sharp</strong>, worse lying flat or breathing deeply, and <strong>better sitting up and leaning forward</strong>." + std("The pain description answers the slide's class question.") + "</p>" }
      ],
      remember: ["Uremic toxins → pericardial inflammation + effusion.", "Pain: sharp, pleuritic, worse flat, better leaning forward.", "Fever, friction rub, fluid overload."],
      check: [
        Q("Which chest pain fits uremic pericarditis?", "Sharp, worse lying flat, better leaning forward", ["Pressure radiating to the jaw on exertion", "Tearing pain to the back", "Burning pain after meals only"], "Pericarditis pain is pleuritic and positional."),
        Q("What causes uremic pericarditis?", "Build-up of metabolic toxins", ["Bacterial endocarditis", "Coronary plaque rupture", "Excess erythropoietin"], "Toxins inflame the pericardium and fluid accumulates."),
        Q("Which exam finding supports uremic pericarditis?", "A friction rub", ["An opening snap", "A fourth heart sound only", "Bounding pulses"], "The inflamed layers rub together.")
      ],
      bank: [Q("A dialysis patient who skipped treatments has fever and a rub. What is the likely trigger?", "Uncontrolled uremia from missed dialysis", ["Too much dialysis", "Low phosphate", "A kidney stone"], "Toxin build-up drives uremic pericarditis.")] },

    { id: "hf", title: "Heart failure in CKD", goal: "HF comes easily: uremic enzyme dysfunction, accelerated CAD, LVH/dilation, fluid overload with limited excretion (high diuretic doses in 3b-4; ESRD needs dialysis), chronic anemia, and an AV shunt from a fistula or graft. Manage with ACEI/ARB and diuretics; check K⁺ and Cr after any new drug or dose change; expect higher diuretic doses; watch for toxicity of renally cleared drugs.",
      pages: [
        { title: "Why HF comes so easily", fig: { type: "tiles", items: [["🧪", "Uremic state", "enzymes work poorly"], ["🫀", "Accelerated CAD", ""], ["💪", "LVH / dilation", ""], ["🌊", "Fluid overload", "kidneys can't excrete"], ["🩸", "Chronic anemia", ""], ["🔀", "AV shunt", "fistula or graft"]] },
          html: "<p>A fistula or graft is a <strong>shunt</strong>: blood skips the capillaries, so the heart must pump extra volume.</p>" },
        { title: "The rules", fig: { type: "flow", steps: ["ACEI/ARB + diuretic", "Recheck K⁺ and Cr", "Higher diuretic doses needed", "Watch renally cleared drugs"], vertical: false },
          html: "<p>After starting a drug or changing a dose, <strong>check potassium and creatinine</strong>. Failing kidneys respond less to diuretics, so <strong>bigger doses</strong> are needed for the same effect. In ESRD, only dialysis removes the fluid.</p>" }
      ],
      remember: ["HF drivers: uremia, CAD, LVH, overload, anemia, AV shunt.", "ACEI/ARB + diuretics; recheck K⁺ and Cr after changes.", "Higher diuretic doses; watch renally cleared drug toxicity."],
      check: [
        Q("After starting an ACE inhibitor in CKD, what must you monitor?", "Potassium and creatinine", ["Hemoglobin A1c", "Liver enzymes only", "Uric acid"], "ACEIs can raise K⁺ and Cr."),
        Q("Why do CKD patients need higher diuretic doses?", "Less of the drug reaches its kidney target", ["Diuretics are absorbed too fast", "The liver destroys them", "Higher doses protect the heart"], "Reduced function means a weaker response at the same dose."),
        Q("How does an AV fistula contribute to heart failure?", "It shunts blood, raising the heart's workload", ["It lowers the hemoglobin", "It blocks the coronary arteries", "It causes pericarditis"], "Shunted blood returns fast, so the heart pumps more volume.")
      ],
      bank: [Q("An ESRD patient is fluid overloaded despite high-dose diuretics. What is needed?", "Dialysis to remove fluid", ["Stopping all fluids by mouth forever", "A phosphate binder", "An ESA"], "ESRD patients must be dialyzed to improve overload.")] },

    { id: "nerves", title: "Nerves: central, peripheral, autonomic", goal: "CNS early: progressive cognitive dysfunction, memory problems, sleep disturbance/insomnia, decreased DTRs and vibration sense (disequilibrium, falls). Late: irritability, asterixis, lethargy, frank encephalopathy, seizures. Peripheral neuropathy: stocking-glove paresthesias, restless legs, foot drop. Autonomic neuropathy may also occur.",
      pages: [
        { title: "Stocking and glove", fig: { type: "body", pins: [["hands", "glove paresthesias", "blue"], ["feet", "foot drop", "blue"], ["legs", "restless legs", "ok"], ["brain", "memory, insomnia", "ok"]] },
          html: "<p>Uremic <strong>peripheral neuropathy</strong> starts at the longest nerves: tingling in a <strong>stocking-glove</strong> pattern, restless legs, and <strong>foot drop</strong>.</p>" },
        { title: "Early vs late CNS", fig: { type: "vs", a: ["Early", "ok", ["Cognitive decline, memory problems", "Insomnia", "↓ DTRs, ↓ vibration sense → falls"]], b: ["Late", "bad", ["Irritability, lethargy", "Asterixis", "Encephalopathy, seizures"]], mid: "→" },
          html: "<p>Autonomic neuropathy can also appear as part of CKD." + std("Autonomic neuropathy can show as orthostatic hypotension and GI dysmotility.") + "</p>" }
      ],
      remember: ["Early: memory, insomnia, ↓ DTRs/vibration (falls).", "Late: irritability, asterixis, lethargy, encephalopathy, seizures.", "Peripheral: stocking-glove, restless legs, foot drop; autonomic too."],
      check: [
        Q("What pattern does uremic peripheral neuropathy follow?", "Stocking-glove paresthesias", ["Single cranial nerve palsy", "Only one arm", "A dermatomal band"], "The longest nerves are hit first."),
        Q("Which is a late CNS effect of uremia?", "Seizures", ["Mild insomnia", "Memory lapses", "Reduced vibration sense"], "Seizures and encephalopathy come late."),
        Q("A CKD patient can't lift the front of her foot when walking. What is it?", "Foot drop from peripheral neuropathy", ["Gout of the big toe", "A stress fracture", "Pericarditis"], "Uremic neuropathy can cause foot drop.")
      ],
      bank: [Q("Which motor symptom of CKD disturbs sleep with an urge to move the legs?", "Restless legs", ["Asterixis", "Tetany", "Chorea"], "Restless legs is part of uremic peripheral neuropathy.")] },

    { id: "anemia-why", title: "Hepcidin and iron", goal: "Mechanisms of CKD anemia: decreased EPO; increased hepcidin (inflammation + reduced renal clearance) → iron trapped in macrophages and poorly absorbed from the gut → iron-restricted erythropoiesis and ESA resistance; true iron deficiency (blood loss, poor absorption); cytokine suppression of the marrow; shortened RBC lifespan. ESAs create a high iron demand; iron overcomes hepcidin-mediated resistance, so always monitor iron when giving an ESA.",
      pages: [
        { title: "The hepcidin picture", fig: { type: "slide", deck: D, n: 11 },
          html: "<p>The liver makes <strong>hepcidin</strong>; inflammation raises it and failing kidneys can't clear it. Hepcidin <strong>blocks iron absorption</strong> from the duodenum and <strong>traps iron in macrophages</strong>.</p>" },
        { title: "Five ways to be anemic", fig: { type: "tiles", items: [["📉", "Less EPO", ""], ["🔒", "High hepcidin", "iron locked away"], ["🩸", "True iron deficiency", "blood loss"], ["🔥", "Cytokines", "suppress marrow"], ["⏳", "Short RBC life", ""]] },
          html: "<p>Iron is present but <strong>unavailable</strong>, so the marrow resists EPO.</p>" },
        { title: "Why iron goes with the ESA", fig: { type: "flow", steps: ["ESA given", "Burst of RBC production", "High iron demand", "Give + monitor iron"], hi: 3 },
          html: "<p>ESAs cause <strong>pulsatile erythropoiesis</strong> that eats through iron. Iron supplements overcome hepcidin's block and <strong>reduce ESA resistance</strong>. Check iron studies before starting and periodically.</p>" }
      ],
      remember: ["Hepcidin ↑ (inflammation, poor clearance) → iron trapped, poorly absorbed.", "Also: ↓ EPO, true iron loss, cytokines, short RBC life.", "ESA raises iron demand: give and monitor iron."],
      check: [
        Q("What does hepcidin do to iron?", "Blocks gut absorption and traps it in macrophages", ["Increases gut iron absorption", "Destroys iron in the blood", "Excretes iron in the urine"], "Iron is present but unavailable for red cells."),
        Q("Why are hepcidin levels high in CKD?", "Inflammation plus reduced renal clearance", ["Low liver production", "Too much erythropoietin", "High phosphate binders"], "More is made and less is cleared."),
        Q("Why should iron be monitored whenever an ESA is given?", "ESAs create a high demand for iron", ["ESAs contain iron", "Iron blocks the ESA", "ESAs cause iron overload"], "Iron deficiency causes ESA resistance.")
      ],
      bank: [Q("A CKD patient responds poorly to an ESA. Which problem should you check first?", "Iron deficiency", ["Hyperkalemia", "Hypermagnesemia", "Low vitamin B6"], "Iron overcomes hepcidin-mediated ESA resistance.")] },

    { id: "esa-safety", title: "ESA warnings", goal: "Boxed warning: higher risk of death, serious CV events and stroke when ESAs target Hgb ≥ 11 g/dL; use the lowest dose that reduces transfusions; a fast Hgb rise also risks thrombosis (go slow). Second boxed warning: cancer recurrence/progression and shorter survival in patients with cancer. ESAs raise BP (caution in HTN, contraindicated in hypertensive urgency until controlled) and raise seizure risk. Monitor Hgb weekly and iron studies.",
      pages: [
        { title: "The boxed warnings", fig: { type: "vs", a: ["Hgb target ≥ 11", "bad", ["↑ death", "↑ serious CV events", "↑ stroke"]], b: ["Patients with cancer", "bad", ["Recurrence or progression", "Shorter survival"]], mid: "BBW" },
          html: "<p>Use the <strong>lowest dose that reduces the need for transfusions</strong>, and raise Hgb <strong>slowly</strong>: a fast rise also risks thrombosis.</p>" },
        { title: "Two adverse effects", fig: { type: "tiles", items: [["🩺", "Raises BP", "hold in hypertensive urgency"], ["⚡", "Seizures", "caution if seizure history"]] },
          html: "<p>Mrs. Haines's BP is 196/118 with a headache. Her ESA waits until her <strong>BP is controlled</strong>.</p>" },
        { title: "Monitoring", fig: { type: "ladder", steps: [["Before starting", "iron studies; exclude other anemias", "blue"], ["Weekly", "hemoglobin", "ok"], ["Periodically", "iron studies", "good"]] },
          html: "<p>Watch the trend: the goal is a <strong>slow</strong> climb into the 10-11 range.</p>" }
      ],
      remember: ["BBW: Hgb ≥ 11 → death, CV events, stroke; cancer progression.", "Lowest effective dose; raise Hgb slowly.", "ESAs raise BP (hold in hypertensive urgency) and seizure risk."],
      check: [
        Q("Targeting which hemoglobin with an ESA raises the risk of death and stroke?", "11 g/dL or higher", ["Below 8 g/dL", "Exactly 9 g/dL", "Below 10 g/dL"], "The boxed warning applies at targets ≥ 11."),
        Q("A CKD patient in hypertensive urgency is due to start an ESA. What should happen?", "Hold the ESA until BP is controlled", ["Start at double dose", "Give it IV push now", "Switch to darbepoetin and give it"], "ESAs raise BP and are contraindicated until it's controlled."),
        Q("Which history calls for caution with an ESA?", "Seizures", ["Gout", "Migraine with aura", "Osteoarthritis"], "ESAs increase seizure risk.")
      ],
      bank: [Q("A patient with active breast cancer and CKD is anemic. What ESA concern applies?", "Possible cancer progression and shorter survival", ["ESAs cure the anemia of cancer", "No risk in cancer", "ESAs lower BP dangerously"], "ESAs carry a boxed warning in cancer.")] },

    { id: "hormones-immunity", title: "Hormones and immunity", goal: "Women: low estrogen/progesterone, anovulatory cycles, low libido, abnormal vaginal bleeding; pregnancy rarely possible and fetal death is common in ESRD. Men: low testosterone → impotence, low libido. Late CKD is relatively immunosuppressed (humoral and cellular): more frequent and severe infections (sepsis is the 2nd cause of death in ESRD), weaker vaccine responses, so keep influenza, pneumococcal and hepatitis B vaccines current and treat infections early.",
      pages: [
        { title: "Sex hormones", fig: { type: "vs", a: ["Women", "mid", ["↓ estrogen, progesterone", "Anovulatory cycles", "Low libido, vaginal bleeding", "Pregnancy rarely possible"]], b: ["Men", "blue", ["↓ testosterone", "Impotence", "Low libido"]], mid: "uremia" },
          html: "<p>When pregnancy does occur in ESRD, <strong>fetal death is common</strong>.</p>" },
        { title: "A weaker immune system", fig: { type: "flow", steps: ["Humoral + cellular dysfunction", "Relatively immunosuppressed", "More, worse infections", "Sepsis = 2nd cause of death"], hi: 1 },
          html: "<p>Patients with late-stage CKD are <strong>relatively immunosuppressed</strong>.</p>" },
        { title: "What to do about it", fig: { type: "tiles", items: [["💉", "Influenza", "yearly"], ["💉", "Pneumococcal", ""], ["💉", "Hepatitis B", "dialysis exposure"], ["⏱️", "Treat infections early", ""]] },
          html: "<p>Vaccines work less well, so <strong>keep them up to date</strong> and act early on any infection." + std("Answer to the slide's class question.") + "</p>" }
      ],
      remember: ["Women: anovulation, low libido, bleeding; pregnancy rare. Men: low testosterone, impotence.", "Late CKD = relatively immunosuppressed; sepsis 2nd cause of ESRD death.", "Keep flu, pneumococcal, hep B vaccines current; treat infections early."],
      check: [
        Q("What does 'relatively immunosuppressed' mean for a late-stage CKD patient?", "More frequent, more severe infections", ["No risk of infection", "Overactive autoimmunity only", "Faster vaccine responses"], "Both humoral and cellular immunity are impaired."),
        Q("A man with ESRD reports impotence and low libido. What explains it?", "Low testosterone from uremia", ["Too much estrogen from dialysis", "High erythropoietin", "Hyperthyroidism"], "Uremia lowers testosterone."),
        Q("Which vaccine is especially important for a patient starting hemodialysis?", "Hepatitis B", ["Yellow fever", "Rabies", "Typhoid"], "Dialysis exposes patients to blood-borne infection; hep B is on the list.")
      ],
      bank: [Q("What is the second most common cause of death in ESRD?", "Sepsis", ["Hyperkalemia", "Kidney stones", "Pericarditis"], "Infection follows cardiovascular disease.")] },

    { id: "metabolic", title: "Sugar, fat, thyroid and acid", goal: "Diabetics may need MORE insulin (tissue resistance) or LESS (reduced renal insulin clearance); diabetes is more brittle and prone to hypoglycemia because the kidney's glucose production is lost. High triglycerides and accelerated arteriosclerosis. Thyroid tests are harder to interpret; hypothyroidism is more common. Metabolic acidosis worsens as the kidney excretes less acid; treat with oral sodium bicarbonate tablets, which neutralize acid.",
      pages: [
        { title: "Insulin: up or down?", fig: { type: "vs", a: ["Needs MORE", "ok", ["Tissue insulin resistance"]], b: ["Needs LESS", "blue", ["Kidney clears less insulin", "Kidney makes less glucose", "→ hypoglycemia"]], mid: "or" },
          html: "<p>Mr. Okafor's sugars swing wildly. The kidney normally clears insulin and <strong>makes glucose</strong>; losing both makes diabetes <strong>brittle</strong> and prone to <strong>hypoglycemia</strong>.</p>" },
        { title: "Fat and thyroid", fig: { type: "tiles", items: [["🧈", "High triglycerides", "accelerated arteriosclerosis"], ["🦋", "Hypothyroidism", "more common; tests harder to read"]] },
          html: "<p>Kidney function changes hormone metabolism, so thyroid labs are <strong>harder to interpret</strong>.</p>" },
        { title: "The acid build-up", fig: { type: "abg", ph: 7.31, co2: 32, hco3: 16, read: "Metabolic acidosis" },
          html: "<p>As CKD progresses, the kidney excretes less acid. Oral <strong>sodium bicarbonate tablets</strong>, taken with meals, dissociate and the bicarbonate <strong>neutralizes acid</strong>.</p>" }
      ],
      remember: ["Insulin needs can rise (resistance) or fall (less clearance); brittle, hypoglycemia.", "High TG; hypothyroid more common; thyroid labs tricky.", "Metabolic acidosis → oral sodium bicarbonate."],
      check: [
        Q("Why may a diabetic with late CKD need LESS insulin?", "The kidney clears less insulin", ["Insulin resistance improves completely", "The pancreas regrows", "Dialysis makes insulin"], "Reduced renal clearance prolongs insulin's effect."),
        Q("Why is a late-stage CKD diabetic prone to hypoglycemia?", "The kidney no longer makes glucose", ["Too much erythropoietin", "High triglycerides", "Phosphate binders"], "Loss of renal gluconeogenesis plus slower insulin clearance."),
        Q("How is the metabolic acidosis of CKD treated?", "Oral sodium bicarbonate tablets", ["Potassium chloride", "Ammonium chloride", "Acetazolamide"], "Bicarbonate neutralizes the retained acid.")
      ],
      bank: [Q("Which lipid abnormality is typical of uremia?", "High triglycerides", ["Very low LDL", "High HDL", "No lipid change"], "Uremia raises TGs and speeds arteriosclerosis.")] },

    { id: "vitamin-d", title: "Vitamin D and cinacalcet", goal: "Normalize vitamin D: Rayaldee (calcifediol), an extended-release vitamin D3 prohormone for SHPT in CKD stage 3-4, not ESRD. Analogs: calcitriol (Rocaltrol), the potent active metabolite, oral or IV; doxercalciferol (Hectorol), synthetic, activated by the liver; paricalcitol (Zemplar), selective for the parathyroid with less gut/bone effect. Cinacalcet (Sensipar), a calcimimetic, makes the parathyroid's calcium receptors more sensitive → PTH falls; reserved for persistent SHPT on HD.",
      pages: [
        { title: "Mr. Okafor's PTH won't budge", fig: { type: "line", points: [["Jan", 380], ["Apr", 450], ["Jul", 520, "diet + binder"], ["Oct", 610]], max: 700, ylabel: "PTH (pg/mL)", tone: "bad", note: "Phosphate control alone isn't enough." },
          html: "<p>Next step: <strong>replace the vitamin D</strong> his kidneys can't activate.</p>" },
        { title: "The vitamin D options", fig: { type: "grid", cols: ["Brand", "Generic", "Key point"], rows: [["Rayaldee", "calcifediol", "D3 prohormone; stage 3-4, NOT ESRD"], ["Rocaltrol", "calcitriol", "the active metabolite"], ["Hectorol", "doxercalciferol", "liver activates it"], ["Zemplar", "paricalcitol", "selective: parathyroid > gut/bone"]], hiCol: 0 },
          html: "<p>Calcitriol is the hormone the kidney would make. Paricalcitol <strong>targets the parathyroid</strong>, so it raises gut calcium and phosphate absorption less." + mn("<strong>Zemplar</strong> zeroes in on the parathyroid. <strong>Rayaldee</strong> = <em>ray</em> of sunshine before dialysis (stage 3-4 only).") + "</p>" },
        { title: "The last medical tool", fig: { type: "flow", steps: ["Cinacalcet (Sensipar)", "Parathyroid Ca²⁺ receptors more sensitive", "Gland 'sees' more calcium", "PTH falls"], hi: 0 },
          html: "<p><strong>Cinacalcet (Sensipar)</strong> is a <strong>calcimimetic</strong>: it tricks the gland into sensing more calcium. It's reserved for <strong>HD patients with persistent SHPT</strong> despite other treatment.</p>" }
      ],
      remember: ["Rayaldee (calcifediol): stage 3-4, not ESRD.", "Rocaltrol = calcitriol (active); Hectorol = doxercalciferol (liver); Zemplar = paricalcitol (selective).", "Sensipar = cinacalcet: calcimimetic, persistent SHPT on HD."],
      check: [
        Q("What is Sensipar's generic name and mechanism?", "Cinacalcet: sensitizes parathyroid Ca²⁺ receptors", ["Calcitriol: active vitamin D", "Sevelamer: binds phosphate", "Paricalcitol: selective vitamin D analog"], "A calcimimetic makes the gland respond as if calcium were high."),
        Q("A dialysis patient has secondary HPT. Which vitamin D product should NOT be used?", "Rayaldee (calcifediol)", ["Rocaltrol (calcitriol)", "Zemplar (paricalcitol)", "Hectorol (doxercalciferol)"], "Rayaldee is for CKD stage 3-4, not ESRD."),
        Q("What is Rocaltrol's generic name?", "Calcitriol", ["Calcifediol", "Paricalcitol", "Cinacalcet"], "Rocaltrol is calcitriol, the active vitamin D metabolite.")
      ],
      bank: [Q("Which vitamin D analog selectively targets the parathyroid with less effect on gut and bone?", "Paricalcitol (Zemplar)", ["Calcitriol (Rocaltrol)", "Calcifediol (Rayaldee)", "Calcium acetate (PhosLo)"], "Zemplar is the selective analog.")] },

    { id: "k-binders", title: "The two potassium binders", goal: "Sodium polystyrene sulfonate (Kayexalate): oral or rectal, works within hours mainly in the large intestine, non-selective (also binds Mg²⁺ and Ca²⁺), expect a bowel movement within 1-2 hours, inexpensive. Sodium zirconium cyclosilicate (Lokelma): oral, selective for K⁺, starts within 1 hour in the small and large intestine, much more expensive. Correcting acidemia also helps potassium balance.",
      pages: [
        { title: "Side by side", fig: { type: "vs", a: ["Kayexalate", "ok", ["Sodium polystyrene sulfonate", "Oral or rectal", "Large intestine, within hours", "Non-selective: also Mg²⁺, Ca²⁺", "Inexpensive"]], b: ["Lokelma", "good", ["Sodium zirconium cyclosilicate", "Oral", "Small + large intestine, within 1 h", "Selective for K⁺", "Much more expensive"]], mid: "vs" },
          html: "<p>Both are <strong>GI potassium binders</strong>: they trap K⁺ in the gut so it leaves in stool.</p>" },
        { title: "Tell the patient", fig: { type: "tiles", items: [["🚽", "Kayexalate", "expect a BM within 1-2 hours"], ["🧪", "Watch Mg²⁺ and Ca²⁺", "Kayexalate binds them too"], ["⚖️", "Fix acidemia", "helps K⁺ move back into cells"]] },
          html: "<p>Because Kayexalate isn't selective, it can lower <strong>magnesium and calcium</strong> as well." + std("Acidosis shifts K⁺ out of cells; correcting it shifts K⁺ back in.") + "</p>" }
      ],
      remember: ["Kayexalate = sodium polystyrene sulfonate: oral/rectal, colon, hours, non-selective, cheap.", "Lokelma = sodium zirconium cyclosilicate: oral, within 1 h, selective, costly.", "Correcting acidemia helps K⁺."],
      check: [
        Q("Which potassium binder also binds magnesium and calcium?", "Sodium polystyrene sulfonate (Kayexalate)", ["Sodium zirconium cyclosilicate (Lokelma)", "Sevelamer (Renvela)", "Lanthanum (Fosrenol)"], "Kayexalate is non-selective."),
        Q("What is Lokelma's generic name?", "Sodium zirconium cyclosilicate", ["Sodium polystyrene sulfonate", "Sucroferric oxyhydroxide", "Calcium acetate"], "Lokelma is the selective K⁺ binder."),
        Q("A patient can't swallow pills. Which binder can be given rectally?", "Kayexalate", ["Lokelma", "Sensipar", "PhosLo"], "Kayexalate comes as an oral or rectal preparation.")
      ],
      bank: [Q("Where does Kayexalate mainly work?", "The large intestine", ["The stomach", "The kidney tubule", "The bloodstream"], "It binds K⁺ primarily in the colon.")] }
  ] };

  /* =============================== TIER 3 · THE WEEDS =============================== */
  T.units["t3|ckd-part-4"] = { chunks: [
    { id: "parathyroid-surgery", title: "When medicines fail: surgery", goal: "Patients who fail aggressive medical management may have a partial parathyroidectomy (3½ of 4 glands removed), or a total parathyroidectomy with autotransplantation of a little tissue into the forearm, where it is easy to reach later.",
      pages: [
        { title: "Two operations", fig: { type: "vs", a: ["Partial", "ok", ["Remove 3½ of 4 glands", "Half a gland keeps working"]], b: ["Total + autotransplant", "blue", ["Remove all four", "Put a bit of tissue in the forearm", "Easy to reach if it overgrows"]], mid: "or" },
          html: "<p>Surgery is for SHPT that <strong>persists despite</strong> diet, binders, vitamin D and cinacalcet.</p>" },
        { title: "Where the tissue goes", fig: { type: "body", pins: [["neck", "glands removed", "bad"], ["hands", "forearm graft", "good"]] },
          html: "<p>If the forearm tissue later makes too much PTH, a piece can be removed under local anesthesia instead of re-opening the neck." + std("The reason for the forearm site beyond 'easily accessible'.") + "</p>" }
      ],
      remember: ["Surgery after failed medical management.", "Partial: remove 3½ glands.", "Total + autotransplant to the forearm (easy to reach)."],
      check: [
        Q("How many parathyroid glands are removed in a partial parathyroidectomy for SHPT?", "Three and a half", ["One", "Two", "All four, no graft"], "Half a gland is left to make some PTH."),
        Q("Where is parathyroid tissue placed after a total parathyroidectomy with autotransplant?", "The forearm", ["The thigh", "The abdomen", "The neck again"], "The forearm is easily accessible."),
        Q("Who is a candidate for parathyroid surgery in CKD?", "A patient who fails aggressive medical management", ["Any stage 2 patient", "Everyone starting dialysis", "Patients with low PTH"], "Surgery is the last step.")
      ],
      bank: [Q("Why leave half a gland in a partial parathyroidectomy?", "To keep some PTH production", ["To cause more hyperparathyroidism", "Because it can't be removed", "To make vitamin D"], "Removing all tissue would cause hypoparathyroidism.")] },

    { id: "tertiary", title: "Tertiary hyperparathyroidism", goal: "Occurs after renal transplant in long-standing CKD: glands stimulated for years fail to recognize normal calcium and keep making PTH autonomously → hypercalcemia and hypophosphatemia, with risk of diffuse tissue calcification. Only treatment: total or subtotal parathyroidectomy.",
      pages: [
        { title: "Meet Mr. Lindqvist", fig: { type: "patient", icon: "👨🏼‍🦳", name: "Mr. Lindqvist, 56", line: "Ten years on dialysis, kidney transplant a year ago. Calcium supplements stopped, yet calcium is high.", chips: [["Ca²⁺", "high", "bad"], ["PO₄", "low", "blue"], ["PTH", "high", "bad"]] },
          html: "<p>His new kidney works, but his parathyroids <strong>don't know it</strong>.</p>" },
        { title: "Secondary vs tertiary", fig: { type: "grid", cols: ["", "Secondary", "Tertiary"], rows: [["When", "during CKD", "after transplant"], ["Calcium", "low", "HIGH"], ["Phosphate", "high", "LOW"], ["PTH", "high (driven)", "high (autonomous)"], ["Treatment", "diet, binders, vit D, cinacalcet", "surgery only"]], hiCol: 2 },
          html: "<p>Years of stimulation leave the glands making PTH <strong>on their own</strong>. The danger is <strong>diffuse calcification</strong> of body tissues.</p>" }
      ],
      remember: ["Tertiary HPT: after transplant in long-standing CKD.", "Autonomous PTH → high calcium, low phosphate.", "Only treatment: total or subtotal parathyroidectomy."],
      check: [
        Q("A year after kidney transplant, a patient has high calcium, low phosphate and high PTH. What is it?", "Tertiary hyperparathyroidism", ["Secondary hyperparathyroidism", "Hungry bones", "Vitamin D deficiency"], "Autonomous glands keep secreting after the kidney is fixed."),
        Q("What is the only treatment for tertiary hyperparathyroidism?", "Total or subtotal parathyroidectomy", ["Phosphate binders", "Calcitriol", "More dialysis"], "The glands no longer respond to medical signals."),
        Q("Why is tertiary HPT dangerous?", "Diffuse tissue calcification", ["Severe anemia", "Rapid kidney stones only", "Low blood pressure"], "High calcium deposits in tissues.")
      ],
      bank: [Q("How does calcium differ between secondary and tertiary HPT?", "Low in secondary, high in tertiary", ["High in both", "Low in both", "Normal in both"], "Tertiary PTH is autonomous, so calcium climbs.")] },

    { id: "hungry-bones", title: "Hungry bones", goal: "After parathyroidectomy for severe HPT, bone resorption drops fast as PTH falls, but bone formation continues for 7-10 days → bones soak up calcium → recurrent hypocalcemia despite supplements, until PTH recovers over several days. Symptoms: perioral and fingertip tingling, cramps, spasms, tetany, Chvostek and Trousseau signs, prolonged QT/arrhythmias, seizures.",
      pages: [
        { title: "Why the bones get hungry", fig: { type: "vs", a: ["Resorption (Ca²⁺ out)", "bad", ["Stops fast when PTH falls"]], b: ["Formation (Ca²⁺ in)", "good", ["Continues 7-10 days"]], mid: "→ Ca²⁺ ↓" },
          html: "<p>Calcium keeps flowing <strong>into</strong> bone but no longer flows <strong>out</strong>, so serum calcium falls again and again <strong>despite supplementation</strong>.</p>" },
        { title: "The symptoms", fig: { type: "body", pins: [["mouth", "perioral tingling", "ok"], ["hands", "Trousseau sign", "ok"], ["heart", "long QT, arrhythmia", "bad"], ["brain", "seizures", "bad"], ["legs", "cramps, tetany", "mid"]] },
          html: "<p>Tap the cheek: the face twitches (<strong>Chvostek</strong>). Inflate a BP cuff: the hand spasms (<strong>Trousseau</strong>)." + std("The symptom list answers the slide's class question.") + "</p>" }
      ],
      remember: ["Post-parathyroidectomy: resorption stops, formation continues 7-10 days.", "Recurrent hypocalcemia despite supplements.", "Tingling, cramps, tetany, Chvostek/Trousseau, long QT, seizures."],
      check: [
        Q("Why does hypocalcemia occur in hungry bones syndrome?", "Bone formation continues after resorption stops", ["The kidneys waste calcium", "Vitamin D is destroyed", "PTH rises sharply after surgery"], "Bones keep taking up calcium."),
        Q("A day after parathyroidectomy, a patient has perioral tingling and a positive Chvostek sign. What is happening?", "Hungry bones hypocalcemia", ["Hypercalcemic crisis", "Hyperkalemia", "Thyroid storm"], "Classic signs of low calcium."),
        Q("Which EKG change can hungry bones hypocalcemia cause?", "Prolonged QT", ["Peaked T waves", "Delta waves", "Short PR"], "Low calcium lengthens the QT.")
      ],
      bank: [Q("Who is at risk of hungry bones?", "A patient with severe HPT after parathyroidectomy", ["Any patient on a phosphate binder", "A patient with hypoparathyroidism", "Every dialysis patient"], "The sudden PTH drop sets it off.")] },

    { id: "nsf-detail", title: "NSF: the fine print", goal: "Case reports began 1997-2000; first called nephrogenic fibrosing dermopathy for the skin, but fibrosis can involve muscle, fascia, lungs and heart. Lesions: symmetric bilateral indurated papules, plaques or nodules ± erythema; start at ankles, lower legs, feet and hands, move to thighs and forearms, less often trunk or buttocks; head spared; often preceded by edema and misdiagnosed as cellulitis. Appear weeks to months after exposure; diagnosis by skin biopsy; chronic and unremitting.",
      pages: [
        { title: "Where it spreads", fig: { type: "body", pins: [["feet", "starts here", "bad"], ["legs", "lower legs → thighs", "bad"], ["hands", "hands → forearms", "bad"], ["brain", "head spared", "good"]] },
          html: "<p>It begins distally and moves <strong>proximally</strong>. The <strong>head is spared</strong>.</p>" },
        { title: "Joints lock up", fig: { type: "slide", deck: D, n: 29 },
          html: "<p>Fibrosis around large joints can lock them: these knees are <strong>permanently flexed</strong>, with brownish mottling of the skin. Early swelling is often mistaken for <strong>cellulitis</strong>.</p>" },
        { title: "Not just skin", fig: { type: "tiles", items: [["🧑", "Skin", "first named NFD"], ["💪", "Muscle + fascia", ""], ["🫁", "Lungs", ""], ["🫀", "Heart", ""]] },
          html: "<p>That's why the name changed from nephrogenic <em>fibrosing dermopathy</em> to nephrogenic <strong>systemic</strong> fibrosis. Diagnosis is by <strong>skin biopsy</strong>, weeks to months after exposure.</p>" }
      ],
      remember: ["Starts ankles/legs/feet/hands, moves proximally; head spared.", "Edema first; mistaken for cellulitis.", "Systemic: muscle, fascia, lungs, heart; skin biopsy; chronic."],
      check: [
        Q("How is NSF diagnosed?", "Skin biopsy", ["Serum gadolinium level", "Chest x-ray", "Urinalysis"], "Biopsy of the lesions confirms it."),
        Q("Which body area does NSF spare?", "The head", ["The hands", "The lower legs", "The feet"], "Lesions start distally and spare the head."),
        Q("Early NSF is often misdiagnosed as what?", "Cellulitis", ["Psoriasis", "Gout", "Shingles"], "Edema and erythema precede the fibrosis.")
      ],
      bank: [Q("Why was 'nephrogenic fibrosing dermopathy' renamed NSF?", "Fibrosis also affects deeper organs", ["It only affects the kidney", "It was found to be infectious", "It never involves skin"], "Muscle, fascia, lungs and heart can be involved.")] },

    { id: "skin-nails", title: "Skin and nails up close", goal: "ESRD skin: yellowish skin; pruritus, often severe, with wounds from excoriation; nails with brown discoloration of the distal nail bed, splinter hemorrhages, or pallor.",
      pages: [
        { title: "Look at the hands", fig: { type: "tiles", items: [["🟤", "Brown distal nail bed", "half-and-half look"], ["🩸", "Splinter hemorrhages", ""], ["⚪", "Pale nails", "anemia"]] },
          html: "<p>Mrs. Haines's nails show a <strong>brown band at the tip</strong>." + std("The brown distal band is often called half-and-half (Lindsay) nails.") + "</p>" },
        { title: "The itch", fig: { type: "flow", steps: ["Uremic pruritus", "Constant scratching", "Excoriations", "Open wounds"], hi: 0 },
          html: "<p>The skin is <strong>yellowish</strong>, and the itch can be <strong>severe enough to wound</strong>.</p>" }
      ],
      remember: ["Yellowish skin.", "Severe pruritus → excoriation wounds.", "Nails: brown distal bed, splinter hemorrhages, pale."],
      check: [
        Q("Which nail finding is typical of ESRD?", "Brown discoloration of the distal nail bed", ["Spoon-shaped nails only", "Yellow thickened nails from fungus", "Pitting from psoriasis"], "The deck lists brown distal nail beds."),
        Q("Why do ESRD patients develop skin wounds?", "Scratching from severe pruritus", ["Gadolinium every time", "Vitamin C excess", "Low potassium"], "Excoriation from itching."),
        Q("What skin color change is listed for ESRD?", "Yellowish skin", ["Bronze skin", "Blue skin", "Bright red skin"], "Retained pigments give a yellowish tint.")
      ],
      bank: [Q("Which nail finding in ESRD can look like endocarditis?", "Splinter hemorrhages", ["Clubbing", "Beau lines", "Onycholysis"], "Splinters are on the ESRD nail list.")] },

    { id: "prognosis", title: "Who is hit hardest", goal: "ESRD disproportionately affects minority and low-income patients: compared with whites, African Americans are several times more likely, Native Americans and Hispanics somewhat more likely. CVD is the main cause of death, then sepsis and stroke. Late-stage CKD has a very high hospitalization rate (HTN, CAD, PVD), close to dialysis patients. ASCVD risk and cardiac death risk are many times higher than in age-matched controls.",
      pages: [
        { title: "A disparity", fig: { type: "bars", items: [["White patients", 25, "baseline", "blue"], ["Native American, Hispanic", 40, "more likely", "ok"], ["African American", 90, "most likely", "bad"]], note: "Relative likelihood of ESRD." },
          html: "<p>ESRD falls hardest on <strong>minority and low-income</strong> patients, most of all <strong>African Americans</strong>.</p>" },
        { title: "In and out of the hospital", fig: { type: "flow", steps: ["Late-stage CKD", "HTN, CAD, PVD", "Frequent hospital stays", "Much higher ASCVD + cardiac death risk"], hi: 3 },
          html: "<p>Patients with late-stage CKD are hospitalized about as often as dialysis patients. Their heart risk is many times that of people the same age." + hy("Protecting the heart is protecting the CKD patient.") + "</p>" }
      ],
      remember: ["ESRD hits minority and low-income patients hardest; African Americans most.", "Death: CVD, then sepsis, then stroke.", "High hospitalization; much higher ASCVD risk."],
      check: [
        Q("Which group is most likely to develop ESRD compared with whites?", "African Americans", ["Asian Americans", "No group differs", "Non-Hispanic whites"], "African Americans carry the highest relative risk."),
        Q("Why do late-stage CKD patients have so many hospital stays?", "Comorbid HTN, CAD and PVD", ["Kidney stones", "Frequent fractures only", "Vaccine reactions"], "Comorbid vascular disease drives admissions."),
        Q("List the top causes of death in ESRD in order.", "CVD, then sepsis, then stroke", ["Stroke, then CVD, then sepsis", "Sepsis, then cancer, then CVD", "Hyperkalemia, then CVD, then sepsis"], "Heart disease leads, infection and stroke follow.")
      ],
      bank: [Q("Compared with age-matched controls, CKD patients' ASCVD risk is what?", "Many times higher", ["About the same", "Lower", "Slightly lower"], "CKD multiplies cardiovascular risk.")] },

    { id: "doug", title: "Case: Doug's knee and his creatinine", goal: "Doug, 47, has a knee replacement, gets ketorolac (Toradol) and then indomethacin for a gout flare; on POD 3 creatinine doubles (0.9 → 1.8). Cause: NSAID-induced AKI (afferent constriction from blocked prostaglandins: hemodynamic, pre-renal; NSAIDs can also cause AIN). Plan: stop all NSAIDs, treat gout with renally dosed colchicine or a short steroid course, hydrate, avoid nephrotoxins, renally dose drugs, recheck creatinine and electrolytes daily, delay discharge until creatinine improves.",
      pages: [
        { title: "Meet Doug", fig: { type: "patient", icon: "👨", name: "Doug, 47", line: "Knee replacement. Ketorolac (Toradol) for pain, then indomethacin for a gout flare. Ready to go home on POD 3.", chips: [["Cr POD 2", "0.9", "good"], ["Cr POD 3", "1.8", "bad"]] },
          html: "<p>His creatinine <strong>doubled overnight</strong>. Everything else is normal. What happened?</p>" },
        { title: "Two NSAIDs, one afferent arteriole", fig: { type: "glom", aff: "tight", eff: "normal", affNote: "no prostaglandins", effNote: "" },
          html: "<p>Prostaglandins keep the <strong>afferent arteriole open</strong>. Two NSAIDs (ketorolac + indomethacin) clamp it, so <strong>GFR falls</strong>: a hemodynamic, pre-renal AKI. NSAIDs can also cause <strong>AIN</strong>.</p>" + std("Case answers are standard teaching (left blank in class).") },
        { title: "The plan", fig: { type: "ladder", steps: [["Stop", "all NSAIDs", "bad"], ["Gout", "renally dosed colchicine or short steroids", "ok"], ["Support", "hydrate; avoid nephrotoxins; renally dose", "blue"], ["Watch", "daily Cr + lytes; delay discharge", "good"]] },
          html: "<p>Doug stays until his creatinine is <strong>improving</strong>.</p>" + std("Colchicine's brand is Colcrys; indomethacin's is Indocin.") }
      ],
      remember: ["Two NSAIDs → afferent constriction → pre-renal AKI (or AIN).", "Stop NSAIDs; gout with renally dosed colchicine or steroids.", "Hydrate, avoid nephrotoxins, daily labs, delay discharge."],
      check: [
        Q("What most likely caused Doug's creatinine to double after surgery?", "NSAID-induced AKI", ["Contrast nephropathy", "Rhabdomyolysis from PT", "Post-renal obstruction"], "Ketorolac plus indomethacin constrict the afferent arteriole."),
        Q("How do NSAIDs lower GFR?", "They block prostaglandins that dilate the afferent arteriole", ["They dilate the efferent arteriole", "They block the collecting duct", "They raise renal blood flow"], "Without prostaglandins the afferent narrows."),
        Q("How should Doug's gout be treated now?", "Renally dosed colchicine or a short steroid course", ["More indomethacin", "Switch to ibuprofen", "High-dose aspirin"], "Avoid all NSAIDs while the kidney recovers.")
      ],
      bank: [Q("Besides hemodynamic AKI, what other kidney injury can NSAIDs cause?", "Acute interstitial nephritis", ["Nephrolithiasis", "Renal cell carcinoma", "Polycystic kidneys"], "NSAIDs are a classic cause of AIN.")] },

    { id: "martin", title: "Case: Martin after surgery", goal: "Martin, 82, open cholecystectomy with intra-op SBP in the 70s and 500 cc blood loss. POD 1: dizzy sitting up (88/40 sitting, 103/60 lying). Ask the nurse: full orthostatic vitals, urine output (bladder scan or Foley), stat BMP and CBC, review ins and outs, IV bolus if no overload. If BUN and Cr are up (BUN:Cr > 20, FENa < 1%): pre-renal AKI → IV fluids (blood if Hgb dropped), stop nephrotoxins, hold antihypertensives, track urine output, recheck labs.",
      pages: [
        { title: "The phone call", fig: { type: "monitor", bp: "88/40", hr: 104, uo: "low", extra: [["Lying BP", "103/60", "mmHg"]] },
          html: "<p>Martin had <strong>hypotension and blood loss</strong> in surgery. Now he's dizzy when he sits up. Before you arrive, ask for <strong>orthostatic vitals, urine output, a stat BMP and CBC</strong>, a review of ins and outs, and an <strong>IV fluid bolus</strong> if he isn't overloaded.</p>" },
        { title: "His labs", fig: { type: "labs", title: "Martin, POD 1", rows: [["BUN", "38", "hi", ""], ["Creatinine", "1.6", "hi", "baseline 0.9"], ["BUN:Cr", "24", "hi", "> 20"], ["FENa", "0.4%", "lo", "< 1%"], ["Hemoglobin", "10.1", "lo", "post-op loss"]] },
          html: "<p><strong>BUN:Cr over 20 and FENa under 1%</strong>: the kidney is holding on to sodium because it's underperfused. This is <strong>pre-renal AKI</strong>.</p>" + std("Case answers are standard teaching (left blank in class).") },
        { title: "The fix", fig: { type: "flow", steps: ["IV fluid boluses", "Blood if Hgb dropped", "Stop nephrotoxins, hold BP meds", "Track UO, recheck labs"], hi: 0 },
          html: "<p>Restore the volume, and the kidney usually recovers.</p>" }
      ],
      remember: ["Intra-op hypotension + blood loss → orthostasis.", "BUN:Cr > 20, FENa < 1% = pre-renal AKI.", "Fluids (± blood), stop nephrotoxins, hold antihypertensives, track UO."],
      check: [
        Q("Martin's BUN:Cr is 24 and FENa is 0.4%. What type of AKI is it?", "Pre-renal", ["Intrinsic ATN", "Post-renal", "Glomerulonephritis"], "A high ratio and low FENa mean the kidney is conserving sodium."),
        Q("What should Martin receive first for his pre-renal AKI?", "IV fluid boluses", ["A loop diuretic", "An ACE inhibitor", "IV contrast CT"], "Restoring volume restores perfusion."),
        Q("Which of Martin's medications should be held?", "His antihypertensives", ["His IV fluids", "His oxygen", "His acetaminophen"], "Lowering BP further would worsen renal perfusion.")
      ],
      bank: [Q("Before arriving, what should you ask Martin's nurse to check?", "Orthostatic vitals, urine output, BMP and CBC", ["A renal biopsy", "A head CT", "Thyroid function tests"], "These show volume status and kidney function fast.")] },

    { id: "harlan", title: "Case: Harlan in the ED", goal: "Harlan, 77, diabetes and HTN, 3 weeks of SOB and productive cough, possible fever, 6 months of orthopnea. Febrile, tachycardic, BP 98/62, sat 90%, dry mucosa, JVD, bilateral rales, systolic murmur, distended abdomen, edema, telangiectasias (heavy alcohol use). ED work-up: CBC with diff, BMP, UA with urine Na and Cr, lactate, blood and sputum cultures, procalcitonin, CXR, BNP, troponin, ECG, LFTs, echo; renal ultrasound if creatinine is high.",
      pages: [
        { title: "Meet Harlan", fig: { type: "patient", icon: "👴", name: "Harlan, 77", line: "Diabetes 15 years, HTN 30 years. Three weeks of SOB and yellow sputum, six months of orthopnea. 3-4 drinks a day.", chips: [["T", "102.3", "bad"], ["BP", "98/62", "bad"], ["SpO₂", "90%", "bad"]] },
          html: "<p>He could have <strong>pneumonia, sepsis, heart failure</strong>, liver disease and kidney injury, all at once.</p>" },
        { title: "The exam", fig: { type: "body", pins: [["mouth", "dry mucosa", "ok"], ["neck", "JVD 5 cm", "blue"], ["lungs", "bilateral rales", "bad"], ["heart", "3/6 systolic murmur", "mid"], ["stomach", "distended", "ok"], ["legs", "1+ edema", "blue"], ["skin", "telangiectasias", "ok"]] },
          html: "<p>Rales, JVD and edema suggest fluid overload; telangiectasias and a distended belly point to the liver.</p>" },
        { title: "The ED work-up", fig: { type: "tiles", items: [["🩸", "CBC, BMP, LFTs", "lactate, procalcitonin"], ["🧫", "Blood + sputum cultures", ""], ["🧪", "UA + urine Na, Cr", "FENa"], ["🫁", "Chest x-ray", ""], ["🫀", "BNP, troponin, ECG, echo", ""], ["🔊", "Renal ultrasound", "if Cr is high"]] },
          html: "<p>Cover infection, the heart, the liver and the kidneys." + std("Case answers are standard teaching (left blank in class).") + "</p>" }
      ],
      remember: ["Fever, cough, hypotension, hypoxia: think pneumonia/sepsis.", "Orthopnea, JVD, rales, edema: think heart failure.", "Work-up: CBC, BMP, UA/FENa, lactate, cultures, CXR, BNP, troponin, ECG, LFTs, echo, renal US."],
      check: [
        Q("Which urine tests help decide whether Harlan's kidney injury is pre-renal?", "Urine sodium and creatinine (FENa)", ["Urine culture only", "24-hour urine calcium", "Urine drug screen"], "FENa separates pre-renal from intrinsic AKI."),
        Q("When should Harlan get a renal ultrasound?", "If his creatinine is high", ["Never in the ED", "Only after dialysis", "Before any blood work"], "Ultrasound rules out obstruction and shows kidney size."),
        Q("Which test best checks Harlan for heart failure?", "BNP (plus echo)", ["Lipase", "Uric acid", "TSH alone"], "BNP and echo assess cardiac strain and function.")
      ],
      bank: [Q("Harlan's telangiectasias and distended abdomen suggest what?", "Liver disease from heavy alcohol use", ["Kidney stones", "Hypothyroidism", "Pericarditis"], "Spider telangiectasias and ascites point to cirrhosis.")] }
  ] };
}());
