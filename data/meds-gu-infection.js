/*
  Medications: UTI antibiotics, urinary adjuncts and prevention (GU Medications tool).
  Source: urinary-tract slides 48-61 (treatment), 66-68 (prevention), 73-82
  (special populations); ckd-part-3 slides 72-73 (PD infections); glomerular
  slide 124, 138 (VUR prophylaxis, cyst infection); kidney-stones slides 58, 68.
  No doses tested (the UTI LOs ask names, indications and cautions). Only append questions.
*/
(function () {
  "use strict";
  var H = window.DiseaseContent, M = window.MedContent;
  var Tbl = H.Tbl, HY = H.HY, Mn = H.Mn, Q = H.Q, L = H.L, Med = M.Med, Guide = M.Guide, ul = M.ul;
  var UTI = ["GU Infections"];

  window.GU_MEDS_ANTIBIOTICS = L("meds-antibiotics", "UTI antibiotics", [

    Med("med-nitrofurantoin", "Nitrofurantoin (Macrobid, Macrodantin)", "First line for simple cystitis; bladder only, so not for pyelonephritis; avoid at CrCl under 60", UTI.concat(["Glomerular Disorders"]), {
      uses: ul(["<strong>First line</strong> for uncomplicated cystitis in nonpregnant adults.", "<strong>Preferred in pregnancy</strong> (with cephalexin and amoxicillin) for bacteriuria and cystitis.",
        "Low-dose continuous or <strong>postcoital prophylaxis</strong> for recurrent UTI; prophylaxis for children with reflux."]),
      moa: "<p>Concentrates in the urine, where it damages bacterial DNA and ribosomes (standard teaching). It reaches useful levels <strong>only in the bladder</strong>, not in kidney tissue.</p>",
      avoid: ul(["<strong>Possible early pyelonephritis</strong> (no tissue levels).", "<strong>CrCl under 60</strong> (deck's cutoff): less drug reaches the urine, more toxicity.", "Chronic lung disease."]),
      se: ul(["Nausea, headache (standard teaching).", "Pulmonary reactions with long use: the reason chronic lung disease is a caution (standard teaching)."]),
      pearls: ul(["Rule of thumb: <strong>check kidney function</strong> before prescribing; low CrCl → no Macrobid.", "Not for pyelonephritis or complicated UTI."]) + HY("Macrobid: bladder only, CrCl ≥ 60, OK in pregnancy.")
    }, [
      Q("avoid", "A 79-year-old woman with cystitis has a CrCl of 35. Why not nitrofurantoin (Macrobid)?", ["It needs a CrCl of at least 60 to work safely", "It causes hyperkalemia", "It is never used in women", "It turns urine orange"], 0, "With low kidney function, too little nitrofurantoin reaches the urine and toxicity rises."),
      Q("avoid", "A 30-year-old has dysuria plus a low-grade fever and mild flank tenderness. Why avoid nitrofurantoin?", ["Early pyelonephritis needs a drug that reaches kidney tissue", "Nitrofurantoin causes kidney stones", "It is too strong for mild infections", "It only treats men"], 0, "Nitrofurantoin concentrates in the bladder and doesn't treat kidney infection."),
      Q("uses", "A pregnant 26-year-old has asymptomatic bacteriuria. Is nitrofurantoin an option?", ["Yes, it is a preferred choice", "No, it is banned in pregnancy", "Only after delivery", "Only in the first trimester with TMP-SMX"], 0, "Nitrofurantoin, cephalexin and amoxicillin are preferred in pregnancy."),
      Q("uses", "A 25-year-old gets a UTI after almost every sexual encounter. Which nitrofurantoin plan fits?", ["A low dose after intercourse", "A 6-week IV course", "A single dose once a year", "High dose daily for life"], 0, "Postcoital low-dose nitrofurantoin is one prophylaxis option.")
    ]),

    Med("med-tmp-smx", "Trimethoprim-sulfamethoxazole (Bactrim DS, Septra)", "First line for cystitis if local resistance is low; raises potassium; avoid in the first trimester", UTI.concat(["Electrolytes", "Glomerular Disorders", "GU Emergencies"]), {
      uses: ul(["<strong>First line</strong> for uncomplicated cystitis.", "Prophylaxis for recurrent UTI and for children with vesicoureteral reflux.", "ADPKD cyst infection (penetrates cysts), for two weeks.", "<strong>GU Emergencies</strong>: men over 35 with orchitis, epididymitis or prostatitis (treat like a UTI); one oral choice after draining a scrotal abscess."]),
      moa: "<p>Two drugs block two steps of bacterial <strong>folate synthesis</strong> (standard teaching).</p>",
      avoid: ul(["<strong>Hyperkalemia</strong>.", "<strong>Local resistance over 20%</strong>, or used in the <strong>last 3 months</strong>.", "Pregnancy: only if nothing else works, and <strong>not in the first trimester</strong>.", "Sulfa allergy (standard teaching)."]),
      se: ul(["<strong>Hyperkalemia</strong>: trimethoprim blocks distal potassium secretion, like amiloride (standard teaching).", "AKI and hyperkalemia are more common in older adults.", "Rash (standard teaching)."]),
      pearls: ul(["Stopping Septra is one way to correct hyperkalemia.", "Recent TMP-SMX use is a multidrug-resistance risk factor."]) + HY("Bactrim: watch potassium, resistance > 20%, not first trimester.")
    }, [
      Q("se", "A 74-year-old on lisinopril (Zestril) is treated with TMP-SMX (Bactrim) for a UTI and has a potassium of 6.0 days later. Why?", ["Trimethoprim blocks potassium excretion", "The UTI raised his potassium", "Bactrim contains potassium", "Lisinopril lowers potassium"], 0, "Trimethoprim reduces distal potassium secretion, adding to the ACE inhibitor."),
      Q("avoid", "A 30-year-old with cystitis took TMP-SMX (Bactrim) two months ago. Is it a good first choice now?", ["No: use in the last 3 months raises resistance risk", "Yes: recent use makes it stronger", "Yes: always repeat the last drug", "No: TMP-SMX only treats men"], 0, "Recent use predicts resistance, so choose another first-line drug."),
      Q("avoid", "A woman at 8 weeks of pregnancy has a UTI. Why avoid TMP-SMX?", ["It shouldn't be used in the first trimester", "It is ineffective in pregnancy", "It causes kidney stones", "It turns the urine orange"], 0, "TMP-SMX is a last resort in pregnancy and avoided in the first trimester."),
      Q("uses", "A 45-year-old with ADPKD has an infected kidney cyst. Which antibiotic class penetrates cysts?", ["TMP-SMX or a fluoroquinolone", "Nitrofurantoin", "Fosfomycin", "Amoxicillin alone"], 0, "Cyst infections need a drug that penetrates cysts, such as TMP-SMX or a fluoroquinolone, for two weeks."),
      Q("uses", "A 58-year-old has epididymitis with pyuria after a recent catheter, and ultrasound shows normal testicular flow. Which oral antibiotic is one of the deck's two choices?", ["TMP-SMX (Bactrim DS)", "Nitrofurantoin (Macrobid)", "Doxycycline alone", "Fosfomycin (Monurol)"], 0, "Over 35, epididymitis, orchitis and prostatitis are treated like a UTI with Bactrim DS or levofloxacin."),
      Q("uses", "After draining a scrotal abscess in a healthy 36-year-old, which oral antibiotic is a listed choice?", ["TMP-SMX (Bactrim DS)", "Nitrofurantoin (Macrobid)", "Phenazopyridine (Pyridium)", "Tamsulosin (Flomax)"], 0, "Bactrim, doxycycline or clindamycin cover the skin organisms behind a scrotal abscess.")
    ]),

    Med("med-fosfomycin", "Fosfomycin (Monurol)", "Single-dose first-line option for cystitis; costly, so saved for MDR risk", UTI, {
      uses: ul(["<strong>First line</strong> for uncomplicated cystitis as a <strong>single dose</strong>.", "Reserve for patients with <strong>multidrug-resistance risk</strong>."]),
      moa: "<p>Blocks an early step of bacterial cell wall synthesis (standard teaching).</p>",
      avoid: ul(["Possible early pyelonephritis.", "Cost."]),
      se: ul(["Diarrhea, nausea (standard teaching)."]),
      pearls: ul(["Like nitrofurantoin, no fosfomycin if early pyelo is a concern."]) + HY("Monurol: one dose, pricey, MDR backup.")
    }, [
      Q("uses", "A 35-year-old with cystitis was hospitalized and treated with ciprofloxacin (Cipro) last month. Which first-line drug suits MDR risk?", ["Fosfomycin (Monurol)", "Ciprofloxacin (Cipro) again", "Amoxicillin (Amoxil)", "Phenazopyridine (Pyridium)"], 0, "Fosfomycin is reserved for patients at risk of multidrug resistance."),
      Q("avoid", "A 40-year-old has cystitis symptoms plus flank pain and a fever. Why not fosfomycin?", ["It isn't used when early pyelonephritis is possible", "It must be given IV", "It causes hyperkalemia", "It is only for children"], 0, "Fosfomycin, like nitrofurantoin, isn't used if early pyelonephritis is a concern."),
      Q("uses", "How is fosfomycin (Monurol) given for simple cystitis?", ["As a single dose", "IV for 14 days", "Twice daily for 6 weeks", "As a bladder instillation"], 0, "Fosfomycin is a single-dose oral treatment.")
    ]),

    Med("med-beta-lactam", "Oral beta-lactams (amoxicillin-clavulanate (Augmentin), cephalexin (Keflex), cefadroxil (Duricef), amoxicillin (Amoxil))", "Second line for cystitis; cephalexin and amoxicillin are safe in pregnancy", UTI.concat(["Glomerular Disorders"]), {
      uses: ul(["<strong>Second line</strong> for uncomplicated cystitis (allergy or intolerance to first line); generally less effective.", "Amoxicillin-clavulanate can be used with <strong>lower kidney function</strong>.",
        "<strong>Pregnancy</strong>: cephalexin and amoxicillin are preferred choices.", "Low-dose cephalexin prophylaxis for recurrent UTI; amoxicillin prophylaxis for high-risk children with reflux."]),
      moa: "<p>Bind penicillin-binding proteins and block cell wall cross-linking (standard teaching).</p>",
      avoid: ul(["Serious penicillin or cephalosporin allergy.", "Generally less effective than first-line drugs for cystitis."]),
      se: ul(["Diarrhea, rash, C. difficile risk (standard teaching).", "Beta-lactams are a common cause of drug-induced <strong>acute interstitial nephritis</strong>."]),
      pearls: ul(["Obese patients may need higher doses of Keflex (and Cipro, Bactrim).", "Recent broad-spectrum beta-lactam use is an MDR risk factor."]) + HY("Beta-lactams: second line for cystitis, first choices in pregnancy.")
    }, [
      Q("uses", "A pregnant 24-year-old has cystitis. Which antibiotic is preferred?", ["Cephalexin (Keflex)", "Levofloxacin (Levaquin)", "Doxycycline (Vibramycin)", "Ciprofloxacin (Cipro)"], 0, "Cephalexin is safe in pregnancy; fluoroquinolones and tetracyclines are avoided."),
      Q("uses", "A 40-year-old with cystitis is allergic to sulfa and can't take nitrofurantoin. Which class is next?", ["A beta-lactam such as amoxicillin-clavulanate (Augmentin)", "A tetracycline", "An aminoglycoside by IV", "No antibiotic at all"], 0, "Beta-lactams are the second line for cystitis."),
      Q("se", "Ten days after starting a penicillin, a 50-year-old has a fever, rash, eosinophilia and a rising creatinine. Which kidney injury fits?", ["Acute interstitial nephritis", "Post-strep GN", "Contrast nephropathy", "Kidney stones"], 0, "Beta-lactams are classic causes of drug-induced AIN."),
      Q("uses", "A 70-year-old with cystitis has a CrCl of 40 and can't take nitrofurantoin. Which second-line drug is usable with lower kidney function?", ["Amoxicillin-clavulanate (Augmentin)", "Fosfomycin IV", "Nitrofurantoin (Macrodantin)", "Methenamine (Hiprex)"], 0, "The deck notes amoxicillin-clavulanate can be used with lower kidney function.")
    ]),

    Med("med-fq", "Fluoroquinolones (ciprofloxacin (Cipro), levofloxacin (Levaquin))", "Drugs for pyelonephritis and complicated UTI; third line for cystitis; tendon rupture and QT", UTI.concat(["Glomerular Disorders", "Kidney Stones", "GU Emergencies"]), {
      uses: ul(["<strong>Complicated UTI and pyelonephritis</strong>, started while the culture is pending; outpatient pyelo in healthy patients who can take pills.",
        "<strong>Third line</strong> for cystitis (second line if severe beta-lactam allergy).", "Infected obstructing stones (with cefepime or pip-tazo); ADPKD cyst infection.", "<strong>GU Emergencies</strong>: levofloxacin for men over 35 with orchitis, epididymitis or prostatitis (treat like a UTI)."]),
      moa: "<p>Block bacterial DNA gyrase and topoisomerase (standard teaching); reach good levels in kidney tissue.</p>",
      avoid: ul(["<strong>Pregnancy</strong> (avoid).", "Rising resistance; recent fluoroquinolone use is an MDR risk factor.", "Older adults and those with QT risk (standard teaching)."]),
      se: ul(["<strong>Tendon rupture</strong>, <strong>peripheral neuropathy</strong>, <strong>QT prolongation</strong>.", "A common cause of drug-induced AIN."]),
      pearls: ul(["Very effective, but reserve for complicated infections because of resistance and adverse effects.", "Obese patients may need higher doses."]) + HY("FQ: pyelo and complicated UTI. Tendons, nerves, QT. Not in pregnancy.")
    }, [
      Q("uses", "A healthy 32-year-old with pyelonephritis can take pills and is going home. Which antibiotic fits?", ["Ciprofloxacin (Cipro)", "Nitrofurantoin (Macrobid)", "Fosfomycin (Monurol)", "Methenamine (Hiprex)"], 0, "Fluoroquinolones reach kidney tissue and are used for outpatient pyelonephritis."),
      Q("se", "A 68-year-old on levofloxacin (Levaquin) has sudden heel pain and can't push off. Which adverse effect is this?", ["Achilles tendon rupture", "Gout flare", "Peripheral artery disease", "Plantar wart"], 0, "Fluoroquinolones cause tendon rupture."),
      Q("avoid", "A pregnant woman has pyelonephritis. Why not levofloxacin?", ["Fluoroquinolones are avoided in pregnancy", "It doesn't reach the kidney", "It is too weak", "It causes hyperkalemia"], 0, "Fluoroquinolones are on the avoid list in pregnancy."),
      Q("se", "A 70-year-old on ciprofloxacin and an antiarrhythmic has a new long QT. What links them?", ["Fluoroquinolones prolong the QT", "Ciprofloxacin lowers potassium in all patients", "The UTI prolongs the QT", "It is a lab error"], 0, "QT prolongation is a fluoroquinolone adverse effect."),
      Q("uses", "A 62-year-old has acute prostatitis with stable vital signs and will go home. Which antibiotic fits his age?", ["Levofloxacin (Levaquin)", "Ceftriaxone IM plus doxycycline", "Nitrofurantoin (Macrobid)", "IV vancomycin (Vancocin)"], 0, "Over 35, prostatitis is treated like a UTI with levofloxacin or Bactrim DS.")
    ]),

    Med("med-iv-gram-neg", "IV broad gram-negative antibiotics (ceftriaxone (Rocephin), cefepime, piperacillin-tazobactam (Zosyn), aminoglycosides)", "Inpatient pyelonephritis, urosepsis and infected stones", UTI.concat(["Kidney Stones", "AKI Part II", "GU Emergencies"]), {
      uses: ul(["<strong>Admitted pyelonephritis and urosepsis</strong>: IV broad gram-negative coverage (3rd-generation cephalosporin such as ceftriaxone, a fluoroquinolone, or an aminoglycoside) with fluids, analgesia and antiemetics.",
        "<strong>Pyelonephritis in pregnancy</strong>: IV 3rd-generation cephalosporin until afebrile 48 hours and CVA tenderness is gone.", "<strong>Infected obstructing stone</strong>: cefepime, piperacillin-tazobactam (Zosyn) or ciprofloxacin, with urgent drainage.", "<strong>GU Emergencies</strong>: ceftriaxone IM once + doxycycline for urethritis and for men 35 or younger with orchitis, epididymitis or prostatitis; IV Zosyn for septic prostatitis; Zosyn + vancomycin + clindamycin for Fournier's gangrene."]),
      moa: "<p>Cephalosporins and pip-tazo block cell wall synthesis; aminoglycosides block bacterial protein synthesis (standard teaching).</p>",
      avoid: ul(["<strong>Aminoglycosides</strong> (gentamicin) are <strong>nephrotoxic</strong>: a classic exogenous cause of ATN, and they can waste magnesium."]),
      se: ul(["Aminoglycosides: ATN, ototoxicity (standard teaching).", "Beta-lactams: AIN, C. difficile (standard teaching)."]),
      pearls: ul(["Culture blood and urine <strong>before</strong> antibiotics when possible.", "<strong>De-escalate</strong> to the narrowest drug once the culture allows."]) + HY("Admitted pyelo/urosepsis: IV ceftriaxone-type coverage, culture first, then narrow.")
    }, [
      Q("uses", "A 70-year-old with pyelonephritis is hypotensive with a lactate of 4. Which empiric therapy fits?", ["IV ceftriaxone (Rocephin) plus fluids after cultures", "Oral nitrofurantoin (Macrobid)", "Single-dose fosfomycin (Monurol)", "Phenazopyridine (Pyridium) alone"], 0, "Urosepsis needs IV broad gram-negative coverage after blood and urine cultures."),
      Q("pearls", "Two days into IV ceftriaxone, a patient's culture grows E. coli sensitive to TMP-SMX. What next?", ["De-escalate to the narrower oral drug", "Add vancomycin", "Continue ceftriaxone for 6 weeks", "Stop all antibiotics"], 0, "Narrow therapy once the culture allows."),
      Q("avoid", "A 60-year-old on gentamicin for urosepsis has a rising creatinine and muddy brown casts. What happened?", ["Aminoglycoside-induced ATN", "Pre-renal AKI from dehydration", "Post-strep GN", "Kidney stones"], 0, "Aminoglycosides are a classic exogenous cause of ATN."),
      Q("uses", "A pregnant 28-year-old is admitted with pyelonephritis. Which IV antibiotic fits?", ["A 3rd-generation cephalosporin such as ceftriaxone", "Levofloxacin (Levaquin)", "Doxycycline", "Nitrofurantoin IV"], 0, "Pyelonephritis in pregnancy gets an IV 3rd-generation cephalosporin."),
      Q("uses", "A 25-year-old has urethritis with purulent discharge. Which ceftriaxone (Rocephin) plan fits, with doxycycline?", ["One IM dose", "IV daily for 6 weeks", "Oral daily for 3 days", "No ceftriaxone, doxycycline alone"], 0, "Urethritis gets a single IM ceftriaxone shot for gonorrhea plus doxycycline for chlamydia."),
      Q("uses", "A 60-year-old with acute prostatitis has septic vital signs. Which IV antibiotic does the deck name?", ["Piperacillin-tazobactam (Zosyn)", "Nitrofurantoin IV", "Ceftriaxone IM once", "Fosfomycin (Monurol)"], 0, "Septic prostatitis needs admission and IV piperacillin-tazobactam.")
    ]),

    Med("med-mupirocin", "Mupirocin (Bactroban) and PD infection prevention", "Daily mupirocin at the PD exit site; antifungal cover during PD peritonitis", ["CKD Part III"], {
      uses: ul(["<strong>Daily mupirocin at the peritoneal dialysis catheter exit site</strong>, with clean technique, to prevent exit-site and tunnel infections."]),
      moa: "<p>Topical antibiotic that blocks bacterial protein synthesis, active against staph (standard teaching).</p>",
      avoid: ul(["Not a treatment for peritonitis itself: that needs systemic and intraperitoneal antibiotics."]),
      se: ul(["Local irritation (standard teaching)."]),
      pearls: ul(["PD peritonitis: start broad IV coverage including <strong>Pseudomonas</strong>, then <strong>intraperitoneal antibiotics</strong> for 2-3 weeks.", "Add <strong>fluconazole or nystatin</strong> to prevent a secondary fungal peritonitis.", "Repeated peritonitis may mean removing the catheter."]) + HY("PD: mupirocin at the exit site; peritonitis → IP antibiotics + antifungal cover.")
    }, [
      Q("uses", "A 50-year-old on home peritoneal dialysis asks how to protect his catheter exit site. What does the deck recommend?", ["Daily mupirocin (Bactroban) with clean technique", "Weekly IV vancomycin", "Daily oral ciprofloxacin", "Nothing; exit sites don't get infected"], 0, "Daily mupirocin at the exit site helps prevent PD infections."),
      Q("pearls", "A PD patient is being treated for peritonitis with intraperitoneal antibiotics. What else is added?", ["Fluconazole or nystatin to prevent fungal peritonitis", "Mupirocin alone", "Steroids", "Nothing else"], 0, "An antifungal prevents a secondary fungal peritonitis."),
      Q("avoid", "A PD patient has cloudy fluid and abdominal pain. Is mupirocin enough?", ["No: peritonitis needs IV then intraperitoneal antibiotics", "Yes: apply it twice a day", "Yes: inject it into the catheter", "No: he needs surgery only"], 0, "Mupirocin prevents exit-site infection; peritonitis needs systemic and IP antibiotics.")
    ])
  ]);

  window.GU_MEDS_UROLOGY = L("meds-urology", "Urinary adjuncts and prostate drugs", [

    Med("med-phenazopyridine", "Phenazopyridine (Pyridium, AZO)", "Two days of bladder numbing for dysuria; turns urine and tears orange", UTI, {
      uses: ul(["<strong>Adjunct for dysuria</strong> in UTI: a local bladder anesthetic, used for about <strong>2 days</strong>.", "Not an antibiotic: it doesn't treat the infection."]),
      moa: "<p>Excreted into the urine, where it has a <strong>local anesthetic</strong> effect on the bladder lining.</p>",
      avoid: ul(["Kidney failure (risk of toxicity, standard teaching).", "Using it for more than a couple of days, which can hide a worsening infection (standard teaching)."]),
      se: ul(["<strong>Orange urine and tears</strong> (can stain contact lenses).", "Rare: <strong>acute renal failure</strong>, <strong>hemolytic anemia</strong>, <strong>methemoglobinemia</strong>."]),
      pearls: ul(["It makes the <strong>urine dipstick unreliable</strong>: send the urine before starting it.", "Orange urine is not blood.", "Other adjuncts: drink more fluids and void often."]) + HY("Pyridium: 2 days, orange everything, ruins the dipstick.")
    }, [
      Q("se", "A woman on phenazopyridine (Pyridium) calls frightened because her urine is bright orange. What do you tell her?", ["It's an expected harmless color change", "She has blood in her urine", "She needs the ED now", "She has liver failure"], 0, "Phenazopyridine colors urine and tears orange."),
      Q("pearls", "Why collect a urine sample before a patient starts phenazopyridine?", ["It makes dipstick results unreliable", "It kills all bacteria", "It raises the white count", "It causes proteinuria"], 0, "The dye interferes with dipstick color readings."),
      Q("se", "A 70-year-old who took phenazopyridine for weeks is cyanotic with a normal oxygen level on the gas. Which rare effect fits?", ["Methemoglobinemia", "Hyperkalemia", "Tendon rupture", "Hypercalcemia"], 0, "Methemoglobinemia is a rare phenazopyridine adverse effect."),
      Q("uses", "Does phenazopyridine treat a UTI?", ["No: it only numbs the bladder", "Yes: it kills E. coli", "Yes: it replaces antibiotics", "Only in men"], 0, "Phenazopyridine is a local anesthetic, not an antibiotic.")
    ]),

    Med("med-methenamine", "Methenamine hippurate (Hiprex)", "Antibiotic-sparing UTI prevention: becomes formaldehyde in acidic urine, no resistance", UTI, {
      uses: ul(["<strong>Prevention of recurrent UTI</strong> without antibiotics."]),
      moa: "<p>A urinary antiseptic: in the urine it converts to <strong>formaldehyde</strong>, which kills bacteria; bacteria <strong>don't develop resistance</strong> to it.</p>",
      avoid: ul(["Not a treatment for an active infection (standard teaching).", "Severe kidney or liver disease (standard teaching)."]),
      se: ul(["GI upset, bladder irritation (standard teaching)."]),
      pearls: ul(["Reassess prevention at 3-6 months.", "Alternatives: low-dose antibiotics (continuous or postcoital) and vaginal estrogen after menopause."]) + HY("Hiprex: formaldehyde in the urine, no resistance.")
    }, [
      Q("uses", "A 55-year-old with three UTIs a year wants prevention without antibiotics or resistance. Which drug fits?", ["Methenamine hippurate (Hiprex)", "Nitrofurantoin (Macrobid) daily", "Ciprofloxacin (Cipro) weekly", "Phenazopyridine (Pyridium)"], 0, "Methenamine is an antibiotic-sparing urinary antiseptic."),
      Q("moa", "How does methenamine prevent UTIs?", ["It turns into formaldehyde in the urine", "It blocks bacterial folate synthesis", "It numbs the bladder", "It acidifies the blood"], 0, "Methenamine releases formaldehyde, which bacteria don't become resistant to."),
      Q("uses", "A woman has an active febrile UTI. Is methenamine the right drug now?", ["No: it is for prevention, not treatment", "Yes: it is first line for pyelo", "Yes: it works in one dose", "No: it is only for men"], 0, "Methenamine prevents recurrence but doesn't treat active infection.")
    ]),

    Med("med-vaginal-estrogen", "Vaginal estrogen (estradiol cream (Estrace), conjugated estrogens cream (Premarin), estradiol tablet (Vagifem), estradiol ring (Estring))", "Prevents recurrent UTI in postmenopausal women with atrophic vaginitis", UTI, {
      uses: ul(["<strong>Recurrent UTI in postmenopausal women with atrophic vaginitis</strong> (genitourinary syndrome of menopause)."]),
      moa: "<p>Restores the vaginal lining and its protective flora, which keeps uropathogens from colonizing (standard teaching).</p>",
      avoid: ul(["Estrogen-sensitive cancers: discuss risks (standard teaching)."]),
      se: ul(["Local irritation; minimal systemic absorption (standard teaching)."]),
      pearls: ul(["In older women, recurrent culture-negative dysuria may be genitourinary syndrome of menopause rather than infection.", "Product names are standard teaching; the deck says vaginal estrogen."]) + HY("Postmenopausal + atrophy + recurrent UTI = vaginal estrogen.")
    }, [
      Q("uses", "A 67-year-old with vaginal dryness and four UTIs this year wants prevention. Which treatment targets the cause?", ["Vaginal estrogen", "Oral testosterone", "Daily ciprofloxacin (Cipro)", "Phenazopyridine (Pyridium)"], 0, "Vaginal estrogen treats atrophic vaginitis that drives recurrent UTIs."),
      Q("pearls", "A 70-year-old has recurrent dysuria with negative cultures and vaginal atrophy. What should you consider?", ["Genitourinary syndrome of menopause", "Drug-resistant pyelonephritis", "Bladder stones in every case", "Testicular torsion"], 0, "Culture-negative dysuria in older women may be genitourinary syndrome of menopause."),
      Q("moa", "Why does vaginal estrogen lower UTI risk after menopause?", ["It restores the vaginal lining and protective flora", "It kills bacteria in the bladder", "It acidifies the blood", "It numbs the urethra"], 0, "Estrogen rebuilds the lining and flora that keep uropathogens away.")
    ]),

    Med("med-tamsulosin", "Tamsulosin (Flomax)", "Uroselective alpha-1A blocker: BPH symptoms and medical expulsion of distal ureteral stones", ["Kidney Stones", "Urology Disorders"], {
      uses: ul(["<strong>BPH</strong>: 3rd-generation (uroselective, alpha-1A) alpha-blocker for bothersome LUTS; works in days; can be taken any time of day (Urology Disorders).", "<strong>Medical expulsion therapy (MET)</strong>: strongly recommended for stones <strong>10 mm or less in the distal ureter</strong> (most effective over 5 mm); conditional for mid or proximal ureter.", "Used for up to <strong>4 weeks</strong>.", "Acceptable in pregnancy."]),
      moa: "<p>Blocks <strong>alpha-1 receptors</strong> in ureteral smooth muscle → the ureter relaxes → stones pass faster, with less pain and fewer hospitalizations.</p>",
      avoid: ul(["Infection or obstruction with infection: drain first rather than wait.", "Low blood pressure (standard teaching)."]),
      se: ul(["<strong>Orthostatic hypotension</strong> (dizziness on standing).", "<strong>Intraoperative floppy iris syndrome</strong> during cataract surgery.", "Ejaculatory dysfunction.", "In women, relaxing the outlet can cause stress leaks."]),
      pearls: ul(["Extra hypotension with PDE-5 inhibitors.", "AUA: stones under 1 cm can get tamsulosin, SWL or URS.", "Send home with a <strong>strainer</strong> to catch the stone for analysis."]) + HY("Flomax: distal stone ≤ 10 mm, up to 4 weeks, watch orthostasis.")
    }, [
      Q("uses", "A 38-year-old has a 6 mm stone in the distal ureter, no infection and controlled pain. Which drug helps it pass?", ["Tamsulosin (Flomax)", "Allopurinol (Zyloprim)", "Potassium citrate (Urocit-K)", "Hydrochlorothiazide (Microzide)"], 0, "Alpha-blockers relax the ureter in medical expulsion therapy."),
      Q("se", "A 60-year-old started tamsulosin for a stone and nearly fainted getting out of bed. Why?", ["Orthostatic hypotension from alpha-blockade", "Hypoglycemia", "Hyperkalemia", "A stone in the other kidney"], 0, "Alpha-blockers can cause orthostatic hypotension."),
      Q("uses", "How long is tamsulosin usually tried for a ureteral stone?", ["Up to 4 weeks", "1 day", "6 months", "For life"], 0, "Most stones that pass do so within 4 weeks, the usual MET trial."),
      Q("avoid", "A 45-year-old with an obstructing stone has a fever and pyuria. Should he go home on tamsulosin?", ["No: infection with obstruction needs drainage first", "Yes: tamsulosin treats the infection", "Yes: with a strainer only", "No: he needs allopurinol instead"], 0, "An infected obstructed kidney is an emergency: drain first."),
      Q("se", "A 72-year-old on tamsulosin (Flomax) for BPH is booked for cataract surgery. Which complication should the eye surgeon expect?", ["Floppy iris syndrome", "Acute angle-closure glaucoma", "Retinal detachment", "Corneal ulcer"], 0, "Alpha-1 blockade relaxes the iris dilator muscle."),
      Q("moa", "Why does tamsulosin (Flomax) cause less orthostasis than terazosin (Hytrin)?", ["It is uroselective for alpha-1A receptors in the prostate", "It is a 5-ARI", "It also blocks alpha-2", "It is taken only once a week"], 0, "Third-generation alpha-blockers favor prostatic alpha-1A receptors.")
    ]),

    Med("med-5ari", "5-alpha reductase inhibitors (finasteride (Proscar), dutasteride (Avodart))", "BPH drugs that shrink a large prostate and halve the PSA; add 2 to the PSA and refer for a rise of 0.5", ["GU Malignancy", "Men's Health & Pharmacology", "Urology Disorders"], {
      uses: ul(["<strong>BPH with a prostate over 50-60 g</strong>: shrinks it about 25% and <strong>slows progression</strong>; up to 6 months to work; continue indefinitely, no titration.", "Combined with an alpha-blocker for severe symptoms (IPSS 20+), or with tadalafil (Cialis) for BPH plus ED.", "Finasteride can suppress hematuria from BPH; finasteride is also Propecia for hair loss."]),
      moa: "<p>Block <strong>5-alpha reductase</strong>, which turns testosterone into <strong>DHT</strong> in the prostate → the prostate shrinks (standard teaching).</p>",
      avoid: ul(["Can lower libido and cause ED: in a man with low libido on a 5-ARI, it may be possible to stop it and try another BPH treatment."]),
      se: ul(["<strong>Decreased libido</strong>, ED (5-ARIs are on the list of drugs that cause ED); more sexual side effects than alpha-blockers.", "Mood effects (depression).", "Finasteride is linked to a higher rate of <strong>high-grade prostate cancer</strong>.", "<strong>Pregnancy Category X</strong>; use with caution in liver impairment."]),
      pearls: ul(["They <strong>lower the PSA</strong>: the deck adds <strong>2</strong> to the measured value.", "On a 5-ARI, a PSA rise of <strong>0.5 or more</strong> goes to urology."]) + HY("Proscar/Avodart: add 2 to the PSA; rise ≥ 0.5 → urology.")
    }, [
      Q("pearls", "A 67-year-old on finasteride (Proscar) has a PSA of 2.3. How should you interpret it?", ["Add 2: treat it as 4.3", "Read it as 2.3, normal", "Double it to 4.6", "Ignore PSA on finasteride"], 0, "5-ARIs lower PSA, so the deck adds 2 to the result."),
      Q("pearls", "A 72-year-old on dutasteride (Avodart) had a PSA rise of 0.6 this year. What next?", ["Refer to urology", "Recheck in 5 years", "Stop dutasteride and ignore it", "Start testosterone"], 0, "On a 5-ARI, a rise of 0.5 or more goes to urology."),
      Q("se", "A 64-year-old on finasteride for BPH complains of low libido. What does the deck suggest?", ["Consider stopping it and trying another BPH therapy", "Add testosterone gel", "Start paroxetine", "Double the finasteride"], 0, "5-ARIs can lower libido; stopping and switching BPH therapy may help."),
      Q("moa", "How do finasteride and dutasteride shrink the prostate?", ["They block conversion of testosterone to DHT", "They relax prostate smooth muscle", "They block LH release", "They kill prostate cells directly"], 0, "5-alpha reductase makes DHT, which drives prostate growth."),
      Q("moa", "Which 5-ARI blocks both type I and type II 5-alpha reductase?", ["Dutasteride (Avodart)", "Finasteride (Proscar)", "Tamsulosin (Flomax)", "Tadalafil (Cialis)"], 0, "Dutasteride blocks both types and lowers DHT faster."),
      Q("uses", "A 64-year-old with moderate LUTS has a 30 g prostate and asks for finasteride. Why is it a poor fit?", ["5-ARIs work best in prostates over 50-60 g", "It only works in women", "It works in one day", "It raises blood pressure"], 0, "A small gland has little bulk for a 5-ARI to shrink."),
      Q("avoid", "A man on finasteride (Proscar) asks whether his pregnant partner may handle broken tablets. What do you say?", ["No, it is Category X and can harm a male fetus", "Yes, it is completely safe", "Only after 20 weeks", "Only with a mask"], 0, "Blocking DHT disrupts male fetal genital development.")
    ])
  ]);
}());
