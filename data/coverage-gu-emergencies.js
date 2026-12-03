/* Coverage map: GU Emergencies (Marriott). Objectives verbatim; sub-objectives = exam-testable points.
   No doses (no LO asks for them). Only append sub-objectives (ids are progress keys). */
(function () {
  "use strict";
  var O = QuestionsHub.O, U = QuestionsHub.U;
  QuestionsHub.lecture({
    id: "gu-emergencies", title: "GU Emergencies", short: "Emergencies", by: "Marriott",
    decks: { "": "gu-emergencies" },
    objectives: [
      O(1, "Compare and contrast the pathophysiology, clinical features, clinical pearls, and emergency treatment of testicular torsion and torsion of testicular appendix.", [
        U(1, "Torsion pathophysiology: poor fixation of the lower pole to the tunica vaginalis lets the testis twist on its cord, blocking arterial inflow and venous outflow", "4"),
        U(2, "Torsion features: teens (16-18), sudden unilateral pain, swelling, nausea/vomiting, abdominal pain, horizontal (bell clapper) testis", "6"),
        U(3, "Torsion pearls: absent cremasteric reflex, prior self-resolving episodes, often during sleep, groin/abdominal pain without scrotal pain, bimodal (infancy and adolescence)", "7"),
        U(4, "Torsion treatment: immediate ultrasound and emergent urology (orchiopexy, or orchiectomy if infarcted); infarct within 6 hours", "9"),
        U(5, "Open-book manual detorsion in the first 3 hours: pain eases if right (up to 3 rotations), turn the other way if pain worsens", "9"),
        U(6, "Appendix torsion: vestigial remnant at the anterosuperior testis twists and necroses; boys 10-16, more gradual pain, firm tender nodule, reactive hydrocele", "11-13"),
        U(7, "Blue dot sign is pathognomonic for appendix torsion", "14"),
        U(8, "Appendix torsion treatment: ultrasound and urgent urology; often analgesics and rest, the appendage calcifies in 1-2 weeks", "16"),
        U(9, "Differential of acute scrotal pain: torsion, appendix torsion, epididymitis, orchitis, trauma, hernia, tumor", "8, 15")
      ]),
      O(2, "Compare and contrast the pathophysiology, clinical features, clinical pearls, and emergency treatment of scrotal abscess and Fournier’s gangrene.", [
        U(1, "Scrotal abscess causes: bacterial epididymitis (most common), infected hair follicles, extravasated infected urine; skin staph/strep or urethral GC/chlamydia/E. coli", "18"),
        U(2, "Scrotal abscess features: induration becoming fluctuant, progressive pain, erythema, usually no fever", "20"),
        U(3, "Scrotal abscess treatment: I&D plus an oral antibiotic (Bactrim, doxycycline or clindamycin); IV and admission if immunocompromised; sitz baths; treat early to prevent Fournier's", "21, 23"),
        U(4, "Fournier's: necrotizing fasciitis of the perineum and scrotum, mixed aerobic and anaerobic; risks diabetes, long-term Foley, urethral trauma, immunosuppression, IV drug use", "25"),
        U(5, "Fournier's features: severe abdominal pain spreading to the perineum, fever, tachycardia, hypotension, tense edema, bullae, crepitus; pain out of proportion to exam", "27-28"),
        U(6, "Fournier's treatment: early broad IV antibiotics (carbapenem or Zosyn + vancomycin + clindamycin) and early surgical debridement", "30"),
        U(7, "Fournier's interim care: aggressive IV fluids, CBC, CMP, lactate, blood cultures, UA/culture, CT abdomen/pelvis with contrast; consider hyperbaric oxygen", "30")
      ]),
      O(3, "Recognize the pathogens, clinical features, clinical pearls, and emergency treatment/follow-up of orchitis, epididymitis, prostatitis, and urethritis.", [
        U(1, "Age rule for pathogens: 35 or younger think gonorrhea/chlamydia (treat like an STI: ceftriaxone + doxycycline); over 35 think E. coli/Pseudomonas (treat like a UTI: levofloxacin or Bactrim)", "32, 37, 39, 44, 51"),
        U(2, "Orchitis: mostly infectious, unilateral 70%; mumps orchitis 4-7 days after parotitis; boggy tender epididymis suggests bacterial (epididymo-orchitis)", "32, 34-35"),
        U(3, "Orchitis care: scrotal elevation, analgesics, antibiotics by age; ultrasound to sort causes", "35, 37"),
        U(4, "Epididymitis: most common cause of adult scrotal pain; onset over hours, pain referred to the groin/lower abdomen, recent instrumentation or UTI, pyuria", "39, 41"),
        U(5, "Epididymitis pearls: Prehn sign; ultrasound first to exclude torsion; normal UA doesn't exclude it; testicular tumors are often misdiagnosed as epididymitis; check older men for retention", "42"),
        U(6, "Epididymitis disposition: admit for IV antibiotics if febrile or septic; treatment may last 1-3 months", "44"),
        U(7, "Prostatitis: E. coli most common; risks include outlet obstruction, epididymitis, urethritis, anal intercourse, phimosis, indwelling catheter", "46"),
        U(8, "Prostatitis features: perineal/low back/suprapubic pain, obstructive voiding, dysuria, painful ejaculation, fever, tender boggy prostate", "48"),
        U(9, "Prostatitis pearls: clinical diagnosis (UA and culture may be negative); no vigorous DRE or prostate massage; STI testing in high-risk men", "49"),
        U(10, "Prostatitis disposition: most outpatient with follow-up at 2 weeks and urology; septic vitals mean admission and IV Zosyn", "51"),
        U(11, "Urethritis: usually gonorrhea and/or chlamydia in young sexually active men; men have dysuria with discharge, women cystitis-like symptoms with vaginal discharge", "53, 55"),
        U(12, "Urethritis pearls and care: men 35 or younger with dysuria likely urethritis, over 35 likely prostatitis; swab for GC/chlamydia; ceftriaxone + doxycycline; failure means reinfection or superinfection", "56, 58")
      ]),
      O(4, "Compare and contrast the pathophysiology, clinical features, clinical pearls, and emergency treatment of paraphimosis, phimosis, and balanitis/balanoposthitis.", [
        U(1, "Paraphimosis: retracted foreskin trapped behind the glans, causing edema, venous engorgement and risk of arterial occlusion and necrosis; tight band with a soft shaft", "61-62"),
        U(2, "Paraphimosis is an emergency: analgesics, emergent urology reduction, then circumcision referral", "63, 65"),
        U(3, "Paraphimosis with arterial compromise and no urologist: squeeze the glans to reduce swelling, then local anesthesia and vertical incision of the band", "65"),
        U(4, "Phimosis: can't retract the foreskin (adhesions, infection, inflammation); normal up to age 4-5; forced retraction can cause paraphimosis", "67-69"),
        U(5, "Phimosis features and treatment: irritation, dysuria, painful erection, retention; treat infection, stretching, topical betamethasone, circumcision referral", "68, 71"),
        U(6, "Balanitis = glans, posthitis = foreskin, balanoposthitis = both; poor hygiene most common, also over-washing/contact dermatitis, Candida, STIs", "73-74"),
        U(7, "Balanitis features and pearls: develops over days, itchy red lesions, purulent exudate, retention from dysuria; Candida may signal undiagnosed immunosuppression", "77-78"),
        U(8, "Balanitis diagnosis: clinical; don't retract; ask about DM/HIV; KOH for hyphae, UA/culture, urethral swab", "80"),
        U(9, "Balanitis treatment: warm soaks; clotrimazole or miconazole for Candida, bacitracin for bacterial, hydrocortisone for contact dermatitis; hygiene teaching", "81")
      ]),
      O(5, "Compare and contrast the pathophysiology, clinical features, clinical pearls, and emergency treatment of a hydrocele, varicocele, spermatocele, and scrotal edema.", [
        U(1, "Hydrocele: fluid between tunica vaginalis layers; communicating (patent processus vaginalis, peritoneal fluid, newborns) vs non-communicating", "83, 85"),
        U(2, "Hydrocele features and pearls: gradual, painless, soft, transilluminates; 10% of testicular tumors have a reactive hydrocele", "86-87"),
        U(3, "Hydrocele management: find the cause, ultrasound; newborn hydroceles usually resolve by age 1; repair if persistent past 1 or symptomatic", "89"),
        U(4, "Varicocele: dilated pampiniform plexus from faulty valves, usually left, appears at puberty, lowers fertility", "91, 94"),
        U(5, "Varicocele features: dull ache, bag of worms, fuller standing or with Valsalva, relieved lying down", "93-94"),
        U(6, "Right-sided or bilateral varicocele: look for IVC obstruction (right gonadal vein drains into the IVC)", "94"),
        U(7, "Varicocele treatment: ligation or embolization in young men (especially a smaller testis); support and NSAIDs for older men done having children", "96"),
        U(8, "Epididymal cyst (2 cm or less) vs spermatocele (over 2 cm): cyst of the epididymal head, separate from the testis, painless, no effect on fertility; firm mass needs ultrasound; treatment urology referral/excision", "98-103"),
        U(9, "Scrotal edema: interstitial fluid from heart failure or nephrotic syndrome; painless, tight, pitting; ultrasound the testes; treat the cause and elevate", "105-110")
      ]),
      O(6, "Recall the clinical presentation and emergency treatment of hair tourniquet and zipper injury.", [
        U(1, "Hair tourniquet: hair or thread around the penis, mostly young children; venous constriction then arterial compromise and autoamputation; a surgical emergency", "112"),
        U(2, "Hair tourniquet features and pearls: inconsolable infant, edema, discoloration; swelling can bury the hair; always undress an inconsolable infant", "114-115"),
        U(3, "Hair tourniquet treatment: urology, immediate careful release; depilatory cream (Nair) can work but burns", "117"),
        U(4, "Zipper injury: foreskin caught in zipper teeth, usually children; free it via the median bar, penile block if needed; confirm he can void; urology referral", "119-124")
      ]),
      O(7, "Compare and contrast the pathophysiology, clinical features, clinical pearls, and emergency treatment of a penile fracture, urethral rupture, and straddle injury.", [
        U(1, "Penile fracture: tear of the tunica albuginea during erect sex or masturbation; snap, pain, swollen, bruised, angulated shaft; stories may be altered", "126-129"),
        U(2, "Penile fracture management: clinical diagnosis, retrograde urethrogram if he can't void, emergent surgical repair", "131"),
        U(3, "Urethral rupture: anterior from straddle injuries, direct blows, instrumentation; posterior from pelvic fractures", "133"),
        U(4, "Urethral rupture features: blood at the meatus, can't void, perineal bruising, high-riding/boggy prostate in posterior injury; posterior injuries often have intra-abdominal injury", "135-136"),
        U(5, "Suspected urethral injury: no Foley; retrograde urethrogram first, suprapubic catheter, urology and trauma consults", "136, 138"),
        U(6, "Straddle injury: blunt perineal trauma (bike, playground, toilet seat); pain, bruising, hematoma, possible retention; pelvic X-rays; cold, elevation, rest, analgesics, catheter if unable to void", "140-145")
      ]),
      O(8, "Recall the clinical presentation and emergency treatment of priapism and hematospermia.", [
        U(1, "Priapism: erection 4 hours or more without sexual desire; causes include trauma, ED therapies, sickle cell disease, leukemia, medications", "147, 149"),
        U(2, "Priapism pearls: impotence is a frequent complication; urinary retention often accompanies it", "150"),
        U(3, "Priapism treatment: urology, ice packs, corporal aspiration with an alpha agonist (phenylephrine, epinephrine, pseudoephedrine, terbutaline), shunt surgery if those fail", "152"),
        U(4, "Hematospermia: blood in semen, usually from urethral trauma during sex; also procedures, STIs, cancer; ask about anticoagulants", "154, 156"),
        U(5, "Hematospermia care: UA, culture, STI panel; usually benign; treat infection; urology; persistent episodes need a cancer (prostate) evaluation", "157, 159")
      ]),
      O(9, "Recall the most common cause and broad categorical causes, clinical features, clinical pearls, and emergency treatment of acute urinary retention.", [
        U(1, "Acute retention: sudden inability to void; most common in elderly men with BPH", "161"),
        U(2, "Cause categories: obstructive, operative (epidural), neurogenic (MS, cauda equina, Parkinson's), traumatic, psychogenic, infectious, childhood (posterior urethral valves)", "163"),
        U(3, "Pharmacologic causes: alpha agonists (pseudoephedrine), beta agonists, anticholinergics, antihistamines, antidepressants, antipsychotics and others", "164"),
        U(4, "Features and pearls: suprapubic pain, agitation, confusion in elders; acute retention is painful, chronic is painless", "165-166"),
        U(5, "Treatment: bladder scan, prompt catheter, then UA/culture and BMP; home with a leg bag and urology in 3-7 days", "168-171")
      ]),
      O(10, "Recall the complications and emergency treatment associated with the various genitourinary foreign bodies.", [
        U(1, "Three groups: genital piercings, constrictive devices, urethral foreign bodies; patients often delay care", "173"),
        U(2, "Genital piercings: infections (UTI, cellulitis, abscess, hepatitis, sepsis), urethral rupture, skin tear, dermatitis, paraphimosis; remove and treat infection", "174"),
        U(3, "Constrictive devices: vascular compromise (ulceration, necrosis), decreased sensation, retention, priapism; removal and urology", "175"),
        U(4, "Urethral foreign bodies: UTI, urethral rupture, retention; X-rays, UA/culture, antibiotics, urology, endoscopic removal, retrograde urethrogram, psychiatric referral", "176")
      ]),
      O(11, "Compare and contrast the pathophysiology of inguinal hernias and recall the clinical features and emergency treatment of inguinal hernias.", [
        U(1, "Hernia status: reducible (soft), incarcerated (firm, painful, non-reducible), strangulated (blood flow cut off, obstruction, toxic); the last two are surgical emergencies", "178-179"),
        U(2, "Indirect inguinal: most common, any age, starts at the internal ring, often into the scrotum, touches the fingertip", "182"),
        U(3, "Direct inguinal: men over 40, near the external ring, rarely into the scrotum, felt with the side of the finger", "181"),
        U(4, "Femoral: least common, women more than men, below the inguinal ligament, never into the scrotum, empty canal", "183"),
        U(5, "Features: groin heaviness to severe pain, worse with straining; strangulation brings obstruction and systemic signs", "185"),
        U(6, "Treatment: ultrasound for contents and blood flow; reducible = reduce and elective repair; incarcerated or strangulated = emergent surgery", "187")
      ])
    ]
  });
})();
