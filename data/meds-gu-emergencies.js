/*
  Medications: GU Emergencies drugs (GU Medications tool).
  Source: gu-emergencies slides 23 (scrotal abscess), 30 (Fournier's), 37/44/51/58
  (orchitis, epididymitis, prostatitis, urethritis), 71 (phimosis), 81 (balanitis),
  152 (priapism), 163-164 (drugs that cause retention). No doses tested (no GU
  Emergencies LO asks for them). Only append questions.
*/
(function () {
  "use strict";
  var H = window.DiseaseContent, M = window.MedContent;
  var Tbl = H.Tbl, HY = H.HY, Q = H.Q, L = H.L, Med = M.Med, Guide = M.Guide, ul = M.ul;
  var EM = ["GU Emergencies"];

  window.GU_MEDS_EMERGENCY = L("meds-emergency", "GU emergency drugs", [

    Med("med-doxycycline", "Doxycycline (Vibramycin, Doryx)", "Chlamydia half of the STI pair with ceftriaxone; also an oral choice after draining a scrotal abscess", EM, {
      uses: ul(["<strong>Men 35 or younger</strong> with orchitis, epididymitis, prostatitis or urethritis: <strong>ceftriaxone (Rocephin) IM once + doxycycline</strong> (treat like an STI).",
        "Urethritis at any age: ceftriaxone + doxycycline, since gonorrhea and chlamydia often occur together.", "One of three oral options after I&amp;D of a <strong>scrotal abscess</strong> (with Bactrim or clindamycin)."]),
      moa: "<p>A tetracycline: binds the bacterial 30S ribosome and blocks protein synthesis (standard teaching). Covers <strong>chlamydia</strong>; ceftriaxone covers gonorrhea.</p>",
      avoid: ul(["Pregnancy and young children: stains developing teeth and bone (standard teaching)."]),
      se: ul(["Photosensitivity, GI upset, pill esophagitis: take upright with water (standard teaching)."]),
      pearls: ul(["Course length differs by diagnosis: about 10 days for orchitis, epididymitis and urethritis, 14 for prostatitis (deck).", "Epididymitis treatment may last 1-3 months.", "Failure to respond suggests reinfection or superinfection."]) + HY("≤ 35 = STI = ceftriaxone + doxycycline.")
    }, [
      Q("uses", "A 23-year-old has a tender swollen epididymis and normal flow on ultrasound. Ceftriaxone (Rocephin) is given IM; which oral drug goes with it?", ["Doxycycline (Vibramycin)", "Nitrofurantoin (Macrobid)", "Tamsulosin (Flomax)", "Fluconazole (Diflucan)"], 0, "Men 35 or younger are treated like an STI, and doxycycline covers the chlamydia that ceftriaxone misses."),
      Q("uses", "A 20-year-old with urethral discharge gets ceftriaxone IM. Why add doxycycline (Vibramycin)?", ["Chlamydia often comes with gonorrhea", "Doxycycline boosts the ceftriaxone level", "It treats the dysuria directly", "It prevents a yeast infection"], 0, "Gonorrhea and chlamydia often occur together, so urethritis is treated for both."),
      Q("uses", "After draining a scrotal abscess in a 29-year-old, which oral antibiotic is one of the deck's three options?", ["Doxycycline (Vibramycin)", "Nitrofurantoin (Macrobid)", "Fosfomycin (Monurol)", "Cephalexin (Keflex)"], 0, "Bactrim, doxycycline or clindamycin cover the skin and urethral organisms behind scrotal abscesses.")
    ]),

    Med("med-clindamycin", "Clindamycin (Cleocin)", "Oral option after scrotal abscess drainage; IV part of the Fournier's regimen", EM, {
      uses: ul(["Oral option after I&amp;D of a <strong>scrotal abscess</strong> (with Bactrim or doxycycline).", "IV in <strong>Fournier's gangrene</strong>: Zosyn + vancomycin + <strong>clindamycin</strong> (or a carbapenem)."]),
      moa: "<p>Blocks the bacterial 50S ribosome; covers staph, strep and <strong>anaerobes</strong>, and turns off toxin production in necrotizing infection (standard teaching).</p>",
      avoid: ul(["Prior C. difficile colitis (standard teaching)."]),
      se: ul(["<strong>C. difficile diarrhea</strong> is the classic risk (standard teaching).", "GI upset, rash (standard teaching)."]),
      pearls: ul(["Fournier's is a <strong>mixed aerobic and anaerobic</strong> infection, which is why clindamycin is in the regimen."]) + HY("Clinda: skin abscess pill; Fournier's toxin and anaerobe cover.")
    }, [
      Q("uses", "A 57-year-old with Fournier's gangrene is started on piperacillin-tazobactam (Zosyn) and vancomycin. Which third IV drug does the deck add?", ["Clindamycin (Cleocin)", "Nitrofurantoin (Macrobid)", "Doxycycline by mouth", "Fluconazole (Diflucan)"], 0, "Fournier's is a mixed aerobic-anaerobic necrotizing infection, and clindamycin adds anaerobic and toxin coverage."),
      Q("se", "Ten days after clindamycin for a scrotal abscess, a 45-year-old has profuse watery diarrhea. What should you suspect?", ["C. difficile colitis", "Mumps orchitis", "Fournier's gangrene", "Lactose intolerance"], 0, "Clindamycin is the classic antibiotic behind C. difficile diarrhea (standard teaching)."),
      Q("uses", "A 31-year-old with a drained scrotal abscess has a sulfa allergy. Which oral antibiotic from the deck still fits?", ["Clindamycin (Cleocin)", "Bactrim DS", "Nitrofurantoin (Macrobid)", "Phenazopyridine (Pyridium)"], 0, "Doxycycline or clindamycin replace Bactrim when sulfa can't be used.")
    ]),

    Med("med-necrotizing", "Fournier's IV regimen: carbapenem (meropenem (Merrem)) or Zosyn + vancomycin (Vancocin) + clindamycin", "Early broad IV cover for Fournier's gangrene, together with surgery", EM, {
      uses: ul(["<strong>Fournier's gangrene</strong>: early IV antibiotics effective against aerobes and anaerobes: an <strong>IV carbapenem</strong> OR <strong>piperacillin-tazobactam (Zosyn) + vancomycin + clindamycin</strong>.",
        "Given with early surgical drainage and debridement, aggressive IV fluids, labs (CBC, CMP, lactate, blood cultures, UA/culture) and CT with contrast."]),
      moa: "<p>Carbapenems and Zosyn are broad beta-lactams covering gram-negatives and anaerobes; vancomycin covers MRSA; clindamycin covers anaerobes and toxins (standard teaching).</p>",
      avoid: ul(["Antibiotics never replace debridement: dead tissue must be cut away.", "Vancomycin is nephrotoxic (an ATN cause) (standard teaching)."]),
      se: ul(["Vancomycin: kidney injury, red man (infusion) reaction (standard teaching).", "Carbapenems: seizures at high levels (standard teaching)."]),
      pearls: ul(["Suspect Fournier's when the patient looks sick with <strong>pain out of proportion</strong> to the exam.", "Consider hyperbaric oxygen."]) + HY("Fournier's: carbapenem OR Zosyn + vanc + clinda, plus the surgeon.")
    }, [
      Q("uses", "A 61-year-old with diabetes has scrotal crepitus, bullae and septic shock. Which single IV antibiotic choice from the deck could replace the three-drug combination?", ["An IV carbapenem such as meropenem (Merrem)", "Oral nitrofurantoin (Macrobid)", "IM ceftriaxone (Rocephin) once", "Topical bacitracin"], 0, "The deck's Fournier's options are an IV carbapenem or Zosyn + vancomycin + clindamycin."),
      Q("avoid", "A 55-year-old with Fournier's gangrene is improving on IV antibiotics. Does he still need the surgeon?", ["Yes, he needs drainage and debridement", "No, the antibiotics are enough", "Only if his cultures are negative", "Only if fever lasts a week"], 0, "Necrotic fascia must be debrided early, because antibiotics can't reach dead tissue."),
      Q("uses", "Why does the Fournier's regimen include vancomycin (Vancocin)?", ["To cover MRSA in the mixed infection", "To cover fungal infection", "To treat the pain", "To lower the potassium"], 0, "Vancomycin adds MRSA coverage to the broad aerobic-anaerobic regimen (standard teaching).")
    ]),

    Med("med-topical-antifungal", "Topical azole antifungals (clotrimazole (Lotrimin), miconazole (Micatin, Monistat-Derm))", "Candidal balanitis and balanoposthitis", EM, {
      uses: ul(["<strong>Candidal balanitis/balanoposthitis</strong>: 1% clotrimazole or 2% miconazole applied twice daily, with warm soaks."]),
      moa: "<p>Azoles block ergosterol synthesis in the fungal cell membrane (standard teaching).</p>",
      avoid: ul(["Not for bacterial balanitis (use bacitracin) or contact dermatitis (use hydrocortisone)."]),
      se: ul(["Local burning or irritation (standard teaching)."]),
      pearls: ul(["Confirm with a <strong>KOH swab</strong> (hyphae).", "Candida accounts for 15-20% of balanitis, mostly in the elderly or immunosuppressed: ask about diabetes and HIV."]) + HY("Hyphae on KOH → clotrimazole or miconazole, then look for diabetes.")
    }, [
      Q("uses", "A KOH swab from a 66-year-old's red, itchy glans shows hyphae. Which treatment fits?", ["Clotrimazole cream (Lotrimin)", "Bacitracin ointment", "Hydrocortisone 1% cream (Cortaid)", "Betamethasone cream (Diprolene)"], 0, "Candidal balanitis is treated with topical clotrimazole or miconazole."),
      Q("pearls", "A 48-year-old with no known illness needs miconazole for candidal balanitis. What else should you check?", ["A glucose or A1c for undiagnosed diabetes", "A testicular ultrasound", "A retrograde urethrogram", "A PSA level"], 0, "Candidal balanitis may be the first sign of undiagnosed immunosuppression such as diabetes."),
      Q("avoid", "A 30-year-old's balanitis began after a new scented soap, and his KOH swab is negative. Is clotrimazole the right drug?", ["No, contact dermatitis needs hydrocortisone", "Yes, every balanitis gets clotrimazole", "Yes, but in double strength", "No, he needs IV antibiotics"], 0, "Antifungals treat Candida, while contact dermatitis is treated with hydrocortisone and avoiding the irritant.")
    ]),

    Med("med-topical-steroid", "Topical steroids (betamethasone (Diprolene) 0.05%, hydrocortisone 1% (Cortaid))", "Betamethasone for phimosis; hydrocortisone for contact-dermatitis balanitis", EM, {
      uses: ul(["<strong>Phimosis</strong>: betamethasone cream 0.05% on the foreskin for 4-6 weeks, with stretching, before considering circumcision.", "<strong>Allergic/contact dermatitis balanitis</strong>: hydrocortisone 1% once or twice daily and avoid the irritant."]),
      moa: "<p>Steroids calm inflammation and thin the tight foreskin ring so it stretches (standard teaching).</p>",
      avoid: ul(["Not a treatment for Candida or bacterial infection on their own (standard teaching)."]),
      se: ul(["Skin thinning with long or strong use (standard teaching)."]),
      pearls: ul(["Infectious phimosis gets antibiotics for the UTI or STI first.", "Refer to urology for circumcision if it fails."]) + HY("Tight foreskin → betamethasone; soap rash on the glans → hydrocortisone.")
    }, [
      Q("uses", "An 8-year-old has phimosis with painful erections and ballooning when he voids. Which topical drug does the deck use?", ["Betamethasone 0.05% (Diprolene)", "Clotrimazole 1% (Lotrimin)", "Bacitracin ointment", "Lidocaine jelly"], 0, "Topical betamethasone plus stretching loosens a phimotic foreskin."),
      Q("uses", "A 40-year-old's red, itchy glans followed a new laundry detergent; swabs are negative. Which cream fits?", ["Hydrocortisone 1% (Cortaid)", "Miconazole 2% (Micatin)", "Bacitracin ointment", "Betamethasone for 6 months"], 0, "Contact dermatitis balanitis is treated with 1% hydrocortisone and avoiding the irritant."),
      Q("pearls", "A 7-year-old's phimosis hasn't improved after 6 weeks of betamethasone and stretching. What is next?", ["Referral to urology for circumcision", "Forced retraction in the ED", "IV antibiotics", "No further care"], 0, "Phimosis that fails topical steroids is referred to urology for circumcision.")
    ]),

    Med("med-bacitracin", "Bacitracin (topical)", "Bacterial balanitis (cellulitis) of the glans or foreskin", EM, {
      uses: ul(["<strong>Bacterial balanitis/balanoposthitis</strong> (cellulitis): topical bacitracin four times daily, with oral or IV antibiotics if severe."]),
      moa: "<p>Blocks bacterial cell wall synthesis; active against skin gram-positives (standard teaching).</p>",
      avoid: ul(["Severe or spreading infection needs oral or IV antibiotics, not bacitracin alone."]),
      se: ul(["Contact allergy (standard teaching)."]),
      pearls: ul(["Every balanitis also gets warm soaks and hygiene teaching; avoid retracting the foreskin."]) + HY("Balanitis by cause: Candida → azole, bacteria → bacitracin, irritant → hydrocortisone.")
    }, [
      Q("uses", "A 50-year-old has red, tender, swollen balanoposthitis with no hyphae on KOH and no soap change. Which topical drug fits?", ["Bacitracin ointment", "Clotrimazole cream", "Hydrocortisone 1% cream", "Betamethasone 0.05% cream"], 0, "Bacterial balanitis (cellulitis) is treated with topical bacitracin."),
      Q("avoid", "A 70-year-old's balanitis cellulitis is spreading up the shaft with fever. Is bacitracin enough?", ["No, he needs oral or IV antibiotics", "Yes, four times a day", "Yes, with a steroid cream", "No, he needs an antifungal"], 0, "Severe bacterial balanitis needs oral or IV antibiotics."),
      Q("pearls", "Besides bacitracin, what care does the deck give every patient with balanitis?", ["Warm soaks twice a day and hygiene teaching", "Forced retraction twice a day", "Daily scrotal ice packs", "A suprapubic catheter"], 0, "Warm soaks and teaching proper cleaning of the prepuce are part of all balanitis care.")
    ]),

    Med("med-priapism-alpha", "Alpha agonists for priapism (phenylephrine (Neo-Synephrine), epinephrine (Adrenalin), pseudoephedrine (Sudafed), terbutaline)", "Injected into the corpus cavernosum after aspiration to end priapism", EM, {
      uses: ul(["<strong>Priapism</strong>: aspiration of the corpus cavernosum with an <strong>alpha agonist injection</strong> (phenylephrine or epinephrine; the deck also lists pseudoephedrine and terbutaline), with urology.", "Ice packs first (often unsuccessful); <strong>shunt surgery</strong> if these fail."]),
      moa: "<p>Alpha-1 stimulation contracts cavernosal smooth muscle and arteries, so blood drains out and the erection ends (standard teaching).</p>",
      avoid: ul(["Severe hypertension or heart disease: watch BP and heart rate (standard teaching)."]),
      se: ul(["Hypertension, reflex bradycardia, palpitations, headache (standard teaching)."]),
      pearls: ul(["The same alpha agonists (and beta agonists like terbutaline) are on the list of drugs that <strong>cause urinary retention</strong>.", "Impotence is a frequent complication of priapism whatever the treatment."]) + HY("Priapism ≥ 4 h → aspirate + phenylephrine → shunt if it fails.")
    }, [
      Q("uses", "A 26-year-old with sickle cell disease has had a painful erection for 7 hours. After corporal aspiration, which drug is injected?", ["Phenylephrine (Neo-Synephrine)", "Sildenafil (Viagra)", "Alprostadil (Caverject)", "Tamsulosin (Flomax)"], 0, "An alpha agonist like phenylephrine contracts cavernosal smooth muscle to end the priapism."),
      Q("moa", "How does phenylephrine end priapism?", ["Alpha-1 contraction lets blood drain out", "It blocks PDE-5 in the penis", "It thins the blood", "It numbs the cavernosal nerves"], 0, "Alpha-1 stimulation contracts cavernosal smooth muscle and arteries so blood leaves the penis (standard teaching)."),
      Q("pearls", "A 70-year-old with BPH uses pseudoephedrine (Sudafed) for a cold. Besides its use in priapism, what problem can it cause him?", ["Acute urinary retention", "Priapism", "Hyperkalemia", "Testicular torsion"], 0, "Alpha agonists like pseudoephedrine tighten the bladder outlet and are a listed cause of urinary retention.")
    ]),

    Guide("guide-scrotal-abx", "Scrotal and urethral infections: which antibiotic when", "The age-35 rule and the regimens from GU Emergencies", EM, [
      H.S("rule", "The age rule", Tbl(["Patient", "Likely bugs", "Treat like", "Drugs"], [
        ["<strong>35 or younger</strong>", "Gonorrhea, chlamydia", "An STI", "<strong>Ceftriaxone (Rocephin) IM once + doxycycline (Vibramycin)</strong>"],
        ["<strong>Over 35</strong>", "E. coli, Pseudomonas", "A UTI", "<strong>Levofloxacin (Levaquin)</strong> OR <strong>TMP-SMX (Bactrim DS)</strong>"]
      ]) + "<p>Applies to orchitis, epididymitis and prostatitis (14 days for prostatitis, 10 for the others). Urethritis is ceftriaxone + doxycycline at any age.</p>"),
      H.S("other", "Other emergencies", Tbl(["Situation", "Drugs"], [
        ["Scrotal abscess after I&amp;D", "One of Bactrim DS, doxycycline (Vibramycin), clindamycin (Cleocin); IV and admit if immunocompromised"],
        ["Fournier's gangrene", "IV carbapenem (meropenem (Merrem)) OR Zosyn + vancomycin (Vancocin) + clindamycin, plus debridement"],
        ["Septic prostatitis", "Admit, IV piperacillin-tazobactam (Zosyn)"],
        ["Febrile or septic epididymitis", "Consider admission for IV antibiotics"],
        ["Balanitis", "Candida: clotrimazole/miconazole; bacterial: bacitracin; contact: hydrocortisone 1%"]
      ]))
    ], [
      Q("rule", "A 52-year-old has orchitis with pyuria after a recent cystoscopy. Which plan fits the deck's age rule?", ["Levofloxacin (Levaquin) or Bactrim DS", "Ceftriaxone IM + doxycycline", "Clotrimazole cream", "IV vancomycin alone"], 0, "Over 35, orchitis is treated like a UTI because gut gram-negatives are the likely cause."),
      Q("rule", "A 33-year-old has acute prostatitis with stable vital signs. Which regimen fits?", ["Ceftriaxone IM + doxycycline", "Levofloxacin alone", "IV Zosyn and admission", "Nitrofurantoin (Macrobid)"], 0, "At 35 or younger, prostatitis is treated like an STI with ceftriaxone plus doxycycline."),
      Q("other", "A 63-year-old with prostatitis has a fever of 39.5 °C and a BP of 84/50. What is the plan?", ["Admit and give IV piperacillin-tazobactam (Zosyn)", "Discharge on levofloxacin", "Ceftriaxone IM once and discharge", "Doxycycline and urology follow-up"], 0, "Septic vital signs mean prostatitis needs hospitalization and IV Zosyn.")
    ]),

    Guide("guide-retention-drugs", "Drugs that cause urinary retention", "Pharmacologic causes of acute urinary retention from GU Emergencies", EM, [
      H.S("list", "The deck's list", Tbl(["Group", "Examples"], [
        ["<strong>Alpha-adrenergic agonists</strong> (tighten the bladder neck)", "Ephedrine, pseudoephedrine (Sudafed), phenylephrine"],
        ["<strong>Beta-adrenergic agonists</strong> (relax the detrusor)", "Isoproterenol, metaproterenol, terbutaline"],
        ["<strong>Anticholinergic effects</strong> (weak detrusor)", "Anticholinergics, antihistamines, antidepressants, antipsychotics, Parkinson's agents, muscle relaxants"],
        ["<strong>Others on the list</strong>", "Antiarrhythmics, anticoagulants (clots), hormonal agents, antihypertensives, ecstasy"]
      ]) + HY("Old man with BPH + cold medicine or a sleeping pill = retention. Catheter first, then find the cause.")),
      H.S("plan", "What to do", "<p>Bladder scan (≥ 300 mL post-void), prompt catheter, then UA/culture and BMP; home with a leg bag and urology in 3-7 days. Stop the offending drug (standard teaching).</p>")
    ], [
      Q("list", "A 77-year-old with BPH started diphenhydramine (Benadryl) to sleep and now can't urinate. Why?", ["Its anticholinergic effect weakens the detrusor", "It tightens the urethra by alpha stimulation", "It causes a urethral stricture", "It causes kidney stones"], 0, "Antihistamines have anticholinergic effects that weaken bladder contraction (standard teaching on the mechanism)."),
      Q("list", "Which drug pair is on the deck's list of retention causes?", ["Pseudoephedrine and terbutaline", "Nitrofurantoin and fosfomycin", "Clotrimazole and bacitracin", "Mupirocin and methenamine"], 0, "Alpha agonists like pseudoephedrine and beta agonists like terbutaline are listed pharmacologic causes."),
      Q("plan", "A 74-year-old on an antipsychotic is in painful retention with 700 mL on bladder scan. What comes first?", ["Place a urinary catheter", "Stop the drug and wait", "Start tamsulosin and recheck", "Order a CT first"], 0, "Relieve acute retention with a catheter first, then address the cause.")
    ])
  ]);
}());
