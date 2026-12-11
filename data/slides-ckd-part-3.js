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
              Q("How long must reduced kidney function last to be called CKD rather than AKI?", "3 months", ["48 hours", "7 days", "1 year"], "A fall in kidney function can be temporary, as after dehydration or a drug, so time is what separates the two. If reduced function or damage lasts at least 3 months, it's considered chronic. Shorter episodes are classified as AKI."),
              Q("About what share of US adults have CKD?", "1 in 7 (15%)", ["1 in 100", "1 in 3", "1 in 2"], "About 37 million Americans, roughly 15% or 1 in 7 adults, have CKD, mostly driven by the high rates of diabetes and hypertension. That's why screening at-risk patients matters.")
            ]
          }),
          S(3, "CKD statistics", {
            why: "<p>CKD hits <b>30-40% of diabetics</b> and <b>20-25% of hypertensives</b>. Up to <b>90%</b> of people with CKD do not know it. It is the <b>9th leading cause of death</b>. <b>Proteinuria is the strongest predictor of progression.</b></p>",
            q: [
              Q("What is the strongest predictor of CKD progression?", "Proteinuria", ["Age", "Serum potassium", "Blood glucose"], "Protein in the urine reflects ongoing glomerular damage, and the leaked protein itself injures the tubules. The more protein, the faster kidney function tends to decline, making proteinuria the strongest predictor of progression."),
              Q("About what share of adults with CKD do not know they have it?", "Up to 90%", ["About 10%", "About 25%", "None"], "CKD causes no symptoms until it's advanced, so up to 90% of people with it don't know. That's why it must be found with labs like eGFR and urine albumin in at-risk people."),
              Q("About what share of people with diabetes have CKD?", "30-40%", ["1-2%", "5-10%", "80-90%"], "High blood sugar damages the glomeruli over time, so 30-40% of people with diabetes develop CKD, making diabetes the leading cause of kidney failure.")
            ]
          }),
          S(4, "Who gets CKD", {
            why: "<p>Highest in people <b>over 65</b>. <b>African Americans 3-4×</b> more (more hypertension). <b>Women</b> have more CKD (14% vs 12%), but <b>men</b> make up more of ESRD (57% vs 43%).</p>",
            q: [
              Q("Which group has the highest incidence of CKD?", "Adults older than 65", ["Children", "Adults 18-44", "Pregnant women"], "Kidney function declines with age, and older adults have more diabetes and hypertension, so CKD incidence is highest after 65."),
              Q("Why are African Americans disproportionately affected by CKD?", "A higher propensity to develop hypertension", ["Lower muscle mass", "More kidney stones", "More use of NSAIDs"], "Hypertension is more common and often more severe in African Americans, and long-standing high blood pressure damages the kidneys. The slide ties their 3-4 times higher CKD risk to that."),
              Q("Which sex makes up more of the ESRD population?", "Men (57%)", ["Women (57%)", "Equal", "Women (90%)"], "Women have slightly more CKD, but men progress to ESRD more often, making up about 57% of the ESRD population.")
            ]
          }),
          S(5, "CKD population chart", {
            pic: "<ul><li>Bar chart of CKD prevalence (%): ages 18-44 6.0, 45-64 12.4, 65+ 38.1; men 12.4, women 14.3; non-Hispanic Whites 12.7, non-Hispanic Blacks 16.3, non-Hispanic Asians 12.9, Hispanics 13.6</li></ul>",
            why: "<p>More than a third of people <b>65+ (38%)</b> have CKD. More than <b>360 people a day</b> in the US start ESRD treatment.</p>",
            q: [
              Q("About what share of adults 65 and older have CKD on the chart?", "38%", ["6%", "12%", "60%"], "CKD prevalence rises sharply with age: about 38% of adults 65 and older have it, compared with about 6% of 18-44-year-olds, reflecting age-related loss of nephrons plus more diabetes and hypertension.")
            ]
          }),
          S(6, "A silent disease", {
            why: "<p>CKD is usually <b>asymptomatic</b> for a long time. Only <b>60%</b> with advanced CKD know their kidneys are poor, partly because clinicians do not discuss it. Once established, it <b>almost always progresses</b>.</p>",
            q: [
              Q("Once CKD is established, what usually happens?", "It almost always progresses", ["It usually reverses", "It stays stable forever", "It turns into AKI"], "Once enough nephrons are lost, the remaining ones hyperfilter and become damaged too, so CKD almost always keeps progressing, though treatment can slow it."),
              Q("Only about what share of patients with advanced CKD know their kidney function is poor?", "60%", ["10%", "95%", "100%"], "Because advanced CKD often causes no obvious symptoms and clinicians may not discuss it, only about 60% of patients with advanced disease know their kidneys are failing.")
            ]
          }),
          S(7, "Staging by eGFR", {
            why: "<p>G1 &gt; 90 (damage, normal GFR); G2 60-89; <b>G3a 45-59</b>; <b>G3b 30-44</b>; <b>G4 15-29</b>; <b>G5 &lt; 15 or dialysis</b>. Only <b>stage 3 or higher</b> is considered clinically significant. Hook: 90, 60, 45, 30, 15 (standard teaching).</p>",
            q: [
              Q("What eGFR range is stage G3b?", "30-44", ["45-59", "15-29", "60-89"], "CKD stages are set by eGFR, and G3 is split at 45: G3a is 45-59, and G3b is 30-44. Splitting stage 3 helps reflect the higher risk at lower GFR."),
              Q("What eGFR range is stage G4?", "15-29", ["30-44", "Less than 15", "45-59"], "Stage G4, severely decreased function, covers an eGFR of 15-29. This is when planning for dialysis or transplant begins."),
              Q("Which CKD stage defines kidney failure?", "G5: eGFR under 15 or on dialysis", ["G3a", "G4", "G2"], "Stage G5 is kidney failure, an eGFR under 15 or the need for dialysis. At this point the kidneys can't sustain the body without renal replacement therapy."),
              Q("From which stage is CKD considered clinically significant?", "Stage 3", ["Stage 1", "Stage 2", "Stage 5 only"], "Stages 1 and 2 need evidence of kidney damage to count, and function is still near normal. From stage 3 (eGFR under 60), function is reduced enough to be clinically significant and raise complications.")
            ]
          }),
          S(8, "Staging by albuminuria", {
            pic: "<ul><li>Albuminuria categories in CKD: <b>A1</b> ACR &lt; 30 mg/g, normal to mildly increased; <b>A2</b> 30-300, moderately increased; <b>A3</b> &gt; 300, severely increased (includes nephrotic syndrome, ACR &gt; 2220 mg/g). ACR 30-300 mg/g for &gt; 3 months indicates CKD.</li></ul>",
            why: "<p>Stage by <b>G</b> (eGFR) <b>and A</b> (spot urine albumin-to-creatinine ratio): <b>A1 &lt; 30</b>, <b>A2 30-300</b>, <b>A3 &gt; 300</b> mg/g. GFR 55 + ACR 20 = <b>G3aA1</b>. Every CKD patient should be screened for albuminuria; two positive tests over 3+ months is the key marker of damage (speaker notes).</p>",
            q: [
              Q("Which test classifies albuminuria in CKD?", "Spot urine albumin-to-creatinine ratio", ["24-hour urine sodium", "Urine dipstick for blood", "Serum albumin"], "The spot urine albumin-to-creatinine ratio corrects for how concentrated the urine is, giving a reliable measure of albumin loss from a single sample. That's what's used to stage albuminuria."),
              Q("What ACR range is stage A2?", "30-300 mg/g", ["Less than 30 mg/g", "More than 300 mg/g", "More than 2,220 mg/g"], "Albuminuria is staged A1 under 30 mg/g, A2 30-300 mg/g (moderately increased) and A3 over 300 mg/g (severely increased)."),
              Q("A patient has an eGFR of 38 and an ACR of 450 mg/g. What is the stage?", "G3bA3", ["G3aA2", "G4A3", "G3bA2"], "An eGFR of 38 falls in G3b (30-44), and an ACR of 450 mg/g is over 300, which is A3. So the full stage is G3bA3.")
            ]
          })
        ],
        review: [
          Q("A 70-year-old has an eGFR of 52 for 6 months and an ACR of 15 mg/g. How is she staged?", "G3aA1", ["G2A1", "G3bA2", "Not CKD"], "An eGFR of 52 that has lasted 6 months is in G3a (45-59), and an ACR of 15 mg/g is under 30, which is A1. So she's G3aA1."),
          Q("Which statement about CKD in the US is true?", "Most people with CKD do not know they have it", ["It is rare in diabetics", "It usually reverses", "It is the leading cause of death"], "CKD is silent until advanced, so most people with it, up to 90%, don't know. It's common in diabetes, rarely reverses and is the 9th, not the leading, cause of death."),
          Q("A patient's eGFR drops from 80 to 50 after a hospital stay and recovers in 2 weeks. Is this CKD?", "No, it did not last 3 months", ["Yes, any drop is CKD", "Yes, because eGFR fell below 60", "Only if albumin was checked"], "CKD requires reduced kidney function or damage lasting at least 3 months. A drop that recovers within 2 weeks was AKI, not CKD."),
          Q("Which finding best predicts that CKD will progress?", "Heavy proteinuria", ["Normal blood pressure", "Female sex", "Low BUN"], "Heavy proteinuria shows the glomeruli are significantly damaged, and the protein itself injures tubules. It's the strongest predictor that CKD will progress.")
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
              Q("A patient with A1 albuminuria and hypertension should start:", "A RAAS inhibitor", ["An SGLT-2 inhibitor only", "A loop diuretic", "No medication"], "A RAAS inhibitor (ACE inhibitor or ARB) lowers blood pressure and also lowers pressure inside the glomerulus, reducing protein leak and protecting the kidney. That's why it's started for A1 albuminuria with hypertension."),
              Q("A patient with A1 albuminuria and diabetes should start:", "An SGLT-2 inhibitor", ["A RAAS inhibitor only", "Insulin only", "A thiazide"], "SGLT-2 inhibitors reduce hyperfiltration and slow CKD progression in diabetes. That's why a diabetic with A1 albuminuria should start one.")
            ]
          }),
          S(10, "Treating albuminuria: A2 and A3", {
            why: "<p><b>A2 or A3</b>: start <b>both a RAAS inhibitor and an SGLT-2 inhibitor</b>, with or without HTN or DM. Heavy albuminuria causes <b>edema</b>: <b>2 g/day sodium</b>, compression hose, elevate the feet, consider a diuretic, watch for venous stasis ulcers.</p>",
            q: [
              Q("A patient with A3 albuminuria and no diabetes or hypertension should start:", "Both a RAAS inhibitor and an SGLT-2 inhibitor", ["Nothing, since there is no DM or HTN", "A RAAS inhibitor only", "Prednisone"], "Moderate and severe albuminuria (A2 and A3) predict progression whatever the cause, and RAAS inhibitors and SGLT-2 inhibitors each lower glomerular pressure and protein leak. So both are started regardless of diabetes or hypertension."),
              Q("What sodium intake does the slide recommend for edema from albuminuria?", "2 grams per day", ["6 grams per day", "500 mg per day", "No limit"], "Heavy albuminuria lowers blood albumin and causes the kidney to retain salt, leading to edema. Limiting sodium to about 2 grams a day reduces fluid retention and swelling."),
              Q("Which skin problem should you watch for with albuminuria-related edema?", "Venous stasis ulcers", ["Psoriasis", "Acne", "Melanoma"], "Chronic leg swelling raises pressure in the veins and stretches the skin, which can break down into venous stasis ulcers. Watching the skin catches these early.")
            ]
          }),
          S(11, "Prognosis by GFR and albuminuria", {
            pic: "<ul><li>KDIGO 2012 heat map, prognosis of CKD by GFR (G1 ≥ 90, G2 60-89, G3a 45-59, G3b 30-44, G4 15-29, G5 &lt; 15) and albuminuria (A1 &lt; 30, A2 30-299, A3 ≥ 300 mg/g). Green = low risk, yellow = moderately increased, orange = high, red = very high risk. Risk climbs both down (lower GFR) and right (more albumin).</li></ul>",
            why: "<p>Risk rises with <b>both</b> lower GFR and more albuminuria. Even a normal GFR with A3 albuminuria is <b>high risk</b>.</p>",
            q: [
              Q("On the KDIGO heat map, what makes risk higher?", "Lower GFR and more albuminuria", ["Higher GFR only", "Less albuminuria", "Younger age"], "The KDIGO heat map shows risk rising both as GFR falls and as albuminuria increases. A patient with both is at the highest risk of progression and complications."),
              Q("A patient with G1 (normal GFR) and A3 albuminuria is at what risk level?", "High", ["Low", "No risk", "Moderately low"], "Even with a normal GFR, heavy albuminuria shows significant kidney damage and predicts progression. On the heat map, G1 with A3 is high risk.")
            ]
          })
        ],
        review: [
          Q("A 55-year-old with type 2 diabetes and HTN has an ACR of 180 mg/g. Which regimen fits the deck?", "ACE inhibitor or ARB plus an SGLT-2 inhibitor", ["SGLT-2 inhibitor only", "ACE inhibitor plus ARB", "Loop diuretic only"], "An ACR of 180 mg/g is A2. All A2 and A3 patients get both a RAAS inhibitor (ACEi or ARB) and an SGLT-2 inhibitor. Combining an ACEi with an ARB is avoided because it raises the risk of hyperkalemia and AKI."),
          Q("A hypertensive non-diabetic with an ACR of 20 mg/g should be on:", "A RAAS inhibitor", ["An SGLT-2 inhibitor alone", "Both drugs", "No drug"], "An ACR of 20 mg/g is A1, and with hypertension the deck recommends a RAAS inhibitor. An SGLT-2 inhibitor is added for diabetes or for A2-A3 albuminuria."),
          Q("Which disorders should be controlled first to limit albuminuria?", "Diabetes, hypertension, lupus and amyloidosis", ["Asthma and COPD", "Migraine and epilepsy", "Gout and osteoarthritis"], "Diabetes, hypertension, lupus and amyloidosis all damage the glomeruli and cause albuminuria. Controlling them is the first step to limit protein loss.")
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
              Q("What are the two major causes of CKD and ESRD in adults?", "Diabetes and hypertension", ["Glomerulonephritis and PKD", "Kidney stones and UTIs", "Lupus and amyloidosis"], "Diabetes and hypertension are by far the leading causes of CKD and ESRD in adults because they're common and both damage the glomeruli over years."),
              Q("Which infection is listed as a cause of CKD?", "HIV", ["Influenza", "Strep throat", "Mononucleosis"], "Chronic infections like HIV, hepatitis B and C and syphilis can damage the kidney, for example through HIV-associated nephropathy. Influenza and strep throat aren't chronic causes of CKD.")
            ]
          }),
          S(13, "Causes of ESRD in children", {
            pic: "<ul><li>Pie chart, overall etiologies of ESRD in adults and children in the US (USRDS 2016, n = 726,331): diabetes 38%, high blood pressure 26%, glomerulonephritis 16%, other cause 15% (includes polycystic kidney disease), unknown 5%</li></ul>",
            why: "<p>Under 18: <b>polycystic kidney disease and glomerulonephritis</b>. Overall ESRD: diabetes 38%, hypertension 26%, GN 16%.</p>",
            q: [
              Q("What are the most common causes of CKD in people younger than 18?", "Polycystic kidney disease and glomerulonephritis", ["Diabetes and hypertension", "Stones and reflux", "Lupus and HIV"], "Children rarely have long-standing diabetes or hypertension, so their CKD usually comes from inherited or glomerular disease, such as polycystic kidney disease and glomerulonephritis."),
              Q("What share of ESRD in the US is due to diabetes on the pie chart?", "38%", ["16%", "26%", "5%"], "Diabetes accounts for the largest share of ESRD in the US, about 38%, followed by hypertension.")
            ]
          }),
          S(14, "Diagnosis, CV risk and symptoms", {
            why: "<p><b>Biopsy</b> is the most definitive test of cause but is done only when the cause is unclear. CKD is an <b>independent risk factor for CV disease</b>. Most are asymptomatic until <b>stage 3b or 4</b>, and early symptoms are mild and vague.</p>",
            q: [
              Q("When is a renal biopsy done in CKD?", "Only when the cause is unclear", ["In every patient", "Never", "Only in children"], "A biopsy is invasive, so it's only done when the cause of CKD is unclear and the result would change management. In most patients, the cause is assumed from the history, such as long-standing diabetes."),
              Q("CKD is an independent risk factor for:", "Cardiovascular disease", ["Lung cancer", "Asthma", "Hypothyroidism only"], "CKD causes hypertension, vascular calcification, inflammation and other changes that damage the heart and blood vessels. It's an independent risk factor for cardiovascular disease, which is the top cause of death in these patients.")
            ]
          })
        ],
        review: [
          Q("A 12-year-old has ESRD. Which cause is most likely?", "Glomerulonephritis or polycystic kidney disease", ["Type 2 diabetes", "Hypertension", "NSAID use"], "Children rarely have the long-standing diabetes or hypertension that cause adult ESRD, so a child's ESRD is most likely from glomerulonephritis or polycystic kidney disease."),
          Q("A 64-year-old with 20 years of diabetes has CKD 3b. Is a biopsy needed to find the cause?", "No, the cause is assumed from the history", ["Yes, always", "Yes, before any treatment", "Only if eGFR is normal"], "With 20 years of diabetes, diabetic kidney disease is the obvious likely cause, so a biopsy isn't needed. Biopsy is reserved for when the cause is unclear.")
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
              Q("Which GI symptom is classic for uremia?", "A metallic taste in the mouth", ["Bloody diarrhea", "Dysphagia to solids", "Heartburn only after meals"], "Uremic toxins affect taste and the gut, causing a metallic taste, poor appetite, nausea and hiccups. Bloody diarrhea and dysphagia aren't typical of uremia."),
              Q("What skin color change does CKD cause?", "Yellowish (carotenemic) discoloration", ["Bronze", "Blue", "Bright red"], "In CKD, pigments like carotenoids and urochromes build up in the skin, giving it a yellowish tint. Combined with anemia, the skin can look sallow.")
            ]
          }),
          S(16, "Signs and symptoms of CKD, part 2", {
            pic: "<ul><li>Photo of a hand in an asterixis (flapping) position</li></ul>",
            why: "<p><b>Neuro</b>: cognitive deficits, irritability, poor concentration, <b>restless legs</b>, <b>clonus and asterixis</b>, rarely coma. <b>CV</b>: overload (rales, cardiomegaly, edema) and, with uncontrolled uremia, <b>pericarditis with a friction rub</b>.</p>",
            q: [
              Q("A patient with CKD has a flapping tremor of the outstretched hands. What is it?", "Asterixis", ["Essential tremor", "Chorea", "Myoclonic seizure"], "Asterixis is a flapping tremor seen when the patient holds their hands out. It's a sign of metabolic encephalopathy, here from uremic toxins affecting the brain."),
              Q("What cardiac sign suggests uremic pericarditis?", "A pericardial friction rub", ["An S4 gallop", "A carotid bruit", "A diastolic rumble"], "Uremic toxins can inflame the pericardium, and the rough layers rubbing together make a friction rub. It's a sign of uncontrolled uremia and a dialysis indication.")
            ]
          }),
          S(17, "Natural history: losing nephrons", {
            why: "<p>Each kidney starts with about <b>1 million nephrons</b>. As nephrons die, survivors <b>hyperfilter</b>, making more <b>reactive oxygen species</b>, and higher glomerular pressure causes <b>sclerosis</b> of the capillary tufts: a vicious cycle.</p>",
            q: [
              Q("About how many nephrons does each kidney have at birth?", "One million", ["Ten thousand", "One hundred thousand", "Ten million"], "Each kidney has about one million nephrons at birth. The body can't make new ones, so nephrons lost to disease aren't replaced."),
              Q("Why does CKD keep progressing once nephrons are lost?", "Surviving nephrons hyperfilter, raising pressure and causing sclerosis", ["New nephrons grow too fast", "The ureters narrow", "Erythropoietin rises"], "When nephrons are lost, the surviving ones increase their filtration to compensate. That higher pressure and workload damages them over time, causing scarring (sclerosis) and more nephron loss, so the disease keeps progressing.")
            ]
          }),
          S(18, "Natural history: acid, potassium, volume and sodium", {
            why: "<p>Late CKD cannot <b>make enough bicarbonate</b>, <b>excrete organic acids</b> or <b>excrete potassium</b>, so patients get <b>metabolic acidosis, hyperkalemia and volume overload</b>, and <b>hyponatremia</b> from dilution (hypervolemia).</p>",
            q: [
              Q("Why do patients with severe CKD become hyponatremic?", "Hypervolemia dilutes the sodium", ["They lose sodium in diarrhea", "They make too much aldosterone", "They drink salt water"], "When failing kidneys can't excrete water, the extra water dilutes the blood, lowering serum sodium even though total body sodium may be normal or high."),
              Q("Why do patients with severe CKD become hyperkalemic?", "They cannot excrete enough potassium", ["They absorb too much potassium in the gut", "Their aldosterone is too high", "Their cells release potassium due to insulin"], "The kidneys excrete most of the body's potassium. In severe CKD they can't excrete enough, so potassium builds up."),
              Q("Why do patients with severe CKD develop metabolic acidosis?", "They cannot make enough bicarbonate or excrete organic acids", ["They hyperventilate", "They vomit acid", "They retain CO2"], "The kidneys regenerate bicarbonate and excrete the daily acid load. In severe CKD they can't do either well, so acid builds up and causes metabolic acidosis.")
            ]
          })
        ],
        review: [
          Q("A CKD 4 patient has itching, hiccups, a metallic taste and restless legs. What do these share?", "They are symptoms of uremia", ["They are drug side effects", "They are signs of AKI", "They are unrelated"], "Itching, hiccups, metallic taste and restless legs are all caused by uremic toxins building up and affecting the skin, gut and nerves. They're signs of advanced CKD."),
          Q("A CKD 5 patient has edema, Na 129 and K 5.9. What explains both labs?", "Failing kidneys cannot excrete water or potassium", ["Excess aldosterone", "Diarrhea", "Too much salt intake"], "Failing kidneys can't excrete water, which dilutes sodium, and can't excrete potassium, which builds up. That single cause explains both the low sodium and the high potassium."),
          Q("At what stage do most CKD patients first notice symptoms?", "Stage 3b or 4", ["Stage 1", "Stage 2", "Never"], "Because the kidneys have so much reserve, most CKD patients don't notice symptoms until stage 3b or 4, when enough function is lost for toxins and fluid to build up.")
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
              Q("Which is one of the four goals of conservative CKD care?", "Preparing the patient for renal replacement therapy", ["Curing the CKD with steroids", "Avoiding all medications", "Increasing protein intake"], "Conservative CKD care slows progression, fixes reversible causes, treats complications and prepares the patient for dialysis or transplant. CKD can't be cured with steroids.")
            ]
          }),
          S(20, "Slowing CKD: diet", {
            why: "<p>Restrict <b>sodium, potassium and phosphorus</b> (add medications if diet is not enough). <b>Fluid restriction 1200-1500 mL/day</b> if overloaded. Diabetes to an <b>A1c of 7%</b>.</p>",
            q: [
              Q("What daily fluid restriction does the slide give for CKD patients with volume overload?", "1200-1500 mL", ["500 mL", "3000 mL", "No restriction"], "When the kidneys can't excrete fluid, limiting intake to about 1200-1500 mL a day helps prevent edema and pulmonary congestion."),
              Q("What A1c goal does the slide give for diabetics with CKD?", "7%", ["5%", "9%", "10%"], "Good blood sugar control slows diabetic kidney damage, so the deck sets an A1c goal of about 7% for diabetics with CKD."),
              Q("Which three dietary items are restricted in CKD?", "Sodium, potassium and phosphorus", ["Protein, fat and fiber", "Calcium, iron and zinc", "Water, vitamin C and folate"], "Failing kidneys can't excrete sodium, potassium and phosphorus well, so they build up. Limiting them in the diet helps prevent fluid overload, hyperkalemia and high phosphorus.")
            ]
          }),
          S(21, "Slowing CKD: blood pressure", {
            why: "<p>BP goal <b>≤ 130/80</b>; most patients need <b>2-3 drugs</b>. Nephroprotective: <b>ACE inhibitors, ARBs</b>, possibly calcium channel blockers.</p>",
            q: [
              Q("What blood pressure goal does the slide give for CKD?", "130/80 or less", ["140/90 or less", "150/90 or less", "120/60 or less"], "High blood pressure speeds up kidney damage, so CKD patients are treated aggressively to 130/80 or less to slow progression."),
              Q("How many antihypertensives does the average CKD patient need?", "2-3", ["None", "1", "5-6"], "CKD causes salt and fluid retention and activates the RAAS, making hypertension hard to control. The average patient needs 2-3 drugs to reach goal."),
              Q("Which drug classes are nephroprotective?", "ACE inhibitors and ARBs", ["Beta blockers and nitrates", "Thiazides and loop diuretics", "NSAIDs and steroids"], "ACE inhibitors and ARBs lower pressure inside the glomerulus by relaxing the efferent arteriole, which reduces protein leak and slows CKD progression beyond just lowering blood pressure.")
            ]
          }),
          S(22, "Reversible causes of acute worsening", {
            why: "<p>When CKD suddenly worsens, look for: <b>low perfusion</b> (hypotension, or severe hypertension), <b>obstruction or infection</b>, and <b>nephrotoxins</b>: diuretics and ACEi/ARBs are usually protective but can turn nephrotoxic (for example with dehydration).</p>",
            q: [
              Q("A stable CKD patient's creatinine jumps after a bout of vomiting while on lisinopril and furosemide. What is the likely cause?", "Low perfusion made worse by the ACEi and diuretic", ["Natural progression", "Kidney cancer", "Too much protein"], "Vomiting lowers her volume, and the ACE inhibitor and diuretic, normally protective, further reduce glomerular pressure when volume is low. That combination drops kidney perfusion and raises creatinine."),
              Q("Which is a reversible cause of acute worsening of CKD?", "Urinary obstruction", ["Age", "Ethnicity", "Duration of diabetes"], "Urinary obstruction can be relieved and infections can be treated, so they're reversible causes of a sudden drop in kidney function. Age, ethnicity and diabetes duration can't be changed.")
            ]
          }),
          S(23, "When to refer to nephrology", {
            why: "<p>Refer as GFR approaches <b>40</b> (still stage 3b). In 3b, protect function by treating DM and HTN to goal and continuing nephroprotective drugs. At <b>stage 4</b>, start the <b>RRT discussion</b>.</p>",
            q: [
              Q("At about what GFR should a CKD patient be referred to nephrology?", "As GFR approaches 40", ["When GFR is under 10", "At GFR 90", "Only when dialysis is needed"], "Referring around a GFR of 40, in stage 3b, gives the nephrologist time to slow progression, manage complications and plan for dialysis or transplant well before they're needed."),
              Q("At which stage does the discussion of renal replacement therapy begin?", "Stage 4", ["Stage 2", "Stage 3a", "Only at stage 5"], "In stage 4 the GFR is low enough that kidney failure may come within a few years, so the discussion of dialysis or transplant starts then to allow time for planning and access creation.")
            ]
          }),
          S(24, "The nephrologist's role", {
            why: "<p>The nephrologist and patient choose together among <b>HD, PD or transplant</b>. CKD complications and hypertension are increasingly managed by the nephrologist.</p>",
            q: [
              Q("Who decides on the type of renal replacement therapy?", "The nephrologist and the patient together", ["The PCP alone", "The insurance company", "The vascular surgeon alone"], "Choosing between hemodialysis, peritoneal dialysis and transplant depends on the patient's health, lifestyle and preferences, so it's a shared decision between the nephrologist and the patient.")
            ]
          }),
          S(25, "Labs, access and transplant referral", {
            html: "<ul><li>Lab abnormalities are also aggressively managed by the nephrologist treating a CKD patient. Which are common? <b>Hyperkalemia, hyperphosphatemia, hypocalcemia, high PTH, metabolic acidosis and anemia</b></li><li>If the patient is progressing at stage IV CKD, the patient is referred to vascular surgery for HD vascular access or PD access if dialysis is felt to be imminent.</li><li>The patient is also referred to a tertiary center for renal transplant consideration.</li></ul>" + NOTE,
            why: "<p>Progressing in <b>stage 4</b>: refer to <b>vascular surgery</b> for HD or PD access and to a <b>transplant center</b>.</p>",
            q: [
              Q("A stage 4 CKD patient is progressing. Who should they be referred to for access?", "Vascular surgery", ["Interventional cardiology", "Urology", "Gastroenterology"], "Dialysis access, like a fistula or graft for hemodialysis, needs time to be created and mature. A progressing stage 4 patient is referred to vascular surgery so access is ready when dialysis starts."),
              Q("Which lab abnormality is common in late CKD?", "Hyperphosphatemia", ["Hypokalemia", "Polycythemia", "Hypercalcemia"], "Failing kidneys can't excrete phosphorus, so it builds up, which is common in late CKD (standard teaching). Potassium tends to be high, not low, and calcium tends to fall.")
            ]
          })
        ],
        review: [
          Q("A CKD 3b diabetic has BP 148/88 on lisinopril. What is the next step?", "Add a second antihypertensive to reach 130/80 or less", ["Stop lisinopril", "Accept the BP", "Start an NSAID"], "Her blood pressure is above the CKD goal of 130/80. Most CKD patients need 2-3 drugs, so the next step is adding another antihypertensive rather than stopping lisinopril or accepting it."),
          Q("A CKD 3a patient on an ACEi and diuretic gets gastroenteritis and AKI. What should you do with those drugs while dehydrated?", "Hold them until volume is restored", ["Double the doses", "Add an NSAID", "Continue them unchanged"], "When a patient is volume depleted, ACE inhibitors and diuretics further lower kidney perfusion and can worsen AKI. Holding them until volume is restored protects the kidneys (standard teaching)."),
          Q("A patient with eGFR 22 and rising creatinine asks when to plan dialysis access. What is right?", "Now, by referring to vascular surgery", ["Only after starting dialysis", "When eGFR is 60", "Never, use a catheter"], "With an eGFR of 22 and rising creatinine, kidney failure may be approaching, and a fistula takes months to mature. Referring to vascular surgery now lets access be ready in time, avoiding a catheter."),
          Q("Which is NOT one of the dietary restrictions for CKD on the slide?", "Fiber", ["Sodium", "Potassium", "Phosphorus"], "The CKD diet restricts sodium, potassium and phosphorus because failing kidneys can't excrete them. Fiber isn't restricted on the slide.")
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
              Q("At what GFR is renal replacement therapy usually started?", "10-15 mL/min", ["30-40 mL/min", "45-60 mL/min", "Below 2 mL/min"], "Renal replacement therapy usually starts when GFR falls to about 10-15 mL/min, or earlier if the patient has ESRD complications like uremia or uncontrolled potassium."),
              Q("Which pH defines the metabolic acidosis that prompts RRT?", "Less than 7.1", ["Less than 7.35", "Less than 7.4", "Greater than 7.45"], "Severe metabolic acidosis with a pH below 7.1 that keeps recurring means the kidneys can't handle acid anymore, so it's a reason to start RRT.")
            ]
          }),
          S(27, "Three choices of RRT", {
            why: "<p><b>HD</b> (in center or home), <b>PD</b> (home), <b>transplant</b> (living or deceased donor). Dialysis in 2025: <b>86% in-center HD</b>, <b>2% home HD</b>, <b>12% PD</b>. 31% of people needing RRT have a transplant.</p>",
            q: [
              Q("Which dialysis type do most US patients use?", "In-center hemodialysis", ["Home hemodialysis", "Peritoneal dialysis", "Transplant"], "About 86% of US dialysis patients receive hemodialysis at a dialysis center, making it by far the most common type."),
              Q("What share of US dialysis patients do PD at home?", "12%", ["2%", "50%", "86%"], "About 12% of US dialysis patients do peritoneal dialysis at home, which offers more independence but requires training and a suitable abdomen.")
            ]
          }),
          S(28, "ESRD statistics", {
            why: "<p><b>880,000</b> Americans have ESRD; they are <b>&lt; 1%</b> of Medicare patients but use <b>7%</b> of its budget. <b>69% on dialysis, 31% transplanted</b>. Need for kidneys rises <b>8% a year</b>.</p>",
            q: [
              Q("ESRD patients are under 1% of Medicare patients but use what share of its budget?", "7%", ["1%", "25%", "50%"], "ESRD patients are under 1% of Medicare beneficiaries but use about 7% of its budget, because dialysis and transplant care are very expensive.")
            ]
          }),
          S(29, "Survival on dialysis", {
            why: "<p>Dialysis shortens life most on <b>HD</b>: <b>20-25% die in the first year</b>, only <b>35% alive at 5 years</b>. Most common cause of death: <b>cardiovascular disease</b>. Most common cause of <b>sudden death: hyperkalemia</b>, usually from diet non-compliance or missed dialysis.</p>",
            q: [
              Q("What is the most common cause of death overall in ESRD?", "Cardiovascular disease", ["Infection", "Hyperkalemia", "Cancer"], "ESRD patients have accelerated atherosclerosis, vascular calcification, hypertension and heart failure. Cardiovascular disease is the most common cause of death overall."),
              Q("What is the most common cause of sudden death in ESRD?", "Hyperkalemia", ["Pulmonary embolism", "Stroke", "Hypoglycemia"], "Potassium builds up between dialysis sessions, especially after missed treatments or high-potassium foods, and can cause sudden fatal arrhythmias. That makes hyperkalemia the top cause of sudden death in ESRD."),
              Q("About what share of dialysis patients are alive at 5 years?", "35%", ["10%", "65%", "90%"], "Dialysis patients have very high mortality from heart disease, infection and other complications, so only about 35% are alive at 5 years.")
            ]
          })
        ],
        review: [
          Q("A HD patient misses two sessions and is found dead at home. What is the most likely cause?", "Hyperkalemia", ["Hypoglycemia", "Anemia", "Hypercalcemia"], "Missing two dialysis sessions lets potassium build up to dangerous levels, which can cause a fatal arrhythmia. That's the classic cause of sudden death in this setting."),
          Q("A CKD 5 patient with GFR 18 has uremic pericarditis. Should RRT start even though GFR is above 15?", "Yes, ESRD manifestations justify starting at a higher GFR", ["No, wait for GFR under 10", "No, pericarditis is not related", "Only if potassium is normal"], "The GFR guideline is a general rule, but ESRD complications like uremic pericarditis are dangerous and indicate the patient needs dialysis now, even if GFR is above 15."),
          Q("Which RRT option has the best survival?", "Kidney transplant", ["In-center HD", "Home HD", "PD"], "A kidney transplant restores much more kidney function than dialysis and avoids many dialysis complications, so it has the best survival.")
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
              Q("About how long is a typical HD session that replaces 48-72 hours of kidney work?", "About 4 hours", ["About 30 minutes", "About 12 hours", "About 24 hours"], "Hemodialysis cleans the blood very efficiently, so in about 4 hours it does the work the kidneys would do over 2-3 days. That's why patients typically go three times a week."),
              Q("From which side of the access is blood removed during HD?", "Arterial side", ["Venous side", "Either side, randomly", "Neither, it is drained from the abdomen"], "Blood is drawn out from the arterial side of the access, where pressure and flow are higher, passed through the dialyzer and returned through the venous side.")
            ]
          }),
          S(31, "Three kinds of access; tunneled catheters", {
            html: "<ul><li>Patients who need HD must first have an access: a temporary central venous dialysis catheter, or a permanent AV graft or a permanent AV fistula.</li><li>Types of access:</li><li>Tunneled central venous HD catheters: large double lumen catheters that are tunneled under the skin before entering the major vein.</li><li>Major complication is <b>infection</b>. Only suitable for short term use in an ideal world.</li></ul>" + NOTE,
            why: "<p>Access options: <b>catheter</b> (temporary), <b>AV graft</b> or <b>AV fistula</b> (permanent). A tunneled catheter is a large double-lumen line tunneled under the skin; its <b>major complication is infection</b> (bacteremia), so ideally it is short-term only.</p>",
            q: [
              Q("What is the major complication of tunneled HD catheters?", "Infection", ["Aneurysm", "Vascular steal", "Slow maturation"], "A tunneled catheter is a foreign body that goes from the skin straight into a central vein, giving bacteria a direct path into the bloodstream. Infection is its major complication (standard teaching)."),
              Q("Which HD access types are permanent?", "AV graft and AV fistula", ["Tunneled and non-tunneled catheters", "Femoral catheter and graft", "PD catheter only"], "AV grafts and AV fistulas are surgically created connections between an artery and vein that can be used for years, so they're permanent. Catheters are temporary.")
            ]
          }),
          S(32, "Tunneled IJ catheter", {
            pic: "<ul><li>Diagram of a tunneled dialysis catheter exiting the right chest and tunneling under the skin into the internal jugular vein</li></ul>",
            why: "<p>The catheter exits the <b>right chest</b>, tunnels under the skin, and enters the <b>IJ or subclavian</b> vein. The <b>Dacron cuff</b> is a barrier against skin organisms climbing up the tunnel.</p>",
            q: [
              Q("What is the purpose of the Dacron cuff on a tunneled HD catheter?", "A barrier to organisms ascending from the skin", ["To anchor the catheter in the heart", "To measure blood flow", "To filter blood"], "The Dacron cuff sits in the tunnel under the skin, and tissue grows into it. That seals the tunnel and blocks bacteria from tracking from the skin along the catheter into the bloodstream.")
            ]
          }),
          S(33, "Tunneled catheter pictures", {
            pic: "<ul><li>Diagram of a tunneled catheter in the right chest with the tip in the right atrium; photo of a dressed tunneled HD catheter on a patient's chest with red and blue lumens</li></ul>",
            why: "<p>The <b>red</b> lumen is arterial (blood out to machine), the <b>blue</b> is venous (blood back); the tip sits near the right atrium (standard teaching).</p>",
            q: [
              Q("On a tunneled HD catheter, the red lumen is the:", "Arterial lumen that sends blood to the machine", ["Venous lumen that returns blood", "Lumen for TPN", "Lumen for blood draws only"], "The red lumen is arterial, carrying blood out to the dialysis machine, and the blue lumen is venous, returning cleaned blood to the patient (standard teaching).")
            ]
          }),
          S(34, "Non-tunneled HD catheters", {
            why: "<p><b>Non-tunneled</b> temporary catheters are for a few treatments (overdose, emergencies) or as a bridge, for example during <b>bacteremia</b> before a tunneled line. Easier to insert but <b>higher infection risk</b>.</p>",
            q: [
              Q("When is a non-tunneled HD catheter appropriate?", "Short-term dialysis such as a drug overdose or an emergency", ["Long-term outpatient dialysis", "Peritoneal dialysis", "Home HD for years"], "A non-tunneled catheter can be placed quickly but has a high infection risk, so it's used for short-term needs like a drug overdose or emergency dialysis, not long-term treatment."),
              Q("What is the main drawback of non-tunneled HD catheters?", "Greater risk of infection", ["They take 100 days to mature", "They cause vascular steal", "They need surgery to place"], "A non-tunneled catheter goes straight through the skin into the vein with no tunnel or cuff to block bacteria, so infection risk is higher. That's why it's only used short term. Maturation and steal are fistula and graft issues.")
            ]
          }),
          S(35, "Tunneled femoral HD catheters", {
            why: "<p>A <b>last resort</b> when upper-extremity options are used up. They tend to <b>fall out</b>, which can cause <b>exsanguination</b>, and are long because they must reach the right atrium.</p>",
            q: [
              Q("When is a tunneled femoral HD catheter used?", "As a last resort when upper-extremity options are exhausted", ["As the first choice", "For PD", "For children only"], "Femoral catheters are used only when the arm and chest veins can no longer be used, because they're more prone to infection, dislodgement and clotting. They're a last resort, not a first choice."),
              Q("What dangerous complication is specific to femoral HD catheters on the slide?", "Falling out, which can cause exsanguination", ["Vascular steal of the hand", "Peritonitis", "Pneumothorax"], "Femoral catheters tend to fall out, and because they're large lines in the groin vessels, a dislodged catheter can cause massive bleeding (exsanguination). That's why the slide flags it.")
            ]
          }),
          S(36, "AV grafts", {
            why: "<p>A synthetic <b>PTFE</b> tube surgically joins an artery to a vein. Arterial blood shunts through the graft into the low-pressure vein, <b>bypassing capillaries</b> and taking flow away from tissue beyond it.</p>",
            q: [
              Q("What material is an AV graft made of?", "PTFE (synthetic)", ["The patient's own vein", "Silicone catheter", "Pig valve tissue"], "An AV graft is a synthetic tube made of PTFE that the surgeon sews between an artery and a vein. A fistula uses the patient's own vein instead."),
              Q("Why can an AV graft cause problems in the hand beyond it?", "It diverts arterial blood away from distal tissue", ["It blocks venous return completely", "It releases toxins", "It raises the hemoglobin"], "The graft lets arterial blood rush directly into a low-pressure vein, so some blood that should feed the hand is diverted. That can leave the hand ischemic, which is called vascular steal.")
            ]
          }),
          S(37, "AV graft diagram", {
            pic: "<ul><li>Diagram of a typical forearm loop AV graft from the brachial artery to a vein; diagram of an arteriovenous graft joining artery and vein</li></ul>",
            why: "<p>A common graft is a <b>forearm loop</b> between the brachial artery and a vein.</p>",
            q: [
              Q("A forearm loop AV graft usually connects the vein to which artery?", "Brachial artery", ["Femoral artery", "Carotid artery", "Subclavian artery"], "A common forearm loop graft runs from the brachial artery at the elbow, loops down the forearm and connects back to a vein, giving a long segment for needle sticks.")
            ]
          }),
          S(38, "AV graft pictures", {
            pic: "<ul><li>Diagram of an arm with a graft between artery and vein, showing arterial and venous needles; photo of a forearm with an infected, ulcerated graft site</li></ul>",
            why: "<p>The photo shows an <b>infected graft</b>: synthetic grafts are more infection-prone than fistulas.</p>",
            q: [
              Q("Compared with a fistula, an AV graft is more prone to:", "Infection", ["Slow maturation", "Primary failure to mature", "Being too small to cannulate"], "A graft is made of synthetic material, which bacteria can colonize more easily than living tissue. That's why grafts get infected more often than fistulas made from the patient's own vein.")
            ]
          }),
          S(39, "AV grafts: pros and cons", {
            why: "<p><b>Pro</b>: usable within <b>weeks</b>, once the incision heals (faster than a fistula). <b>Con</b>: higher failure than fistulas from <b>thrombosis, infection, steal and aneurysm</b>. <b>Steal</b> = distal ischemia; <b>aneurysm</b> = dilation at the anastomosis.</p>",
            q: [
              Q("How soon can an AV graft be used for HD?", "Within weeks, once the surgical site heals", ["Immediately", "After 100 days", "After 1 year"], "A graft is already a wide tube when it's placed, so it doesn't need to mature. It can be used within a few weeks once the surgical site heals, much sooner than a fistula."),
              Q("What is vascular steal?", "Ischemia of distal tissue from diverted blood flow", ["Clotting of the graft", "Infection of the graft", "Dilation of the anastomosis"], "Vascular steal happens when the access diverts so much arterial blood that the hand beyond it doesn't get enough, causing cold, painful or numb fingers (ischemia)."),
              Q("Which is NOT listed as a cause of AV graft failure?", "Slow maturation", ["Thrombosis", "Infection", "Aneurysm"], "Grafts fail from thrombosis, infection, steal and aneurysm. Slow maturation is a fistula problem, since a graft is ready to use soon after placement.")
            ]
          }),
          S(40, "AV fistulas", {
            why: "<p>An <b>AV fistula</b> uses the patient's <b>own vein</b>: a vascular surgeon mobilizes its end and sews it to an artery. Arterial pulsatile flow immediately runs through the thin vein wall.</p>",
            q: [
              Q("What is an AV fistula made of?", "The patient's own vein joined to an artery", ["Synthetic PTFE", "A plastic catheter", "A donor vein"], "An AV fistula is made by connecting the patient's own vein directly to an artery. Over time the vein enlarges and thickens enough to be used for dialysis.")
            ]
          }),
          S(41, "AV fistula types", {
            pic: "<ul><li>Diagrams: brachial artery, cephalic and basilic veins; arterio-venous anastomosis; graft for comparison; linear radial-cephalic (Brescia-Cimino) fistula</li></ul>",
            why: "<p>The classic is a <b>radiocephalic</b> fistula at the wrist; others are <b>brachiocephalic</b> and <b>brachiobasilic</b> at the elbow (standard teaching).</p>",
            q: [
              Q("A fistula joining the radial artery to the cephalic vein at the wrist is called:", "Radiocephalic fistula", ["Brachiobasilic fistula", "Femoral loop graft", "Tunneled IJ catheter"], "A radiocephalic (Brescia-Cimino) fistula joins the radial artery to the cephalic vein at the wrist, the classic first choice because it's the most distal option (standard teaching).")
            ]
          }),
          S(42, "AV fistula photos", {
            pic: "<ul><li>Photos labeled AV Fistula: brachial-basilic fistula, brachial-cephalic fistula, radial-cephalic fistula (enlarged veins on the arm)</li></ul>",
            why: "<p>A working fistula looks like a <b>big, bulging vein</b>; you should feel a <b>thrill</b> and hear a <b>bruit</b> (standard teaching).</p>",
            q: [
              Q("What should you feel over a working AV fistula?", "A thrill", ["No pulse at all", "A cold, pulseless vein", "Crepitus"], "A working fistula has fast, turbulent blood flow, which you feel as a buzzing thrill and hear as a bruit (standard teaching). A pulseless or cold vein suggests it has clotted.")
            ]
          }),
          S(43, "AV fistulas: pros and cons", {
            why: "<p><b>Pros</b>: <b>lowest infection rate</b>, <b>least costly long term</b>, <b>lower morbidity and mortality</b>, <b>less secondary failure</b> (once working, they keep working). <b>Cons</b>: must <b>mature about 100 days</b>; <b>high primary failure</b>; some aneurysm, bleeding and steal.</p>",
            q: [
              Q("Which HD access has the lowest infection rate and lowest long-term cost?", "AV fistula", ["AV graft", "Tunneled catheter", "Non-tunneled catheter"], "Fistulas use the patient's own tissue, so they get infected least and last longest with fewer interventions, making them the cheapest long term. They're also linked to lower mortality."),
              Q("About how long does an AV fistula need to mature?", "About 100 days", ["About 1 day", "About 2 weeks", "About 2 years"], "After the vein is connected to the artery, it needs time to enlarge and thicken under arterial pressure before it can handle repeated needle sticks. That usually takes about 100 days."),
              Q("What is the main failure weakness of AV fistulas?", "High primary failure (some never mature)", ["High secondary failure once working", "High infection rate", "High cost"], "Many fistulas never mature enough to be used (primary failure). But once a fistula is working, it tends to keep working for years, so secondary failure is low.")
            ]
          }),
          S(44, "Choosing access: speed", {
            why: "<p>Need it <b>now</b>? A <b>catheter</b> within hours. <b>Tunneled</b>: interventional radiology under ultrasound. <b>Non-tunneled</b>: any clinician who can place a central line.</p>",
            q: [
              Q("A patient needs HD today. Which access can be ready within hours?", "A hemodialysis catheter", ["An AV fistula", "An AV graft", "A PD catheter"], "A hemodialysis catheter can be placed within hours and used immediately, so it's the option when dialysis is needed today. Fistulas and grafts take weeks to months to be usable."),
              Q("Who typically places a tunneled HD catheter?", "Interventional radiology under ultrasound", ["Any nurse at the bedside", "The patient at home", "A dentist"], "Tunneled catheters are placed by interventional radiology using ultrasound guidance to safely enter the vein and tunnel under the skin. Non-tunneled lines can be placed at the bedside.")
            ]
          }),
          S(45, "Planning ahead: protect the arm", {
            html: "<ul><li>If access needs are anticipated . . . then a patient may never have to have a catheter for dialysis.</li><li>Instead, the nephrologist will build up the blood vessels in the arm and will protect the likely extremity in stage IV CKD.</li><li>What does this mean? <b>No blood draws, IVs, PICC lines or blood pressures in that arm; hand-squeeze exercises (stress ball) to build the vessels.</b></li><li>Then, when the patient is approaching the need for HD, a vascular surgeon will obtain an arterial and venous U/S to map the arm and then create the fistula surgically.</li></ul>" + NOTE,
            why: "<p>Plan early so the patient <b>never needs a catheter</b>: in stage 4, <b>protect the arm</b> (no sticks, IVs, PICCs or BP cuffs) and build its veins, then do <b>vein mapping</b> by ultrasound and create the fistula.</p>",
            q: [
              Q("What does protecting the likely access arm in stage 4 CKD mean?", "No blood draws, IVs, PICCs or blood pressures in that arm", ["Wear a sling at all times", "Keep the arm in ice", "Start anticoagulation"], "Needle sticks, IVs, PICC lines and blood pressure cuffs can damage and scar the veins that may later be needed for a fistula. Protecting that arm keeps those veins healthy (standard teaching)."),
              Q("What test does the vascular surgeon order before creating a fistula?", "Arterial and venous ultrasound mapping of the arm", ["CT angiogram of the chest", "Renal biopsy", "Echocardiogram"], "Before creating a fistula, the surgeon maps the arm's arteries and veins with ultrasound to find vessels large enough to make a working access.")
            ]
          }),
          S(46, "Vessel mapping; go distal first", {
            pic: "<ul><li>Arterial and venous network maps of the arm with vessel diameters; photo of an arm marked with vein sizes</li></ul>",
            why: "<p>Place access as <b>far distal</b> as the vessels allow; later accesses can move <b>proximal but not distal</b>, so starting low saves options.</p>",
            q: [
              Q("Why is the first access placed as far distal as possible?", "Future accesses can only move proximal, not distal", ["Distal vessels are larger", "Distal access hurts less", "It lowers the risk of AKI"], "Once a vein segment has been used, future accesses have to be placed further up the arm. Starting as far down (distal) as possible saves the higher sites for later.")
            ]
          })
        ],
        review: [
          Q("A CKD 4 patient will need HD in about 6 months. What is the best plan?", "Vein mapping and an AV fistula now so it can mature", ["Wait and place a catheter when needed", "Place a femoral catheter now", "Nothing until GFR is under 5"], "A fistula needs about 100 days to mature, so with dialysis expected in 6 months, mapping and creating the fistula now gives it time to be ready. Waiting would mean starting with a catheter."),
          Q("An HD patient with a tunneled catheter has fever and rigors during dialysis. What is the likely cause?", "Catheter-related bloodstream infection", ["Vascular steal", "Fistula aneurysm", "Graft thrombosis"], "Fever and rigors during dialysis in a patient with a tunneled catheter suggest bacteria in the catheter are being flushed into the blood. Catheter-related bloodstream infection is the most common serious catheter complication."),
          Q("A patient's hand is cold and painful after a new AV graft. What is it?", "Vascular steal", ["Infection", "Thrombosis", "Normal maturation"], "A cold, painful hand after a new graft means the graft is diverting so much arterial blood that the hand isn't getting enough. That's vascular steal."),
          Q("Rank HD access from lowest to highest infection risk.", "Fistula, graft, catheter", ["Catheter, graft, fistula", "Graft, fistula, catheter", "All equal"], "A fistula uses the patient's own vein and has the lowest infection risk, a graft is synthetic and higher, and a catheter, which goes directly through the skin into a vein, is the highest."),
          Q("A new HD patient's fistula still has no thrill after 4 months. What does this represent?", "Primary failure of the fistula", ["Secondary failure", "Steal syndrome", "Normal"], "A fistula should mature into a large vein with a thrill within a few months. No thrill after 4 months means it never matured, which is primary failure.")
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
              Q("Why doesn't albumin pass into the dialysate?", "The filter pores are smaller than an albumin molecule", ["Albumin is bound to red cells", "Albumin is broken down first", "The dialysate pushes it back"], "The dialyzer's pores are smaller than an albumin molecule, so small wastes and electrolytes pass into the dialysate while albumin stays in the blood. That prevents protein loss."),
              Q("What is the fluid that washes the outside of the dialysis tubes called?", "Dialysate", ["Plasma", "Ultrafiltrate", "Effluent blood"], "Dialysate is the cleansing fluid that flows around the outside of the dialyzer tubes. Wastes move from the blood into it, and it's then discarded.")
            ]
          }),
          S(48, "Blood flow during dialysis", {
            pic: "<ul><li>Diagram of an arm graft: arterial cannula takes blood to the dialysis machine, venous cannula returns blood from the machine; graft-artery anastomosis, radial artery, graft, graft-vein anastomosis</li></ul>",
            why: "<p>Out through the <b>arterial cannula</b>, back through the <b>venous cannula</b> (downstream).</p>",
            q: [
              Q("Through which cannula is cleaned blood returned during HD?", "Venous cannula", ["Arterial cannula", "PD catheter", "Foley catheter"], "Blood is drawn out through the arterial cannula and, after being cleaned in the dialyzer, is returned through the venous cannula.")
            ]
          }),
          S(49, "The dialyzer", {
            pic: "<ul><li>\"The Basic Filter\": blood in at the top, hollow fibers, dialysate in at the bottom and out at the top, blood out at the bottom; cross section of many fibers</li></ul>",
            why: "<p>A <b>new filter every session</b>. Blood inside the tubes, dialysate outside; red cells pass in single file.</p>",
            q: [
              Q("How often is a new dialysis filter used?", "Every session", ["Once a month", "Once a year", "Never, it is cleaned and reused forever"], "A new dialysis filter is used each session, which reduces infection risk and ensures the filter works efficiently.")
            ]
          }),
          S(50, "Countercurrent flow", {
            why: "<p>Dialysate is adjustable (more or less <b>potassium and bicarbonate</b>). Blood and dialysate flow in <b>opposite directions</b> (countercurrent), so the cleanest blood meets the cleanest dialysate and toxins diffuse the <b>whole length</b> of the filter.</p>",
            q: [
              Q("Why do blood and dialysate flow in opposite directions?", "To keep a concentration gradient along the whole filter", ["To slow the blood down", "To warm the blood", "To keep albumin in"], "In countercurrent flow, the cleanest dialysate always meets the cleanest blood, so there's a concentration difference along the entire filter. That keeps wastes diffusing out the whole time."),
              Q("Which dialysate components can be adjusted on the slide?", "Potassium and bicarbonate", ["Albumin and globulin", "Red cells and platelets", "Glucose and insulin"], "The dialysate bath can be adjusted to contain more or less potassium and bicarbonate, letting the team remove more potassium or correct acidosis as needed.")
            ]
          }),
          S(51, "Inside the filter", {
            pic: "<ul><li>Dialyzer cutaway: blood inlet, header, tube sheet, fibers, jacket, dialysate inlet and outlet, blood outlet. Panel: blood enters the dialyzer; dialysate is a special fluid that takes waste from the blood; a membrane keeps blood and dialysate from mixing but lets waste pass through; waste moves through the membrane from blood into dialysate; cleansed blood returns; fresh dialysate enters, used dialysate leaves</li></ul>",
            why: "<p>The membrane keeps blood and dialysate apart but lets <b>waste</b> cross from blood into dialysate.</p>",
            q: [
              Q("What does the dialyzer membrane do?", "Keeps blood and dialysate apart while letting waste pass", ["Mixes blood and dialysate", "Adds red cells", "Removes albumin"], "The dialyzer membrane keeps blood and dialysate separate while letting wastes and small molecules pass through its pores into the dialysate.")
            ]
          }),
          S(52, "Pressure in the filter", {
            why: "<p>Pressure is <b>highest on the arterial end</b>, lower on the venous end, and <b>negative on the dialysate side</b>. This <b>transmembrane pressure</b> drives <b>convection</b>, a second way to remove solutes besides diffusion.</p>",
            q: [
              Q("Where is hydrostatic pressure negative in the dialysis filter?", "On the dialysate side", ["On the arterial end", "On the venous end", "In the patient's fistula"], "The dialysate side of the filter has negative pressure, while the blood side has positive pressure. That pressure difference pulls water from the blood into the dialysate."),
              Q("What does the transmembrane pressure set up?", "Convection", ["Hemolysis", "Clotting", "Osmosis of protein"], "The pressure difference across the membrane (transmembrane pressure) pushes water from the blood into the dialysate, and solutes are dragged along with it. That's convection.")
            ]
          }),
          S(53, "Convection plus diffusion", {
            why: "<p><b>Convection</b>: water rushes from high-pressure blood into negative-pressure dialysate and <b>drags solutes</b> with it. So HD removes waste by <b>diffusion and convection</b>.</p>",
            q: [
              Q("By which two processes do wastes leave the blood during HD?", "Diffusion and convection", ["Filtration and secretion", "Active transport and endocytosis", "Osmosis and phagocytosis"], "Wastes leave the blood by diffusion, moving from high concentration in the blood to low concentration in the dialysate, and by convection, being carried along by water flow."),
              Q("In convection, how do solutes cross the membrane?", "They are dragged along by flowing water", ["They are pumped by ATP", "They are eaten by white cells", "They bind albumin"], "In convection, water flowing across the membrane drags dissolved solutes along with it, like a current carrying debris. No ATP or cells are involved.")
            ]
          })
        ],
        review: [
          Q("Why does HD remove potassium but not albumin?", "Potassium is small enough to pass the pores while albumin is too large", ["Albumin is removed in the urine", "Potassium binds the filter", "Albumin is negatively charged"], "Potassium is a small ion that fits through the dialyzer pores, while albumin is too large. So potassium moves into the dialysate and albumin stays in the blood."),
          Q("A patient's dialysate is set with a low potassium bath. Why?", "To pull more potassium out of the blood by diffusion", ["To raise blood potassium", "To prevent clotting", "To add bicarbonate"], "Diffusion moves potassium from high to low concentration. A low-potassium bath creates a larger gradient, pulling more potassium out of the blood."),
          Q("Which arrangement maximizes diffusion in the dialyzer?", "Blood and dialysate flowing in opposite directions", ["Both flowing the same way", "Dialysate standing still", "Blood flowing in both directions"], "When blood and dialysate flow in opposite directions, fresh dialysate always meets blood that still has wastes, keeping a concentration gradient along the entire filter and maximizing diffusion.")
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
              Q("An HD patient weighs 3 kg more than at the end of the last session. How much fluid must be removed?", "About 3 liters", ["About 300 mL", "About 30 liters", "None"], "Between sessions, weight gain is almost entirely retained water, and 1 kg equals about 1 liter. A 3 kg gain means about 3 liters must be removed to return to dry weight."),
              Q("What daily fluid limit are HD patients on?", "1200 mL/day", ["500 mL/day", "3000 mL/day", "No limit"], "Hemodialysis patients make little urine, so any fluid they drink stays in the body until the next session. They're restricted to about 1200 mL a day to avoid overload."),
              Q("How much weight should an HD patient gain between treatments?", "About 2-3 kg", ["About 10 kg", "None at all", "About 0.1 kg"], "With a fluid restriction, patients usually gain about 2-3 kg of water between sessions. Gains much larger than that are harder to remove safely and suggest poor adherence.")
            ]
          }),
          S(55, "In-center HD: the session", {
            why: "<p>A nurse cannulates the graft or fistula with <b>two 16G needles</b> (or accesses the catheter). <b>3 times a week</b> (MWF or TTS), <b>4-5 hours</b> each.</p>",
            q: [
              Q("How often do in-center HD patients come for treatment?", "3 times a week", ["Once a week", "Every day", "Once a month"], "In-center hemodialysis is usually done three times a week (Monday-Wednesday-Friday or Tuesday-Thursday-Saturday), because each session removes about 2-3 days of wastes and fluid."),
              Q("What size needles are used to cannulate a fistula or graft?", "16 gauge", ["25 gauge", "30 gauge", "8 gauge"], "Dialysis needs high blood flow, so large 16 gauge needles are used to cannulate the fistula or graft. Smaller needles couldn't carry enough blood.")
            ]
          }),
          S(56, "In-center HD unit", {
            pic: "<ul><li>Photo of an in-center dialysis unit with patients in chairs next to dialysis machines</li></ul>",
            why: "<p>Rows of chairs and machines; each patient has a usual chair and time slot.</p>"
          }),
          S(57, "In-center HD: pros and cons", {
            why: "<p><b>Pros</b>: nurses do everything; no home equipment; quick emergency help. <b>Cons</b>: fixed schedule 3×/week (<b>transportation</b>), <b>two needle sticks</b> each time, <b>strict diet and fluid</b> limits.</p>",
            q: [
              Q("Which is an advantage of in-center HD?", "Medical help is available quickly in an emergency", ["It can be done on the patient's own schedule", "No needle sticks", "Few diet restrictions"], "At the center, nurses do the treatment and medical help is available immediately if something goes wrong, like hypotension or a reaction."),
              Q("Which is a disadvantage of in-center HD?", "The patient must travel to the center 3 times a week at a set time", ["The patient must store supplies at home", "A trained partner is required", "It requires 4-6 weeks of training"], "In-center hemodialysis requires traveling to the center three times a week at a fixed time, which limits work and life flexibility. Home supplies and partner training are home HD issues.")
            ]
          }),
          S(58, "Home HD: who qualifies", {
            why: "<p>Home HD needs a <b>trained person present for the whole treatment</b>, a patient able to manage it, and <b>several weeks of training</b>.</p>",
            q: [
              Q("What must a home HD patient have during every treatment?", "A trained person with them", ["A nurse visiting", "A physician on site", "Nobody"], "Problems like hypotension or bleeding can happen suddenly during HD, so a trained person must be present at home for every treatment to help in an emergency.")
            ]
          }),
          S(59, "Home HD: schedule", {
            pic: "<ul><li>Photo of a woman doing hemodialysis at home in a chair next to a home machine</li></ul>",
            why: "<p>Home HD is usually <b>1-2 hours, 5-7 days a week</b>, on the patient's schedule. Because it is more frequent: <b>fewer diet limits</b> and <b>fewer BP and phosphorus meds</b>.</p>",
            q: [
              Q("How is home HD usually scheduled?", "1-2 hours, 5-7 days a week", ["4-5 hours, 3 days a week", "Once a week overnight", "24 hours a day"], "Home HD is usually done in short sessions of 1-2 hours, 5-7 days a week. More frequent dialysis is gentler and controls fluid and wastes better."),
              Q("Why do home HD patients have fewer dietary restrictions?", "Dialysis is done more frequently", ["They make more urine", "They take more binders", "Their kidneys recover"], "When dialysis is done almost daily, wastes, potassium and fluid don't build up as much between sessions, so patients can have looser diet and fluid limits.")
            ]
          }),
          S(60, "Home HD: pros and cons", {
            why: "<p><b>Pros</b>: no travel, more control, looser diet and fluid, <b>better BP and secondary hyperparathyroidism control</b>. <b>Cons</b>: <b>4-6 weeks</b> of training, a <b>trained partner</b>, storage space, still <b>two needle sticks</b>.</p>",
            q: [
              Q("How long can home HD training take?", "Up to 4-6 weeks", ["4-5 days", "1 hour", "1 year"], "Home HD requires the patient and caregiver to learn how to run the machine, cannulate and handle emergencies, so training can take up to 4-6 weeks."),
              Q("Which is a disadvantage of home HD?", "It needs a trained partner and storage space", ["Travel 3 times a week", "No control over schedule", "Worse BP control"], "Home HD needs a trained partner present for every treatment and space to store the machine and supplies, which not every household can provide.")
            ]
          }),
          S(61, "HD adverse effects", {
            why: "<p>Big fluid and electrolyte shifts cause <b>muscle cramps</b> (usually lower legs) and <b>hypotension</b> (dizziness, nausea, sometimes chest pain). Patients are often <b>wiped out</b> afterward.</p>",
            q: [
              Q("Which adverse effects are common during HD?", "Muscle cramps and hypotension", ["Hypertension and fever", "Rash and itching", "Polyuria and thirst"], "During HD, large amounts of fluid and electrolytes are removed quickly. That can drop blood pressure and cause muscle cramps, especially in the legs."),
              Q("Why do HD patients often nap after a session?", "Massive fluid and electrolyte shifts leave them wiped out", ["The machine sedates them", "They are given opioids", "They lose albumin"], "Removing several liters of fluid and shifting electrolytes over about 4 hours is physically draining, so patients often feel wiped out and need to rest afterward.")
            ]
          })
        ],
        review: [
          Q("A patient who works full time and lives alone with no helper wants home HD. What is the barrier?", "Home HD requires a trained partner for every treatment", ["Home HD requires 3 trips a week", "Home HD uses no needles", "Home HD cannot be done by working patients"], "Home HD requires a trained person present during every treatment in case of emergency. Living alone with no helper makes home HD not possible for this patient."),
          Q("An HD patient arrives 5 kg over dry weight. What does that suggest?", "Poor adherence to the fluid restriction", ["Normal weight gain", "Muscle gain", "Good dialysis"], "Expected weight gain between sessions is about 2-3 kg. A 5 kg gain means the patient drank more than the fluid restriction allows, which makes dialysis harder and riskier."),
          Q("Midway through HD, a patient gets leg cramps and dizziness with BP 82/50. What is happening?", "Dialysis-related hypotension from fluid removal", ["Hyperkalemia", "Graft infection", "AKI"], "Removing fluid quickly during HD can lower blood volume faster than the body can refill it, dropping blood pressure and causing cramps and dizziness. That's dialysis-related hypotension.")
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
              Q("Which type of PD uses a machine to cycle fluid overnight?", "Continuous cyclic peritoneal dialysis (CCPD)", ["Continuous ambulatory peritoneal dialysis (CAPD)", "In-center hemodialysis", "Home hemodialysis"], "Continuous cyclic peritoneal dialysis uses a machine (cycler) to fill and drain the abdomen several times overnight while the patient sleeps."),
              Q("How many exchanges a day does CAPD use?", "4-6", ["1", "12-15", "None"], "In CAPD, the patient manually drains and refills the abdomen 4-6 times during the day, with dialysate dwelling in between.")
            ]
          }),
          S(63, "PD pictures", {
            pic: "<ul><li>Diagram of a PD catheter: exit site, dialysis catheter, catheter inside the peritoneum; photo of a PD catheter exiting the abdomen; patient asleep connected to a cycler; cycler diagram (solution supply, heater bag, pump, fluid meter, drain line)</li></ul>",
            why: "<p>The catheter tunnels through the abdominal wall into the <b>peritoneal cavity</b>; at night a <b>cycler</b> warms, pumps and drains the fluid.</p>",
            q: [
              Q("Where does the tip of a PD catheter sit?", "In the peritoneal cavity", ["In a large vein", "In the bladder", "In the pleural space"], "The PD catheter tip sits in the peritoneal cavity, where the dialysate is placed. The peritoneal membrane acts as the filter.")
            ]
          }),
          S(64, "PD: dwell and exchange", {
            why: "<p>About <b>2 quarts (10-40 mL/kg)</b> of dialysate is put in, left for the <b>dwell time</b>, then drained and replaced; the number of exchanges is prescribed. Waste diffuses from <b>peritoneal capillaries</b> into the fluid.</p>",
            q: [
              Q("What is the dwell time in PD?", "How long the dialysate stays in the abdomen before draining", ["How long the catheter lasts", "How long training takes", "How long the patient sleeps"], "The dwell time is how long the dialysate stays in the abdomen before it's drained. During that time, wastes and water move from the blood into the dialysate."),
              Q("About how much dialysate is instilled to start PD?", "About 2 quarts (10-40 mL/kg)", ["About 50 mL", "About 10 liters", "About 5 mL/kg"], "About 2 quarts (10-40 mL/kg) of dialysate fills the peritoneal cavity to start an exchange, enough to bathe the peritoneal membrane.")
            ]
          }),
          S(65, "PD fluid and glucose", {
            why: "<p>PD fluid has physiologic Na, Cl, Mg, Ca and bicarbonate, plus <b>glucose 1.5-4.25%</b>: <b>higher glucose pulls off more water</b> (higher osmolality). Some glucose is absorbed.</p>",
            q: [
              Q("Why use a 4.25% glucose PD solution instead of 1.5%?", "Higher glucose removes more water", ["It removes more potassium", "It prevents peritonitis", "It lowers blood sugar"], "Glucose in the dialysate pulls water from the blood by osmosis. A 4.25% solution has more glucose, so it draws out more water."),
              Q("What side effect follows from PD glucose?", "Some systemic glucose absorption", ["Hypoglycemia", "Hyperkalemia", "Bleeding"], "Some glucose from the dialysate is absorbed through the peritoneum into the blood, which can raise blood sugar and cause weight gain.")
            ]
          }),
          S(66, "PD advantages, part 1", {
            why: "<p>Well tolerated and easy after <b>4-5 days of training</b>; patients stay <b>independent</b> and can <b>work full time</b> with night dialysis; <b>looser diet and fluid</b> because dialysis is daily.</p>",
            q: [
              Q("How long is PD training?", "4-5 days", ["4-6 weeks", "1 year", "No training"], "PD is simpler than home hemodialysis and uses no needles, so patients can usually learn it in about 4-5 days of training."),
              Q("Why do PD patients have looser diet and fluid limits than HD patients?", "Dialysis is done every day", ["PD removes more potassium per hour", "PD patients are younger", "PD restores kidney function"], "PD is done every day, so wastes, potassium and fluid are removed continuously and don't build up. That allows looser diet and fluid limits.")
            ]
          }),
          S(67, "PD advantages, part 2", {
            why: "<p>PD <b>preserves residual renal function</b> (urine output) longer, which <b>improves morbidity and mortality</b>; <b>no needles</b>; <b>very gentle</b>, so best for those who need little dialysis or are <b>too frail for HD</b>.</p>",
            q: [
              Q("What advantage of PD improves morbidity and mortality?", "Residual renal function is preserved longer", ["It removes more albumin", "It uses needles", "It requires a center visit"], "PD is gentle and avoids rapid blood pressure drops, so patients keep their remaining kidney function (ability to make urine) longer, which is linked to better survival."),
              Q("Which patient is best suited to PD?", "A frail patient who cannot tolerate the stress of HD", ["A patient with severe obesity and abdominal adhesions", "A patient with no home", "A patient who refuses to touch medical equipment"], "PD removes fluid slowly and gently without large shifts, so it suits frail patients who can't tolerate the stress of hemodialysis. Severe obesity, adhesions or an unclean home make PD hard.")
            ]
          }),
          S(68, "PD disadvantages, part 1", {
            why: "<p>Years of <b>hypertonic glucose</b> can wear down the peritoneum's ability to dialyze. With falling residual function or diet indiscretion, <b>volume overload</b> becomes a problem. PD <b>removes a lot of albumin</b>, so watch nutrition.</p>",
            q: [
              Q("Why must PD patients' nutrition be closely monitored?", "PD removes a large amount of albumin", ["PD adds too much protein", "PD causes diarrhea", "PD blocks vitamin absorption"], "Albumin passes into the dialysate in PD, so patients lose a lot of protein each day. Their nutrition must be monitored to prevent malnutrition."),
              Q("What can long-term exposure to hypertonic glucose do in PD?", "Progressively reduce the peritoneum's ability to dialyze", ["Improve dialysis over time", "Cure diabetes", "Restore kidney function"], "Years of exposure to high-glucose solutions damages the peritoneal membrane, so it gradually loses its ability to remove water and wastes.")
            ]
          }),
          S(69, "PD disadvantages, part 2", {
            why: "<p>Needs training, <b>supply storage</b>, a <b>clean home</b> and good technique. The <b>most common infection is peritonitis</b>. Doing it daily can be cumbersome.</p>",
            q: [
              Q("What is the most common type of infection in PD?", "Peritonitis", ["Bacteremia from needles", "Pneumonia", "Urinary tract infection"], "Bacteria from the skin or a break in sterile technique can enter through the catheter into the peritoneal cavity, causing peritonitis, the most common PD infection.")
            ]
          }),
          S(70, "PD adverse events", {
            why: "<p>Top two: <b>peritonitis</b> and <b>hernia</b>. Peritonitis is a direct or major cause of death in <b>&gt; 15%</b> of PD patients, and severe or repeated episodes are the <b>most common reason for switching to HD</b>.</p>",
            q: [
              Q("What are the two most common adverse events of PD?", "Peritonitis and hernia", ["Steal and aneurysm", "Hypotension and cramps", "Hyperkalemia and seizures"], "Peritonitis comes from bacteria entering through the catheter, and the fluid in the abdomen raises abdominal pressure, which can cause hernias."),
              Q("What is the most common cause of conversion from PD to long-term HD?", "Peritonitis that damages ultrafiltration capacity", ["Hernia", "Patient preference for needles", "Weight gain"], "Severe or repeated peritonitis damages the peritoneal membrane so it can no longer remove enough fluid (ultrafiltration). When that happens, the patient must switch to hemodialysis.")
            ]
          }),
          S(71, "PD peritonitis: diagnosis", {
            why: "<p>Suspect it with infectious symptoms, especially <b>abdominal pain</b>. A dialysis nurse sends PD fluid for <b>cell count, differential, Gram stain and culture</b>. Start <b>broad IV antibiotics</b> covering gram-positives and gram-negatives including <b>Pseudomonas</b>. Diagnosis: effluent <b>WBC &gt; 100/µL with &gt; 50% neutrophils</b>, or a positive culture.</p>",
            q: [
              Q("Which PD effluent result diagnoses peritonitis?", "WBC over 100/µL with over 50% neutrophils", ["WBC over 10/µL with lymphocytes", "Any red cells", "Glucose over 100"], "Peritonitis inflames the peritoneum, so white cells, mostly neutrophils, pour into the dialysate. A count over 100 with over 50% neutrophils confirms it."),
              Q("Initial IV antibiotics for PD peritonitis must cover which organism?", "Pseudomonas", ["Plasmodium", "Candida only", "Mycobacterium tuberculosis"], "PD peritonitis can be caused by skin gram-positives or gram-negative bacteria, including Pseudomonas. Initial antibiotics must cover both until cultures return."),
              Q("A PD patient has fever and abdominal pain. What is the first diagnostic step?", "Send PD fluid for cell count, differential, Gram stain and culture", ["CT with contrast", "Blood glucose only", "Remove the catheter right away"], "Fever and abdominal pain in a PD patient suggest peritonitis. Sending the PD fluid for cell count, Gram stain and culture confirms it and identifies the organism.")
            ]
          }),
          S(72, "PD peritonitis: treatment", {
            why: "<p>Once confirmed, <b>intraperitoneal antibiotics</b> are preferred for <b>2-3 weeks</b>. Add <b>fluconazole or nystatin</b> to prevent secondary <b>fungal</b> peritonitis. Repeated episodes may need <b>catheter removal</b>; do a root cause analysis.</p>",
            q: [
              Q("What route of antibiotics is preferred once PD peritonitis is confirmed?", "Intraperitoneal", ["Oral only", "Topical", "Inhaled"], "Putting antibiotics directly into the dialysate delivers high drug levels right where the infection is, in the peritoneal cavity. Oral therapy does not reach the peritoneum as reliably, so the intraperitoneal route is preferred and continued for about 2-3 weeks depending on the organism."),
              Q("Why add fluconazole or nystatin during PD peritonitis treatment?", "To prevent a secondary fungal peritonitis", ["To treat the bacteria", "To lower glucose", "To prevent hernia"], "Weeks of antibiotics wipe out normal bacterial flora and let Candida overgrow. A fungal peritonitis is much harder to treat and often costs the PD catheter, so fluconazole or nystatin is given to prevent it, not to treat the bacteria.")
            ]
          }),
          S(73, "Preventing PD peritonitis", {
            why: "<p>Train careful handling to avoid <b>touch contamination</b>; <b>home visits</b> for cleanliness; <b>daily mupirocin (Bactroban)</b> on the skin around the exit site (not on the catheter); <b>prophylactic antibiotics</b> before colonoscopy or endoscopic GYN procedures.</p>",
            q: [
              Q("Which cream is applied daily around the PD exit site?", "Mupirocin (Bactroban)", ["Hydrocortisone", "Silver sulfadiazine (Silvadene)", "Clotrimazole (Lotrimin)"], "Most PD peritonitis starts as bacteria (often Staphylococcus aureus) tracking from the skin along the catheter tunnel. Daily mupirocin at the exit site lowers that skin colonization and so prevents exit-site and tunnel infections that seed the peritoneum."),
              Q("Before which procedures do PD patients get prophylactic antibiotics?", "Colonoscopy or endoscopic GYN procedures", ["Dental cleaning only", "Eye exams", "Blood draws"], "Colonoscopy and endoscopic gynecologic procedures can let gut or genital bacteria cross into the peritoneal cavity, which is full of glucose-rich fluid that bacteria love. Prophylactic antibiotics cover that window; routine blood draws or eye exams carry no such risk.")
            ]
          }),
          S(74, "PD hernia", {
            why: "<p>Fluid raises intra-abdominal pressure, so hernias appear at the <b>umbilicus, inguinal canal and catheter site</b>; watch for <b>incarceration</b>. A <b>diaphragm defect</b> can let PD fluid make a <b>pleural effusion</b>.</p>",
            q: [
              Q("Why do PD patients develop hernias?", "Dialysis fluid raises intra-abdominal pressure", ["The catheter cuts the muscle", "Glucose weakens collagen", "They lift heavy bags"], "A full abdomen of dialysate pushes outward on the abdominal wall all day. That constant pressure forces tissue through weak points like the umbilicus, the inguinal canal and the catheter site, so hernias are common and must be watched for incarceration."),
              Q("A PD patient develops a right pleural effusion that matches the dialysate. Why?", "A diaphragmatic defect lets PD fluid cross into the chest", ["Heart failure from PD", "Pneumonia", "Pulmonary embolism"], "The pleural fluid matches the dialysate because it IS dialysate. Raised abdominal pressure pushes PD fluid through a small diaphragmatic defect, usually on the right, into the chest, which is why heart failure or pneumonia would not give fluid with that composition.")
            ]
          })
        ],
        review: [
          Q("A PD patient has cloudy effluent and abdominal pain; effluent WBC is 600 with 80% neutrophils. What is the treatment?", "Intraperitoneal antibiotics plus antifungal prophylaxis", ["Switch to HD immediately", "Oral antibiotics for 3 days only", "Observation"], "Cloudy effluent, abdominal pain and an effluent WBC over 100 with mostly neutrophils confirm PD peritonitis. It is treated with intraperitoneal antibiotics for weeks plus fluconazole or nystatin to prevent fungal superinfection; switching to HD is not needed unless it fails to clear."),
          Q("A teacher wants to keep working full time and do dialysis at night at home. Which option fits?", "CCPD (cycler peritoneal dialysis)", ["In-center HD", "Femoral catheter HD", "CAPD at work every 4 hours"], "CCPD uses a cycler that runs exchanges automatically while the patient sleeps, leaving the day free. In-center HD would take her out of work three days a week, and CAPD would mean manual exchanges during the workday."),
          Q("Which dialysis option preserves residual kidney function best?", "Peritoneal dialysis", ["In-center HD", "Home HD", "None differ"], "PD removes fluid gently and continuously, without the big swings in blood pressure and volume that HD causes. Those swings injure the remaining nephrons, so PD keeps residual urine output and kidney function longer."),
          Q("A PD patient has low albumin and is losing weight. Which PD feature explains it?", "PD removes a large amount of albumin", ["PD causes vomiting", "PD blocks appetite hormones", "PD raises metabolism"], "The peritoneal membrane is leaky enough to let protein, including albumin, cross into the dialysate. That steady protein loss, plus the glucose load that blunts appetite, leads to low albumin and weight loss in PD patients.")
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
              Q("If Armando chooses home HD, who would most likely need to be his trained partner?", "His wife, since a trained person must be present for every treatment", ["His daughter who lives 2 hours away", "No one", "A visiting nurse once a week"], "Home HD runs blood outside the body through needles, so a trained partner must be present for every treatment to handle alarms, bleeding or low blood pressure. His wife lives with him and can be there each session, while a daughter 2 hours away or a weekly nurse cannot (standard teaching)."),
              Q("Which tool best checks that Armando, with limited health literacy, understands his options?", "Teach-back with a professional interpreter if needed", ["A long written handout", "Asking his daughter to explain it later", "A yes-or-no question"], "Teach-back asks the patient to explain the plan in his own words, which shows what he actually understood rather than what he nods at. With limited health literacy and possible language barriers, a professional interpreter keeps the information accurate, unlike relying on a family member (standard teaching).")
            ]
          }),
          S(76, "Case: Dana", {
            why: "<p>Dana, stage 4 CKD, wants her <b>wife</b> included; staff wrongly called her wife a friend, so use the <b>right terms</b> and include her wife as her partner and decision support. Dana works <b>from home</b>; her wife works full time. <b>PD (CCPD at night)</b> fits: no trained partner required, works around her job. Home HD would need her wife present for every session (standard teaching).</p>",
            q: [
              Q("Dana works from home and her wife teaches full time. Which option fits best?", "Peritoneal dialysis, such as a night cycler", ["Home HD during school hours", "In-center HD at midday", "A femoral catheter"], "PD can be done at home by the patient alone, and a night cycler runs while she sleeps, so it fits her work-from-home job. Home HD would need her wife present for each treatment, which clashes with a full-time teaching schedule (standard teaching)."),
              Q("Staff previously called Dana's wife her friend. What is the right approach now?", "Use the correct term, wife, and include her as Dana wishes", ["Keep calling her a friend", "Exclude the wife from the visit", "Ask Dana to bring a different person"], "Calling her wife a friend erased their relationship and erodes trust. Using the correct term and including her wife as Dana wishes respects Dana's choices and keeps her engaged in a long-term care decision (standard teaching).")
            ]
          })
        ],
        review: [
          Q("Which social factor most affects in-center HD for a rural patient without a car?", "Transportation 3 times a week", ["Supply storage at home", "Needing a trained partner", "4-6 weeks of training"], "In-center HD requires getting to the unit three times a week, every week, for years. For a rural patient without a car, transportation is the main barrier; partners, storage and training belong to home therapies (standard teaching)."),
          Q("A patient lives alone with no helper and has a small apartment. Which modality is the hardest fit?", "Home hemodialysis", ["In-center HD", "PD with a cycler", "Transplant evaluation"], "Home HD needs a trained partner at every session plus room to store machines and supplies. Living alone in a small apartment fails both requirements, while in-center HD and a PD cycler do not need a partner.")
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
              Q("At what GFR should a patient be referred for transplant evaluation?", "Under 30 mL/min", ["Under 60 mL/min", "Under 10 mL/min", "Only after starting dialysis"], "Transplant evaluation takes months of testing, donor work-up and education. Referring at a GFR under 30 gives time to finish all of that, ideally so the patient can get a transplant before ever needing dialysis."),
              Q("When can a patient begin accruing wait time on the deceased donor list?", "GFR under 20 or on dialysis", ["GFR under 60", "GFR under 45", "Only after 5 years of dialysis"], "Wait time on the deceased donor list can only start accruing once GFR falls under 20 or dialysis begins. Referral earlier (GFR under 30) lets the work-up be done so the patient is ready to list the moment they qualify.")
            ]
          }),
          S(78, "Transplant numbers and disparities", {
            why: "<p>2025: <b>27,573</b> kidney transplants, <b>76% deceased donor</b>. <b>90-100,000</b> on the list. Median wait about <b>49 months (just over 4 years)</b>; <b>Black patients wait longer (about 5 years)</b>, a significant disparity.</p>",
            q: [
              Q("What is the median wait for a kidney transplant in adults?", "About 4 years", ["About 1 month", "About 1 year", "About 10 years"], "Far more people need kidneys than there are donor organs, with about 90,000-100,000 on the list. That gap makes the median adult wait about 49 months, roughly 4 years, which is why early referral and living donors matter."),
              Q("Which group waits longer for a kidney transplant?", "Black patients, about 5 years", ["White patients", "Children", "No differences exist"], "Black patients wait about 5 years, longer than average, which the slide calls a significant disparity. Contributing reasons include later referral, fewer living donors and, historically, race-based GFR equations that delayed eligibility.")
            ]
          }),
          S(79, "Transplant outcomes", {
            why: "<p>Transplant is <b>by far the best RRT</b>: <b>3% mortality at 5 years</b>. Kidneys last <b>5-20 years</b>, then the patient returns to dialysis.</p>",
            q: [
              Q("What is the 5-year mortality after kidney transplant on the slide?", "3%", ["35%", "65%", "20-25%"], "Transplant has a 5-year mortality of about 3%, far lower than dialysis, which is why it is the best form of renal replacement therapy. A restored kidney clears toxins continuously and avoids the cardiovascular strain of dialysis."),
              Q("How long does a transplanted kidney usually last?", "5-20 years", ["For life always", "1-2 years", "50 years"], "A transplanted kidney is slowly damaged by chronic rejection, drug toxicity and recurrent disease. Most grafts last about 5-20 years depending on how well the patient takes immunosuppressants, after which dialysis or another transplant is needed.")
            ]
          }),
          S(80, "Transplant: contraindications and risks", {
            why: "<p>Contraindications: <b>active infection, active malignancy, chronic illness with short life expectancy, active substance abuse</b>. Anti-rejection drugs (<b>cyclosporine, CellCept/mycophenolate</b>) are essential; immunosuppression raises <b>cancer risk</b>.</p>",
            q: [
              Q("Which is a contraindication to kidney transplant?", "Active malignancy", ["Age over 65 alone", "Diabetes", "Being on dialysis"], "Lifelong immunosuppression after transplant would let an active cancer grow and spread unchecked. That is why active malignancy, active infection, short life expectancy and active substance use are contraindications, while older age, diabetes or dialysis alone are not."),
              Q("Why do transplant recipients have a higher cancer risk?", "They are immunosuppressed", ["The donor kidney carries cancer", "Dialysis causes cancer", "Transplant raises estrogen"], "Anti-rejection drugs blunt the immune surveillance that normally finds and kills early cancer cells and virus-infected cells. With that surveillance turned down, transplant recipients get more cancers, especially skin cancers and lymphomas."),
              Q("What is the generic name of CellCept?", "Mycophenolate mofetil", ["Cyclosporine", "Tacrolimus", "Azathioprine"], "CellCept is the brand name for mycophenolate mofetil, an antiproliferative that blocks lymphocyte division to prevent rejection. Cyclosporine and tacrolimus are calcineurin inhibitors, a different class.")
            ]
          }),
          S(81, "Where the kidney goes", {
            pic: "<ul><li>Diagram: diseased native kidneys left in place, transplanted kidney in the lower pelvis attached to the iliac artery and vein, transplanted ureter to the bladder</li></ul>",
            why: "<p>The new kidney goes in the <b>lower pelvis</b> (iliac fossa), which makes <b>biopsy easy</b>; native kidneys usually stay.</p>",
            q: [
              Q("Where is a transplanted kidney placed?", "The lower pelvis", ["In the native kidney's spot", "In the chest", "Under the liver"], "The new kidney goes in the lower pelvis (iliac fossa), hooked to the iliac vessels and bladder, and the native kidneys are usually left in place. That shallow spot is easy to reach for biopsy when rejection is suspected.")
            ]
          }),
          S(82, "Transplant: pros and cons", {
            why: "<p><b>Pros</b>: closest to a real kidney, no dialysis once it works, more energy. <b>Cons</b>: pre-screening, stress of waiting, major surgery risks, <b>anti-rejection drugs with significant side effects</b>.</p>",
            q: [
              Q("Which is a disadvantage of kidney transplant?", "Lifelong anti-rejection medications with side effects", ["Dialysis three times a week", "Daily PD exchanges", "Shorter survival than HD"], "A transplanted kidney is foreign tissue, so the immune system will attack it unless it is suppressed for as long as the graft works. Those lifelong drugs bring infections, cancer risk and other side effects; dialysis schedules and shorter survival are drawbacks of dialysis, not transplant.")
            ]
          })
        ],
        review: [
          Q("A 52-year-old with CKD 4 and eGFR 26 asks about transplant. What should you do?", "Refer for transplant evaluation now", ["Wait until dialysis starts", "Tell her she is too old", "Wait until eGFR is under 10"], "An eGFR of 26 is below the referral cutoff of 30, so she should be referred now. The work-up takes months, and starting early may let her get a transplant before needing dialysis; age 52 is no barrier."),
          Q("A transplant recipient on immunosuppression should be counseled about which long-term risk?", "Higher risk of malignancy", ["Higher risk of kidney stones only", "Hyperthyroidism", "Loss of taste"], "Anti-rejection drugs blunt the immune surveillance that normally clears early cancer cells and cancer-causing viruses. That makes malignancy, especially skin cancer and lymphoma, a key long-term risk to counsel about."),
          Q("Which barrier to transplant is a documented disparity on the slides?", "Longer wait times for Black patients", ["Shorter wait for uninsured patients", "No wait for anyone over 65", "Faster transplant in rural areas"], "The slides show Black patients wait about 5 years versus about 4 years overall, which they call a significant disparity. Later referral, fewer living donors and older race-based GFR equations all contributed.")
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
              Q("Which program covers most ESRD patients regardless of age?", "Medicare", ["Medicaid only", "Private insurance only", "No program"], "Since 1972, US law lets people with kidney failure qualify for Medicare at any age. That is why ESRD is the one condition that brings most younger adults onto Medicare."),
              Q("What share of covered dialysis or transplant costs does Medicare pay?", "80%", ["20%", "50%", "100%"], "Medicare covers 80% of approved dialysis or transplant costs, leaving 20% to the patient. Supplemental coverage such as Medigap, Medicaid or employer insurance usually pays that remaining share.")
            ]
          }),
          S(84, "What it costs", {
            why: "<p>Medicare spent <b>$57.1 billion</b> on ESRD (2024). <b>HD about $90,000 a year</b> (most expensive). <b>Transplant $32,000</b> once plus <b>$25,000 a year</b> after (least expensive over time).</p>",
            q: [
              Q("Which renal replacement therapy is the most expensive per year?", "Hemodialysis, about $90,000 a year", ["Transplant follow-up care", "PD", "No treatment"], "Hemodialysis runs three sessions a week, every week, with staff, machines and supplies, adding up to about $90,000 a year. That ongoing cost makes it the most expensive option year after year."),
              Q("Which renal replacement therapy is least expensive over time?", "Kidney transplant", ["In-center HD", "Home HD", "All cost the same"], "A transplant costs about $32,000 up front and then about $25,000 a year for medicines and follow-up. That is far less than about $90,000 a year for hemodialysis, so over time transplant is the cheapest option.")
            ]
          })
        ],
        review: [
          Q("A 45-year-old with ESRD has no insurance. Which coverage is she likely eligible for?", "Medicare, because of ESRD", ["None until age 65", "Only charity care", "Workers' compensation"], "ESRD qualifies most people for Medicare regardless of age, as long as they or a spouse have enough work history. She does not need to wait until 65."),
          Q("Over 5 years, which costs less: HD or transplant?", "Transplant", ["HD", "They are equal", "It depends only on age"], "Five years of HD costs about $450,000 (about $90,000 a year). A transplant costs about $32,000 plus about $25,000 a year, roughly $157,000 over the same 5 years, so transplant costs far less.")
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
              Q("A patient with ESRD declines dialysis. What must the clinician confirm before respecting it?", "That the patient can appreciate the consequences of the decision", ["That the family agrees", "That insurance approves", "That the patient is over 80"], "Declining dialysis is a valid choice only if the patient has capacity, meaning they understand the options and can appreciate that declining will lead to death. Family agreement or age does not decide it; the patient's informed decision does."),
              Q("Is choosing not to start dialysis a legitimate option for ESRD?", "Yes, after an informed discussion", ["No, dialysis is mandatory", "Only for children", "Only if the nephrologist agrees"], "Dialysis is a treatment, not an obligation, and a patient with capacity can decline it. The decision should follow a full discussion of the options, their benefits and burdens, and what happens without treatment, and then it must be respected.")
            ]
          }),
          S(86, "No treatment: comfort care", {
            why: "<p><b>Comfort care</b>: stop some medications and lab draws; <b>hydration is okay</b>. Refer to <b>hospice</b> for the patient and family; hospice gives medicines to ease dying and pain. Without RRT, these patients <b>die within days</b>.</p>",
            q: [
              Q("How soon do patients who need RRT and decline it usually die?", "Within days", ["Within hours", "Within years", "They recover"], "Without dialysis, a patient who already needs RRT cannot clear potassium, acid, fluid and uremic toxins. These build up quickly, so death usually comes within days, which is why hospice is arranged promptly."),
              Q("Which is part of comfort care for a patient declining dialysis?", "Stopping some medications and lab draws while allowing hydration", ["Daily labs and transfusions", "Starting dialysis secretly", "Withholding all fluids"], "Comfort care removes burdens that no longer help, such as routine lab draws and medications aimed at long-term outcomes. Hydration is allowed because it eases thirst and dry mouth and does not prolong suffering."),
              Q("Who supports the patient and family when dialysis is declined?", "Hospice", ["The dialysis unit", "The transplant center", "Urgent care"], "Hospice specializes in the dying process: it manages symptoms like dyspnea, itching and agitation and supports the family. The dialysis unit and transplant center focus on treatment the patient has declined.")
            ]
          })
        ],
        review: [
          Q("An 88-year-old with ESRD, dementia and a health care proxy is offered dialysis. Who makes the decision?", "The medical decision maker after a full discussion of options", ["The nephrologist alone", "The dialysis nurse", "No one, dialysis is automatic"], "With dementia, he likely lacks capacity, so the health care proxy (medical decision maker) decides after hearing the full options and consequences. The nephrologist guides the discussion but does not decide alone, and dialysis is never automatic."),
          Q("A competent patient declines dialysis and his daughter insists on it. What should you do?", "Respect the patient's decision and refer to hospice", ["Start dialysis because the daughter asked", "Get a court order", "Delay until he changes his mind"], "A competent adult has the right to refuse treatment, even if family disagrees. You respect his choice, help the daughter understand it, and refer to hospice for comfort and family support.")
        ]
      }
    ]
  });
})();
