/* AKI & CKD Part IV (Gulczinski): complications of uremia, anemia and ESAs, NSF, secondary HPT and its drugs,
   hyperkalemia, prognosis, review questions and cases, slide by slide.
   Slide text: data/slide-text-ckd-part-4.js (generated). Pictures: images/ckd4-slides/. Slides left blank for class
   (5, 12, 21, 45, 46, 57, 58, 60, 61, 65) have standard-teaching answers marked as such. Question ids
   "ckd-part-4|s<slide>|<i>", "ckd-part-4|<lo>|r|<i>": only append. */
(function () {
  "use strict";
  var S = SlideStudy.S, Q = SlideStudy.Q;
  var NOTE = "<p class=\"ss-note\">The slide leaves this blank for class; the bold answer is standard teaching.</p>";

  SlideStudy.lecture({
    id: "ckd-part-4",
    title: "CKD Part IV: complications of uremia and CKD drugs",
    short: "CKD Part IV",
    by: "Gulczinski",
    img: "images/ckd4-slides/slide-{nnn}.webp",
    los: [
      /* ---------------------------------------------------------------- CV */
      {
        id: "lo13", label: "LO 13", title: "Uremia and the heart",
        objective: "Summarize the effects of uremia on the cardiovascular system in terms of hypertension, CAD, cardiac valvular disease, CHF, and pericardial disease. Recognize the treatment strategies that have previously been explored in the cardiovascular module as they pertain to these disorders.",
        slides: [
          S(1, "Title: AKI and CKD, Part IV", {
            why: "<p>Part IV is what uremia does to every organ (heart, gut, brain, blood, hormones, skin, bones), the drugs for anemia, phosphate, vitamin D and PTH, hyperkalemia, prognosis, then review questions and three AKI cases.</p>"
          }),
          S(2, "Complications of CKD", {
            why: "<p>Complications start in <b>late stage 3</b> and worsen in stages 4 and 5. Four drivers: the <b>pro-inflammatory state</b> of uremia, <b>electrolyte</b> problems, <b>vascular stress</b> from high BP, and <b>waste build-up</b> in tissues.</p>",
            q: [
              Q("At what stage do the complications of CKD usually begin to show?", "Late stage 3", ["Stage 1", "Stage 2", "Only at stage 5"], "The kidneys have a large reserve, so their regulatory jobs hold up until most nephrons are gone. Once GFR falls into late stage 3, toxins, acid, phosphate and fluid start to accumulate, and complications appear and then worsen in stages 4 and 5."),
              Q("Which is one of the four drivers of CKD complications on the slide?", "A pro-inflammatory state from uremia", ["Excess erythropoietin", "Low blood pressure", "Too much vitamin D"], "Uremic toxins keep the body in a chronic inflammatory state, which damages vessels and organs. The slide lists that alongside electrolyte problems, vascular stress and waste build-up; CKD actually causes low EPO and low vitamin D, not excess.")
            ]
          }),
          S(3, "CV effects of uremic syndrome", {
            why: "<p>Uremic patients have <b>3.5×</b> the CVD death rate, and <b>CAD causes or contributes to over 50%</b> of CKD deaths. Why: severe CAD from inflammation, high triglycerides and vascular stress; many comorbidities; and our <b>reluctance to fully work up and treat</b> these patients.</p>",
            q: [
              Q("How much higher is cardiovascular mortality in uremic patients than in controls?", "3.5 times", ["Equal", "1.2 times", "50 times"], "Uremic patients have about 3.5 times the cardiovascular mortality of controls. Inflammation, high triglycerides, vascular calcification, anemia and fluid overload all speed heart disease in CKD."),
              Q("CAD causes or contributes to what share of deaths in CKD?", "More than 50%", ["About 5%", "About 20%", "Almost none"], "CAD causes or contributes to more than half of deaths in CKD. Most CKD patients die of heart disease before they ever reach dialysis, which is why cardiovascular risk control is central to CKD care."),
              Q("Which reason for heavy CAD in CKD is about clinicians, not biology?", "Reluctance to investigate and fully treat these patients", ["Hypertriglyceridemia", "Vascular stress", "Pro-inflammatory state"], "Hypertriglyceridemia, vascular stress and inflammation are biological drivers. The slide also blames clinicians: because CKD patients are complex and contrast and procedures are risky, they are less often worked up and fully treated for CAD.")
            ]
          }),
          S(4, "CVD and uremia: heart disease", {
            why: "<p>Coronaries <b>re-stenose fast</b>. <b>Secondary hyperparathyroidism</b> causes <b>metastatic calcification of valves and pericardium</b>. <b>Anemia</b> raises cardiac workload, and <b>hemodialysis</b> adds its own CV stress.</p>",
            q: [
              Q("What causes calcification of the heart valves in CKD?", "Secondary hyperparathyroidism", ["Hypokalemia", "Excess EPO", "Low triglycerides"], "Secondary hyperparathyroidism and high phosphate raise the calcium-phosphate product, so calcium deposits in soft tissues. In the heart this calcifies valves and the pericardium (metastatic calcification)."),
              Q("How does chronic anemia hurt the CKD heart?", "It increases cardiac workload", ["It lowers heart rate", "It prevents CAD", "It calcifies the valves"], "With less hemoglobin, each beat carries less oxygen, so the heart must pump faster and harder to supply the tissues. That chronic extra workload leads to left ventricular hypertrophy and heart failure.")
            ]
          }),
          S(5, "Uremic pericarditis", {
            html: "<ul><li>Pericardial effusion and pericarditis: the buildup of metabolic toxins causes an inflammation of the pericardium and an accumulation of pericardial fluid.</li><li>Signs and symptoms:</li><li>Evidence of fluid overload</li><li>Chest pain, what type? <b>Pleuritic and positional: sharp, worse lying flat and with a deep breath, better sitting up and leaning forward</b></li><li>Fever</li><li>Friction rub</li></ul>" + NOTE,
            why: "<p>Uremic toxins inflame the pericardium. Look for <b>fluid overload, pleuritic positional chest pain, fever and a friction rub</b>. Uremic pericarditis is an indication for urgent dialysis (standard teaching).</p>",
            q: [
              Q("What kind of chest pain does uremic pericarditis cause?", "Sharp, pleuritic, better leaning forward", ["Pressure on exertion relieved by rest", "Tearing pain to the back", "Burning after meals"], "An inflamed pericardium rubs against the heart, causing sharp pain that worsens with breathing and lying flat. Leaning forward pulls the heart away from the inflamed lining, which eases it (standard teaching), unlike exertional angina or tearing dissection pain."),
              Q("Which exam finding suggests uremic pericarditis?", "Friction rub", ["Opening snap", "S4 gallop only", "Carotid bruit"], "Inflamed pericardial layers scrape against each other with each heartbeat, producing a scratchy friction rub. An opening snap is mitral stenosis and a carotid bruit is arterial narrowing."),
              Q("What causes uremic pericarditis?", "Buildup of metabolic toxins", ["Viral infection only", "Myocardial infarction", "Too much dialysis"], "When the kidneys fail, metabolic toxins build up in the blood and directly inflame the pericardium, causing pericarditis and effusion. It signals the need for dialysis, not infection or MI.")
            ]
          }),
          S(6, "Why HF happens so easily in CKD", {
            why: "<p>HF comes from <b>uremic enzyme dysfunction</b>, <b>accelerated CAD</b>, <b>LVH or dilation</b>, <b>fluid overload</b> with limited excretion (high diuretic doses in IIIb-IV; ESRD needs dialysis), <b>chronic anemia</b>, and the <b>AV shunt</b> of a fistula or graft.</p>",
            q: [
              Q("Which dialysis-related factor adds to heart failure in CKD?", "The AV shunt of a fistula or graft", ["The PD catheter", "Iron supplements", "Phosphate binders"], "A fistula or graft shunts blood straight from artery to vein, bypassing the capillaries. The heart must raise its output to fill that low-resistance circuit and still perfuse the body, which strains an already stressed heart."),
              Q("How is fluid overload improved in an ESRD patient?", "Dialysis", ["Higher oral fluid intake", "Stopping all diuretics", "Salt tablets"], "With ESRD, the kidneys can no longer excrete salt and water, and diuretics need working nephrons to act on. Dialysis is the only reliable way to pull off the extra fluid.")
            ]
          }),
          S(7, "Managing HF in uremia", {
            why: "<p>Use <b>ACEi/ARB and diuretics</b>, best managed by an experienced clinician. Check <b>K and creatinine</b> after any new drug or dose change, expect to need <b>higher diuretic doses</b>, and watch for <b>toxicity of renally cleared drugs</b>.</p>",
            q: [
              Q("What should be monitored after starting an ACE inhibitor in a CKD patient with HF?", "Potassium and creatinine", ["Liver enzymes only", "TSH", "Lipase"], "ACE inhibitors and ARBs dilate the efferent arteriole, lowering glomerular pressure, and they reduce aldosterone. In CKD that can raise creatinine and potassium, so both are checked after starting or changing the dose."),
              Q("How do diuretic doses in CKD compare with doses in normal kidney function?", "Higher doses are needed", ["Lower doses are needed", "Doses are the same", "Diuretics never work"], "Loop diuretics must be filtered and secreted into the tubule to work. With fewer nephrons and uremic acids competing for secretion, less drug reaches its target, so higher doses are needed for the same effect.")
            ]
          })
        ],
        review: [
          Q("A dialysis patient has fever, sharp chest pain that eases when he leans forward and a scratchy sound at the left sternal border. What is it?", "Uremic pericarditis", ["Acute MI", "Aortic dissection", "Pulmonary embolism"], "Fever, sharp chest pain eased by leaning forward and a friction rub are classic pericarditis, and in a dialysis patient retained toxins are the cause. MI pain is pressure-like and dissection pain tears to the back."),
          Q("What is the leading cause of death in people with CKD?", "Cardiovascular disease", ["Infection", "Cancer", "Hyperkalemia"], "Cardiovascular disease kills most people with CKD, causing or contributing to over half of deaths. Uremia speeds atherosclerosis, calcification, anemia-driven LVH and fluid overload."),
          Q("A stage 4 CKD patient with HF starts an ARB. Which follow-up is most important?", "Recheck K and creatinine", ["Check a lipid panel in a year", "Order an echo weekly", "Stop the diuretic"], "An ARB dilates the efferent arteriole and lowers aldosterone, so in stage 4 CKD it can raise creatinine and potassium. Rechecking both within days catches dangerous hyperkalemia or a big drop in GFR."),
          Q("Why do coronaries in CKD patients keep re-narrowing after stenting?", "Uremia speeds and repeats coronary stenosis", ["CKD protects against CAD", "Low triglycerides", "Excess EPO"], "Uremia keeps vessels inflamed, calcified and under high stress, which speeds plaque growth and scarring. So coronary arteries in CKD narrow faster and re-narrow after stents more often.")
        ]
      },
      /* ---------------------------------------------------------------- GI */
      {
        id: "lo15", label: "LO 15", title: "Uremia and the gut",
        objective: "Review the most common GI and dermatologic symptoms of uremia.",
        slides: [
          S(8, "GI effects of uremic syndrome", {
            why: "<p>GI is hit <b>early and often</b>: <b>metallic taste, nausea, anorexia</b>, weight loss, <b>gastritis and PUD</b>, and <b>GI bleeding</b> from ulcers plus <b>platelet dysfunction</b>.</p>",
            q: [
              Q("Which taste change is typical of uremia?", "Metallic taste", ["Loss of sweet taste only", "Sweet taste", "No change"], "Uremic toxins like urea break down in saliva into ammonia and other compounds, giving a metallic, ammonia-like taste. It often comes with nausea and anorexia."),
              Q("Why do uremic patients bleed from the GI tract?", "Gastritis and PUD plus platelet dysfunction", ["Thrombocytosis", "Too much vitamin K", "Esophageal varices from CKD"], "Uremia causes gastritis and peptic ulcers, giving a bleeding source. At the same time, uremic platelets do not stick and clump well, so the bleeding is harder to stop."),
              Q("Why do uremic patients lose weight?", "Poor intake and catabolism", ["Hyperthyroidism", "Diarrhea from dialysis", "Excess insulin"], "Nausea, metallic taste and anorexia cut how much patients eat. Uremia is also catabolic, breaking down muscle, so they lose weight from both sides.")
            ]
          })
        ],
        review: [
          Q("A stage 5 CKD patient has nausea, a metallic taste and has lost 5 kg. What explains this?", "GI effects of uremia", ["Gastric cancer until proven otherwise", "Celiac disease", "Hyperthyroidism"], "Nausea, a metallic taste, anorexia and weight loss in stage 5 CKD are classic GI effects of uremia from accumulated toxins. These improve with dialysis, so they are not first blamed on cancer or celiac disease."),
          Q("A uremic patient has melena. Which two problems on the slide set this up?", "Gastritis/PUD and platelet dysfunction", ["Varices and thrombocytosis", "Diverticula and polyps", "Hemorrhoids and constipation"], "Uremia causes gastritis and peptic ulcers that can bleed, and urea impairs platelet adhesion so bleeding does not stop. Together they produce GI bleeding such as melena.")
        ]
      },
      /* ---------------------------------------------------------------- CNS */
      {
        id: "lo14", label: "LO 14", title: "Uremia and the nervous system",
        objective: "Describe the effects of uremia on the central and peripheral nervous system.",
        slides: [
          S(9, "CNS effects: early", {
            why: "<p>Early: <b>cognitive decline, memory problems, insomnia</b>, and <b>decreased DTRs and vibration sense</b>, so patients are off balance and <b>fall</b>.</p>",
            q: [
              Q("Which exam change is an early CNS effect of uremia?", "Decreased reflexes and vibratory sense", ["Hyperreflexia with clonus", "Papilledema", "Positive Babinski"], "Early uremia damages peripheral nerves, reducing deep tendon reflexes and vibration sense. Hyperreflexia, clonus and seizures belong to later uremic stages."),
              Q("Why are early uremic patients more likely to fall?", "Disequilibrium from reduced reflexes and vibration sense", ["Seizures", "Hypercalcemia", "Excess EPO"], "Losing vibration and position sense means the patient cannot feel where the feet are, so balance suffers (disequilibrium). That is why early uremic patients fall more often.")
            ]
          }),
          S(10, "CNS effects: late, and neuropathy", {
            why: "<p>Late: <b>irritability, asterixis, lethargy</b>, <b>encephalopathy</b> and <b>seizures</b>. Peripheral neuropathy gives <b>stocking-glove paresthesias, restless legs and foot drop</b>; autonomic neuropathy can occur too.</p>",
            q: [
              Q("Which flapping tremor is a late sign of uremia?", "Asterixis", ["Intention tremor", "Pill-rolling tremor", "Essential tremor"], "Asterixis is a flapping tremor of outstretched hands from brief lapses in muscle tone. It is a late metabolic sign seen when uremic toxins disturb brain function."),
              Q("What pattern does uremic peripheral neuropathy follow?", "Stocking-glove", ["Single dermatome", "Face only", "Proximal muscles first"], "Uremic neuropathy is length-dependent: the longest nerves are damaged first. So symptoms start in the feet and hands, giving a stocking-glove pattern."),
              Q("Which sleep-related leg symptom comes from uremic neuropathy?", "Restless legs", ["Night sweats", "Sleep apnea", "Narcolepsy"], "Uremic toxins irritate peripheral nerves, causing an uncomfortable urge to move the legs at rest, especially at night. Restless legs is a classic neuropathy symptom in CKD.")
            ]
          })
        ],
        review: [
          Q("A stage 5 CKD patient becomes lethargic and confused and has a flapping tremor of the outstretched hands. What is happening?", "Uremic encephalopathy", ["Stroke", "Parkinson disease", "Hypoglycemia only"], "Lethargy, confusion and asterixis in stage 5 CKD point to uremic encephalopathy, where toxins disrupt brain function. It is an indication for dialysis."),
          Q("Which is an EARLY rather than late CNS effect of CKD?", "Insomnia and memory problems", ["Seizures", "Frank encephalopathy", "Asterixis"], "Early uremia causes subtle problems like insomnia, memory loss and cognitive slowing. Seizures, asterixis and frank encephalopathy appear only when toxins are much higher, late in the course."),
          Q("A CKD patient trips because he can't lift the front of his foot. What is this?", "Foot drop from uremic neuropathy", ["Gout", "Stroke until proven otherwise", "Plantar fasciitis"], "Uremic neuropathy can damage the peroneal nerve, weakening the muscles that lift the front of the foot. That causes foot drop, and the patient trips over the toes.")
        ]
      },
      /* ---------------------------------------------------------------- Heme */
      {
        id: "lo17", label: "LO 17-18", title: "Anemia, ESAs and bleeding",
        objective: "Discuss the effect of uremia on hematopoiesis and describe why uremic patients frequently develop coagulopathies. Review the treatment of anemia in patients with CKD including target hemoglobin levels and recall the role in therapy and black box warnings/ adverse effects of the ESAs. Recall the brand and generic names of the two ESAs in common use.",
        slides: [
          S(11, "Hematologic effects of uremia (diagram)", {
            pic: "<ul><li>Diagram: the liver makes <b>hepcidin</b> (raised by <b>inflammation</b>; <b>reduced renal clearance</b> keeps levels high). Hepcidin blocks iron absorption from the <b>duodenum</b> and iron release from <b>macrophages</b>. The kidney makes <b>EPO</b> (<b>decreased EPO production</b> in CKD), which drives the <b>bone marrow</b>; <b>uremic inhibitors</b> blunt the marrow. <b>Blood loss</b> drains iron and <b>shortened RBC survival</b> sends cells to macrophages. Fixes: <b>ESA administration</b> and <b>iron administration</b>.</li></ul>",
            why: "<p>Every arrow on this diagram is a reason for anemia in CKD: low EPO, high hepcidin trapping iron, blood loss, uremic marrow inhibitors and short RBC life. ESAs and iron are the two fixes.</p>",
            q: [
              Q("Why are hepcidin levels high in CKD?", "Reduced renal clearance and inflammation", ["Too much EPO", "Iron deficiency raises it", "Dialysis makes it"], "Inflammation from uremia signals the liver to make more hepcidin, and the failing kidneys cannot clear it. Both push hepcidin levels up."),
              Q("What does hepcidin do to iron?", "Blocks gut absorption and traps iron in macrophages", ["Increases gut absorption", "Stores iron in the kidney", "Turns iron into EPO"], "Hepcidin blocks iron absorption in the duodenum and traps iron inside macrophages. The marrow then cannot get iron even if body stores are full.")
            ]
          }),
          S(12, "Three anemias of uremia", {
            html: "<ul><li>Anemia: three types are common in uremia</li><li>1. <b>Low EPO (hypoproliferative, normocytic) anemia</b></li><li>2. <b>Iron deficiency anemia</b></li><li>3. <b>Anemia of chronic disease (inflammation, hepcidin)</b></li><li>Treatment includes possible Fe supplement, recombinant erythropoietin or darbepoetin to a goal of what? <b>Hgb about 10-11 g/dL (start under 10, keep under 11)</b></li></ul>" + NOTE,
            why: "<p>Three anemias: <b>EPO deficiency, iron deficiency, and anemia of chronic inflammation</b>. Treat with iron and an ESA to a goal of <b>Hgb 10-11</b> (slide 16 gives the numbers).</p>",
            q: [
              Q("Which three anemias are common in uremia?", "EPO deficiency, iron deficiency and anemia of chronic disease", ["B12, folate and sickle cell", "Hemolytic, aplastic and sideroblastic", "Thalassemia, lead and B12"], "CKD causes anemia three ways: the kidney makes less EPO, iron is lost from bleeding and dialysis, and inflammation raises hepcidin, locking iron away (anemia of chronic disease). B12, folate or hemolytic causes are not the uremic pattern."),
              Q("What hemoglobin goal is used when treating CKD anemia with an ESA?", "About 10-11 g/dL", ["14-16 g/dL", "Over 13 g/dL", "7-8 g/dL"], "ESAs start when Hgb falls below 10 and the dose is cut to keep it under 11. Aiming higher raises thrombosis, stroke and death risk, so the target is about 10-11 g/dL.")
            ]
          }),
          S(13, "Multiple mechanisms of anemia in CKD", {
            why: "<p>Mechanisms: <b>low EPO</b>; <b>high hepcidin</b> (iron sequestered in macrophages, iron-restricted erythropoiesis, EPO resistance); <b>true iron deficiency</b> from blood loss and poor oral absorption; <b>cytokine suppression</b>; and <b>shortened RBC lifespan</b>.</p>",
            q: [
              Q("Why is oral iron absorbed poorly in CKD?", "Hepcidin blocks absorption", ["Phosphate binders always block it", "No stomach acid", "Low vitamin D"], "High hepcidin blocks iron uptake in the duodenum, so oral iron passes through without being absorbed. That is why IV iron is often needed in CKD."),
              Q("What does high hepcidin do to the response to EPO?", "Causes EPO resistance", ["Makes EPO work better", "Has no effect", "Replaces EPO"], "High hepcidin traps iron in macrophages, so the marrow lacks iron to build red cells. Even with plenty of EPO, red cell production stalls, which is EPO resistance."),
              Q("What happens to red cell lifespan in CKD?", "It is shortened", ["It is lengthened", "It is unchanged", "Cells never leave the marrow"], "Uremic toxins damage red cells, so they survive a shorter time. Along with low EPO and low iron, that shortened lifespan worsens CKD anemia.")
            ]
          }),
          S(14, "Treatment of anemia in CKD", {
            why: "<p><b>ESAs</b> replace the missing EPO and cause pulsatile erythropoiesis with a <b>high iron demand</b>. <b>Iron</b> overcomes hepcidin resistance and <b>reduces ESA resistance</b>, so check iron whenever an ESA is given.</p>",
            q: [
              Q("Why must iron be monitored whenever an ESA is given?", "ESAs create a high demand for iron", ["ESAs cause iron overload", "Iron blocks ESAs", "ESAs are made of iron"], "ESAs push the marrow to make many red cells quickly, and each one needs iron. Iron stores can run out fast, which blunts the ESA response, so iron is monitored."),
              Q("How does iron supplementation help a patient on an ESA?", "It lowers resistance to the ESA", ["It replaces the ESA", "It lowers hepcidin production in the liver to zero", "It raises blood pressure"], "Giving iron, often IV, overcomes the hepcidin block and supplies the marrow. With enough iron, the ESA can drive red cell production, lowering ESA resistance.")
            ]
          }),
          S(15, "ESAs: the drugs", {
            why: "<p><b>Epoetin alfa (Epogen, Procrit)</b> and <b>darbepoetin alfa (Aranesp)</b>. Used most often for CKD/ESRD anemia, usually <b>3× weekly, 50-100 units/kg IV (preferred) or SQ</b>, often at the end of hemodialysis.</p>",
            q: [
              Q("What is the generic name of Aranesp?", "Darbepoetin alfa", ["Epoetin alfa", "Ferrous sulfate", "Cinacalcet"], "Aranesp is darbepoetin alfa, a long-acting ESA that can be dosed less often than epoetin. Epoetin alfa is sold as Epogen and Procrit."),
              Q("Which two brand names belong to epoetin alfa?", "Epogen and Procrit", ["Aranesp and Sensipar", "Renvela and Renagel", "Zemplar and Hectorol"], "Epoetin alfa, a recombinant EPO, is sold under the brands Epogen and Procrit. Aranesp is darbepoetin alfa, a longer-acting relative."),
              Q("When is an ESA conveniently given to a hemodialysis patient?", "At the end of the dialysis session", ["Before breakfast at home", "Only during a hospital admission", "Once a year"], "A hemodialysis patient already has IV access through the dialysis circuit. Giving the ESA at the end of the session avoids an extra needle and fits the 3-times-a-week schedule.")
            ]
          }),
          S(16, "ESAs: when to start and stop", {
            why: "<p>Start an ESA after ruling out other anemias once <b>Hgb is below 10</b>. <b>Reduce the dose to keep Hgb under 11</b> (thrombosis risk). Check <b>Hgb weekly</b> and <b>iron studies</b> before and during treatment.</p>",
            q: [
              Q("Below what hemoglobin is an ESA started in CKD?", "10 g/dL", ["13 g/dL", "12 g/dL", "6 g/dL"], "An ESA starts once Hgb falls below 10 g/dL and other causes like iron, B12 or bleeding have been excluded. Above that level, the risks of treatment outweigh the benefits."),
              Q("Why is the ESA dose cut to keep Hgb under 11?", "Higher Hgb raises thrombosis risk", ["Higher Hgb causes iron deficiency", "Above 11 the ESA stops working", "It saves money only"], "Higher hemoglobin thickens the blood and raises the risk of clots, stroke and heart events. So the ESA dose is reduced to keep Hgb under 11."),
              Q("How often is hemoglobin checked on an ESA?", "Weekly", ["Yearly", "Every 6 months", "Never"], "ESAs can raise Hgb quickly, and a fast rise or overshoot raises thrombosis risk. Weekly checks let the dose be adjusted before Hgb gets too high.")
            ]
          }),
          S(17, "ESA boxed warning", {
            why: "<p><b>BBW:</b> targeting <b>Hgb ≥ 11</b> raised <b>death, serious CV events and stroke</b>. Use the lowest dose that avoids transfusion and raise Hgb <b>slowly</b>. A second BBW: <b>cancer progression or recurrence and shorter survival</b> in patients with cancer.</p>",
            q: [
              Q("What does the ESA boxed warning say about targeting Hgb of 11 or more in CKD?", "More death, serious CV events and stroke", ["Better survival", "Fewer transfusions with no risk", "Less stroke"], "Trials that pushed Hgb to 11 or higher with ESAs showed more deaths, cardiovascular events and strokes. So the boxed warning says use the lowest dose that avoids transfusion."),
              Q("What is the second ESA boxed warning, for patients with cancer?", "Tumor progression or recurrence and shorter survival", ["Hair loss", "Hepatotoxicity", "Hypoglycemia"], "Some tumors respond to EPO, so ESAs in cancer patients have been linked to faster tumor growth, recurrence and shorter survival. That is the second boxed warning."),
              Q("What rate of Hgb rise is safest on an ESA?", "Slow", ["As fast as possible", "Doubling in a week", "Rate doesn't matter"], "A fast rise in Hgb thickens blood and raises BP quickly, increasing thrombosis risk. A slow, steady rise is safest.")
            ]
          }),
          S(18, "ESA adverse reactions", {
            why: "<p>ESAs <b>raise BP</b>: use with caution in hypertension and <b>contraindicated in hypertensive urgency</b> until BP is controlled. They also raise <b>seizure</b> risk.</p>",
            q: [
              Q("A CKD patient with BP 196/118 and no organ damage needs anemia treatment. When can the ESA start?", "After the BP is controlled", ["Right now at a double dose", "Never in CKD", "Only if Hgb is above 12"], "ESAs raise blood pressure, partly by increasing blood viscosity and vasoconstriction. In hypertensive urgency they are contraindicated until BP is controlled, so treat the BP first."),
              Q("Which neurologic risk does an ESA carry?", "Seizures", ["Stroke protection", "Peripheral neuropathy cure", "Migraine relief"], "ESAs raise the risk of seizures, especially when Hgb or BP rises quickly. Patients are monitored for new neurologic symptoms.")
            ]
          }),
          S(19, "Uremic bleeding", {
            why: "<p>Uremic bleeding is from <b>platelet dysfunction</b>, not low platelets: <b>high BUN</b> impairs <b>adhesion and aggregation</b>. Platelet counts fall only mildly to moderately.</p>",
            q: [
              Q("What is the main cause of bleeding in uremia?", "Platelet dysfunction from high BUN", ["Severe thrombocytopenia", "Vitamin K deficiency", "Hemophilia"], "Urea and other uremic toxins impair platelet adhesion and aggregation. So platelets are present but do not work well; the count is near normal, and vitamin K or factor deficiencies are not the cause."),
              Q("What happens to the platelet count in late-stage CKD?", "Mild to moderate decrease", ["Severe drop below 10,000", "Marked rise", "No change ever"], "Late CKD often lowers the platelet count a little, but rarely enough to cause bleeding. The real problem is poor platelet function.")
            ]
          })
        ],
        review: [
          Q("A hemodialysis patient has Hgb 9.2 g/dL and normal iron studies after other causes are excluded. What is the next step?", "Start an ESA such as epoetin alfa (Epogen)", ["Transfuse to Hgb 14", "Start oral B12", "Observe until Hgb is 6"], "With Hgb under 10 and other causes like iron deficiency excluded, an ESA such as epoetin alfa (Epogen) is the next step. Transfusing to 14 or waiting until 6 is unsafe."),
          Q("A patient on darbepoetin (Aranesp) now has Hgb 11.8 g/dL. What should you do?", "Reduce the ESA dose", ["Increase the dose", "Add a second ESA", "Keep the dose the same"], "An Hgb of 11.8 is above the target, which raises thrombosis, stroke and death risk. The ESA dose should be reduced, not increased."),
          Q("Why does a uremic patient bleed for a long time after a minor cut despite a near-normal platelet count?", "Urea impairs platelet function", ["Factor VIII deficiency", "Too much iron", "ESA side effect"], "Urea impairs platelet adhesion and aggregation, so a cut bleeds longer even with a near-normal count. It is a function problem, not factor VIII deficiency."),
          Q("A patient on epoetin alfa stops responding to it. What should be checked first?", "Iron studies", ["Thyroid antibodies", "Lipase", "Urine culture"], "ESAs drive red cell production that needs iron, and CKD patients run out easily. Iron deficiency is the most common reason an ESA stops working, so iron studies are checked first.")
        ]
      },
      /* ---------------------------------------------------------------- Endo / immune / metabolic */
      {
        id: "lo3m", label: "LO 2-3", title: "Hormones, immunity and metabolism",
        objective: "Describe the symptoms and physical exam findings that will be present initially and as CKD progresses.",
        slides: [
          S(20, "Endocrine effects of uremia", {
            why: "<p>Women: low estrogen and progesterone, <b>anovulatory cycles</b>, low libido, abnormal bleeding; <b>pregnancy is rare</b> and <b>fetal death is 50%</b> in ESRD. Men: <b>low testosterone</b>, impotence, low libido.</p>",
            q: [
              Q("What is the fetal death rate in women with ESRD who become pregnant?", "About 50%", ["About 1%", "About 10%", "Almost 100%"], "Uremia disrupts reproductive hormones and the uterine environment, so pregnancy is rare and risky. About 50% of pregnancies in women with ESRD end in fetal death."),
              Q("Which hormone change causes impotence in men with uremia?", "Low testosterone", ["High testosterone", "High estrogen only", "Low cortisol"], "Uremia lowers testosterone in men, which reduces libido and causes impotence. High testosterone or low cortisol are not the cause.")
            ]
          }),
          S(21, "Immune effects of uremia", {
            html: "<ul><li>Patients with CKD have both humoral and cellular immunologic dysfunction.</li><li>Persons with late-stage CKD are considered relatively immunosuppressed.</li><li>What does this mean? <b>More frequent and more severe infections (sepsis is the 2nd cause of death in ESRD), a weaker response to vaccines, so keep vaccines (influenza, pneumococcal, hepatitis B) up to date and treat infections early</b></li></ul>" + NOTE,
            why: "<p>Both <b>humoral and cellular</b> immunity fail, so late CKD is <b>relatively immunosuppressed</b>: more and worse infections and weaker vaccine responses (standard teaching).</p>",
            q: [
              Q("What does 'relatively immunosuppressed' mean for a late-stage CKD patient?", "More and worse infections and weaker vaccine responses", ["They can't get infections", "They should never be vaccinated", "Only fungal infections occur"], "Late CKD impairs both antibody (humoral) and cell-mediated immunity. Patients get more frequent and severe infections, with sepsis the second leading cause of death in ESRD, and respond less to vaccines."),
              Q("Which vaccine is especially important before starting hemodialysis?", "Hepatitis B", ["Yellow fever", "Rabies", "BCG"], "Hemodialysis shares blood circuits and equipment in a unit, so hepatitis B can spread between patients. Vaccinating before starting HD protects them, and since vaccine response is weak in CKD it is given early (standard teaching).")
            ]
          }),
          S(22, "Metabolic: insulin and diabetes", {
            why: "<p>Insulin needs can go <b>up</b> (tissue resistance) or <b>down</b> (less renal insulin clearance). Diabetes gets <b>brittle</b> because the kidney no longer makes glucose, so <b>hypoglycemia</b> is more common.</p>",
            q: [
              Q("Why might a diabetic with late CKD need less insulin?", "The kidney clears less insulin", ["Tissues become more sensitive", "Dialysis makes insulin", "The pancreas recovers"], "The kidney normally clears a good share of insulin. As GFR falls, insulin lasts longer in the blood, so the same dose has a bigger effect and the patient may need less."),
              Q("Why is diabetes more brittle and prone to hypoglycemia in late CKD?", "The kidney no longer makes glucose", ["The liver stops working", "Insulin is filtered faster", "Patients eat more sugar"], "The kidney normally makes glucose by gluconeogenesis, especially when fasting. Losing that, plus slower insulin clearance, makes blood sugar swing and drop more easily.")
            ]
          }),
          S(23, "Metabolic: lipids and thyroid", {
            why: "<p>Uremia brings <b>high triglycerides</b> and <b>accelerated arteriosclerosis</b>. Thyroid tests are hard to read, and <b>hypothyroidism</b> is more common in late CKD.</p>",
            q: [
              Q("Which lipid is typically high in uremia?", "Triglycerides", ["HDL", "Only LDL", "None"], "Uremia impairs breakdown of triglyceride-rich lipoproteins, so triglycerides rise. That contributes to the accelerated atherosclerosis of CKD."),
              Q("Which thyroid disorder is more common in late-stage CKD?", "Hypothyroidism", ["Graves disease", "Thyroid storm", "Toxic nodule"], "Uremia lowers conversion of T4 to T3 and alters thyroid hormone metabolism, and true hypothyroidism is more common in late CKD. Graves and toxic nodules are not linked.")
            ]
          }),
          S(24, "Metabolic acidosis", {
            why: "<p>The failing kidney can't excrete acid, so <b>metabolic acidosis</b> worsens. Treat with oral <b>sodium bicarbonate 650 mg two to three times daily with meals</b>; bicarbonate neutralizes acid.</p>",
            q: [
              Q("Which oral drug treats the metabolic acidosis of CKD?", "Sodium bicarbonate", ["Potassium chloride", "Calcium carbonate", "Acetazolamide"], "Failing kidneys cannot excrete acid or regenerate bicarbonate, so acid builds up. Oral sodium bicarbonate replaces the lost buffer and corrects the acidosis."),
              Q("What is the usual sodium bicarbonate dose for CKD acidosis?", "650 mg two to three times daily with meals", ["50 mEq IV push daily", "5 g once a week", "10 mg at bedtime"], "The slide gives sodium bicarbonate as a 650 mg tablet two to three times daily with meals. Oral dosing replaces bicarbonate gradually; IV push is for acute emergencies."),
              Q("Why does acidosis worsen as CKD progresses?", "The kidney excretes less acid", ["The lungs stop working", "Patients eat less protein", "Bicarbonate is overproduced"], "Each nephron excretes acid and regenerates bicarbonate. As nephrons are lost, the kidney can no longer excrete the daily acid load, so acidosis worsens.")
            ]
          })
        ],
        review: [
          Q("A type 2 diabetic with stage 4 CKD keeps having low sugars on his usual insulin dose. Why?", "Less renal insulin clearance and less kidney glucose production", ["He is eating too much", "His pancreas is recovering", "Insulin resistance has worsened"], "The failing kidney clears less insulin, so each dose lasts longer, and it makes less glucose by gluconeogenesis. Both make his usual dose too strong, causing lows."),
          Q("A stage 4 CKD patient has a serum bicarbonate of 16. Which treatment fits?", "Oral sodium bicarbonate 650 mg with meals", ["IV insulin", "Furosemide alone", "Kayexalate"], "A bicarbonate of 16 means metabolic acidosis from the kidney's inability to excrete acid. Oral sodium bicarbonate with meals replaces the buffer; insulin or Kayexalate treat potassium, not acidosis."),
          Q("A woman on hemodialysis asks about pregnancy. What does the deck say?", "Pregnancy is rare and fetal death occurs in about half", ["Pregnancy is safe and common", "Dialysis improves fertility", "Fetal outcome is the same as the general public"], "Uremia disrupts hormones and the uterine environment, so pregnancy is rare on hemodialysis. About half of pregnancies in ESRD end in fetal death."),
          Q("A dialysis patient gets pneumonia that turns into sepsis quickly. Which uremic effect explains this?", "Relative immunosuppression", ["Hypercoagulability", "Hyperthyroidism", "Excess EPO"], "Late CKD impairs both antibody and cell-mediated immunity, so infections start more easily and spread faster. That relative immunosuppression is why sepsis is the second leading cause of death in ESRD.")
        ]
      },
      /* ---------------------------------------------------------------- Skin */
      {
        id: "lo15b", label: "LO 15", title: "Uremia and the skin",
        objective: "Review the most common GI and dermatologic symptoms of uremia.",
        slides: [
          S(25, "Uremic skin", {
            why: "<p>ESRD skin is <b>yellowish</b> with <b>severe pruritus</b> (excoriation wounds). Nails may show <b>brown distal nail bed</b> (half-and-half nails, standard teaching), <b>splinter hemorrhages</b> or pallor.</p>",
            q: [
              Q("Which skin symptom of ESRD is often severe enough to cause wounds?", "Pruritus", ["Hair loss", "Hyperhidrosis", "Vitiligo"], "Uremic toxins, high phosphate and PTH irritate skin nerves and cause intense itching. Patients scratch so hard they break the skin, leaving excoriations and wounds."),
              Q("What skin color is typical in ESRD?", "Yellowish", ["Bronze", "Bright red", "Blue"], "Uremic pigments called urochromes build up in the skin when the kidneys cannot clear them, and anemia adds pallor. Together they give a yellowish tint."),
              Q("Which nail finding is described in ESRD?", "Brown discoloration of the distal nail bed", ["Spoon nails only", "Clubbing", "Pitting from psoriasis"], "ESRD can cause a brown band at the distal nail bed with a pale proximal part (half-and-half nails), plus splinter hemorrhages or pale nails. Spoon nails, clubbing and pitting point to other diseases.")
            ]
          })
        ],
        review: [
          Q("A dialysis patient has yellowish skin covered in scratch marks. What is the cause?", "Uremic pruritus", ["Scabies until proven otherwise", "Liver failure", "Contact dermatitis"], "Yellowish skin from retained urochromes plus scratch marks from intense itching is classic uremic skin in a dialysis patient. Scabies or liver failure would need other clues."),
          Q("A patient's nails show a brown band at the tip and pale near the cuticle. Which disease fits?", "ESRD", ["Psoriasis", "Iron deficiency only", "Hypothyroidism"], "A brown distal band with a pale proximal nail is the half-and-half nail described in ESRD. Psoriasis causes pitting, and iron deficiency causes spoon nails.")
        ]
      },
      /* ---------------------------------------------------------------- NSF */
      {
        id: "lo16", label: "LO 16", title: "Nephrogenic systemic fibrosis",
        objective: "Describe the pathophysiology, exam findings and strategies to prevent nephrogenic systemic fibrosis.",
        slides: [
          S(26, "Gadolinium and NSF", {
            why: "<p>From 1997-2000, CKD patients given <b>gadolinium</b> MRI contrast developed <b>irreversible skin induration</b>. First called nephrogenic fibrosing dermopathy, it was renamed <b>nephrogenic systemic fibrosis</b> because <b>muscle, fascia, lungs and heart</b> can also scar.</p>",
            q: [
              Q("Which contrast agent causes nephrogenic systemic fibrosis?", "Gadolinium", ["Iodinated CT contrast", "Barium", "Technetium"], "Gadolinium, the MRI contrast agent, is cleared by the kidneys. In CKD it lingers in tissues long enough to trigger fibrosis; iodinated CT contrast causes contrast nephropathy instead."),
              Q("Why was 'nephrogenic fibrosing dermopathy' renamed nephrogenic SYSTEMIC fibrosis?", "Deeper organs like muscle, lungs and heart can also scar", ["It only affects the kidney", "It is caused by a virus", "It is reversible"], "It was first seen only as thickened skin, so it was called a dermopathy. Later, fibrosis was found in muscle, fascia, lungs and heart, so the name was changed to systemic fibrosis.")
            ]
          }),
          S(27, "NSF: what it looks like", {
            why: "<p><b>Symmetric, bilateral, indurated papules, plaques or nodules</b>, starting at the <b>ankles, lower legs, feet and hands</b> and moving <b>proximally</b>. The <b>head is spared</b>. Often preceded by <b>edema</b> and mistaken for <b>cellulitis</b>.</p>",
            q: [
              Q("Where do NSF lesions usually start?", "Ankles, lower legs, feet and hands", ["Face", "Trunk", "Scalp"], "NSF lesions begin distally on the ankles, lower legs, feet and hands, then spread up the limbs to the thighs, forearms and trunk. The face and head are spared."),
              Q("Which body area does NSF spare?", "The head", ["The hands", "The thighs", "The forearms"], "NSF spares the head and face, even as it spreads up the limbs and onto the trunk. That sparing helps tell it from scleroderma, which often involves the face."),
              Q("What is NSF often misdiagnosed as at first?", "Cellulitis", ["Psoriasis", "Melanoma", "Shingles"], "Early NSF often starts with swelling and redness of the legs, which looks like cellulitis. It is symmetric and does not respond to antibiotics, which are clues it is something else.")
            ]
          }),
          S(28, "NSF photo 1", {
            pic: "<ul><li>Photo: both lower legs with symmetric, thickened, woody skin with a cobblestone or orange-peel (peau d'orange) surface and brownish discoloration.</li></ul>",
            why: "<p>Symmetric woody plaques on both legs: think NSF in a CKD patient who had an MRI with contrast.</p>",
            q: [
              Q("A dialysis patient has thick, woody, orange-peel skin on both shins weeks after an MRI. What is it?", "Nephrogenic systemic fibrosis", ["Pretibial myxedema", "Stasis dermatitis", "Erythema nodosum"], "Symmetric, woody, orange-peel thickening on both legs in a dialysis patient weeks after a contrast MRI is classic nephrogenic systemic fibrosis. Pretibial myxedema is linked to Graves disease, and stasis dermatitis is not woody and symmetric this way.")
            ]
          }),
          S(29, "NSF photo 2", {
            pic: "<ul><li>Photo: hands and forearms with tight, shiny, indurated skin and fixed bent fingers (flexion contractures).</li></ul>",
            why: "<p>Fibrosis over joints causes <b>contractures</b>, which is why NSF can be disabling.</p>",
            q: [
              Q("Why can NSF leave patients unable to straighten their fingers?", "Fibrosis causes joint contractures", ["Gout tophi", "Nerve damage only", "Fractures"], "NSF thickens and hardens the skin and fascia over joints. As it tightens, it pulls fingers into fixed flexion contractures, which is why NSF can be disabling.")
            ]
          }),
          S(30, "NSF: cause, diagnosis, prevention", {
            why: "<p>Gadolinium abnormally activates <b>fibroblasts and macrophages</b>. Diagnose by <b>skin biopsy</b>; lesions appear <b>weeks to months</b> after exposure. Usually <b>chronic and unremitting, no known treatment</b>. Prevent it: <b>avoid gadolinium with GFR under 30-44</b>; some agents are safer. eGFR is only valid with a <b>stable creatinine</b>.</p>",
            q: [
              Q("How is NSF diagnosed?", "Skin biopsy", ["Serum gadolinium level", "Chest x-ray", "Urinalysis"], "NSF is diagnosed by skin biopsy, which shows thickened collagen and increased fibroblasts. The biopsy separates it from look-alikes like scleroderma, since there is no blood test for it."),
              Q("What is the treatment for NSF?", "There is no known treatment", ["High-dose steroids cure it", "Dialysis reverses it", "Antibiotics"], "NSF has no known effective treatment and is usually chronic and progressive. That is why prevention by avoiding gadolinium in low GFR is so important."),
              Q("Below what GFR should gadolinium be avoided?", "About 30-44 mL/min", ["90 mL/min", "120 mL/min", "Only below 5 mL/min"], "Gadolinium is cleared by the kidneys, and with GFR under about 30-44 it stays in the tissues long enough to trigger fibrosis. So the deck advises avoiding it below that range."),
              Q("When can GFR be estimated from serum creatinine?", "Only when creatinine is stable", ["Only during AKI", "Any time", "Only after dialysis"], "eGFR equations assume creatinine is steady. In AKI, creatinine is still rising and lags behind the real GFR, so eGFR can badly overestimate kidney function.")
            ]
          })
        ],
        review: [
          Q("A patient with eGFR 22 needs an MRI of the brain. What is the safest approach?", "Avoid gadolinium if possible", ["Give double-dose gadolinium", "Use gadolinium and dialyze a week later", "Give iodinated contrast instead in the MRI"], "With an eGFR of 22, gadolinium can stay in the tissues long enough to cause NSF, which has no treatment. Avoiding gadolinium, or choosing a non-contrast study, is safest."),
          Q("Two months after a contrast MRI, a dialysis patient has symmetric hard plaques on both legs and hands; the face is normal. What confirms the diagnosis?", "Skin biopsy", ["Blood cultures", "Doppler ultrasound", "ANA"], "Symmetric hard plaques on the legs and hands that spare the face, months after gadolinium in a dialysis patient, point to NSF. A skin biopsy confirms it."),
          Q("What is the mechanism of NSF?", "Gadolinium activates fibroblasts and macrophages", ["Immune complexes in the skin", "Bacterial infection", "Calcium deposits"], "Gadolinium deposited in tissues abnormally activates fibroblasts and macrophages. Those cells lay down excess collagen, which thickens and hardens the skin and deeper tissues."),
          Q("Why might NSF be treated as cellulitis at first?", "It often starts with edema and redness", ["It causes fever and pus", "It responds to antibiotics", "It is unilateral"], "NSF often begins with swelling and redness, which looks like cellulitis. Unlike cellulitis, it is symmetric, has no fever and does not respond to antibiotics.")
        ]
      },
      /* ---------------------------------------------------------------- SHPT */
      {
        id: "lo19", label: "LO 19-21", title: "Secondary HPT, renal osteodystrophy and phosphate binders",
        objective: "Detail the pathophysiology, symptoms, signs, treatment and prevention of secondary hyperparathyroidism and renal osteodystrophy. Recall the mechanism of action and place in therapy for Phos-lo, Renvela/Renagel and Lanthanum, and know them by trade and generic names.",
        slides: [
          S(31, "CKD and mineral metabolism", {
            why: "<p>The failing kidney <b>excretes calcium instead of phosphate</b>, so <b>phosphate rises and calcium falls</b>, which drives <b>PTH</b>. PTH pulls calcium from bone, but only temporarily, and the cycle continues. Bone turnover can also be <b>low</b>.</p>",
            q: [
              Q("In CKD, what happens to serum phosphate and calcium?", "Phosphate rises, calcium falls", ["Both rise", "Both fall", "Phosphate falls, calcium rises"], "Failing kidneys cannot excrete phosphate, so it rises. High phosphate binds calcium and the kidney makes less active vitamin D, so calcium falls."),
              Q("What stimulates PTH release in CKD?", "Low calcium and high phosphate", ["High calcium", "Low phosphate", "High vitamin D"], "The parathyroid glands sense low calcium and release PTH, and high phosphate directly stimulates them too. Low active vitamin D removes a brake on PTH as well."),
              Q("Where does PTH get calcium from to keep serum levels normal?", "Bone", ["Muscle", "Liver", "Spleen"], "PTH pulls calcium out of bone (resorption) to keep the serum level normal. Years of this weakens and demineralizes the skeleton.")
            ]
          }),
          S(32, "Secondary hyperparathyroidism", {
            why: "<p>Constant stimulation makes the parathyroids <b>hyperplastic</b>, but they still can't keep calcium up. The kidney also makes too little <b>1,25-dihydroxy vitamin D (calcitriol)</b>, so <b>gut calcium absorption falls</b>.</p>",
            q: [
              Q("What happens to the parathyroid glands under constant stimulation in CKD?", "They become hyperplastic", ["They atrophy", "They become malignant", "They stop making PTH"], "Low calcium and high phosphate keep the parathyroid glands stimulated for years. The glands grow (hyperplasia) to make more PTH, which is secondary hyperparathyroidism."),
              Q("Why does gut calcium absorption fall in CKD?", "The kidney makes too little active vitamin D", ["Phosphate binders", "Too much PTH", "Low stomach acid"], "The kidney normally adds the second hydroxyl group that makes active vitamin D (calcitriol). Without it, the gut absorbs less calcium, worsening hypocalcemia.")
            ]
          }),
          S(33, "Renal osteodystrophy", {
            why: "<p>Demineralized bones: <b>bone pain and osteomalacia</b>, <b>spontaneous fractures</b> (adynamic bone disease), <b>muscle weakness</b>, <b>metastatic calcification</b> of valves and vessels, and a weaker immune system.</p>",
            q: [
              Q("What is the bone disease of CKD called?", "Renal osteodystrophy", ["Osteogenesis imperfecta", "Paget disease", "Osteopetrosis"], "Years of high PTH, high phosphate and low vitamin D demineralize the bones. This CKD bone disease is called renal osteodystrophy."),
              Q("What causes spontaneous fractures in renal osteodystrophy?", "Loss of bone turnover (adynamic bone)", ["Too much bone formation", "Hypercalcemia", "Excess vitamin D"], "Over-suppressed or exhausted bone stops remodeling, so old damage is not repaired. This adynamic bone is brittle and breaks with little trauma."),
              Q("Where does metastatic calcification occur in renal osteodystrophy?", "Heart valves and blood vessels", ["Only the kidneys", "The lens of the eye only", "Hair follicles"], "A high calcium-phosphate product makes calcium deposit in soft tissues, especially heart valves and blood vessels. That calcification raises cardiovascular risk.")
            ]
          }),
          S(34, "Secondary HPT labs", {
            why: "<p><b>Low calcium</b> (correct for albumin) and <b>low ionized calcium</b>, <b>high PTH</b>, <b>phosphate above 5.5</b>.</p>",
            q: [
              Q("Which lab pattern fits secondary hyperparathyroidism of CKD?", "Low calcium, high phosphate, high PTH", ["High calcium, low phosphate, high PTH", "Low calcium, low phosphate, low PTH", "High calcium, high phosphate, low PTH"], "In secondary HPT, the kidney cannot excrete phosphate, so phosphate is high and calcium is low. Both stimulate the parathyroid, so PTH is high."),
              Q("Above what phosphate level is hyperphosphatemia listed in secondary HPT?", "5.5 mg/dL", ["2.5 mg/dL", "3.5 mg/dL", "10 mg/dL"], "The deck lists serum phosphate over 5.5 mg/dL as the hyperphosphatemia of secondary HPT. At that level, phosphate drives PTH and soft-tissue calcification."),
              Q("What must be done before reading a low total calcium in CKD?", "Correct it for albumin", ["Correct it for sodium", "Repeat it after a meal", "Ignore it if PTH is high"], "About half of calcium is bound to albumin, and CKD patients often have low albumin. A low total calcium may just reflect low albumin, so it must be corrected before calling it true hypocalcemia.")
            ]
          }),
          S(35, "Low-phosphate diet", {
            why: "<p>Cut dietary phosphate starting in <b>late stage IIIb</b>. High-phosphate foods: <b>beer, cola, Dr Pepper, canned teas, milk, cocoa</b>; <b>cheese, pudding, cream soup, yogurt</b> (Greek is okay); <b>oysters, organ meats, caviar, sardines</b>; <b>pizza, chocolate, caramels</b>.</p>",
            q: [
              Q("When is dietary phosphate restriction started in CKD?", "Late stage IIIb", ["Stage 1", "Only after transplant", "Never"], "Phosphate rises once GFR falls far enough that the kidneys cannot excrete the daily load, usually in late stage 3b. Restriction starts then, before high phosphate drives secondary HPT."),
              Q("Which drink is high in phosphate and should be limited in CKD?", "Cola", ["Water", "Black coffee", "Apple juice"], "Colas contain phosphoric acid, which is well absorbed and raises serum phosphate. Water, black coffee and apple juice are low in phosphate."),
              Q("Which yogurt does the deck say is okay on a low-phosphate diet?", "Greek yogurt", ["Frozen yogurt", "Drinkable yogurt", "Chocolate yogurt"], "Straining makes Greek yogurt lower in phosphorus than regular yogurt, so the deck lists it as okay. Frozen, drinkable or chocolate yogurt are not.")
            ]
          }),
          S(36, "Phosphate binders: how they work", {
            why: "<p>If phosphate stays high despite diet, add a <b>phosphate binder</b>, <b>taken with meals</b>, which binds dietary phosphate in the gut so it passes out <b>unabsorbed</b>. Binders are <b>calcium-based</b> or <b>non-calcium</b>.</p>",
            q: [
              Q("When are phosphate binders taken?", "With meals", ["At bedtime", "Once a week", "On an empty stomach"], "Binders work by grabbing phosphate in the gut, so they must be taken with meals when food phosphate is there. Taken on an empty stomach, they have nothing to bind."),
              Q("How do phosphate binders lower serum phosphate?", "They bind dietary phosphate in the gut so it isn't absorbed", ["They increase urinary phosphate", "They move phosphate into cells", "They block PTH"], "Phosphate binders attach to phosphate in food inside the gut, forming a compound that cannot be absorbed. It passes out in the stool, lowering serum phosphate.")
            ]
          }),
          S(37, "Phosphate binders: the drugs", {
            why: "<p><b>Calcium acetate (PhosLo</b>, Eliphos, Phoslyra, Calphron): 667 mg three times daily with meals, <b>contains calcium</b>. Non-calcium: <b>sevelamer (Renvela, Renagel)</b>, <b>lanthanum (Fosrenol)</b> (chewable, crushable) and <b>sucroferric oxyhydroxide (Velphoro)</b>.</p>",
            q: [
              Q("What is the generic name of PhosLo?", "Calcium acetate", ["Sevelamer", "Lanthanum carbonate", "Cinacalcet"], "PhosLo is calcium acetate, a calcium-based phosphate binder taken with meals. Sevelamer and lanthanum are calcium-free."),
              Q("What is the generic name of Renvela and Renagel?", "Sevelamer", ["Calcium acetate", "Calcitriol", "Paricalcitol"], "Renvela and Renagel are sevelamer, a calcium-free polymer that binds phosphate in the gut. Calcium acetate is PhosLo."),
              Q("What is the brand name of lanthanum?", "Fosrenol", ["Zemplar", "Sensipar", "Rocaltrol"], "Lanthanum carbonate is sold as Fosrenol, a calcium-free binder that can be chewed. Zemplar is paricalcitol and Sensipar is cinacalcet."),
              Q("Which phosphate binder contains calcium?", "Calcium acetate (PhosLo)", ["Sevelamer (Renvela)", "Lanthanum (Fosrenol)", "Sucroferric oxyhydroxide (Velphoro)"], "Calcium acetate (PhosLo) binds phosphate with calcium, so it also adds calcium to the body. Sevelamer, lanthanum and sucroferric oxyhydroxide are calcium-free.")
            ]
          })
        ],
        review: [
          Q("A dialysis patient has phosphate 7.2, calcium 9.9 and vascular calcifications on x-ray. Which binder is best?", "Sevelamer (Renvela)", ["Calcium acetate (PhosLo)", "Calcium carbonate", "Calcitriol (Rocaltrol)"], "With calcium already high-normal and vessels calcifying, a calcium-based binder would add more calcium and worsen calcification. A calcium-free binder like sevelamer (Renvela) lowers phosphate without that risk (standard teaching)."),
          Q("A patient with secondary HPT has trouble swallowing large pills. Which phosphate binder can be chewed?", "Lanthanum (Fosrenol)", ["Sevelamer (Renagel)", "Cinacalcet (Sensipar)", "Calcitriol (Rocaltrol)"], "Lanthanum (Fosrenol) comes as a chewable tablet that can also be crushed, so it suits someone who cannot swallow large pills. Sevelamer tablets are large and must be swallowed whole."),
          Q("A stage 4 CKD patient has bone pain, muscle weakness and a fracture after minor trauma. What is the likely diagnosis?", "Renal osteodystrophy", ["Primary hyperparathyroidism", "Multiple myeloma", "Osteoarthritis"], "Bone pain, muscle weakness and a fracture from minor trauma in stage 4 CKD fit renal osteodystrophy, from years of high PTH, high phosphate and low vitamin D. Primary HPT would bring high calcium instead."),
          Q("What is the first step for high phosphate in late stage IIIb CKD?", "Restrict dietary phosphate", ["Parathyroidectomy", "Start cinacalcet", "Start dialysis"], "Phosphate first rises from the diet, so restriction is the first step. If it stays high, binders are added; cinacalcet and surgery come much later.")
        ]
      },
      /* ---------------------------------------------------------------- Vit D, cinacalcet, surgery */
      {
        id: "lo20", label: "LO 20-21", title: "Vitamin D, cinacalcet, parathyroid surgery and hungry bones",
        objective: "Recall the treatment of a patient with secondary hyperparathyroidism and recall the mechanism of action and place in therapy for Rayaldee, Rocaltrol, Zemplar and Sensipar. Know Rocaltrol and Sensipar by trade and generic names.",
        slides: [
          S(38, "Rayaldee (calcifediol)", {
            why: "<p><b>Rayaldee (calcifediol)</b> is an <b>extended-release prohormone of vitamin D3</b>. It raises vitamin D and lowers PTH in adults with <b>CKD stage 3 or 4</b>, <b>not ESRD (stage 5)</b>.</p>",
            q: [
              Q("What is the generic name of Rayaldee?", "Calcifediol", ["Calcitriol", "Paricalcitol", "Doxercalciferol"], "Rayaldee is extended-release calcifediol, a vitamin D3 prohormone. Calcitriol is the active form (Rocaltrol)."),
              Q("Which CKD stages is Rayaldee (calcifediol) approved for?", "Stages 3 and 4, not ESRD", ["Only ESRD on dialysis", "Stage 1 only", "All stages including transplant"], "Calcifediol still needs the kidney to convert it to active vitamin D. In stages 3-4 enough kidney function remains, but in ESRD it cannot be activated, so Rayaldee is limited to stages 3-4."),
              Q("What kind of drug is Rayaldee?", "An extended-release vitamin D3 prohormone", ["A calcimimetic", "A phosphate binder", "An ESA"], "Calcifediol is a prohormone of vitamin D3 that the kidney converts into active vitamin D. The extended release raises levels gradually to lower PTH; it is not a binder or calcimimetic.")
            ]
          }),
          S(39, "Vitamin D analogs", {
            why: "<p><b>Calcitriol (Rocaltrol)</b>: the <b>potent active</b> form of vitamin D. <b>Doxercalciferol (Hectorol)</b>: synthetic, must be <b>activated by the liver</b>. <b>Paricalcitol (Zemplar)</b>: synthetic, <b>selective for the parathyroid</b> with less effect on gut and bone. All oral or IV.</p>",
            q: [
              Q("What is the generic name of Rocaltrol?", "Calcitriol", ["Calcifediol", "Cinacalcet", "Calcium acetate"], "Rocaltrol is calcitriol, the active form of vitamin D. Calcifediol (Rayaldee) is its precursor and cinacalcet (Sensipar) is a calcimimetic."),
              Q("Which vitamin D analog selectively targets the parathyroid gland?", "Paricalcitol (Zemplar)", ["Calcitriol (Rocaltrol)", "Doxercalciferol (Hectorol)", "Calcifediol (Rayaldee)"], "Paricalcitol (Zemplar) acts mainly on vitamin D receptors in the parathyroid, lowering PTH with less effect on gut calcium absorption. That means less hypercalcemia than with calcitriol."),
              Q("Which vitamin D analog must be activated by the liver?", "Doxercalciferol (Hectorol)", ["Calcitriol (Rocaltrol)", "Paricalcitol (Zemplar)", "Cinacalcet (Sensipar)"], "Doxercalciferol (Hectorol) is a prodrug that the liver must activate before it works. Because it skips the kidney step, it still works in CKD."),
              Q("Why does calcitriol (Rocaltrol) work even with no kidney function?", "It is already the active form", ["It is activated by the kidney", "It is a phosphate binder", "It blocks the calcium receptor"], "Calcitriol is already the fully active, double-hydroxylated vitamin D. It needs no activation by the kidney, so it works even when the kidneys have failed.")
            ]
          }),
          S(40, "Cinacalcet (Sensipar)", {
            why: "<p><b>Cinacalcet (Sensipar)</b> is a <b>calcimimetic</b>: it makes the parathyroid <b>calcium-sensing receptors more sensitive</b>, so PTH falls. It is reserved for <b>HD patients with persistent secondary HPT</b> despite other treatment.</p>",
            q: [
              Q("What is the generic name of Sensipar?", "Cinacalcet", ["Calcitriol", "Sevelamer", "Paricalcitol"], "Sensipar is cinacalcet, a calcimimetic that lowers PTH. Calcitriol, sevelamer and paricalcitol work in different ways."),
              Q("How does cinacalcet (Sensipar) lower PTH?", "It sensitizes the parathyroid calcium receptor", ["It binds dietary phosphate", "It replaces active vitamin D", "It destroys parathyroid tissue"], "Cinacalcet makes the calcium-sensing receptor on the parathyroid more sensitive. The gland reads normal calcium as high and makes less PTH."),
              Q("Who is cinacalcet (Sensipar) reserved for?", "Hemodialysis patients with persistent secondary HPT", ["Every stage 2 CKD patient", "Transplant donors", "Patients with hypercalcemia of cancer only"], "Cinacalcet is reserved for hemodialysis patients whose secondary HPT persists despite diet, binders and vitamin D. It is not a first-line drug for early CKD.")
            ]
          }),
          S(41, "Parathyroid surgery", {
            why: "<p>If aggressive medical treatment fails: <b>partial parathyroidectomy removing 3½ glands</b>, or <b>total parathyroidectomy with autotransplant</b> of a little tissue into the <b>forearm</b>, where it is easy to reach later.</p>",
            q: [
              Q("How many parathyroid glands are removed in a partial parathyroidectomy for secondary HPT?", "3½", ["1", "2", "All 4 with nothing left"], "Removing 3½ glands leaves a small piece of tissue to make some PTH. That avoids permanent hypoparathyroidism while cutting PTH production."),
              Q("Where is parathyroid tissue placed after total parathyroidectomy with autotransplant?", "The forearm", ["The thigh", "The abdomen", "The neck"], "Parathyroid tissue placed in the forearm can make PTH and is easy to reach. If PTH rises again, more tissue can be removed under local anesthesia instead of re-operating on the neck.")
            ]
          }),
          S(42, "Tertiary hyperparathyroidism: cause", {
            why: "<p><b>Tertiary HPT</b> happens <b>after a kidney transplant</b> in long-standing CKD: glands stimulated for years <b>don't recognize normal calcium</b> and keep making PTH even after calcium supplements stop.</p>",
            q: [
              Q("When does tertiary hyperparathyroidism occur?", "After a kidney transplant in long-standing CKD", ["At CKD stage 1", "After thyroidectomy", "During pregnancy"], "Tertiary HPT occurs after a kidney transplant in patients with long-standing CKD. The parathyroid glands, stimulated for years, keep making PTH even after the new kidney corrects calcium and phosphate."),
              Q("Why does PTH stay high in tertiary HPT?", "Glands stimulated for years no longer respond to normal calcium", ["Calcium is still low", "Phosphate is still high", "The new kidney makes PTH"], "After years of stimulation, the hyperplastic glands act on their own and no longer shut off when calcium becomes normal. PTH stays high even though the original stimulus is gone.")
            ]
          }),
          S(43, "Tertiary hyperparathyroidism: labs and treatment", {
            why: "<p>Autonomous PTH gives <b>high calcium and low phosphate</b>, risking <b>diffuse tissue calcification</b>. The <b>only treatment is surgery</b>: total or subtotal parathyroidectomy.</p>",
            q: [
              Q("Which lab pattern fits tertiary hyperparathyroidism?", "High calcium, low phosphate, high PTH", ["Low calcium, high phosphate, high PTH", "Low calcium, low PTH", "Normal calcium, low PTH"], "Autonomous PTH pulls calcium from bone, so calcium is high. The new kidney responds to PTH by excreting phosphate, so phosphate is low; this is the opposite calcium pattern of secondary HPT."),
              Q("What is the only treatment for tertiary hyperparathyroidism?", "Parathyroidectomy", ["Cinacalcet forever", "Calcium supplements", "Dialysis"], "The glands in tertiary HPT are autonomous and do not respond to normal signals. Removing the overactive tissue by parathyroidectomy is the only treatment.")
            ]
          }),
          S(44, "Hungry bones", {
            why: "<p>After parathyroidectomy for severe HPT, <b>bone resorption stops fast</b> as PTH falls, but <b>bone formation continues for 7-10 days</b>, pulling calcium into bone and causing <b>recurrent hypocalcemia</b> despite supplements.</p>",
            q: [
              Q("How long does the bone formation that causes hungry bones continue after parathyroidectomy?", "7-10 days", ["1-2 hours", "6 months", "Only during surgery"], "After surgery, PTH falls and bone resorption stops almost at once, but bone formation continues for about 7-10 days. During that time calcium is pulled into bone and serum calcium drops."),
              Q("Why does calcium fall after parathyroidectomy in hungry bones syndrome?", "Bone keeps taking up calcium after resorption stops", ["The kidney wastes calcium", "Vitamin D is destroyed", "Calcium binds to phosphate binders"], "Once PTH drops, bone stops releasing calcium, but bone formation keeps pulling calcium in. That one-way flow into \"hungry\" bone drops serum calcium.")
            ]
          }),
          S(45, "Hungry bones: symptoms", {
            html: "<ul><li>During this time, the bones are \"hungry\" and the patient may suffer repeated episodes of hypocalcemia despite supplementation.</li><li>This would be manifest by what symptoms? <b>Perioral and fingertip tingling, muscle cramps and spasms, tetany, positive Chvostek and Trousseau signs, prolonged QT and arrhythmias, seizures</b></li><li>It may take several days for PTH levels to rise and stimulate intestinal/ renal Ca absorption.</li></ul>" + NOTE,
            why: "<p>Hungry bones shows up as <b>hypocalcemia</b>: tingling around the mouth and fingers, cramps, <b>tetany</b>, <b>Chvostek and Trousseau</b> signs, <b>long QT</b> and <b>seizures</b> (standard teaching).</p>",
            q: [
              Q("Which symptom suggests hungry bones after parathyroidectomy?", "Tingling around the mouth and fingertips", ["Polyuria", "Kidney stones", "Constipation"], "Low calcium makes nerves fire easily, causing tingling around the mouth and fingertips, cramps and spasms. Polyuria, stones and constipation are signs of high calcium."),
              Q("Tapping the facial nerve makes the lip twitch after parathyroid surgery. What is this sign?", "Chvostek sign", ["Trousseau sign", "Babinski sign", "Murphy sign"], "Low calcium makes nerves hyperexcitable, so tapping the facial nerve in front of the ear makes the lip twitch: Chvostek sign. Trousseau sign is carpal spasm from a BP cuff (standard teaching)."),
              Q("Which ECG change does the hypocalcemia of hungry bones cause?", "Prolonged QT", ["Peaked T waves", "Short QT", "Delta wave"], "Low calcium slows ventricular repolarization, which lengthens the QT interval. Peaked T waves are hyperkalemia (standard teaching).")
            ]
          })
        ],
        review: [
          Q("A hemodialysis patient's PTH stays high despite a binder and calcitriol. Which drug is added next?", "Cinacalcet (Sensipar)", ["Calcifediol (Rayaldee)", "Calcium acetate (PhosLo)", "Epoetin alfa (Epogen)"], "When PTH stays high in an HD patient despite binders and calcitriol, cinacalcet (Sensipar) is next. It sensitizes the calcium receptor so the gland makes less PTH; calcifediol is not used in ESRD."),
          Q("A stage 3b CKD patient has low vitamin D and high PTH. Which extended-release drug is approved for this stage?", "Calcifediol (Rayaldee)", ["Cinacalcet (Sensipar)", "Sevelamer (Renvela)", "Lanthanum (Fosrenol)"], "Calcifediol (Rayaldee) is approved for stages 3-4, where enough kidney remains to activate it. It raises vitamin D slowly and lowers PTH; cinacalcet is for dialysis patients."),
          Q("Two years after a kidney transplant, a patient has calcium 11.6, low phosphate and high PTH. What is the diagnosis?", "Tertiary hyperparathyroidism", ["Secondary hyperparathyroidism", "Hungry bones syndrome", "Vitamin D deficiency"], "High calcium, low phosphate and high PTH years after transplant fit tertiary HPT. The glands became autonomous during CKD and keep making PTH even with a working kidney."),
          Q("The day after a 3½-gland parathyroidectomy, a patient has cramps and a positive Trousseau sign despite calcium pills. What is happening?", "Hungry bones syndrome", ["Tertiary hyperparathyroidism", "Hypercalcemic crisis", "Recurrent laryngeal nerve injury"], "After surgery, PTH drops so bone stops releasing calcium, but bone keeps absorbing calcium for 7-10 days. That drop causes cramps and a Trousseau sign despite pills: hungry bones syndrome."),
          Q("Which vitamin D drug is the potent active form, given orally or IV?", "Calcitriol (Rocaltrol)", ["Calcifediol (Rayaldee)", "Doxercalciferol (Hectorol)", "Ergocalciferol"], "Calcitriol (Rocaltrol) is the fully active form of vitamin D, given orally or IV. Calcifediol and doxercalciferol are precursors that need activation.")
        ]
      },
      /* ---------------------------------------------------------------- Hyperkalemia */
      {
        id: "lo3", label: "LO 3", title: "Hyperkalemia",
        objective: "Describe why CKD patients are vulnerable to fluid overload, edema, hyperkalemia, and hyponatremia.",
        slides: [
          S(46, "Hyperkalemia: first steps", {
            html: "<ul><li>Hyperkalemia is generally considered to be significant when &gt;5.5 mEq/L or when the patient is clinically symptomatic.</li><li>What needs to be ruled out first in your blood sample? <b>Hemolysis (pseudohyperkalemia): repeat the sample without a tight tourniquet or fist clenching</b></li><li>What if the potassium is mildly elevated and the patient is asymptomatic?</li><li>An oral/rectal medication to lower the potassium level is given.</li></ul>" + NOTE,
            why: "<p>K is significant <b>above 5.5</b> or when symptomatic. First rule out a <b>hemolyzed sample</b> (standard teaching). Mild and asymptomatic: give an <b>oral or rectal K binder</b>.</p>",
            q: [
              Q("Above what potassium level is hyperkalemia considered significant?", "5.5 mEq/L", ["4.0 mEq/L", "4.5 mEq/L", "8.0 mEq/L"], "The deck considers hyperkalemia significant above 5.5 mEq/L, or at any level with symptoms. Above that, the risk of arrhythmia rises."),
              Q("What must be ruled out first when a blood sample shows high potassium?", "Hemolysis of the sample", ["Hypothyroidism", "Diabetes insipidus", "Dehydration"], "Red cells contain a lot of potassium, so if they burst during the draw (a tight tourniquet, fist clenching), the sample shows falsely high potassium. Repeating the draw rules out this pseudohyperkalemia before treating."),
              Q("How is mild asymptomatic hyperkalemia treated?", "An oral or rectal potassium binder", ["IV calcium gluconate", "Emergency dialysis", "IV potassium"], "Mild, asymptomatic hyperkalemia poses little immediate danger. An oral or rectal binder removes potassium through the gut, so IV calcium or dialysis are not needed.")
            ]
          }),
          S(47, "Potassium binders", {
            why: "<p><b>Sodium polystyrene sulfonate (Kayexalate)</b>: oral or rectal, works <b>within hours</b> mainly in the <b>large intestine</b>, <b>non-selective</b> (also binds Mg and Ca), expect a <b>BM in 1-2 hours</b>, about <b>$12</b> a month. <b>Sodium zirconium cyclosilicate (Lokelma)</b>: oral, <b>selective</b>, works <b>within 1 hour</b> in small and large intestine, about <b>$700</b> a month.</p>",
            q: [
              Q("What is the generic name of Kayexalate?", "Sodium polystyrene sulfonate", ["Sodium zirconium cyclosilicate", "Patiromer", "Sodium bicarbonate"], "Kayexalate is sodium polystyrene sulfonate, a resin that swaps sodium for potassium in the colon. Lokelma is sodium zirconium cyclosilicate."),
              Q("What is the generic name of Lokelma?", "Sodium zirconium cyclosilicate", ["Sodium polystyrene sulfonate", "Sevelamer", "Calcium acetate"], "Lokelma is sodium zirconium cyclosilicate, a selective potassium binder that works in about an hour. Kayexalate is sodium polystyrene sulfonate."),
              Q("Which potassium binder also binds magnesium and calcium?", "Kayexalate", ["Lokelma", "Insulin", "Albuterol"], "Kayexalate is non-selective: it binds potassium but also magnesium and calcium. Lokelma is selective for potassium."),
              Q("Which potassium binder works faster and is selective but costs about $700 a month?", "Lokelma", ["Kayexalate", "Calcium gluconate", "Furosemide"], "Lokelma traps potassium selectively, starts within about an hour and is better tolerated. The trade-off is cost, about $700 a month, versus cheap but slower Kayexalate.")
            ]
          }),
          S(48, "Hyperkalemia: K over 6 or symptomatic", {
            why: "<p>K <b>over 6</b> or symptomatic: <b>IV calcium gluconate</b> to stabilize the heart, <b>insulin plus glucose (D50)</b> to shift K into cells (temporary), then remove it with a <b>K binder or HD</b>. Correcting <b>acidemia</b> also helps.</p>",
            q: [
              Q("Why is IV calcium gluconate given first in severe hyperkalemia?", "To stabilize cardiac membranes", ["To remove potassium from the body", "To shift potassium into cells", "To raise blood sugar"], "High potassium makes heart cells unstable, risking deadly arrhythmias. Calcium stabilizes the cell membranes within minutes, buying time, but it does not lower potassium."),
              Q("What do insulin and D50 do in hyperkalemia?", "Temporarily shift potassium into cells", ["Remove potassium in the stool", "Stabilize the heart", "Increase urinary potassium permanently"], "Insulin activates the sodium-potassium pump, pushing potassium into cells and lowering serum K within minutes. D50 is given so the insulin does not cause hypoglycemia; the effect is temporary."),
              Q("After calcium and insulin, what actually removes potassium from a dialysis patient?", "A K binder or hemodialysis", ["More insulin", "IV calcium again", "Normal saline alone"], "Calcium and insulin only protect the heart and shift potassium into cells. A binder or hemodialysis is needed to actually remove potassium from the body.")
            ]
          })
        ],
        review: [
          Q("A hemodialysis patient misses a session and has K 6.8 with peaked T waves. What is given first?", "IV calcium gluconate", ["Oral Kayexalate", "Oral Lokelma", "IV furosemide"], "Peaked T waves mean the heart is already affected by high potassium. IV calcium gluconate is given first to stabilize the heart, then insulin and glucose, then dialysis."),
          Q("A clinic patient with stage 4 CKD has K 5.7, no symptoms and a normal ECG. Which is reasonable?", "An oral potassium binder", ["IV calcium and insulin", "Emergency dialysis", "No action ever needed"], "A K of 5.7 with no symptoms and a normal ECG is mild and not immediately dangerous. An oral binder removes potassium slowly through the gut; IV calcium, insulin and dialysis are for severe or symptomatic hyperkalemia."),
          Q("A lab calls with K 6.4 on a sample marked 'hemolyzed' in a well patient. What next?", "Repeat the sample", ["Give calcium and insulin now", "Start dialysis", "Give Kayexalate"], "A hemolyzed sample releases potassium from burst red cells, so the result may be falsely high. In a well patient, repeat the draw before treating, so you do not give calcium, insulin or binders for a lab artifact."),
          Q("Why can correcting acidemia help lower potassium?", "Less acid lets potassium move back into cells", ["Bicarbonate binds potassium in the gut", "Acid raises urine output", "It stops potassium intake"], "In acidemia, cells take in hydrogen ions and push potassium out to balance the charge. Correcting the acid reverses that shift, so potassium moves back into cells and serum K falls.")
        ]
      },
      /* ---------------------------------------------------------------- Prognosis */
      {
        id: "lo1c", label: "LO 1", title: "Prognosis of CKD and ESRD",
        objective: "List the two most common causes of CKD in adults and in children under 18. Recall the epidemiology of CKD in the United States.",
        slides: [
          S(49, "Prognosis: who gets ESRD and what kills them", {
            why: "<p>Compared with whites, <b>African Americans are 3-4×</b> and <b>Native Americans and Hispanics 1.5×</b> more likely to have ESRD. In ESRD, <b>CVD</b> is the top cause of death, then <b>sepsis</b>, then <b>stroke</b>.</p>",
            q: [
              Q("How much more likely are African Americans than whites to have ESRD?", "3-4 times", ["Equally likely", "1.5 times", "10 times"], "African Americans are 3-4 times more likely than whites to have ESRD. Higher rates of hypertension and diabetes, APOL1 gene variants and unequal access to care all contribute."),
              Q("What is the second leading cause of death in ESRD?", "Sepsis", ["Cancer", "Hyperkalemia", "Trauma"], "After cardiovascular disease, sepsis is the second leading cause of death in ESRD. Impaired immunity plus dialysis catheters and needle access give bacteria a way in."),
              Q("How much more likely are Hispanics and Native Americans than whites to have ESRD?", "1.5 times", ["3-4 times", "10 times", "Less likely"], "Hispanics and Native Americans are about 1.5 times more likely than whites to have ESRD, largely from high rates of diabetes. African Americans have the highest rate at 3-4 times.")
            ]
          }),
          S(50, "Prognosis: hospitalization and heart risk", {
            why: "<p>Late CKD patients are hospitalized <b>3× as often</b> as the general public (HTN, CAD, PVD). <b>ASCVD risk is 5-10×</b> higher and <b>cardiac death 10-20×</b> higher than age-matched controls.</p>",
            q: [
              Q("How much higher is the risk of cardiac death in CKD/ESRD than in age-matched controls?", "10-20 times", ["2 times", "50-100 times", "Not higher"], "CKD and ESRD patients have a 10-20 times higher risk of cardiac death than age-matched controls. Accelerated atherosclerosis, vascular calcification, LVH and electrolyte-driven arrhythmias all add up."),
              Q("How do hospitalization rates in late-stage CKD compare with the general public?", "About 3 times higher", ["The same", "Half as high", "100 times higher"], "Late-stage CKD patients are hospitalized about 3 times more often than the general public, close to dialysis patients. Their hypertension, CAD and PVD drive the admissions."),
              Q("How much higher is the risk of developing ASCVD in CKD and ESRD?", "5-10 times", ["1.1 times", "100 times", "Lower than controls"], "The deck gives a 5-10 times higher ASCVD risk in CKD and ESRD. Inflammation, high triglycerides, hypertension and calcification all speed plaque formation.")
            ]
          })
        ],
        review: [
          Q("Rank the causes of death in ESRD from most to least common.", "CVD, then sepsis, then stroke", ["Sepsis, then CVD, then stroke", "Stroke, then CVD, then sepsis", "Cancer, then CVD, then sepsis"], "Cardiovascular disease kills most ESRD patients, sepsis is second because of impaired immunity and access infections, and stroke is third. Cancer is not on the deck's top list."),
          Q("Which group in the US has the highest relative risk of ESRD?", "African Americans", ["Whites", "Asian Americans", "Hispanics"], "African Americans have the highest relative risk of ESRD, 3-4 times that of whites. Hispanics and Native Americans are about 1.5 times.")
        ]
      },
      /* ---------------------------------------------------------------- Review and cases */
      {
        id: "cases", label: "Review", title: "Review questions and AKI cases",
        objective: "Apply the AKI and CKD lectures to review questions and three hospital cases (Doug, Martin, Harlan).",
        slides: [
          S(51, "Review: common cause of AKI (vital signs)", {
            why: "<p>Answer: <b>hypotension</b>. Low perfusion causes pre-renal AKI and, if prolonged, ischemic ATN.</p>",
            q: [
              Q("Which vital sign problem is a common cause of AKI?", "Hypotension", ["Hypertension", "Bradycardia", "Tachycardia"], "Low blood pressure reduces blood flow to the kidneys, which lowers GFR (pre-renal AKI). If it lasts long enough, the tubules starve of oxygen and ischemic ATN follows.")
            ]
          }),
          S(52, "Review: common cause of AKI (antibiotics)", {
            why: "<p>Answer: <b>aminoglycosides</b> (gentamicin, tobramycin), which cause nephrotoxic ATN.</p>",
            q: [
              Q("Which antibiotic class is a common cause of AKI?", "Aminoglycosides", ["Cephalosporins", "Penicillins", "Fluoroquinolones"], "Aminoglycosides like gentamicin are taken up by proximal tubule cells and build up there, killing them. That direct tubular toxicity causes ATN; penicillins and cephalosporins rarely do.")
            ]
          }),
          S(53, "Review: common cause of CKD", {
            why: "<p>Answer: <b>diabetes</b>, the most common cause of CKD in adults (hypertension is second).</p>",
            q: [
              Q("Which disease is a common cause of CKD?", "Diabetes", ["COPD", "Cancer", "Thyroid disease"], "Diabetes is the most common cause of CKD in adults, with hypertension second. High glucose damages glomeruli through hyperfiltration and scarring, while COPD and thyroid disease do not.")
            ]
          }),
          S(54, "Review: best HD access", {
            why: "<p>Answer: <b>AV fistula</b>: lowest complications and lowest overall cost, though it takes months to mature.</p>",
            q: [
              Q("Which HD access has the lowest complication rate and lowest overall cost?", "AV fistula", ["Synthetic graft", "Tunneled HD catheter", "Non-tunneled femoral catheter"], "A fistula uses the patient's own vein, so it resists infection and clotting and lasts for years. That makes it the cheapest and safest access overall, even though it takes months to mature.")
            ]
          }),
          S(55, "Review: friction rub in uremia", {
            why: "<p>Answer: <b>pericarditis</b>. A friction rub is the classic sign of uremic pericarditis.</p>",
            q: [
              Q("A friction rub in a uremic patient points to which CV problem?", "Pericarditis", ["Myocardial infarction", "Heart block", "Aortic stenosis"], "A friction rub comes from inflamed pericardial layers scraping together, which in uremia means pericarditis from retained toxins. MI, heart block and aortic stenosis do not cause a rub.")
            ]
          }),
          S(56, "Case: Doug, part 1", {
            why: "<p>Doug, 47, with OA, anxiety and gout, has a knee replacement and gets <b>Toradol (ketorolac)</b> and <b>Vicodin</b>. On day 2 a gout flare is treated with <b>indomethacin 50 mg twice daily</b>, so he is now on <b>two NSAIDs</b>.</p>"
          }),
          S(57, "Case: Doug, part 2", {
            html: "<ul><li>On POD 3, Doug's foot feels much better and he continues with physical therapy, expecting to go home that afternoon.</li><li>However, when his labs for the day are reviewed, you discover that his serum creatinine has jumped from 0.9 mg/dL yesterday, to 1.8 mg/dL today. Otherwise, his labs are normal.</li><li>What is the cause? <b>NSAID-induced AKI: ketorolac (Toradol) plus indomethacin constrict the afferent arteriole by blocking prostaglandins (hemodynamic, pre-renal type AKI; NSAIDs can also cause AIN)</b></li></ul>" + NOTE,
            why: "<p>Creatinine doubling in a day after <b>two NSAIDs</b> is <b>NSAID-induced AKI</b>: blocked prostaglandins constrict the <b>afferent arteriole</b> (standard teaching). A creatinine rise of 0.3 in 48 hours already meets AKI criteria.</p>",
            q: [
              Q("Doug's creatinine rose from 0.9 to 1.8 after ketorolac and indomethacin. What is the cause?", "NSAID-induced AKI", ["Post-renal obstruction from BPH", "Contrast nephropathy", "Acute glomerulonephritis"], "Ketorolac and indomethacin are both NSAIDs, which block the prostaglandins that keep the afferent arteriole open. Without them, kidney blood flow and GFR drop, doubling Doug's creatinine."),
              Q("How do NSAIDs cause AKI?", "They block prostaglandins that dilate the afferent arteriole", ["They dilate the efferent arteriole", "They block the ureter", "They destroy glomeruli by immune complexes"], "Prostaglandins dilate the afferent arteriole to keep blood flowing into the glomerulus. NSAIDs block prostaglandin production, so the afferent arteriole constricts and GFR falls.")
            ]
          }),
          S(58, "Case: Doug, treatment plan", {
            html: "<ul><li>What treatment plan should be undertaken? <b>Stop all NSAIDs (no more ketorolac or indomethacin); treat the gout with colchicine at a renal dose or a short course of steroids; keep him hydrated; avoid other nephrotoxins and renally dose his drugs; recheck creatinine and electrolytes daily, and delay discharge until creatinine is improving</b></li></ul>" + NOTE,
            why: "<p>Stop the NSAIDs, switch gout treatment to <b>colchicine or a steroid</b>, hydrate, avoid nephrotoxins and <b>trend creatinine</b> (standard teaching).</p>",
            q: [
              Q("Doug still needs gout treatment after his NSAIDs are stopped. Which choice fits?", "Short course of oral steroids", ["Higher dose indomethacin", "IV ketorolac", "Start allopurinol during the flare at full dose"], "Doug's gout still needs treatment, but more NSAIDs would worsen his AKI. A short course of oral steroids controls the flare without reducing kidney blood flow (standard teaching)."),
              Q("What is the most important first step in Doug's plan?", "Stop all NSAIDs", ["Start dialysis", "Order a renal biopsy", "Give IV contrast CT"], "NSAIDs caused the AKI, so stopping them removes the cause and lets kidney blood flow recover. Biopsy, dialysis or contrast are not needed and contrast could add injury (standard teaching).")
            ]
          }),
          S(59, "Case: Martin, part 1", {
            why: "<p>Martin, 82, had a laparoscopic cholecystectomy converted to <b>open</b>, with <b>SBP in the 70s</b> several times and <b>500 mL blood loss</b>: a setup for <b>pre-renal AKI</b> and ischemic ATN.</p>",
            q: [
              Q("What in Martin's surgery puts him at risk for AKI?", "Intraoperative hypotension and blood loss", ["Laparoscopic gas", "Short anesthesia time", "Young age"], "A systolic BP in the 70s plus 500 mL of blood loss sharply cut blood flow to the kidneys. At 82, he has little kidney reserve, so that ischemia puts him at risk of AKI.")
            ]
          }),
          S(60, "Case: Martin, part 2", {
            html: "<ul><li>On POD #1, Martin is comfortable, but becomes dizzy when he tries to sit up and eat his breakfast.</li><li>His BP when he is sitting up is 88/40, but improves to 103/60 when the nurses get him back to bed.</li><li>You are called and will be there within the hour. Is there anything else you want to ask the nurse to do? <b>Check full orthostatic vitals, check urine output (bladder scan or Foley), send a stat BMP and CBC, review his ins and outs, and start an IV fluid bolus if there is no sign of overload</b></li></ul>" + NOTE,
            why: "<p>He is <b>orthostatic</b> after blood loss. Ask for <b>orthostatics, urine output, a stat BMP and CBC</b>, and a fluid bolus (standard teaching).</p>",
            q: [
              Q("Martin is dizzy sitting up with BP 88/40 after surgery. Which labs should the nurse send now?", "Stat BMP and CBC", ["TSH and lipid panel", "Blood cultures only", "Hemoglobin A1c"], "A BMP shows whether his kidney function and electrolytes are changing, and a CBC shows whether he is still losing blood. Both guide whether he needs fluids or blood before you arrive (standard teaching)."),
              Q("What does Martin's BP drop on sitting up suggest?", "Volume depletion", ["Fluid overload", "Heart block", "Hypertensive urgency"], "Dropping BP on sitting up means there is not enough circulating volume to compensate for gravity. After blood loss in surgery, that points to volume depletion.")
            ]
          }),
          S(61, "Case: Martin, part 3", {
            html: "<ul><li>You arrive and Martin looks very comfortable in bed. His BP is 105/68, and HR is 90. His pain is well controlled and he denies CP or SOB. You review his labs. What will you do now? <b>If BUN and creatinine are up (BUN:Cr over 20, FENa under 1%) this is pre-renal AKI: give IV fluid boluses (and blood if his hemoglobin has dropped), stop nephrotoxins and hold antihypertensives, track urine output, and recheck labs</b></li></ul>" + NOTE,
            why: "<p>Hypotension plus blood loss points to <b>pre-renal AKI</b>: replace volume (fluids, blood if Hgb fell), hold nephrotoxins and BP meds, and follow urine output (standard teaching).</p>",
            q: [
              Q("Martin's BUN:creatinine ratio is 28 and FENa is 0.5%. What is the plan?", "IV fluids for pre-renal AKI", ["Furosemide drip", "Emergency dialysis", "Renal biopsy"], "A BUN:Cr ratio over 20 and FENa under 1% show the kidneys are holding on to sodium and water because they sense low volume. That is pre-renal AKI, which needs IV fluids (standard teaching)."),
              Q("Which of Martin's home drugs should be held while his kidneys recover?", "His antihypertensives", ["His acetaminophen", "His eye drops", "His multivitamin"], "His kidneys are already underperfused from low volume. Antihypertensives would lower BP further and worsen kidney perfusion, so they are held until he recovers (standard teaching).")
            ]
          }),
          S(62, "Case: Harlan, part 1", {
            why: "<p>Harlan, 77, with <b>type 2 diabetes 15 years and HTN 30 years</b> (likely CKD), has 3 weeks of <b>shortness of breath, productive cough</b> and possible fever, plus 6 months of <b>orthopnea</b>.</p>",
            q: [
              Q("Which two of Harlan's conditions put him at risk for CKD?", "Diabetes and hypertension", ["Smoking and alcohol", "Cough and fever", "Orthopnea and age"], "Diabetes and hypertension are the two leading causes of CKD. Fifteen years of diabetes and 30 years of hypertension put Harlan at high risk.")
            ]
          }),
          S(63, "Case: Harlan, part 2", {
            why: "<p>He is in respiratory distress: <b>O2 sat 90%, T 102.3, RR 22, HR 103, BP 98/62</b>. Fever, tachycardia, tachypnea and soft BP mean <b>sepsis</b>, probably from <b>pneumonia</b>.</p>",
            q: [
              Q("Harlan has T 102.3, HR 103, RR 22 and BP 98/62 with a productive cough. What is the concern?", "Sepsis from pneumonia", ["Simple viral cold", "Panic attack", "Alcohol withdrawal only"], "Fever, tachycardia, tachypnea and low BP with a productive cough meet sepsis criteria from a likely pneumonia. The low BP threatens kidney perfusion too.")
            ]
          }),
          S(64, "Case: Harlan, exam", {
            why: "<p><b>Dry mucosa</b> but also <b>JVD, bilateral rales, a 3/6 murmur and leg edema</b>: he is septic and may also be in <b>heart failure</b>. Telangiectasias plus daily drinking hint at <b>liver disease</b>.</p>",
            q: [
              Q("Which of Harlan's exam findings suggests heart failure?", "JVD, bilateral rales and leg edema", ["Dry oral mucosa", "PERRLA", "Bowel sounds present"], "Raised JVD, bilateral crackles and leg edema all show fluid backing up from a failing heart. Dry mucosa points the other way, to dehydration from fever."),
              Q("What do Harlan's telangiectasias plus 3-4 drinks a day suggest?", "Possible liver disease", ["Lupus", "Hereditary hemorrhagic telangiectasia only", "Vitamin C excess"], "Heavy daily alcohol plus spider telangiectasias suggest cirrhosis, because the damaged liver cannot clear estrogen, which dilates small vessels (standard teaching). That matters because liver disease also affects kidney perfusion.")
            ]
          }),
          S(65, "Case: Harlan, ER work-up", {
            html: "<ul><li>You are the ER PA. What work-up will you order? <b>CBC with differential, BMP (BUN, creatinine, K, bicarbonate), urinalysis with urine sodium and creatinine, lactate, blood and sputum cultures, procalcitonin, chest x-ray, BNP, troponin, ECG, LFTs and an echo; a renal ultrasound if creatinine is high</b></li></ul>" + NOTE,
            why: "<p>Work up <b>sepsis</b> (CBC, lactate, cultures, CXR), the <b>kidneys</b> (BMP, UA, urine sodium, renal ultrasound) and the <b>heart</b> (BNP, troponin, ECG, echo) (standard teaching).</p>",
            q: [
              Q("Which test helps decide whether Harlan's dyspnea is from heart failure?", "BNP", ["Lipase", "TSH", "Hemoglobin A1c"], "BNP is released when the ventricles are stretched by volume or pressure. A high BNP supports heart failure as the cause of his dyspnea (standard teaching)."),
              Q("Which lab helps judge how severe Harlan's sepsis is?", "Serum lactate", ["Serum amylase", "Uric acid", "Vitamin D level"], "Lactate rises when tissues are poorly perfused and switch to anaerobic metabolism. A high lactate shows how severe his sepsis is and guides fluid resuscitation (standard teaching)."),
              Q("Which imaging test should be ordered for Harlan's cough, fever and rales?", "Chest x-ray", ["Renal biopsy", "Brain MRI", "Knee x-ray"], "Cough, fever and rales could be pneumonia, pulmonary edema or both. A chest x-ray looks for an infiltrate and for signs of fluid overload (standard teaching).")
            ]
          })
        ],
        review: [
          Q("A post-op patient on ketorolac doubles his creatinine in a day with no other cause. What is the first step?", "Stop the NSAID", ["Start an ACE inhibitor", "Give IV contrast", "Order a kidney biopsy"], "Ketorolac is an NSAID that blocks prostaglandins and constricts the afferent arteriole, cutting GFR. Stopping it is the first step, and adding contrast or an ACE inhibitor would worsen the injury."),
          Q("An 82-year-old is orthostatic after 500 mL of blood loss and his creatinine is rising. What type of AKI is most likely?", "Pre-renal", ["Post-renal", "Glomerulonephritis", "Acute interstitial nephritis"], "Losing 500 mL of blood and being orthostatic means low circulating volume, so the kidneys are underperfused. That is pre-renal AKI, which reverses with volume if caught early."),
          Q("A septic patient with diabetes and HTN has a high creatinine. Which imaging rules out obstruction?", "Renal ultrasound", ["CT with IV contrast", "Gadolinium MRI", "Nuclear stress test"], "An ultrasound shows hydronephrosis if urine is backed up, with no contrast to injure the kidney further. CT with contrast or gadolinium MRI would add risk in AKI (standard teaching)."),
          Q("Which HD access is the first choice for a patient who will start dialysis in 6 months?", "AV fistula", ["Tunneled catheter", "Synthetic graft placed the day before", "Femoral line"], "A fistula has the fewest infections and clots and the lowest cost, but it takes months to mature. With 6 months' notice, there is time to create one so it is ready when dialysis starts.")
        ]
      }
    ]
  });
})();
