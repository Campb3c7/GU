/* Flashcards: Chronic Kidney Disease with Pharm (Gulczinski, AKI & CKD Parts III-IV). One set per LO
   (LOs 11-12 and 20-21 share a set), in syllabus order. Epidemiology and cost appear only because LOs 1, 5
   and 10 ask for them. No doses. Only append cards. */
(function () {
  "use strict";
  var F = Flashcards.F, CE = Flashcards.CE, VS = Flashcards.VS, S = Flashcards.set;
  Flashcards.lecture({
    id: "ckd", lecture: "ckd", title: "Chronic Kidney Disease (CKD) with Pharm", short: "CKD", by: "Gulczinski",
    sets: [
      S("s1", "Causes, staging and who gets CKD", "LO 1: Two most common causes of CKD in adults and in children under 18; epidemiology of CKD in the US.", [
        F("number", "When does AKI become CKD?", "After 3 months", "Kidney damage lasting 3+ months = chronic.", ["After 2 weeks", "After 6 weeks", "After 12 months"]),
        F("cause", "Two most common causes of CKD in adults?", "Diabetes and hypertension", "The same two that wreck every small vessel."),
        F("cause", "Two most common causes of CKD in children under 18?", "Polycystic kidney disease and glomerulonephritis", "Kids don't have decades of DM/HTN; they have genes and glomeruli."),
        F("number", "About how many US adults have CKD?", "About 1 in 7 (15%)", "Common and mostly undiagnosed: most people with CKD don't know it.", ["About 1 in 50 (2%)", "About 1 in 3 (33%)", "About 1 in 2 (50%)"]),
        F("why", "Strongest predictor of CKD progression?", "Proteinuria (albuminuria)", "Protein leaking through means the filter is being damaged right now."),
        VS("who", "Women vs men: who has more CKD, and who more ESRD?", "Women have more CKD; men have more ESRD", "Women are diagnosed more, but men progress to dialysis more.", ["Men have more CKD and more ESRD", "Women have more CKD and more ESRD", "Men have more CKD; women have more ESRD"]),
        F("who", "Which group has CKD 3-4 times as often, driven by hypertension?", "African Americans", "Higher rates of hypertension drive the difference.", ["Hispanic Americans", "Asian Americans", "White Americans"]),
        F("who", "Which age group has the highest CKD incidence?", "Over 65", "Kidney function declines with age and comorbidities pile up.", ["Under 18", "18-40", "40-64"]),
        VS("stage", "eGFR 45-59?", "G3a", "3a = 45-59, 3b = 30-44. Stage 3 is where CKD becomes clinically significant."),
        VS("stage", "eGFR 30-44?", "G3b", "Symptoms begin around 3b; refer to nephrology as GFR nears 40."),
        VS("stage", "eGFR 15-29?", "G4", "Stage 4: start talking about dialysis and transplant."),
        VS("stage", "eGFR under 15, or on dialysis?", "G5", "Stage 5 = kidney failure (ESRD)."),
        VS("stage", "eGFR 60-89?", "G2", "G1 >90, G2 60-89: kidney damage with near-normal filtration."),
        F("test", "Which test gives the A stage (A1-A3)?", "Spot urine albumin-to-creatinine ratio", "G stage from eGFR + A stage from albuminuria, e.g. G3aA1.", ["Serum creatinine (eGFR)", "24-hour urine sodium", "Urine dipstick for blood"]),
        F("why", "When is a biopsy done in CKD?", "Only when the cause is unclear", "Most CKD is DM or HTN and needs no biopsy."),
        F("cause", "Most common cause of death in ESRD?", "Cardiovascular disease", "CKD itself is an independent CV risk factor; sepsis and stroke come next.")
      ]),
      S("s2", "Symptoms and exam as CKD progresses", "LO 2: Symptoms and physical exam findings early and as CKD progresses.", [
        F("why", "When does CKD usually start causing symptoms?", "Stage 3b-4", "Silent for years; the first symptoms are mild and vague."),
        F("finding", "General and GI symptoms of CKD?", "Malaise, fatigue, anorexia, nausea, metallic taste, hiccups", "Uremic toxins upset the gut and taste."),
        F("finding", "Skin findings of CKD?", "Sallow/yellow skin, easy bruising, severe itching", "Retained pigments, bad platelets and uremic toxins."),
        F("finding", "Neuro findings of advanced CKD?", "Cognitive deficits, irritability, restless legs, clonus, asterixis", "Uremia poisons the brain and nerves; rarely coma."),
        F("finding", "Cardiovascular findings of advanced CKD?", "Volume overload (rales, edema) and pericarditis with a friction rub", "Can't excrete water, and uremia inflames the pericardium."),
        CE("effect", "CKD and sex hormones. What happens?", "Low estrogen/progesterone (anovulation) and low testosterone (impotence)", "Pregnancy becomes rare in advanced CKD."),
        CE("effect", "A diabetic's insulin needs as CKD advances?", "They often fall, with more hypoglycemia", "The failing kidney clears less insulin, so it lasts longer."),
        F("finding", "Lipid and thyroid changes in CKD?", "High triglycerides; hypothyroidism more common", "Part of why CKD is so atherogenic."),
        F("mgmt", "Worsening metabolic acidosis in CKD is treated with?", "Oral sodium bicarbonate", "Replace the base the kidney can no longer make."),
        CE("effect", "CKD and the immune system?", "Relative immunosuppression", "Uremia blunts immunity, so infections are common.")
      ]),
      S("s3", "Why fluid, edema, high K and low Na happen", "LO 3: Why CKD patients are vulnerable to fluid overload, edema, hyperkalemia and hyponatremia.", [
        CE("effect", "Nephrons are lost. What do the survivors do, and what does it cost?", "They hyperfilter, and the high glomerular pressure scars them (sclerosis)", "Overworking the remaining nephrons speeds their death: a vicious cycle."),
        CE("effect", "Advanced CKD can't excrete enough water. What follows?", "Volume overload and edema", "Water in, no way out."),
        CE("effect", "Advanced CKD can't excrete enough potassium. What follows?", "Hyperkalemia", "The kidney excretes most K; lose it and K rises."),
        CE("effect", "Advanced CKD can't excrete acid or make bicarbonate. What follows?", "Metabolic acidosis", "No new HCO3 and no H+ excretion."),
        CE("effect", "Why are CKD patients hyponatremic?", "Dilution from water retention (hypervolemia)", "The sodium isn't low; the water is too high."),
        CE("effect", "A2-A3 albuminuria. What do patients often develop?", "Peripheral edema", "Albumin lost in urine lowers oncotic pressure."),
        F("mgmt", "Edema from albuminuria: management?", "Low-sodium diet, compression hose, leg elevation, diuretics; watch for stasis ulcers", "Less salt in, more fluid moved, protect the skin."),
        F("number", "Hyperkalemia is significant above what level?", ">5.5 (or any symptoms)", "Above 5.5 or symptomatic: act.", [">4.5 (or any symptoms)", ">5.0 (or any symptoms)", ">7.0 only"]),
        F("mgmt", "High K on a lab in a patient who looks fine. First step?", "Rule out a hemolyzed sample (repeat it)", "Broken RBCs in the tube release K: pseudohyperkalemia."),
        VS("shptdrug", "Nonselective K binder that works in the colon and is cheap?", "Kayexalate (sodium polystyrene sulfonate)", "Old, slow, cheap: binds K in the colon.", ["Lokelma (sodium zirconium cyclosilicate)", "Sensipar (cinacalcet)", "Renvela (sevelamer)"]),
        VS("shptdrug", "Selective K binder that works fast but is costly?", "Lokelma (sodium zirconium cyclosilicate)", "Newer, faster, pricier: a selective K trap.", ["Kayexalate (sodium polystyrene sulfonate)", "Sensipar (cinacalcet)", "Renvela (sevelamer)"]),
        F("mgmt", "K >6 or symptomatic: first two moves?", "IV calcium gluconate (protect the membrane), then insulin + glucose (shift K in)", "Shield the heart first, then move K into cells, then remove it (binder or HD)."),
        CE("effect", "Correcting acidemia in a hyperkalemic patient. Effect on K?", "K falls (shifts back into cells)", "Acid pushes K out of cells; fix the acid and K goes back in.")
      ]),
      S("s4", "Slowing CKD progression", "LO 4: General measures used to slow the progression of CKD.", [
        F("mgmt", "A1 albuminuria with hypertension. Which drug?", "A RAAS inhibitor (ACEi or ARB)", "Lowers glomerular pressure and protects the filter.", ["An SGLT-2 inhibitor", "A loop diuretic", "A calcium channel blocker"]),
        F("mgmt", "A1 albuminuria with diabetes. Which drug?", "An SGLT-2 inhibitor", "Protects the kidney beyond glucose control.", ["A RAAS inhibitor (ACEi or ARB)", "A loop diuretic", "A sulfonylurea"]),
        F("mgmt", "A2 or A3 albuminuria. Which drugs?", "Both a RAAS inhibitor and an SGLT-2 inhibitor, regardless of HTN or DM", "More protein leak = both shields, no matter the cause.", ["A RAAS inhibitor only if hypertensive", "An SGLT-2 inhibitor only if diabetic", "Neither until stage 4"]),
        F("number", "BP goal in CKD?", "≤130/80", "Usually takes 2-3 drugs; ACEi/ARBs are nephroprotective.", ["≤140/90", "≤150/90", "≤120/70"]),
        F("number", "A1c goal in CKD?", "7%", "Good control without chasing hypoglycemia (insulin lasts longer in CKD).", ["5.5%", "6%", "9%"]),
        F("list", "Diet in CKD restricts which three things?", "Sodium, potassium and phosphorus (plus fluid if overloaded)", "What the kidney can't excrete, don't eat."),
        F("list", "Four goals of CKD care?", "Slow progression, fix reversible causes, treat complications, prepare for RRT", "Slow it, fix it, treat it, plan for it."),
        F("list", "Reversible causes of a sudden drop in CKD function?", "Low perfusion (low BP or severe HTN), obstruction, infection, nephrotoxins", "Always look for a fixable hit before calling it progression."),
        F("number", "Refer to nephrology at about what GFR?", "About 40 (stage 3b)", "Early referral means time to plan.", ["About 90 (stage 1)", "About 60 (stage 2)", "About 10 (stage 5)"]),
        F("number", "In which stage do you start the dialysis/transplant conversation?", "Stage 4", "Stage 4 = plan access and transplant referral if progressing.", ["Stage 2", "Stage 3a", "Stage 5 only"])
      ]),
      S("s5", "Dialysis access: catheter, graft, fistula", "LO 5: Compare the three hemodialysis vascular accesses: creation, immediacy of use, failure rates, complications, cost, morbidity and mortality.", [
        VS("access", "Native vein sewn to an artery by a vascular surgeon; needs about 100 days to mature?", "AV fistula", "Your own vessels: slow to start, but the best long-term access."),
        VS("access", "Synthetic PTFE tube between an artery and a vein; usable within weeks?", "AV graft", "Faster than a fistula, but plastic clots and gets infected more."),
        VS("access", "Placed in hours by IR under ultrasound, with a Dacron cuff that blocks skin bacteria?", "Tunneled central venous catheter", "Instant access, but short-term only: infection is the big risk."),
        VS("access", "Placed by any clinician who does central lines, for a few emergent treatments?", "Non-tunneled (temporary) dialysis catheter", "Emergency bridge with the highest infection risk."),
        VS("access", "Last-resort access that can fall out and bleed?", "Tunneled femoral catheter", "Used only when the chest veins are used up."),
        VS("access", "Lowest infection, lowest long-term cost, lowest morbidity and mortality?", "AV fistula", "'Fistula first': worth the wait."),
        VS("access", "High PRIMARY failure (may never mature) but low SECONDARY failure?", "AV fistula", "Hard to get going, but once it works it lasts."),
        VS("access", "Most failure from thrombosis, infection, steal and aneurysm among permanent accesses?", "AV graft", "Synthetic material is the weak point."),
        VS("access", "Highest infection risk of all accesses?", "Non-tunneled (temporary) dialysis catheter", "No tunnel, no cuff: skin bacteria walk right in."),
        F("term", "Hand pain, coolness and numbness after an AV access is made?", "Vascular steal (distal ischemia)", "The shunt steals arterial blood from the hand.", ["Access aneurysm", "Access thrombosis", "Central vein stenosis"]),
        F("mgmt", "Planning access in stage 4: what do you protect?", "The likely access arm (no IVs or blood draws), then vein mapping", "Save those veins: every stick can ruin a future fistula."),
        F("why", "Why place the first access as distal as possible?", "Later accesses can then move up the arm (proximal)", "Start at the wrist so you have room to go higher later.")
      ]),
      S("s6", "How hemodialysis and PD work", "LO 6: Describe how hemodialysis and peritoneal dialysis are done.", [
        F("why", "How much kidney work does one HD session do?", "48-72 hours of kidney work in about 4 hours", "That's why sessions are hard on the body."),
        F("why", "In the dialyzer, why doesn't albumin leave the blood?", "The pores are smaller than albumin", "Toxins are small enough to diffuse out; albumin isn't."),
        F("why", "Why does dialysate flow countercurrent to blood?", "It keeps the concentration gradient along the whole filter", "Fresh dialysate always meets blood, so diffusion never stalls."),
        F("term", "Besides diffusion, how does HD remove solute?", "Convection (solvent drag) from transmembrane pressure", "Water pushed across the membrane drags solutes with it.", ["Osmosis from glucose", "Active transport by pumps", "Filtration by albumin"]),
        F("number", "Weight gained since the last HD session: how much fluid to remove?", "1 kg gained = 1 L to remove", "The scale is the fluid gauge.", ["1 kg gained = 0.5 L to remove", "1 kg gained = 2 L to remove", "1 kg gained = 100 mL to remove"]),
        F("number", "Target weight gain between HD sessions?", "2-3 kg", "With a fluid limit of about 1200 mL/day.", ["0-0.5 kg", "5-6 kg", "8-10 kg"]),
        VS("modality", "Peritoneal dialysis done by machine cycles overnight (more common)?", "CCPD (continuous cycling PD)", "Cycler at night = free days."),
        VS("modality", "Peritoneal dialysis done by hand with 4-6 exchanges a day?", "CAPD (continuous ambulatory PD)", "Ambulatory = the patient does it while up and about."),
        F("list", "Three steps of each PD exchange?", "Fill (instill dialysate), dwell, drain", "The peritoneum's capillaries are the filter."),
        CE("effect", "PD dialysate glucose raised from 1.5% to 4.25%. What happens?", "More water is pulled off (and some glucose is absorbed)", "More sugar = stronger osmotic pull.")
      ]),
      S("s7", "In-center HD vs home HD vs PD", "LO 7: Patient experience, advantages, complications and side effects of in-center HD, home HD and PD.", [
        VS("modality", "3 times a week, 4-5 hours, two needle sticks, nurses do it; fixed schedule and strict diet?", "In-center hemodialysis", "Most common; least independence."),
        VS("modality", "1-2 hours, 5-7 days a week, needs a trained partner and storage; better BP and SHPT control?", "Home hemodialysis", "Short daily sessions are gentler but need a partner."),
        VS("modality", "No needles, short training, keeps residual kidney function longer, gentle for frail patients?", "Peritoneal dialysis", "The patient's own belly lining does the filtering."),
        F("finding", "Common side effects during or after HD?", "Leg cramps, hypotension (dizziness, nausea, chest pain), exhaustion", "Pulling liters off in hours drops BP and cramps muscles."),
        F("cause", "Two most common adverse events of PD?", "Peritonitis and hernia", "A tube into the belly + fluid pressure."),
        F("cause", "Main reason PD patients switch to HD?", "Peritonitis", "Repeated infections scar the membrane."),
        F("number", "PD peritonitis effluent criteria?", "WBC >100 with >50% neutrophils (or positive culture)", "Cloudy bag + these numbers = peritonitis.", ["WBC >10 with >10% neutrophils", "WBC >1000 with >90% lymphocytes", "Any cloudy bag without a cell count"]),
        F("mgmt", "PD peritonitis treatment?", "Broad IV antibiotics incl. Pseudomonas, then intraperitoneal antibiotics 2-3 weeks, plus fluconazole or nystatin", "Cover broadly, then treat right in the belly; antifungal prevents yeast."),
        F("mgmt", "Ways to prevent PD peritonitis?", "Catheter-handling training, home visits, mupirocin at the exit site, antibiotics before colonoscopy/GYN procedures", "Clean technique is the main defense."),
        F("finding", "PD patient with a sudden one-sided pleural effusion. Why?", "Dialysate leaks through a diaphragm defect", "Fluid in the belly finds its way into the chest."),
        CE("effect", "Years of hypertonic glucose dialysate. What happens to PD?", "The peritoneal membrane wears out", "Sugar damages the membrane, and PD stops working."),
        F("finding", "PD patient's nutrition concern?", "Albumin loss into the dialysate", "Protein leaks out with every drain; watch nutrition."),
        F("cause", "Most common cause of sudden death on dialysis?", "Hyperkalemia", "K builds up between sessions; CVD is the most common cause of death overall.")
      ]),
      S("s8", "Matching dialysis to the patient", "LO 8: A dialysis plan and counseling that account for social determinants of health and access barriers.", [
        F("list", "Social factors that decide the dialysis modality?", "Health literacy, language, family/partner support, distance and transport, work schedule, home space", "The best modality is the one the patient can actually do."),
        VS("modality", "Lives alone far from a center, works days, clean home, good dexterity. Best fit?", "Peritoneal dialysis (overnight cycler)", "Independent, no travel, keeps working."),
        VS("modality", "No transport problems, no home support, prefers nurses doing it. Best fit?", "In-center hemodialysis", "Help is close and no partner is needed."),
        F("mgmt", "Inclusive counseling: who joins the visit?", "The patient's chosen support person, using correct terms for a spouse", "Respect the family the patient names."),
        F("mgmt", "Who decides on HD, PD or transplant?", "The patient, through shared decision-making with the nephrologist", "Options laid out; the patient picks.")
      ]),
      S("s9", "Kidney transplant", "LO 9: Process of renal transplantation, barriers and long-term issues.", [
        VS("modality", "Best renal replacement therapy, with the lowest mortality?", "Kidney transplant", "Transplant beats every form of dialysis."),
        F("number", "Refer for transplant at what GFR?", "<30", "Refer early; wait-list time starts accruing at GFR <20 or on dialysis.", ["<60", "<15", "<5"]),
        F("number", "When does transplant wait time start accruing?", "GFR <20 or on dialysis", "Refer earlier so the clock starts as soon as allowed.", ["GFR <60", "GFR <45", "Only after 5 years of dialysis"]),
        F("list", "Contraindications to kidney transplant?", "Active infection, active malignancy, short life expectancy, active substance abuse", "Immunosuppression would make infection or cancer worse."),
        F("list", "Barriers to transplant?", "Long waits (longer for Black patients), pre-screening, stress of waiting", "Wait times run about 4 years."),
        F("why", "Where is the transplanted kidney placed, and why?", "Lower pelvis (iliac fossa): easy to reach and biopsy", "The old kidneys usually stay where they are (standard teaching)."),
        F("list", "Long-term issues after transplant?", "Lifelong anti-rejection drugs, immunosuppression, higher cancer risk", "Grafts last about 5-20 years, then back to dialysis."),
        F("drug", "Two anti-rejection drugs named in the lecture?", "Cyclosporine and mycophenolate", "Both must be taken for life.", ["Cinacalcet and sevelamer", "Epoetin alfa and darbepoetin", "Lanthanum and calcitriol"]),
        VS("hpt", "After transplant: high calcium, low phosphate, PTH stays high on its own?", "Tertiary hyperparathyroidism", "The glands went autonomous after years of stimulation; only parathyroidectomy fixes it.", ["Secondary hyperparathyroidism", "Primary hyperparathyroidism", "Hungry bone syndrome"])
      ]),
      S("s10", "Paying for dialysis", "LO 10: How the US manages dialysis costs; most and least expensive RRT.", [
        VS("modality", "Most common renal replacement therapy in the US?", "In-center hemodialysis", "Then PD, then few home HD."),
        F("why", "Who pays for most ESRD care, regardless of age?", "Medicare (80%), with Medicaid or supplemental insurance for the rest", "ESRD qualifies almost anyone for Medicare."),
        F("why", "ESRD's share of Medicare?", "A small share of patients but a large share of the budget", "Few patients, very expensive care."),
        VS("modality", "Most expensive RRT per year?", "Hemodialysis", "Staff, machines and three visits a week."),
        VS("modality", "Least expensive RRT over time?", "Kidney transplant", "Expensive up front, cheapest in the long run."),
        F("number", "When is RRT started?", "GFR 10-15, or higher with ESRD manifestations", "Start for symptoms, not just the number.", ["GFR 30-45", "GFR 45-60", "GFR under 2 only"]),
        F("list", "ESRD manifestations that trigger RRT?", "Acidosis (pH <7.1), refractory overload or hyperkalemia, encephalopathy, pericarditis, severe GI symptoms", "Same idea as urgent dialysis: things you can't fix medically.")
      ]),
      S("s11", "Choosing no dialysis, palliative care and hospice", "LOs 11-12: Declining dialysis, the clinician's responsibilities, what happens without RRT; palliative care, hospice and comfort care.", [
        F("why", "Is declining dialysis a valid choice in ESRD?", "Yes, after discussing options, benefits and drawbacks", "Patients may refuse any treatment.", ["No, dialysis is mandatory in ESRD", "Only if a court approves it", "Only after a trial of dialysis"]),
        F("mgmt", "Clinician's job before accepting that choice?", "Confirm capacity: the patient understands the consequences", "Capacity first, then respect the decision."),
        F("why", "What happens to an ESRD patient who stops RRT?", "Death within days", "Uremia, potassium and fluid build up quickly."),
        F("mgmt", "Comfort care in ESRD without dialysis?", "Stop nonessential meds and lab draws; hydration is fine", "Comfort is the goal, so drop what doesn't help."),
        F("mgmt", "What does hospice provide?", "Support for patient and family, and medication to ease dying and pain", "Hospice treats symptoms, not kidneys.")
      ]),
      S("s12", "Uremia and the heart", "LO 13: Effects of uremia on HTN, CAD, valves, CHF and the pericardium; treatment strategies.", [
        F("why", "When do the major uremic complications start?", "Late in stage 3", "Inflammation, electrolyte problems, vascular stress and wastes add up."),
        F("cause", "What causes or contributes to over half of CKD deaths?", "Coronary artery disease", "Inflammation, high triglycerides and undertreatment speed atherosclerosis."),
        CE("effect", "Secondary hyperparathyroidism in CKD. Effect on the heart?", "Valve and pericardial calcification", "Calcium-phosphate deposits land in soft tissue."),
        F("finding", "Uremic pericarditis presentation?", "Pleuritic chest pain, fever, friction rub, signs of overload", "Uremic toxins inflame the pericardium; an urgent dialysis indication."),
        F("list", "Why is heart failure so common in CKD?", "Accelerated CAD, LVH, fluid retention, anemia, the AV fistula/graft shunt", "Every one of these adds workload to the heart."),
        F("mgmt", "HF treatment in CKD?", "ACEi/ARB and diuretics (often higher doses); check K and creatinine after changes", "Same drugs, closer labs, renal dosing."),
        F("number", "BP target with nephroprotective drugs in CKD?", "≤130/80 with an ACEi or ARB", "Protect the kidney and the heart at the same time.", ["≤140/90 with a beta-blocker", "≤150/90 with a calcium channel blocker", "≤120/70 with a loop diuretic"])
      ]),
      S("s13", "Uremia and the nerves", "LO 14: Effects of uremia on the central and peripheral nervous system.", [
        VS("neuro", "Cognitive decline, memory problems, insomnia, decreased DTRs and vibration sense. Early or late uremia?", "Early CNS effects", "Subtle first: thinking slows and falls begin.", ["Late CNS effects", "Peripheral neuropathy", "Autonomic neuropathy"]),
        VS("neuro", "Irritability, asterixis, lethargy, encephalopathy, seizures. Early or late?", "Late CNS effects", "Flapping tremor and seizures = severe uremia (dialysis indication).", ["Early CNS effects", "Peripheral neuropathy", "Autonomic neuropathy"]),
        VS("neuro", "Stocking-glove paresthesias, restless legs, foot drop?", "Peripheral neuropathy", "Uremic toxins damage long nerves first.", ["Early CNS effects", "Late CNS effects", "Autonomic neuropathy"]),
        F("finding", "Flapping tremor of the outstretched hands in a uremic patient?", "Asterixis", "A late, serious uremic sign.")
      ]),
      S("s14", "Uremia: gut and skin", "LO 15: Most common GI and dermatologic symptoms of uremia.", [
        F("finding", "GI symptoms of uremia?", "Metallic taste, nausea, anorexia, weight loss, gastritis, PUD and GI bleeding", "Urea breaks down to ammonia in the gut; bad platelets make it bleed."),
        F("finding", "Skin findings of uremia?", "Yellowish color, severe itching with scratch marks, nail changes", "Retained pigments and toxins; the itch can be miserable."),
        F("finding", "Uremic nail changes?", "Brown distal nail bed (half-and-half), splinter hemorrhages, pallor", "Look at the nails for a quick CKD clue.")
      ]),
      S("s15", "Nephrogenic systemic fibrosis", "LO 16: Pathophysiology, exam findings and prevention of NSF.", [
        F("cause", "What exposure causes NSF in CKD?", "Gadolinium (MRI contrast)", "Iodine (CT) hurts tubules; gadolinium (MRI) causes NSF in CKD."),
        CE("effect", "Gadolinium in a CKD patient. What does it do?", "Abnormally activates fibroblasts and macrophages (fibrosis)", "Skin, muscle, fascia, lungs and heart can thicken and scar."),
        F("finding", "NSF exam findings?", "Symmetric hard papules/plaques starting at ankles, legs, feet and hands, moving up; head spared", "Woody skin climbing up the limbs; early swelling looks like cellulitis."),
        F("test", "How is NSF diagnosed?", "Skin biopsy, weeks to months after exposure", "No blood test; the skin tells.", ["Serum gadolinium level", "MRI of the legs", "Antinuclear antibody"]),
        F("mgmt", "Treatment of NSF?", "No known treatment (chronic course), so prevent it", "That's why the gadolinium rule matters."),
        F("mgmt", "How to prevent NSF?", "Avoid gadolinium when GFR is below about 30-44 (use safer agents)", "And only trust eGFR when creatinine is stable.")
      ]),
      S("s16", "Anemia and bleeding in uremia", "LO 17: Effect of uremia on hematopoiesis; why uremic patients develop coagulopathies.", [
        F("list", "Three anemias in uremia?", "Low erythropoietin (anemia of CKD), iron deficiency, anemia of chronic inflammation", "Make less, absorb less iron, and inflammation blocks the rest."),
        CE("effect", "High hepcidin in CKD. What does it do?", "Traps iron so it can't be used", "Iron is in storage but locked away."),
        F("why", "Why do RBCs fall in uremia besides low EPO?", "Shorter RBC life span and iron loss", "Toxins shorten cell life; dialysis and bleeding lose iron."),
        CE("effect", "Why do uremic patients bleed?", "Platelet dysfunction (poor adhesion and aggregation from high BUN)", "Platelet COUNT is normal; the platelets just don't stick.", ["Low platelet count", "Low clotting factors", "Vitamin K deficiency"])
      ]),
      S("s17", "ESAs and iron", "LO 18: Treatment of anemia in CKD, target hemoglobin, role and black box warnings/adverse effects of ESAs; brand and generic names.", [
        VS("brand", "Epogen and Procrit are brand names of?", "Epoetin alfa", "The original ESA, given more often."),
        VS("brand", "Aranesp is the brand name of?", "Darbepoetin alfa", "Long-acting ESA: 'dar-B' lasts longer."),
        F("number", "Start an ESA when hemoglobin falls below what?", "10 (after other causes are excluded)", "Below 10, treat; check iron and other causes first.", ["13 (after other causes are excluded)", "12 (after other causes are excluded)", "7 (after other causes are excluded)"]),
        F("number", "Keep hemoglobin under what on an ESA?", "11", "Targeting ≥11 raises death, CV events and stroke (black box).", ["13", "15", "9"]),
        F("list", "ESA black box warnings?", "Death, CV events and stroke when targeting Hgb ≥11; thrombosis with rapid rise; tumor progression in cancer", "More blood isn't better: thick blood clots."),
        F("finding", "Two ESA adverse effects?", "Hypertension and seizures", "Hold the ESA until hypertensive urgency is controlled."),
        F("why", "Why give iron with an ESA?", "To overcome hepcidin resistance (iron must be available)", "The marrow can't build RBCs without iron."),
        F("test", "ESA monitoring?", "Hemoglobin weekly; iron studies before and during therapy", "Catch a rise that's too fast and keep iron up.", ["Platelet count monthly", "Hemoglobin yearly only", "Reticulocytes only once"])
      ]),
      S("s18", "Secondary hyperparathyroidism and renal osteodystrophy", "LO 19: Pathophysiology, symptoms, signs, treatment and prevention of SHPT and renal osteodystrophy.", [
        CE("effect", "CKD retains phosphate and makes less active vitamin D. What happens to calcium and PTH?", "Calcium falls and PTH rises (parathyroid hyperplasia)", "High phos + low vitamin D = low Ca, so the parathyroids work overtime."),
        VS("hpt", "CKD patient: low calcium, high PTH, phosphate >5.5?", "Secondary hyperparathyroidism", "The glands are responding normally to low Ca and high phos.", ["Tertiary hyperparathyroidism", "Primary hyperparathyroidism", "Hungry bone syndrome"]),
        F("finding", "Renal osteodystrophy symptoms?", "Bone pain, osteomalacia, fractures, weakness, calcification of valves and vessels", "Bone is robbed; calcium ends up in the wrong places."),
        F("mgmt", "Prevent SHPT from late stage 3b with what?", "Limit dietary phosphate", "Phosphate comes first: stop it at the mouth."),
        F("list", "High-phosphate foods to limit?", "Colas, beer, dairy, organ meats, sardines, chocolate, pizza", "Dark sodas and processed foods are phosphate bombs."),
        F("mgmt", "SHPT that fails medical treatment?", "Parathyroidectomy (subtotal 3½ glands, or total with forearm autotransplant)", "Forearm tissue is easy to reach if more must come out."),
        VS("hpt", "After parathyroidectomy, calcium keeps falling for days. Why?", "Hungry bone syndrome", "Starved bones grab calcium once PTH drops.", ["Tertiary hyperparathyroidism", "Recurrent secondary hyperparathyroidism", "Vitamin D toxicity"])
      ]),
      S("s19", "SHPT drugs: what, how and when (brand ⇄ generic)", "LOs 20-21: Treatment of SHPT; mechanism and place in therapy of Rayaldee, PhosLo, Renvela/Renagel, lanthanum, Rocaltrol, Zemplar and Sensipar; trade and generic names.", [
        F("list", "SHPT treatment ladder in order?", "Diet → phosphate binders → vitamin D → calcimimetic → surgery", "Stop phosphate, then replace D, then quiet the gland, then cut."),
        F("why", "When must phosphate binders be taken?", "With meals", "They bind phosphate in the food in the gut; no food, nothing to bind.", ["At bedtime", "On an empty stomach", "Once weekly"]),
        VS("brand", "PhosLo (generic)?", "Calcium acetate", "PhosLo = calcium binder: watch for high calcium."),
        VS("brand", "Renvela / Renagel (generic)?", "Sevelamer", "Non-calcium binder."),
        VS("brand", "Fosrenol (generic)?", "Lanthanum carbonate", "Non-calcium binder, chewable."),
        VS("brand", "Rocaltrol (generic)?", "Calcitriol", "Rocaltrol = the active vitamin D the kidney can't make."),
        VS("brand", "Sensipar (generic)?", "Cinacalcet", "Sensi-par = SENSItizes the PARathyroid."),
        VS("brand", "Zemplar (generic)?", "Paricalcitol", "PARicalcitol targets the PARathyroid."),
        VS("brand", "Rayaldee (generic)?", "Calcifediol", "A vitamin D prohormone."),
        VS("shptdrug", "Calcium-containing phosphate binder?", "PhosLo (calcium acetate)", "Calcium binders can cause hypercalcemia."),
        VS("shptdrug", "Non-calcium phosphate binder that is chewable?", "Fosrenol (lanthanum)", "Lanthanum: chew it with meals."),
        VS("shptdrug", "Extended-release vitamin D3 prohormone for CKD 3-4, NOT for ESRD?", "Rayaldee (calcifediol)", "Still needs the kidney's 1-hydroxylation, so not in stage 5."),
        VS("shptdrug", "Active vitamin D itself (oral or IV)?", "Rocaltrol (calcitriol)", "Already 1,25: works without the kidney."),
        VS("shptdrug", "Vitamin D analog that targets the parathyroid with less gut and bone effect?", "Zemplar (paricalcitol)", "Lowers PTH with less risk of raising Ca and phos."),
        VS("shptdrug", "Calcimimetic for persistent SHPT on HD despite other treatment?", "Sensipar (cinacalcet)", "Tricks the calcium sensor into thinking Ca is high, so PTH drops."),
        VS("shptdrug", "Vitamin D analog that must be activated by the liver?", "Hectorol (doxercalciferol)", "A 1-hydroxylated prodrug: needs the liver, not the kidney."),
        CE("effect", "Cinacalcet starts working. What happens to PTH?", "PTH falls", "The gland 'sees' more calcium than is there and shuts off."),
        F("drug", "Non-calcium binders named in the lecture?", "Sevelamer (Renvela/Renagel), lanthanum (Fosrenol), sucroferric oxyhydroxide (Velphoro)", "Preferred when calcium is high or normal.", ["Calcium acetate (PhosLo) and calcium carbonate", "Calcitriol (Rocaltrol) and paricalcitol (Zemplar)", "Cinacalcet (Sensipar) and calcifediol (Rayaldee)"])
      ])
    ]
  });
})();
