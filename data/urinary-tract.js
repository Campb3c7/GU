/* GU Infections: UTI and Pyelonephritis (Raaf; Fri 12/4). Learn/Test/Apply by objective, from the deck
   (source-material/text/gu-infections.md) and the UTI pharmacology handout (source-material/docs/uti-pharmacology.docx).
   Every drug is named by generic AND brand. Anything not in the sources is marked "(standard teaching)".
   q(prompt, answer, [3 wrong], why, card) builds a question with the answer first; app.js shuffles choices.
   Objective ids are progress keys: never rename. Only append questions. */
(function () {
  "use strict";
  function q(prompt, answer, wrong, why, card) {
    var o = { prompt: prompt, choices: [answer].concat(wrong), correct: 0, explanation: why };
    if (card != null) o.card = card;
    return o;
  }
  window.GU_OBJECTIVES = window.GU_OBJECTIVES || {};
  window.GU_OBJECTIVES["urinary-tract"] = [
    /* ------------------------------------------------------------ 1 */
    {
      id: "01-risk-factors-pathogens-asb",
      title: "1. Risk factors, pathogens and asymptomatic bacteriuria",
      description: "Recall risk factors known to increase the likelihood of developing a UTI. Name the most common pathogen that has been found to cause UTIs. Recognize the definition of asymptomatic bacteriuria, and the populations who require screening and treatment for it.",
      cards: [
        { title: "Who gets UTIs", highYield: true, html:
          "<p>Most UTIs = <b>perineal/rectal flora ascending the urethra</b>. Young women outnumber men <b>35:1</b>; the gap is <b>2:1 by age 66</b> (BPH, instrumentation).</p>" +
          "<table><tr><th>Behavioral</th><td>Sex 3×/week or more, new partner, <b>diaphragm and spermicide</b></td></tr>" +
          "<tr><th>Patient</th><td>Female, <b>diabetes</b>, postmenopause, impaired emptying (neurogenic bladder, prolapse, BPH), incontinence, obstruction (stone, prostate), <b>pregnancy</b></td></tr></table>" },
        { title: "Pathogens", highYield: true, html:
          "<p><b>E. coli</b> is the most common, about <b>75%</b>. Others: Staphylococcus, Klebsiella, Proteus, Enterobacter, Pseudomonas.</p>" },
        { title: "Asymptomatic bacteriuria", highYield: true, html:
          "<p><b>&gt;10<sup>5</sup> CFU/mL without symptoms</b>. Common: 10% pregnant women, 50% women in nursing homes, <b>100% with a catheter &gt;1 month</b>.</p>" +
          "<p><b>Screen and treat only</b>: 1 <b>pregnant women</b> (culture once early; untreated, up to 40% become symptomatic and 30% of those get pyelonephritis), 2 patients before <b>invasive urologic procedures</b>. Everyone else, including catheter patients: <b>don't screen or treat</b>.</p>" }
      ],
      test: [
        q("What is the most common UTI pathogen?", "E. coli", ["Proteus", "Pseudomonas", "Staphylococcus"], "It causes about 75% of UTIs.", 1),
        q("What defines asymptomatic bacteriuria?", "Over 10^5 CFU/mL without symptoms", ["Pyuria with dysuria", "Any bacteria with fever", "Hematuria without bacteria"], "UTI-level growth but no symptoms.", 2),
        q("Which two groups are screened and treated for asymptomatic bacteriuria?", "Pregnant women and patients before urologic procedures", ["All women over 65 and diabetics", "Catheter patients and nursing home residents", "Men and children"], "Only these two benefit.", 2),
        q("Which contraceptive raises UTI risk?", "Diaphragm with spermicide", ["Oral pills", "Vasectomy", "Hormonal implant"], "It alters flora and obstructs flow.", 0),
        q("How do most UTIs begin?", "Ascending perineal flora", ["Hematogenous spread", "Lymphatic spread", "Inhaled bacteria"], "Bacteria climb the urethra.", 0),
        q("What share of patients with a catheter over a month have bacteriuria?", "100%", ["10%", "40%", "50%"], "Long-term catheters are always colonized.", 2)
      ],
      apply: [
        q("A 70-year-old woman in a nursing home has a positive urine culture on routine labs and no symptoms. What do you do?", "No treatment", ["Nitrofurantoin (Macrobid) 5 days", "Ciprofloxacin (Cipro) 3 days", "Admit for IV therapy"], "Asymptomatic bacteriuria isn't treated here.", 2),
        q("A man is going for a cystoscopy with biopsy. His screening culture grows E. coli and he feels fine. What do you do?", "Treat before the procedure", ["Ignore it", "Cancel the procedure forever", "Treat only if fever develops"], "Invasive urologic procedures are a treat group.", 2),
        q("A young woman gets UTIs after starting a new relationship with frequent sex. Which risk is this?", "Behavioral: frequent intercourse and new partner", ["Anatomic obstruction", "Diabetes", "Immunosuppression"], "These are listed behavioral risks.", 0),
        q("A man with BPH has his first UTI at 68. Why is his risk higher than at 30?", "Prostatic hypertrophy impairs emptying", ["Testosterone rises", "His urethra shortens", "He drinks more water"], "BPH narrows the gender gap.", 0)
      ]
    },
    /* ------------------------------------------------------------ 2 */
    {
      id: "02-uncomplicated-vs-complicated",
      title: "2. Uncomplicated versus complicated UTI, upper versus lower",
      description: "Describe the differences between uncomplicated and complicated adult UTI. Describe the different signs and symptoms associated with upper tract and lower tract adult UTIs.",
      cards: [
        { title: "Simple versus complicated", highYield: true, html:
          "<table><tr><th></th><th>Uncomplicated (simple cystitis)</th><th>Complicated (incl. pyelonephritis)</th></tr>" +
          "<tr><th>Where</th><td><b>Confined to the bladder</b></td><td><b>Beyond the bladder</b></td></tr>" +
          "<tr><th>Symptoms</th><td>Dysuria, frequency, urgency, hesitancy, suprapubic pain, ± gross hematuria; afebrile</td><td>Fever (&gt;99.9°F), chills, rigors, marked fatigue/malaise, <b>flank pain/CVA tenderness</b>, N/V, <b>pelvic or perineal pain in males</b>; cystitis symptoms may be absent</td></tr>" +
          "<tr><th>Culture</th><td>Not required</td><td><b>Required</b></td></tr></table>" +
          "<p>It's about <b>where</b> the infection is: a diabetic, a man or an older adult with no systemic signs has a simple UTI.</p>" },
        { title: "Risk factors for complicated UTI", html:
          "<p>Neonates, pregnancy, abnormal anatomy or function (prolapse, spinal cord injury), nursing home, resistant or atypical organisms, immunosuppression, <b>recent GU instrumentation</b>. Higher risk of treatment failure and recurrence.</p>" },
        { title: "Is it a UTI?", html:
          "<p><b>Dysuria best predicts</b> a positive culture; several irritative symptoms help. <b>Vaginal discharge or irritation</b> points to vaginitis, cervicitis or PID.</p>" +
          "<table><tr><th>Young women</th><td>Vaginitis, STI, interstitial cystitis</td></tr><tr><th>Older women</th><td>GU syndrome of menopause</td></tr><tr><th>Men</th><td>Young: urethritis (STI). Older: prostatitis, BPH</td></tr></table>" }
      ],
      test: [
        q("Where is an uncomplicated UTI confined?", "The bladder", ["The kidney", "The prostate", "The ureter"], "Simple cystitis stays in the bladder.", 0),
        q("Which finding makes a UTI complicated?", "CVA tenderness", ["Urgency", "Frequency", "Suprapubic pain"], "It means the kidney is involved.", 0),
        q("Which symptom best predicts a positive culture?", "Dysuria", ["Hematuria", "Urgency", "Back pain"], "Dysuria is the strongest predictor.", 2),
        q("In men, which pain suggests a complicated UTI?", "Pelvic or perineal pain", ["Suprapubic pain", "Dysuria", "Penile itching"], "It suggests prostate involvement.", 0),
        q("Which history is a risk factor for complicated UTI?", "Recent GU instrumentation", ["Recent sore throat", "Recent travel", "Recent vaccination"], "Instrumentation introduces bacteria.", 1),
        q("Which vaginal symptom points away from cystitis?", "Discharge", ["None", "Dryness only after menopause", "Normal flora"], "Discharge suggests vaginitis or STI.", 2)
      ],
      apply: [
        q("A 62-year-old diabetic woman has dysuria and frequency, temp 98.4°F, no flank pain. What is it?", "Uncomplicated cystitis", ["Complicated UTI", "Pyelonephritis", "Urosepsis"], "Diabetes alone doesn't make it complicated.", 0),
        q("A 40-year-old man has dysuria, fever and perineal pain. What is it?", "Complicated UTI, likely prostate involvement", ["Simple cystitis", "Asymptomatic bacteriuria", "Urethritis only"], "Perineal pain and fever mean spread.", 0),
        q("A 20-year-old has dysuria, vaginal itching and discharge, no urgency. What is most likely?", "Vaginitis", ["Cystitis", "Pyelonephritis", "Kidney stone"], "Discharge points to a vaginal cause.", 2),
        q("A woman with a spinal cord injury has dysuria and chills. Simple or complicated?", "Complicated", ["Simple", "Not a UTI", "Asymptomatic bacteriuria"], "Chills plus abnormal bladder function.", 1)
      ]
    },
    /* ------------------------------------------------------------ 3 */
    {
      id: "03-pyelonephritis-urosepsis",
      title: "3. Pyelonephritis, its complications and urosepsis",
      description: "Recognize the clinical features and treatment of urosepsis. Review the complications associated with pyelonephritis.",
      cards: [
        { title: "Pyelonephritis", highYield: true, html:
          "<p>Complicated UTI of the <b>renal parenchyma or pelvis</b>: <b>95% ascending</b>, 5% hematogenous.</p>" +
          "<p>Flank pain, fever/chills/rigors, cystitis symptoms, <b>tachycardia</b>, N/V; exam: <b>CVA tenderness</b>, abdominal tenderness; pelvic exam may be needed to rule out PID. Labs: UA, culture, CBC, BUN/Cr/GFR, pregnancy test.</p>" +
          "<p>Routine cases: <b>outpatient</b> if tolerating oral drugs (95% respond within 48 h); <b>no routine imaging</b>.</p>" },
        { title: "Complications", highYield: true, html:
          "<p>Missed pyelonephritis → <b>urosepsis</b>. Also <b>acute bacterial nephritis, renal abscess, emphysematous pyelonephritis</b>. <b>1-3% die</b>.</p>" },
        { title: "Urosepsis", highYield: true, html:
          "<p>Temp <b>&gt;100.4°F or &lt;96.8°F</b>, HR <b>&gt;90</b>, RR <b>&gt;20</b>, leukocytosis.</p>" +
          "<p><b>Severe</b>: hypotension, organ dysfunction, lactic acidosis, oliguria, acute AMS.</p>" +
          "<p>Treat: <b>admit</b>, blood and urine cultures, <b>empiric IV broad gram-negative coverage</b> (3rd-gen cephalosporin such as ceftriaxone (Rocephin), fluoroquinolone, or aminoglycoside such as gentamicin), fluids, analgesics, antiemetics.</p>" }
      ],
      test: [
        q("What share of pyelonephritis is ascending?", "95%", ["5%", "50%", "75%"], "Most spreads up from the bladder.", 0),
        q("Which complication of pyelonephritis is a pus collection?", "Renal abscess", ["Hydrocele", "Varicocele", "Urethral stricture"], "Upper tract infection can form an abscess.", 1),
        q("Which temperature meets the urosepsis fever criterion?", "Above 100.4°F", ["Above 99°F", "Above 103°F only", "Exactly 98.6°F"], "The slide uses 100.4°F.", 2),
        q("Which finding defines severe urosepsis?", "Organ dysfunction", ["Dysuria", "Urgency", "Pyuria"], "Severe sepsis means organ hypoperfusion.", 2),
        q("Which IV drug is a standard empiric choice for urosepsis?", "Ceftriaxone (Rocephin)", ["Nitrofurantoin (Macrobid)", "Fosfomycin (Monurol)", "Phenazopyridine (Pyridium)"], "Third-gen cephalosporins cover gram-negatives.", 2),
        q("About what share of acute pyelonephritis patients die?", "1-3%", ["20-30%", "Under 0.001%", "50%"], "The slide gives 1 to 3%.", 1)
      ],
      apply: [
        q("A 24-year-old has fever 101.8°F, CVA tenderness, mild nausea, and is drinking fluids. Vitals otherwise normal. Plan?", "Outpatient oral fluoroquinolone with culture and close follow-up", ["Admit to ICU", "No antibiotics", "Phenazopyridine (Pyridium) alone"], "Routine pyelonephritis tolerating oral drugs can go home.", 0),
        q("A woman with pyelonephritis has HR 118, RR 24, temp 96.2°F and WBC 19,000. What is it?", "Urosepsis", ["Simple cystitis", "Anxiety", "Viral illness"], "She meets the sepsis criteria.", 2),
        q("A diabetic with pyelonephritis is still febrile at 72 hours; CT shows a fluid collection in the kidney. What is it?", "Renal abscess", ["Simple cyst", "Kidney stone", "Hydronephrosis only"], "Abscess is a pyelonephritis complication.", 1),
        q("A man with pyelonephritis has BP 78/40, lactate 5 and confusion. What do you start after cultures?", "IV broad gram-negative antibiotics and fluids", ["Oral nitrofurantoin", "Observation only", "Phenazopyridine (Pyridium)"], "Severe urosepsis needs IV therapy now.", 2)
      ]
    },
    /* ------------------------------------------------------------ 4 */
    {
      id: "04-urine-testing",
      title: "4. Dipstick, microscopic UA and nitrites",
      description: "Review the combination diagnostic tests (urine dipstick, microscopic urinalysis, urine culture) used to evaluate and diagnose a patient with a UTI. Consider the pros and cons of each of these diagnostic tests used for UTI. Recognize how patient history and a combination of diagnostic tests are utilized to make a clinical diagnosis of the various types of UTIs. Recall which pathogens cause a nitrite reaction in the urine.",
      cards: [
        { title: "Three tests", highYield: true, html:
          "<table><tr><th>Test</th><th>Pros</th><th>Cons</th></tr>" +
          "<tr><td><b>Dipstick</b></td><td>In office, instant, cheap</td><td>No confirmation; nitrite misses half; unreliable after phenazopyridine and in older adults</td></tr>" +
          "<tr><td><b>Microscopic UA</b></td><td>Counts WBCs, RBCs, bacteria, casts, crystals</td><td>Sent out; contamination gives false bacteria</td></tr>" +
          "<tr><td><b>Culture</b></td><td><b>Gold standard</b>; organism and sensitivities</td><td>24-72 h; not needed for typical cystitis</td></tr></table>" +
          "<p>No single history item rules UTI in or out; <b>combine history + dipstick + UA</b>.</p>" },
        { title: "Dipstick reading", highYield: true, html:
          "<ul><li><b>Leukocyte esterase</b> = pyuria. <b>Nitrite</b> = bacteria. Both together are highly predictive.</li>" +
          "<li>Nitrite: <b>specificity &gt;90%</b>, <b>sensitivity about 50%</b>.</li>" +
          "<li><b>Nitrite-positive</b>: E. coli, Klebsiella, Enterobacter (and Proteus, standard teaching).</li>" +
          "<li><b>Nitrite-negative</b>: <b>Acinetobacter, Enterococcus, Pseudomonas, Staphylococcus</b>.</li>" +
          "<li>Blood is less specific.</li></ul>" },
        { title: "Microscopy and collection", html:
          "<ul><li><b>&gt;5 WBC/HPF</b> in a symptomatic patient suggests infection; <b>0-5</b> suggests another diagnosis.</li>" +
          "<li>Any bacteria correlates with culture; contamination gives false positives.</li>" +
          "<li><b>Midstream clean catch</b>; to the lab within <b>2 h</b> or refrigerate; few epithelial cells if collected well.</li>" +
          "<li>Catheter sample if unable to void, too ill, immobilized, extremely obese, or a young child; avoid needless caths (infection).</li></ul>" }
      ],
      test: [
        q("What does leukocyte esterase indicate?", "Pyuria", ["Bacteria", "Hematuria", "Proteinuria"], "It is an enzyme from white cells.", 1),
        q("What is the sensitivity of the nitrite test?", "About 50%", ["Over 90%", "100%", "About 10%"], "Many UTIs are nitrite-negative.", 1),
        q("Which organism is nitrite-positive?", "E. coli", ["Enterococcus", "Staphylococcus", "Pseudomonas"], "E. coli converts nitrate to nitrite.", 1),
        q("Which organism is nitrite-negative?", "Enterococcus", ["E. coli", "Klebsiella", "Enterobacter"], "Enterococcus can't reduce nitrate.", 1),
        q("Above how many WBC/HPF suggests infection?", "5", ["50", "1", "100"], "Pyuria over 5 per HPF.", 2),
        q("What does a contaminated clean catch show?", "Many epithelial cells", ["No cells at all", "Only RBC casts", "Crystals only"], "Squamous cells come from the skin.", 2),
        q("Which test is the gold standard?", "Urine culture", ["Dipstick", "Microscopic UA", "Bladder scan"], "Culture identifies the organism.", 0)
      ],
      apply: [
        q("A woman has dysuria; dipstick LE+, nitrite−. Culture later grows Enterococcus. Why was nitrite negative?", "Enterococcus doesn't convert nitrate", ["The dipstick was expired", "She had no infection", "Nitrite only detects viruses"], "Enterococcus is nitrite-negative.", 1),
        q("A symptomatic woman's UA shows 0-2 WBC/HPF and no bacteria. What next?", "Look for another diagnosis", ["Treat for pyelonephritis", "Treat for 14 days", "Admit"], "No pyuria argues against UTI.", 2),
        q("A woman already took AZO this morning; her dipstick is bright orange. How do you read it?", "Unreliable; rely on microscopy and culture", ["Strongly positive UTI", "Normal", "Hematuria confirmed"], "Phenazopyridine distorts dipstick colors.", 0),
        q("An immobilized ICU patient needs a urine culture. How do you collect it?", "Catheterized specimen", ["Bag collection", "Clean catch", "From the floor"], "He can't give a clean catch.", 2)
      ]
    },
    /* ------------------------------------------------------------ 5 */
    {
      id: "05-culture-and-imaging",
      title: "5. When to culture and when to image",
      description: "Recognize the indications for ordering a urine culture and sensitivity. List indications and use of imaging modalities in the diagnosis of urinary tract infection.",
      cards: [
        { title: "Culture and sensitivity", highYield: true, html:
          "<p>UTI = <b>≥10<sup>5</sup> CFU/mL + symptoms</b>. <b>Not needed</b> for typical cystitis with LE/nitrite positive.</p>" +
          "<p><b>Order a culture</b>: complicated UTI, <b>all pregnant women</b>, <b>adult men</b>, <b>relapse or reinfection</b> (same organism = relapse; new organism = reinfection), <b>septic</b> patients. Collect <b>before antibiotics</b>; review the last C&amp;S.</p>" +
          "<p><b>MDR risk</b> (last 3 months): inpatient stay, prior MDR gram-negative or FQ-resistant Pseudomonas, use of FQ, TMP-SMX or broad beta-lactam. MDR = nonsusceptible to ≥1 agent in ≥3 classes.</p>" },
        { title: "Imaging", highYield: true, html:
          "<p><b>Not needed</b> for healthy patients with cystitis or pyelonephritis.</p>" +
          "<p><b>Image at presentation</b>: sepsis, suspected stone or obstruction, <b>GFR ≤40</b>, DM, pregnancy, immunocompromise, febrile male. <b>Image if no response by 72 h</b>.</p>" +
          "<table><tr><th>Ultrasound</th><td>Obstruction, retention (post-void residual), hydronephrosis</td></tr>" +
          "<tr><th>CT with contrast</th><td>Abscess, gas, parenchymal involvement</td></tr>" +
          "<tr><th>CT without contrast</th><td>Stones</td></tr></table>" }
      ],
      test: [
        q("Which patient group always gets a urine culture?", "Adult men", ["Healthy young women", "Asymptomatic catheter patients", "Teens with typical cystitis"], "Adult males are on the culture list.", 0),
        q("Same organism soon after treatment means what?", "Relapse", ["Reinfection", "Contamination", "Colonization"], "Incomplete treatment.", 0),
        q("Which CT is best for stones?", "Non-contrast", ["Contrast", "CT angiography", "PET-CT"], "Stones are seen without contrast.", 1),
        q("After how long without response should a UTI patient be imaged?", "72 hours", ["24 hours", "1 week", "1 month"], "Failure suggests a complication.", 1),
        q("Below what GFR is imaging considered at presentation?", "40", ["90", "60", "10"], "The slide uses GFR 40 or less.", 1),
        q("Which recent drug use raises MDR risk?", "Fluoroquinolone", ["Acetaminophen", "Ibuprofen", "Omeprazole"], "Recent FQ use selects resistant organisms.", 0)
      ],
      apply: [
        q("A 45-year-old man has his first dysuria and frequency, afebrile. Do you send a culture?", "Yes", ["No", "Only blood cultures", "Only after 2 weeks"], "Adult men get cultures.", 0),
        q("A woman's third UTI this year grows the same E. coli 1 week after finishing antibiotics. What is it?", "Relapse", ["Reinfection", "Contamination", "New organism"], "Same organism quickly means relapse.", 0),
        q("A febrile man with pyelonephritis has severe colicky flank pain. Which imaging?", "Non-contrast CT for a stone", ["No imaging", "Cystoscopy", "VCUG"], "Suspected stone with infection needs imaging.", 1),
        q("A woman on day 3 of IV antibiotics for pyelonephritis is still febrile. Which imaging looks for abscess or gas?", "CT with contrast", ["Non-contrast CT", "Plain x-ray", "Bladder scan only"], "Contrast shows abscess and parenchyma.", 1),
        q("A woman was hospitalized last month and got IV ceftriaxone. Now she has cystitis. What should you think about?", "Possible multidrug-resistant organism; send a culture", ["She's immune to UTIs now", "No culture needed", "Give the same drug blindly"], "Recent inpatient stay and broad beta-lactam are MDR risks.", 0)
      ]
    },
    /* ------------------------------------------------------------ 6 */
    {
      id: "06-antibiotics",
      title: "6. Antibiotics for cystitis and pyelonephritis (brand and generic)",
      description: "Recall the generic names, indications, contraindications and any special consideration of the various antibiotics used to treat patients with UTIs. Recall the recommended treatment and disposition of cystitis, asymptomatic bacteriuria, complicated UTI, and pyelonephritis.",
      cards: [
        { title: "Uncomplicated cystitis, nonpregnant adults", highYield: true, html:
          "<table><tr><th>Drug</th><th>Duration</th><th>Notes</th></tr>" +
          "<tr><td colspan=\"3\"><b>First line</b></td></tr>" +
          "<tr><td><b>Nitrofurantoin (Macrobid)</b></td><td>F 5 d, M 7 d</td><td>Avoid: early pyelonephritis, <b>CrCl &lt;60</b>, chronic lung disease</td></tr>" +
          "<tr><td><b>TMP-SMX (Bactrim DS)</b></td><td>F 3 d, M 7 d</td><td>Avoid: <b>hyperkalemia</b>, local resistance <b>&gt;20%</b>, used in last <b>3 months</b></td></tr>" +
          "<tr><td><b>Fosfomycin (Monurol)</b></td><td><b>Single dose</b> powder</td><td>$$; avoid if early pyelonephritis; reserve for MDR risk</td></tr>" +
          "<tr><td>Pivmecillinam (Pivya)</td><td></td><td>Newer oral, less available in the US; MDR</td></tr>" +
          "<tr><td colspan=\"3\"><b>Second line (beta-lactams)</b>: allergy to first line; less effective; OK with lower kidney function (adjust GFR &lt;30)</td></tr>" +
          "<tr><td>Amoxicillin-clavulanate (Augmentin)</td><td>3-7 d</td><td></td></tr>" +
          "<tr><td>Cefadroxil (Duricef)</td><td>5-7 d</td><td></td></tr>" +
          "<tr><td>Cephalexin (Keflex)</td><td>5-7 d</td><td></td></tr>" +
          "<tr><td colspan=\"3\"><b>Third line</b> (second if severe beta-lactam allergy)</td></tr>" +
          "<tr><td>Ciprofloxacin (Cipro), levofloxacin (Levaquin)</td><td>3 d</td><td>Very effective; rising resistance; <b>tendon rupture, peripheral neuropathy, QT prolongation</b></td></tr></table>" },
        { title: "Complicated UTI and pyelonephritis", highYield: true, html:
          "<p><b>Ciprofloxacin (Cipro)</b> or <b>levofloxacin (Levaquin)</b>: <b>5-7 days</b> mild, <b>14 days</b> severe (sepsis, abscess). <b>Culture all</b>; start while waiting. Same drugs as third-line cystitis, longer course.</p>" +
          "<p>Inpatient: IV <b>ceftriaxone (Rocephin)</b> or other 3rd-gen cephalosporin, fluoroquinolone, or <b>gentamicin</b>; then <b>de-escalate</b> by culture.</p>" },
        { title: "Rules of thumb", highYield: true, html:
          "<ul><li>Early pyelonephritis → <b>no nitrofurantoin or fosfomycin</b> (poor kidney levels).</li>" +
          "<li>Low kidney function → <b>no Macrobid</b>.</li>" +
          "<li>Get culture before antibiotics; look at the last C&amp;S.</li>" +
          "<li><b>De-escalate</b> to the narrowest effective drug.</li>" +
          "<li>Obese patients may need higher doses (Cipro, Bactrim, Keflex).</li>" +
          "<li>Asymptomatic bacteriuria: no treatment except pregnancy or before urologic procedures.</li></ul>" }
      ],
      test: [
        q("What is the generic name of Macrobid?", "Nitrofurantoin", ["Fosfomycin", "Trimethoprim-sulfamethoxazole", "Cephalexin"], "Macrobid is nitrofurantoin.", 0),
        q("What is the brand name of trimethoprim-sulfamethoxazole?", "Bactrim DS", ["Macrobid", "Monurol", "Keflex"], "Bactrim DS is TMP-SMX.", 0),
        q("What is the brand name of fosfomycin?", "Monurol", ["Macrobid", "Augmentin", "Levaquin"], "Monurol is single-dose fosfomycin.", 0),
        q("What is the generic name of Keflex?", "Cephalexin", ["Cefadroxil", "Ceftriaxone", "Ciprofloxacin"], "Keflex is cephalexin.", 0),
        q("What is the generic name of Levaquin?", "Levofloxacin", ["Ciprofloxacin", "Linezolid", "Nitrofurantoin"], "Levaquin is levofloxacin.", 0),
        q("What is the brand name of amoxicillin-clavulanate?", "Augmentin", ["Amoxil", "Bactrim", "Rocephin"], "Augmentin is amoxicillin-clavulanate.", 0),
        q("Which first-line drug is avoided in hyperkalemia?", "TMP-SMX (Bactrim DS)", ["Nitrofurantoin (Macrobid)", "Fosfomycin (Monurol)", "Cephalexin (Keflex)"], "Trimethoprim raises potassium.", 0),
        q("How long is fluoroquinolone therapy for severe pyelonephritis?", "14 days", ["3 days", "5 days", "1 dose"], "Severe cases get 14 days.", 1),
        q("Which IV drug is the brand Rocephin?", "Ceftriaxone", ["Cefazolin", "Cefepime", "Ciprofloxacin"], "Rocephin is ceftriaxone.", 1)
      ],
      apply: [
        q("A healthy 26-year-old woman has typical cystitis; local TMP-SMX resistance is 12% and she hasn't had antibiotics this year. Shortest first-line course?", "TMP-SMX (Bactrim DS) for 3 days", ["Nitrofurantoin (Macrobid) for 14 days", "Ciprofloxacin (Cipro) for 14 days", "Ceftriaxone (Rocephin) IV"], "Bactrim is 3 days in women when resistance is under 20%.", 0),
        q("A woman with CKD (CrCl 35) and cystitis has no allergies. Which drug fits best?", "Cephalexin (Keflex), dose-adjusted as needed", ["Nitrofurantoin (Macrobid)", "No treatment", "Gentamicin IV"], "Beta-lactams work with low kidney function.", 0),
        q("A woman with COPD on home oxygen has cystitis. Which first-line drug should you avoid?", "Nitrofurantoin (Macrobid)", ["TMP-SMX (Bactrim DS)", "Fosfomycin (Monurol)", "Cephalexin (Keflex)"], "Chronic lung disease is a nitrofurantoin caution.", 0),
        q("A man has cystitis with no systemic signs. How long is nitrofurantoin (Macrobid)?", "7 days", ["3 days", "5 days", "Single dose"], "Men get 7 days.", 0),
        q("A woman with a history of resistant E. coli has cystitis. Which single-dose drug is reserved for MDR risk?", "Fosfomycin (Monurol)", ["Ciprofloxacin (Cipro)", "Cephalexin (Keflex)", "Augmentin"], "Fosfomycin is kept for MDR risk.", 0),
        q("A woman with severe penicillin anaphylaxis and a sulfa allergy has cystitis and CrCl 50. Which drug?", "Ciprofloxacin (Cipro) for 3 days", ["Cephalexin (Keflex)", "Nitrofurantoin (Macrobid)", "TMP-SMX (Bactrim DS)"], "With all others ruled out, an FQ is next.", 0),
        q("An outpatient with mild pyelonephritis is started on levofloxacin (Levaquin). How long?", "5-7 days", ["3 days", "14 days", "30 days"], "Mild complicated UTI gets 5 to 7 days.", 1)
      ]
    },
    /* ------------------------------------------------------------ 7 */
    {
      id: "07-adjuncts-and-disposition",
      title: "7. Phenazopyridine, adjuncts and when to admit",
      description: "Review the adjunctive treatments available to patients diagnosed with UTI. Recall the generic name, indication, adverse effects, contraindications, and special considerations for the adjunctive analgesic agents prescribed to treat dysuria. Recall the indications for hospitalization of patients diagnosed with cystitis, complicated UTI, pyelonephritis, and urosepsis.",
      cards: [
        { title: "Phenazopyridine (Pyridium; OTC AZO)", highYield: true, html:
          "<table><tr><th>Use</th><td>Dysuria and bladder pain; <b>local bladder anesthetic</b>; does NOT treat infection</td></tr>" +
          "<tr><th>Course</th><td><b>2 days</b></td></tr>" +
          "<tr><th>Side effect</th><td><b>Orange urine and tears</b> (not blood); can stain contact lenses (standard teaching)</td></tr>" +
          "<tr><th>Rare (&lt;1%)</th><td><b>Acute renal failure, hemolytic anemia, methemoglobinemia</b></td></tr>" +
          "<tr><th>Caution</th><td>Makes the <b>dipstick unreliable</b>; avoid in kidney failure and G6PD deficiency (standard teaching)</td></tr></table>" +
          "<p>Other adjuncts: <b>more fluids, frequent voiding</b>.</p>" },
        { title: "Outpatient versus admit", highYield: true, html:
          "<p><b>Outpatient</b>: healthy, tolerating oral intake. Return for more pain, fever, vomiting, or no better after <b>72 h</b>.</p>" +
          "<p><b>Admit</b>: <b>intractable vomiting</b>, systemic urosepsis or sepsis, <b>concomitant kidney stone</b>, <b>failed outpatient therapy</b>, <b>pregnant with pyelonephritis</b>.</p>" +
          "<p>Poor prognosis: older age/disability, stones/obstruction, recent instrumentation, diabetes, chronic nephropathy, sickle cell, cancer, immunocompromise.</p>" }
      ],
      test: [
        q("What is the brand name of phenazopyridine?", "Pyridium", ["Macrobid", "Monurol", "Hiprex"], "Pyridium (OTC as AZO).", 0),
        q("How does phenazopyridine relieve dysuria?", "Local anesthetic effect on the bladder lining", ["Kills bacteria", "Blocks muscarinic receptors", "Alkalinizes urine"], "It numbs the urinary mucosa.", 0),
        q("Which rare adverse effect does phenazopyridine cause?", "Hemolytic anemia", ["Tendon rupture", "Ototoxicity", "Pulmonary fibrosis"], "Hemolysis and methemoglobinemia are rare risks.", 0),
        q("Which patient with pyelonephritis is always admitted?", "A pregnant patient", ["A healthy man tolerating pills", "A woman improving at 24 hours", "A young woman with mild nausea"], "Pregnant pyelonephritis needs IV therapy.", 1),
        q("Which kidney finding with UTI requires admission?", "A concomitant obstructing stone", ["A simple renal cyst", "A small kidney", "Prior kidney donation"], "An infected obstructed kidney is an emergency.", 1)
      ],
      apply: [
        q("A woman with cystitis asks for something for the burning while her antibiotic starts working. What do you give and for how long?", "Phenazopyridine (Pyridium) for 2 days", ["Phenazopyridine (Pyridium) for 2 weeks", "Ciprofloxacin (Cipro) instead", "Oxybutynin (Ditropan) for a month"], "A short course numbs the bladder.", 0),
        q("A patient on phenazopyridine (Pyridium) becomes cyanotic with chocolate-brown blood. What is it?", "Methemoglobinemia", ["Hematuria", "Pneumonia", "Anemia of CKD"], "Methemoglobinemia is a rare adverse effect.", 0),
        q("A woman with pyelonephritis returns on day 3 of oral cipro with worse fever and vomiting. Disposition?", "Admit for IV antibiotics and imaging", ["Continue the same oral drug", "Switch to phenazopyridine", "Discharge with fluids"], "Failed outpatient therapy needs admission.", 1),
        q("A 70-year-old with sickle cell disease and diabetes is admitted with pyelonephritis. What do these conditions predict?", "A less favorable prognosis", ["Faster recovery", "No need for antibiotics", "Lower recurrence"], "Both are poor-prognosis factors.", 1)
      ]
    },
    /* ------------------------------------------------------------ 8 */
    {
      id: "08-recurrent-uti-prevention",
      title: "8. Recurrent UTI and prevention medicines",
      description: "Recall the names, indications, and dosing schedules of medicines used for prevention of UTI.",
      cards: [
        { title: "Recurrent UTI", highYield: true, html:
          "<p><b>≥2 in 6 months or ≥3 in a year</b>. Always <b>culture</b> (relapse versus reinfection). Prevent when it interferes with life.</p>" +
          "<p>Risks: chronic diarrhea or constipation, frequent sex, new partners, low fluids, diabetes, diverticula, baths, wiping back to front.</p>" +
          "<p>Habits: wipe front to back, <b>void after sex</b>, <b>1.5 L water/day</b>, no bubble baths for children. Cranberry, probiotics, vitamin C: <b>mixed evidence</b>.</p>" },
        { title: "Prevention medicines", highYield: true, html:
          "<table><tr><th>Antibiotic prophylaxis</th><td><b>Nitrofurantoin (Macrobid/Macrodantin)</b>, <b>TMP-SMX (Bactrim)</b>, <b>cephalexin (Keflex)</b> at lower doses; <b>continuous (daily)</b> or <b>postcoital</b> (if UTIs follow sex). Works, but side effects and resistance</td></tr>" +
          "<tr><th>Methenamine hippurate (Hiprex)</th><td>Urinary <b>antiseptic</b>, becomes <b>formaldehyde</b> in urine; well tolerated; <b>no resistance</b></td></tr>" +
          "<tr><th>Topical vaginal estrogen (Premarin vaginal cream)</th><td>Postmenopausal with atrophic vaginitis (dryness, painful sex); eases urgency/frequency; <b>fewer recurrent UTIs</b></td></tr></table>" +
          "<p><b>Reassess prophylaxis at 3-6 months.</b></p>" },
        { title: "Refer to urology", html:
          "<p>Obstruction or anatomic abnormality, high post-void residual, painful bladder syndrome, recurrent UTI with neurologic disease (spinal cord injury). Send all cultures, antibiotic history and imaging. Urogynecology = women's pelvic floor; urology sees men and women.</p>" }
      ],
      test: [
        q("What is the brand name of methenamine hippurate?", "Hiprex", ["Macrodantin", "Monurol", "Pyridium"], "Hiprex is methenamine hippurate.", 1),
        q("What does methenamine turn into in the urine?", "Formaldehyde", ["Nitrite", "Ammonia", "Hydrogen peroxide"], "Formaldehyde kills bacteria.", 1),
        q("When should UTI prophylaxis be reassessed?", "3-6 months", ["1 week", "2 years", "Never"], "Check efficacy and need.", 1),
        q("What defines recurrent UTI?", "2 in 6 months or 3 in 1 year", ["1 in 6 months", "4 in 1 month", "Any UTI after age 50"], "These are the thresholds.", 0),
        q("Which antibiotics are used for low-dose prophylaxis?", "Nitrofurantoin, TMP-SMX, cephalexin", ["Ciprofloxacin, levofloxacin, moxifloxacin", "Ceftriaxone, cefepime, gentamicin", "Vancomycin, linezolid, daptomycin"], "Narrow oral drugs are used.", 1),
        q("How much water a day does the deck recommend for prevention?", "1.5 liters", ["250 mL", "5 liters", "10 liters"], "More urine flow flushes bacteria.", 0)
      ],
      apply: [
        q("A 32-year-old has had 4 UTIs this year, always within a day of sex. Which prophylaxis schedule?", "Postcoital low-dose antibiotic", ["Continuous IV antibiotics", "Daily phenazopyridine", "No prophylaxis"], "Postcoital dosing fits sex-linked UTIs.", 1),
        q("A 68-year-old woman has recurrent UTIs, vaginal dryness and painful sex. Best antibiotic-sparing option?", "Topical vaginal estrogen (Premarin cream)", ["Daily ciprofloxacin (Cipro)", "Oral testosterone", "Cranberry only"], "It treats atrophy and reduces UTIs.", 1),
        q("A woman on 6 months of daily nitrofurantoin (Macrobid) prophylaxis wants to avoid resistance. Which alternative?", "Methenamine hippurate (Hiprex)", ["Levofloxacin (Levaquin)", "Fosfomycin daily", "Phenazopyridine (Pyridium)"], "Methenamine doesn't cause resistance.", 1),
        q("A man with a spinal cord injury and a high post-void residual keeps getting UTIs. Next step?", "Urology referral with all cultures and imaging", ["Cranberry juice", "Phenazopyridine daily", "No change"], "Neuro disease and retention need urology.", 2)
      ]
    },
    /* ------------------------------------------------------------ 9 */
    {
      id: "09-special-populations",
      title: "9. Catheters, pregnancy, older adults and children",
      description: "Review how to diagnose and treat UTIs in populations with special health care needs, including patients with a chronic catheter and pregnant patients.",
      cards: [
        { title: "Chronic catheter", highYield: true, html:
          "<p>Bacteriuria is near universal: <b>don't screen or treat</b> it. Prevent CAUTI: <b>avoid needless catheters, sterile placement, remove early</b>.</p>" +
          "<p><b>Symptomatic CAUTI</b>: new fever, rigors, <b>altered mental status</b>, unexplained malaise or lethargy, flank pain or CVA tenderness, acute hematuria, pelvic discomfort; dysuria, frequency or suprapubic pain after removal.</p>" },
        { title: "Pregnancy", highYield: true, html:
          "<p>Progesterone dilates ureters, uterus compresses bladder, glycosuria feeds bacteria → stasis.</p>" +
          "<p><b>Screen all</b> once early with urine C&amp;S; <b>treat</b> asymptomatic bacteriuria (untreated: 40% symptomatic, 30% of those pyelonephritis → preterm birth, low birth weight, preeclampsia, infant death).</p>" +
          "<table><tr><th>Preferred</th><td><b>Cephalexin (Keflex)</b>, <b>nitrofurantoin (Macrobid)</b>, <b>amoxicillin (Amoxil)</b></td></tr>" +
          "<tr><th>Only if no option</th><td>TMP-SMX (Bactrim); <b>avoid in the 1st trimester</b></td></tr>" +
          "<tr><th>Avoid</th><td><b>Fluoroquinolones, tetracyclines</b></td></tr></table>" +
          "<p><b>Pyelonephritis</b>: admit, IV <b>3rd-gen cephalosporin (ceftriaxone, Rocephin)</b> until <b>afebrile 48 h</b> and CVA tenderness gone, then oral; <b>test-of-cure culture 1-2 weeks</b> after.</p>" },
        { title: "Older adults", html:
          "<p>Confusion or functional decline; <b>fever uncommon</b>; asymptomatic bacteriuria common so <b>dipstick alone unreliable</b>. Lower kidney function limits drugs; risk of <b>C. difficile</b>, and <b>AKI and hyperkalemia with TMP-SMX</b>.</p>" },
        { title: "Children", highYield: true, html:
          "<p>Most common bacterial infection in young children (post-vaccines); febrile child with no source → <b>think UTI</b>. Infants: fever, irritability, poor feeding, failure to thrive; older: fever, vomiting, flank pain.</p>" +
          "<p>Collect by <b>suprapubic aspiration</b> (infants) or <b>catheter</b>; <b>no bags</b>. Age ≤5: evaluate within 72 h, shorter courses, <b>renal/bladder ultrasound after first febrile UTI</b>, treat constipation. Up to <b>40% have VUR</b>.</p>" }
      ],
      test: [
        q("Which antibiotics are avoided in pregnancy?", "Fluoroquinolones and tetracyclines", ["Cephalosporins and penicillins", "Nitrofurantoin and amoxicillin", "Ceftriaxone and cephalexin"], "They can harm the fetus.", 1),
        q("Which IV antibiotic treats pyelonephritis in pregnancy?", "Ceftriaxone (Rocephin)", ["Levofloxacin (Levaquin)", "Doxycycline (Vibramycin)", "Gentamicin alone"], "A 3rd-gen cephalosporin is preferred.", 1),
        q("When is a test-of-cure culture done after pyelonephritis in pregnancy?", "1-2 weeks after therapy", ["Same day", "At 6 months", "Never"], "It confirms clearance.", 1),
        q("Which method should not be used to collect urine from a young child?", "Bag", ["Catheter", "Suprapubic aspiration", "Clean catch in a potty-trained child"], "Bags are often contaminated.", 3),
        q("Up to what share of children with UTI have VUR?", "40%", ["4%", "80%", "100%"], "The slide gives up to 40%.", 3),
        q("How does UTI often present in older adults?", "Confusion or functional decline", ["High fever", "Rash", "Cough"], "Fever is uncommon in the elderly.", 2),
        q("Should asymptomatic bacteriuria in a chronic catheter be treated?", "No", ["Yes, always", "Only in women", "Only monthly"], "Treatment doesn't change outcomes.", 0)
      ],
      apply: [
        q("A woman at 10 weeks has cystitis. Which drug?", "Cephalexin (Keflex)", ["Ciprofloxacin (Cipro)", "TMP-SMX (Bactrim DS)", "Doxycycline (Vibramycin)"], "Bactrim is avoided in the first trimester.", 1),
        q("A woman at 30 weeks has pyelonephritis. After 2 days of IV ceftriaxone she has been afebrile 48 hours and her CVA tenderness is gone. Next?", "Switch to oral antibiotics and discharge, with a test-of-cure culture later", ["Continue IV for 6 weeks", "Stop all antibiotics", "Switch to ciprofloxacin (Cipro)"], "Both switch criteria are met.", 1),
        q("A nursing home resident with a chronic Foley has new fever and confusion, no other source. What is it?", "Symptomatic CAUTI", ["Asymptomatic bacteriuria", "Normal aging", "Dehydration only"], "Fever and AMS meet CAUTI criteria.", 0),
        q("An 84-year-old with CKD has cystitis; potassium is 5.2. Which drug do you avoid?", "TMP-SMX (Bactrim DS)", ["Cephalexin (Keflex)", "Fosfomycin (Monurol)", "Amoxicillin-clavulanate (Augmentin)"], "TMP-SMX causes AKI and hyperkalemia in the elderly.", 2),
        q("A 2-year-old has a first febrile UTI. Which imaging follows?", "Renal and bladder ultrasound", ["No imaging", "CT abdomen", "MRI"], "Ultrasound after the first febrile UTI.", 3),
        q("A 9-month-old has fever 102.5°F, poor feeding and no source on exam. What is the first infection to look for?", "UTI", ["Otitis externa", "Strep throat", "Appendicitis"], "AAP: consider UTI first in a febrile young child.", 3)
      ]
    },
    /* ------------------------------------------------------------ 10 */
    {
      id: "10-hematuria",
      title: "10. Hematuria: causes, red flags and workup",
      description: "Consider the differential diagnoses of hematuria and recall the clinical features of the most common clinical presentations of hematuria. Recall the risk factors of hematuria in bladder cancer. Describe the process of work-up for hematuria and the proper treatment and follow-up indicated.",
      cards: [
        { title: "Definitions and causes", highYield: true, html:
          "<p><b>Gross</b> = visible. <b>Microscopic</b> = <b>≥3 RBC/HPF</b> on centrifuged sediment; often incidental; confirm with a repeat UA. <b>UTI is the most common cause</b>; the biggest worry is <b>cancer</b>.</p>" +
          "<table><tr><th>UTI</th><td>Any age</td></tr><tr><th>Stone</th><td>&gt;20 y, sudden colicky flank pain</td></tr><tr><th>BPH</th><td>Men &gt;40</td></tr>" +
          "<tr><th>Cancer</th><td>Women &gt;60, men &gt;40, smokers</td></tr><tr><th>Trauma</th><td>Blunt abdomen, bladder contusion</td></tr>" +
          "<tr><th>Glomerulonephritis</th><td>Childhood; recent URI, proteinuria, casts, low GFR</td></tr>" +
          "<tr><th>Anticoagulants</th><td>&gt;50</td></tr><tr><th>Exercise</th><td>Resolves in 72 h</td></tr>" +
          "<tr><th>Beets, rhubarb, dyes</th><td>Red-brown urine, no real blood</td></tr></table>" +
          "<p><b>Transient</b>: menstruation, vigorous exercise, sex, recent instrumentation → repeat microscopic UA in <b>2-6 weeks</b>.</p>" },
        { title: "Red flags for urothelial cancer", highYield: true, html:
          "<p><b>Smoking</b>, age (women ≥60, men ≥40), <b>male</b>, family history of bladder cancer, <b>pelvic radiation</b>, <b>chemical or dye exposure</b>. <b>Painless hematuria after 50</b> → kidney, prostate, bladder cancer risk. <b>Any adult gross hematuria → prompt urology</b> (cancer &gt;10%).</p>" },
        { title: "Exam and workup", highYield: true, html:
          "<p>Exam: HTN + edema → nephrotic; fever &gt;101°F → pyelonephritis or prostatitis; palpable kidney → tumor/hydronephrosis; palpable bladder → retention; abdominal mass → AAA; petechiae/rash → coagulopathy or vasculitis.</p>" +
          "<p>Labs: dipstick ≥1+ → <b>microscopic UA</b> (gold standard); BMP, CBC, PT/PTT if anticoagulated; culture if UTI symptoms or LE/nitrite.</p>" +
          "<table><tr><th>Low risk</th><td>Repeat UA in <b>6 months</b></td></tr><tr><th>Intermediate</th><td>Kidney and bladder <b>ultrasound</b> + <b>cystoscopy</b></td></tr><tr><th>High</th><td><b>CT urography</b> + <b>cystoscopy</b></td></tr></table>" +
          "<p>Treat the cause; after a UTI, <b>repeat microscopic UA</b> once it clears.</p>" }
      ],
      test: [
        q("How many RBC/HPF define microscopic hematuria?", "3 or more", ["1 or more", "10 or more", "25 or more"], "The deck uses 3 per HPF.", 0),
        q("What is the most common cause of hematuria?", "UTI", ["Bladder cancer", "Kidney stone", "Glomerulonephritis"], "Infection is most common.", 0),
        q("Which test confirms a positive dipstick for blood?", "Microscopic urinalysis", ["Urine culture", "CT urography", "Cystoscopy"], "Microscopy is the gold standard.", 2),
        q("Which imaging is used for high-risk hematuria?", "CT urography", ["Renal ultrasound only", "Plain film", "Repeat UA only"], "It looks for urothelial tumors.", 2),
        q("Which occupational exposure raises bladder cancer risk?", "Chemicals and dyes", ["Noise", "Sunlight", "Cold"], "Dye exposure is a red flag.", 1),
        q("What is the cancer probability with adult gross hematuria?", "Over 10%", ["Under 1%", "About 2%", "100%"], "Gross hematuria warrants urology.", 1)
      ],
      apply: [
        q("A 66-year-old man who smokes has painless gross hematuria. What do you do?", "Prompt urology referral for CT urography and cystoscopy", ["Reassure and repeat in a year", "Antibiotics only", "Cranberry juice"], "High-risk painless hematuria needs full workup.", 1),
        q("A 28-year-old nonsmoking woman has 4 RBC/HPF once, after a 10-mile run. What next?", "Repeat microscopic UA in 2-6 weeks", ["CT urography now", "Cystoscopy now", "Renal biopsy"], "Exercise is a transient cause.", 0),
        q("A woman with cystitis has 15 RBC/HPF. After treatment, what follow-up is needed?", "Repeat microscopic UA after the infection clears", ["Nothing", "Immediate cystoscopy", "Lifelong prophylaxis"], "Persistent blood needs workup.", 2),
        q("A man with hematuria has a tender, enlarged, palpable bladder. What does it suggest?", "Obstruction or retention", ["Kidney tumor", "AAA", "Vasculitis"], "A palpable bladder means retention.", 2),
        q("A 10-year-old has tea-colored urine, puffy eyes and high BP 2 weeks after a sore throat. What is likely?", "Glomerulonephritis", ["Bladder cancer", "Kidney stone", "BPH"], "Recent infection plus hematuria and edema.", 0),
        q("Red urine after a big salad with beets; microscopic UA shows 0 RBC. What is it?", "Food pigment, not hematuria", ["Bladder cancer", "Glomerulonephritis", "Stone"], "Beets color urine without blood.", 0)
      ]
    }
  ];
})();
