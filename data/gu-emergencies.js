/* GU Emergencies (Marriott, Mon 12/7). Learn/Test/Apply, one section per syllabus objective, from the deck
   (source-material/text/gu-emergencies.md, 187 slides). Anything not on the slides is marked "(standard teaching)".
   No doses or statistics are tested (no LO asks); drug CHOICES are. Brand + generic names for drugs.
   q(prompt, answer, [3 wrong], why, card) builds a question with the answer first; app.js shuffles choices.
   Objective ids are progress keys: never rename. Only append questions. */
(function () {
  "use strict";
  function q(prompt, answer, wrong, why, card) {
    var o = { prompt: prompt, choices: [answer].concat(wrong), correct: 0, explanation: why };
    if (card != null) o.card = card;
    return o;
  }
  var AGE = "<table><tr><th>Age</th><th>Think</th><th>Treat like</th><th>Drugs (deck)</th></tr>" +
    "<tr><td><b>35 or younger</b></td><td>Gonorrhea, chlamydia</td><td>An STI</td><td><b>Ceftriaxone (Rocephin)</b> IM once <b>+ doxycycline (Vibramycin)</b> PO</td></tr>" +
    "<tr><td><b>Over 35</b></td><td>E. coli, pseudomonas</td><td>A UTI</td><td><b>Levofloxacin (Levaquin)</b> OR <b>TMP-SMX (Bactrim DS)</b></td></tr></table>";

  window.GU_OBJECTIVES = window.GU_OBJECTIVES || {};
  window.GU_OBJECTIVES["gu-emergencies"] = [
    /* ------------------------------------------------------------ 1 */
    {
      id: "01-compare-and-contrast-the-pathophysiology-clinical",
      title: "1. Testicular torsion vs torsion of the testicular appendix",
      description: "Compare and contrast the pathophysiology, clinical features, clinical pearls, and emergency treatment of testicular torsion and torsion of testicular appendix.",
      cards: [
        { title: "Testicular torsion: what twists and why", highYield: true, html:
          "<ul><li>The <b>lower pole of the testis is poorly fixed to the tunica vaginalis</b>, so the testis can <b>twist on the spermatic cord</b></li>" +
          "<li>Twist → <b>venous outflow obstruction</b> + <b>reduced arterial inflow</b> → <b>ischemia</b></li>" +
          "<li>After an inciting event or <b>spontaneously</b> (half happen during sleep)</li>" +
          "<li><b>Bell clapper deformity</b>: the poorly anchored testis hangs and lies <b>horizontally</b></li></ul>" },
        { title: "Testicular torsion: the patient", highYield: true, html:
          "<ul><li><b>Teen</b> (average 16-18); ages are <b>bimodal: infancy and adolescence</b></li>" +
          "<li><b>Sudden, unilateral</b> testicular pain; scrotal swelling and erythema; swollen cord</li>" +
          "<li><b>Abdominal pain, nausea, vomiting</b>; pain can be only abdominal or inguinal</li>" +
          "<li><b>Absent cremasteric reflex</b></li><li>History of <b>milder episodes that resolved</b> on their own</li></ul>" +
          "<div class=\"callout\">Every boy with lower abdominal pain gets a scrotal exam.</div>" },
        { title: "Testicular torsion: ER treatment", highYield: true, html:
          "<ol><li><b>Immediately</b>: testicular <b>ultrasound</b> + <b>emergent urology</b></li>" +
          "<li>Surgery: <b>orchiopexy</b> (detorse + fix the cord) or <b>orchiectomy</b> (infarcted testis)</li>" +
          "<li>While waiting, within the <b>first 3 hours</b>: manual detorsion (<b>\"open book\"</b>). Pain better → keep going (up to 3 rotations). Pain worse → turn the other way</li></ol>" +
          "<div class=\"box-hy\"><span class=\"lbl\">Time is testis</span>The testis <b>infarcts within about 6 hours</b>.</div>" },
        { title: "Torsion of the testicular appendix", highYield: true, html:
          "<ul><li>A <b>vestigial remnant</b> on the <b>anterosuperior</b> testis; its stalk twists → <b>inflammation and necrosis</b> of the appendage only</li>" +
          "<li><b>Boys 10-16</b>; pain <b>more gradual</b> than torsion</li>" +
          "<li>Early: <b>firm, tender upper-pole nodule</b>; later: generalized scrotal edema</li>" +
          "<li><b>Blue dot sign</b> (pathognomonic): necrotic nodule seen through stretched skin or on transillumination</li>" +
          "<li><b>Reactive hydrocele</b> that transilluminates</li>" +
          "<li>Ultrasound + <b>urgent</b> urology; usually <b>analgesics and rest</b>; the appendage <b>calcifies in 1-2 weeks</b></li></ul>" },
        { title: "Compare the two", html:
          "<table><tr><th></th><th>Testicular torsion</th><th>Appendix torsion</th></tr>" +
          "<tr><th>What twists</th><td>The testis on its cord</td><td>A functionless appendage</td></tr>" +
          "<tr><th>Age</th><td>Infants and teens (avg 16-18)</td><td>Boys 10-16</td></tr>" +
          "<tr><th>Onset</th><td>Sudden</td><td>More gradual</td></tr>" +
          "<tr><th>Key sign</th><td>Absent cremasteric reflex, horizontal lie</td><td>Blue dot, tender upper-pole nodule</td></tr>" +
          "<tr><th>Treatment</th><td>Emergent surgery; detorsion while waiting</td><td>Rest and analgesics; excise if found</td></tr></table>" +
          "<p>Differential for both: epididymitis, orchitis, trauma, hydrocele, spermatocele, varicocele, hernia, tumor.</p>" }
      ],
      test: [
        q("What anatomic problem allows testicular torsion?", "Poor fixation of the lower pole of the testis to the tunica vaginalis", ["A patent processus vaginalis", "Incompetent spermatic vein valves", "A torn tunica albuginea"], "A loosely anchored testis can spin on its cord.", 0),
        q("What is the bell clapper deformity?", "The affected testis lies in a horizontal plane", ["A blue dot at the upper pole", "A bag of worms above the testis", "A tender epididymis felt separately"], "The free-hanging testis rotates and sits horizontally.", 0),
        q("Which reflex is classically absent in testicular torsion?", "Cremasteric", ["Bulbocavernosus", "Achilles", "Anal wink"], "Loss of the cremasteric reflex is the classic pearl.", 1),
        q("At which two ages does testicular torsion peak?", "Infancy and adolescence", ["Toddlers and the elderly", "Middle age only", "Only newborns"], "The age presentation is bimodal.", 1),
        q("Within about how long does a torsed testis infarct?", "6 hours", ["30 minutes", "3 days", "2 weeks"], "Time is testis.", 2),
        q("What is an orchiopexy?", "Detorsing the testis and fixing the cord", ["Removing the testis", "Draining a hydrocele", "Ligating the pampiniform plexus"], "Fixation prevents another torsion.", 2),
        q("During manual detorsion, what means you are turning the right way?", "The pain decreases", ["The pain increases", "A blue dot appears", "The testis becomes horizontal"], "If pain worsens, rotate the other way.", 2),
        q("What sign is pathognomonic for torsion of the testicular appendix?", "Blue dot sign", ["Prehn sign", "Bell clapper", "Absent cremasteric reflex"], "The necrotic appendage shows through the skin.", 3),
        q("Where does the testicular appendix sit?", "On the anterosuperior testis", ["On the lower pole", "Inside the inguinal canal", "On the vas deferens"], "It is a remnant at the upper pole.", 3),
        q("What happens to a twisted testicular appendix left alone?", "It calcifies in 1-2 weeks", ["It always infects the testis", "It becomes a tumor", "It causes infertility"], "Surgery is often unnecessary.", 3),
        q("How does the onset of appendix torsion compare with testicular torsion?", "More gradual", ["More sudden", "Always painless", "Always bilateral"], "Appendix torsion pain builds more slowly.", 4)
      ],
      apply: [
        q("A 15-year-old wakes at 3 AM with sudden right testicular pain and vomiting. The right testis is high and horizontal and the cremasteric reflex is absent. Next step?", "Ultrasound and emergent urology consult", ["Antibiotics and discharge", "Scrotal elevation and NSAIDs", "Recheck in 24 hours"], "Classic torsion needs imaging and surgery now.", 2),
        q("A 14-year-old has only left lower quadrant pain and nausea. His scrotum hasn't been examined. Why examine it?", "Torsion can present with abdominal or inguinal pain alone", ["Scrotal exams are routine in all patients", "To check for a hernia only", "Abdominal pain never comes from the testis"], "Missing torsion by skipping the scrotal exam is a classic error.", 1),
        q("Torsion is diagnosed 1 hour after onset; the urologist is 45 minutes away. What can the ER clinician do?", "Attempt manual detorsion, guided by pain", ["Nothing until urology arrives", "Needle aspiration of the scrotum", "Ice and discharge"], "Detorsion in the first hours can save the testis.", 2),
        q("A 12-year-old has a day of upper-pole testicular pain, a pea-sized tender nodule with a bluish spot, and a normal cremasteric reflex. Ultrasound shows normal flow. Plan?", "Analgesics and rest", ["Emergent orchiectomy", "IV antibiotics", "Manual detorsion"], "Appendix torsion is managed conservatively.", 3),
        q("A 16-year-old says he has had three short bouts of testicular pain this year that went away on their own. What do they suggest?", "Intermittent torsion", ["Mumps", "Varicocele", "Hernia"], "Prior self-resolving episodes are a torsion pearl.", 1),
        q("At surgery for an 8-hour torsion, the testis is black and doesn't recover after detorsion. What is done?", "Orchiectomy", ["Orchiopexy only", "Hydrocelectomy", "Varicocele ligation"], "An infarcted testis is removed.", 2)
      ]
    },

    /* ------------------------------------------------------------ 2 */
    {
      id: "02-compare-and-contrast-the-pathophysiology-clinical",
      title: "2. Scrotal abscess vs Fournier's gangrene",
      description: "Compare and contrast the pathophysiology, clinical features, clinical pearls, and emergency treatment of scrotal abscess and Fournier’s gangrene.",
      cards: [
        { title: "Scrotal abscess", highYield: true, html:
          "<ul><li>Superficial or intrascrotal; <b>most often from bacterial epididymitis</b>, also <b>infected hair follicles</b> or extravasated infected urine</li>" +
          "<li>Bugs: <b>staph/strep</b> (skin) or <b>gonorrhea, chlamydia, E. coli</b> (urethra)</li>" +
          "<li>Induration → <b>fluctuant mass</b>, progressive pain, erythema, <b>usually no fever</b></li>" +
          "<li>Treat early so it doesn't become <b>Fournier's gangrene</b></li></ul>" },
        { title: "Scrotal abscess: treatment", highYield: true, html:
          "<ul><li>Local anesthesia + <b>incision and drainage</b></li>" +
          "<li>Oral antibiotic (choose one): <b>TMP-SMX (Bactrim DS)</b>, <b>doxycycline (Vibramycin)</b>, <b>clindamycin (Cleocin)</b></li>" +
          "<li><b>Immunocompromised</b>: IV antibiotics and admission</li><li>Home: <b>sitz baths</b> and wound care</li></ul>" },
        { title: "Fournier's gangrene", highYield: true, html:
          "<ul><li><b>Necrotizing fasciitis of the perineum and scrotum</b>; <b>mixed aerobic + anaerobic</b>; mostly males</li>" +
          "<li>Risk: <b>diabetes</b>, <b>long-term Foley</b>, <b>urethral trauma</b>, <b>immunocompromise</b>, <b>IV drug use</b></li>" +
          "<li>Starts as <b>severe abdominal pain spreading to the perineum/scrotum</b>; fever, tachycardia, hypotension; tense edema, <b>bullae</b>, <b>crepitus</b></li></ul>" +
          "<div class=\"box-hy\"><span class=\"lbl\">Pearl</span>Acutely ill + <b>pain out of proportion to the exam</b> = suspect Fournier's. Rarely the necrosis is painless.</div>" },
        { title: "Fournier's: ER treatment", highYield: true, html:
          "<ol><li><b>Early suspicion</b></li><li><b>Early IV antibiotics</b> for aerobes + anaerobes: <b>IV carbapenem</b> OR <b>piperacillin-tazobactam (Zosyn) + vancomycin + clindamycin</b></li>" +
          "<li><b>Early surgery</b>: drainage and <b>debridement</b></li><li>Meanwhile: <b>aggressive IV fluids</b>; CBC, CMP, lactate, blood cultures, UA + culture; <b>CT abdomen/pelvis with IV contrast</b></li><li>Consider <b>hyperbaric oxygen</b></li></ol>" },
        { title: "Compare the two", html:
          "<table><tr><th></th><th>Scrotal abscess</th><th>Fournier's gangrene</th></tr>" +
          "<tr><th>What</th><td>A local pus collection</td><td>Necrotizing fasciitis</td></tr>" +
          "<tr><th>Looks</th><td>Fluctuant, red, well patient, no fever</td><td>Toxic, septic, bullae, crepitus</td></tr>" +
          "<tr><th>Antibiotics</th><td>Oral (Bactrim, doxy or clinda)</td><td>Broad IV (carbapenem or Zosyn + vanc + clinda)</td></tr>" +
          "<tr><th>Procedure</th><td>I&amp;D in the ER</td><td>Surgical debridement</td></tr></table>" }
      ],
      test: [
        q("What is the most common source of a scrotal abscess?", "Bacterial epididymitis", ["Testicular torsion", "Varicocele", "Spermatocele"], "Infection spreads from the epididymis.", 0),
        q("Is fever usually present with a simple scrotal abscess?", "No", ["Yes, always", "Only in children", "Only if over 2 cm"], "A local abscess is usually afebrile.", 0),
        q("Why treat a scrotal abscess early?", "To prevent Fournier's gangrene", ["To prevent varicocele", "To prevent torsion", "To prevent phimosis"], "An untreated abscess can spread into necrotizing fasciitis.", 0),
        q("Which oral antibiotic is listed after I&D of a scrotal abscess?", "Clindamycin (Cleocin)", ["Nitrofurantoin (Macrobid)", "Fosfomycin (Monurol)", "Phenazopyridine (Pyridium)"], "Bactrim, doxycycline or clindamycin cover skin flora.", 1),
        q("What is Fournier's gangrene?", "Necrotizing fasciitis of the perineum and scrotum", ["A twisted testis", "A fluid-filled scrotum", "Dilated scrotal veins"], "It is a necrotizing soft tissue infection.", 2),
        q("Which exam finding suggests gas-forming infection in Fournier's?", "Crepitus", ["Transillumination", "Blue dot", "Bag of worms"], "Gas from anaerobes crackles under the skin.", 2),
        q("Which is a major risk factor for Fournier's gangrene?", "Diabetes", ["Vasectomy", "Varicocele", "Circumcision"], "Diabetics are at greatest risk.", 2),
        q("Which IV regimen fits Fournier's gangrene?", "Piperacillin-tazobactam (Zosyn) + vancomycin + clindamycin", ["Ceftriaxone IM once", "Oral nitrofurantoin", "Topical bacitracin"], "Broad aerobic and anaerobic coverage is required.", 3),
        q("Which imaging is ordered while waiting for surgery in Fournier's?", "CT abdomen/pelvis with IV contrast", ["Scrotal transillumination", "Bladder scan", "Retrograde urethrogram"], "CT shows the extent of gas and infection.", 3)
      ],
      apply: [
        q("A healthy 30-year-old has a red, fluctuant, tender 3 cm scrotal swelling and normal vitals. Plan?", "I&D under local anesthesia, oral antibiotic, sitz baths", ["Emergent OR debridement", "Orchiopexy", "Observation only"], "A simple abscess is drained and treated at home.", 1),
        q("A 58-year-old diabetic with a chronic Foley has fever, BP 82/48 and scrotal pain far worse than the mild redness suggests. What is the concern?", "Fournier's gangrene", ["Simple scrotal abscess", "Hydrocele", "Spermatocele"], "Septic, with pain out of proportion, in a high-risk patient.", 2),
        q("Fournier's gangrene is suspected. Which combination is right?", "IV broad antibiotics, IV fluids and early surgical debridement", ["Oral doxycycline and follow-up", "I&D in the ER and discharge", "Ice packs and scrotal support"], "Fournier's is a surgical and septic emergency.", 3),
        q("A man on chemotherapy has a scrotal abscess. How does management differ?", "IV antibiotics and hospitalization", ["Same as anyone: oral antibiotics", "No drainage needed", "Topical antifungal"], "Immunocompromised patients need close monitoring.", 1),
        q("A septic patient's scrotal skin is black with bullae. Which adjunct may be considered after surgery?", "Hyperbaric oxygen", ["Sitz baths alone", "Topical steroids", "Testosterone"], "The deck lists hyperbaric oxygen for Fournier's.", 3)
      ]
    },

    /* ------------------------------------------------------------ 3 */
    {
      id: "03-recognize-the-pathogens-clinical-features-clinical",
      title: "3. Orchitis, epididymitis, prostatitis and urethritis",
      description: "Recognize the pathogens, clinical features, clinical pearls, and emergency treatment/follow-up of orchitis, epididymitis, prostatitis, and urethritis.",
      cards: [
        { title: "The age rule", highYield: true, html: AGE +
          "<div class=\"box-mnemonic\"><span class=\"lbl\">Memory hook</span>Under 35, the bug came from a partner. Over 35, it came from the bladder.</div>" +
          "<p>Healthy young men rarely get UTIs, so a man with urinary symptoms: <b>35 or under → urethritis</b>; <b>over 35 → prostatitis</b>.</p>" },
        { title: "Orchitis", highYield: true, html:
          "<ul><li>Inflammation of one or both <b>testes</b>, usually infectious (age rule); also trauma or autoimmune</li>" +
          "<li><b>Mumps</b>: outbreak + <b>parotitis</b>; orchitis <b>4-7 days after</b> the parotid swelling</li>" +
          "<li>Scrotal pain and edema, usually unilateral, malaise, headache, myalgias, fever</li>" +
          "<li><b>Boggy, tender epididymis</b> = bacterial (epididymo-orchitis); <b>parotid swelling</b> = viral</li>" +
          "<li>Ultrasound separates causes; ER: <b>scrotal elevation</b>, analgesics, antibiotics by age; home: cold packs, rest</li></ul>" },
        { title: "Epididymitis", highYield: true, html:
          "<ul><li><b>Most common cause of scrotal pain in adults</b>; same age rule for bugs</li>" +
          "<li>Onset over <b>hours</b>; pain refers to the <b>ipsilateral groin/lower abdomen</b>; recent <b>instrumentation or UTI</b></li>" +
          "<li>Early: <b>tender epididymis felt separately</b>; later: whole scrotum; UA: WBCs, pyuria, bacteriuria (but a <b>normal UA doesn't exclude it</b>)</li>" +
          "<li><b>Prehn sign</b>: pain relief with scrotal elevation lying flat</li>" +
          "<li><b>Ultrasound first to exclude torsion</b>; check older men for <b>retention</b></li>" +
          "<li><b>Testicular tumors are most often misdiagnosed as epididymitis</b>; it can mimic appendicitis/diverticulitis; stones refer to the testicle</li>" +
          "<li>Antibiotics by age; <b>febrile/septic → admit for IV</b>; may last 1-3 months</li></ul>" },
        { title: "Prostatitis", highYield: true, html:
          "<ul><li>Bacterial; <b>E. coli most common</b> (also pseudomonas, klebsiella, Enterobacter, Serratia, staph)</li>" +
          "<li>Risks: LUT obstruction, epididymitis, urethritis, <b>anal intercourse</b>, phimosis, ductal reflux, <b>indwelling catheter</b></li>" +
          "<li>Low back/perineal/suprapubic/genital pain, obstructive voiding, dysuria, <b>painful ejaculation</b>, fever, <b>tender boggy prostate</b></li>" +
          "<li><b>Clinical diagnosis</b>: UA and culture may both be negative</li>" +
          "<li><b>No vigorous DRE / prostate massage</b> (pain, spreads infection)</li>" +
          "<li>STI tests if 35 or under or high-risk sex</li>" +
          "<li>Antibiotics by age (longer course); <b>most outpatient</b>; PCP at <b>2 weeks</b>, <b>urology follow-up</b>; <b>septic → admit, IV Zosyn</b></li></ul>" },
        { title: "Urethritis", highYield: true, html:
          "<ul><li>Usually STI: <b>gonorrhea and chlamydia</b> (often together); rarely mycoplasma, HSV, trichomonas</li>" +
          "<li>Men: <b>dysuria + urethral discharge</b>. Women: dysuria + <b>vaginal discharge/irritation</b></li>" +
          "<li>Suspect chlamydia: vaginal discharge, partner with urethritis, cervicitis, <b>pyuria with no bacteria</b></li>" +
          "<li>Diagnose: sexual history, UA, <b>urethral or vaginal swab</b></li>" +
          "<li>Treat: <b>ceftriaxone (Rocephin) IM + doxycycline (Vibramycin)</b>; failure = <b>reinfection or superinfection</b></li></ul>" }
      ],
      test: [
        q("In a man 35 or younger, which organisms cause epididymitis?", "Gonorrhea and chlamydia", ["E. coli and pseudomonas", "Staph and strep", "Candida"], "Younger men get STI organisms.", 0),
        q("In a man over 35, which organisms cause orchitis?", "E. coli and pseudomonas", ["Gonorrhea and chlamydia", "Trichomonas", "HSV"], "Older men get urinary organisms.", 0),
        q("When does mumps orchitis appear relative to parotitis?", "4-7 days after", ["Before it", "A month after", "Never together"], "Testicular swelling follows the parotid swelling.", 1),
        q("What is the most common cause of scrotal pain in adults?", "Epididymitis", ["Torsion", "Varicocele", "Hernia"], "The deck names epididymitis.", 2),
        q("What is the Prehn sign?", "Pain relief with scrotal elevation while lying flat", ["Loss of the cremasteric reflex", "A blue dot", "Pain on walking"], "It favors epididymitis.", 2),
        q("Which tumor warning comes with epididymitis?", "Testicular tumors are most often misdiagnosed as epididymitis", ["Epididymitis causes cancer", "Epididymitis protects against cancer", "Tumors always transilluminate"], "Recheck a 'non-healing' epididymitis.", 2),
        q("What is the most common organism in acute prostatitis?", "E. coli", ["Chlamydia", "Candida", "Mumps virus"], "Gram-negative gut flora dominate.", 3),
        q("Why is vigorous prostate massage avoided in acute prostatitis?", "It is painful and can spread infection", ["It causes priapism", "It ruptures the bladder", "It falsely raises PSA only"], "The deck lists it as contraindicated.", 3),
        q("Which IV antibiotic is given for septic prostatitis?", "Piperacillin-tazobactam (Zosyn)", ["Nitrofurantoin (Macrobid)", "Fosfomycin (Monurol)", "Clotrimazole (Lotrimin)"], "Septic vitals mean admission and IV coverage.", 3),
        q("In men, what does dysuria with urethral discharge indicate?", "Urethritis", ["Cystitis", "Kidney stone", "BPH"], "Discharge plus dysuria is urethritis.", 4),
        q("What does failure of urethritis treatment suggest?", "Reinfection or superinfection", ["Torsion", "Cancer in every case", "A drug allergy"], "A new or different organism.", 4),
        q("Which regimen treats urethritis?", "Ceftriaxone (Rocephin) IM + doxycycline (Vibramycin)", ["Levofloxacin (Levaquin) alone", "Clindamycin (Cleocin) alone", "Fluconazole (Diflucan)"], "It covers both gonorrhea and chlamydia.", 4)
      ],
      apply: [
        q("A 23-year-old has right scrotal pain building over 6 hours, a tender epididymis, pyuria and relief when the scrotum is lifted. Ultrasound shows normal flow. Treatment?", "Ceftriaxone (Rocephin) IM + doxycycline (Vibramycin)", ["Levofloxacin (Levaquin)", "Emergent orchiopexy", "Topical clotrimazole"], "Young-man epididymitis is treated as an STI.", 2),
        q("A 67-year-old has epididymitis a week after a cystoscopy. He is afebrile. Which antibiotic fits?", "Levofloxacin (Levaquin) or TMP-SMX (Bactrim DS)", ["Ceftriaxone + doxycycline", "Fluconazole", "No antibiotic"], "Over 35, treat like a UTI.", 0),
        q("A 20-year-old in a dorm outbreak had swollen cheeks 5 days ago and now has a painful swollen testis. Cause?", "Mumps orchitis", ["Gonococcal epididymitis", "Testicular torsion", "Varicocele"], "Parotitis then orchitis is mumps.", 1),
        q("A 52-year-old has fever, perineal pain, painful ejaculation and a tender boggy prostate. UA and culture are negative. What now?", "Treat clinically as acute prostatitis with levofloxacin or Bactrim", ["Rule out prostatitis and discharge", "Vigorous prostate massage", "Ceftriaxone + doxycycline in every case"], "Prostatitis is clinical; over 35 is treated like a UTI.", 3),
        q("A 61-year-old with prostatitis has HR 128 and BP 84/50. Disposition?", "Admit and give IV piperacillin-tazobactam (Zosyn)", ["Discharge on oral antibiotics", "Urology follow-up in 2 weeks", "Observation without antibiotics"], "Septic prostatitis needs IV therapy.", 3),
        q("A 22-year-old woman has dysuria, vaginal discharge, cervicitis, and pyuria without bacteria. What is the likely cause?", "Chlamydia urethritis", ["E. coli cystitis", "Kidney stone", "Candida"], "Pyuria without bacteria plus cervicitis points to chlamydia.", 4),
        q("A 27-year-old man has dysuria and no discharge. Which is most likely?", "Urethritis", ["Prostatitis", "Uncomplicated cystitis", "BPH"], "UTIs are uncommon in young men.", 0)
      ]
    },

    /* ------------------------------------------------------------ 4 */
    {
      id: "04-compare-and-contrast-the-pathophysiology-clinical",
      title: "4. Paraphimosis, phimosis and balanitis/balanoposthitis",
      description: "Compare and contrast the pathophysiology, clinical features, clinical pearls, and emergency treatment of paraphimosis, phimosis, and balanitis/balanoposthitis.",
      cards: [
        { title: "Paraphimosis: the emergency", highYield: true, html:
          "<ul><li><b>Retracted foreskin trapped behind the glans</b> that can't be reduced</li>" +
          "<li>Edema and venous engorgement → <b>arterial occlusion → necrosis, autoamputation</b></li>" +
          "<li>Pain, edema, erythema, a <b>constricting band behind the glans</b>; <b>shaft flaccid</b></li>" +
          "<li>Analgesics + <b>emergent urology</b> for reduction; circumcision referral after</li>" +
          "<li>Arterial compromise and no urologist: <b>squeeze the glans 5 minutes</b> and try to reduce; then local anesthetic + <b>vertical incision of the band</b></li></ul>" +
          "<div class=\"callout\">Classic set-up: the foreskin was left retracted after a Foley or exam (standard teaching).</div>" },
        { title: "Phimosis", highYield: true, html:
          "<ul><li><b>Can't retract the foreskin</b> back over the glans</li><li>Congenital adhesions, <b>infection/poor hygiene</b>, inflammation; usually <b>boys under 6</b></li>" +
          "<li>Irritation or bleeding, dysuria, <b>painful erection</b>, <b>urinary retention</b></li>" +
          "<li><b>Normal up to age 4-5</b>; <b>forcing it back can cause paraphimosis</b></li>" +
          "<li>Treat infection; <b>stretching</b>; <b>topical betamethasone</b>; urology for <b>circumcision</b></li></ul>" },
        { title: "Balanitis / posthitis / balanoposthitis", highYield: true, html:
          "<table><tr><th>Balanitis</th><td>Glans only</td></tr><tr><th>Posthitis</th><td>Foreskin only</td></tr><tr><th>Balanoposthitis</th><td>Both</td></tr></table>" +
          "<ul><li>Tracks with circumcision rates; <b>poor hygiene most common</b>, but <b>over-washing</b> also irritates</li>" +
          "<li>Contact dermatitis (soaps, detergents, perfumes), <b>candida</b> (elderly or immunosuppressed), STIs (teens/young adults)</li>" +
          "<li>Over 3-7 days: pain, <b>itchy small red lesions</b> (ulcerated or scaly), <b>thick purulent exudate</b>, retention from avoiding urination</li>" +
          "<li><b>Candida balanitis can reveal undiagnosed immunosuppression (diabetes, HIV)</b></li></ul>" },
        { title: "Balanitis: work-up and treatment", highYield: true, html:
          "<ul><li>Clinical diagnosis; <b>don't retract the prepuce</b>; ask about DM/HIV; check inguinal nodes</li>" +
          "<li><b>KOH swab</b> (hyphae), UA and culture, urethral swab for STIs</li></ul>" +
          "<table><tr><th>Cause</th><th>Treatment</th></tr><tr><td>All</td><td>Warm soaks twice a day; hygiene teaching</td></tr>" +
          "<tr><td>Candida</td><td><b>Clotrimazole (Lotrimin)</b> or <b>miconazole (Micatin)</b> cream</td></tr>" +
          "<tr><td>Bacterial (cellulitis)</td><td><b>Topical bacitracin</b>; oral or IV if severe</td></tr>" +
          "<tr><td>Contact dermatitis</td><td><b>Hydrocortisone 1% (Cortaid)</b> + avoid the irritant</td></tr>" +
          "<tr><td>Retention</td><td>Mini straight catheterization; warm bath helps a child void</td></tr></table>" },
        { title: "Compare the three", html:
          "<table><tr><th></th><th>Paraphimosis</th><th>Phimosis</th><th>Balanitis</th></tr>" +
          "<tr><th>Foreskin</th><td>Stuck BACK</td><td>Stuck FORWARD</td><td>Inflamed</td></tr>" +
          "<tr><th>Urgency</th><td>Emergency</td><td>Usually elective</td><td>Usually outpatient</td></tr>" +
          "<tr><th>Fix</th><td>Reduce; incise the band</td><td>Steroid, stretch, circumcise</td><td>Treat the cause</td></tr></table>" }
      ],
      test: [
        q("What is paraphimosis?", "A retracted foreskin trapped behind the glans", ["A foreskin that won't retract", "Inflammation of the glans", "A hair around the penis"], "The band is stuck behind the glans.", 0),
        q("What does the penile shaft look like in paraphimosis?", "Flaccid and normal", ["Rigidly erect", "Bruised and angulated", "Necrotic"], "Only the glans and band are swollen.", 0),
        q("What is the first maneuver to reduce paraphimosis?", "Squeeze the glans firmly to reduce swelling", ["Retract the foreskin further", "Apply steroid cream for weeks", "Inject phenylephrine"], "Less edema lets the band slide forward.", 0),
        q("What is phimosis?", "Inability to retract the foreskin over the glans", ["A trapped retracted foreskin", "Inflammation of the prepuce only", "Curvature of the penis"], "The foreskin won't go back.", 1),
        q("Up to what age is a non-retractable foreskin normal?", "About 4-5 years", ["6 months", "12 years", "Never normal"], "Incomplete retraction is normal in young boys.", 1),
        q("Which topical drug treats phimosis?", "Betamethasone cream", ["Clotrimazole cream", "Bacitracin", "Nair"], "A topical steroid loosens the foreskin.", 1),
        q("What is balanoposthitis?", "Inflammation of both glans and foreskin", ["Glans only", "Foreskin only", "Prostate"], "Balano = glans, posth = foreskin.", 2),
        q("What is the most common cause of balanitis?", "Poor hygiene", ["Trauma", "Sickle cell", "Varicocele"], "Poor hygiene is first on the list.", 2),
        q("Candidal balanitis may be the first sign of what?", "Undiagnosed immunosuppression such as diabetes", ["Testicular cancer", "Mumps", "Varicocele"], "Yeast thrives when immunity is low.", 2),
        q("Which test detects candida in balanitis?", "KOH swab", ["Retrograde urethrogram", "Scrotal ultrasound", "PSA"], "KOH shows hyphae.", 3),
        q("Which treatment fits contact dermatitis balanitis?", "Hydrocortisone 1% and avoiding the irritant", ["Clotrimazole", "IV vancomycin", "Circumcision"], "A mild steroid plus removing the trigger.", 3)
      ],
      apply: [
        q("A 70-year-old had a Foley placed 2 days ago; now his glans is swollen with a tight ring behind it and the shaft is soft. What is it?", "Paraphimosis", ["Priapism", "Balanitis", "Penile fracture"], "The foreskin was left retracted.", 0),
        q("A paraphimosis can't be reduced, the glans is dusky, and no urologist is available. What next?", "Local anesthesia and vertical incision of the constricting band", ["Wait for urology", "Topical steroid", "Discharge with follow-up"], "Arterial compromise means the ER clinician incises the band.", 0),
        q("A mother of a 3-year-old worries his foreskin won't pull back; he has no symptoms. What do you tell her?", "It is normal at his age; don't force it back", ["He needs urgent circumcision", "Retract it daily by force", "He needs antibiotics"], "Forcing it can cause paraphimosis.", 1),
        q("A 9-year-old has a scarred tight foreskin, painful erections and balloons when urinating. Plan?", "Topical betamethasone, stretching, and urology for circumcision", ["Squeeze and incise in the ER", "Clotrimazole only", "Observation"], "Symptomatic phimosis gets steroid and circumcision referral.", 1),
        q("A 60-year-old has an itchy red glans with white plaques; KOH shows hyphae. Treatment and next test?", "Clotrimazole cream and screen for diabetes", ["Bacitracin and reassurance", "Hydrocortisone only", "IV vancomycin"], "Candida balanitis may unmask diabetes.", 3),
        q("A man's glans became red and itchy after switching laundry detergent; KOH is negative. Treatment?", "Hydrocortisone cream and stop the detergent", ["Clotrimazole", "Ceftriaxone + doxycycline", "Circumcision"], "Contact dermatitis is treated with a mild steroid and avoidance.", 3),
        q("A 4-year-old with balanitis won't urinate because it stings. No obstruction is found. What helps first?", "A warm bath", ["Forced retraction", "Suprapubic catheter", "Phenylephrine"], "Warm water helps the child void.", 2)
      ]
    },

    /* ------------------------------------------------------------ 5 */
    {
      id: "05-compare-and-contrast-the-pathophysiology-clinical",
      title: "5. Hydrocele, varicocele, spermatocele and scrotal edema",
      description: "Compare and contrast the pathophysiology, clinical features, clinical pearls, and emergency treatment of a hydrocele, varicocele, spermatocele, and scrotal edema.",
      cards: [
        { title: "Hydrocele", highYield: true, html:
          "<ul><li><b>Peritoneal fluid between the parietal and visceral tunica vaginalis</b></li>" +
          "<li><b>Communicating</b>: <b>patent processus vaginalis</b>, peritoneal fluid; common in newborns; often asymptomatic</li>" +
          "<li><b>Non-communicating</b>: no peritoneal connection; fluid from the <b>tunica's mesothelial lining</b></li>" +
          "<li><b>Gradual, painless, soft, transilluminates</b></li><li>Some <b>testicular tumors have a reactive hydrocele</b></li>" +
          "<li>Find the cause (reactive ones resolve); <b>ultrasound</b>; <b>under 1 year: supportive</b> (most resolve by the first birthday)</li>" +
          "<li>Surgery: <b>communicating past age 1</b>; idiopathic that is symptomatic or threatens the skin</li></ul>" },
        { title: "Varicocele", highYield: true, html:
          "<ul><li><b>Dilated pampiniform plexus</b> from faulty vein valves; usually <b>left</b>; starts at <b>puberty</b>; <b>decreases fertility</b></li>" +
          "<li>Dull ache, <b>fullness standing or with Valsalva, relieved lying down</b>; \"<b>bag of worms</b>\"</li>" +
          "<li><b>Right-sided or bilateral → check for IVC obstruction</b> (the right gonadal vein drains straight into the IVC)</li>" +
          "<li>Young men (esp. <b>smaller testis</b>): <b>ligation or embolization</b>; older man done having children: <b>scrotal support + NSAIDs</b></li></ul>" },
        { title: "Epididymal cyst / spermatocele", highYield: true, html:
          "<ul><li>Fluid-filled cyst of the <b>epididymal head</b>, may contain nonviable sperm</li>" +
          "<li><b>2 cm or less = epididymal cyst; over 2 cm = spermatocele</b></li>" +
          "<li>Asymptomatic, <b>soft round mass separate from the testis</b>; <b>doesn't affect fertility</b></li>" +
          "<li>Firm → ultrasound for <b>epididymal cystadenoma</b>; tumors are <b>inside the testis and don't transilluminate</b></li>" +
          "<li>Urology; excision only for discomfort</li></ul>" },
        { title: "Scrotal edema", html:
          "<ul><li>Interstitial fluid; usually <b>heart failure or nephrotic syndrome</b></li><li>Painless (tight), <b>taut skin with pitting</b></li>" +
          "<li><b>Ultrasound</b> to check the testes; treat the cause + <b>scrotal elevation</b></li></ul>" },
        { title: "Compare the four", html:
          "<table><tr><th></th><th>Where</th><th>Feels like</th><th>Light</th><th>Fertility</th></tr>" +
          "<tr><th>Hydrocele</th><td>Around the testis</td><td>Soft, fluid-filled</td><td>Glows</td><td>-</td></tr>" +
          "<tr><th>Varicocele</th><td>Above, along the cord</td><td>Bag of worms, worse standing</td><td>-</td><td>Decreased</td></tr>" +
          "<tr><th>Spermatocele</th><td>Epididymal head</td><td>Soft round, separate</td><td>Glows (standard teaching)</td><td>Not affected</td></tr>" +
          "<tr><th>Scrotal edema</th><td>The skin</td><td>Taut, pitting</td><td>-</td><td>-</td></tr>" +
          "<tr><th>Tumor</th><td>Inside the testis</td><td>Firm</td><td>Doesn't glow</td><td>-</td></tr></table>" }
      ],
      test: [
        q("Where does hydrocele fluid collect?", "Between the layers of the tunica vaginalis", ["Inside the epididymal head", "In the pampiniform plexus", "Inside the testis"], "A hydrocele surrounds the testis.", 0),
        q("What causes a communicating hydrocele?", "A patent processus vaginalis", ["Faulty vein valves", "A twisted appendage", "Heart failure"], "The open channel lets peritoneal fluid flow down.", 0),
        q("By what age do most newborn hydroceles resolve?", "The first birthday", ["One month", "Age 5", "Puberty"], "Under one year, management is supportive.", 0),
        q("Which hydrocele needs surgery?", "A communicating hydrocele still present after age 1", ["Every newborn hydrocele", "A reactive hydrocele", "Any that transilluminates"], "Persistent communicating hydroceles are repaired.", 0),
        q("Which side are varicoceles usually on?", "Left", ["Right", "Always bilateral", "No preference"], "They are generally left-sided.", 1),
        q("A right-sided varicocele should prompt evaluation for what?", "IVC obstruction", ["Mumps", "Torsion", "Hernia"], "The right gonadal vein drains into the IVC.", 1),
        q("When does a varicocele feel fuller?", "Standing or with Valsalva", ["Lying down", "After urinating", "In the morning only"], "Gravity fills the faulty veins.", 1),
        q("What size cutoff separates a spermatocele from an epididymal cyst?", "Over 2 cm", ["Over 5 mm", "Over 10 cm", "Any size"], "2 cm or less is an epididymal cyst.", 2),
        q("Does a spermatocele affect fertility?", "No", ["Yes", "Only on the left", "Only if bilateral"], "The deck says it does not.", 2),
        q("Which feature suggests a testicular tumor?", "A firm mass within the testis that doesn't transilluminate", ["A soft mass above the testis", "A bag of worms", "Pitting skin"], "Tumors are solid and inside the testis.", 2),
        q("Which conditions usually cause scrotal edema?", "Heart failure or nephrotic syndrome", ["Gonorrhea or chlamydia", "Torsion", "Mumps"], "Systemic fluid overload swells the scrotum.", 3)
      ],
      apply: [
        q("A 3-month-old has a painless, soft scrotal swelling that glows with a penlight. Plan?", "Reassure and observe; most resolve by age 1", ["Emergent surgery", "Antibiotics", "Needle aspiration"], "Newborn hydroceles usually resolve.", 0),
        q("A 32-year-old has a new painless hydrocele. Why order an ultrasound?", "To look for a testicular tumor behind a reactive hydrocele", ["To check for a hernia only", "To measure bladder volume", "It is never needed"], "Tumors can cause reactive hydroceles.", 0),
        q("A 15-year-old has a left \"bag of worms\" that empties lying down, and his left testis is smaller. Plan?", "Refer for ligation or embolization", ["Scrotal support only", "Antibiotics", "Orchiectomy"], "A smaller testis in a young man means treat to protect fertility.", 1),
        q("A 50-year-old develops a new right-sided varicocele. Next step?", "Evaluate for IVC obstruction", ["Reassure", "Scrotal support only", "Treat for epididymitis"], "Right-sided varicoceles can signal IVC obstruction.", 1),
        q("A man has a soft, round 3 cm mass at the top of the epididymis, separate from the testis, painless. What is it?", "Spermatocele", ["Epididymal cyst", "Seminoma", "Varicocele"], "Over 2 cm at the epididymal head.", 2),
        q("A man with nephrotic syndrome has a tight, pitting, painless scrotum. Plan?", "Treat the nephrotic syndrome and elevate the scrotum; ultrasound the testes", ["Emergent drainage", "Antibiotics", "Orchiopexy"], "Scrotal edema follows its cause.", 3)
      ]
    },

    /* ------------------------------------------------------------ 6 */
    {
      id: "06-recall-the-clinical-presentation-and-emergency",
      title: "6. Hair tourniquet and zipper injury",
      description: "Recall the clinical presentation and emergency treatment of hair tourniquet and zipper injury.",
      cards: [
        { title: "Hair tourniquet", highYield: true, html:
          "<ul><li>A <b>hair or thread</b> wrapped around the penis (or a <b>penile ring</b>); a <b>surgical emergency</b></li>" +
          "<li>Venous constriction → <b>edema</b> → <b>arterial compromise</b> → <b>autoamputation</b></li>" +
          "<li>Young children: <b>inconsolable irritability</b> in infants; edema, discoloration</li>" +
          "<li>Edema can <b>bury the hair</b>; pressure or cold packs help you see it</li></ul>" +
          "<div class=\"box-hy\"><span class=\"lbl\">Pearl</span>Always undress an inconsolable infant and look for a tourniquet.</div>" +
          "<p>Treatment: <b>urology consult</b>; meanwhile <b>release the constriction immediately</b> without injuring what's underneath; a depilatory (<b>Nair</b>) can dissolve the hair but may burn.</p>" },
        { title: "Zipper injury", highYield: true, html:
          "<ul><li>Usually the <b>penis</b> of a <b>child</b>: <b>foreskin</b> (or redundant ventral skin) caught while the zipper is <b>opened downward</b>; may be self-inflicted</li>" +
          "<li>Pain, edema, ecchymosis; one of the <b>most common genital injuries in boys</b>; consider <b>abuse</b></li>" +
          "<li>Free it with minimal trauma: reach the <b>median bar</b> (cutting it lets the zipper fall apart); <b>penile block</b> if needed (may skip in a calm child)</li>" +
          "<li>After removal: make sure the <b>urethra is patent and the child can void</b>; urology referral</li></ul>" }
      ],
      test: [
        q("What is the injury sequence in a hair tourniquet?", "Venous constriction, edema, arterial compromise, autoamputation", ["Infection, abscess, sepsis", "Arterial spasm then priapism", "Urethral tear then extravasation"], "The band blocks veins first.", 0),
        q("How does a hair tourniquet present in an infant?", "Inconsolable irritability", ["Painless swelling", "Fever and parotitis", "Urethral discharge"], "Preverbal infants can only cry.", 0),
        q("What helps reveal a hair buried in edema?", "Pressure or cold packs", ["Warm soaks for a day", "Steroid cream", "Antibiotics"], "Less swelling exposes the hair.", 0),
        q("Which product can dissolve the hair?", "Nair (a depilatory)", ["Bacitracin", "Clotrimazole", "Betamethasone"], "Depilatories dissolve hair but may burn.", 0),
        q("Which tissue is usually caught in a penile zipper injury?", "The foreskin", ["The testis", "The glans corpus", "The urethral meatus only"], "Loose foreskin catches in the teeth.", 1),
        q("Which part of the zipper do you target to free the skin?", "The median bar", ["The pull tab", "The fabric", "The bottom stop"], "Cutting the median bar releases the zipper.", 1),
        q("What must be confirmed after removing a zipper?", "The child can void through a patent urethra", ["Normal testicular Doppler", "Normal PSA", "Normal sperm count"], "Injury or swelling can block urine flow.", 1)
      ],
      apply: [
        q("A 2-month-old has cried for hours; his penis is swollen and dusky beyond a thin groove. Plan?", "Release the constriction now and call urology", ["Warm soaks and recheck tomorrow", "Antibiotics", "Topical steroid"], "A hair tourniquet must be released immediately.", 0),
        q("A 5-year-old's foreskin is caught in his zipper. He is calm and cooperative. What is reasonable?", "Cut the median bar, possibly without a penile block", ["General anesthesia always", "Circumcision in the ER", "Pull the zipper up hard"], "A cooperative child may not need a block.", 1),
        q("After freeing a zipper injury, a boy can't urinate. What should you suspect?", "Urethral injury or swelling obstructing flow", ["Torsion", "Hydrocele", "Mumps"], "Patency must be confirmed after removal.", 1),
        q("A 4-year-old has a repeated, unexplained genital injury and an inconsistent story. What must be considered?", "Abuse", ["Mumps", "Varicocele", "Phimosis only"], "Abuse is on the differential.", 1)
      ]
    },

    /* ------------------------------------------------------------ 7 */
    {
      id: "07-compare-and-contrast-the-pathophysiology-clinical",
      title: "7. Penile fracture, urethral rupture and straddle injury",
      description: "Compare and contrast the pathophysiology, clinical features, clinical pearls, and emergency treatment of a penile fracture, urethral rupture, and straddle injury.",
      cards: [
        { title: "Penile fracture", highYield: true, html:
          "<ul><li>Tear of the <b>tunica albuginea of the corpora cavernosa</b> (weakest <b>ventrally</b>), during <b>intercourse or masturbation</b></li>" +
          "<li><b>Snapping sound</b>, pain, deformity; <b>swollen, ecchymotic, angulated</b> shaft</li>" +
          "<li>Stories may be <b>made up or cut short</b>; <b>implants</b> can break the same way</li>" +
          "<li>Clinical diagnosis; imaging can show the tear; <b>can't void → retrograde urethrogram</b> for urethral injury</li>" +
          "<li><b>Emergent surgical repair</b> by urology</li></ul>" },
        { title: "Urethral rupture", highYield: true, html:
          "<table><tr><th>Anterior</th><td>Direct blows, <b>straddle injuries</b>, instrumentation; can swell the scrotum</td></tr>" +
          "<tr><th>Posterior</th><td><b>Pelvic fractures</b> (MVA, crush); often with <b>intra-abdominal injury</b>; <b>high-riding, boggy prostate</b> that can't be felt (hematoma)</td></tr></table>" +
          "<ul><li><b>Blood at the meatus</b>, can't void, perineal bruising</li></ul>" +
          "<div class=\"box-hy\"><span class=\"lbl\">Never</span>No Foley before a <b>retrograde urethrogram</b>. Drain with a <b>suprapubic catheter</b>. Consult urology and trauma.</div>" },
        { title: "Straddle injury", highYield: true, html:
          "<ul><li>Blunt: <b>bicycle, playground equipment, toilet seat</b></li>" +
          "<li>Perineal/scrotal pain, edema, ecchymosis, hematoma; swelling can cause <b>dysuria and retention</b></li>" +
          "<li>Lacerations can <b>hide under swelling</b>; get <b>pelvic X-rays</b></li>" +
          "<li>Cold packs, elevation, rest, analgesics; <b>catheterize if unable to void</b></li></ul>" },
        { title: "Compare the three", html:
          "<table><tr><th></th><th>Penile fracture</th><th>Urethral rupture</th><th>Straddle injury</th></tr>" +
          "<tr><th>Mechanism</th><td>Erect penis bent (sex)</td><td>Pelvic fracture or blow</td><td>Fall onto a bar or seat</td></tr>" +
          "<tr><th>Clue</th><td>Snap, eggplant penis</td><td>Blood at the meatus</td><td>Perineal bruising</td></tr>" +
          "<tr><th>Key test</th><td>Clinical (RUG if can't void)</td><td>Retrograde urethrogram</td><td>Pelvic X-ray</td></tr>" +
          "<tr><th>Treatment</th><td>Emergent repair</td><td>Suprapubic catheter; urology + trauma</td><td>Ice, rest, analgesics</td></tr></table>" }
      ],
      test: [
        q("What tears in a penile fracture?", "The tunica albuginea of the corpora cavernosa", ["The urethra only", "The dorsal artery", "The suspensory ligament"], "Penile fracture is a tunica tear.", 0),
        q("What do patients classically hear with a penile fracture?", "A snapping sound", ["A whistling sound", "Nothing", "A click when urinating"], "The tunica tears with a snap.", 0),
        q("What is the treatment of a penile fracture?", "Emergent surgical repair", ["Ice and rest", "Alpha agonist injection", "Observation"], "The tear must be repaired.", 0),
        q("What causes a posterior urethral injury?", "A pelvic fracture", ["A straddle injury", "A zipper", "Masturbation"], "Posterior injuries come with pelvic fractures.", 1),
        q("What is the classic sign of urethral rupture?", "Blood at the urethral meatus", ["A blue dot", "A bag of worms", "Crepitus"], "Blood at the meatus means a torn urethra.", 1),
        q("Which catheter is avoided before a retrograde urethrogram in suspected urethral injury?", "A Foley catheter", ["A suprapubic catheter", "An IV catheter", "A nasogastric tube"], "A Foley can worsen the tear.", 1),
        q("Which prostate finding suggests a posterior urethral injury?", "A boggy, high-riding prostate that can't be palpated", ["A hard nodular prostate", "A tender small prostate", "A normal prostate"], "A hematoma pushes the prostate up.", 1),
        q("Which imaging is obtained in a perineal straddle injury?", "Pelvic X-rays", ["Head CT", "Echocardiogram", "Mammogram"], "Look for a pelvic fracture.", 2),
        q("What is the treatment of an uncomplicated straddle injury?", "Cold packs, elevation, rest, analgesics", ["Emergent surgery", "IV antibiotics", "Suprapubic tube always"], "Most are treated conservatively.", 2)
      ],
      apply: [
        q("A 34-year-old heard a pop during sex; his penis is swollen, purple and bent. He is voiding normally. Plan?", "Urology for emergent surgical repair", ["Ice and NSAIDs at home", "Phenylephrine aspiration", "Foley and observe"], "Penile fracture needs repair.", 0),
        q("A man with a penile fracture can't urinate and has blood at the meatus. Next test?", "Retrograde urethrogram", ["Foley placement", "Scrotal ultrasound", "PSA"], "Exclude urethral injury first.", 0),
        q("A motorcyclist with a pelvic fracture has blood at the meatus and a high-riding prostate. How is the bladder drained?", "Suprapubic catheter after a retrograde urethrogram", ["Foley catheter", "Coudé catheter", "Condom catheter"], "Posterior urethral rupture: no Foley.", 1),
        q("A man fell astride a fence; he has blood at the meatus and a swollen scrotum. Which part of the urethra is injured?", "Anterior", ["Posterior", "Ureter", "Bladder neck"], "Straddle injuries hit the anterior urethra.", 1),
        q("An 8-year-old girl fell on the bar of her bike; she has vulvar bruising and swelling and is voiding. Plan?", "Careful exam, pelvic X-ray, cold packs, rest, analgesics", ["Emergent surgery", "Foley in every case", "IV antibiotics"], "Uncomplicated straddle injuries are conservative after a careful exam.", 2),
        q("After a straddle injury a boy can't void because of swelling, and the urethra is intact. What next?", "Catheterize", ["Discharge home", "Phenylephrine", "Circumcision"], "Catheterize if unable to void.", 2)
      ]
    },

    /* ------------------------------------------------------------ 8 */
    {
      id: "08-recall-the-clinical-presentation-and-emergency",
      title: "8. Priapism and hematospermia",
      description: "Recall the clinical presentation and emergency treatment of priapism and hematospermia.",
      cards: [
        { title: "Priapism", highYield: true, html:
          "<ul><li>Erection <b>4 hours or more</b>, <b>not from sexual desire</b>; engorged <b>corpora cavernosa</b></li>" +
          "<li>Causes: <b>trauma</b> (spinal cord injury, urologic procedures), <b>ED therapies</b>, <b>sickle cell disease</b>, <b>leukemia</b>, medications</li>" +
          "<li>Persistent, painful erection; detailed history (meds, sickle cell, leukemia, procedures, trauma, drugs)</li>" +
          "<li><b>Impotence is a frequent complication</b> regardless of treatment; <b>urinary retention</b> often accompanies it</li></ul>" +
          "<table><tr><th>ER treatment</th></tr><tr><td>Consult urology</td></tr><tr><td>Ice packs (often fail)</td></tr>" +
          "<tr><td><b>Aspirate the corpus cavernosum + inject an alpha agonist</b>: terbutaline, pseudoephedrine (Sudafed), <b>phenylephrine</b>, epinephrine</td></tr>" +
          "<tr><td><b>Shunt surgery</b> if these fail</td></tr></table>" },
        { title: "Hematospermia", highYield: true, html:
          "<ul><li><b>Blood in the ejaculate</b>; frightening but <b>generally benign</b></li>" +
          "<li><b>Most often urethral trauma during sex</b>; also recent <b>urologic procedures, STIs, cancer</b></li>" +
          "<li>Ask about procedures, cancer, <b>anticoagulants</b>; dysuria or discharge suggest infection</li>" +
          "<li>Most men come after the <b>second episode</b>; <b>persistent → evaluate for cancer (prostate)</b></li>" +
          "<li>UA + culture, <b>STI panel</b>; treat infection; <b>urology</b> (semen analysis, cystoscopy, contrast studies, TRUS, biopsies)</li></ul>" }
      ],
      test: [
        q("How long must an erection last to be priapism?", "4 hours or more", ["1 hour", "24 hours", "1 week"], "The deck defines it at 4 hours.", 0),
        q("Which blood disorder is a classic cause of priapism?", "Sickle cell disease", ["Hemophilia", "Iron deficiency", "Thalassemia trait"], "Sickled cells sludge in the corpora.", 0),
        q("Which drug class is injected after aspiration for priapism?", "Alpha agonists", ["PDE-5 inhibitors", "Prostaglandins", "Beta blockers"], "Alpha agonists constrict the vessels.", 0),
        q("What is done if aspiration and alpha agonists fail?", "Shunt surgery", ["Ice only", "Discharge", "Circumcision"], "A shunt drains the trapped blood.", 0),
        q("What is a frequent long-term complication of priapism?", "Impotence", ["Infertility from varicocele", "Hydrocele", "Kidney stones"], "Prolonged engorgement damages erectile tissue.", 0),
        q("What is the most common cause of hematospermia?", "Urethral trauma during intercourse", ["Prostate cancer", "Torsion", "Varicocele"], "Minor trauma is the usual cause.", 1),
        q("Persistent hematospermia should prompt evaluation for which cancer?", "Prostate cancer", ["Renal cell carcinoma", "Seminoma", "Penile cancer"], "Persistent episodes need a cancer work-up.", 1),
        q("Which ER tests are ordered for hematospermia?", "UA, urine culture and an STI panel", ["CT head", "Echocardiogram", "Retrograde urethrogram"], "Look for infection first.", 1)
      ],
      apply: [
        q("A 24-year-old with sickle cell disease has had a painful erection for 6 hours. Plan?", "Urology; aspirate the corpus cavernosum and inject phenylephrine", ["Ice and discharge", "Sildenafil", "Observation"], "Priapism needs aspiration and an alpha agonist.", 0),
        q("A man took an ED drug and has had an erection for 5 hours. Ice packs didn't help. Next?", "Aspiration with alpha agonist injection", ["More ice", "A second dose", "Discharge"], "Ice is frequently unsuccessful.", 0),
        q("A man with priapism also has suprapubic fullness. What else is likely?", "Urinary retention", ["Hydrocele", "Hernia", "Torsion"], "Retention often accompanies priapism.", 0),
        q("A healthy 28-year-old had one episode of blood-tinged semen after vigorous sex. Exam and UA are normal. Plan?", "Reassure and refer to urology", ["Emergent cystoscopy", "Transfusion", "Start anticoagulation"], "Hematospermia is generally benign.", 1),
        q("A 64-year-old on warfarin has had intermittent hematospermia for 5 months. What is most important?", "Thorough urology work-up for prostate cancer", ["Reassurance only", "Stop all medicines and wait", "Scrotal support"], "Persistent hematospermia needs a cancer evaluation.", 1),
        q("A 23-year-old has hematospermia with dysuria and urethral discharge. What should the work-up include?", "STI panel and urine culture", ["PSA only", "Retrograde urethrogram", "Semen analysis only"], "Infection is a treatable cause.", 1)
      ]
    },

    /* ------------------------------------------------------------ 9 */
    {
      id: "09-recall-the-most-common-cause-and",
      title: "9. Acute urinary retention",
      description: "Recall the most common cause and broad categorical causes, clinical features, clinical pearls, and emergency treatment of acute urinary retention.",
      cards: [
        { title: "What it is and the #1 cause", highYield: true, html:
          "<ul><li><b>Sudden inability to pass urine</b>; common and <b>painful</b></li><li><b>Most common: elderly men with BPH</b></li>" +
          "<li>Agitated, <b>writhing</b>, suprapubic pain; in the elderly a <b>change in mental status</b></li></ul>" +
          "<div class=\"box-hy\"><span class=\"lbl\">Pearl</span><b>Acute = painful; chronic = typically painless.</b> Catheterize first, then take the detailed history.</div>" },
        { title: "Broad categories of causes", highYield: true, html:
          "<table><tr><th>Obstructive</th><td><b>Prostate hypertrophy (most common)</b>, stricture, bladder stones, urethral foreign body, clots after surgery; extra-urinary: pelvic/rectal abscess, <b>fecal impaction</b>, pelvic mass, AAA</td></tr>" +
          "<tr><th>Operative</th><td><b>Epidural anesthesia</b></td></tr>" +
          "<tr><th>Neurogenic</th><td>MS, <b>cauda equina</b>, spinal cancer, Parkinson's</td></tr>" +
          "<tr><th>Traumatic</th><td>Urethral rupture, spinal cord injury, bladder injury</td></tr>" +
          "<tr><th>Psychogenic</th><td>Anxiety</td></tr><tr><th>Infection</th><td>Cystitis, HSV, local abscess</td></tr>" +
          "<tr><th>Childhood</th><td><b>Posterior urethral valves</b>, urethral atresia</td></tr>" +
          "<tr><th>Pharmacologic</th><td>See next card</td></tr></table>" +
          "<div class=\"box-mnemonic\"><span class=\"lbl\">Memory hook</span><b>O-O-N-T-P-I-C-P</b>: Obstructive, Operative, Neurogenic, Traumatic, Psychogenic, Infection, Childhood, Pharmacologic.</div>" },
        { title: "Drugs that cause retention", highYield: true, html:
          "<ul><li><b>Alpha agonists</b> (ephedrine, <b>pseudoephedrine (Sudafed)</b>, phenylephrine): tighten the bladder neck/prostate</li>" +
          "<li><b>Beta agonists</b> (isoproterenol, metaproterenol, terbutaline): relax the detrusor (standard teaching)</li>" +
          "<li><b>Anticholinergics</b>, antidepressants, <b>antihistamines</b>, antipsychotics, antiarrhythmics, Parkinson's drugs, muscle relaxants, antihypertensives, hormonal agents, anticoagulants (clots), <b>ecstasy</b></li></ul>" },
        { title: "ER treatment and disposition", highYield: true, html:
          "<ol><li><b>Bladder scan</b>: 300 mL or more</li><li><b>Prompt urinary catheter</b></li>" +
          "<li>After placement: <b>UA + culture</b>; <b>BMP</b> (electrolytes, renal insufficiency)</li>" +
          "<li>Home with a <b>leg bag</b>, catheter teaching, <b>urology in 3-7 days</b> for removal</li></ol>" +
          "<p>Catheter types shown: urethral Foley, <b>3-way Foley</b> (irrigation for clots), <b>suprapubic</b> (bypasses an injured urethra).</p>" }
      ],
      test: [
        q("What is the most common cause of acute urinary retention?", "BPH", ["Multiple sclerosis", "Anxiety", "Epidural anesthesia"], "Prostatic enlargement leads the list.", 0),
        q("How does acute retention differ from chronic retention?", "Acute is painful; chronic is typically painless", ["Acute is painless", "Both are painless", "Chronic is always more painful"], "Sudden distention hurts.", 0),
        q("Which category does epidural anesthesia belong to?", "Operative", ["Neurogenic", "Psychogenic", "Childhood"], "The deck lists it as operative.", 1),
        q("Which is a childhood cause of retention?", "Posterior urethral valves", ["BPH", "Prostatitis", "Epidural anesthesia"], "Congenital valves block boys' urethras.", 1),
        q("Which category is cauda equina syndrome?", "Neurogenic", ["Obstructive", "Infectious", "Traumatic only"], "Nerve damage stops emptying.", 1),
        q("Which decongestant can cause retention in men with BPH?", "Pseudoephedrine (Sudafed)", ["Saline spray", "Guaifenesin", "Acetaminophen"], "Alpha agonists tighten the outlet.", 2),
        q("Which bladder scan volume supports retention?", "300 mL or more", ["50 mL", "100 mL", "150 mL"], "The deck uses 300 mL.", 3),
        q("When does a discharged patient see urology after catheterization for retention?", "In 3-7 days", ["In 6 months", "Never", "In 1 year"], "Urology removes the catheter.", 3)
      ],
      apply: [
        q("An 82-year-old man with BPH is newly confused and restless; his bladder scan is 1,000 mL. First step?", "Place a urinary catheter", ["Head CT", "Psychiatry consult", "Start tamsulosin and wait"], "Drain the bladder first.", 3),
        q("A 70-year-old with BPH can't void after taking a cold medicine for 3 days. Which ingredient is likely responsible?", "Pseudoephedrine", ["Dextromethorphan", "Guaifenesin", "Acetaminophen"], "Alpha agonists cause retention.", 2),
        q("A 45-year-old with back pain has retention and saddle anesthesia. What must be excluded?", "Cauda equina syndrome", ["BPH", "Prostatitis", "Fecal impaction only"], "Neurogenic retention with saddle anesthesia is cauda equina.", 1),
        q("After draining 900 mL from a man in retention, which labs are sent?", "UA, urine culture and BMP", ["PSA and testosterone", "Troponin", "Lipase"], "Check for infection and kidney injury.", 3),
        q("A man in retention is comfortable after his Foley. What is the usual disposition?", "Home with a leg bag and urology in 3-7 days", ["Admit to ICU", "Remove the Foley before leaving", "No follow-up"], "Most go home with the catheter.", 3),
        q("A woman develops retention the day after surgery with an epidural. Cause category?", "Operative", ["Psychogenic", "Childhood", "Pharmacologic only"], "Epidural anesthesia is the listed operative cause.", 1)
      ]
    },

    /* ------------------------------------------------------------ 10 */
    {
      id: "10-recall-the-complications-and-emergency-treatment",
      title: "10. GU foreign bodies",
      description: "Recall the complications and emergency treatment associated with the various genitourinary foreign bodies.",
      cards: [
        { title: "Three kinds of GU foreign bodies", highYield: true, html:
          "<p>Patients <b>delay care from embarrassment</b> until symptoms appear.</p>" +
          "<table><tr><th></th><th>Genital piercings</th><th>Constrictive devices</th><th>Urethral foreign bodies</th></tr>" +
          "<tr><th>Why</th><td>Fashion, culture, sexual practice</td><td>Sexual experimentation, intoxication</td><td>Psychogenic, experimentation, intoxication</td></tr>" +
          "<tr><th>Features</th><td>Edema, bleeding, erythema, pain, dysuria, rash</td><td>Edema, pain, bleeding, ecchymosis, ulceration, <b>priapism</b></td><td>Bleeding, pain, dysuria, retention</td></tr>" +
          "<tr><th>Complications</th><td><b>Infection</b> (UTI, cellulitis, abscess, <b>hepatitis B, C, D</b>, sepsis), urethral rupture, skin tear, contact dermatitis, <b>paraphimosis</b></td><td><b>Vascular compromise</b> (ulceration, <b>necrosis</b>), decreased sensation, <b>urinary retention</b></td><td>UTIs, <b>urethral rupture</b>, retention</td></tr>" +
          "<tr><th>Treatment</th><td><b>Remove</b>; treat infection</td><td><b>Remove</b>; urology</td><td><b>X-rays</b>, UA + culture, antibiotics, urology, <b>endoscopic removal</b>, <b>retrograde urethrogram</b>, psychiatric referral</td></tr></table>" }
      ],
      test: [
        q("What are the three categories of GU foreign bodies?", "Piercings, constrictive devices and urethral foreign bodies", ["Stones, stents and catheters", "Cysts, tumors and hernias", "Pills, creams and powders"], "The deck lists these three.", 0),
        q("Which infections can genital piercings transmit?", "Hepatitis B, C and D", ["Mumps", "Malaria", "Measles"], "Unsterile piercing spreads bloodborne virus.", 0),
        q("What is the main complication of a constrictive device?", "Vascular compromise with necrosis", ["Hepatitis", "Kidney stones", "Hydrocele"], "The ring cuts off blood flow.", 0),
        q("How is a urethral foreign body removed?", "Endoscopically by urology", ["Blindly at triage", "By nephrectomy", "It always passes"], "Endoscopic removal limits injury.", 0),
        q("Which test checks for urethral rupture after a urethral foreign body?", "Retrograde urethrogram", ["KOH swab", "Semen analysis", "Bladder scan"], "RUG shows a tear.", 0)
      ],
      apply: [
        q("A man's penile ring has been stuck for 10 hours; the skin beyond it is dusky and numb. Plan?", "Remove it now and consult urology", ["Wait for swelling to subside", "Antibiotics only", "Ice and discharge"], "Vascular compromise needs immediate removal.", 0),
        q("A man with an infected glans piercing has fever and cellulitis. Plan?", "Remove the piercing and treat the infection", ["Leave it in", "Circumcision", "Retrograde urethrogram only"], "Remove and treat infection.", 0),
        q("A man has hematuria and retention after inserting an object into his urethra. Which steps fit?", "X-ray, UA/culture, antibiotics, urology for endoscopic removal and a RUG", ["Foley and discharge", "Pull it out blindly", "Observation"], "This is the deck's urethral foreign body plan.", 0),
        q("A patient has repeated urethral foreign bodies. Which referral is part of care?", "Psychiatry", ["Cardiology", "Orthopedics", "Ophthalmology"], "Psychogenic causes are listed.", 0)
      ]
    },

    /* ------------------------------------------------------------ 11 */
    {
      id: "11-compare-and-contrast-the-pathophysiology-of",
      title: "11. Inguinal hernias",
      description: "Compare and contrast the pathophysiology of inguinal hernias and recall the clinical features and emergency treatment of inguinal hernias.",
      cards: [
        { title: "Hernia basics: location and status", highYield: true, html:
          "<ul><li>A <b>protrusion of an organ through the wall that normally contains it</b></li>" +
          "<li>Location: <b>inguinal</b> (most; direct, indirect, femoral), ventral, incisional (post-op), umbilical (congenital)</li></ul>" +
          "<table><tr><th>Reducible</th><td>Soft, easily reduced</td><td>Elective</td></tr>" +
          "<tr><th>Incarcerated</th><td>Firm, painful, <b>won't reduce</b></td><td><b>Surgical emergency</b></td></tr>" +
          "<tr><th>Strangulated</th><td>Incarceration + <b>impaired blood flow</b>; bowel obstruction, toxic</td><td><b>Surgical emergency</b></td></tr></table>" },
        { title: "Direct vs indirect vs femoral", highYield: true, html:
          "<table><tr><th></th><th>Direct</th><th>Indirect</th><th>Femoral</th></tr>" +
          "<tr><th>Who</th><td>Men over 40</td><td>All ages; <b>most common</b></td><td>Least common; <b>women &gt; men</b></td></tr>" +
          "<tr><th>Where</th><td>Above the ligament, near the <b>external</b> ring</td><td>Above the ligament, near the <b>internal</b> ring</td><td><b>Below</b> the ligament</td></tr>" +
          "<tr><th>Scrotum</th><td>Rarely</td><td><b>Often</b></td><td>Never</td></tr>" +
          "<tr><th>Exam</th><td>Bulges forward; <b>side of the finger</b></td><td>Down the canal; <b>fingertip</b></td><td><b>Canal empty</b></td></tr></table>" +
          "<div class=\"box-mnemonic\"><span class=\"lbl\">Memory hook</span><b>D</b>irect = <b>D</b>ad (over 40) and goes <b>D</b>ead ahead. <b>I</b>ndirect goes <b>I</b>nto the canal (and scrotum). <b>F</b>emoral = <b>F</b>emale, below the ligament.</div>" },
        { title: "Clinical features and ER treatment", highYield: true, html:
          "<ul><li>Groin <b>heaviness/dull ache</b> (reducible) to <b>severe pain</b> (incarcerated, strangulated)</li>" +
          "<li>Worse with <b>increased intra-abdominal pressure</b></li><li>Strangulation: <b>bowel obstruction</b>, nausea, vomiting, systemic signs</li>" +
          "<li>Differential: lymphoma, hydrocele, varicocele, <b>femoral aneurysm</b></li>" +
          "<li><b>Ultrasound</b>: contents and blood supply</li><li><b>Reducible</b>: reduce, discharge for observation or elective surgery</li>" +
          "<li><b>Incarcerated or strangulated</b>: <b>emergent surgery</b></li></ul>" }
      ],
      test: [
        q("Which inguinal hernia is most common?", "Indirect", ["Direct", "Femoral", "Umbilical"], "Indirect hernias lead.", 1),
        q("Which hernia lies below the inguinal ligament?", "Femoral", ["Direct", "Indirect", "Incisional"], "Femoral hernias are below the ligament.", 1),
        q("Which hernia touches the fingertip on exam?", "Indirect", ["Direct", "Femoral", "Umbilical"], "It comes down the canal.", 1),
        q("Which hernia is felt against the side of the finger?", "Direct", ["Indirect", "Femoral", "Umbilical"], "Direct hernias bulge forward.", 1),
        q("Which hernia is more common in women?", "Femoral", ["Direct", "Indirect", "None"], "Femoral hernias are women > men.", 1),
        q("What separates a strangulated from an incarcerated hernia?", "Impaired blood flow", ["Reducibility", "Location", "Size"], "Strangulation adds ischemia.", 0),
        q("Which test assesses hernia contents and blood supply?", "Ultrasound", ["Retrograde urethrogram", "KOH swab", "PSA"], "Ultrasound shows flow.", 2),
        q("What is the plan for a reducible hernia?", "Reduce and discharge for observation or elective surgery", ["Emergent surgery", "IV antibiotics", "Leave it unreduced"], "Reducible hernias are elective.", 2)
      ],
      apply: [
        q("A 68-year-old man has a groin bulge that pushes against the side of the finger and doesn't enter the scrotum. Which hernia?", "Direct inguinal", ["Indirect inguinal", "Femoral", "Umbilical"], "Older man, forward bulge.", 1),
        q("A 7-month-old boy has a groin swelling that extends into the scrotum when he cries. Which hernia?", "Indirect inguinal", ["Direct inguinal", "Femoral", "Incisional"], "Indirect hernias follow the canal into the scrotum.", 1),
        q("A 60-year-old woman has a tender bulge below the inguinal ligament with an empty canal. Which hernia?", "Femoral", ["Direct", "Indirect", "Hydrocele"], "Below the ligament with an empty canal.", 1),
        q("A man's known hernia became firm, painful and irreducible, and he is vomiting with a distended abdomen. Plan?", "Emergent surgery", ["Reduce and discharge", "Elective repair next month", "Antibiotics only"], "Incarcerated or strangulated hernias are emergencies.", 2),
        q("A man's soft groin bulge reduces easily in the ER. Plan?", "Discharge for observation or elective surgery", ["Emergent surgery", "Admission", "Strict bed rest"], "Reducible hernias are elective.", 2),
        q("A pulsatile groin mass is found in a man thought to have a hernia. What is on the differential?", "Femoral aneurysm", ["Varicocele", "Hydrocele", "Spermatocele"], "A pulsatile mass can be an aneurysm.", 2)
      ]
    }
  ];
})();
