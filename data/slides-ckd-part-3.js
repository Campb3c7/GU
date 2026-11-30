/* AKI & CKD Part III (Gulczinski): CKD, dialysis access, HD, PD, transplant, costs and no treatment, slide by slide.
   Slide text: data/slide-text-ckd-part-3.js (generated). Pictures: images/ckd3-slides/. Slides left blank for class
   (25, 31, 45) have standard-teaching answers marked as such. Question ids "ckd-part-3|s<slide>|<i>",
   "ckd-part-3|<lo>|r|<i>": only append. */
(function () {
  "use strict";
  var S = SlideStudy.S, Q = SlideStudy.Q;
  var NOTE = "<p class=\"ss-note\">The slide leaves this blank for class; the bold answer is standard teaching.</p>";

  SlideStudy.lecture({
    id: "ckd-part-3",
    title: "CKD Part III: CKD, dialysis and transplant",
    short: "CKD Part III",
    by: "Gulczinski",
    img: "images/ckd3-slides/slide-{nnn}.webp",
    los: [
      /* ---------------------------------------------------------------- 1 */
      {
        id: "lo1", label: "LO 1", title: "CKD: definition, who gets it, and staging",
        objective: "List the two most common causes of CKD in adults and in children under 18. Recall the epidemiology of CKD in the United States.",
        slides: [
          S(1, "Title: AKI and CKD, Part III", {
            why: "<p>Part III is CKD: who gets it, how it is staged by eGFR and albuminuria, how to slow it, then the three kinds of renal replacement therapy (HD, PD, transplant), access, costs, and choosing no treatment. Part IV is the complications of uremia and the CKD drugs.</p>"
          }),
          S(2, "AKI versus CKD", {
            why: "<p>A drop in GFR that lasts <b>3 months</b> is CKD rather than AKI. CKD is <b>progressive and irreversible</b>, often ending in ESRD. It affects <b>37 million Americans</b>, about <b>1 in 7 adults (15%)</b>.</p>",
            q: [
              Q("How long must reduced kidney function last to be called CKD rather than AKI?", "3 months", ["48 hours", "7 days", "1 year"], "The slide sets the line at 3 months."),
              Q("About what share of US adults have CKD?", "1 in 7 (15%)", ["1 in 100", "1 in 3", "1 in 2"], "37 million Americans, about 15% of adults, have CKD.")
            ]
          }),
          S(3, "CKD statistics", {
            why: "<p>CKD hits <b>30-40% of diabetics</b> and <b>20-25% of hypertensives</b>. Up to <b>90%</b> of people with CKD do not know it. It is the <b>9th leading cause of death</b>. <b>Proteinuria is the strongest predictor of progression.</b></p>",
            q: [
              Q("What is the strongest predictor of CKD progression?", "Proteinuria", ["Age", "Serum potassium", "Blood glucose"], "The slide names proteinuria as the strongest predictor."),
              Q("About what share of adults with CKD do not know they have it?", "Up to 90%", ["About 10%", "About 25%", "None"], "CKD is silent, so most people are unaware."),
              Q("About what share of people with diabetes have CKD?", "30-40%", ["1-2%", "5-10%", "80-90%"], "CKD affects 30-40% of diabetics.")
            ]
          }),
          S(4, "Who gets CKD", {
            why: "<p>Highest in people <b>over 65</b>. <b>African Americans 3-4×</b> more (more hypertension). <b>Women</b> have more CKD (14% vs 12%), but <b>men</b> make up more of ESRD (57% vs 43%).</p>",
            q: [
              Q("Which group has the highest incidence of CKD?", "Adults older than 65", ["Children", "Adults 18-44", "Pregnant women"], "CKD incidence is highest after 65."),
              Q("Why are African Americans disproportionately affected by CKD?", "A higher propensity to develop hypertension", ["Lower muscle mass", "More kidney stones", "More use of NSAIDs"], "The slide ties the 3-4 times higher risk to hypertension."),
              Q("Which sex makes up more of the ESRD population?", "Men (57%)", ["Women (57%)", "Equal", "Women (90%)"], "Women have more CKD but men have more ESRD.")
            ]
          }),
          S(5, "CKD population chart", {
            pic: "<ul><li>Bar chart of CKD prevalence (%): ages 18-44 6.0, 45-64 12.4, 65+ 38.1; men 12.4, women 14.3; non-Hispanic Whites 12.7, non-Hispanic Blacks 16.3, non-Hispanic Asians 12.9, Hispanics 13.6</li></ul>",
            why: "<p>More than a third of people <b>65+ (38%)</b> have CKD. More than <b>360 people a day</b> in the US start ESRD treatment.</p>",
            q: [
              Q("About what share of adults 65 and older have CKD on the chart?", "38%", ["6%", "12%", "60%"], "The 65+ bar is 38.1%.")
            ]
          }),
          S(6, "A silent disease", {
            why: "<p>CKD is usually <b>asymptomatic</b> for a long time. Only <b>60%</b> with advanced CKD know their kidneys are poor, partly because clinicians do not discuss it. Once established, it <b>almost always progresses</b>.</p>",
            q: [
              Q("Once CKD is established, what usually happens?", "It almost always progresses", ["It usually reverses", "It stays stable forever", "It turns into AKI"], "The slide says established CKD almost always progresses."),
              Q("Only about what share of patients with advanced CKD know their kidney function is poor?", "60%", ["10%", "95%", "100%"], "Many are never told, partly because they feel fine.")
            ]
          }),
          S(7, "Staging by eGFR", {
            why: "<p>G1 &gt; 90 (damage, normal GFR); G2 60-89; <b>G3a 45-59</b>; <b>G3b 30-44</b>; <b>G4 15-29</b>; <b>G5 &lt; 15 or dialysis</b>. Only <b>stage 3 or higher</b> is considered clinically significant. Hook: 90, 60, 45, 30, 15 (standard teaching).</p>",
            q: [
              Q("What eGFR range is stage G3b?", "30-44", ["45-59", "15-29", "60-89"], "G3b is 30-44 mL/min/1.73 m²."),
              Q("What eGFR range is stage G4?", "15-29", ["30-44", "Less than 15", "45-59"], "G4 is severely decreased, 15-29."),
              Q("Which CKD stage defines kidney failure?", "G5: eGFR under 15 or on dialysis", ["G3a", "G4", "G2"], "Stage 5 is kidney failure."),
              Q("From which stage is CKD considered clinically significant?", "Stage 3", ["Stage 1", "Stage 2", "Stage 5 only"], "The slide says only stage III or higher is clinically significant.")
            ]
          }),
          S(8, "Staging by albuminuria", {
            pic: "<ul><li>Albuminuria categories in CKD: <b>A1</b> ACR &lt; 30 mg/g, normal to mildly increased; <b>A2</b> 30-300, moderately increased; <b>A3</b> &gt; 300, severely increased (includes nephrotic syndrome, ACR &gt; 2220 mg/g). ACR 30-300 mg/g for &gt; 3 months indicates CKD.</li></ul>",
            why: "<p>Stage by <b>G</b> (eGFR) <b>and A</b> (spot urine albumin-to-creatinine ratio): <b>A1 &lt; 30</b>, <b>A2 30-300</b>, <b>A3 &gt; 300</b> mg/g. GFR 55 + ACR 20 = <b>G3aA1</b>. Every CKD patient should be screened for albuminuria; two positive tests over 3+ months is the key marker of damage (speaker notes).</p>",
            q: [
              Q("Which test classifies albuminuria in CKD?", "Spot urine albumin-to-creatinine ratio", ["24-hour urine sodium", "Urine dipstick for blood", "Serum albumin"], "Albuminuria is staged by the spot ACR."),
              Q("What ACR range is stage A2?", "30-300 mg/g", ["Less than 30 mg/g", "More than 300 mg/g", "More than 2,220 mg/g"], "A2 is moderately increased, 30-300."),
              Q("A patient has an eGFR of 38 and an ACR of 450 mg/g. What is the stage?", "G3bA3", ["G3aA2", "G4A3", "G3bA2"], "eGFR 30-44 is G3b and ACR over 300 is A3.")
            ]
          })
        ],
        review: [
          Q("A 70-year-old has an eGFR of 52 for 6 months and an ACR of 15 mg/g. How is she staged?", "G3aA1", ["G2A1", "G3bA2", "Not CKD"], "eGFR 45-59 is G3a and ACR under 30 is A1."),
          Q("Which statement about CKD in the US is true?", "Most people with CKD do not know they have it", ["It is rare in diabetics", "It usually reverses", "It is the leading cause of death"], "Up to 90% are unaware, and it is the 9th leading cause of death."),
          Q("A patient's eGFR drops from 80 to 50 after a hospital stay and recovers in 2 weeks. Is this CKD?", "No, it did not last 3 months", ["Yes, any drop is CKD", "Yes, because eGFR fell below 60", "Only if albumin was checked"], "CKD requires 3 months of reduced function."),
          Q("Which finding best predicts that CKD will progress?", "Heavy proteinuria", ["Normal blood pressure", "Female sex", "Low BUN"], "Proteinuria is the strongest predictor of progression.")
        ]
      },
      /* ---------------------------------------------------------------- 4 */
      {
        id: "lo4", label: "LO 4", title: "Treating albuminuria",
        objective: "List the general measures that are used to slow the progression of CKD.",
        slides: [
          S(9, "Treating albuminuria: A1", {
            why: "<p>First control what causes it: <b>DM, HTN, lupus, amyloidosis</b>. <b>A1 + hypertension</b> → <b>RAAS inhibitor</b> (ACEi or ARB). <b>A1 + diabetes</b> → <b>SGLT-2 inhibitor</b> (for example empagliflozin/Jardiance, dapagliflozin/Farxiga; standard teaching).</p>",
            q: [
              Q("A patient with A1 albuminuria and hypertension should start:", "A RAAS inhibitor", ["An SGLT-2 inhibitor only", "A loop diuretic", "No medication"], "A1 with HTN calls for an ACEi or ARB."),
              Q("A patient with A1 albuminuria and diabetes should start:", "An SGLT-2 inhibitor", ["A RAAS inhibitor only", "Insulin only", "A thiazide"], "A1 with diabetes calls for an SGLT-2 inhibitor.")
            ]
          }),
          S(10, "Treating albuminuria: A2 and A3", {
            why: "<p><b>A2 or A3</b>: start <b>both a RAAS inhibitor and an SGLT-2 inhibitor</b>, with or without HTN or DM. Heavy albuminuria causes <b>edema</b>: <b>2 g/day sodium</b>, compression hose, elevate the feet, consider a diuretic, watch for venous stasis ulcers.</p>",
            q: [
              Q("A patient with A3 albuminuria and no diabetes or hypertension should start:", "Both a RAAS inhibitor and an SGLT-2 inhibitor", ["Nothing, since there is no DM or HTN", "A RAAS inhibitor only", "Prednisone"], "All A2 and A3 patients get both, regardless of HTN or DM."),
              Q("What sodium intake does the slide recommend for edema from albuminuria?", "2 grams per day", ["6 grams per day", "500 mg per day", "No limit"], "A low-sodium diet of 2 g/day."),
              Q("Which skin problem should you watch for with albuminuria-related edema?", "Venous stasis ulcers", ["Psoriasis", "Acne", "Melanoma"], "Chronic leg edema can lead to stasis ulcers.")
            ]
          }),
          S(11, "Prognosis by GFR and albuminuria", {
            pic: "<ul><li>KDIGO 2012 heat map, prognosis of CKD by GFR (G1 ≥ 90, G2 60-89, G3a 45-59, G3b 30-44, G4 15-29, G5 &lt; 15) and albuminuria (A1 &lt; 30, A2 30-299, A3 ≥ 300 mg/g). Green = low risk, yellow = moderately increased, orange = high, red = very high risk. Risk climbs both down (lower GFR) and right (more albumin).</li></ul>",
            why: "<p>Risk rises with <b>both</b> lower GFR and more albuminuria. Even a normal GFR with A3 albuminuria is <b>high risk</b>.</p>",
            q: [
              Q("On the KDIGO heat map, what makes risk higher?", "Lower GFR and more albuminuria", ["Higher GFR only", "Less albuminuria", "Younger age"], "Risk climbs with each step down in GFR and up in albuminuria."),
              Q("A patient with G1 (normal GFR) and A3 albuminuria is at what risk level?", "High", ["Low", "No risk", "Moderately low"], "Heavy albuminuria is high risk even with a normal GFR.")
            ]
          })
        ],
        review: [
          Q("A 55-year-old with type 2 diabetes and HTN has an ACR of 180 mg/g. Which regimen fits the deck?", "ACE inhibitor or ARB plus an SGLT-2 inhibitor", ["SGLT-2 inhibitor only", "ACE inhibitor plus ARB", "Loop diuretic only"], "A2 albuminuria calls for both a RAAS inhibitor and an SGLT-2 inhibitor."),
          Q("A hypertensive non-diabetic with an ACR of 20 mg/g should be on:", "A RAAS inhibitor", ["An SGLT-2 inhibitor alone", "Both drugs", "No drug"], "A1 with HTN gets a RAAS inhibitor."),
          Q("Which disorders should be controlled first to limit albuminuria?", "Diabetes, hypertension, lupus and amyloidosis", ["Asthma and COPD", "Migraine and epilepsy", "Gout and osteoarthritis"], "These are the causes listed on the slide.")
        ]
      },
      /* ---------------------------------------------------------------- 1b */
      {
        id: "lo1b", label: "LO 1", title: "Causes of CKD in adults and children",
        objective: "List the two most common causes of CKD in adults and in children under 18.",
        slides: [
          S(12, "Etiology of CKD", {
            why: "<p>Adults: <b>diabetes and hypertension</b>. Others: glomerular disease, <b>ADPKD</b>, tubulo-interstitial disease, vascular (emboli, RAS, vasculitis), infections (hepatitis, HIV, syphilis), drugs (heroin, contrast, anti-rejection), obstruction (prostate, tumor, neurogenic bladder).</p>",
            q: [
              Q("What are the two major causes of CKD and ESRD in adults?", "Diabetes and hypertension", ["Glomerulonephritis and PKD", "Kidney stones and UTIs", "Lupus and amyloidosis"], "DM and HTN lead in adults."),
              Q("Which infection is listed as a cause of CKD?", "HIV", ["Influenza", "Strep throat", "Mononucleosis"], "Chronic viral hepatitis, HIV and syphilis are listed.")
            ]
          }),
          S(13, "Causes of ESRD in children", {
            pic: "<ul><li>Pie chart, overall etiologies of ESRD in adults and children in the US (USRDS 2016, n = 726,331): diabetes 38%, high blood pressure 26%, glomerulonephritis 16%, other cause 15% (includes polycystic kidney disease), unknown 5%</li></ul>",
            why: "<p>Under 18: <b>polycystic kidney disease and glomerulonephritis</b>. Overall ESRD: diabetes 38%, hypertension 26%, GN 16%.</p>",
            q: [
              Q("What are the most common causes of CKD in people younger than 18?", "Polycystic kidney disease and glomerulonephritis", ["Diabetes and hypertension", "Stones and reflux", "Lupus and HIV"], "In children, PCKD and GN lead."),
              Q("What share of ESRD in the US is due to diabetes on the pie chart?", "38%", ["16%", "26%", "5%"], "Diabetes is the largest slice at 38%.")
            ]
          }),
          S(14, "Diagnosis, CV risk and symptoms", {
            why: "<p><b>Biopsy</b> is the most definitive test of cause but is done only when the cause is unclear. CKD is an <b>independent risk factor for CV disease</b>. Most are asymptomatic until <b>stage 3b or 4</b>, and early symptoms are mild and vague.</p>",
            q: [
              Q("When is a renal biopsy done in CKD?", "Only when the cause is unclear", ["In every patient", "Never", "Only in children"], "Otherwise the cause is assumed from the history."),
              Q("CKD is an independent risk factor for:", "Cardiovascular disease", ["Lung cancer", "Asthma", "Hypothyroidism only"], "CKD itself raises CV risk.")
            ]
          })
        ],
        review: [
          Q("A 12-year-old has ESRD. Which cause is most likely?", "Glomerulonephritis or polycystic kidney disease", ["Type 2 diabetes", "Hypertension", "NSAID use"], "In children, PCKD and GN are most common."),
          Q("A 64-year-old with 20 years of diabetes has CKD 3b. Is a biopsy needed to find the cause?", "No, the cause is assumed from the history", ["Yes, always", "Yes, before any treatment", "Only if eGFR is normal"], "Biopsy is reserved for unclear causes.")
        ]
      },
      /* ---------------------------------------------------------------- 2 */
      {
        id: "lo2", label: "LO 2-3", title: "Symptoms, signs, and why CKD causes overload, high K and low Na",
        objective: "Describe the symptoms and physical exam findings of CKD as it progresses, and why CKD patients are vulnerable to fluid overload, edema, hyperkalemia, and hyponatremia.",
        slides: [
          S(15, "Signs and symptoms of CKD, part 1", {
            pic: "<ul><li>Photo of a hand with yellowish (carotenemic) skin discoloration</li></ul>",
            why: "<p><b>General</b>: chronically ill, malaise, fatigue, weakness. <b>GI</b>: anorexia, N/V, <b>metallic taste</b>, <b>hiccups</b>. <b>Skin</b>: yellow (carotenemic) color, easy bruising, severe itching.</p>",
            q: [
              Q("Which GI symptom is classic for uremia?", "A metallic taste in the mouth", ["Bloody diarrhea", "Dysphagia to solids", "Heartburn only after meals"], "Metallic taste, anorexia, N/V and hiccups are listed."),
              Q("What skin color change does CKD cause?", "Yellowish (carotenemic) discoloration", ["Bronze", "Blue", "Bright red"], "Uremic skin looks yellow.")
            ]
          }),
          S(16, "Signs and symptoms of CKD, part 2", {
            pic: "<ul><li>Photo of a hand in an asterixis (flapping) position</li></ul>",
            why: "<p><b>Neuro</b>: cognitive deficits, irritability, poor concentration, <b>restless legs</b>, <b>clonus and asterixis</b>, rarely coma. <b>CV</b>: overload (rales, cardiomegaly, edema) and, with uncontrolled uremia, <b>pericarditis with a friction rub</b>.</p>",
            q: [
              Q("A patient with CKD has a flapping tremor of the outstretched hands. What is it?", "Asterixis", ["Essential tremor", "Chorea", "Myoclonic seizure"], "Asterixis is a neuro sign of uremia."),
              Q("What cardiac sign suggests uremic pericarditis?", "A pericardial friction rub", ["An S4 gallop", "A carotid bruit", "A diastolic rumble"], "Uncontrolled uremia causes pericarditis with a rub.")
            ]
          }),
          S(17, "Natural history: losing nephrons", {
            why: "<p>Each kidney starts with about <b>1 million nephrons</b>. As nephrons die, survivors <b>hyperfilter</b>, making more <b>reactive oxygen species</b>, and higher glomerular pressure causes <b>sclerosis</b> of the capillary tufts: a vicious cycle.</p>",
            q: [
              Q("About how many nephrons does each kidney have at birth?", "One million", ["Ten thousand", "One hundred thousand", "Ten million"], "The slide gives one million per kidney."),
              Q("Why does CKD keep progressing once nephrons are lost?", "Surviving nephrons hyperfilter, raising pressure and causing sclerosis", ["New nephrons grow too fast", "The ureters narrow", "Erythropoietin rises"], "Hyperfiltration stresses and scars the remaining glomeruli.")
            ]
          }),
          S(18, "Natural history: acid, potassium, volume and sodium", {
            why: "<p>Late CKD cannot <b>make enough bicarbonate</b>, <b>excrete organic acids</b> or <b>excrete potassium</b>, so patients get <b>metabolic acidosis, hyperkalemia and volume overload</b>, and <b>hyponatremia</b> from dilution (hypervolemia).</p>",
            q: [
              Q("Why do patients with severe CKD become hyponatremic?", "Hypervolemia dilutes the sodium", ["They lose sodium in diarrhea", "They make too much aldosterone", "They drink salt water"], "Retained water dilutes serum sodium."),
              Q("Why do patients with severe CKD become hyperkalemic?", "They cannot excrete enough potassium", ["They absorb too much potassium in the gut", "Their aldosterone is too high", "Their cells release potassium due to insulin"], "Failing kidneys cannot excrete potassium."),
              Q("Why do patients with severe CKD develop metabolic acidosis?", "They cannot make enough bicarbonate or excrete organic acids", ["They hyperventilate", "They vomit acid", "They retain CO2"], "The kidney cannot keep up with daily acid.")
            ]
          })
        ],
        review: [
          Q("A CKD 4 patient has itching, hiccups, a metallic taste and restless legs. What do these share?", "They are symptoms of uremia", ["They are drug side effects", "They are signs of AKI", "They are unrelated"], "All are uremic symptoms across skin, GI and neuro systems."),
          Q("A CKD 5 patient has edema, Na 129 and K 5.9. What explains both labs?", "Failing kidneys cannot excrete water or potassium", ["Excess aldosterone", "Diarrhea", "Too much salt intake"], "Water retention dilutes sodium and potassium builds up."),
          Q("At what stage do most CKD patients first notice symptoms?", "Stage 3b or 4", ["Stage 1", "Stage 2", "Never"], "Symptoms usually appear late.")
        ]
      },
      /* ---------------------------------------------------------------- 4b */
      {
        id: "lo4b", label: "LO 4", title: "Slowing CKD, reversible worsening, and when to refer",
        objective: "List the general measures that are used to slow the progression of CKD.",
        slides: [
          S(19, "Goals of CKD care", {
            why: "<p>Four goals: <b>slow progression</b>; find and fix <b>reversible causes</b>; treat <b>complications</b>; <b>prepare for RRT</b> (dialysis or transplant).</p>",
            q: [
              Q("Which is one of the four goals of conservative CKD care?", "Preparing the patient for renal replacement therapy", ["Curing the CKD with steroids", "Avoiding all medications", "Increasing protein intake"], "Preparing for dialysis or transplant is the fourth goal.")
            ]
          }),
          S(20, "Slowing CKD: diet", {
            why: "<p>Restrict <b>sodium, potassium and phosphorus</b> (add medications if diet is not enough). <b>Fluid restriction 1200-1500 mL/day</b> if overloaded. Diabetes to an <b>A1c of 7%</b>.</p>",
            q: [
              Q("What daily fluid restriction does the slide give for CKD patients with volume overload?", "1200-1500 mL", ["500 mL", "3000 mL", "No restriction"], "Fluid is limited to 1200-1500 cc/day when overload is a problem."),
              Q("What A1c goal does the slide give for diabetics with CKD?", "7%", ["5%", "9%", "10%"], "Aggressive diabetes control to an A1c of 7%."),
              Q("Which three dietary items are restricted in CKD?", "Sodium, potassium and phosphorus", ["Protein, fat and fiber", "Calcium, iron and zinc", "Water, vitamin C and folate"], "These build up when the kidney fails.")
            ]
          }),
          S(21, "Slowing CKD: blood pressure", {
            why: "<p>BP goal <b>≤ 130/80</b>; most patients need <b>2-3 drugs</b>. Nephroprotective: <b>ACE inhibitors, ARBs</b>, possibly calcium channel blockers.</p>",
            q: [
              Q("What blood pressure goal does the slide give for CKD?", "130/80 or less", ["140/90 or less", "150/90 or less", "120/60 or less"], "Aggressive control to 130/80 or lower."),
              Q("How many antihypertensives does the average CKD patient need?", "2-3", ["None", "1", "5-6"], "Most need two or three drugs."),
              Q("Which drug classes are nephroprotective?", "ACE inhibitors and ARBs", ["Beta blockers and nitrates", "Thiazides and loop diuretics", "NSAIDs and steroids"], "ACEi and ARBs protect the kidney.")
            ]
          }),
          S(22, "Reversible causes of acute worsening", {
            why: "<p>When CKD suddenly worsens, look for: <b>low perfusion</b> (hypotension, or severe hypertension), <b>obstruction or infection</b>, and <b>nephrotoxins</b>: diuretics and ACEi/ARBs are usually protective but can turn nephrotoxic (for example with dehydration).</p>",
            q: [
              Q("A stable CKD patient's creatinine jumps after a bout of vomiting while on lisinopril and furosemide. What is the likely cause?", "Low perfusion made worse by the ACEi and diuretic", ["Natural progression", "Kidney cancer", "Too much protein"], "Normally protective drugs become nephrotoxic with volume loss."),
              Q("Which is a reversible cause of acute worsening of CKD?", "Urinary obstruction", ["Age", "Ethnicity", "Duration of diabetes"], "Obstruction and infection are fixable.")
            ]
          }),
          S(23, "When to refer to nephrology", {
            why: "<p>Refer as GFR approaches <b>40</b> (still stage 3b). In 3b, protect function by treating DM and HTN to goal and continuing nephroprotective drugs. At <b>stage 4</b>, start the <b>RRT discussion</b>.</p>",
            q: [
              Q("At about what GFR should a CKD patient be referred to nephrology?", "As GFR approaches 40", ["When GFR is under 10", "At GFR 90", "Only when dialysis is needed"], "Referral is advised in stage 3b near a GFR of 40."),
              Q("At which stage does the discussion of renal replacement therapy begin?", "Stage 4", ["Stage 2", "Stage 3a", "Only at stage 5"], "The RRT discussion starts in stage IV.")
            ]
          }),
          S(24, "The nephrologist's role", {
            why: "<p>The nephrologist and patient choose together among <b>HD, PD or transplant</b>. CKD complications and hypertension are increasingly managed by the nephrologist.</p>",
            q: [
              Q("Who decides on the type of renal replacement therapy?", "The nephrologist and the patient together", ["The PCP alone", "The insurance company", "The vascular surgeon alone"], "It is a shared decision.")
            ]
          }),
          S(25, "Labs, access and transplant referral", {
            html: "<ul><li>Lab abnormalities are also aggressively managed by the nephrologist treating a CKD patient. Which are common? <b>Hyperkalemia, hyperphosphatemia, hypocalcemia, high PTH, metabolic acidosis and anemia</b></li><li>If the patient is progressing at stage IV CKD, the patient is referred to vascular surgery for HD vascular access or PD access if dialysis is felt to be imminent.</li><li>The patient is also referred to a tertiary center for renal transplant consideration.</li></ul>" + NOTE,
            why: "<p>Progressing in <b>stage 4</b>: refer to <b>vascular surgery</b> for HD or PD access and to a <b>transplant center</b>.</p>",
            q: [
              Q("A stage 4 CKD patient is progressing. Who should they be referred to for access?", "Vascular surgery", ["Interventional cardiology", "Urology", "Gastroenterology"], "Vascular surgery creates HD or PD access."),
              Q("Which lab abnormality is common in late CKD?", "Hyperphosphatemia", ["Hypokalemia", "Polycythemia", "Hypercalcemia"], "Phosphorus builds up as the kidney fails (standard teaching).")
            ]
          })
        ],
        review: [
          Q("A CKD 3b diabetic has BP 148/88 on lisinopril. What is the next step?", "Add a second antihypertensive to reach 130/80 or less", ["Stop lisinopril", "Accept the BP", "Start an NSAID"], "Most CKD patients need 2-3 drugs to reach the goal."),
          Q("A CKD 3a patient on an ACEi and diuretic gets gastroenteritis and AKI. What should you do with those drugs while dehydrated?", "Hold them until volume is restored", ["Double the doses", "Add an NSAID", "Continue them unchanged"], "With volume loss these protective drugs become nephrotoxic (standard teaching)."),
          Q("A patient with eGFR 22 and rising creatinine asks when to plan dialysis access. What is right?", "Now, by referring to vascular surgery", ["Only after starting dialysis", "When eGFR is 60", "Never, use a catheter"], "Progressing stage 4 patients get access referrals."),
          Q("Which is NOT one of the dietary restrictions for CKD on the slide?", "Fiber", ["Sodium", "Potassium", "Phosphorus"], "Sodium, potassium and phosphorus are restricted.")
        ]
      },
      /* ---------------------------------------------------------------- 7 */
      {
        id: "lo7", label: "LO 7, 10", title: "Renal replacement therapy: when, which, and outcomes",
        objective: "Know when RRT starts, the three choices and their use, and dialysis outcomes.",
        slides: [
          S(26, "When to start RRT", {
            why: "<p>Start at <b>GFR 10-15</b>, or higher with ESRD manifestations, often by shared decision. Manifestations (recurrent): <b>acidosis pH &lt; 7.1</b>, <b>overload resistant to diuresis</b>, <b>K+ &gt; 5.5 resistant to therapy</b>, <b>encephalopathy or uremic pericarditis</b>, intractable GI symptoms.</p>",
            q: [
              Q("At what GFR is renal replacement therapy usually started?", "10-15 mL/min", ["30-40 mL/min", "45-60 mL/min", "Below 2 mL/min"], "RRT starts at a GFR of 10-15 or higher with ESRD manifestations."),
              Q("Which pH defines the metabolic acidosis that prompts RRT?", "Less than 7.1", ["Less than 7.35", "Less than 7.4", "Greater than 7.45"], "Recurrent acidosis with pH below 7.1 is listed.")
            ]
          }),
          S(27, "Three choices of RRT", {
            why: "<p><b>HD</b> (in center or home), <b>PD</b> (home), <b>transplant</b> (living or deceased donor). Dialysis in 2025: <b>86% in-center HD</b>, <b>2% home HD</b>, <b>12% PD</b>. 31% of people needing RRT have a transplant.</p>",
            q: [
              Q("Which dialysis type do most US patients use?", "In-center hemodialysis", ["Home hemodialysis", "Peritoneal dialysis", "Transplant"], "86% receive in-center HD."),
              Q("What share of US dialysis patients do PD at home?", "12%", ["2%", "50%", "86%"], "About 12% perform PD at home.")
            ]
          }),
          S(28, "ESRD statistics", {
            why: "<p><b>880,000</b> Americans have ESRD; they are <b>&lt; 1%</b> of Medicare patients but use <b>7%</b> of its budget. <b>69% on dialysis, 31% transplanted</b>. Need for kidneys rises <b>8% a year</b>.</p>",
            q: [
              Q("ESRD patients are under 1% of Medicare patients but use what share of its budget?", "7%", ["1%", "25%", "50%"], "ESRD consumes about 7% of the Medicare budget.")
            ]
          }),
          S(29, "Survival on dialysis", {
            why: "<p>Dialysis shortens life most on <b>HD</b>: <b>20-25% die in the first year</b>, only <b>35% alive at 5 years</b>. Most common cause of death: <b>cardiovascular disease</b>. Most common cause of <b>sudden death: hyperkalemia</b>, usually from diet non-compliance or missed dialysis.</p>",
            q: [
              Q("What is the most common cause of death overall in ESRD?", "Cardiovascular disease", ["Infection", "Hyperkalemia", "Cancer"], "CVD is the top cause of death in ESRD."),
              Q("What is the most common cause of sudden death in ESRD?", "Hyperkalemia", ["Pulmonary embolism", "Stroke", "Hypoglycemia"], "Usually after missed dialysis or dietary non-compliance."),
              Q("About what share of dialysis patients are alive at 5 years?", "35%", ["10%", "65%", "90%"], "Only about 35% survive 5 years.")
            ]
          })
        ],
        review: [
          Q("A HD patient misses two sessions and is found dead at home. What is the most likely cause?", "Hyperkalemia", ["Hypoglycemia", "Anemia", "Hypercalcemia"], "Missed dialysis is a classic setup for fatal hyperkalemia."),
          Q("A CKD 5 patient with GFR 18 has uremic pericarditis. Should RRT start even though GFR is above 15?", "Yes, ESRD manifestations justify starting at a higher GFR", ["No, wait for GFR under 10", "No, pericarditis is not related", "Only if potassium is normal"], "Manifestations such as pericarditis prompt RRT regardless of GFR."),
          Q("Which RRT option has the best survival?", "Kidney transplant", ["In-center HD", "Home HD", "PD"], "Transplant has far better survival than dialysis.")
        ]
      },
      /* ---------------------------------------------------------------- 5 */
      {
        id: "lo5", label: "LO 5", title: "Hemodialysis access: catheters, grafts and fistulas",
        objective: "Compare and contrast the three types of vascular access for hemodialysis with regards to the technique of creation, the immediacy of use, primary and secondary failure rates, complications, overall cost, and impact on morbidity and mortality of the HD patient.",
        slides: [
          S(30, "What hemodialysis does", {
            why: "<p>HD tries to do <b>48-72 hours</b> of kidney cleaning in about <b>4 hours</b>. Blood leaves from the <b>arterial</b> side of the access, goes through the machine, and returns by the <b>venous</b> side.</p>",
            q: [
              Q("About how long is a typical HD session that replaces 48-72 hours of kidney work?", "About 4 hours", ["About 30 minutes", "About 12 hours", "About 24 hours"], "HD compresses days of cleaning into about 4 hours."),
              Q("From which side of the access is blood removed during HD?", "Arterial side", ["Venous side", "Either side, randomly", "Neither, it is drained from the abdomen"], "Blood is removed arterially and returned venously.")
            ]
          }),
          S(31, "Three kinds of access; tunneled catheters", {
            html: "<ul><li>Patients who need HD must first have an access: a temporary central venous dialysis catheter, or a permanent AV graft or a permanent AV fistula.</li><li>Types of access:</li><li>Tunneled central venous HD catheters: large double lumen catheters that are tunneled under the skin before entering the major vein.</li><li>Major complication is <b>infection</b>. Only suitable for short term use in an ideal world.</li></ul>" + NOTE,
            why: "<p>Access options: <b>catheter</b> (temporary), <b>AV graft</b> or <b>AV fistula</b> (permanent). A tunneled catheter is a large double-lumen line tunneled under the skin; its <b>major complication is infection</b> (bacteremia), so ideally it is short-term only.</p>",
            q: [
              Q("What is the major complication of tunneled HD catheters?", "Infection", ["Aneurysm", "Vascular steal", "Slow maturation"], "Catheters are the access most prone to bloodstream infection (standard teaching)."),
              Q("Which HD access types are permanent?", "AV graft and AV fistula", ["Tunneled and non-tunneled catheters", "Femoral catheter and graft", "PD catheter only"], "Grafts and fistulas are permanent; catheters are temporary.")
            ]
          }),
          S(32, "Tunneled IJ catheter", {
            pic: "<ul><li>Diagram of a tunneled dialysis catheter exiting the right chest and tunneling under the skin into the internal jugular vein</li></ul>",
            why: "<p>The catheter exits the <b>right chest</b>, tunnels under the skin, and enters the <b>IJ or subclavian</b> vein. The <b>Dacron cuff</b> is a barrier against skin organisms climbing up the tunnel.</p>",
            q: [
              Q("What is the purpose of the Dacron cuff on a tunneled HD catheter?", "A barrier to organisms ascending from the skin", ["To anchor the catheter in the heart", "To measure blood flow", "To filter blood"], "The cuff blocks bacteria tracking along the tunnel.")
            ]
          }),
          S(33, "Tunneled catheter pictures", {
            pic: "<ul><li>Diagram of a tunneled catheter in the right chest with the tip in the right atrium; photo of a dressed tunneled HD catheter on a patient's chest with red and blue lumens</li></ul>",
            why: "<p>The <b>red</b> lumen is arterial (blood out to machine), the <b>blue</b> is venous (blood back); the tip sits near the right atrium (standard teaching).</p>",
            q: [
              Q("On a tunneled HD catheter, the red lumen is the:", "Arterial lumen that sends blood to the machine", ["Venous lumen that returns blood", "Lumen for TPN", "Lumen for blood draws only"], "Red is arterial and blue is venous (standard teaching).")
            ]
          }),
          S(34, "Non-tunneled HD catheters", {
            why: "<p><b>Non-tunneled</b> temporary catheters are for a few treatments (overdose, emergencies) or as a bridge, for example during <b>bacteremia</b> before a tunneled line. Easier to insert but <b>higher infection risk</b>.</p>",
            q: [
              Q("When is a non-tunneled HD catheter appropriate?", "Short-term dialysis such as a drug overdose or an emergency", ["Long-term outpatient dialysis", "Peritoneal dialysis", "Home HD for years"], "Temporary catheters are for a few treatments."),
              Q("What is the main drawback of non-tunneled HD catheters?", "Greater risk of infection", ["They take 100 days to mature", "They cause vascular steal", "They need surgery to place"], "No tunnel means easier entry for bacteria.")
            ]
          }),
          S(35, "Tunneled femoral HD catheters", {
            why: "<p>A <b>last resort</b> when upper-extremity options are used up. They tend to <b>fall out</b>, which can cause <b>exsanguination</b>, and are long because they must reach the right atrium.</p>",
            q: [
              Q("When is a tunneled femoral HD catheter used?", "As a last resort when upper-extremity options are exhausted", ["As the first choice", "For PD", "For children only"], "Femoral lines are a last resort."),
              Q("What dangerous complication is specific to femoral HD catheters on the slide?", "Falling out, which can cause exsanguination", ["Vascular steal of the hand", "Peritonitis", "Pneumothorax"], "Femoral catheters tend to dislodge.")
            ]
          }),
          S(36, "AV grafts", {
            why: "<p>A synthetic <b>PTFE</b> tube surgically joins an artery to a vein. Arterial blood shunts through the graft into the low-pressure vein, <b>bypassing capillaries</b> and taking flow away from tissue beyond it.</p>",
            q: [
              Q("What material is an AV graft made of?", "PTFE (synthetic)", ["The patient's own vein", "Silicone catheter", "Pig valve tissue"], "AV grafts are polytetrafluoroethylene."),
              Q("Why can an AV graft cause problems in the hand beyond it?", "It diverts arterial blood away from distal tissue", ["It blocks venous return completely", "It releases toxins", "It raises the hemoglobin"], "Blood shunts through the graft instead of feeding the hand.")
            ]
          }),
          S(37, "AV graft diagram", {
            pic: "<ul><li>Diagram of a typical forearm loop AV graft from the brachial artery to a vein; diagram of an arteriovenous graft joining artery and vein</li></ul>",
            why: "<p>A common graft is a <b>forearm loop</b> between the brachial artery and a vein.</p>",
            q: [
              Q("A forearm loop AV graft usually connects the vein to which artery?", "Brachial artery", ["Femoral artery", "Carotid artery", "Subclavian artery"], "The diagram shows a brachial artery loop graft.")
            ]
          }),
          S(38, "AV graft pictures", {
            pic: "<ul><li>Diagram of an arm with a graft between artery and vein, showing arterial and venous needles; photo of a forearm with an infected, ulcerated graft site</li></ul>",
            why: "<p>The photo shows an <b>infected graft</b>: synthetic grafts are more infection-prone than fistulas.</p>",
            q: [
              Q("Compared with a fistula, an AV graft is more prone to:", "Infection", ["Slow maturation", "Primary failure to mature", "Being too small to cannulate"], "Synthetic material harbors infection more than native vein.")
            ]
          }),
          S(39, "AV grafts: pros and cons", {
            why: "<p><b>Pro</b>: usable within <b>weeks</b>, once the incision heals (faster than a fistula). <b>Con</b>: higher failure than fistulas from <b>thrombosis, infection, steal and aneurysm</b>. <b>Steal</b> = distal ischemia; <b>aneurysm</b> = dilation at the anastomosis.</p>",
            q: [
              Q("How soon can an AV graft be used for HD?", "Within weeks, once the surgical site heals", ["Immediately", "After 100 days", "After 1 year"], "Grafts can be cannulated within weeks."),
              Q("What is vascular steal?", "Ischemia of distal tissue from diverted blood flow", ["Clotting of the graft", "Infection of the graft", "Dilation of the anastomosis"], "Steal makes the hand ischemic."),
              Q("Which is NOT listed as a cause of AV graft failure?", "Slow maturation", ["Thrombosis", "Infection", "Aneurysm"], "Maturation is a fistula problem; grafts do not need to mature.")
            ]
          }),
          S(40, "AV fistulas", {
            why: "<p>An <b>AV fistula</b> uses the patient's <b>own vein</b>: a vascular surgeon mobilizes its end and sews it to an artery. Arterial pulsatile flow immediately runs through the thin vein wall.</p>",
            q: [
              Q("What is an AV fistula made of?", "The patient's own vein joined to an artery", ["Synthetic PTFE", "A plastic catheter", "A donor vein"], "Fistulas use native vein.")
            ]
          }),
          S(41, "AV fistula types", {
            pic: "<ul><li>Diagrams: brachial artery, cephalic and basilic veins; arterio-venous anastomosis; graft for comparison; linear radial-cephalic (Brescia-Cimino) fistula</li></ul>",
            why: "<p>The classic is a <b>radiocephalic</b> fistula at the wrist; others are <b>brachiocephalic</b> and <b>brachiobasilic</b> at the elbow (standard teaching).</p>",
            q: [
              Q("A fistula joining the radial artery to the cephalic vein at the wrist is called:", "Radiocephalic fistula", ["Brachiobasilic fistula", "Femoral loop graft", "Tunneled IJ catheter"], "Radial artery plus cephalic vein is the radiocephalic fistula (standard teaching).")
            ]
          }),
          S(42, "AV fistula photos", {
            pic: "<ul><li>Photos labeled AV Fistula: brachial-basilic fistula, brachial-cephalic fistula, radial-cephalic fistula (enlarged veins on the arm)</li></ul>",
            why: "<p>A working fistula looks like a <b>big, bulging vein</b>; you should feel a <b>thrill</b> and hear a <b>bruit</b> (standard teaching).</p>",
            q: [
              Q("What should you feel over a working AV fistula?", "A thrill", ["No pulse at all", "A cold, pulseless vein", "Crepitus"], "A thrill and bruit mean flow is good (standard teaching).")
            ]
          }),
          S(43, "AV fistulas: pros and cons", {
            why: "<p><b>Pros</b>: <b>lowest infection rate</b>, <b>least costly long term</b>, <b>lower morbidity and mortality</b>, <b>less secondary failure</b> (once working, they keep working). <b>Cons</b>: must <b>mature about 100 days</b>; <b>high primary failure</b>; some aneurysm, bleeding and steal.</p>",
            q: [
              Q("Which HD access has the lowest infection rate and lowest long-term cost?", "AV fistula", ["AV graft", "Tunneled catheter", "Non-tunneled catheter"], "Fistulas win on infection, cost and mortality."),
              Q("About how long does an AV fistula need to mature?", "About 100 days", ["About 1 day", "About 2 weeks", "About 2 years"], "The vein needs about 100 days to adapt."),
              Q("What is the main failure weakness of AV fistulas?", "High primary failure (some never mature)", ["High secondary failure once working", "High infection rate", "High cost"], "Fistulas often fail to mature but rarely fail once working.")
            ]
          }),
          S(44, "Choosing access: speed", {
            why: "<p>Need it <b>now</b>? A <b>catheter</b> within hours. <b>Tunneled</b>: interventional radiology under ultrasound. <b>Non-tunneled</b>: any clinician who can place a central line.</p>",
            q: [
              Q("A patient needs HD today. Which access can be ready within hours?", "A hemodialysis catheter", ["An AV fistula", "An AV graft", "A PD catheter"], "Catheters can be placed and used right away."),
              Q("Who typically places a tunneled HD catheter?", "Interventional radiology under ultrasound", ["Any nurse at the bedside", "The patient at home", "A dentist"], "Tunneled catheters are placed by IR.")
            ]
          }),
          S(45, "Planning ahead: protect the arm", {
            html: "<ul><li>If access needs are anticipated . . . then a patient may never have to have a catheter for dialysis.</li><li>Instead, the nephrologist will build up the blood vessels in the arm and will protect the likely extremity in stage IV CKD.</li><li>What does this mean? <b>No blood draws, IVs, PICC lines or blood pressures in that arm; hand-squeeze exercises (stress ball) to build the vessels.</b></li><li>Then, when the patient is approaching the need for HD, a vascular surgeon will obtain an arterial and venous U/S to map the arm and then create the fistula surgically.</li></ul>" + NOTE,
            why: "<p>Plan early so the patient <b>never needs a catheter</b>: in stage 4, <b>protect the arm</b> (no sticks, IVs, PICCs or BP cuffs) and build its veins, then do <b>vein mapping</b> by ultrasound and create the fistula.</p>",
            q: [
              Q("What does protecting the likely access arm in stage 4 CKD mean?", "No blood draws, IVs, PICCs or blood pressures in that arm", ["Wear a sling at all times", "Keep the arm in ice", "Start anticoagulation"], "Needle sticks scar the veins needed for a fistula (standard teaching)."),
              Q("What test does the vascular surgeon order before creating a fistula?", "Arterial and venous ultrasound mapping of the arm", ["CT angiogram of the chest", "Renal biopsy", "Echocardiogram"], "Vein mapping finds vessels big enough for a fistula.")
            ]
          }),
          S(46, "Vessel mapping; go distal first", {
            pic: "<ul><li>Arterial and venous network maps of the arm with vessel diameters; photo of an arm marked with vein sizes</li></ul>",
            why: "<p>Place access as <b>far distal</b> as the vessels allow; later accesses can move <b>proximal but not distal</b>, so starting low saves options.</p>",
            q: [
              Q("Why is the first access placed as far distal as possible?", "Future accesses can only move proximal, not distal", ["Distal vessels are larger", "Distal access hurts less", "It lowers the risk of AKI"], "Starting low preserves sites for later.")
            ]
          })
        ],
        review: [
          Q("A CKD 4 patient will need HD in about 6 months. What is the best plan?", "Vein mapping and an AV fistula now so it can mature", ["Wait and place a catheter when needed", "Place a femoral catheter now", "Nothing until GFR is under 5"], "A fistula needs about 100 days to mature."),
          Q("An HD patient with a tunneled catheter has fever and rigors during dialysis. What is the likely cause?", "Catheter-related bloodstream infection", ["Vascular steal", "Fistula aneurysm", "Graft thrombosis"], "Infection is the major catheter complication."),
          Q("A patient's hand is cold and painful after a new AV graft. What is it?", "Vascular steal", ["Infection", "Thrombosis", "Normal maturation"], "Blood is diverted away from the hand."),
          Q("Rank HD access from lowest to highest infection risk.", "Fistula, graft, catheter", ["Catheter, graft, fistula", "Graft, fistula, catheter", "All equal"], "Native vein is least and catheters most infection-prone."),
          Q("A new HD patient's fistula still has no thrill after 4 months. What does this represent?", "Primary failure of the fistula", ["Secondary failure", "Steal syndrome", "Normal"], "Failure to mature is primary failure.")
        ]
      },
      /* ---------------------------------------------------------------- 6 */
      {
        id: "lo6", label: "LO 6", title: "How hemodialysis works",
        objective: "Describe the process of how hemodialysis and peritoneal dialysis are done.",
        slides: [
          S(47, "The dialysis filter", {
            why: "<p>Blood runs through thin porous capillary tubes about the <b>size of an RBC</b>; the pores are <b>smaller than albumin</b>. <b>Dialysate</b> washes the outside and toxins diffuse across into it (the deck calls this ultrafiltration).</p>",
            q: [
              Q("Why doesn't albumin pass into the dialysate?", "The filter pores are smaller than an albumin molecule", ["Albumin is bound to red cells", "Albumin is broken down first", "The dialysate pushes it back"], "The pore size keeps albumin in the blood."),
              Q("What is the fluid that washes the outside of the dialysis tubes called?", "Dialysate", ["Plasma", "Ultrafiltrate", "Effluent blood"], "Dialysate receives the toxins.")
            ]
          }),
          S(48, "Blood flow during dialysis", {
            pic: "<ul><li>Diagram of an arm graft: arterial cannula takes blood to the dialysis machine, venous cannula returns blood from the machine; graft-artery anastomosis, radial artery, graft, graft-vein anastomosis</li></ul>",
            why: "<p>Out through the <b>arterial cannula</b>, back through the <b>venous cannula</b> (downstream).</p>",
            q: [
              Q("Through which cannula is cleaned blood returned during HD?", "Venous cannula", ["Arterial cannula", "PD catheter", "Foley catheter"], "Clean blood goes back via the venous needle.")
            ]
          }),
          S(49, "The dialyzer", {
            pic: "<ul><li>\"The Basic Filter\": blood in at the top, hollow fibers, dialysate in at the bottom and out at the top, blood out at the bottom; cross section of many fibers</li></ul>",
            why: "<p>A <b>new filter every session</b>. Blood inside the tubes, dialysate outside; red cells pass in single file.</p>",
            q: [
              Q("How often is a new dialysis filter used?", "Every session", ["Once a month", "Once a year", "Never, it is cleaned and reused forever"], "The slide says a new filter is used each session.")
            ]
          }),
          S(50, "Countercurrent flow", {
            why: "<p>Dialysate is adjustable (more or less <b>potassium and bicarbonate</b>). Blood and dialysate flow in <b>opposite directions</b> (countercurrent), so the cleanest blood meets the cleanest dialysate and toxins diffuse the <b>whole length</b> of the filter.</p>",
            q: [
              Q("Why do blood and dialysate flow in opposite directions?", "To keep a concentration gradient along the whole filter", ["To slow the blood down", "To warm the blood", "To keep albumin in"], "Countercurrent flow maintains diffusion the entire time."),
              Q("Which dialysate components can be adjusted on the slide?", "Potassium and bicarbonate", ["Albumin and globulin", "Red cells and platelets", "Glucose and insulin"], "The bath can contain more or less K+ and HCO3−.")
            ]
          }),
          S(51, "Inside the filter", {
            pic: "<ul><li>Dialyzer cutaway: blood inlet, header, tube sheet, fibers, jacket, dialysate inlet and outlet, blood outlet. Panel: blood enters the dialyzer; dialysate is a special fluid that takes waste from the blood; a membrane keeps blood and dialysate from mixing but lets waste pass through; waste moves through the membrane from blood into dialysate; cleansed blood returns; fresh dialysate enters, used dialysate leaves</li></ul>",
            why: "<p>The membrane keeps blood and dialysate apart but lets <b>waste</b> cross from blood into dialysate.</p>",
            q: [
              Q("What does the dialyzer membrane do?", "Keeps blood and dialysate apart while letting waste pass", ["Mixes blood and dialysate", "Adds red cells", "Removes albumin"], "Waste crosses but blood and dialysate do not mix.")
            ]
          }),
          S(52, "Pressure in the filter", {
            why: "<p>Pressure is <b>highest on the arterial end</b>, lower on the venous end, and <b>negative on the dialysate side</b>. This <b>transmembrane pressure</b> drives <b>convection</b>, a second way to remove solutes besides diffusion.</p>",
            q: [
              Q("Where is hydrostatic pressure negative in the dialysis filter?", "On the dialysate side", ["On the arterial end", "On the venous end", "In the patient's fistula"], "Negative dialysate pressure pulls water across."),
              Q("What does the transmembrane pressure set up?", "Convection", ["Hemolysis", "Clotting", "Osmosis of protein"], "TMP drives convective solute removal.")
            ]
          }),
          S(53, "Convection plus diffusion", {
            why: "<p><b>Convection</b>: water rushes from high-pressure blood into negative-pressure dialysate and <b>drags solutes</b> with it. So HD removes waste by <b>diffusion and convection</b>.</p>",
            q: [
              Q("By which two processes do wastes leave the blood during HD?", "Diffusion and convection", ["Filtration and secretion", "Active transport and endocytosis", "Osmosis and phagocytosis"], "Both diffusion and convection clear solutes."),
              Q("In convection, how do solutes cross the membrane?", "They are dragged along by flowing water", ["They are pumped by ATP", "They are eaten by white cells", "They bind albumin"], "Water flow carries solutes with it.")
            ]
          })
        ],
        review: [
          Q("Why does HD remove potassium but not albumin?", "Potassium is small enough to pass the pores while albumin is too large", ["Albumin is removed in the urine", "Potassium binds the filter", "Albumin is negatively charged"], "Pore size is smaller than albumin."),
          Q("A patient's dialysate is set with a low potassium bath. Why?", "To pull more potassium out of the blood by diffusion", ["To raise blood potassium", "To prevent clotting", "To add bicarbonate"], "A bigger gradient removes more K+."),
          Q("Which arrangement maximizes diffusion in the dialyzer?", "Blood and dialysate flowing in opposite directions", ["Both flowing the same way", "Dialysate standing still", "Blood flowing in both directions"], "Countercurrent flow keeps the gradient along the filter.")
        ]
      },
      /* ---------------------------------------------------------------- 7b */
      {
        id: "lo7b", label: "LO 7", title: "In-center and home hemodialysis: the patient experience",
        objective: "Compare and contrast the patient experience for in-center HD, home HD, and PD, the advantages, complications, and side effects of each.",
        slides: [
          S(54, "In-center HD: weight and fluid", {
            why: "<p>The patient weighs in; the gain since last time is water (<b>1 kg = 1 L</b>) to remove to reach <b>dry weight</b>. HD patients are on a <b>1200 mL/day</b> fluid limit and should gain only <b>2-3 kg</b> between sessions.</p>",
            q: [
              Q("An HD patient weighs 3 kg more than at the end of the last session. How much fluid must be removed?", "About 3 liters", ["About 300 mL", "About 30 liters", "None"], "1 kg of gain equals about 1 L of water."),
              Q("What daily fluid limit are HD patients on?", "1200 mL/day", ["500 mL/day", "3000 mL/day", "No limit"], "HD patients are strictly restricted to 1200 cc/day."),
              Q("How much weight should an HD patient gain between treatments?", "About 2-3 kg", ["About 10 kg", "None at all", "About 0.1 kg"], "Gains of 2-3 kg are expected.")
            ]
          }),
          S(55, "In-center HD: the session", {
            why: "<p>A nurse cannulates the graft or fistula with <b>two 16G needles</b> (or accesses the catheter). <b>3 times a week</b> (MWF or TTS), <b>4-5 hours</b> each.</p>",
            q: [
              Q("How often do in-center HD patients come for treatment?", "3 times a week", ["Once a week", "Every day", "Once a month"], "Patients come MWF or TTS."),
              Q("What size needles are used to cannulate a fistula or graft?", "16 gauge", ["25 gauge", "30 gauge", "8 gauge"], "Two 16G needles are used.")
            ]
          }),
          S(56, "In-center HD unit", {
            pic: "<ul><li>Photo of an in-center dialysis unit with patients in chairs next to dialysis machines</li></ul>",
            why: "<p>Rows of chairs and machines; each patient has a usual chair and time slot.</p>"
          }),
          S(57, "In-center HD: pros and cons", {
            why: "<p><b>Pros</b>: nurses do everything; no home equipment; quick emergency help. <b>Cons</b>: fixed schedule 3×/week (<b>transportation</b>), <b>two needle sticks</b> each time, <b>strict diet and fluid</b> limits.</p>",
            q: [
              Q("Which is an advantage of in-center HD?", "Medical help is available quickly in an emergency", ["It can be done on the patient's own schedule", "No needle sticks", "Few diet restrictions"], "Staff and help are on site."),
              Q("Which is a disadvantage of in-center HD?", "The patient must travel to the center 3 times a week at a set time", ["The patient must store supplies at home", "A trained partner is required", "It requires 4-6 weeks of training"], "Fixed schedules and transport are big burdens.")
            ]
          }),
          S(58, "Home HD: who qualifies", {
            why: "<p>Home HD needs a <b>trained person present for the whole treatment</b>, a patient able to manage it, and <b>several weeks of training</b>.</p>",
            q: [
              Q("What must a home HD patient have during every treatment?", "A trained person with them", ["A nurse visiting", "A physician on site", "Nobody"], "A trained partner must be present for emergencies.")
            ]
          }),
          S(59, "Home HD: schedule", {
            pic: "<ul><li>Photo of a woman doing hemodialysis at home in a chair next to a home machine</li></ul>",
            why: "<p>Home HD is usually <b>1-2 hours, 5-7 days a week</b>, on the patient's schedule. Because it is more frequent: <b>fewer diet limits</b> and <b>fewer BP and phosphorus meds</b>.</p>",
            q: [
              Q("How is home HD usually scheduled?", "1-2 hours, 5-7 days a week", ["4-5 hours, 3 days a week", "Once a week overnight", "24 hours a day"], "Short, frequent sessions are typical."),
              Q("Why do home HD patients have fewer dietary restrictions?", "Dialysis is done more frequently", ["They make more urine", "They take more binders", "Their kidneys recover"], "Frequent dialysis prevents big build-ups.")
            ]
          }),
          S(60, "Home HD: pros and cons", {
            why: "<p><b>Pros</b>: no travel, more control, looser diet and fluid, <b>better BP and secondary hyperparathyroidism control</b>. <b>Cons</b>: <b>4-6 weeks</b> of training, a <b>trained partner</b>, storage space, still <b>two needle sticks</b>.</p>",
            q: [
              Q("How long can home HD training take?", "Up to 4-6 weeks", ["4-5 days", "1 hour", "1 year"], "Training the patient and caregiver takes up to 4-6 weeks."),
              Q("Which is a disadvantage of home HD?", "It needs a trained partner and storage space", ["Travel 3 times a week", "No control over schedule", "Worse BP control"], "Home HD shifts work and space needs to the household.")
            ]
          }),
          S(61, "HD adverse effects", {
            why: "<p>Big fluid and electrolyte shifts cause <b>muscle cramps</b> (usually lower legs) and <b>hypotension</b> (dizziness, nausea, sometimes chest pain). Patients are often <b>wiped out</b> afterward.</p>",
            q: [
              Q("Which adverse effects are common during HD?", "Muscle cramps and hypotension", ["Hypertension and fever", "Rash and itching", "Polyuria and thirst"], "Fluid shifts cause cramps and low BP."),
              Q("Why do HD patients often nap after a session?", "Massive fluid and electrolyte shifts leave them wiped out", ["The machine sedates them", "They are given opioids", "They lose albumin"], "HD is physically draining.")
            ]
          })
        ],
        review: [
          Q("A patient who works full time and lives alone with no helper wants home HD. What is the barrier?", "Home HD requires a trained partner for every treatment", ["Home HD requires 3 trips a week", "Home HD uses no needles", "Home HD cannot be done by working patients"], "A trained person must be present."),
          Q("An HD patient arrives 5 kg over dry weight. What does that suggest?", "Poor adherence to the fluid restriction", ["Normal weight gain", "Muscle gain", "Good dialysis"], "Expected gains are only 2-3 kg."),
          Q("Midway through HD, a patient gets leg cramps and dizziness with BP 82/50. What is happening?", "Dialysis-related hypotension from fluid removal", ["Hyperkalemia", "Graft infection", "AKI"], "Rapid fluid shifts cause cramps and hypotension.")
        ]
      },
      /* ---------------------------------------------------------------- 6b */
      {
        id: "lo6b", label: "LO 6-7", title: "Peritoneal dialysis: how it works, pros, cons and peritonitis",
        objective: "Describe how peritoneal dialysis is done and compare its patient experience, advantages and complications.",
        slides: [
          S(62, "PD: two types", {
            why: "<p><b>CAPD</b>: fluid instilled and exchanged by hand <b>4-6 times a day</b>. <b>CCPD</b>: a machine cycles fluid <b>overnight</b> while the patient sleeps (more common). Both need a <b>surgically placed PD catheter</b> and self-management.</p>",
            q: [
              Q("Which type of PD uses a machine to cycle fluid overnight?", "Continuous cyclic peritoneal dialysis (CCPD)", ["Continuous ambulatory peritoneal dialysis (CAPD)", "In-center hemodialysis", "Home hemodialysis"], "CCPD cycles fluid with a machine at night."),
              Q("How many exchanges a day does CAPD use?", "4-6", ["1", "12-15", "None"], "CAPD exchanges are done 4-6 times daily.")
            ]
          }),
          S(63, "PD pictures", {
            pic: "<ul><li>Diagram of a PD catheter: exit site, dialysis catheter, catheter inside the peritoneum; photo of a PD catheter exiting the abdomen; patient asleep connected to a cycler; cycler diagram (solution supply, heater bag, pump, fluid meter, drain line)</li></ul>",
            why: "<p>The catheter tunnels through the abdominal wall into the <b>peritoneal cavity</b>; at night a <b>cycler</b> warms, pumps and drains the fluid.</p>",
            q: [
              Q("Where does the tip of a PD catheter sit?", "In the peritoneal cavity", ["In a large vein", "In the bladder", "In the pleural space"], "PD uses the peritoneum as the filter.")
            ]
          }),
          S(64, "PD: dwell and exchange", {
            why: "<p>About <b>2 quarts (10-40 mL/kg)</b> of dialysate is put in, left for the <b>dwell time</b>, then drained and replaced; the number of exchanges is prescribed. Waste diffuses from <b>peritoneal capillaries</b> into the fluid.</p>",
            q: [
              Q("What is the dwell time in PD?", "How long the dialysate stays in the abdomen before draining", ["How long the catheter lasts", "How long training takes", "How long the patient sleeps"], "Dwell is the prescribed time fluid stays in."),
              Q("About how much dialysate is instilled to start PD?", "About 2 quarts (10-40 mL/kg)", ["About 50 mL", "About 10 liters", "About 5 mL/kg"], "The slide gives about 2 quarts.")
            ]
          }),
          S(65, "PD fluid and glucose", {
            why: "<p>PD fluid has physiologic Na, Cl, Mg, Ca and bicarbonate, plus <b>glucose 1.5-4.25%</b>: <b>higher glucose pulls off more water</b> (higher osmolality). Some glucose is absorbed.</p>",
            q: [
              Q("Why use a 4.25% glucose PD solution instead of 1.5%?", "Higher glucose removes more water", ["It removes more potassium", "It prevents peritonitis", "It lowers blood sugar"], "Higher osmolality draws more fluid."),
              Q("What side effect follows from PD glucose?", "Some systemic glucose absorption", ["Hypoglycemia", "Hyperkalemia", "Bleeding"], "Glucose is partly absorbed into the blood.")
            ]
          }),
          S(66, "PD advantages, part 1", {
            why: "<p>Well tolerated and easy after <b>4-5 days of training</b>; patients stay <b>independent</b> and can <b>work full time</b> with night dialysis; <b>looser diet and fluid</b> because dialysis is daily.</p>",
            q: [
              Q("How long is PD training?", "4-5 days", ["4-6 weeks", "1 year", "No training"], "PD training is short compared with home HD."),
              Q("Why do PD patients have looser diet and fluid limits than HD patients?", "Dialysis is done every day", ["PD removes more potassium per hour", "PD patients are younger", "PD restores kidney function"], "Daily dialysis prevents build-up.")
            ]
          }),
          S(67, "PD advantages, part 2", {
            why: "<p>PD <b>preserves residual renal function</b> (urine output) longer, which <b>improves morbidity and mortality</b>; <b>no needles</b>; <b>very gentle</b>, so best for those who need little dialysis or are <b>too frail for HD</b>.</p>",
            q: [
              Q("What advantage of PD improves morbidity and mortality?", "Residual renal function is preserved longer", ["It removes more albumin", "It uses needles", "It requires a center visit"], "Keeping the ability to make urine improves outcomes."),
              Q("Which patient is best suited to PD?", "A frail patient who cannot tolerate the stress of HD", ["A patient with severe obesity and abdominal adhesions", "A patient with no home", "A patient who refuses to touch medical equipment"], "PD is gentle and suits delicate patients.")
            ]
          }),
          S(68, "PD disadvantages, part 1", {
            why: "<p>Years of <b>hypertonic glucose</b> can wear down the peritoneum's ability to dialyze. With falling residual function or diet indiscretion, <b>volume overload</b> becomes a problem. PD <b>removes a lot of albumin</b>, so watch nutrition.</p>",
            q: [
              Q("Why must PD patients' nutrition be closely monitored?", "PD removes a large amount of albumin", ["PD adds too much protein", "PD causes diarrhea", "PD blocks vitamin absorption"], "Protein loss into the dialysate can cause malnutrition."),
              Q("What can long-term exposure to hypertonic glucose do in PD?", "Progressively reduce the peritoneum's ability to dialyze", ["Improve dialysis over time", "Cure diabetes", "Restore kidney function"], "The membrane deteriorates.")
            ]
          }),
          S(69, "PD disadvantages, part 2", {
            why: "<p>Needs training, <b>supply storage</b>, a <b>clean home</b> and good technique. The <b>most common infection is peritonitis</b>. Doing it daily can be cumbersome.</p>",
            q: [
              Q("What is the most common type of infection in PD?", "Peritonitis", ["Bacteremia from needles", "Pneumonia", "Urinary tract infection"], "Touch contamination leads to peritonitis.")
            ]
          }),
          S(70, "PD adverse events", {
            why: "<p>Top two: <b>peritonitis</b> and <b>hernia</b>. Peritonitis is a direct or major cause of death in <b>&gt; 15%</b> of PD patients, and severe or repeated episodes are the <b>most common reason for switching to HD</b>.</p>",
            q: [
              Q("What are the two most common adverse events of PD?", "Peritonitis and hernia", ["Steal and aneurysm", "Hypotension and cramps", "Hyperkalemia and seizures"], "Peritonitis and hernias are most common."),
              Q("What is the most common cause of conversion from PD to long-term HD?", "Peritonitis that damages ultrafiltration capacity", ["Hernia", "Patient preference for needles", "Weight gain"], "Severe or repeated peritonitis ruins the membrane.")
            ]
          }),
          S(71, "PD peritonitis: diagnosis", {
            why: "<p>Suspect it with infectious symptoms, especially <b>abdominal pain</b>. A dialysis nurse sends PD fluid for <b>cell count, differential, Gram stain and culture</b>. Start <b>broad IV antibiotics</b> covering gram-positives and gram-negatives including <b>Pseudomonas</b>. Diagnosis: effluent <b>WBC &gt; 100/µL with &gt; 50% neutrophils</b>, or a positive culture.</p>",
            q: [
              Q("Which PD effluent result diagnoses peritonitis?", "WBC over 100/µL with over 50% neutrophils", ["WBC over 10/µL with lymphocytes", "Any red cells", "Glucose over 100"], "That count or a positive culture makes the diagnosis."),
              Q("Initial IV antibiotics for PD peritonitis must cover which organism?", "Pseudomonas", ["Plasmodium", "Candida only", "Mycobacterium tuberculosis"], "Coverage includes gram-positives and gram-negatives with Pseudomonas."),
              Q("A PD patient has fever and abdominal pain. What is the first diagnostic step?", "Send PD fluid for cell count, differential, Gram stain and culture", ["CT with contrast", "Blood glucose only", "Remove the catheter right away"], "Effluent analysis confirms peritonitis.")
            ]
          }),
          S(72, "PD peritonitis: treatment", {
            why: "<p>Once confirmed, <b>intraperitoneal antibiotics</b> are preferred for <b>2-3 weeks</b>. Add <b>fluconazole or nystatin</b> to prevent secondary <b>fungal</b> peritonitis. Repeated episodes may need <b>catheter removal</b>; do a root cause analysis.</p>",
            q: [
              Q("What route of antibiotics is preferred once PD peritonitis is confirmed?", "Intraperitoneal", ["Oral only", "Topical", "Inhaled"], "Antibiotics go straight into the PD fluid."),
              Q("Why add fluconazole or nystatin during PD peritonitis treatment?", "To prevent a secondary fungal peritonitis", ["To treat the bacteria", "To lower glucose", "To prevent hernia"], "Antibiotics raise the risk of fungal overgrowth.")
            ]
          }),
          S(73, "Preventing PD peritonitis", {
            why: "<p>Train careful handling to avoid <b>touch contamination</b>; <b>home visits</b> for cleanliness; <b>daily mupirocin (Bactroban)</b> on the skin around the exit site (not on the catheter); <b>prophylactic antibiotics</b> before colonoscopy or endoscopic GYN procedures.</p>",
            q: [
              Q("Which cream is applied daily around the PD exit site?", "Mupirocin (Bactroban)", ["Hydrocortisone", "Silver sulfadiazine (Silvadene)", "Clotrimazole (Lotrimin)"], "Mupirocin around the exit site prevents infection."),
              Q("Before which procedures do PD patients get prophylactic antibiotics?", "Colonoscopy or endoscopic GYN procedures", ["Dental cleaning only", "Eye exams", "Blood draws"], "Those procedures can seed the peritoneum.")
            ]
          }),
          S(74, "PD hernia", {
            why: "<p>Fluid raises intra-abdominal pressure, so hernias appear at the <b>umbilicus, inguinal canal and catheter site</b>; watch for <b>incarceration</b>. A <b>diaphragm defect</b> can let PD fluid make a <b>pleural effusion</b>.</p>",
            q: [
              Q("Why do PD patients develop hernias?", "Dialysis fluid raises intra-abdominal pressure", ["The catheter cuts the muscle", "Glucose weakens collagen", "They lift heavy bags"], "Higher pressure pushes out at weak spots."),
              Q("A PD patient develops a right pleural effusion that matches the dialysate. Why?", "A diaphragmatic defect lets PD fluid cross into the chest", ["Heart failure from PD", "Pneumonia", "Pulmonary embolism"], "PD fluid can leak through a congenital diaphragm defect.")
            ]
          })
        ],
        review: [
          Q("A PD patient has cloudy effluent and abdominal pain; effluent WBC is 600 with 80% neutrophils. What is the treatment?", "Intraperitoneal antibiotics plus antifungal prophylaxis", ["Switch to HD immediately", "Oral antibiotics for 3 days only", "Observation"], "Confirmed PD peritonitis gets IP antibiotics and fluconazole or nystatin."),
          Q("A teacher wants to keep working full time and do dialysis at night at home. Which option fits?", "CCPD (cycler peritoneal dialysis)", ["In-center HD", "Femoral catheter HD", "CAPD at work every 4 hours"], "A night cycler lets her work during the day."),
          Q("Which dialysis option preserves residual kidney function best?", "Peritoneal dialysis", ["In-center HD", "Home HD", "None differ"], "PD keeps urine output longer."),
          Q("A PD patient has low albumin and is losing weight. Which PD feature explains it?", "PD removes a large amount of albumin", ["PD causes vomiting", "PD blocks appetite hormones", "PD raises metabolism"], "Protein loss in the dialysate causes malnutrition.")
        ]
      },
      /* ---------------------------------------------------------------- 8 */
      {
        id: "lo8", label: "LO 8", title: "Planning dialysis around the patient's life",
        objective: "Synthesize a dialysis treatment plan and practice patient counseling that takes into account the social determinants of health affecting a particular patient. Adapt dialysis planning to the patient's access barriers.",
        slides: [
          S(75, "Case: Armando", {
            why: "<p>Armando, 70, <b>limited health literacy</b>, Spanish-speaking family (Peruvian), with his wife and his nurse daughter, who lives <b>2 hours away</b>. They are weighing in-center HD versus home HD. Plan with: a <b>professional interpreter</b>, <b>teach-back</b>, plain language; note that home HD needs a <b>trained partner for every session</b> (likely his wife, not the distant daughter) and weeks of training; in-center needs <b>transportation 3 times a week</b> (standard teaching).</p>",
            q: [
              Q("If Armando chooses home HD, who would most likely need to be his trained partner?", "His wife, since a trained person must be present for every treatment", ["His daughter who lives 2 hours away", "No one", "A visiting nurse once a week"], "Home HD requires a trained partner at every session (standard teaching)."),
              Q("Which tool best checks that Armando, with limited health literacy, understands his options?", "Teach-back with a professional interpreter if needed", ["A long written handout", "Asking his daughter to explain it later", "A yes-or-no question"], "Teach-back confirms understanding regardless of literacy (standard teaching).")
            ]
          }),
          S(76, "Case: Dana", {
            why: "<p>Dana, stage 4 CKD, wants her <b>wife</b> included; staff wrongly called her wife a friend, so use the <b>right terms</b> and include her wife as her partner and decision support. Dana works <b>from home</b>; her wife works full time. <b>PD (CCPD at night)</b> fits: no trained partner required, works around her job. Home HD would need her wife present for every session (standard teaching).</p>",
            q: [
              Q("Dana works from home and her wife teaches full time. Which option fits best?", "Peritoneal dialysis, such as a night cycler", ["Home HD during school hours", "In-center HD at midday", "A femoral catheter"], "PD needs no partner present and fits a work-from-home schedule (standard teaching)."),
              Q("Staff previously called Dana's wife her friend. What is the right approach now?", "Use the correct term, wife, and include her as Dana wishes", ["Keep calling her a friend", "Exclude the wife from the visit", "Ask Dana to bring a different person"], "Respectful, inclusive language builds trust (standard teaching).")
            ]
          })
        ],
        review: [
          Q("Which social factor most affects in-center HD for a rural patient without a car?", "Transportation 3 times a week", ["Supply storage at home", "Needing a trained partner", "4-6 weeks of training"], "In-center HD depends on getting to the unit (standard teaching)."),
          Q("A patient lives alone with no helper and has a small apartment. Which modality is the hardest fit?", "Home hemodialysis", ["In-center HD", "PD with a cycler", "Transplant evaluation"], "Home HD needs a trained partner and storage space.")
        ]
      },
      /* ---------------------------------------------------------------- 9 */
      {
        id: "lo9", label: "LO 9", title: "Kidney transplant",
        objective: "Discuss the process of renal transplantation, the barriers faced by patients and the long-term issues faced by patients receiving a renal transplant.",
        slides: [
          S(77, "Transplant: donors and referral", {
            why: "<p>Living or deceased donor; living donors must be <b>ABO compatible</b>. Refer for transplant at <b>GFR &lt; 30</b>. Wait time on the deceased-donor list starts at <b>GFR &lt; 20</b> or on dialysis.</p>",
            q: [
              Q("At what GFR should a patient be referred for transplant evaluation?", "Under 30 mL/min", ["Under 60 mL/min", "Under 10 mL/min", "Only after starting dialysis"], "Referral is at a GFR below 30."),
              Q("When can a patient begin accruing wait time on the deceased donor list?", "GFR under 20 or on dialysis", ["GFR under 60", "GFR under 45", "Only after 5 years of dialysis"], "Wait time starts at GFR below 20 or with dialysis.")
            ]
          }),
          S(78, "Transplant numbers and disparities", {
            why: "<p>2025: <b>27,573</b> kidney transplants, <b>76% deceased donor</b>. <b>90-100,000</b> on the list. Median wait about <b>49 months (just over 4 years)</b>; <b>Black patients wait longer (about 5 years)</b>, a significant disparity.</p>",
            q: [
              Q("What is the median wait for a kidney transplant in adults?", "About 4 years", ["About 1 month", "About 1 year", "About 10 years"], "The median is 49.2 months."),
              Q("Which group waits longer for a kidney transplant?", "Black patients, about 5 years", ["White patients", "Children", "No differences exist"], "The slide calls this a significant disparity.")
            ]
          }),
          S(79, "Transplant outcomes", {
            why: "<p>Transplant is <b>by far the best RRT</b>: <b>3% mortality at 5 years</b>. Kidneys last <b>5-20 years</b>, then the patient returns to dialysis.</p>",
            q: [
              Q("What is the 5-year mortality after kidney transplant on the slide?", "3%", ["35%", "65%", "20-25%"], "Transplant is far better than dialysis."),
              Q("How long does a transplanted kidney usually last?", "5-20 years", ["For life always", "1-2 years", "50 years"], "Grafts eventually fail and dialysis resumes.")
            ]
          }),
          S(80, "Transplant: contraindications and risks", {
            why: "<p>Contraindications: <b>active infection, active malignancy, chronic illness with short life expectancy, active substance abuse</b>. Anti-rejection drugs (<b>cyclosporine, CellCept/mycophenolate</b>) are essential; immunosuppression raises <b>cancer risk</b>.</p>",
            q: [
              Q("Which is a contraindication to kidney transplant?", "Active malignancy", ["Age over 65 alone", "Diabetes", "Being on dialysis"], "Active infection, cancer, short life expectancy and active substance use are contraindications."),
              Q("Why do transplant recipients have a higher cancer risk?", "They are immunosuppressed", ["The donor kidney carries cancer", "Dialysis causes cancer", "Transplant raises estrogen"], "Anti-rejection drugs suppress immune surveillance."),
              Q("What is the generic name of CellCept?", "Mycophenolate mofetil", ["Cyclosporine", "Tacrolimus", "Azathioprine"], "CellCept is mycophenolate (standard teaching).")
            ]
          }),
          S(81, "Where the kidney goes", {
            pic: "<ul><li>Diagram: diseased native kidneys left in place, transplanted kidney in the lower pelvis attached to the iliac artery and vein, transplanted ureter to the bladder</li></ul>",
            why: "<p>The new kidney goes in the <b>lower pelvis</b> (iliac fossa), which makes <b>biopsy easy</b>; native kidneys usually stay.</p>",
            q: [
              Q("Where is a transplanted kidney placed?", "The lower pelvis", ["In the native kidney's spot", "In the chest", "Under the liver"], "Pelvic placement makes biopsy easy.")
            ]
          }),
          S(82, "Transplant: pros and cons", {
            why: "<p><b>Pros</b>: closest to a real kidney, no dialysis once it works, more energy. <b>Cons</b>: pre-screening, stress of waiting, major surgery risks, <b>anti-rejection drugs with significant side effects</b>.</p>",
            q: [
              Q("Which is a disadvantage of kidney transplant?", "Lifelong anti-rejection medications with side effects", ["Dialysis three times a week", "Daily PD exchanges", "Shorter survival than HD"], "Immunosuppressants are required for life.")
            ]
          })
        ],
        review: [
          Q("A 52-year-old with CKD 4 and eGFR 26 asks about transplant. What should you do?", "Refer for transplant evaluation now", ["Wait until dialysis starts", "Tell her she is too old", "Wait until eGFR is under 10"], "Referral is at a GFR below 30."),
          Q("A transplant recipient on immunosuppression should be counseled about which long-term risk?", "Higher risk of malignancy", ["Higher risk of kidney stones only", "Hyperthyroidism", "Loss of taste"], "Immunosuppression raises cancer risk."),
          Q("Which barrier to transplant is a documented disparity on the slides?", "Longer wait times for Black patients", ["Shorter wait for uninsured patients", "No wait for anyone over 65", "Faster transplant in rural areas"], "Black patients wait a median of 5 years.")
        ]
      },
      /* ---------------------------------------------------------------- 10 */
      {
        id: "lo10", label: "LO 10", title: "Paying for dialysis and transplant",
        objective: "Briefly describe the way that the US healthcare system manages dialysis costs and recall which modality of RRT is most and least expensive.",
        slides: [
          S(83, "Who pays", {
            why: "<p>Uninsured HD costs <b>$500-1500 per treatment</b> (3 a week). <b>Most people with ESRD qualify for Medicare regardless of age</b>; Medicare pays <b>80%</b>, and Medicaid or supplemental insurance usually covers the other <b>20%</b>.</p>",
            q: [
              Q("Which program covers most ESRD patients regardless of age?", "Medicare", ["Medicaid only", "Private insurance only", "No program"], "ESRD qualifies most people for Medicare."),
              Q("What share of covered dialysis or transplant costs does Medicare pay?", "80%", ["20%", "50%", "100%"], "Medicare pays 80% and supplemental coverage the rest.")
            ]
          }),
          S(84, "What it costs", {
            why: "<p>Medicare spent <b>$57.1 billion</b> on ESRD (2024). <b>HD about $90,000 a year</b> (most expensive). <b>Transplant $32,000</b> once plus <b>$25,000 a year</b> after (least expensive over time).</p>",
            q: [
              Q("Which renal replacement therapy is the most expensive per year?", "Hemodialysis, about $90,000 a year", ["Transplant follow-up care", "PD", "No treatment"], "HD costs about $90,000 per year."),
              Q("Which renal replacement therapy is least expensive over time?", "Kidney transplant", ["In-center HD", "Home HD", "All cost the same"], "A transplant costs $32,000 plus $25,000 a year after.")
            ]
          })
        ],
        review: [
          Q("A 45-year-old with ESRD has no insurance. Which coverage is she likely eligible for?", "Medicare, because of ESRD", ["None until age 65", "Only charity care", "Workers' compensation"], "ESRD qualifies most patients for Medicare regardless of age."),
          Q("Over 5 years, which costs less: HD or transplant?", "Transplant", ["HD", "They are equal", "It depends only on age"], "HD is about $90,000 a year versus $25,000 a year after a $32,000 transplant.")
        ]
      },
      /* ---------------------------------------------------------------- 11 */
      {
        id: "lo11", label: "LO 11-12", title: "Choosing no dialysis, and comfort care",
        objective: "Recall that choosing not to engage in dialysis is an option for patients with ESRD; the clinician's responsibilities; what happens without RRT; the role of palliative care and hospice.",
        slides: [
          S(85, "No treatment: the decision", {
            why: "<p>A patient may <b>decline dialysis</b>. The decision follows a discussion with the patient or <b>medical decision maker</b> covering the RRT options, benefits and drawbacks. If the patient can <b>appreciate the consequences</b> (has capacity), we <b>must respect it</b>.</p>",
            q: [
              Q("A patient with ESRD declines dialysis. What must the clinician confirm before respecting it?", "That the patient can appreciate the consequences of the decision", ["That the family agrees", "That insurance approves", "That the patient is over 80"], "Capacity to understand the consequences is the key."),
              Q("Is choosing not to start dialysis a legitimate option for ESRD?", "Yes, after an informed discussion", ["No, dialysis is mandatory", "Only for children", "Only if the nephrologist agrees"], "The slide says we must respect it.")
            ]
          }),
          S(86, "No treatment: comfort care", {
            why: "<p><b>Comfort care</b>: stop some medications and lab draws; <b>hydration is okay</b>. Refer to <b>hospice</b> for the patient and family; hospice gives medicines to ease dying and pain. Without RRT, these patients <b>die within days</b>.</p>",
            q: [
              Q("How soon do patients who need RRT and decline it usually die?", "Within days", ["Within hours", "Within years", "They recover"], "The slide says death within days."),
              Q("Which is part of comfort care for a patient declining dialysis?", "Stopping some medications and lab draws while allowing hydration", ["Daily labs and transfusions", "Starting dialysis secretly", "Withholding all fluids"], "Comfort care removes burdens but hydration is okay."),
              Q("Who supports the patient and family when dialysis is declined?", "Hospice", ["The dialysis unit", "The transplant center", "Urgent care"], "Patients are referred to hospice.")
            ]
          })
        ],
        review: [
          Q("An 88-year-old with ESRD, dementia and a health care proxy is offered dialysis. Who makes the decision?", "The medical decision maker after a full discussion of options", ["The nephrologist alone", "The dialysis nurse", "No one, dialysis is automatic"], "When the patient lacks capacity, the decision maker decides."),
          Q("A competent patient declines dialysis and his daughter insists on it. What should you do?", "Respect the patient's decision and refer to hospice", ["Start dialysis because the daughter asked", "Get a court order", "Delay until he changes his mind"], "A patient with capacity has the right to decline.")
        ]
      }
    ]
  });
})();
