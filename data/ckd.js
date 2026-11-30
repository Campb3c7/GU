/* Chronic Kidney Disease with Pharm (Gulczinski, AKI & CKD Parts III-IV; class Wed 12/2). Learn/Test/Apply by objective,
   from the decks (source-material/text/ckd-part-3.md, ckd-part-4.md). Anything not on the slides is marked "(standard teaching)".
   q(prompt, answer, [3 wrong], why, card) builds a question with the answer first; app.js shuffles choices.
   Objective ids are progress keys: never rename. Only append questions. Every drug is named by brand and generic. */
(function () {
  "use strict";
  function q(prompt, answer, wrong, why, card) {
    var o = { prompt: prompt, choices: [answer].concat(wrong), correct: 0, explanation: why };
    if (card != null) o.card = card;
    return o;
  }
  window.GU_OBJECTIVES = window.GU_OBJECTIVES || {};
  window.GU_OBJECTIVES["ckd"] = [
    /* ------------------------------------------------------------ 1 */
    {
      id: "01-causes-and-epidemiology",
      title: "1. Causes and epidemiology of CKD",
      description: "List the two most common causes of CKD in adults and in children under 18. Recall the epidemiology of CKD in the United States.",
      cards: [
        { title: "What CKD is", highYield: true, html:
          "<ul><li>Reduced kidney function lasting <b>3 months</b> or more (shorter is AKI)</li><li><b>Progressive and irreversible</b>; often ends in ESRD</li><li><b>37 million</b> Americans, about <b>1 in 7 adults (15%)</b></li><li>Up to <b>90%</b> don't know they have it; only 60% with advanced CKD know</li><li><b>9th</b> leading cause of death</li><li><b>Proteinuria</b> is the strongest predictor of progression</li></ul>" },
        { title: "Causes: adults vs children", highYield: true, html:
          "<table><tr><th>Adults</th><td><b>Diabetes</b> (38% of ESRD), then <b>hypertension</b> (26%); GN 16%</td></tr>" +
          "<tr><th>Under 18</th><td><b>Polycystic kidney disease</b> and <b>glomerulonephritis</b></td></tr></table>" +
          "<p>Other causes: glomerular disease, ADPKD, tubulo-interstitial disease, vascular (emboli, renal artery stenosis, vasculitis), infection (hepatitis, HIV, syphilis), drugs (heroin, contrast, anti-rejection drugs), obstruction (prostate, tumor, neurogenic bladder).</p>" +
          "<div class=\"callout\">CKD hits <b>30-40% of diabetics</b> and <b>20-25% of hypertensives</b>.</div>" },
        { title: "Who gets it and who dies of it", html:
          "<ul><li>Highest after age <b>65</b> (38% of people 65+)</li><li><b>African Americans 3-4×</b> more likely to have ESRD (more hypertension); <b>Native Americans and Hispanics 1.5×</b></li><li><b>Women</b> have more CKD (14% vs 12%), but <b>men</b> are 57% of ESRD</li><li>Over <b>360 people a day</b> start ESRD treatment; <b>880,000</b> Americans have ESRD</li><li>Death in ESRD: <b>CVD</b> first, then <b>sepsis</b>, then <b>stroke</b>; sudden death is usually <b>hyperkalemia</b></li><li>ASCVD risk <b>5-10×</b>, cardiac death <b>10-20×</b>, hospital use <b>3×</b> the general public</li></ul>" }
      ],
      test: [
        q("What are the two most common causes of CKD in adults?", "Diabetes and hypertension", ["Glomerulonephritis and PKD", "Lupus and HIV", "Stones and obstruction"], "Diabetes causes 38% and hypertension 26% of ESRD.", 1),
        q("What are the two most common causes of CKD in children under 18?", "Polycystic kidney disease and glomerulonephritis", ["Diabetes and hypertension", "Stones and UTIs", "Wilms tumor and trauma"], "The deck lists PKD and GN for under 18.", 1),
        q("How long must reduced kidney function last to be CKD?", "3 months", ["2 weeks", "48 hours", "1 year"], "Shorter declines are AKI.", 0),
        q("About how many US adults have CKD?", "1 in 7", ["1 in 50", "1 in 2", "1 in 1000"], "About 37 million, or 15% of adults.", 0),
        q("What is the strongest predictor of CKD progression?", "Proteinuria", ["Serum sodium", "Age alone", "Hemoglobin"], "Proteinuria predicts progression best.", 0),
        q("Which group is 3-4 times more likely to have ESRD than whites?", "African Americans", ["Hispanics", "Asian Americans", "Native Americans"], "More hypertension drives the higher rate.", 2),
        q("What is the leading cause of death in ESRD?", "Cardiovascular disease", ["Sepsis", "Stroke", "Cancer"], "CVD is first, then sepsis and stroke.", 2),
        q("Which sex makes up more of the ESRD population?", "Men", ["Women", "Equal", "Unknown"], "Men are 57% of ESRD even though women have more CKD.", 2)
      ],
      apply: [
        q("A 58-year-old with type 2 diabetes for 15 years has an eGFR of 48 on two checks 4 months apart. What is the most likely cause of his CKD?", "Diabetic kidney disease", ["Polycystic kidney disease", "Glomerulonephritis", "Heroin nephropathy"], "Diabetes is the most common cause of CKD in adults.", 1),
        q("A 12-year-old has a slowly rising creatinine and a family history of large cystic kidneys. Which cause fits?", "Polycystic kidney disease", ["Type 2 diabetes", "Essential hypertension", "Contrast nephropathy"], "PKD and GN are the top causes under 18.", 1),
        q("A patient asks why nobody told her about her stage 3 CKD sooner. What does the deck say about awareness?", "Up to 90% with CKD don't know they have it", ["CKD always causes symptoms early", "Most patients are told at stage 1", "CKD is rare"], "CKD is silent and often not discussed.", 0),
        q("A man on hemodialysis dies suddenly at home after a missed session and a large meal. What is the most likely cause?", "Hyperkalemia", ["Hypoglycemia", "Pulmonary embolism", "Hypocalcemia"], "Hyperkalemia is the most common cause of sudden death in ESRD.", 2)
      ]
    },
    /* ------------------------------------------------------------ 2 */
    {
      id: "02-symptoms-and-exam",
      title: "2. Symptoms and exam as CKD progresses",
      description: "Describe the symptoms and physical exam findings that will be present initially and as CKD progresses.",
      cards: [
        { title: "Silent until 3b or 4", highYield: true, html:
          "<p>Most patients have <b>no symptoms until stage 3b or 4</b>; early symptoms are mild and vague. Complications start in <b>late stage 3</b> and worsen in 4 and 5.</p>" +
          "<table><tr><th>Stage</th><th>eGFR</th></tr><tr><td>G1</td><td>&gt; 90 with damage</td></tr><tr><td>G2</td><td>60-89</td></tr><tr><td>G3a</td><td>45-59</td></tr><tr><td>G3b</td><td>30-44</td></tr><tr><td>G4</td><td>15-29</td></tr><tr><td>G5</td><td>&lt; 15 or dialysis</td></tr></table>" +
          "<div class=\"callout\">Cut points 90, 60, 45, 30, 15. Albuminuria: A1 &lt; 30, A2 30-300, A3 &gt; 300 mg/g (spot ACR).</div>" },
        { title: "Uremic signs and symptoms", highYield: true, html:
          "<table><tr><th>General</th><td>Chronically ill, malaise, fatigue, weakness</td></tr>" +
          "<tr><th>GI</th><td>Anorexia, nausea and vomiting, <b>metallic taste</b>, <b>hiccups</b></td></tr>" +
          "<tr><th>Skin</th><td><b>Yellow</b> color, easy bruising, severe <b>itching</b></td></tr>" +
          "<tr><th>Neuro</th><td>Cognitive deficits, irritability, restless legs, <b>clonus, asterixis</b>, rarely coma</td></tr>" +
          "<tr><th>CV</th><td>Overload (rales, cardiomegaly, edema); <b>pericarditis with a friction rub</b></td></tr></table>" },
        { title: "Hormones, immunity and metabolism", html:
          "<ul><li>Women: low estrogen and progesterone, <b>anovulatory</b> cycles; pregnancy rare, <b>fetal death 50%</b> in ESRD</li><li>Men: <b>low testosterone</b>, impotence, low libido</li><li><b>Relatively immunosuppressed</b> (humoral and cellular): more infections, weaker vaccine response (standard teaching)</li><li>Insulin needs go up (resistance) or down (less clearance); <b>brittle diabetes with hypoglycemia</b></li><li><b>High triglycerides</b>; <b>hypothyroidism</b> more common</li><li><b>Metabolic acidosis</b>: sodium bicarbonate <b>650 mg two to three times daily with meals</b></li></ul>" }
      ],
      test: [
        q("At what stage do most CKD patients start having symptoms?", "Stage 3b or 4", ["Stage 1", "Stage 2", "Only on dialysis"], "CKD is silent for a long time.", 0),
        q("What eGFR range is stage G3a?", "45-59", ["60-89", "30-44", "15-29"], "G3a is 45-59.", 0),
        q("What eGFR defines stage G5?", "Under 15 or on dialysis", ["Under 30", "Under 45", "Under 60"], "G5 is kidney failure.", 0),
        q("Which taste change is typical of uremia?", "Metallic taste", ["Sweet taste", "No taste for salt only", "Bitter taste only after meals"], "A metallic taste is a uremic GI symptom.", 1),
        q("Which flapping tremor is a sign of advanced uremia?", "Asterixis", ["Resting tremor", "Essential tremor", "Chorea"], "Asterixis is a uremic neuro sign.", 1),
        q("Which skin finding is typical of advanced CKD?", "Yellowish skin with severe itching", ["Bronze skin", "Butterfly rash", "Vitiligo"], "Uremia gives a yellow color and pruritus.", 1),
        q("Which thyroid disorder is more common in late CKD?", "Hypothyroidism", ["Hyperthyroidism", "Thyroid cancer", "Thyroiditis only"], "The deck lists hypothyroidism.", 2),
        q("What oral drug treats the metabolic acidosis of CKD?", "Sodium bicarbonate", ["Calcium acetate", "Potassium citrate", "Acetazolamide"], "Bicarbonate neutralizes retained acid.", 2)
      ],
      apply: [
        q("A 66-year-old with stage 4 CKD has fatigue, nausea, a metallic taste, hiccups and itching. What explains this?", "Uremic symptoms of advanced CKD", ["Gastric cancer", "Hepatitis", "Anxiety"], "These are classic uremic symptoms.", 1),
        q("A patient on dialysis has a scratchy three-part sound over the heart and chest pain that eases leaning forward. What is it?", "Uremic pericarditis", ["Mitral stenosis", "Aortic dissection", "MI"], "A rub with positional pain is pericarditis.", 1),
        q("A type 1 diabetic with stage 4 CKD has repeated morning lows on his usual insulin. Why?", "Less insulin clearance and less kidney glucose production", ["Insulin resistance has worsened", "He has developed type 2 diabetes", "Dialysis makes insulin"], "Brittle diabetes and hypoglycemia are common in late CKD.", 2),
        q("A 30-year-old woman on hemodialysis asks about pregnancy. What is the best answer from the deck?", "Pregnancy is rare and fetal death occurs in about half", ["It is safe once on dialysis", "Fertility is normal", "Only twins are at risk"], "Fetal death occurs in 50% of pregnant women with ESRD.", 2)
      ]
    },
    /* ------------------------------------------------------------ 3 */
    {
      id: "03-overload-potassium-sodium",
      title: "3. Fluid overload, edema, hyperkalemia and hyponatremia",
      description: "Describe why CKD patients are vulnerable to fluid overload, edema, hyperkalemia, and hyponatremia.",
      cards: [
        { title: "Why late CKD gets these", highYield: true, html:
          "<p>Each kidney starts with about <b>1 million nephrons</b>. Survivors <b>hyperfilter</b>, scar, and the cycle continues. Late CKD can't:</p>" +
          "<table><tr><th>Excrete salt and water</th><td><b>Volume overload and edema</b></td></tr>" +
          "<tr><th>Excrete potassium</th><td><b>Hyperkalemia</b></td></tr>" +
          "<tr><th>Excrete free water</th><td><b>Hyponatremia</b> (dilutional, from hypervolemia)</td></tr>" +
          "<tr><th>Make bicarbonate / excrete acid</th><td><b>Metabolic acidosis</b></td></tr></table>" +
          "<p>Heavy albuminuria adds edema: 2 g sodium diet, compression hose, elevate the feet, consider a diuretic.</p>" },
        { title: "Hyperkalemia: steps", highYield: true, html:
          "<ul><li>Significant when <b>&gt; 5.5</b> or symptomatic</li><li>First rule out a <b>hemolyzed sample</b> (standard teaching)</li><li>Mild, no symptoms: <b>oral or rectal K binder</b></li><li><b>&gt; 6 or symptomatic</b>: <b>IV calcium gluconate</b> (stabilizes the heart) → <b>insulin + D50</b> (shifts K in, temporary) → <b>binder or HD</b> (removes it); correct acidemia</li></ul>" },
        { title: "Potassium binders", html:
          "<table><tr><th></th><th>Kayexalate</th><th>Lokelma</th></tr>" +
          "<tr><th>Generic</th><td>Sodium polystyrene sulfonate</td><td>Sodium zirconium cyclosilicate</td></tr>" +
          "<tr><th>Route</th><td>Oral or rectal</td><td>Oral</td></tr>" +
          "<tr><th>Onset / site</th><td>Hours, mainly large intestine</td><td>Within 1 hour, small and large intestine</td></tr>" +
          "<tr><th>Selective?</th><td>No (also binds Mg, Ca)</td><td>Yes</td></tr>" +
          "<tr><th>Cost / month</th><td>About $12</td><td>About $700</td></tr></table>" +
          "<div class=\"callout\">Kayexalate: expect a BM within 1-2 hours.</div>" }
      ],
      test: [
        q("Why do late CKD patients become hyponatremic?", "Water retention dilutes sodium", ["They lose sodium in sweat", "They eat too much salt", "Low ADH"], "Hyponatremia in CKD is dilutional.", 0),
        q("Why do late CKD patients become hyperkalemic?", "The kidney can't excrete potassium", ["Too much aldosterone", "Potassium losses in stool", "Low insulin always"], "Failing nephrons can't secrete potassium.", 0),
        q("Above what level is hyperkalemia considered significant?", "5.5 mEq/L", ["4.5 mEq/L", "5.0 mEq/L", "7.5 mEq/L"], "The deck uses 5.5 or symptoms.", 1),
        q("Which drug is given first for hyperkalemia with ECG changes?", "IV calcium gluconate", ["Kayexalate", "Furosemide", "Albuterol only"], "Calcium protects the heart right away.", 1),
        q("What do insulin and D50 do in hyperkalemia?", "Shift potassium into cells", ["Remove potassium from the body", "Stabilize cardiac membranes", "Bind potassium in the gut"], "The effect is temporary, so K must still be removed.", 1),
        q("What is the generic name of Lokelma?", "Sodium zirconium cyclosilicate", ["Sodium polystyrene sulfonate", "Patiromer", "Sevelamer"], "Lokelma is sodium zirconium cyclosilicate.", 2),
        q("What is the generic name of Kayexalate?", "Sodium polystyrene sulfonate", ["Sodium zirconium cyclosilicate", "Calcium acetate", "Sodium bicarbonate"], "Kayexalate is sodium polystyrene sulfonate.", 2),
        q("Which potassium binder is non-selective and also binds magnesium and calcium?", "Kayexalate", ["Lokelma", "Velphoro", "Renvela"], "Kayexalate is non-selective.", 2)
      ],
      apply: [
        q("A stage 4 CKD patient has K 5.8, no symptoms and a normal ECG. Which is reasonable?", "An oral potassium binder such as Lokelma", ["IV calcium and insulin", "Emergency dialysis", "IV potassium"], "Mild asymptomatic hyperkalemia gets a binder.", 1),
        q("A dialysis patient has K 7.1 and wide QRS complexes. What is the first drug?", "IV calcium gluconate", ["Oral Kayexalate", "Oral Lokelma", "Sodium bicarbonate tablets"], "Calcium stabilizes the heart first.", 1),
        q("A patient's K is 6.5 but the lab notes the sample was hemolyzed and he feels well. What next?", "Repeat the potassium", ["Give calcium now", "Start dialysis", "Give insulin"], "Hemolysis falsely raises K (standard teaching).", 1),
        q("A stage 5 CKD patient has edema to the knees, crackles and Na 128. What explains the low sodium?", "Dilution from retained water", ["Salt wasting", "Adrenal failure", "SIADH from cancer"], "Hypervolemia dilutes sodium in late CKD.", 0),
        q("A patient needs a potassium binder but has only $15 a month for medicine. Which fits?", "Kayexalate", ["Lokelma", "Sensipar", "Aranesp"], "Kayexalate is about $12 a month versus about $700 for Lokelma.", 2)
      ]
    },
    /* ------------------------------------------------------------ 4 */
    {
      id: "04-slowing-progression",
      title: "4. Slowing CKD",
      description: "List the general measures that are used to slow the progression of CKD.",
      cards: [
        { title: "Four goals of CKD care", html:
          "<ol><li><b>Slow progression</b></li><li>Find and fix <b>reversible causes</b> of worsening</li><li><b>Treat complications</b></li><li><b>Prepare for RRT</b> (dialysis or transplant)</li></ol>" },
        { title: "Slowing CKD", highYield: true, html:
          "<table><tr><th>BP</th><td><b>≤ 130/80</b>; most need 2-3 drugs; nephroprotective: <b>ACEi, ARB</b>, possibly CCB</td></tr>" +
          "<tr><th>Diabetes</th><td><b>A1c 7%</b></td></tr>" +
          "<tr><th>Diet</th><td>Restrict <b>sodium, potassium, phosphorus</b>; fluid <b>1200-1500 mL/day</b> if overloaded</td></tr>" +
          "<tr><th>Albuminuria A1</th><td>HTN → <b>ACEi/ARB</b>; DM → <b>SGLT-2 inhibitor</b> (empagliflozin/Jardiance, dapagliflozin/Farxiga)</td></tr>" +
          "<tr><th>A2 or A3</th><td><b>Both</b> a RAAS inhibitor and an SGLT-2 inhibitor</td></tr></table>" },
        { title: "Reversible worsening and referral", highYield: true, html:
          "<ul><li>Sudden worsening: look for <b>low perfusion</b> (hypotension or severe HTN), <b>obstruction</b>, <b>infection</b>, <b>nephrotoxins</b> (diuretics and ACEi/ARB can turn harmful with dehydration)</li><li>Refer to <b>nephrology as GFR approaches 40</b></li><li><b>Stage 4</b>: start the RRT talk; refer to <b>vascular surgery</b> for access and to a <b>transplant center</b></li></ul>" }
      ],
      test: [
        q("What BP goal does the deck give for CKD?", "130/80 or lower", ["140/90", "150/90", "160/100"], "The deck sets 130/80.", 1),
        q("Which drug classes are nephroprotective?", "ACE inhibitors and ARBs", ["Beta blockers and nitrates", "NSAIDs and steroids", "Thiazides and statins"], "RAAS blockers reduce glomerular pressure.", 1),
        q("What A1c goal does the deck set for diabetics with CKD?", "7%", ["5%", "9%", "11%"], "The deck uses an A1c of 7%.", 1),
        q("Which three diet items are restricted in CKD?", "Sodium, potassium and phosphorus", ["Fiber, water and vitamin C", "Iron, folate and B12", "Calcium, vitamin D and zinc"], "These build up as the kidney fails.", 1),
        q("A2 or A3 albuminuria is treated with which drugs?", "A RAAS inhibitor plus an SGLT-2 inhibitor", ["An SGLT-2 inhibitor alone", "A loop diuretic alone", "No drug"], "Both are started regardless of DM or HTN.", 1),
        q("At about what GFR should a CKD patient be referred to nephrology?", "40", ["90", "70", "10"], "Referral is due as GFR approaches 40.", 2),
        q("Which is a reversible cause of sudden CKD worsening?", "Urinary obstruction", ["Age", "Prior nephron loss", "Family history"], "Obstruction can be relieved.", 2)
      ],
      apply: [
        q("A 60-year-old with type 2 diabetes, BP 128/78 on lisinopril and an ACR of 250 mg/g asks what else to take. What fits?", "Add an SGLT-2 inhibitor such as empagliflozin (Jardiance)", ["Add an ARB to the lisinopril", "Stop lisinopril", "Nothing else"], "A2 albuminuria gets both a RAAS inhibitor and an SGLT-2 inhibitor.", 1),
        q("A stable stage 3 patient on furosemide and losartan has a creatinine jump after 3 days of diarrhea. What is the likely cause?", "Volume depletion with the diuretic and ARB", ["Natural CKD progression", "Glomerulonephritis", "Contrast nephropathy"], "Dehydration turns these protective drugs harmful.", 2),
        q("A stage 4 patient's eGFR is falling steadily. Which two referrals should be made?", "Vascular surgery for access and a transplant center", ["Cardiology and endocrinology", "Urology and GI", "Dermatology and psychiatry"], "Stage 4 is when access and transplant planning begin.", 2),
        q("A CKD patient with edema and heavy albuminuria asks about diet. What sodium intake fits the deck?", "About 2 g a day", ["8 g a day", "No limit", "Salt tablets"], "The deck gives 2 g/day for albuminuria-related edema.", 1)
      ]
    },
    /* ------------------------------------------------------------ 5 */
    {
      id: "05-hd-access",
      title: "5. Hemodialysis access",
      description: "Compare and contrast the three types of vascular access for hemodialysis with regards to the technique of creation, the immediacy of use, primary and secondary failure rates, complications, overall cost, and impact on morbidity and mortality of the HD patient.",
      cards: [
        { title: "Three accesses compared", highYield: true, html:
          "<table><tr><th></th><th>Catheter</th><th>AV graft</th><th>AV fistula</th></tr>" +
          "<tr><th>What</th><td>Double-lumen central line (tunneled, Dacron cuff; or non-tunneled)</td><td>Synthetic <b>PTFE tube</b> joins artery to vein</td><td>Patient's <b>own vein</b> sewn to an artery</td></tr>" +
          "<tr><th>Ready</th><td><b>Hours</b></td><td><b>Weeks</b> (incision heals)</td><td><b>~100 days</b> to mature</td></tr>" +
          "<tr><th>Failure</th><td>Infection, clotting</td><td>Higher: thrombosis, infection, steal, aneurysm</td><td><b>High primary</b>, <b>low secondary</b></td></tr>" +
          "<tr><th>Main problem</th><td><b>Infection (bacteremia)</b></td><td>Infection and clotting</td><td>Failure to mature</td></tr>" +
          "<tr><th>Cost, outcomes</th><td>Worst</td><td>Middle</td><td><b>Lowest infection, lowest cost, best morbidity and mortality</b></td></tr></table>" },
        { title: "Catheter details", html:
          "<ul><li><b>Tunneled</b>: right chest exit, IJ or subclavian; placed by <b>interventional radiology</b> under ultrasound; Dacron cuff blocks skin bacteria; red = arterial, blue = venous</li><li><b>Non-tunneled</b>: a few treatments (overdose, emergency) or a bridge; easier but more infection</li><li><b>Femoral tunneled</b>: last resort; can fall out and cause <b>exsanguination</b></li></ul>" },
        { title: "Plan ahead", highYield: true, html:
          "<ul><li>Stage 4: <b>protect the arm</b> (no sticks, IVs, PICCs or BP cuffs)</li><li><b>Vein mapping</b> by ultrasound before surgery</li><li>Go <b>as distal as possible</b> first (radiocephalic at the wrist), so later accesses can move up</li><li>Working fistula: feel a <b>thrill</b>, hear a <b>bruit</b> (standard teaching)</li><li><b>Steal</b> = distal hand ischemia from shunted blood</li></ul>" }
      ],
      test: [
        q("Which HD access has the lowest infection rate and cost?", "AV fistula", ["AV graft", "Tunneled catheter", "Non-tunneled catheter"], "The patient's own vein resists infection.", 0),
        q("Which HD access can be used within hours?", "A catheter", ["AV fistula", "AV graft", "PD catheter"], "Catheters work immediately.", 0),
        q("About how long does a fistula take to mature?", "About 100 days", ["1 day", "1 week", "2 years"], "Fistulas need months to mature.", 0),
        q("What is an AV graft made of?", "Synthetic PTFE tubing", ["The patient's vein", "Cadaver artery", "Silicone catheter"], "Grafts are synthetic tubes.", 0),
        q("What is the main complication of tunneled HD catheters?", "Infection", ["Steal", "Failure to mature", "Aneurysm"], "Catheters invite bacteremia.", 1),
        q("What is vascular steal?", "Ischemia of the hand from blood shunted through the access", ["Clotting of the access", "Infection of the graft", "Bleeding after dialysis"], "Blood bypasses the tissue beyond the access.", 2),
        q("Why is the first access placed as distal as possible?", "Later accesses can move up the arm but not down", ["Distal veins are bigger", "It hurts less", "It needs no surgery"], "Starting low preserves options.", 2)
      ],
      apply: [
        q("A stage 4 patient will likely need HD in 9 months. What access should be planned?", "AV fistula after vein mapping", ["Tunneled catheter now", "Femoral catheter", "No plan until dialysis starts"], "There is time for a fistula to mature.", 2),
        q("A patient with K 7.2 and no access needs HD today. What is placed?", "Non-tunneled dialysis catheter", ["AV fistula", "AV graft", "PD catheter"], "Only a catheter works immediately.", 1),
        q("An HD patient with a forearm graft has a cold, pale, painful hand during dialysis. What is it?", "Steal syndrome", ["Graft infection", "Fistula aneurysm", "Carpal tunnel"], "Steal diverts blood from the hand.", 2),
        q("A stage 4 patient needs an IV in the hospital. Which arm should be used?", "The arm NOT planned for access", ["The planned access arm", "Either arm", "Both arms"], "The access arm's veins must be protected.", 2),
        q("An HD patient with a tunneled catheter has fever and rigors during dialysis. What is most likely?", "Catheter-related bacteremia", ["Steal", "Hypoglycemia", "Fistula thrombosis"], "Infection is the major catheter complication.", 1)
      ]
    },
    /* ------------------------------------------------------------ 6 */
    {
      id: "06-how-hd-and-pd-work",
      title: "6. How hemodialysis and peritoneal dialysis work",
      description: "Describe the process of how hemodialysis and peritoneal dialysis are done.",
      cards: [
        { title: "Hemodialysis", highYield: true, html:
          "<ul><li>Does <b>48-72 hours</b> of kidney work in about <b>4 hours</b></li><li>Blood out the <b>arterial</b> side, through the filter, back the <b>venous</b> side</li><li>Filter: hollow fibers with pores <b>smaller than albumin</b>; new filter every session</li><li><b>Dialysate</b> outside the fibers, <b>countercurrent</b> flow; potassium and bicarbonate adjustable</li><li>Removal by <b>diffusion</b> (gradient) and <b>convection</b> (water pushed by transmembrane pressure drags solutes)</li></ul>" },
        { title: "Peritoneal dialysis", highYield: true, html:
          "<ul><li>Surgically placed <b>PD catheter</b> into the peritoneal cavity; the peritoneum is the membrane</li><li><b>CAPD</b>: by hand, <b>4-6 exchanges</b> a day</li><li><b>CCPD</b>: a <b>cycler overnight</b> (more common)</li><li>About <b>2 quarts</b> (10-40 mL/kg) in, <b>dwell</b>, drain, replace</li><li>Fluid has physiologic electrolytes plus <b>glucose 1.5-4.25%</b>: more glucose pulls more water; some glucose is absorbed</li></ul>" }
      ],
      test: [
        q("How long does an HD session take to replace 48-72 hours of kidney work?", "About 4 hours", ["30 minutes", "12 hours", "24 hours"], "HD compresses days of clearance into hours.", 0),
        q("Why doesn't albumin cross the dialysis membrane?", "The pores are smaller than albumin", ["Albumin is negatively charged only", "Dialysate pushes it back", "It is bound to red cells"], "Pore size blocks albumin.", 0),
        q("Why do blood and dialysate flow in opposite directions?", "To keep a gradient along the whole filter", ["To save dialysate", "To cool the blood", "To prevent clotting"], "Countercurrent flow maximizes diffusion.", 0),
        q("By which two processes are wastes removed in HD?", "Diffusion and convection", ["Filtration and secretion", "Osmosis and active transport", "Phagocytosis and diffusion"], "Gradient plus solvent drag.", 0),
        q("Which PD type uses a machine overnight?", "CCPD", ["CAPD", "In-center HD", "CRRT"], "CCPD cycles fluid during sleep.", 1),
        q("What is the dwell time in PD?", "The time dialysate stays in the abdomen", ["The time to drain", "The time to train", "The time between HD sessions"], "Waste diffuses into the fluid during the dwell.", 1),
        q("What does a higher glucose PD solution do?", "Removes more water", ["Removes more potassium only", "Lowers blood sugar", "Prevents peritonitis"], "Higher osmolality pulls more fluid.", 1)
      ],
      apply: [
        q("A PD patient has gained 3 kg and has leg edema. What change to his PD prescription helps?", "Use a higher glucose concentration", ["Use a lower glucose concentration", "Stop PD for a week", "Add potassium"], "Higher glucose pulls off more water.", 1),
        q("A diabetic on PD has higher sugars since starting. Why?", "Glucose is absorbed from the dialysate", ["PD destroys insulin", "The peritoneum makes glucose", "Dialysis stops her pancreas"], "Some PD glucose is absorbed.", 1),
        q("A working patient wants dialysis while he sleeps without a partner. Which fits?", "CCPD", ["In-center HD", "CAPD four times a day", "Home HD alone"], "CCPD runs overnight by machine.", 1),
        q("During HD, which part of the circuit returns cleaned blood to the patient?", "The venous line", ["The arterial line", "The dialysate drain", "The PD catheter"], "Blood goes out arterial and back venous.", 0)
      ]
    },
    /* ------------------------------------------------------------ 7 */
    {
      id: "07-patient-experience",
      title: "7. In-center HD, home HD and PD: the patient experience",
      description: "Compare and contrast the patient experience for in-center HD, home HD, and PD, the advantages, complications, and side effects of each.",
      cards: [
        { title: "Side by side", highYield: true, html:
          "<table><tr><th></th><th>In-center HD</th><th>Home HD</th><th>PD</th></tr>" +
          "<tr><th>Schedule</th><td>3×/week (MWF or TTS), 4-5 h</td><td>1-2 h, 5-7 days/week, own schedule</td><td>Daily; CCPD overnight</td></tr>" +
          "<tr><th>Who does it</th><td>Nurses</td><td>Patient + <b>trained partner every session</b></td><td>Patient alone</td></tr>" +
          "<tr><th>Training</th><td>None</td><td><b>4-6 weeks</b></td><td><b>4-5 days</b></td></tr>" +
          "<tr><th>Needles</th><td>Two 16G each time</td><td>Two each time</td><td><b>None</b></td></tr>" +
          "<tr><th>Diet/fluid</th><td>Strict (1200 mL/day; gain only 2-3 kg)</td><td>Looser</td><td>Looser</td></tr>" +
          "<tr><th>Big plus</th><td>Nurses, no home supplies, quick help</td><td>Better BP and SHPT control</td><td>Keeps <b>residual renal function</b>; gentle; can work full time</td></tr>" +
          "<tr><th>Big minus</th><td><b>Transportation</b>, rigid schedule</td><td>Partner, storage</td><td><b>Peritonitis, hernia</b>; albumin loss; peritoneum wears out</td></tr></table>" },
        { title: "Complications", highYield: true, html:
          "<ul><li><b>HD</b>: big fluid shifts → <b>cramps</b> (lower legs) and <b>hypotension</b>; wiped out after</li><li>Weight gain between sessions = water to remove (<b>1 kg = 1 L</b>)</li><li><b>PD</b>: <b>peritonitis</b> (death in &gt; 15%; most common reason to switch to HD) and <b>hernia</b> (umbilical, inguinal, catheter site; diaphragm leak → pleural effusion)</li><li>PD peritonitis: effluent <b>WBC &gt; 100 with &gt; 50% neutrophils</b> or positive culture; broad IV antibiotics covering <b>Pseudomonas</b>, then <b>intraperitoneal</b> for 2-3 weeks plus fluconazole or nystatin</li><li>Prevention: careful technique, <b>mupirocin (Bactroban)</b> around the exit site, antibiotics before colonoscopy or GYN procedures</li></ul>" }
      ],
      test: [
        q("How often is in-center HD done?", "3 times a week for 4-5 hours", ["Daily for 1 hour", "Once a week for 12 hours", "Nightly while asleep"], "MWF or TTS schedules.", 0),
        q("What must every home HD session have?", "A trained partner present", ["A nurse", "A physician", "A dialysis unit nearby"], "Home HD needs a trained person for the whole treatment.", 0),
        q("Which dialysis type uses no needles?", "PD", ["In-center HD", "Home HD", "CRRT"], "PD uses an abdominal catheter.", 0),
        q("Which advantage of PD improves survival?", "It preserves residual renal function", ["It removes more albumin", "It uses more glucose", "It needs a partner"], "Keeping urine output improves outcomes.", 0),
        q("What are the two most common PD complications?", "Peritonitis and hernia", ["Steal and aneurysm", "Cramps and hypotension", "Bacteremia and thrombosis"], "Raised abdominal pressure and touch contamination.", 1),
        q("Which PD effluent result diagnoses peritonitis?", "WBC over 100 with over 50% neutrophils", ["WBC over 5 with lymphocytes", "Clear fluid with no cells", "High glucose"], "That cell count or a positive culture diagnoses it.", 1),
        q("What are common side effects during an HD session?", "Muscle cramps and hypotension", ["Hypertension and fever", "Rash and itching", "Diarrhea and cough"], "Rapid fluid shifts cause them.", 1)
      ],
      apply: [
        q("An HD patient weighs 4 kg more than his dry weight. How much fluid needs to be removed?", "About 4 L", ["About 400 mL", "About 40 L", "None"], "1 kg of gain equals about 1 L of fluid.", 1),
        q("A PD patient has cloudy effluent and abdominal pain. What is the first step?", "Send PD fluid for cell count, Gram stain and culture", ["Remove the catheter immediately", "Start oral amoxicillin", "Switch to HD today"], "Effluent studies diagnose PD peritonitis.", 1),
        q("A frail 85-year-old who gets dizzy with fluid shifts needs dialysis. Which modality is gentlest?", "PD", ["In-center HD", "Home HD", "Daily HD with high ultrafiltration"], "PD is very gentle with no big shifts.", 0),
        q("A PD patient has had three episodes of peritonitis this year. What is likely next?", "Switch to hemodialysis", ["More glucose in the dialysate", "Stop all antibiotics", "Add a second PD catheter"], "Repeated peritonitis is the top reason for switching to HD.", 1),
        q("A PD patient's right-sided pleural effusion has the same glucose as his dialysate. Why?", "Dialysate leaks through a diaphragm defect", ["Pneumonia", "Heart failure", "Lung cancer"], "PD fluid can cross a diaphragm defect.", 1)
      ]
    },
    /* ------------------------------------------------------------ 8 */
    {
      id: "08-dialysis-planning-sdoh",
      title: "8. Planning dialysis around the patient's life",
      description: "Synthesize a dialysis treatment plan and practice patient counseling that takes into account the social determinants of health affecting a particular patient. Adapt dialysis planning to the patient's access barriers.",
      cards: [
        { title: "Matching the modality to the life", highYield: true, html:
          "<table><tr><th>Barrier</th><th>What fits</th></tr>" +
          "<tr><td>No ride three times a week</td><td>Home options (PD, home HD); or arrange transport</td></tr>" +
          "<tr><td>No partner at home</td><td><b>PD</b> (home HD needs a partner every session)</td></tr>" +
          "<tr><td>Works full time</td><td><b>CCPD at night</b> or home HD on own schedule</td></tr>" +
          "<tr><td>Small or unclean home, no storage</td><td>In-center HD</td></tr>" +
          "<tr><td>Can't self-manage, wants nurses</td><td>In-center HD</td></tr></table>" },
        { title: "Counseling: the two cases", html:
          "<ul><li><b>Armando</b>, 70, limited health literacy, Spanish-speaking family: <b>professional interpreter</b>, plain language, <b>teach-back</b>; home HD would need a nearby trained partner (his wife, not the daughter 2 hours away)</li><li><b>Dana</b>, stage 4, works from home, wife works full time: use the right words and include her <b>wife</b> as her partner; <b>CCPD</b> fits her job and needs no partner</li></ul>" +
          "<p class=\"ss-note\">Interpreter, teach-back and partner choices are standard teaching.</p>" }
      ],
      test: [
        q("Which modality needs a trained partner for every session?", "Home HD", ["PD", "In-center HD", "Transplant"], "Home HD requires a trained person present.", 0),
        q("Which tool checks understanding in a patient with limited health literacy?", "Teach-back", ["A written pamphlet only", "Yes or no questions", "Medical jargon"], "Teach-back confirms understanding (standard teaching).", 1),
        q("Who should interpret for a patient with limited English?", "A professional medical interpreter", ["A family member who is a nurse", "A child in the family", "Nobody"], "Professional interpreters avoid errors (standard teaching).", 1)
      ],
      apply: [
        q("A man lives alone, has no car and works nights stocking shelves. Which dialysis fits best?", "PD", ["In-center HD", "Home HD", "No dialysis"], "PD needs no partner and no travel.", 0),
        q("A woman with severe arthritis and poor eyesight lives in a small apartment with no storage. Which fits?", "In-center HD", ["CAPD", "Home HD", "CCPD"], "She can't self-manage or store supplies.", 0),
        q("A patient's wife is called his 'friend' by staff during the dialysis visit. What is the right response?", "Use the right terms and include his wife as his partner", ["Ignore it", "Ask the wife to wait outside", "Speak only to the patient's parents"], "Respectful language and partner involvement build trust.", 1),
        q("A Spanish-speaking patient's nurse daughter offers to interpret the dialysis talk. What is best?", "Use a professional interpreter and include the daughter", ["Let the daughter interpret alone", "Speak English slowly", "Skip the talk"], "Professional interpreters avoid role conflict (standard teaching).", 1)
      ]
    },
    /* ------------------------------------------------------------ 9 */
    {
      id: "09-transplant",
      title: "9. Kidney transplant",
      description: "Discuss the process of renal transplantation, the barriers faced by patients and the long-term issues faced by patients receiving a renal transplant.",
      cards: [
        { title: "Getting a kidney", highYield: true, html:
          "<ul><li>Living (must be <b>ABO compatible</b>) or deceased donor (<b>76%</b> of 2025 transplants)</li><li><b>Refer at GFR &lt; 30</b>; wait time starts at <b>GFR &lt; 20 or on dialysis</b></li><li>90-100,000 on the list; median wait <b>about 49 months</b>; <b>Black patients wait longer</b> (about 5 years)</li><li>Contraindications: <b>active infection, active cancer</b>, chronic illness with short life expectancy, <b>active substance abuse</b></li></ul>" },
        { title: "After the transplant", highYield: true, html:
          "<ul><li>Best RRT: <b>3% mortality at 5 years</b></li><li>Kidney goes in the <b>iliac fossa</b> (lower pelvis), easy to biopsy; native kidneys usually stay</li><li>Lasts <b>5-20 years</b>, then back to dialysis</li><li>Lifelong anti-rejection drugs: cyclosporine, <b>mycophenolate (CellCept)</b>; immunosuppression raises <b>cancer</b> and infection risk</li><li>Long-standing CKD can leave <b>tertiary hyperparathyroidism</b> (high Ca, low phosphate)</li></ul>" }
      ],
      test: [
        q("At what GFR should a patient be referred for transplant?", "Under 30", ["Under 90", "Under 60", "Only on dialysis"], "Refer at GFR under 30.", 0),
        q("When does deceased-donor wait time start?", "GFR under 20 or on dialysis", ["At diagnosis of CKD", "GFR under 60", "After 5 years of dialysis"], "Wait time accrues from GFR under 20 or dialysis.", 0),
        q("What is the median adult wait for a kidney?", "About 49 months", ["About 6 months", "About 10 years", "About 2 weeks"], "Just over 4 years.", 0),
        q("Where is a transplanted kidney placed?", "Iliac fossa", ["Original kidney location", "Chest", "Upper abdomen"], "The lower pelvis makes biopsy easy.", 1),
        q("How long does a transplanted kidney usually last?", "5-20 years", ["1 year", "Lifetime always", "50 years"], "Then the patient returns to dialysis.", 1),
        q("What is the generic name of CellCept?", "Mycophenolate", ["Cyclosporine", "Tacrolimus", "Azathioprine"], "CellCept is mycophenolate mofetil.", 1)
      ],
      apply: [
        q("A stage 4 patient with eGFR 24 asks about transplant. What should happen?", "Refer to a transplant center now", ["Wait until dialysis", "Transplant is not possible", "Wait until GFR is 5"], "Referral is due at GFR under 30.", 0),
        q("A transplant candidate uses methamphetamine daily. What does the deck say?", "Active substance abuse is a contraindication", ["Transplant proceeds", "Only living donors are allowed", "It doesn't matter"], "Active substance abuse is a listed contraindication.", 0),
        q("A kidney transplant recipient on CellCept develops skin cancer. What explains the risk?", "Long-term immunosuppression", ["The new kidney", "Dialysis history only", "Sun exposure is impossible"], "Anti-rejection drugs raise cancer risk.", 1),
        q("A father wants to donate a kidney to his son. Which test must match?", "ABO blood type", ["Hair color", "Height", "Cholesterol"], "Living donors must be ABO compatible.", 0)
      ]
    },
    /* ------------------------------------------------------------ 10 */
    {
      id: "10-costs",
      title: "10. Paying for dialysis and transplant",
      description: "Briefly describe the way that the US healthcare system manages dialysis costs and recall which modality of RRT is most and least expensive.",
      cards: [
        { title: "Who pays and what it costs", highYield: true, html:
          "<ul><li>Most people with ESRD get <b>Medicare regardless of age</b>; Medicare pays <b>80%</b>, Medicaid or supplemental insurance the other 20%</li><li>ESRD is &lt; 1% of Medicare patients but <b>7%</b> of its budget ($57.1 billion in 2024)</li><li>Uninsured HD: <b>$500-1500</b> per treatment</li></ul>" +
          "<table><tr><th>Most expensive</th><td><b>HD</b>, about $90,000 a year</td></tr><tr><th>Least expensive</th><td><b>Transplant</b>, $32,000 once plus $25,000 a year</td></tr></table>" }
      ],
      test: [
        q("Which program covers most ESRD patients regardless of age?", "Medicare", ["Medicaid only", "Private insurance only", "Nobody"], "ESRD qualifies people for Medicare.", 0),
        q("What share of costs does Medicare pay for ESRD care?", "80%", ["20%", "50%", "100%"], "The other 20% is Medicaid or supplemental.", 0),
        q("Which RRT is most expensive per year?", "Hemodialysis", ["Transplant", "PD", "No treatment"], "HD costs about $90,000 a year.", 0),
        q("Which RRT is least expensive over time?", "Transplant", ["In-center HD", "Home HD", "CRRT"], "One-time cost plus lower yearly cost.", 0)
      ],
      apply: [
        q("A 45-year-old starts dialysis and asks if he can get Medicare before 65. What is the answer?", "Yes, ESRD qualifies him regardless of age", ["No, only at 65", "Only if he is disabled for 10 years", "Only for transplant"], "Most ESRD patients qualify for Medicare at any age.", 0),
        q("A health system wants to lower long-term ESRD costs. Which modality should it promote when possible?", "Transplant", ["In-center HD", "Catheter-based HD", "Hospital-only dialysis"], "Transplant is least expensive over time.", 0)
      ]
    },
    /* ------------------------------------------------------------ 11 */
    {
      id: "11-no-dialysis-and-comfort-care",
      title: "11-12. Choosing no dialysis, palliative care and hospice",
      description: "Recall that choosing not to engage in dialysis is an option for patients with ESRD. Describe the responsibilities of the treating clinician to determine if the patient is able to make this choice and the events that will occur if the patient chooses not to have RRT. Summarize the role of palliative care and hospice in the management of these patients and list the treatments that would be used for continued comfort care.",
      cards: [
        { title: "No dialysis is a real option", highYield: true, html:
          "<ul><li>The decision follows a discussion of <b>all RRT options</b>, benefits and drawbacks with the patient or <b>medical decision maker</b></li><li>If the patient has <b>capacity</b> (understands the consequences), we <b>must respect</b> the choice</li><li>Without RRT, patients who need it die <b>within days</b></li></ul>" },
        { title: "Comfort care", highYield: true, html:
          "<ul><li><b>Stop</b> some medications and lab draws</li><li><b>Hydration is okay</b></li><li>Refer to <b>hospice</b> for patient and family; hospice gives medicines to ease dying and pain</li><li>Comfort treatments (standard teaching): opioids for pain and dyspnea, antiemetics for nausea, treatment of itching, and lorazepam or haloperidol for agitation</li></ul>" }
      ],
      test: [
        q("What must the clinician confirm before respecting a refusal of dialysis?", "The patient has decision-making capacity", ["The family agrees", "The patient is over 80", "Insurance won't pay"], "A capable patient's choice must be respected.", 0),
        q("How soon do patients who need RRT and decline it usually die?", "Within days", ["Within 5 years", "Never", "Within 10 years"], "The deck says within days.", 0),
        q("Which is part of comfort care when dialysis is declined?", "Stopping some medications and lab draws", ["Daily labs", "Starting new statins", "Surgery for access"], "Comfort care drops burdensome care.", 1),
        q("Who supports the patient and family when dialysis is declined?", "Hospice", ["The transplant center", "The vascular surgeon", "Nobody"], "Hospice eases dying and pain.", 1)
      ],
      apply: [
        q("A 90-year-old with ESRD and full capacity declines dialysis after a full discussion. What do you do?", "Respect the choice and refer to hospice", ["Start dialysis anyway", "Ask a judge", "Discharge with no plan"], "A capable patient's choice must be respected.", 0),
        q("A patient with advanced dementia and ESRD can't weigh the options. Who should be part of the decision?", "The medical decision maker", ["Only the nurse", "Nobody", "The insurance company"], "The talk is held with the medical decision maker.", 0),
        q("A hospice patient who declined dialysis is short of breath and anxious. Which comfort measure fits?", "Low-dose opioid for dyspnea", ["Emergency dialysis", "Daily chest x-rays", "IV antibiotics only"], "Opioids ease dyspnea in comfort care (standard teaching).", 1)
      ]
    },
    /* ------------------------------------------------------------ 12 */
    {
      id: "12-uremia-heart",
      title: "13. Uremia and the heart",
      description: "Summarize the effects of uremia on the cardiovascular system in terms of hypertension, CAD, cardiac valvular disease, CHF, and pericardial disease. Recognize the treatment strategies that have previously been explored in the cardiovascular module as they pertain to these disorders.",
      cards: [
        { title: "Why the heart suffers", highYield: true, html:
          "<ul><li><b>3.5×</b> CVD mortality; CAD causes or contributes to <b>&gt; 50%</b> of CKD deaths</li><li><b>CAD</b>: inflammation, high triglycerides, vascular stress; fast and <b>recurrent stenosis</b>; plus our reluctance to work up these patients</li><li><b>Valves and pericardium</b>: <b>metastatic calcification</b> from secondary HPT</li><li><b>Anemia</b> raises workload; <b>HD</b> adds stress</li><li><b>HTN</b>: goal ≤ 130/80, ACEi/ARB, 2-3 drugs</li></ul>" },
        { title: "HF and pericarditis", highYield: true, html:
          "<table><tr><th>HF causes</th><td>Uremic enzyme dysfunction, CAD, <b>LVH</b>, <b>fluid overload</b>, anemia, <b>AV shunt</b> of a fistula or graft</td></tr>" +
          "<tr><th>HF treatment</th><td><b>ACEi/ARB + diuretics</b>; check <b>K and Cr</b> after changes; <b>higher diuretic doses</b>; watch renally cleared drugs; ESRD needs dialysis</td></tr>" +
          "<tr><th>Pericarditis</th><td>Toxins inflame the pericardium: overload, <b>pleuritic positional chest pain</b>, fever, <b>friction rub</b>; urgent dialysis (standard teaching)</td></tr></table>" }
      ],
      test: [
        q("How much higher is CVD mortality in uremic patients?", "3.5 times", ["Equal", "1.1 times", "50 times"], "The deck gives 3.5×.", 0),
        q("What causes valve calcification in CKD?", "Secondary hyperparathyroidism", ["Hypokalemia", "Low phosphate", "ESA therapy"], "High PTH and phosphate calcify valves.", 0),
        q("Which access feature adds to HF in CKD?", "The AV shunt", ["The PD catheter", "The dialysate", "Phosphate binders"], "A shunt raises cardiac output demand.", 1),
        q("What must be checked after starting an ACEi in CKD?", "Potassium and creatinine", ["Lipase", "TSH", "Ferritin"], "ACEi can raise K and creatinine.", 1),
        q("Which sign points to uremic pericarditis?", "Friction rub", ["S3 alone", "Carotid bruit", "Opening snap"], "Inflamed pericardium makes a rub.", 1)
      ],
      apply: [
        q("A stage 4 CKD patient with HF stays edematous on furosemide 40 mg daily. What does the deck suggest?", "Higher diuretic doses", ["Stop the diuretic", "Add NSAIDs", "Restrict protein only"], "CKD needs higher diuretic doses for the same effect.", 1),
        q("An ESRD patient has fever, pleuritic chest pain and a rub. What is the treatment priority?", "Dialysis for uremic pericarditis", ["Thrombolytics", "Cardiac cath", "Antibiotics only"], "Uremic pericarditis is an indication for dialysis (standard teaching).", 1),
        q("A dialysis patient's echo shows calcified mitral and aortic valves. What is the likely cause?", "Secondary hyperparathyroidism", ["Rheumatic fever", "Endocarditis", "Congenital bicuspid valve"], "Metastatic calcification from SHPT affects valves.", 0)
      ]
    },
    /* ------------------------------------------------------------ 13 */
    {
      id: "13-uremia-nervous-system",
      title: "14. Uremia and the nervous system",
      description: "Describe the effects of uremia on the central and peripheral nervous system.",
      cards: [
        { title: "Early, late and peripheral", highYield: true, html:
          "<table><tr><th>Early CNS</th><td>Cognitive decline, memory problems, <b>insomnia</b>, <b>decreased DTRs and vibration sense</b> (falls)</td></tr>" +
          "<tr><th>Late CNS</th><td>Irritability, <b>asterixis</b>, lethargy, <b>encephalopathy</b>, <b>seizures</b></td></tr>" +
          "<tr><th>Peripheral</th><td><b>Stocking-glove</b> paresthesias, <b>restless legs</b>, <b>foot drop</b></td></tr>" +
          "<tr><th>Autonomic</th><td>May be present</td></tr></table>" }
      ],
      test: [
        q("Which is an early CNS effect of uremia?", "Insomnia and memory problems", ["Seizures", "Coma", "Frank encephalopathy"], "Sleep and memory problems come early.", 0),
        q("Which is a late CNS effect of uremia?", "Seizures", ["Mild insomnia", "Reduced vibration sense", "Mild memory loss"], "Seizures come late.", 0),
        q("What pattern does uremic neuropathy follow?", "Stocking-glove", ["Dermatomal", "Facial", "Proximal"], "Longest nerves are hit first.", 0),
        q("Why do early uremic patients fall?", "Reduced reflexes and vibration sense", ["Seizures", "Low calcium", "Vertigo from dialysis"], "Lost position sense causes disequilibrium.", 0)
      ],
      apply: [
        q("A stage 5 patient not yet on dialysis is confused with asterixis. What is the diagnosis?", "Uremic encephalopathy", ["Stroke", "Wernicke encephalopathy", "Hepatic encephalopathy only"], "Encephalopathy is a late uremic effect and an indication for dialysis.", 0),
        q("A CKD patient can't sleep because of a creepy urge to move his legs at night. What is this?", "Restless legs from uremic neuropathy", ["Gout", "DVT", "Claudication"], "Restless legs is on the deck's neuropathy list.", 0),
        q("A CKD patient has numbness of both feet and fingers. What is the cause?", "Uremic peripheral neuropathy", ["Carpal tunnel only", "Stroke", "B12 excess"], "Stocking-glove paresthesias are uremic neuropathy.", 0)
      ]
    },
    /* ------------------------------------------------------------ 14 */
    {
      id: "14-uremia-gi-skin",
      title: "15. Uremia: GI and skin",
      description: "Review the most common GI and dermatologic symptoms of uremia.",
      cards: [
        { title: "GI", highYield: true, html:
          "<ul><li>Hit <b>early and often</b></li><li><b>Metallic taste</b>, nausea, anorexia</li><li>Weight loss: low intake plus catabolism</li><li><b>Gastritis and PUD</b></li><li><b>GI bleeding</b>: ulcers plus <b>platelet dysfunction</b></li></ul>" },
        { title: "Skin", highYield: true, html:
          "<ul><li><b>Yellowish</b> skin</li><li><b>Pruritus</b>, often severe, with excoriation wounds</li><li>Nails: <b>brown distal nail bed</b>, splinter hemorrhages, or pale</li><li>Easy bruising</li></ul>" }
      ],
      test: [
        q("Which GI symptom of uremia is classic?", "Metallic taste", ["Bloody diarrhea", "Dysphagia", "Jaundice"], "Metallic taste comes with nausea and anorexia.", 0),
        q("Why do uremic patients bleed from ulcers so easily?", "Platelet dysfunction", ["Low platelet count below 10,000", "Vitamin K excess", "Hemophilia"], "Uremic platelets don't stick well.", 0),
        q("Which skin symptom of uremia causes wounds?", "Severe pruritus", ["Hair loss", "Acne", "Sweating"], "Scratching causes excoriations.", 1),
        q("Which nail finding is seen in ESRD?", "Brown distal nail bed", ["Spoon nails only", "Clubbing", "Beau lines only"], "The deck lists brown distal nail beds.", 1)
      ],
      apply: [
        q("A dialysis patient has coffee-ground emesis and a normal platelet count. Which two uremic problems explain it?", "Gastritis or PUD plus platelet dysfunction", ["Varices and thrombocytosis", "Cancer and vitamin K excess", "Mallory-Weiss only"], "Ulcers bleed and uremic platelets don't clot well.", 0),
        q("An ESRD patient has yellowish skin with deep scratch marks all over. What is the cause?", "Uremic pruritus", ["Scabies", "Hepatitis", "Contact dermatitis"], "Itching and yellow skin are uremic skin changes.", 1)
      ]
    },
    /* ------------------------------------------------------------ 15 */
    {
      id: "15-nsf",
      title: "16. Nephrogenic systemic fibrosis",
      description: "Describe the pathophysiology, exam findings and strategies to prevent nephrogenic systemic fibrosis.",
      cards: [
        { title: "NSF", highYield: true, html:
          "<table><tr><th>Cause</th><td><b>Gadolinium</b> MRI contrast in CKD abnormally activates <b>fibroblasts and macrophages</b></td></tr>" +
          "<tr><th>Looks like</th><td><b>Symmetric, bilateral, indurated</b> papules, plaques or nodules; start at <b>ankles, legs, feet, hands</b> and move <b>proximally</b>; <b>head spared</b>; preceded by edema, mistaken for <b>cellulitis</b>; contractures</td></tr>" +
          "<tr><th>Deeper</th><td>Muscle, fascia, lungs, heart (so \"systemic\")</td></tr>" +
          "<tr><th>Timing</th><td>Weeks to months after exposure</td></tr>" +
          "<tr><th>Diagnosis</th><td><b>Skin biopsy</b></td></tr>" +
          "<tr><th>Treatment</th><td><b>None known</b>; chronic, unremitting</td></tr>" +
          "<tr><th>Prevention</th><td><b>Avoid gadolinium at GFR &lt; 30-44</b>; some agents are safer; eGFR needs a stable creatinine</td></tr></table>" }
      ],
      test: [
        q("Which contrast causes NSF?", "Gadolinium", ["Iodinated contrast", "Barium", "Technetium"], "NSF follows gadolinium in CKD.", 0),
        q("Where do NSF lesions start?", "Ankles, legs, feet and hands", ["Face and scalp", "Trunk", "Groin only"], "They start distally.", 0),
        q("How is NSF diagnosed?", "Skin biopsy", ["Blood test", "MRI", "Urinalysis"], "Biopsy confirms it.", 0),
        q("What is the treatment for NSF?", "No known treatment", ["Steroids", "Antibiotics", "Dialysis cures it"], "Prevention is everything.", 0),
        q("Below what GFR should gadolinium be avoided?", "About 30-44", ["90", "60", "5"], "The deck gives under 30-44.", 0)
      ],
      apply: [
        q("A dialysis patient has thick, hard plaques on both shins 6 weeks after a contrast MRI. Her face is spared. What is it?", "NSF", ["Scleroderma", "Cellulitis", "Pretibial myxedema"], "Symmetric distal induration after gadolinium in CKD is NSF.", 0),
        q("A patient with eGFR 25 needs imaging of a liver lesion. What is the best approach?", "Avoid gadolinium if possible", ["Use double-dose gadolinium", "Gadolinium is always safe", "Skip imaging forever"], "Gadolinium in low GFR risks NSF.", 0),
        q("A CKD patient's legs are swollen and red after an MRI and she was started on antibiotics with no improvement. What should be considered?", "Early NSF", ["Allergic rash", "DVT only", "Normal post-MRI change"], "NSF begins with edema and mimics cellulitis.", 0)
      ]
    },
    /* ------------------------------------------------------------ 16 */
    {
      id: "16-anemia-bleeding-esas",
      title: "17-18. Anemia, bleeding and ESAs",
      description: "Discuss the effect of uremia on hematopoiesis and describe why uremic patients frequently develop coagulopathies. Review the treatment of anemia in patients with CKD including target hemoglobin levels and recall the role in therapy and black box warnings/ adverse effects of the ESAs. Recall the brand and generic names of the two ESAs in common use.",
      cards: [
        { title: "Why CKD patients are anemic", highYield: true, html:
          "<ul><li><b>Low EPO</b> from the failing kidney</li><li><b>High hepcidin</b> (inflammation, poor renal clearance): traps iron in macrophages, blocks gut iron absorption, causes EPO resistance</li><li><b>True iron deficiency</b> (blood loss)</li><li><b>Cytokines</b> suppress the marrow; <b>uremic inhibitors</b></li><li><b>Shortened RBC lifespan</b></li></ul>" +
          "<div class=\"callout\">Three anemias: EPO deficiency, iron deficiency, anemia of chronic disease (standard teaching).</div>" },
        { title: "ESAs: brand and generic", highYield: true, html:
          "<table><tr><th>Generic</th><th>Brand</th></tr><tr><td><b>Epoetin alfa</b></td><td><b>Epogen, Procrit</b></td></tr><tr><td><b>Darbepoetin alfa</b></td><td><b>Aranesp</b></td></tr></table>" +
          "<ul><li>Start when <b>Hgb &lt; 10</b> after excluding other causes</li><li>Cut the dose to keep <b>Hgb &lt; 11</b> (thrombosis)</li><li>50-100 units/kg <b>3× weekly IV</b> (preferred) or SQ, often at the end of HD</li><li>Hgb weekly; iron studies before and during; give <b>iron</b> (ESAs use iron fast; iron lowers ESA resistance)</li></ul>" },
        { title: "ESA boxed warnings and side effects", highYield: true, html:
          "<table><tr><th>BBW 1</th><td>Targeting <b>Hgb ≥ 11</b>: more <b>death, serious CV events, stroke</b>; use the lowest dose that avoids transfusion; raise Hgb slowly</td></tr>" +
          "<tr><th>BBW 2</th><td>Cancer: <b>progression or recurrence</b>, shorter survival</td></tr>" +
          "<tr><th>Adverse</th><td><b>Raise BP</b> (contraindicated in <b>hypertensive urgency</b> until controlled); <b>seizures</b></td></tr></table>" },
        { title: "Uremic bleeding", html:
          "<p>Bleeding is from <b>platelet dysfunction</b> (poor adhesion and aggregation from <b>high BUN</b>), not thrombocytopenia; platelet counts fall only mildly.</p>" }
      ],
      test: [
        q("What is the generic name of Epogen and Procrit?", "Epoetin alfa", ["Darbepoetin alfa", "Filgrastim", "Iron sucrose"], "Epogen and Procrit are epoetin alfa.", 1),
        q("What is the brand name of darbepoetin alfa?", "Aranesp", ["Epogen", "Procrit", "Neupogen"], "Darbepoetin is Aranesp.", 1),
        q("Below what hemoglobin is an ESA started in CKD?", "10 g/dL", ["13 g/dL", "8 g/dL", "15 g/dL"], "ESAs start under 10.", 1),
        q("ESA dose is reduced to keep Hgb below what?", "11 g/dL", ["15 g/dL", "9 g/dL", "13 g/dL"], "Higher targets raise thrombosis risk.", 1),
        q("What does the ESA boxed warning say about high Hgb targets?", "More death, CV events and stroke", ["Better survival", "Less stroke", "No risk"], "Targeting 11 or more raised these risks.", 2),
        q("Which BP situation is a contraindication to starting an ESA?", "Uncontrolled hypertensive urgency", ["Controlled hypertension", "Low BP", "Normal BP"], "ESAs raise BP.", 2),
        q("What causes bleeding in uremia?", "Platelet dysfunction from high BUN", ["Severe thrombocytopenia", "Factor VIII deficiency", "Vitamin K excess"], "Urea impairs platelet function.", 3),
        q("Why do CKD patients absorb oral iron poorly?", "High hepcidin", ["Low stomach acid only", "Too much EPO", "High vitamin D"], "Hepcidin blocks gut iron absorption.", 0)
      ],
      apply: [
        q("An HD patient has Hgb 8.9 and iron studies show low ferritin and saturation. What should come with the ESA?", "IV iron", ["No iron", "Vitamin K", "Blood thinner"], "Iron deficiency causes ESA resistance.", 1),
        q("A patient on epoetin alfa (Procrit) has Hgb 11.6. What do you do?", "Lower the dose", ["Raise the dose", "Add Aranesp", "Keep going to 14"], "Keep Hgb under 11 per the boxed warning.", 2),
        q("A CKD patient with active lung cancer has Hgb 9. What must be weighed before an ESA?", "Risk of tumor progression and shorter survival", ["Risk of hair loss", "Risk of low BP", "No added risk"], "ESAs carry a cancer boxed warning.", 2),
        q("A patient's BP is 200/120 with no organ damage, and his Hgb is 9.4. What about the ESA?", "Hold it until BP is controlled", ["Start at a high dose", "Give it with a transfusion", "Start Aranesp instead"], "ESAs are contraindicated in hypertensive urgency.", 2),
        q("A uremic patient oozes for hours after a dental extraction with platelets 140,000. Why?", "Uremic platelet dysfunction", ["Thrombocytopenia", "Hemophilia A", "Warfarin"], "The count is fine but urea impairs function.", 3)
      ]
    },
    /* ------------------------------------------------------------ 17 */
    {
      id: "17-shpt-renal-osteodystrophy",
      title: "19. Secondary hyperparathyroidism and renal osteodystrophy",
      description: "Detail the pathophysiology, symptoms, signs, treatment and prevention of secondary hyperparathyroidism and renal osteodystrophy.",
      cards: [
        { title: "How SHPT happens", highYield: true, html:
          "<ol class=\"concept-chain\"><li>Kidney excretes <b>calcium instead of phosphate</b>: <b>phosphate ↑, calcium ↓</b></li><li>Kidney makes too little <b>calcitriol</b>: gut calcium absorption ↓</li><li>Low Ca + high phosphate → <b>PTH ↑</b>; PTH pulls calcium from <b>bone</b></li><li>Constant stimulation → <b>hyperplastic parathyroids</b> that still can't keep up</li></ol>" +
          "<p>Labs: <b>low Ca</b> (correct for albumin), low ionized Ca, <b>high PTH</b>, <b>phosphate &gt; 5.5</b>.</p>" },
        { title: "Renal osteodystrophy", highYield: true, html:
          "<ul><li><b>Bone pain</b> and <b>osteomalacia</b></li><li><b>Spontaneous fractures</b> (adynamic bone disease, low turnover)</li><li><b>Muscle weakness</b></li><li><b>Metastatic calcification</b> of valves and vessels</li><li>Weaker immune system</li></ul>" },
        { title: "Step-up treatment", highYield: true, html:
          "<ol><li><b>Low-phosphate diet</b> from late stage IIIb (cola, beer, milk, cheese, cocoa, oysters, organ meats, sardines, pizza, chocolate; Greek yogurt okay)</li><li><b>Phosphate binders</b> with meals</li><li><b>Vitamin D</b>: Rayaldee (stage 3-4), calcitriol, doxercalciferol, paricalcitol</li><li><b>Cinacalcet (Sensipar)</b> for HD patients with persistent SHPT</li><li><b>Surgery</b>: remove 3½ glands, or total with forearm autotransplant</li></ol>" },
        { title: "Tertiary HPT and hungry bones", highYield: true, html:
          "<table><tr><th>Tertiary HPT</th><td><b>After transplant</b>: glands keep making PTH on their own → <b>high Ca, low phosphate</b>, diffuse calcification; <b>surgery only</b></td></tr>" +
          "<tr><th>Hungry bones</th><td>After parathyroidectomy, resorption stops but formation continues <b>7-10 days</b> → recurrent <b>hypocalcemia</b>: perioral tingling, cramps, tetany, Chvostek and Trousseau signs, long QT, seizures (standard teaching)</td></tr></table>" }
      ],
      test: [
        q("Which lab pattern fits secondary HPT of CKD?", "Low calcium, high phosphate, high PTH", ["High calcium, low phosphate, high PTH", "Low calcium, low phosphate, low PTH", "Normal everything"], "Low Ca and high phosphate drive PTH.", 0),
        q("Above what phosphate level is hyperphosphatemia defined in SHPT?", "5.5", ["2.5", "3.5", "10"], "The deck uses 5.5.", 0),
        q("Why does gut calcium absorption fall in CKD?", "The kidney makes too little active vitamin D", ["Too much PTH", "Phosphate binders", "High stomach acid"], "Calcitriol is made in the kidney.", 0),
        q("What causes spontaneous fractures in renal osteodystrophy?", "Adynamic (low turnover) bone", ["Too much bone formation", "Hypercalcemia", "Excess vitamin D"], "Bone loses its turnover.", 1),
        q("What is the lab pattern of tertiary HPT?", "High calcium, low phosphate, high PTH", ["Low calcium, high phosphate", "Low PTH", "Normal calcium, low PTH"], "Autonomous PTH after transplant raises calcium.", 3),
        q("How long does the hypocalcemia of hungry bones usually last?", "7-10 days", ["1 hour", "6 months", "Lifelong"], "Bone formation continues 7-10 days.", 3),
        q("How many glands are removed in a partial parathyroidectomy for SHPT?", "3½", ["1", "2", "4 with nothing left"], "Half a gland is left behind.", 2)
      ],
      apply: [
        q("A stage 4 patient has Ca 7.8 (albumin normal), phosphate 6.4 and PTH 480. What is the diagnosis?", "Secondary hyperparathyroidism", ["Primary hyperparathyroidism", "Tertiary hyperparathyroidism", "Hypoparathyroidism"], "Low Ca, high phosphate and high PTH in CKD is SHPT.", 0),
        q("Three years after a kidney transplant, a patient has Ca 11.8, low phosphate and high PTH off all calcium. What is the treatment?", "Parathyroidectomy", ["More calcium", "Cinacalcet forever", "Dialysis"], "Tertiary HPT is treated only with surgery.", 3),
        q("The day after parathyroidectomy for severe SHPT, a patient's fingers cramp when a BP cuff is inflated. What is happening?", "Hungry bones hypocalcemia", ["Tertiary HPT", "Hypercalcemic crisis", "Thyroid storm"], "Trousseau sign signals hypocalcemia (standard teaching).", 3),
        q("A dialysis patient drinks 2 L of cola a day and has phosphate 7.5. What is the first advice?", "Cut phosphate-rich drinks like cola", ["Drink more milk", "Start a calcium supplement at bedtime", "Nothing"], "Diet restriction comes first.", 2)
      ]
    },
    /* ------------------------------------------------------------ 18 */
    {
      id: "18-shpt-drugs",
      title: "20-21. SHPT drugs: brand, generic, mechanism and place in therapy",
      description: "Recall the treatment of a patient with secondary hyperparathyroidism and recall the mechanism of action and place in therapy for each of the following medications: Rayaldee, Phos-lo, Renvela/Renagel, Lanthanum, Rocaltrol, Zemplar, and Sensipar. Know the following medications by trade and generic names: Phos-lo, Renvela/Renagel, Lanthanum, Rocaltrol, and Sensipar.",
      cards: [
        { title: "Phosphate binders", highYield: true, html:
          "<p>Taken <b>with meals</b>; bind dietary phosphate in the gut so it passes out unabsorbed. Used when phosphate stays high despite diet.</p>" +
          "<table><tr><th>Brand</th><th>Generic</th><th>Notes</th></tr>" +
          "<tr><td><b>PhosLo</b> (Eliphos, Phoslyra, Calphron)</td><td><b>Calcium acetate</b></td><td><b>Contains calcium</b>; 667 mg three times daily with meals</td></tr>" +
          "<tr><td><b>Renvela, Renagel</b></td><td><b>Sevelamer</b></td><td>Non-calcium</td></tr>" +
          "<tr><td><b>Fosrenol</b></td><td><b>Lanthanum</b></td><td>Non-calcium; <b>chewable, crushable</b></td></tr>" +
          "<tr><td>Velphoro</td><td>Sucroferric oxyhydroxide</td><td>Non-calcium</td></tr></table>" +
          "<div class=\"callout\">High calcium or vascular calcification: pick a non-calcium binder (standard teaching).</div>" },
        { title: "Vitamin D drugs", highYield: true, html:
          "<table><tr><th>Brand</th><th>Generic</th><th>Mechanism / place</th></tr>" +
          "<tr><td><b>Rayaldee</b></td><td><b>Calcifediol</b></td><td>Extended-release <b>vitamin D3 prohormone</b>; raises vitamin D, lowers PTH; <b>CKD 3-4 only, not ESRD</b></td></tr>" +
          "<tr><td><b>Rocaltrol</b></td><td><b>Calcitriol</b></td><td><b>Active</b> vitamin D; oral or IV</td></tr>" +
          "<tr><td>Hectorol</td><td>Doxercalciferol</td><td>Synthetic; <b>activated by the liver</b>; oral or IV</td></tr>" +
          "<tr><td><b>Zemplar</b></td><td><b>Paricalcitol</b></td><td>Synthetic; <b>parathyroid-selective</b>, less gut and bone effect; IV or oral</td></tr></table>" },
        { title: "Cinacalcet (Sensipar)", highYield: true, html:
          "<ul><li><b>Calcimimetic</b>: makes the parathyroid <b>calcium-sensing receptor</b> more sensitive, so PTH falls</li><li>Place: <b>HD patients with persistent SHPT</b> despite binders and vitamin D</li><li>Next step if it fails: parathyroidectomy</li></ul>" }
      ],
      test: [
        q("What is the generic name of PhosLo?", "Calcium acetate", ["Sevelamer", "Lanthanum", "Calcitriol"], "PhosLo is calcium acetate.", 0),
        q("What is the generic name of Renvela and Renagel?", "Sevelamer", ["Calcium acetate", "Cinacalcet", "Paricalcitol"], "Both are sevelamer.", 0),
        q("What is the brand name of lanthanum?", "Fosrenol", ["Renvela", "Sensipar", "Zemplar"], "Lanthanum is Fosrenol.", 0),
        q("What is the generic name of Rocaltrol?", "Calcitriol", ["Calcifediol", "Cinacalcet", "Doxercalciferol"], "Rocaltrol is calcitriol.", 1),
        q("What is the generic name of Sensipar?", "Cinacalcet", ["Calcitriol", "Sevelamer", "Paricalcitol"], "Sensipar is cinacalcet.", 2),
        q("What is the generic name of Zemplar?", "Paricalcitol", ["Calcitriol", "Doxercalciferol", "Calcifediol"], "Zemplar is paricalcitol.", 1),
        q("What is the generic name of Rayaldee?", "Calcifediol", ["Calcitriol", "Paricalcitol", "Cinacalcet"], "Rayaldee is extended-release calcifediol.", 1),
        q("How do phosphate binders work?", "They bind dietary phosphate in the gut", ["They increase urine phosphate", "They block PTH", "They activate vitamin D"], "Bound phosphate leaves in the stool.", 0),
        q("How does cinacalcet (Sensipar) lower PTH?", "It sensitizes the parathyroid calcium receptor", ["It binds phosphate", "It is active vitamin D", "It destroys the gland"], "A calcimimetic makes the gland sense more calcium.", 2),
        q("Which vitamin D drug is selective for the parathyroid?", "Paricalcitol (Zemplar)", ["Calcitriol (Rocaltrol)", "Calcifediol (Rayaldee)", "Doxercalciferol (Hectorol)"], "Zemplar has less gut and bone effect.", 1),
        q("Which phosphate binder contains calcium?", "Calcium acetate (PhosLo)", ["Sevelamer (Renvela)", "Lanthanum (Fosrenol)", "Sucroferric oxyhydroxide (Velphoro)"], "PhosLo is calcium-based.", 0)
      ],
      apply: [
        q("A dialysis patient has phosphate 7.0 and calcium 10.4. Which binder is best?", "Sevelamer (Renvela)", ["Calcium acetate (PhosLo)", "Calcium carbonate", "Calcitriol (Rocaltrol)"], "A high calcium calls for a non-calcium binder (standard teaching).", 0),
        q("A stage 3b CKD patient has low vitamin D and rising PTH. Which drug is approved for this stage?", "Calcifediol (Rayaldee)", ["Cinacalcet (Sensipar)", "Lanthanum (Fosrenol)", "Epoetin alfa (Epogen)"], "Rayaldee is for CKD 3-4, not ESRD.", 1),
        q("An HD patient's PTH stays high on sevelamer and calcitriol. What is added next?", "Cinacalcet (Sensipar)", ["Calcifediol (Rayaldee)", "More calcium", "Darbepoetin (Aranesp)"], "Sensipar is for persistent SHPT on HD.", 2),
        q("A patient on hemodialysis is on Rayaldee from her stage 4 days. What should change?", "Switch to an active vitamin D like calcitriol (Rocaltrol)", ["Double the Rayaldee", "Add a second Rayaldee", "Nothing"], "Rayaldee is not for ESRD.", 1),
        q("A patient who can't swallow big pills needs a phosphate binder. Which one?", "Lanthanum (Fosrenol), chewable", ["Sevelamer (Renagel) tablets", "Cinacalcet (Sensipar)", "Calcitriol (Rocaltrol)"], "Fosrenol can be chewed or crushed.", 0),
        q("A patient asks when to take her PhosLo. What do you tell her?", "With each meal", ["At bedtime", "On an empty stomach", "Once a week"], "Binders must meet the food phosphate in the gut.", 0)
      ]
    }
  ];
})();
