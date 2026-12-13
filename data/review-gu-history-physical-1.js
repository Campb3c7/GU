/* Exam review · GU History & Physical (Marriott) · LOs 1-7 + sections. */
(function () {
  "use strict";
  var Q = Review.Q, S = Review.S, P = Review.P, H = "gu-history-physical";

  Review.lo(H, 1, [
    Q("Where do the kidneys sit?", "Retroperitoneum, along the posterior abdominal wall", ["Inside the peritoneal cavity, next to the bowel", "In the pelvis, just behind the bladder", "In the anterior abdominal wall below the ribs"], "Retroperitoneal position is why kidney pain is felt in the flank and back."),
    Q("Where is the costovertebral angle (CVA)?", "Between the 12th rib and the upper lumbar transverse processes", ["Between the iliac crest and the sacrum", "Between the xiphoid and the umbilicus", "Between the scapula and the spine"], "Percuss the CVA to check for kidney tenderness."),
    Q("What is CVA tenderness checking for?", "Kidney inflammation such as pyelonephritis", ["Bladder distention", "Prostate enlargement", "Inguinal hernia"], "Tenderness at the CVA suggests renal involvement."),
    Q("What is the bladder?", "A smooth-muscle reservoir in the pelvis", ["A skeletal-muscle pump in the abdomen", "A fibrous sac in the retroperitoneum", "A gland behind the pubic bone"], "Smooth muscle lets it stretch and contract to void."),
    Q("Which penile structure carries the urethra?", "Corpus spongiosum", ["Corpora cavernosa", "Tunica albuginea", "Dartos muscle"], "One corpus spongiosum surrounds the urethra and forms the glans; two corpora cavernosa provide rigidity."),
    Q("How many corpora cavernosa are there?", "Two", ["One", "Three", "Four"], "Two cavernosa plus one spongiosum."),
    Q("What is smegma?", "A normal whitish secretion under the prepuce", ["A sign of gonorrhea", "A fungal infection", "A sign of penile cancer"], "Smegma is normal in uncircumcised men."),
    Q("Where is the epididymis relative to the testis?", "Posterolateral, along the back of the testis", ["Anterior, in front of the testis", "Inferior, below the testis only", "Inside the testis"], "A nodular, cord-like structure on the posterior testis."),
    Q("Which layer covers the testis directly as a tough capsule?", "Tunica albuginea", ["Tunica vaginalis", "Dartos fascia", "Cremaster muscle"], "The tunica vaginalis is the serous sac around it where hydroceles form."),
    Q("Where does a hydrocele collect fluid?", "Within the tunica vaginalis", ["Within the epididymis", "Within the vas deferens", "Within the corpus spongiosum"], "Fluid between the layers of the tunica vaginalis."),
    Q("What is the dartos?", "Smooth muscle in the scrotal wall", ["A ligament anchoring the testis", "The tube carrying sperm", "A gland making semen"], "It wrinkles the scrotal skin."),
    Q("Which part of the prostate lies against the bladder?", "The base (up)", ["The apex (down)", "The median sulcus", "The lateral lobe tips"], "Base up against the bladder, apex down toward the urogenital diaphragm."),
    Q("What runs from the ASIS to the pubic tubercle?", "Inguinal ligament", ["Femoral artery", "Spermatic cord", "Iliac crest"], "The key groin landmark."),
    Q("Where is the inguinal canal relative to the inguinal ligament?", "Above it", ["Below it", "Lateral to it", "Inside it"], "The femoral canal lies below the ligament."),
    Q("Where is the femoral canal?", "Below the inguinal ligament, medial to the femoral artery", ["Above the inguinal ligament", "Lateral to the femoral artery", "Inside the scrotum"], "That's where femoral hernias appear.")
  ]);

  Review.lo(H, 2, [
    Q("What is dysuria?", "Painful urination", ["Frequent urination", "Blood in the urine", "Waking at night to void"], "Burning or pain with voiding."),
    Q("What is urgency?", "A sudden, strong need to void", ["Painful urination", "Large urine volumes", "Trouble starting the stream"], "Often with cystitis or OAB."),
    Q("What is nocturia?", "Waking at night to urinate", ["Bedwetting while asleep", "Blood in urine at night", "Pain at night"], "Seen with BPH, DM, heart failure."),
    Q("What is polyuria?", "Large urine volumes", ["Frequent small voids", "Painful voids", "No urine output"], "Think diabetes mellitus or low ADH."),
    Q("What is oliguria?", "Very low urine output", ["Painful voiding", "Excess urine output", "Bloody urine"], "Dehydration or kidney failure."),
    Q("What is hesitancy?", "Trouble starting the urine stream", ["Sudden urge to void", "Leaking with a cough", "Waking at night to void"], "With a weak stream, suggests BPH or stricture."),
    Q("Where is prostatic pain felt?", "Perineum and rectum", ["Suprapubic area", "Flank", "Umbilicus"], "Suprapubic pain points to the bladder."),
    Q("Suprapubic pain points to which organ?", "Bladder", ["Kidney", "Prostate", "Testis"], "Kidney pain is in the flank."),
    Q("Dysuria, frequency and urgency suggest what?", "Cystitis, urethritis, stones or prostatitis", ["Diabetes insipidus or diabetes mellitus", "Kidney failure or severe dehydration", "Testicular torsion or varicocele"], "Lower tract irritation."),
    Q("Nocturia with polyuria suggests what?", "Diabetes mellitus or low ADH", ["Bladder cancer", "Urethral stricture", "Prostatitis"], "High volume all day and night."),
    Q("Leakage with coughing or sneezing is which incontinence type?", "Stress", ["Urge", "Overflow", "Functional"], "Increased abdominal pressure overcomes the sphincter."),
    Q("Leakage with a sudden urge is which type?", "Urge", ["Stress", "Overflow", "Functional"], "Detrusor overactivity."),
    Q("Dribbling from an overfilled bladder is which type?", "Overflow", ["Stress", "Urge", "Functional"], "Obstruction or poor contraction."),
    Q("Incontinence because the patient can't get to the toilet (mobility, cognition) is?", "Functional", ["Stress", "Overflow", "Urge"], "The urinary tract itself is normal."),
    Q("How does kidney pain feel?", "Dull, steady, from capsule distention", ["Sharp, colicky, radiating to the groin", "Burning with urination", "Pressure in the perineum"], "Ureteral colic is the severe colicky one."),
    Q("How does ureteral colic feel?", "Severe, colicky, radiating to the groin", ["Dull and steady in the flank", "Burning at the meatus", "Pressure behind the pubis"], "From sudden ureteral distention."),
    Q("Copious purulent yellow-green discharge suggests?", "Gonorrhea", ["Chlamydia", "HSV", "Syphilis"], "Chlamydia is scant and mucopurulent."),
    Q("Scant mucopurulent discharge suggests?", "Chlamydia", ["Gonorrhea", "Syphilis", "Candida"], "Often subtle."),
    Q("Rash, tenosynovitis and arthritis with urethritis suggest?", "Disseminated gonococcal infection", ["Secondary syphilis", "Primary HSV", "Scabies"], "Ask about systemic symptoms."),
    Q("A painless genital ulcer suggests?", "Syphilitic chancre", ["Herpes simplex", "Chancroid", "Scabies"], "HSV ulcers are painful and grouped."),
    Q("Painful grouped vesicles on the penis suggest?", "Herpes simplex", ["Syphilis", "HPV", "Penile cancer"], "Vesicles that ulcerate."),
    Q("Soft warty growths on the penis suggest?", "Condylomata from HPV", ["Chancre from syphilis", "Scabies burrows", "Psoriasis plaques"], "Genital warts."),
    Q("A nonhealing penile lesion in an older uncircumcised man suggests?", "Penile carcinoma", ["Herpes simplex", "Contact dermatitis", "Balanitis only"], "Must retract the prepuce to see."),
    Q("Intense groin itching suggests?", "Scabies or pubic lice", ["Testicular cancer", "Hydrocele", "Gonorrhea"], "Look for excoriations, nits."),
    Q("For a scrotal complaint, what should you ask?", "Unilateral or bilateral, tender or not, soft or firm", ["Only whether there is a family history", "Only when it started", "Only whether it itches"], "These sort out causes."),
    Q("Which causes of testicular pain are listed in the history?", "Epididymitis and orchitis", ["BPH and stricture", "Cystitis and pyelonephritis", "Hydrocele and spermatocele"], "Painless swellings are different."),
    Q("Why ask what kinds of sex a patient has (anal, vaginal, oral)?", "It tells you which sites to test", ["To judge their morality", "It doesn't change management", "Only for insurance purposes"], "Site-specific testing."),
    Q("Associated symptoms to ask with an STI?", "Fever, rash, joint pain, sore throat, conjunctivitis, anorectal symptoms", ["Chest pain, palpitations, orthopnea and leg swelling", "Headache, vision loss, jaw claudication and weight loss", "Cough, wheeze, sputum and shortness of breath on exertion"], "Systemic and extragenital spread."),
    Q("Which surgical histories matter in a GU history?", "TURP and vasectomy", ["Appendectomy and tonsillectomy", "Cataract surgery", "Knee replacement"], "Plus family history of prostate cancer."),
    Q("Which GU cancers have routine screening?", "None routinely; PSA is individualized at 50-69", ["Renal and bladder cancer yearly", "Testicular cancer by ultrasound", "Penile cancer by biopsy"], "USPSTF: individual PSA decisions at 50-69."),
    Q("Who gets one-time HIV, hepatitis B and hepatitis C screening?", "All adults", ["Only MSM", "Only pregnant women", "Only people with symptoms"], "Yearly or more for MSM and high-risk."),
    Q("Which vaccines are part of safe-sex counseling?", "HPV and hepatitis B", ["Influenza and pneumococcus", "MMR and varicella", "Tdap and zoster"], "Plus condoms, partner testing, consent.")
  ]);

  Review.lo(H, 3, [
    Q("Best way to ease a patient's anxiety during a GU exam?", "Explain each step and offer a chaperone", ["Work quickly without talking", "Leave the patient fully undressed", "Skip consent to save time"], "Communication and a chaperone build trust."),
    Q("What if the patient gets an erection during the exam?", "Stay professional and continue matter-of-factly", ["Stop and leave the room", "Joke about it", "Document it as abnormal"], "It's a normal reflex."),
    Q("What if the patient refuses part of the exam?", "Respect the refusal and document it", ["Do it anyway", "Refuse to see the patient", "Call security"], "Consent rules."),
    Q("How do you position for a hernia or varicocele exam?", "Patient standing, examiner seated", ["Patient supine, examiner standing", "Patient prone, examiner standing", "Patient lithotomy, examiner seated"], "Standing brings hernias and varicoceles out."),
    Q("How much should be exposed?", "Only the area being examined", ["Everything from chest to knees", "The whole body", "Nothing; examine through clothes"], "Drape the rest."),
    Q("Equipment for a male GU exam?", "Gloves, penlight, lubricant", ["Otoscope and tuning fork", "Reflex hammer only", "Speculum for every man"], "Penlight for transillumination."),
    Q("Correct order of the male GU exam?", "Inspect, palpate, special techniques, anorectal inspection, DRE", ["DRE first, then inspect and palpate the genitals", "Palpate the testes, then inspect, then the DRE", "Special techniques first, then inspect and palpate"], "Look before you touch; DRE last."),
    Q("Position for a male rectal exam?", "Left lateral with hips and knees flexed", ["Prone flat on the table", "Supine with legs straight", "Standing upright"], "Also standing bent over the table in some settings."),
    Q("Position for a female rectal exam done with the pelvic exam?", "Lithotomy", ["Prone", "Standing", "Right lateral only"], "Lateral if rectal only.")
  ]);

  Review.lo(H, 4, [
    Q("Why retract the prepuce on inspection?", "To find chancres or carcinoma hidden underneath", ["To check for hernias", "To test the cremasteric reflex", "To measure penile length"], "Lesions hide under the foreskin."),
    Q("How do you open the urethral meatus to look for discharge?", "Gently compress the glans", ["Insert a swab", "Pull on the scrotum", "Ask the patient to cough"], "Compression opens the meatus."),
    Q("If discharge is reported but not seen?", "Milk the shaft from base to glans", ["Skip it and document no discharge", "Order a CT of the pelvis instead", "Do a DRE to find the source first"], "This brings discharge to the meatus."),
    Q("Phimosis vs paraphimosis?", "Phimosis: can't retract; paraphimosis: can't return the retracted foreskin", ["Phimosis: can't return; paraphimosis: can't retract", "Both mean penile curvature", "Both mean a ventral meatus"], "Paraphimosis is the emergency."),
    Q("Balanitis vs balanoposthitis?", "Balanitis: glans only; balanoposthitis: glans and prepuce", ["Balanitis: prepuce only; balanoposthitis: shaft", "Both mean urethral discharge", "Both are fungal scrotal rashes"], "Inflammation sites."),
    Q("Hypospadias vs epispadias?", "Hypospadias: ventral meatus; epispadias: dorsal meatus", ["Hypospadias: dorsal; epispadias: ventral", "Both: meatus on the glans tip", "Both: undescended testis"], "Ventral is more common."),
    Q("Excoriations in the pubic area suggest?", "Lice or scabies", ["Gonorrhea", "Testicular cancer", "Hydrocele"], "From scratching."),
    Q("A poorly developed scrotum on one side suggests?", "Cryptorchidism (undescended testis)", ["Hydrocele (fluid in the tunica)", "Varicocele (dilated veins)", "Inguinal hernia (bowel in sac)"], "The testis never filled that side."),
    Q("Scrotal erythema with scaling suggests?", "Fungal infection", ["Testicular torsion", "Varicocele", "Spermatocele"], "Tinea or candida."),
    Q("Firm yellowish nodules in scrotal skin?", "Epidermoid cysts", ["Testicular cancer", "Chancres", "Condylomas"], "Benign skin cysts."),
    Q("After examining an uncircumcised penis, what must you do?", "Reduce the foreskin back over the glans", ["Leave it retracted to air dry", "Apply a bandage over the glans", "Massage the shaft to restore flow"], "Leaving it back causes paraphimosis."),
    Q("Palpable plaques on the dorsal shaft with curvature?", "Peyronie disease", ["Priapism", "Hypospadias", "Penile cancer"], "Fibrous plaques."),
    Q("Ventral shaft induration suggests?", "Urethral stricture or carcinoma", ["Peyronie disease", "Normal anatomy", "Varicocele"], "Feel along the urethra."),
    Q("What does a normal testis feel like?", "Firm, smooth, nontender, with deep pain on pressure", ["Hard, nodular and painless", "Soft and boggy", "Absent on one side"], "Visceral pain with pressure is normal."),
    Q("What does the normal epididymis feel like?", "Posterior, nodular and cord-like", ["Anterior and smooth", "Hard and round", "Absent"], "Don't mistake it for a mass."),
    Q("What does the vas deferens feel like?", "Stiff and tubular", ["Soft and boggy", "Beaded and tender always", "Impossible to feel"], "Palpate up the cord to the external ring."),
    Q("Painless firm nodule in a testis suggests?", "Testicular cancer", ["Epididymitis", "Hydrocele", "Varicocele"], "Needs ultrasound."),
    Q("Tender swollen scrotal mass suggests which group?", "Epididymitis, orchitis, torsion or strangulated hernia", ["Hydrocele and spermatocele", "Varicocele only", "Normal anatomy"], "Painful swellings."),
    Q("A beaded vas deferens suggests?", "Chronic infection", ["Varicocele", "Cancer", "Normal finding"], "Classically TB."),
    Q("Cyst along the spermatic cord?", "Hydrocele of the cord", ["Testicular cancer", "Direct hernia", "Varicocele"], "Fluid pocket on the cord."),
    Q("Perianal findings to look for?", "Hemorrhoids, abscess, fistula, tags, condylomas, fissure", ["Hydrocele, varicocele and spermatocele", "Hypospadias and epispadias", "Peyronie plaques and priapism"], "Inspect before DRE."),
    Q("Correct DRE technique?", "Wait for the sphincter to relax, then aim toward the umbilicus", ["Push in quickly before tensing", "Aim toward the sacrum", "Insert two fingers"], "Gentle and patient."),
    Q("If tenderness prevents the DRE?", "Do not force it; document", ["Force it gently", "Use more lubricant and push", "Sedate the patient"], "Never force."),
    Q("Lax sphincter tone suggests?", "S2-S4 nerve lesion, possibly affecting the bladder", ["Anxiety tightening the sphincter muscle", "An anal fissure causing protective spasm", "Normal aging with nothing else to worry about"], "A neurologic warning."),
    Q("Tight sphincter tone suggests?", "Anxiety, inflammation or scarring", ["Spinal cord lesion", "Cauda equina syndrome", "Normal finding always"], "Lax is the neurologic one."),
    Q("An irregular mass on the rectal wall?", "Suspicious for cancer", ["Normal stool", "Normal prostate", "Hemorrhoid only"], "Ask the patient to bear down to bring it lower."),
    Q("Normal prostate on DRE?", "Rubbery, nontender, mobile, palpable median sulcus", ["Hard, nodular, fixed", "Boggy and very tender", "Absent sulcus and enlarged"], "Two lateral lobes with a sulcus."),
    Q("In a woman, what can mimic a mass on rectal exam?", "Cervix, retroverted uterus or tampon", ["The prostate", "The epididymis", "The femoral canal"], "Felt through the anterior wall.")
  ]);

  Review.lo(H, 5, [
    Q("What glows red on scrotal transillumination?", "Hydrocele", ["Testicular tumor", "Varicocele", "Hematocele"], "Clear fluid transmits light."),
    Q("What does NOT transilluminate?", "Testicular tumor and varicocele", ["Hydrocele and simple cyst", "Spermatocele and hydrocele", "Simple cyst and spermatocele"], "Solid or blood-filled masses block light."),
    Q("How do you elicit the cremasteric reflex?", "Stroke the inner thigh; the testis rises", ["Tap the scrotum; the testis drops", "Press the glans; the meatus opens", "Have the patient cough"], "L1-L2 reflex."),
    Q("An absent cremasteric reflex suggests?", "Testicular torsion", ["Epididymitis", "Hydrocele", "Varicocele"], "Usually preserved in epididymitis."),
    Q("Best setup to detect hernias?", "Patient standing, examiner seated, patient coughs or bears down", ["Patient supine, examiner standing", "Patient prone", "Patient sitting with legs crossed"], "Raises abdominal pressure."),
    Q("Guaiac card turns blue. Meaning?", "Occult blood in the stool", ["Normal stool", "Infection", "Urine contamination"], "Stool from the DRE.")
  ]);

  Review.lo(H, 6, [
    Q("Where does a femoral hernia appear?", "Below the inguinal ligament, medial to the femoral artery", ["Above the inguinal ligament at the external ring", "In the scrotum", "At the umbilicus"], "Femoral = below the ligament."),
    Q("Which groin hernia often has no visible bulge in women?", "Inguinal hernias in women", ["Femoral hernias in men", "Umbilical hernias", "Incisional hernias"], "Palpation matters."),
    Q("How do you palpate for inguinal hernias?", "Invaginate the scrotal skin with the index finger to the external ring", ["Press firmly over the femoral artery below the ligament", "Palpate around the umbilicus while the patient coughs", "Do a DRE and feel through the anterior rectal wall"], "Follow the cord up."),
    Q("Direct hernia on cough?", "Bulge near the external ring pushing against the side of the finger", ["Bulge sliding down the canal tapping the fingertip", "Bulge below the inguinal ligament", "Bulge only in the scrotum when supine"], "Comes straight through the wall."),
    Q("Indirect hernia on cough?", "Bulge sliding down the canal tapping the fingertip", ["Bulge pushing against the side of the finger", "Bulge below the inguinal ligament", "No bulge ever"], "Through the internal ring along the canal."),
    Q("How do you check for a femoral hernia?", "Find the femoral pulse, move medially, have the patient cough", ["Invaginate the scrotal skin up to the external ring", "Stroke the inner thigh and watch the testis rise", "Transilluminate the groin with a penlight"], "The femoral canal is medial to the artery."),
    Q("A scrotal mass that reduces when supine?", "Indirect inguinal hernia", ["Hydrocele", "Testicular tumor", "Varicocele only"], "Hernias reduce."),
    Q("You can get your fingers above a scrotal mass. What does it mean?", "It is not a hernia", ["It is an indirect hernia", "It is a direct hernia", "It is a femoral hernia"], "Hernias come from above.")
  ]);

  Review.lo(H, 7, [
    Q("Which belongs in a normal male genital write-up?", "Circumcision status, no lesions or discharge, testes descended without masses, no hernias", ["'Genitals normal' with no further detail, since normal needs no description", "Testes not examined, prostate enlarged, scrotum normal, penis normal", "Prostate size and urine color only, since those matter most in men"], "Be specific."),
    Q("How should a testicular nodule be documented?", "Size, location, consistency, fixation, tenderness", ["Just 'lump present, refer to urology'", "Color of the overlying scrotal skin only", "The patient's opinion of how big it feels"], "Full description."),
    Q("Normal anorectal/prostate write-up includes?", "Sphincter tone, vault, prostate smooth with median sulcus, stool guaiac", ["Testes descended bilaterally, no hernias, circumcised", "Bladder volume by percussion and suprapubic tenderness", "Hernia status, cremasteric reflex and transillumination"], "DRE findings."),
    Q("How to document a DRE that couldn't be done?", "Exam not possible due to sphincter spasm or tenderness", ["Write 'normal'", "Leave it blank", "Write 'refused' without reason"], "Record why."),
    Q("Abnormal prostate write-up example?", "Firm nodule in a lobe with obscured median sulcus", ["Rubbery, mobile and nontender throughout", "Smooth with a clearly palpable median sulcus", "Soft and boggy with no discrete nodules"], "Suspicious finding.")
  ]);

  Review.add(H, "wu", [
    Q("Scrotal swelling glows red with a penlight. Diagnosis?", "Hydrocele", ["Testicular tumor", "Varicocele", "Hematocele"], "Fluid transilluminates.", 5),
    Q("Painful swollen testis, absent cremasteric reflex. What to suspect?", "Testicular torsion", ["Epididymitis", "Hydrocele", "Varicocele"], "Absent reflex is a torsion clue.", 5),
    Q("Scrotal mass you can't get above, reduces lying down?", "Indirect inguinal hernia", ["Hydrocele", "Spermatocele", "Testicular tumor"], "Hernias come from above and reduce.", 6),
    Q("Prostate on DRE: hard nodule, sulcus obscured. Concern?", "Prostate cancer", ["BPH", "Normal gland", "Acute cystitis"], "Normal is rubbery with a sulcus.", 4),
    Q("Lax anal sphincter with urinary retention. Concern?", "S2-S4 neurologic lesion", ["Anxiety", "Hemorrhoids", "Fissure"], "Neurogenic bladder risk.", 4),
    Q("Copious yellow-green urethral discharge. Likely organism?", "Gonorrhea", ["Chlamydia", "HSV", "Trichomonas"], "Chlamydia is scant.", 2),
    Q("Painless firm testicular nodule. Next test?", "Scrotal ultrasound", ["Transillumination only", "Urinalysis only", "Observation"], "Suspected cancer.", 4),
    Q("Femoral hernia exam?", "Find the femoral pulse, move medially, cough", ["Invaginate the scrotum", "DRE", "Cremasteric reflex"], "Below the ligament.", 6)
  ]);

  Review.add(H, "lhf", [
    Q("Kidneys are?", "Retroperitoneal", ["Intraperitoneal", "Pelvic", "Thoracic"], "Flank pain.", 1),
    Q("Urethra runs through?", "Corpus spongiosum", ["Corpora cavernosa", "Tunica albuginea", "Dartos"], "One spongiosum.", 1),
    Q("Epididymis location?", "Posterolateral testis", ["Anterior testis", "Inferior pole only", "Inside the testis"], "Cord-like.", 1),
    Q("Hydrocele fluid sits in?", "Tunica vaginalis", ["Epididymis", "Vas", "Prostate"], "Transilluminates.", 1),
    Q("Ventral meatus?", "Hypospadias", ["Epispadias", "Phimosis", "Peyronie"], "Dorsal is epispadias.", 4),
    Q("Can't return retracted foreskin?", "Paraphimosis", ["Phimosis", "Balanitis", "Hypospadias"], "Emergency.", 4),
    Q("Dorsal shaft plaques?", "Peyronie disease", ["Priapism", "Stricture", "Cancer"], "Curvature.", 4),
    Q("Normal prostate feel?", "Rubbery with a median sulcus", ["Hard and nodular", "Boggy and tender", "Fixed"], "Mobile, nontender.", 4),
    Q("Absent cremasteric reflex?", "Torsion", ["Epididymitis", "Hydrocele", "Varicocele"], "Stroke inner thigh.", 5),
    Q("Transilluminates?", "Hydrocele", ["Tumor", "Varicocele", "Hernia with bowel"], "Fluid.", 5),
    Q("Blue guaiac?", "Occult blood", ["Normal", "Infection", "Urine"], "From DRE stool.", 5),
    Q("Male rectal exam position?", "Left lateral, knees flexed", ["Prone", "Supine", "Right lateral only"], "Females lithotomy with pelvic.", 3),
    Q("Hernia exam position?", "Patient standing, examiner seated", ["Patient supine", "Patient prone", "Patient lithotomy"], "Cough or bear down.", 3),
    Q("Painless ulcer?", "Syphilis chancre", ["HSV", "Chancroid", "Scabies"], "HSV hurts.", 2),
    Q("Intense groin itch?", "Scabies or lice", ["Gonorrhea", "Torsion", "Hydrocele"], "Excoriations.", 2),
    Q("PSA screening per USPSTF?", "Individualized at 50-69", ["Yearly from 40", "Never", "Everyone over 70"], "Shared decision.", 2),
    Q("Femoral hernia lies?", "Below inguinal ligament, medial to the artery", ["Above inguinal ligament", "In the scrotum", "Lateral to the artery"], "Femoral canal.", 6),
    Q("Direct hernia feels like?", "Pushes against the side of the finger", ["Taps the fingertip", "Below the ligament", "Transilluminates"], "Indirect taps the tip.", 6)
  ]);

  Review.add(H, "tx", [
    Q("Patient is anxious about a GU exam. Best approach?", "Explain each step, offer a chaperone, expose only what's needed", ["Do it quickly without explanation", "Skip the exam entirely", "Fully undress the patient"], "Reduces anxiety and respects dignity.", 3),
    Q("After examining an uncircumcised patient, what prevents paraphimosis?", "Return the foreskin over the glans", ["Leave it retracted", "Apply ice", "Massage the shaft"], "Always reduce it.", 4),
    Q("DRE is too painful to perform. What do you do?", "Stop, don't force it, and document why", ["Force it gently", "Sedate and continue", "Skip documentation"], "Record that it wasn't possible.", 7),
    Q("A patient declines the genital exam. What do you do?", "Respect it and document the refusal", ["Examine anyway", "Discharge without notes", "Ask a family member to consent"], "Autonomy.", 3),
    Q("Safe sex counseling should include?", "Condoms, partner testing, HPV and hepatitis B vaccines, consent", ["Abstinence only, since other advice encourages sex", "Antibiotics before sex to prevent all STIs", "Douching after sex and avoiding new partners"], "The lecture's counseling list.", 2)
  ]);

  Review.patient(H, P("Scrotal lump", "A 24-year-old man noticed a painless lump in his right scrotum.", [
    S("History", "", "What should you ask first about the swelling?", "One or both sides, tender or not, soft or firm", ["Family income", "Diet history", "Only how long he's had it"], "Sorts out the cause."),
    S("Exam", "", "Exam position to look for a hernia too?", "Standing, with you seated", ["Supine, with you standing", "Prone on the exam table", "Lithotomy with stirrups"], "Hernias and varicoceles show standing."),
    S("Exam", "The mass is in the testis itself, firm and painless; you can get above it.", "Does it transilluminate if it's a tumor?", "No", ["Yes, it glows red", "Only partly", "Only when supine"], "Solid masses block light."),
    S("Work-up", "", "Next test?", "Scrotal ultrasound", ["Urinalysis only", "Observation for 6 months", "DRE"], "Painless testicular nodule = rule out cancer."),
    S("Documentation", "", "How should you document the nodule?", "Size, location, consistency, fixation, tenderness", ["Just 'lump present, refer to urology'", "Color of the overlying scrotal skin only", "The patient's opinion of how big it feels"], "Full description.")
  ], 4));

  Review.patient(H, P("Discharge and joint pain", "A 22-year-old man has urethral discharge and a painful swollen wrist.", [
    S("Exam", "Copious yellow-green discharge after compressing the glans.", "Likely organism?", "Gonorrhea", ["Chlamydia", "HSV", "Syphilis"], "Copious purulent discharge."),
    S("Diagnosis", "", "What explains the wrist?", "Disseminated gonococcal infection", ["Gout", "Reactive arthritis only", "Wrist sprain"], "Rash, tenosynovitis, arthritis."),
    S("History", "", "Why ask which kinds of sex he has?", "To test the right sites (throat, rectum, urethra)", ["To judge his choices before treating him", "It doesn't matter; urine testing covers all", "Only for billing and insurance documentation"], "Site-specific testing."),
    S("Prevention", "", "Which one-time screens apply to all adults?", "HIV, hepatitis B, hepatitis C", ["Syphilis and HSV", "HPV and chlamydia", "Gonorrhea only"], "Plus yearly for high-risk."),
    S("Counseling", "", "Safe-sex counseling?", "Condoms, partner testing, HPV/hep B vaccines, consent", ["Abstinence only; no other advice is given", "Antibiotics before sex to prevent infection", "Nothing needed after this treatment course"], "Lecture list.")
  ], 2));
})();
