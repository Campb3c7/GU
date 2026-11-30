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
              Q("At what stage do the complications of CKD usually begin to show?", "Late stage 3", ["Stage 1", "Stage 2", "Only at stage 5"], "The slide says complications begin in late stage III and worsen in IV and V."),
              Q("Which is one of the four drivers of CKD complications on the slide?", "A pro-inflammatory state from uremia", ["Excess erythropoietin", "Low blood pressure", "Too much vitamin D"], "Uremia is pro-inflammatory, alongside electrolyte problems, vascular stress and waste build-up.")
            ]
          }),
          S(3, "CV effects of uremic syndrome", {
            why: "<p>Uremic patients have <b>3.5×</b> the CVD death rate, and <b>CAD causes or contributes to over 50%</b> of CKD deaths. Why: severe CAD from inflammation, high triglycerides and vascular stress; many comorbidities; and our <b>reluctance to fully work up and treat</b> these patients.</p>",
            q: [
              Q("How much higher is cardiovascular mortality in uremic patients than in controls?", "3.5 times", ["Equal", "1.2 times", "50 times"], "The slide gives 3.5× the CVD mortality."),
              Q("CAD causes or contributes to what share of deaths in CKD?", "More than 50%", ["About 5%", "About 20%", "Almost none"], "Heart disease is the main killer in CKD."),
              Q("Which reason for heavy CAD in CKD is about clinicians, not biology?", "Reluctance to investigate and fully treat these patients", ["Hypertriglyceridemia", "Vascular stress", "Pro-inflammatory state"], "The slide lists our own reluctance to work up these difficult patients.")
            ]
          }),
          S(4, "CVD and uremia: heart disease", {
            why: "<p>Coronaries <b>re-stenose fast</b>. <b>Secondary hyperparathyroidism</b> causes <b>metastatic calcification of valves and pericardium</b>. <b>Anemia</b> raises cardiac workload, and <b>hemodialysis</b> adds its own CV stress.</p>",
            q: [
              Q("What causes calcification of the heart valves in CKD?", "Secondary hyperparathyroidism", ["Hypokalemia", "Excess EPO", "Low triglycerides"], "High PTH and phosphate deposit calcium in valves and pericardium."),
              Q("How does chronic anemia hurt the CKD heart?", "It increases cardiac workload", ["It lowers heart rate", "It prevents CAD", "It calcifies the valves"], "The heart pumps harder to deliver oxygen with less hemoglobin.")
            ]
          }),
          S(5, "Uremic pericarditis", {
            html: "<ul><li>Pericardial effusion and pericarditis: the buildup of metabolic toxins causes an inflammation of the pericardium and an accumulation of pericardial fluid.</li><li>Signs and symptoms:</li><li>Evidence of fluid overload</li><li>Chest pain, what type? <b>Pleuritic and positional: sharp, worse lying flat and with a deep breath, better sitting up and leaning forward</b></li><li>Fever</li><li>Friction rub</li></ul>" + NOTE,
            why: "<p>Uremic toxins inflame the pericardium. Look for <b>fluid overload, pleuritic positional chest pain, fever and a friction rub</b>. Uremic pericarditis is an indication for urgent dialysis (standard teaching).</p>",
            q: [
              Q("What kind of chest pain does uremic pericarditis cause?", "Sharp, pleuritic, better leaning forward", ["Pressure on exertion relieved by rest", "Tearing pain to the back", "Burning after meals"], "Pericardial pain is pleuritic and positional (standard teaching)."),
              Q("Which exam finding suggests uremic pericarditis?", "Friction rub", ["Opening snap", "S4 gallop only", "Carotid bruit"], "An inflamed pericardium rubs, which is on the slide's list."),
              Q("What causes uremic pericarditis?", "Buildup of metabolic toxins", ["Viral infection only", "Myocardial infarction", "Too much dialysis"], "The slide says retained toxins inflame the pericardium.")
            ]
          }),
          S(6, "Why HF happens so easily in CKD", {
            why: "<p>HF comes from <b>uremic enzyme dysfunction</b>, <b>accelerated CAD</b>, <b>LVH or dilation</b>, <b>fluid overload</b> with limited excretion (high diuretic doses in IIIb-IV; ESRD needs dialysis), <b>chronic anemia</b>, and the <b>AV shunt</b> of a fistula or graft.</p>",
            q: [
              Q("Which dialysis-related factor adds to heart failure in CKD?", "The AV shunt of a fistula or graft", ["The PD catheter", "Iron supplements", "Phosphate binders"], "A fistula shunts blood and raises cardiac output demand."),
              Q("How is fluid overload improved in an ESRD patient?", "Dialysis", ["Higher oral fluid intake", "Stopping all diuretics", "Salt tablets"], "The slide says ESRD patients must be dialyzed for improvement.")
            ]
          }),
          S(7, "Managing HF in uremia", {
            why: "<p>Use <b>ACEi/ARB and diuretics</b>, best managed by an experienced clinician. Check <b>K and creatinine</b> after any new drug or dose change, expect to need <b>higher diuretic doses</b>, and watch for <b>toxicity of renally cleared drugs</b>.</p>",
            q: [
              Q("What should be monitored after starting an ACE inhibitor in a CKD patient with HF?", "Potassium and creatinine", ["Liver enzymes only", "TSH", "Lipase"], "ACEi/ARBs can raise K and creatinine."),
              Q("How do diuretic doses in CKD compare with doses in normal kidney function?", "Higher doses are needed", ["Lower doses are needed", "Doses are the same", "Diuretics never work"], "Less filtered drug reaches the tubule, so higher doses are needed.")
            ]
          })
        ],
        review: [
          Q("A dialysis patient has fever, sharp chest pain that eases when he leans forward and a scratchy sound at the left sternal border. What is it?", "Uremic pericarditis", ["Acute MI", "Aortic dissection", "Pulmonary embolism"], "Pleuritic positional pain, fever and a rub in uremia point to pericarditis."),
          Q("What is the leading cause of death in people with CKD?", "Cardiovascular disease", ["Infection", "Cancer", "Hyperkalemia"], "CAD causes or contributes to over half of CKD deaths."),
          Q("A stage 4 CKD patient with HF starts an ARB. Which follow-up is most important?", "Recheck K and creatinine", ["Check a lipid panel in a year", "Order an echo weekly", "Stop the diuretic"], "The slide says monitor K and Cr after any new drug or dose change."),
          Q("Why do coronaries in CKD patients keep re-narrowing after stenting?", "Uremia speeds and repeats coronary stenosis", ["CKD protects against CAD", "Low triglycerides", "Excess EPO"], "The slide notes accelerated and recurrent coronary stenosis.")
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
              Q("Which taste change is typical of uremia?", "Metallic taste", ["Loss of sweet taste only", "Sweet taste", "No change"], "A metallic taste is on the slide's GI list."),
              Q("Why do uremic patients bleed from the GI tract?", "Gastritis and PUD plus platelet dysfunction", ["Thrombocytosis", "Too much vitamin K", "Esophageal varices from CKD"], "Ulcers bleed and uremic platelets don't stick well."),
              Q("Why do uremic patients lose weight?", "Poor intake and catabolism", ["Hyperthyroidism", "Diarrhea from dialysis", "Excess insulin"], "Anorexia and nausea cut intake while uremia is catabolic.")
            ]
          })
        ],
        review: [
          Q("A stage 5 CKD patient has nausea, a metallic taste and has lost 5 kg. What explains this?", "GI effects of uremia", ["Gastric cancer until proven otherwise", "Celiac disease", "Hyperthyroidism"], "Nausea, anorexia, metallic taste and weight loss are classic uremic GI effects."),
          Q("A uremic patient has melena. Which two problems on the slide set this up?", "Gastritis/PUD and platelet dysfunction", ["Varices and thrombocytosis", "Diverticula and polyps", "Hemorrhoids and constipation"], "The slide lists both under GI bleeding.")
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
              Q("Which exam change is an early CNS effect of uremia?", "Decreased reflexes and vibratory sense", ["Hyperreflexia with clonus", "Papilledema", "Positive Babinski"], "Reduced DTRs and vibration sense are on the early list."),
              Q("Why are early uremic patients more likely to fall?", "Disequilibrium from reduced reflexes and vibration sense", ["Seizures", "Hypercalcemia", "Excess EPO"], "Loss of position and vibration sense causes disequilibrium.")
            ]
          }),
          S(10, "CNS effects: late, and neuropathy", {
            why: "<p>Late: <b>irritability, asterixis, lethargy</b>, <b>encephalopathy</b> and <b>seizures</b>. Peripheral neuropathy gives <b>stocking-glove paresthesias, restless legs and foot drop</b>; autonomic neuropathy can occur too.</p>",
            q: [
              Q("Which flapping tremor is a late sign of uremia?", "Asterixis", ["Intention tremor", "Pill-rolling tremor", "Essential tremor"], "Asterixis is on the late CNS list."),
              Q("What pattern does uremic peripheral neuropathy follow?", "Stocking-glove", ["Single dermatome", "Face only", "Proximal muscles first"], "The slide describes stocking/glove paresthesias."),
              Q("Which sleep-related leg symptom comes from uremic neuropathy?", "Restless legs", ["Night sweats", "Sleep apnea", "Narcolepsy"], "Restless legs is on the slide's neuropathy list.")
            ]
          })
        ],
        review: [
          Q("A stage 5 CKD patient becomes lethargic and confused and has a flapping tremor of the outstretched hands. What is happening?", "Uremic encephalopathy", ["Stroke", "Parkinson disease", "Hypoglycemia only"], "Asterixis, lethargy and confusion are late CNS effects of uremia."),
          Q("Which is an EARLY rather than late CNS effect of CKD?", "Insomnia and memory problems", ["Seizures", "Frank encephalopathy", "Asterixis"], "Sleep and memory problems come early; seizures and encephalopathy come late."),
          Q("A CKD patient trips because he can't lift the front of his foot. What is this?", "Foot drop from uremic neuropathy", ["Gout", "Stroke until proven otherwise", "Plantar fasciitis"], "Foot drop is part of uremic peripheral neuropathy.")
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
              Q("Why are hepcidin levels high in CKD?", "Reduced renal clearance and inflammation", ["Too much EPO", "Iron deficiency raises it", "Dialysis makes it"], "The diagram shows inflammation raising hepcidin and reduced renal clearance keeping it high."),
              Q("What does hepcidin do to iron?", "Blocks gut absorption and traps iron in macrophages", ["Increases gut absorption", "Stores iron in the kidney", "Turns iron into EPO"], "Hepcidin locks iron away so the marrow can't use it.")
            ]
          }),
          S(12, "Three anemias of uremia", {
            html: "<ul><li>Anemia: three types are common in uremia</li><li>1. <b>Low EPO (hypoproliferative, normocytic) anemia</b></li><li>2. <b>Iron deficiency anemia</b></li><li>3. <b>Anemia of chronic disease (inflammation, hepcidin)</b></li><li>Treatment includes possible Fe supplement, recombinant erythropoietin or darbepoetin to a goal of what? <b>Hgb about 10-11 g/dL (start under 10, keep under 11)</b></li></ul>" + NOTE,
            why: "<p>Three anemias: <b>EPO deficiency, iron deficiency, and anemia of chronic inflammation</b>. Treat with iron and an ESA to a goal of <b>Hgb 10-11</b> (slide 16 gives the numbers).</p>",
            q: [
              Q("Which three anemias are common in uremia?", "EPO deficiency, iron deficiency and anemia of chronic disease", ["B12, folate and sickle cell", "Hemolytic, aplastic and sideroblastic", "Thalassemia, lead and B12"], "These match the mechanisms on the next slide (standard teaching)."),
              Q("What hemoglobin goal is used when treating CKD anemia with an ESA?", "About 10-11 g/dL", ["14-16 g/dL", "Over 13 g/dL", "7-8 g/dL"], "ESAs start under 10 and the dose is cut to keep Hgb under 11.")
            ]
          }),
          S(13, "Multiple mechanisms of anemia in CKD", {
            why: "<p>Mechanisms: <b>low EPO</b>; <b>high hepcidin</b> (iron sequestered in macrophages, iron-restricted erythropoiesis, EPO resistance); <b>true iron deficiency</b> from blood loss and poor oral absorption; <b>cytokine suppression</b>; and <b>shortened RBC lifespan</b>.</p>",
            q: [
              Q("Why is oral iron absorbed poorly in CKD?", "Hepcidin blocks absorption", ["Phosphate binders always block it", "No stomach acid", "Low vitamin D"], "The slide says hepcidin decreases oral iron absorption."),
              Q("What does high hepcidin do to the response to EPO?", "Causes EPO resistance", ["Makes EPO work better", "Has no effect", "Replaces EPO"], "Iron-restricted erythropoiesis blunts the response to EPO."),
              Q("What happens to red cell lifespan in CKD?", "It is shortened", ["It is lengthened", "It is unchanged", "Cells never leave the marrow"], "Shortened RBC lifespan is on the slide's list.")
            ]
          }),
          S(14, "Treatment of anemia in CKD", {
            why: "<p><b>ESAs</b> replace the missing EPO and cause pulsatile erythropoiesis with a <b>high iron demand</b>. <b>Iron</b> overcomes hepcidin resistance and <b>reduces ESA resistance</b>, so check iron whenever an ESA is given.</p>",
            q: [
              Q("Why must iron be monitored whenever an ESA is given?", "ESAs create a high demand for iron", ["ESAs cause iron overload", "Iron blocks ESAs", "ESAs are made of iron"], "ESA-driven red cell production uses up iron fast."),
              Q("How does iron supplementation help a patient on an ESA?", "It lowers resistance to the ESA", ["It replaces the ESA", "It lowers hepcidin production in the liver to zero", "It raises blood pressure"], "Iron overcomes hepcidin-mediated resistance so the ESA works.")
            ]
          }),
          S(15, "ESAs: the drugs", {
            why: "<p><b>Epoetin alfa (Epogen, Procrit)</b> and <b>darbepoetin alfa (Aranesp)</b>. Used most often for CKD/ESRD anemia, usually <b>3× weekly, 50-100 units/kg IV (preferred) or SQ</b>, often at the end of hemodialysis.</p>",
            q: [
              Q("What is the generic name of Aranesp?", "Darbepoetin alfa", ["Epoetin alfa", "Ferrous sulfate", "Cinacalcet"], "Aranesp is darbepoetin alfa."),
              Q("Which two brand names belong to epoetin alfa?", "Epogen and Procrit", ["Aranesp and Sensipar", "Renvela and Renagel", "Zemplar and Hectorol"], "Epoetin alfa is sold as Epogen and Procrit."),
              Q("When is an ESA conveniently given to a hemodialysis patient?", "At the end of the dialysis session", ["Before breakfast at home", "Only during a hospital admission", "Once a year"], "IV access is already in place at the end of HD.")
            ]
          }),
          S(16, "ESAs: when to start and stop", {
            why: "<p>Start an ESA after ruling out other anemias once <b>Hgb is below 10</b>. <b>Reduce the dose to keep Hgb under 11</b> (thrombosis risk). Check <b>Hgb weekly</b> and <b>iron studies</b> before and during treatment.</p>",
            q: [
              Q("Below what hemoglobin is an ESA started in CKD?", "10 g/dL", ["13 g/dL", "12 g/dL", "6 g/dL"], "The slide starts ESAs when Hgb falls below 10."),
              Q("Why is the ESA dose cut to keep Hgb under 11?", "Higher Hgb raises thrombosis risk", ["Higher Hgb causes iron deficiency", "Above 11 the ESA stops working", "It saves money only"], "The slide links Hgb over 11 to thrombosis."),
              Q("How often is hemoglobin checked on an ESA?", "Weekly", ["Yearly", "Every 6 months", "Never"], "The slide says monitor Hgb weekly.")
            ]
          }),
          S(17, "ESA boxed warning", {
            why: "<p><b>BBW:</b> targeting <b>Hgb ≥ 11</b> raised <b>death, serious CV events and stroke</b>. Use the lowest dose that avoids transfusion and raise Hgb <b>slowly</b>. A second BBW: <b>cancer progression or recurrence and shorter survival</b> in patients with cancer.</p>",
            q: [
              Q("What does the ESA boxed warning say about targeting Hgb of 11 or more in CKD?", "More death, serious CV events and stroke", ["Better survival", "Fewer transfusions with no risk", "Less stroke"], "Higher targets raised death, CV events and stroke."),
              Q("What is the second ESA boxed warning, for patients with cancer?", "Tumor progression or recurrence and shorter survival", ["Hair loss", "Hepatotoxicity", "Hypoglycemia"], "ESAs carry a BBW for cancer progression and shortened survival."),
              Q("What rate of Hgb rise is safest on an ESA?", "Slow", ["As fast as possible", "Doubling in a week", "Rate doesn't matter"], "A fast rise also raises thrombosis risk, so go slow.")
            ]
          }),
          S(18, "ESA adverse reactions", {
            why: "<p>ESAs <b>raise BP</b>: use with caution in hypertension and <b>contraindicated in hypertensive urgency</b> until BP is controlled. They also raise <b>seizure</b> risk.</p>",
            q: [
              Q("A CKD patient with BP 196/118 and no organ damage needs anemia treatment. When can the ESA start?", "After the BP is controlled", ["Right now at a double dose", "Never in CKD", "Only if Hgb is above 12"], "ESAs raise BP and are contraindicated until hypertensive urgency is controlled."),
              Q("Which neurologic risk does an ESA carry?", "Seizures", ["Stroke protection", "Peripheral neuropathy cure", "Migraine relief"], "The slide warns of increased seizure risk.")
            ]
          }),
          S(19, "Uremic bleeding", {
            why: "<p>Uremic bleeding is from <b>platelet dysfunction</b>, not low platelets: <b>high BUN</b> impairs <b>adhesion and aggregation</b>. Platelet counts fall only mildly to moderately.</p>",
            q: [
              Q("What is the main cause of bleeding in uremia?", "Platelet dysfunction from high BUN", ["Severe thrombocytopenia", "Vitamin K deficiency", "Hemophilia"], "Urea impairs platelet adhesion and aggregation."),
              Q("What happens to the platelet count in late-stage CKD?", "Mild to moderate decrease", ["Severe drop below 10,000", "Marked rise", "No change ever"], "The count dips a little, but function is the real problem.")
            ]
          })
        ],
        review: [
          Q("A hemodialysis patient has Hgb 9.2 g/dL and normal iron studies after other causes are excluded. What is the next step?", "Start an ESA such as epoetin alfa (Epogen)", ["Transfuse to Hgb 14", "Start oral B12", "Observe until Hgb is 6"], "ESAs start when Hgb is under 10 after other causes are ruled out."),
          Q("A patient on darbepoetin (Aranesp) now has Hgb 11.8 g/dL. What should you do?", "Reduce the ESA dose", ["Increase the dose", "Add a second ESA", "Keep the dose the same"], "Hgb is kept under 11 because of thrombosis, stroke and death risk."),
          Q("Why does a uremic patient bleed for a long time after a minor cut despite a near-normal platelet count?", "Urea impairs platelet function", ["Factor VIII deficiency", "Too much iron", "ESA side effect"], "Uremic bleeding is a platelet function problem."),
          Q("A patient on epoetin alfa stops responding to it. What should be checked first?", "Iron studies", ["Thyroid antibodies", "Lipase", "Urine culture"], "Iron deficiency is the classic cause of ESA resistance.")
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
              Q("What is the fetal death rate in women with ESRD who become pregnant?", "About 50%", ["About 1%", "About 10%", "Almost 100%"], "The slide gives fetal death in 50%."),
              Q("Which hormone change causes impotence in men with uremia?", "Low testosterone", ["High testosterone", "High estrogen only", "Low cortisol"], "The slide lists low testosterone with impotence and low libido.")
            ]
          }),
          S(21, "Immune effects of uremia", {
            html: "<ul><li>Patients with CKD have both humoral and cellular immunologic dysfunction.</li><li>Persons with late-stage CKD are considered relatively immunosuppressed.</li><li>What does this mean? <b>More frequent and more severe infections (sepsis is the 2nd cause of death in ESRD), a weaker response to vaccines, so keep vaccines (influenza, pneumococcal, hepatitis B) up to date and treat infections early</b></li></ul>" + NOTE,
            why: "<p>Both <b>humoral and cellular</b> immunity fail, so late CKD is <b>relatively immunosuppressed</b>: more and worse infections and weaker vaccine responses (standard teaching).</p>",
            q: [
              Q("What does 'relatively immunosuppressed' mean for a late-stage CKD patient?", "More and worse infections and weaker vaccine responses", ["They can't get infections", "They should never be vaccinated", "Only fungal infections occur"], "Humoral and cellular dysfunction raises infection risk and blunts vaccines (standard teaching)."),
              Q("Which vaccine is especially important before starting hemodialysis?", "Hepatitis B", ["Yellow fever", "Rabies", "BCG"], "Hemodialysis units carry hepatitis B risk (standard teaching).")
            ]
          }),
          S(22, "Metabolic: insulin and diabetes", {
            why: "<p>Insulin needs can go <b>up</b> (tissue resistance) or <b>down</b> (less renal insulin clearance). Diabetes gets <b>brittle</b> because the kidney no longer makes glucose, so <b>hypoglycemia</b> is more common.</p>",
            q: [
              Q("Why might a diabetic with late CKD need less insulin?", "The kidney clears less insulin", ["Tissues become more sensitive", "Dialysis makes insulin", "The pancreas recovers"], "Reduced renal clearance lets insulin last longer."),
              Q("Why is diabetes more brittle and prone to hypoglycemia in late CKD?", "The kidney no longer makes glucose", ["The liver stops working", "Insulin is filtered faster", "Patients eat more sugar"], "The kidney is a source of gluconeogenesis that is lost.")
            ]
          }),
          S(23, "Metabolic: lipids and thyroid", {
            why: "<p>Uremia brings <b>high triglycerides</b> and <b>accelerated arteriosclerosis</b>. Thyroid tests are hard to read, and <b>hypothyroidism</b> is more common in late CKD.</p>",
            q: [
              Q("Which lipid is typically high in uremia?", "Triglycerides", ["HDL", "Only LDL", "None"], "The slide notes high triglycerides."),
              Q("Which thyroid disorder is more common in late-stage CKD?", "Hypothyroidism", ["Graves disease", "Thyroid storm", "Toxic nodule"], "The slide says hypothyroidism is more common.")
            ]
          }),
          S(24, "Metabolic acidosis", {
            why: "<p>The failing kidney can't excrete acid, so <b>metabolic acidosis</b> worsens. Treat with oral <b>sodium bicarbonate 650 mg two to three times daily with meals</b>; bicarbonate neutralizes acid.</p>",
            q: [
              Q("Which oral drug treats the metabolic acidosis of CKD?", "Sodium bicarbonate", ["Potassium chloride", "Calcium carbonate", "Acetazolamide"], "Bicarbonate tablets neutralize retained acid."),
              Q("What is the usual sodium bicarbonate dose for CKD acidosis?", "650 mg two to three times daily with meals", ["50 mEq IV push daily", "5 g once a week", "10 mg at bedtime"], "The slide gives a 650 mg tablet 2-3 times a day with meals."),
              Q("Why does acidosis worsen as CKD progresses?", "The kidney excretes less acid", ["The lungs stop working", "Patients eat less protein", "Bicarbonate is overproduced"], "Acid excretion falls with nephron loss.")
            ]
          })
        ],
        review: [
          Q("A type 2 diabetic with stage 4 CKD keeps having low sugars on his usual insulin dose. Why?", "Less renal insulin clearance and less kidney glucose production", ["He is eating too much", "His pancreas is recovering", "Insulin resistance has worsened"], "Insulin lasts longer and the kidney no longer makes glucose."),
          Q("A stage 4 CKD patient has a serum bicarbonate of 16. Which treatment fits?", "Oral sodium bicarbonate 650 mg with meals", ["IV insulin", "Furosemide alone", "Kayexalate"], "Oral sodium bicarbonate treats the metabolic acidosis of CKD."),
          Q("A woman on hemodialysis asks about pregnancy. What does the deck say?", "Pregnancy is rare and fetal death occurs in about half", ["Pregnancy is safe and common", "Dialysis improves fertility", "Fetal outcome is the same as the general public"], "Fetal death occurs in 50% of pregnant women with ESRD."),
          Q("A dialysis patient gets pneumonia that turns into sepsis quickly. Which uremic effect explains this?", "Relative immunosuppression", ["Hypercoagulability", "Hyperthyroidism", "Excess EPO"], "Humoral and cellular immunity are impaired in late CKD.")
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
              Q("Which skin symptom of ESRD is often severe enough to cause wounds?", "Pruritus", ["Hair loss", "Hyperhidrosis", "Vitiligo"], "Severe itching leads to excoriations."),
              Q("What skin color is typical in ESRD?", "Yellowish", ["Bronze", "Bright red", "Blue"], "The slide lists yellowish skin."),
              Q("Which nail finding is described in ESRD?", "Brown discoloration of the distal nail bed", ["Spoon nails only", "Clubbing", "Pitting from psoriasis"], "The slide lists brown distal nail beds, splinter hemorrhages or pale nails.")
            ]
          })
        ],
        review: [
          Q("A dialysis patient has yellowish skin covered in scratch marks. What is the cause?", "Uremic pruritus", ["Scabies until proven otherwise", "Liver failure", "Contact dermatitis"], "Yellowish skin and severe itching are uremic skin changes."),
          Q("A patient's nails show a brown band at the tip and pale near the cuticle. Which disease fits?", "ESRD", ["Psoriasis", "Iron deficiency only", "Hypothyroidism"], "Brown distal nail beds are described in ESRD.")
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
              Q("Which contrast agent causes nephrogenic systemic fibrosis?", "Gadolinium", ["Iodinated CT contrast", "Barium", "Technetium"], "NSF follows gadolinium-based MRI contrast in CKD."),
              Q("Why was 'nephrogenic fibrosing dermopathy' renamed nephrogenic SYSTEMIC fibrosis?", "Deeper organs like muscle, lungs and heart can also scar", ["It only affects the kidney", "It is caused by a virus", "It is reversible"], "Fibrosis reaches muscle, fascia, lungs and heart.")
            ]
          }),
          S(27, "NSF: what it looks like", {
            why: "<p><b>Symmetric, bilateral, indurated papules, plaques or nodules</b>, starting at the <b>ankles, lower legs, feet and hands</b> and moving <b>proximally</b>. The <b>head is spared</b>. Often preceded by <b>edema</b> and mistaken for <b>cellulitis</b>.</p>",
            q: [
              Q("Where do NSF lesions usually start?", "Ankles, lower legs, feet and hands", ["Face", "Trunk", "Scalp"], "Lesions start distally and move proximally."),
              Q("Which body area does NSF spare?", "The head", ["The hands", "The thighs", "The forearms"], "The slide says the head is spared."),
              Q("What is NSF often misdiagnosed as at first?", "Cellulitis", ["Psoriasis", "Melanoma", "Shingles"], "Early edema and redness look like cellulitis.")
            ]
          }),
          S(28, "NSF photo 1", {
            pic: "<ul><li>Photo: both lower legs with symmetric, thickened, woody skin with a cobblestone or orange-peel (peau d'orange) surface and brownish discoloration.</li></ul>",
            why: "<p>Symmetric woody plaques on both legs: think NSF in a CKD patient who had an MRI with contrast.</p>",
            q: [
              Q("A dialysis patient has thick, woody, orange-peel skin on both shins weeks after an MRI. What is it?", "Nephrogenic systemic fibrosis", ["Pretibial myxedema", "Stasis dermatitis", "Erythema nodosum"], "Symmetric indurated plaques after gadolinium in CKD are NSF.")
            ]
          }),
          S(29, "NSF photo 2", {
            pic: "<ul><li>Photo: hands and forearms with tight, shiny, indurated skin and fixed bent fingers (flexion contractures).</li></ul>",
            why: "<p>Fibrosis over joints causes <b>contractures</b>, which is why NSF can be disabling.</p>",
            q: [
              Q("Why can NSF leave patients unable to straighten their fingers?", "Fibrosis causes joint contractures", ["Gout tophi", "Nerve damage only", "Fractures"], "Hardened skin and fascia over joints cause contractures.")
            ]
          }),
          S(30, "NSF: cause, diagnosis, prevention", {
            why: "<p>Gadolinium abnormally activates <b>fibroblasts and macrophages</b>. Diagnose by <b>skin biopsy</b>; lesions appear <b>weeks to months</b> after exposure. Usually <b>chronic and unremitting, no known treatment</b>. Prevent it: <b>avoid gadolinium with GFR under 30-44</b>; some agents are safer. eGFR is only valid with a <b>stable creatinine</b>.</p>",
            q: [
              Q("How is NSF diagnosed?", "Skin biopsy", ["Serum gadolinium level", "Chest x-ray", "Urinalysis"], "The slide says diagnosis is by skin biopsy."),
              Q("What is the treatment for NSF?", "There is no known treatment", ["High-dose steroids cure it", "Dialysis reverses it", "Antibiotics"], "NSF is chronic and unremitting with no known treatment."),
              Q("Below what GFR should gadolinium be avoided?", "About 30-44 mL/min", ["90 mL/min", "120 mL/min", "Only below 5 mL/min"], "The slide advises avoiding gadolinium with GFR under 30-44."),
              Q("When can GFR be estimated from serum creatinine?", "Only when creatinine is stable", ["Only during AKI", "Any time", "Only after dialysis"], "The speaker notes stress that eGFR needs a stable creatinine.")
            ]
          })
        ],
        review: [
          Q("A patient with eGFR 22 needs an MRI of the brain. What is the safest approach?", "Avoid gadolinium if possible", ["Give double-dose gadolinium", "Use gadolinium and dialyze a week later", "Give iodinated contrast instead in the MRI"], "Gadolinium in GFR under 30-44 risks NSF, which has no treatment."),
          Q("Two months after a contrast MRI, a dialysis patient has symmetric hard plaques on both legs and hands; the face is normal. What confirms the diagnosis?", "Skin biopsy", ["Blood cultures", "Doppler ultrasound", "ANA"], "NSF is diagnosed by biopsy of the lesions."),
          Q("What is the mechanism of NSF?", "Gadolinium activates fibroblasts and macrophages", ["Immune complexes in the skin", "Bacterial infection", "Calcium deposits"], "The slide says GBCAs abnormally activate fibroblasts and macrophages."),
          Q("Why might NSF be treated as cellulitis at first?", "It often starts with edema and redness", ["It causes fever and pus", "It responds to antibiotics", "It is unilateral"], "Edema precedes the plaques and mimics cellulitis.")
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
              Q("In CKD, what happens to serum phosphate and calcium?", "Phosphate rises, calcium falls", ["Both rise", "Both fall", "Phosphate falls, calcium rises"], "The kidney excretes calcium in place of phosphorus."),
              Q("What stimulates PTH release in CKD?", "Low calcium and high phosphate", ["High calcium", "Low phosphate", "High vitamin D"], "Low calcium and high phosphate both drive PTH."),
              Q("Where does PTH get calcium from to keep serum levels normal?", "Bone", ["Muscle", "Liver", "Spleen"], "PTH mobilizes calcium from bone.")
            ]
          }),
          S(32, "Secondary hyperparathyroidism", {
            why: "<p>Constant stimulation makes the parathyroids <b>hyperplastic</b>, but they still can't keep calcium up. The kidney also makes too little <b>1,25-dihydroxy vitamin D (calcitriol)</b>, so <b>gut calcium absorption falls</b>.</p>",
            q: [
              Q("What happens to the parathyroid glands under constant stimulation in CKD?", "They become hyperplastic", ["They atrophy", "They become malignant", "They stop making PTH"], "Chronic stimulation enlarges the glands."),
              Q("Why does gut calcium absorption fall in CKD?", "The kidney makes too little active vitamin D", ["Phosphate binders", "Too much PTH", "Low stomach acid"], "The failing kidney can't make di-hydroxylated vitamin D.")
            ]
          }),
          S(33, "Renal osteodystrophy", {
            why: "<p>Demineralized bones: <b>bone pain and osteomalacia</b>, <b>spontaneous fractures</b> (adynamic bone disease), <b>muscle weakness</b>, <b>metastatic calcification</b> of valves and vessels, and a weaker immune system.</p>",
            q: [
              Q("What is the bone disease of CKD called?", "Renal osteodystrophy", ["Osteogenesis imperfecta", "Paget disease", "Osteopetrosis"], "CKD bone demineralization is renal osteodystrophy."),
              Q("What causes spontaneous fractures in renal osteodystrophy?", "Loss of bone turnover (adynamic bone)", ["Too much bone formation", "Hypercalcemia", "Excess vitamin D"], "The slide calls it adynamic bone disease."),
              Q("Where does metastatic calcification occur in renal osteodystrophy?", "Heart valves and blood vessels", ["Only the kidneys", "The lens of the eye only", "Hair follicles"], "The slide lists valves and vessels.")
            ]
          }),
          S(34, "Secondary HPT labs", {
            why: "<p><b>Low calcium</b> (correct for albumin) and <b>low ionized calcium</b>, <b>high PTH</b>, <b>phosphate above 5.5</b>.</p>",
            q: [
              Q("Which lab pattern fits secondary hyperparathyroidism of CKD?", "Low calcium, high phosphate, high PTH", ["High calcium, low phosphate, high PTH", "Low calcium, low phosphate, low PTH", "High calcium, high phosphate, low PTH"], "Low Ca and high phosphate drive high PTH."),
              Q("Above what phosphate level is hyperphosphatemia listed in secondary HPT?", "5.5 mg/dL", ["2.5 mg/dL", "3.5 mg/dL", "10 mg/dL"], "The slide lists phosphate over 5.5."),
              Q("What must be done before reading a low total calcium in CKD?", "Correct it for albumin", ["Correct it for sodium", "Repeat it after a meal", "Ignore it if PTH is high"], "Low albumin lowers total calcium, so correct it.")
            ]
          }),
          S(35, "Low-phosphate diet", {
            why: "<p>Cut dietary phosphate starting in <b>late stage IIIb</b>. High-phosphate foods: <b>beer, cola, Dr Pepper, canned teas, milk, cocoa</b>; <b>cheese, pudding, cream soup, yogurt</b> (Greek is okay); <b>oysters, organ meats, caviar, sardines</b>; <b>pizza, chocolate, caramels</b>.</p>",
            q: [
              Q("When is dietary phosphate restriction started in CKD?", "Late stage IIIb", ["Stage 1", "Only after transplant", "Never"], "The slide starts restriction in late stage IIIb."),
              Q("Which drink is high in phosphate and should be limited in CKD?", "Cola", ["Water", "Black coffee", "Apple juice"], "Colas are on the high-phosphate list."),
              Q("Which yogurt does the deck say is okay on a low-phosphate diet?", "Greek yogurt", ["Frozen yogurt", "Drinkable yogurt", "Chocolate yogurt"], "The slide marks Greek yogurt as okay.")
            ]
          }),
          S(36, "Phosphate binders: how they work", {
            why: "<p>If phosphate stays high despite diet, add a <b>phosphate binder</b>, <b>taken with meals</b>, which binds dietary phosphate in the gut so it passes out <b>unabsorbed</b>. Binders are <b>calcium-based</b> or <b>non-calcium</b>.</p>",
            q: [
              Q("When are phosphate binders taken?", "With meals", ["At bedtime", "Once a week", "On an empty stomach"], "They must be in the gut with the food phosphate."),
              Q("How do phosphate binders lower serum phosphate?", "They bind dietary phosphate in the gut so it isn't absorbed", ["They increase urinary phosphate", "They move phosphate into cells", "They block PTH"], "Bound phosphate passes out in the stool.")
            ]
          }),
          S(37, "Phosphate binders: the drugs", {
            why: "<p><b>Calcium acetate (PhosLo</b>, Eliphos, Phoslyra, Calphron): 667 mg three times daily with meals, <b>contains calcium</b>. Non-calcium: <b>sevelamer (Renvela, Renagel)</b>, <b>lanthanum (Fosrenol)</b> (chewable, crushable) and <b>sucroferric oxyhydroxide (Velphoro)</b>.</p>",
            q: [
              Q("What is the generic name of PhosLo?", "Calcium acetate", ["Sevelamer", "Lanthanum carbonate", "Cinacalcet"], "PhosLo is calcium acetate."),
              Q("What is the generic name of Renvela and Renagel?", "Sevelamer", ["Calcium acetate", "Calcitriol", "Paricalcitol"], "Renvela and Renagel are sevelamer."),
              Q("What is the brand name of lanthanum?", "Fosrenol", ["Zemplar", "Sensipar", "Rocaltrol"], "Lanthanum is sold as Fosrenol."),
              Q("Which phosphate binder contains calcium?", "Calcium acetate (PhosLo)", ["Sevelamer (Renvela)", "Lanthanum (Fosrenol)", "Sucroferric oxyhydroxide (Velphoro)"], "Calcium acetate is the calcium-based binder on the slide.")
            ]
          })
        ],
        review: [
          Q("A dialysis patient has phosphate 7.2, calcium 9.9 and vascular calcifications on x-ray. Which binder is best?", "Sevelamer (Renvela)", ["Calcium acetate (PhosLo)", "Calcium carbonate", "Calcitriol (Rocaltrol)"], "A non-calcium binder avoids adding calcium to a patient already calcifying (standard teaching)."),
          Q("A patient with secondary HPT has trouble swallowing large pills. Which phosphate binder can be chewed?", "Lanthanum (Fosrenol)", ["Sevelamer (Renagel)", "Cinacalcet (Sensipar)", "Calcitriol (Rocaltrol)"], "The slide says lanthanum is chewable and crushable."),
          Q("A stage 4 CKD patient has bone pain, muscle weakness and a fracture after minor trauma. What is the likely diagnosis?", "Renal osteodystrophy", ["Primary hyperparathyroidism", "Multiple myeloma", "Osteoarthritis"], "These are the features of renal osteodystrophy."),
          Q("What is the first step for high phosphate in late stage IIIb CKD?", "Restrict dietary phosphate", ["Parathyroidectomy", "Start cinacalcet", "Start dialysis"], "Diet comes first, then binders if phosphate stays high.")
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
              Q("What is the generic name of Rayaldee?", "Calcifediol", ["Calcitriol", "Paricalcitol", "Doxercalciferol"], "Rayaldee is extended-release calcifediol."),
              Q("Which CKD stages is Rayaldee (calcifediol) approved for?", "Stages 3 and 4, not ESRD", ["Only ESRD on dialysis", "Stage 1 only", "All stages including transplant"], "The slide limits Rayaldee to CKD III-IV."),
              Q("What kind of drug is Rayaldee?", "An extended-release vitamin D3 prohormone", ["A calcimimetic", "A phosphate binder", "An ESA"], "Calcifediol is a prohormone of vitamin D3.")
            ]
          }),
          S(39, "Vitamin D analogs", {
            why: "<p><b>Calcitriol (Rocaltrol)</b>: the <b>potent active</b> form of vitamin D. <b>Doxercalciferol (Hectorol)</b>: synthetic, must be <b>activated by the liver</b>. <b>Paricalcitol (Zemplar)</b>: synthetic, <b>selective for the parathyroid</b> with less effect on gut and bone. All oral or IV.</p>",
            q: [
              Q("What is the generic name of Rocaltrol?", "Calcitriol", ["Calcifediol", "Cinacalcet", "Calcium acetate"], "Rocaltrol is calcitriol."),
              Q("Which vitamin D analog selectively targets the parathyroid gland?", "Paricalcitol (Zemplar)", ["Calcitriol (Rocaltrol)", "Doxercalciferol (Hectorol)", "Calcifediol (Rayaldee)"], "Zemplar acts mainly on the parathyroid with less gut and bone effect."),
              Q("Which vitamin D analog must be activated by the liver?", "Doxercalciferol (Hectorol)", ["Calcitriol (Rocaltrol)", "Paricalcitol (Zemplar)", "Cinacalcet (Sensipar)"], "Doxercalciferol is a prodrug the liver activates."),
              Q("Why does calcitriol (Rocaltrol) work even with no kidney function?", "It is already the active form", ["It is activated by the kidney", "It is a phosphate binder", "It blocks the calcium receptor"], "Calcitriol is the active metabolite, so it skips kidney activation.")
            ]
          }),
          S(40, "Cinacalcet (Sensipar)", {
            why: "<p><b>Cinacalcet (Sensipar)</b> is a <b>calcimimetic</b>: it makes the parathyroid <b>calcium-sensing receptors more sensitive</b>, so PTH falls. It is reserved for <b>HD patients with persistent secondary HPT</b> despite other treatment.</p>",
            q: [
              Q("What is the generic name of Sensipar?", "Cinacalcet", ["Calcitriol", "Sevelamer", "Paricalcitol"], "Sensipar is cinacalcet."),
              Q("How does cinacalcet (Sensipar) lower PTH?", "It sensitizes the parathyroid calcium receptor", ["It binds dietary phosphate", "It replaces active vitamin D", "It destroys parathyroid tissue"], "As a calcimimetic it makes the gland think calcium is higher."),
              Q("Who is cinacalcet (Sensipar) reserved for?", "Hemodialysis patients with persistent secondary HPT", ["Every stage 2 CKD patient", "Transplant donors", "Patients with hypercalcemia of cancer only"], "The slide reserves it for HD patients failing other treatment.")
            ]
          }),
          S(41, "Parathyroid surgery", {
            why: "<p>If aggressive medical treatment fails: <b>partial parathyroidectomy removing 3½ glands</b>, or <b>total parathyroidectomy with autotransplant</b> of a little tissue into the <b>forearm</b>, where it is easy to reach later.</p>",
            q: [
              Q("How many parathyroid glands are removed in a partial parathyroidectomy for secondary HPT?", "3½", ["1", "2", "All 4 with nothing left"], "The slide says 3½ glands are removed."),
              Q("Where is parathyroid tissue placed after total parathyroidectomy with autotransplant?", "The forearm", ["The thigh", "The abdomen", "The neck"], "Forearm tissue is easy to reach if more must be removed.")
            ]
          }),
          S(42, "Tertiary hyperparathyroidism: cause", {
            why: "<p><b>Tertiary HPT</b> happens <b>after a kidney transplant</b> in long-standing CKD: glands stimulated for years <b>don't recognize normal calcium</b> and keep making PTH even after calcium supplements stop.</p>",
            q: [
              Q("When does tertiary hyperparathyroidism occur?", "After a kidney transplant in long-standing CKD", ["At CKD stage 1", "After thyroidectomy", "During pregnancy"], "The slide places tertiary HPT after transplant."),
              Q("Why does PTH stay high in tertiary HPT?", "Glands stimulated for years no longer respond to normal calcium", ["Calcium is still low", "Phosphate is still high", "The new kidney makes PTH"], "The glands have become autonomous.")
            ]
          }),
          S(43, "Tertiary hyperparathyroidism: labs and treatment", {
            why: "<p>Autonomous PTH gives <b>high calcium and low phosphate</b>, risking <b>diffuse tissue calcification</b>. The <b>only treatment is surgery</b>: total or subtotal parathyroidectomy.</p>",
            q: [
              Q("Which lab pattern fits tertiary hyperparathyroidism?", "High calcium, low phosphate, high PTH", ["Low calcium, high phosphate, high PTH", "Low calcium, low PTH", "Normal calcium, low PTH"], "Autonomous PTH raises calcium and wastes phosphate through the new kidney."),
              Q("What is the only treatment for tertiary hyperparathyroidism?", "Parathyroidectomy", ["Cinacalcet forever", "Calcium supplements", "Dialysis"], "The slide says surgery is the only treatment.")
            ]
          }),
          S(44, "Hungry bones", {
            why: "<p>After parathyroidectomy for severe HPT, <b>bone resorption stops fast</b> as PTH falls, but <b>bone formation continues for 7-10 days</b>, pulling calcium into bone and causing <b>recurrent hypocalcemia</b> despite supplements.</p>",
            q: [
              Q("How long does the bone formation that causes hungry bones continue after parathyroidectomy?", "7-10 days", ["1-2 hours", "6 months", "Only during surgery"], "Bone formation stays high for 7-10 days."),
              Q("Why does calcium fall after parathyroidectomy in hungry bones syndrome?", "Bone keeps taking up calcium after resorption stops", ["The kidney wastes calcium", "Vitamin D is destroyed", "Calcium binds to phosphate binders"], "Formation outpaces resorption once PTH drops.")
            ]
          }),
          S(45, "Hungry bones: symptoms", {
            html: "<ul><li>During this time, the bones are \"hungry\" and the patient may suffer repeated episodes of hypocalcemia despite supplementation.</li><li>This would be manifest by what symptoms? <b>Perioral and fingertip tingling, muscle cramps and spasms, tetany, positive Chvostek and Trousseau signs, prolonged QT and arrhythmias, seizures</b></li><li>It may take several days for PTH levels to rise and stimulate intestinal/ renal Ca absorption.</li></ul>" + NOTE,
            why: "<p>Hungry bones shows up as <b>hypocalcemia</b>: tingling around the mouth and fingers, cramps, <b>tetany</b>, <b>Chvostek and Trousseau</b> signs, <b>long QT</b> and <b>seizures</b> (standard teaching).</p>",
            q: [
              Q("Which symptom suggests hungry bones after parathyroidectomy?", "Tingling around the mouth and fingertips", ["Polyuria", "Kidney stones", "Constipation"], "Perioral tingling is a classic sign of hypocalcemia (standard teaching)."),
              Q("Tapping the facial nerve makes the lip twitch after parathyroid surgery. What is this sign?", "Chvostek sign", ["Trousseau sign", "Babinski sign", "Murphy sign"], "Chvostek sign shows neuromuscular irritability from low calcium (standard teaching)."),
              Q("Which ECG change does the hypocalcemia of hungry bones cause?", "Prolonged QT", ["Peaked T waves", "Short QT", "Delta wave"], "Low calcium lengthens the QT (standard teaching).")
            ]
          })
        ],
        review: [
          Q("A hemodialysis patient's PTH stays high despite a binder and calcitriol. Which drug is added next?", "Cinacalcet (Sensipar)", ["Calcifediol (Rayaldee)", "Calcium acetate (PhosLo)", "Epoetin alfa (Epogen)"], "Cinacalcet is reserved for HD patients with persistent SHPT."),
          Q("A stage 3b CKD patient has low vitamin D and high PTH. Which extended-release drug is approved for this stage?", "Calcifediol (Rayaldee)", ["Cinacalcet (Sensipar)", "Sevelamer (Renvela)", "Lanthanum (Fosrenol)"], "Rayaldee is for CKD III-IV, not ESRD."),
          Q("Two years after a kidney transplant, a patient has calcium 11.6, low phosphate and high PTH. What is the diagnosis?", "Tertiary hyperparathyroidism", ["Secondary hyperparathyroidism", "Hungry bones syndrome", "Vitamin D deficiency"], "High calcium with high PTH after transplant is tertiary HPT."),
          Q("The day after a 3½-gland parathyroidectomy, a patient has cramps and a positive Trousseau sign despite calcium pills. What is happening?", "Hungry bones syndrome", ["Tertiary hyperparathyroidism", "Hypercalcemic crisis", "Recurrent laryngeal nerve injury"], "Bone formation keeps pulling calcium in for 7-10 days."),
          Q("Which vitamin D drug is the potent active form, given orally or IV?", "Calcitriol (Rocaltrol)", ["Calcifediol (Rayaldee)", "Doxercalciferol (Hectorol)", "Ergocalciferol"], "Rocaltrol is the active metabolite of vitamin D.")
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
              Q("Above what potassium level is hyperkalemia considered significant?", "5.5 mEq/L", ["4.0 mEq/L", "4.5 mEq/L", "8.0 mEq/L"], "The slide sets the line at 5.5 or symptoms."),
              Q("What must be ruled out first when a blood sample shows high potassium?", "Hemolysis of the sample", ["Hypothyroidism", "Diabetes insipidus", "Dehydration"], "Lysed red cells release potassium into the sample (standard teaching)."),
              Q("How is mild asymptomatic hyperkalemia treated?", "An oral or rectal potassium binder", ["IV calcium gluconate", "Emergency dialysis", "IV potassium"], "The slide gives an oral/rectal medication.")
            ]
          }),
          S(47, "Potassium binders", {
            why: "<p><b>Sodium polystyrene sulfonate (Kayexalate)</b>: oral or rectal, works <b>within hours</b> mainly in the <b>large intestine</b>, <b>non-selective</b> (also binds Mg and Ca), expect a <b>BM in 1-2 hours</b>, about <b>$12</b> a month. <b>Sodium zirconium cyclosilicate (Lokelma)</b>: oral, <b>selective</b>, works <b>within 1 hour</b> in small and large intestine, about <b>$700</b> a month.</p>",
            q: [
              Q("What is the generic name of Kayexalate?", "Sodium polystyrene sulfonate", ["Sodium zirconium cyclosilicate", "Patiromer", "Sodium bicarbonate"], "Kayexalate is sodium polystyrene sulfonate."),
              Q("What is the generic name of Lokelma?", "Sodium zirconium cyclosilicate", ["Sodium polystyrene sulfonate", "Sevelamer", "Calcium acetate"], "Lokelma is sodium zirconium cyclosilicate."),
              Q("Which potassium binder also binds magnesium and calcium?", "Kayexalate", ["Lokelma", "Insulin", "Albuterol"], "Kayexalate is non-selective."),
              Q("Which potassium binder works faster and is selective but costs about $700 a month?", "Lokelma", ["Kayexalate", "Calcium gluconate", "Furosemide"], "Lokelma starts in about 1 hour and is selective but expensive.")
            ]
          }),
          S(48, "Hyperkalemia: K over 6 or symptomatic", {
            why: "<p>K <b>over 6</b> or symptomatic: <b>IV calcium gluconate</b> to stabilize the heart, <b>insulin plus glucose (D50)</b> to shift K into cells (temporary), then remove it with a <b>K binder or HD</b>. Correcting <b>acidemia</b> also helps.</p>",
            q: [
              Q("Why is IV calcium gluconate given first in severe hyperkalemia?", "To stabilize cardiac membranes", ["To remove potassium from the body", "To shift potassium into cells", "To raise blood sugar"], "Calcium protects the heart but doesn't lower K."),
              Q("What do insulin and D50 do in hyperkalemia?", "Temporarily shift potassium into cells", ["Remove potassium in the stool", "Stabilize the heart", "Increase urinary potassium permanently"], "Insulin drives K into cells; glucose prevents hypoglycemia."),
              Q("After calcium and insulin, what actually removes potassium from a dialysis patient?", "A K binder or hemodialysis", ["More insulin", "IV calcium again", "Normal saline alone"], "Shifts are temporary, so K must be removed.")
            ]
          })
        ],
        review: [
          Q("A hemodialysis patient misses a session and has K 6.8 with peaked T waves. What is given first?", "IV calcium gluconate", ["Oral Kayexalate", "Oral Lokelma", "IV furosemide"], "Calcium stabilizes the heart before K is shifted and removed."),
          Q("A clinic patient with stage 4 CKD has K 5.7, no symptoms and a normal ECG. Which is reasonable?", "An oral potassium binder", ["IV calcium and insulin", "Emergency dialysis", "No action ever needed"], "Mild asymptomatic hyperkalemia gets an oral/rectal binder."),
          Q("A lab calls with K 6.4 on a sample marked 'hemolyzed' in a well patient. What next?", "Repeat the sample", ["Give calcium and insulin now", "Start dialysis", "Give Kayexalate"], "Hemolysis falsely raises K, so confirm it first (standard teaching)."),
          Q("Why can correcting acidemia help lower potassium?", "Less acid lets potassium move back into cells", ["Bicarbonate binds potassium in the gut", "Acid raises urine output", "It stops potassium intake"], "Acidemia shifts K out of cells, so correcting it helps.")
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
              Q("How much more likely are African Americans than whites to have ESRD?", "3-4 times", ["Equally likely", "1.5 times", "10 times"], "The slide gives 3-4×."),
              Q("What is the second leading cause of death in ESRD?", "Sepsis", ["Cancer", "Hyperkalemia", "Trauma"], "CVD is first, then sepsis, then stroke."),
              Q("How much more likely are Hispanics and Native Americans than whites to have ESRD?", "1.5 times", ["3-4 times", "10 times", "Less likely"], "The slide gives 1.5×.")
            ]
          }),
          S(50, "Prognosis: hospitalization and heart risk", {
            why: "<p>Late CKD patients are hospitalized <b>3× as often</b> as the general public (HTN, CAD, PVD). <b>ASCVD risk is 5-10×</b> higher and <b>cardiac death 10-20×</b> higher than age-matched controls.</p>",
            q: [
              Q("How much higher is the risk of cardiac death in CKD/ESRD than in age-matched controls?", "10-20 times", ["2 times", "50-100 times", "Not higher"], "The slide gives 10-20×."),
              Q("How do hospitalization rates in late-stage CKD compare with the general public?", "About 3 times higher", ["The same", "Half as high", "100 times higher"], "Late CKD patients are hospitalized 3× more."),
              Q("How much higher is the risk of developing ASCVD in CKD and ESRD?", "5-10 times", ["1.1 times", "100 times", "Lower than controls"], "The slide gives a 5-10-fold higher ASCVD risk.")
            ]
          })
        ],
        review: [
          Q("Rank the causes of death in ESRD from most to least common.", "CVD, then sepsis, then stroke", ["Sepsis, then CVD, then stroke", "Stroke, then CVD, then sepsis", "Cancer, then CVD, then sepsis"], "The slide lists CVD first, then sepsis and stroke."),
          Q("Which group in the US has the highest relative risk of ESRD?", "African Americans", ["Whites", "Asian Americans", "Hispanics"], "African Americans are 3-4× more likely than whites.")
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
              Q("Which vital sign problem is a common cause of AKI?", "Hypotension", ["Hypertension", "Bradycardia", "Tachycardia"], "Poor renal perfusion causes pre-renal AKI.")
            ]
          }),
          S(52, "Review: common cause of AKI (antibiotics)", {
            why: "<p>Answer: <b>aminoglycosides</b> (gentamicin, tobramycin), which cause nephrotoxic ATN.</p>",
            q: [
              Q("Which antibiotic class is a common cause of AKI?", "Aminoglycosides", ["Cephalosporins", "Penicillins", "Fluoroquinolones"], "Aminoglycosides are directly toxic to tubules.")
            ]
          }),
          S(53, "Review: common cause of CKD", {
            why: "<p>Answer: <b>diabetes</b>, the most common cause of CKD in adults (hypertension is second).</p>",
            q: [
              Q("Which disease is a common cause of CKD?", "Diabetes", ["COPD", "Cancer", "Thyroid disease"], "Diabetes is the top cause of CKD in adults.")
            ]
          }),
          S(54, "Review: best HD access", {
            why: "<p>Answer: <b>AV fistula</b>: lowest complications and lowest overall cost, though it takes months to mature.</p>",
            q: [
              Q("Which HD access has the lowest complication rate and lowest overall cost?", "AV fistula", ["Synthetic graft", "Tunneled HD catheter", "Non-tunneled femoral catheter"], "The native fistula lasts longest with the fewest infections.")
            ]
          }),
          S(55, "Review: friction rub in uremia", {
            why: "<p>Answer: <b>pericarditis</b>. A friction rub is the classic sign of uremic pericarditis.</p>",
            q: [
              Q("A friction rub in a uremic patient points to which CV problem?", "Pericarditis", ["Myocardial infarction", "Heart block", "Aortic stenosis"], "A rub comes from inflamed pericardial layers.")
            ]
          }),
          S(56, "Case: Doug, part 1", {
            why: "<p>Doug, 47, with OA, anxiety and gout, has a knee replacement and gets <b>Toradol (ketorolac)</b> and <b>Vicodin</b>. On day 2 a gout flare is treated with <b>indomethacin 50 mg twice daily</b>, so he is now on <b>two NSAIDs</b>.</p>"
          }),
          S(57, "Case: Doug, part 2", {
            html: "<ul><li>On POD 3, Doug's foot feels much better and he continues with physical therapy, expecting to go home that afternoon.</li><li>However, when his labs for the day are reviewed, you discover that his serum creatinine has jumped from 0.9 mg/dL yesterday, to 1.8 mg/dL today. Otherwise, his labs are normal.</li><li>What is the cause? <b>NSAID-induced AKI: ketorolac (Toradol) plus indomethacin constrict the afferent arteriole by blocking prostaglandins (hemodynamic, pre-renal type AKI; NSAIDs can also cause AIN)</b></li></ul>" + NOTE,
            why: "<p>Creatinine doubling in a day after <b>two NSAIDs</b> is <b>NSAID-induced AKI</b>: blocked prostaglandins constrict the <b>afferent arteriole</b> (standard teaching). A creatinine rise of 0.3 in 48 hours already meets AKI criteria.</p>",
            q: [
              Q("Doug's creatinine rose from 0.9 to 1.8 after ketorolac and indomethacin. What is the cause?", "NSAID-induced AKI", ["Post-renal obstruction from BPH", "Contrast nephropathy", "Acute glomerulonephritis"], "Both drugs are NSAIDs that cut renal blood flow."),
              Q("How do NSAIDs cause AKI?", "They block prostaglandins that dilate the afferent arteriole", ["They dilate the efferent arteriole", "They block the ureter", "They destroy glomeruli by immune complexes"], "Without prostaglandins the afferent arteriole constricts and GFR falls.")
            ]
          }),
          S(58, "Case: Doug, treatment plan", {
            html: "<ul><li>What treatment plan should be undertaken? <b>Stop all NSAIDs (no more ketorolac or indomethacin); treat the gout with colchicine at a renal dose or a short course of steroids; keep him hydrated; avoid other nephrotoxins and renally dose his drugs; recheck creatinine and electrolytes daily, and delay discharge until creatinine is improving</b></li></ul>" + NOTE,
            why: "<p>Stop the NSAIDs, switch gout treatment to <b>colchicine or a steroid</b>, hydrate, avoid nephrotoxins and <b>trend creatinine</b> (standard teaching).</p>",
            q: [
              Q("Doug still needs gout treatment after his NSAIDs are stopped. Which choice fits?", "Short course of oral steroids", ["Higher dose indomethacin", "IV ketorolac", "Start allopurinol during the flare at full dose"], "Steroids treat the flare without harming kidney perfusion (standard teaching)."),
              Q("What is the most important first step in Doug's plan?", "Stop all NSAIDs", ["Start dialysis", "Order a renal biopsy", "Give IV contrast CT"], "Removing the cause lets NSAID AKI recover (standard teaching).")
            ]
          }),
          S(59, "Case: Martin, part 1", {
            why: "<p>Martin, 82, had a laparoscopic cholecystectomy converted to <b>open</b>, with <b>SBP in the 70s</b> several times and <b>500 mL blood loss</b>: a setup for <b>pre-renal AKI</b> and ischemic ATN.</p>",
            q: [
              Q("What in Martin's surgery puts him at risk for AKI?", "Intraoperative hypotension and blood loss", ["Laparoscopic gas", "Short anesthesia time", "Young age"], "SBP in the 70s and 500 mL blood loss cut renal perfusion.")
            ]
          }),
          S(60, "Case: Martin, part 2", {
            html: "<ul><li>On POD #1, Martin is comfortable, but becomes dizzy when he tries to sit up and eat his breakfast.</li><li>His BP when he is sitting up is 88/40, but improves to 103/60 when the nurses get him back to bed.</li><li>You are called and will be there within the hour. Is there anything else you want to ask the nurse to do? <b>Check full orthostatic vitals, check urine output (bladder scan or Foley), send a stat BMP and CBC, review his ins and outs, and start an IV fluid bolus if there is no sign of overload</b></li></ul>" + NOTE,
            why: "<p>He is <b>orthostatic</b> after blood loss. Ask for <b>orthostatics, urine output, a stat BMP and CBC</b>, and a fluid bolus (standard teaching).</p>",
            q: [
              Q("Martin is dizzy sitting up with BP 88/40 after surgery. Which labs should the nurse send now?", "Stat BMP and CBC", ["TSH and lipid panel", "Blood cultures only", "Hemoglobin A1c"], "BMP checks kidney function and CBC checks for blood loss (standard teaching)."),
              Q("What does Martin's BP drop on sitting up suggest?", "Volume depletion", ["Fluid overload", "Heart block", "Hypertensive urgency"], "Orthostatic hypotension after blood loss means low volume.")
            ]
          }),
          S(61, "Case: Martin, part 3", {
            html: "<ul><li>You arrive and Martin looks very comfortable in bed. His BP is 105/68, and HR is 90. His pain is well controlled and he denies CP or SOB. You review his labs. What will you do now? <b>If BUN and creatinine are up (BUN:Cr over 20, FENa under 1%) this is pre-renal AKI: give IV fluid boluses (and blood if his hemoglobin has dropped), stop nephrotoxins and hold antihypertensives, track urine output, and recheck labs</b></li></ul>" + NOTE,
            why: "<p>Hypotension plus blood loss points to <b>pre-renal AKI</b>: replace volume (fluids, blood if Hgb fell), hold nephrotoxins and BP meds, and follow urine output (standard teaching).</p>",
            q: [
              Q("Martin's BUN:creatinine ratio is 28 and FENa is 0.5%. What is the plan?", "IV fluids for pre-renal AKI", ["Furosemide drip", "Emergency dialysis", "Renal biopsy"], "A high BUN:Cr ratio and FENa under 1% mean pre-renal AKI needing volume (standard teaching)."),
              Q("Which of Martin's home drugs should be held while his kidneys recover?", "His antihypertensives", ["His acetaminophen", "His eye drops", "His multivitamin"], "Lowering BP further would worsen renal perfusion (standard teaching).")
            ]
          }),
          S(62, "Case: Harlan, part 1", {
            why: "<p>Harlan, 77, with <b>type 2 diabetes 15 years and HTN 30 years</b> (likely CKD), has 3 weeks of <b>shortness of breath, productive cough</b> and possible fever, plus 6 months of <b>orthopnea</b>.</p>",
            q: [
              Q("Which two of Harlan's conditions put him at risk for CKD?", "Diabetes and hypertension", ["Smoking and alcohol", "Cough and fever", "Orthopnea and age"], "Diabetes and HTN are the top two causes of CKD.")
            ]
          }),
          S(63, "Case: Harlan, part 2", {
            why: "<p>He is in respiratory distress: <b>O2 sat 90%, T 102.3, RR 22, HR 103, BP 98/62</b>. Fever, tachycardia, tachypnea and soft BP mean <b>sepsis</b>, probably from <b>pneumonia</b>.</p>",
            q: [
              Q("Harlan has T 102.3, HR 103, RR 22 and BP 98/62 with a productive cough. What is the concern?", "Sepsis from pneumonia", ["Simple viral cold", "Panic attack", "Alcohol withdrawal only"], "Fever, tachycardia, tachypnea and low BP with cough suggest pneumonia with sepsis.")
            ]
          }),
          S(64, "Case: Harlan, exam", {
            why: "<p><b>Dry mucosa</b> but also <b>JVD, bilateral rales, a 3/6 murmur and leg edema</b>: he is septic and may also be in <b>heart failure</b>. Telangiectasias plus daily drinking hint at <b>liver disease</b>.</p>",
            q: [
              Q("Which of Harlan's exam findings suggests heart failure?", "JVD, bilateral rales and leg edema", ["Dry oral mucosa", "PERRLA", "Bowel sounds present"], "Raised JVD, crackles and edema mean volume overload."),
              Q("What do Harlan's telangiectasias plus 3-4 drinks a day suggest?", "Possible liver disease", ["Lupus", "Hereditary hemorrhagic telangiectasia only", "Vitamin C excess"], "Alcohol use with spider telangiectasias raises concern for cirrhosis (standard teaching).")
            ]
          }),
          S(65, "Case: Harlan, ER work-up", {
            html: "<ul><li>You are the ER PA. What work-up will you order? <b>CBC with differential, BMP (BUN, creatinine, K, bicarbonate), urinalysis with urine sodium and creatinine, lactate, blood and sputum cultures, procalcitonin, chest x-ray, BNP, troponin, ECG, LFTs and an echo; a renal ultrasound if creatinine is high</b></li></ul>" + NOTE,
            why: "<p>Work up <b>sepsis</b> (CBC, lactate, cultures, CXR), the <b>kidneys</b> (BMP, UA, urine sodium, renal ultrasound) and the <b>heart</b> (BNP, troponin, ECG, echo) (standard teaching).</p>",
            q: [
              Q("Which test helps decide whether Harlan's dyspnea is from heart failure?", "BNP", ["Lipase", "TSH", "Hemoglobin A1c"], "BNP rises with ventricular stretch in HF (standard teaching)."),
              Q("Which lab helps judge how severe Harlan's sepsis is?", "Serum lactate", ["Serum amylase", "Uric acid", "Vitamin D level"], "A high lactate means poor tissue perfusion (standard teaching)."),
              Q("Which imaging test should be ordered for Harlan's cough, fever and rales?", "Chest x-ray", ["Renal biopsy", "Brain MRI", "Knee x-ray"], "A chest film looks for pneumonia and pulmonary edema (standard teaching).")
            ]
          })
        ],
        review: [
          Q("A post-op patient on ketorolac doubles his creatinine in a day with no other cause. What is the first step?", "Stop the NSAID", ["Start an ACE inhibitor", "Give IV contrast", "Order a kidney biopsy"], "NSAIDs reduce renal blood flow, so stopping them is first."),
          Q("An 82-year-old is orthostatic after 500 mL of blood loss and his creatinine is rising. What type of AKI is most likely?", "Pre-renal", ["Post-renal", "Glomerulonephritis", "Acute interstitial nephritis"], "Low volume and low BP cut kidney perfusion."),
          Q("A septic patient with diabetes and HTN has a high creatinine. Which imaging rules out obstruction?", "Renal ultrasound", ["CT with IV contrast", "Gadolinium MRI", "Nuclear stress test"], "Ultrasound rules out hydronephrosis without contrast (standard teaching)."),
          Q("Which HD access is the first choice for a patient who will start dialysis in 6 months?", "AV fistula", ["Tunneled catheter", "Synthetic graft placed the day before", "Femoral line"], "A fistula has the fewest complications and lowest cost but needs time to mature.")
        ]
      }
    ]
  });
})();
