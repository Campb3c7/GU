/* GU History & Physical (Marriott, Mon 11/30). Learn/Test/Apply by objective, from the deck
   (source-material/text/gu-history-physical.md). Anything not on the slides is marked "(standard teaching)".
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
  window.GU_OBJECTIVES["gu-history-physical"] = [
    /* ------------------------------------------------------------ 1 */
    {
      id: "01-gu-anatomy-for-the-exam",
      title: "1. GU anatomy for the exam",
      description: "Recognize genitourinary anatomy, particularly focusing on the kidneys, bladder, male genitalia, and groin.",
      cards: [
        { title: "Kidneys, CVA, bladder and pelvic cavity", highYield: true, html:
          "<table><tr><th>Kidneys</th><td><b>Retroperitoneal</b> (posterior abdomen, behind the peritoneum); <b>upper poles protected by the ribs</b></td></tr>" +
          "<tr><th>CVA</th><td>Angle between the <b>lower border of the 12th rib</b> and the <b>transverse processes of the upper lumbar vertebrae</b>; percuss/palpate here for <b>kidney tenderness</b></td></tr>" +
          "<tr><th>Pelvic cavity</th><td>Angles posteriorly from the abdomen; holds the <b>terminal ureters, bladder, pelvic genital organs, loops of intestine</b></td></tr>" +
          "<tr><th>Bladder</th><td>Hollow reservoir with <b>strong smooth muscle walls</b> (detrusor)</td></tr></table>" +
          "<div class=\"callout\">Female order front to back: bladder/urethra → uterus/vagina → rectum. Female genitalia are covered in Women's Health.</div>" },
        { title: "Penis, scrotum and testis", highYield: true, html:
          "<table><tr><th>Penile shaft</th><td>3 erectile columns: <b>2 corpora cavernosa</b> + <b>1 corpus spongiosum</b> (contains the urethra; its tip is the <b>meatus</b>). Spongiosum runs from the bulb to the glans/corona.</td></tr>" +
          "<tr><th>Prepuce</th><td>Hood of skin over the glans if uncircumcised; <b>smegma</b> collects normally</td></tr>" +
          "<tr><th>Scrotum</th><td>Skin + <b>tunica dartos</b> muscle, 2 compartments, one testis each</td></tr>" +
          "<tr><th>Testis</th><td>Ovoid gland; capsule = <b>tunica albuginea</b>; covered by the <b>tunica vaginalis</b> (parietal + visceral layers)</td></tr>" +
          "<tr><th>Epididymis</th><td>Coiled tubules on the <b>posterolateral</b> testis, becoming the vas deferens</td></tr>" +
          "<tr><th>Vas deferens</th><td>Firm muscular cord carrying sperm from the epididymal tail to the urethra</td></tr></table>" +
          "<p>Mnemonic for the layers outside in: <b>\"Some Dads Value Accuracy\"</b> = Skin, Dartos, Vaginalis, Albuginea (standard teaching).</p>" },
        { title: "Prostate and rectum", html:
          "<ul><li>Prostate <b>surrounds the urethra</b> at the bladder outlet</li><li><b>Base</b> = broad top, up against the bladder; <b>apex</b> = pointed bottom on the urogenital diaphragm</li><li>On DRE you feel its posterior surface: <b>two lateral lobes</b> with the <b>median sulcus</b> between</li><li>Sigmoid colon → <b>rectum</b> → short <b>anal canal</b>; internal and external anal sphincters, levator ani, valves of Houston</li></ul>" },
        { title: "Groin landmarks", highYield: true, html:
          "<table><tr><th>Inguinal ligament</th><td>ASIS → pubic tubercle</td></tr>" +
          "<tr><th>Inguinal canal</th><td>Medial to and parallel to (above) the ligament; tunnel for the <b>vas deferens</b> through the abdominal muscles. Internal ring lateral, external ring just above and lateral to the pubic tubercle.</td></tr>" +
          "<tr><th>Femoral canal</th><td><b>Below</b> the inguinal ligament, medial to the femoral vein</td></tr></table>" +
          "<div class=\"callout\"><b>NAVEL</b> lateral → medial: Nerve, Artery, Vein, Empty space (femoral canal), Lymphatics (standard teaching). Above the ligament = inguinal hernia; below = femoral hernia.</div>" }
      ],
      test: [
        q("Where do the kidneys lie?", "Retroperitoneal, in the posterior abdomen", ["Intraperitoneal, in front of the bowel", "In the true pelvis", "Under the diaphragm in front of the liver"], "The kidneys are behind the peritoneum in the posterior abdomen.", 0),
        q("The costovertebral angle is bounded by:", "The 12th rib and the transverse processes of the upper lumbar vertebrae", ["The iliac crest and sacrum", "The 10th rib and xiphoid", "The ASIS and pubic tubercle"], "The CVA is where the 12th rib meets the upper lumbar spine.", 0),
        q("Which erectile body carries the urethra?", "Corpus spongiosum", ["Corpus cavernosum", "Tunica albuginea", "Bulbospongiosus"], "The single corpus spongiosum contains the urethra.", 1),
        q("Which layer is the muscle of the scrotal wall?", "Tunica dartos", ["Tunica vaginalis", "Tunica albuginea", "Cremaster fascia"], "The scrotum is skin plus the tunica dartos muscle.", 1),
        q("Where is the epididymis on the testis?", "Posterolateral surface", ["Anterior surface", "Superior pole only", "Medial surface"], "The epididymis lies on the posterolateral testis.", 1),
        q("Which part of the prostate is up against the bladder?", "The base", ["The apex", "The median sulcus", "The urogenital diaphragm"], "The broad base faces up toward the bladder.", 2),
        q("Between which two landmarks does the inguinal ligament run?", "ASIS and pubic tubercle", ["Iliac crest and ischial tuberosity", "Pubic symphysis and coccyx", "12th rib and iliac crest"], "The inguinal ligament spans the ASIS to the pubic tubercle.", 3),
        q("The femoral canal lies where relative to the inguinal ligament?", "Below it", ["Above and parallel to it", "Lateral to the ASIS", "Within the inguinal canal"], "The femoral canal lies below the inguinal ligament.", 3),
        q("What passes through the male inguinal canal?", "The vas deferens", ["The femoral vein", "The ureter", "The urethra"], "The canal is the tunnel for the vas deferens.", 3)
      ],
      apply: [
        q("A patient with fever has pain when you tap just under the 12th rib beside the spine. Which organ do you suspect?", "Kidney", ["Spleen", "Bladder", "Liver"], "CVA tenderness points to the kidney, such as pyelonephritis.", 0),
        q("You palpate a groin bulge below the inguinal ligament just medial to the femoral pulse. Which space is it coming through?", "Femoral canal", ["Internal inguinal ring", "External inguinal ring", "Obturator canal"], "The femoral canal lies below the ligament, medial to the femoral vessels.", 3),
        q("On DRE you feel two lobes with a groove between them through the front wall of the rectum. What is the groove?", "Median sulcus of the prostate", ["Valve of Houston", "Anorectal junction", "Seminal vesicle"], "The median sulcus lies between the prostate's lateral lobes.", 2),
        q("A patient has a fluid collection around the testis. In which layer does it collect?", "Tunica vaginalis", ["Tunica dartos", "Tunica albuginea", "Corpus spongiosum"], "The two-layer tunica vaginalis is where a hydrocele collects (standard teaching).", 1)
      ]
    },
    /* ------------------------------------------------------------ 2 */
    {
      id: "02-gu-history",
      title: "2. The GU history",
      description: "Describe appropriate historical details to elicit from a patient based on GU signs and symptoms.",
      cards: [
        { title: "Approach: Know, Avoid, Remember, Be", html:
          "<table><tr><th>Know</th><td>the language: you and the patient must understand each other; common language may be fine; stay composed and undemeaning</td></tr>" +
          "<tr><th>Avoid</th><td>jokes about genitalia or sexual function, which are <b>always inappropriate</b>; feelings about sexuality are often well masked</td></tr>" +
          "<tr><th>Remember</th><td>your face is easily seen: a sudden change in expression can cause anxiety</td></tr>" +
          "<tr><th>Be</th><td>professional: respectful, direct, nonjudgmental, sensitive</td></tr></table>" +
          "<p>Common GU symptoms to ask about: urinary symptoms, flank pain, penile discharge or lesions, groin pruritus, scrotal/testicular pain, swelling or lesions, STIs.</p>" },
        { title: "Urinary symptoms: definitions and meaning", highYield: true, html:
          "<table><tr><th>Symptom</th><th>Means</th><th>May indicate</th></tr>" +
          "<tr><td>Suprapubic pain</td><td>Lower abdomen or low back</td><td>Bladder infection, retention</td></tr>" +
          "<tr><td>Prostatic pain</td><td>Felt in <b>perineum and rectum</b></td><td>Prostatitis</td></tr>" +
          "<tr><td>Dysuria, urgency, frequency, hematuria</td><td>Painful/burning; intense immediate need; too often; blood (gross or micro)</td><td>Cystitis, urethritis, bladder/urethral stones, tumors, prostatitis, vulvovaginitis</td></tr>" +
          "<tr><td>Nocturia, polyuria</td><td>Night voiding that <b>wakes</b>; ↑ 24-h volume</td><td>Uncontrolled <b>diabetes</b>, ↓ <b>ADH</b></td></tr>" +
          "<tr><td>Oliguria</td><td>↓ urine volume</td><td><b>Dehydration, kidney failure</b></td></tr>" +
          "<tr><td>Incontinence</td><td>Involuntary loss</td><td>Stress, urge, overflow, functional, mixed</td></tr>" +
          "<tr><td>Hesitancy, straining, weak stream</td><td>Outflow trouble</td><td><b>BPH, urethral stricture</b></td></tr></table>" },
        { title: "Flank pain: kidney versus ureter", highYield: true, html:
          "<p>Flank pain = at or below the posterior costal margin near the CVA.</p>" +
          "<table><tr><th></th><th>Kidney pain</th><th>Ureteral colic</th></tr>" +
          "<tr><th>Cause</th><td>Distention of the <b>renal capsule</b></td><td><b>Sudden</b> distention of the ureter and renal pelvis</td></tr>" +
          "<tr><th>Feel</th><td>Dull, aching, steady</td><td>Severe, colicky</td></tr>" +
          "<tr><th>Radiates</th><td>Stays in the flank</td><td>Around the trunk to the <b>lower abdomen/groin</b></td></tr></table>" +
          "<p>May indicate <b>pyelonephritis</b>, stones or clots (the slide says \"urethral\"; in the flank these are ureteral, standard teaching).</p>" },
        { title: "Penile discharge, lesions, pruritus and scrotal complaints", highYield: true, html:
          "<ul><li>Discharge: ask amount and color. <b>Copious thick purulent yellow-green = gonorrhea</b>; <b>scant mucopurulent = chlamydia</b>. Rash + tenosynovitis + monoarticular arthritis = <b>disseminated gonorrhea</b>.</li>" +
          "<li>Lesions: chancre = <b>syphilis</b>, grouped vesicles = <b>HSV</b>, warts (condylomata acuminata) = <b>HPV</b>, <b>nonhealing = penile carcinoma</b></li>" +
          "<li>Groin itch (ask about sores): intense = <b>scabies or pediculosis pubis</b></li>" +
          "<li>Scrotal: ask <b>unilateral/bilateral, tender/nontender, soft/firm</b>. Swelling = orchitis (mumps), hydrocele, varicocele, scrotal edema, testicular cancer. Testicular pain = epididymitis, orchitis.</li></ul>" },
        { title: "STIs, sexual history, PMH and associated symptoms", html:
          "<ul><li>Past STIs (herpes, gonorrhea, chlamydia, trich, syphilis). Risk: <b>multiple partners, condomless sex, illicit drugs, prior STI</b></li>" +
          "<li>STIs can involve <b>any body opening used for sex</b>: ask about anal, vaginal, oral sex</li>" +
          "<li>Associated: fever/chills, rash, joint pain, sore throat, conjunctivitis, dysuria, anal itch/pain, constipation, diarrhea, rectal bleeding</li>" +
          "<li>PMH/SurgH/SocH/FH: sexual orientation, preference, practices, satisfaction; hysterectomy, oophorectomy/salpingectomy, TURP/prostatectomy, vasectomy; kidney/bladder surgery; prostate cancer history</li></ul>" },
        { title: "Screening and safe sex", highYield: true, html:
          "<table><tr><th>GU cancers</th><td><b>No routine screening</b> for renal, bladder, penile, testicular cancer. Prostate: USPSTF = <b>individualized PSA, men 50-69</b> (varies with risk). Red flags (gross hematuria, testicular mass, penile lesion, worrying urinary symptoms) → workup.</td></tr>" +
          "<tr><th>STIs</th><td>No routine screening for chlamydia, gonorrhea, trich, HSV, syphilis (per slide). <b>Everyone without risk factors: one-time HIV, hep B, hep C.</b> <b>MSM / high-risk: STI testing at least yearly.</b> Symptoms or exposure → test.</td></tr>" +
          "<tr><th>Safe sex</th><td>Condoms; STI testing with new or multiple partners; <b>HPV and hepatitis B vaccines</b>; consent, boundaries, safety</td></tr></table>" }
      ],
      test: [
        q("Which word means an unusually intense and immediate desire to void?", "Urgency", ["Frequency", "Dysuria", "Nocturia"], "Urgency is the sudden intense need to void.", 1),
        q("Where is prostatic pain usually felt?", "Perineum and rectum", ["Flank", "Suprapubic area only", "Inner thigh"], "The deck says prostatic pain is felt in the perineum and rectum.", 1),
        q("Nocturia and polyuria may indicate:", "Uncontrolled diabetes or decreased ADH", ["Dehydration or kidney failure", "BPH or stricture", "Cystitis or urethritis"], "Both make large urine volumes.", 1),
        q("Oliguria may indicate:", "Dehydration or kidney failure", ["Uncontrolled diabetes", "Low ADH", "Prostatitis"], "Less urine comes from low volume or failing kidneys.", 1),
        q("Hesitancy, straining and a weak stream suggest:", "BPH or urethral stricture", ["Pyelonephritis", "Diabetes insipidus", "Urge incontinence"], "These are outflow obstruction symptoms.", 1),
        q("Kidney pain from capsular distention is:", "Dull, aching and steady", ["Severe and colicky", "Burning with urination", "Felt only in the rectum"], "Capsular stretch gives dull steady visceral pain.", 2),
        q("Ureteral colic typically radiates to:", "The lower abdomen and groin", ["The left shoulder", "The jaw", "The upper back between the scapulae"], "Ureteral colic radiates around the trunk into the groin.", 2),
        q("Copious thick purulent yellow-green penile discharge suggests:", "Gonorrhea", ["Chlamydia", "HSV", "Syphilis"], "Gonorrhea classically causes copious purulent discharge.", 3),
        q("Rash, tenosynovitis and monoarticular arthritis suggest:", "Disseminated gonorrhea", ["Secondary syphilis", "Chlamydia", "Scabies"], "That triad is disseminated gonococcal infection.", 3),
        q("Intense groin pruritus suggests:", "Scabies or pediculosis pubis", ["Hydrocele", "Gonorrhea", "Penile carcinoma"], "Intense groin itch is scabies or pubic lice.", 3),
        q("Which three features do you clarify for a scrotal complaint?", "Unilateral or bilateral, tender or nontender, soft or firm", ["Color, smell, temperature", "Onset, urine volume, PSA", "Size in cm, weight, pulse"], "The deck asks side, tenderness and consistency.", 3),
        q("What does USPSTF recommend for prostate cancer screening?", "Individualized PSA screening for men 50-69", ["Yearly PSA from age 40", "No screening at any age", "DRE every year from 30"], "The deck gives individualized PSA for men 50-69.", 5),
        q("Which one-time screening tests are recommended for everyone without risk factors?", "HIV, hepatitis B and hepatitis C", ["Chlamydia and gonorrhea", "Syphilis and HSV", "Trichomoniasis and HPV"], "The deck recommends one-time HIV, hep B and hep C screening.", 5),
        q("How often should MSM or high-risk patients get STI testing?", "At least annually", ["Every 5 years", "Once", "Never unless symptomatic"], "MSM and high-risk patients should test at least yearly.", 5),
        q("Which vaccines are part of safe sex counseling?", "HPV and hepatitis B", ["MMR and varicella", "Influenza and pneumococcal", "Hepatitis A and typhoid"], "The deck names HPV and hepatitis B vaccines.", 5),
        q("Which approach to the GU history is always inappropriate?", "Light casual jokes about genitalia or sexual function", ["Using common language the patient understands", "Asking direct questions", "Asking about sexual practices"], "Jokes about genitalia or sexual function are always inappropriate.", 0)
      ],
      apply: [
        q("A 24-year-old man has scant whitish urethral discharge and mild dysuria. Which organism fits best?", "Chlamydia", ["Gonorrhea", "Treponema pallidum", "HSV"], "Scant mucopurulent discharge fits chlamydia.", 3),
        q("A 45-year-old has sudden severe right flank pain coming in waves and radiating to the groin. What kind of pain is this?", "Ureteral colic", ["Renal capsule pain", "Prostatic pain", "Suprapubic bladder pain"], "Severe colicky pain radiating to the groin is ureteral colic.", 2),
        q("A 60-year-old with poorly controlled diabetes says he gets up 4 times a night to urinate large amounts. What does the history suggest?", "Nocturia and polyuria from uncontrolled diabetes", ["Oliguria from kidney failure", "Urge incontinence", "Ureteral colic"], "Uncontrolled diabetes causes nocturia and polyuria.", 1),
        q("A man has a painless penile ulcer that has not healed in 3 months despite treatment. What must you consider?", "Penile carcinoma", ["Smegma", "Balanitis", "Phimosis"], "A nonhealing lesion may indicate penile carcinoma.", 3),
        q("A man presents with a hot swollen knee, wrist tenosynovitis, a pustular rash and recent urethral discharge. What is the likely diagnosis?", "Disseminated gonorrhea", ["Septic arthritis from Staphylococcus only", "Gout", "Secondary syphilis"], "Rash, tenosynovitis and monoarticular arthritis suggest disseminated gonorrhea.", 3),
        q("A 35-year-old with no risk factors asks which STI screening he needs. What is right per the deck?", "One-time HIV, hepatitis B and hepatitis C testing", ["Yearly chlamydia and gonorrhea", "Annual syphilis testing", "No testing at all"], "Everyone without risk factors needs one-time HIV, hep B and hep C.", 5),
        q("A man with urethritis says he has also had a sore throat. Why does this matter?", "STIs can involve any body opening used for sex, so the throat may need testing", ["It rules out an STI", "It points to strep throat only", "It means the urethritis is viral"], "STIs can infect any body opening used for sex, including the pharynx.", 4),
        q("A 52-year-old man asks if he should get screened for testicular and bladder cancer. What is the answer?", "No routine screening is recommended for those cancers", ["Yearly testicular ultrasound", "Yearly urine cytology", "CT every 5 years"], "The deck says no routine screening for renal, bladder, penile or testicular cancer.", 5),
        q("A patient with mumps two weeks ago now has a painful swollen testis. What is likely?", "Orchitis", ["Hydrocele", "Varicocele", "Testicular cancer"], "Mumps is the classic cause of orchitis.", 3)
      ]
    },
    /* ------------------------------------------------------------ 3 */
    {
      id: "03-positioning-and-anxiety",
      title: "3. Positioning and easing anxiety",
      description: "Describe appropriate patient positioning for all components of the GU exam and discuss techniques to minimize patient anxiety during a GU exam.",
      cards: [
        { title: "Easing anxiety", highYield: true, html:
          "<ul><li><b>Explain each step</b> so the patient knows what to expect</li><li>Request an <b>assistant/chaperone</b></li><li>If an <b>erection</b> occurs: stay composed and professional, <b>reassure it is a normal response</b>, finish the exam</li><li>If the patient <b>refuses</b>, respect their wishes</li><li>Keep your face neutral; no jokes</li></ul>" },
        { title: "Positioning for each part of the exam", highYield: true, html:
          "<table><tr><th>Part</th><th>Position</th></tr>" +
          "<tr><td>Most of the genital exam</td><td>Standing or lying; expose only the area examined; gloves, gown and sheet drape</td></tr>" +
          "<tr><td><b>Hernias and varicoceles</b></td><td>Patient <b>standing</b>, examiner <b>sitting on a stool</b> (supine also possible, same technique)</td></tr>" +
          "<tr><td>Scrotal mass vs hernia</td><td>Patient <b>lies down</b>: a reducible mass is likely an indirect hernia</td></tr>" +
          "<tr><td>Male anorectal/DRE</td><td><b>Left lateral</b>, hips and knees partly flexed</td></tr>" +
          "<tr><td>Female rectal exam with pelvic exam</td><td><b>Lithotomy</b>, after the genital exam</td></tr>" +
          "<tr><td>Female rectal exam alone</td><td><b>Lateral</b> (better view of perianal and sacrococcygeal areas)</td></tr></table>" +
          "<p>Equipment: <b>penlight</b> and <b>lubricating jelly</b>. Children: review sexual maturity.</p>" },
        { title: "Order of the male genital exam", html:
          "<ol><li>Inspect penis and scrotum</li><li>Palpate penis and scrotum</li><li>Special techniques: transilluminate, cremasteric reflex, hernia exam</li><li>Inspect anorectal region</li><li>DRE (and guaiac)</li></ol>" }
      ],
      test: [
        q("Which position is best to examine for hernias and varicoceles?", "Patient standing, examiner seated on a stool", ["Patient supine, examiner standing", "Left lateral", "Lithotomy"], "Standing makes hernias and varicoceles easier to find.", 1),
        q("In which position is the male DRE done?", "Left lateral with hips and knees partly flexed", ["Prone", "Standing", "Lithotomy"], "The male anorectal exam is done left lateral.", 1),
        q("Which two items are the GU exam equipment?", "Penlight and lubricating jelly", ["Speculum and swabs", "Tuning fork and hammer", "Otoscope and tongue depressor"], "The deck lists a penlight and lubricated jelly.", 1),
        q("What should you do if a patient develops an erection during the exam?", "Stay professional, reassure it is normal, and finish", ["Stop and leave", "Make a joke", "Reschedule the exam"], "The deck says reassure and finish the exam.", 0),
        q("If the patient refuses the genital exam, you should:", "Respect their wishes", ["Proceed anyway", "Require a chaperone to convince them", "Sedate the patient"], "Refusal is respected.", 0),
        q("What should you expose during the exam?", "Only the area you are directly examining", ["The whole lower body", "Nothing; examine through the gown", "Both the chest and abdomen"], "Expose only the area examined and drape the rest.", 1),
        q("For a woman needing both a pelvic and rectal exam, which position is used?", "Lithotomy", ["Left lateral", "Standing", "Prone"], "The rectum is examined after the genitalia in lithotomy.", 1)
      ],
      apply: [
        q("A 19-year-old is visibly nervous before his first genital exam. What is the best first step?", "Explain each step and offer a chaperone", ["Start quickly without talking", "Tell a joke to relax him", "Skip to the DRE"], "Explaining and a chaperone reduce anxiety.", 0),
        q("You suspect a left varicocele in a man lying on the table. What should you do?", "Have him stand while you sit on a stool and re-examine", ["Do a DRE", "Put him in lithotomy", "Transilluminate while he lies flat only"], "Varicoceles are best checked with the patient standing.", 1),
        q("An older woman needs only a rectal exam for bleeding. Which position gives the best perianal view?", "Lateral", ["Lithotomy", "Standing", "Supine"], "Lateral gives a better perianal and sacrococcygeal view.", 1),
        q("During a hernia check, the patient says he does not want to continue. What should you do?", "Stop and respect his decision", ["Finish quickly", "Ask the chaperone to hold him", "Continue but explain more"], "If patients refuse, respect their wishes.", 0)
      ]
    },
    /* ------------------------------------------------------------ 4 */
    {
      id: "04-normal-vs-abnormal-findings",
      title: "4. Normal and abnormal exam findings",
      description: "Compare and contrast normal and abnormal examination findings of the skin/hair, prepuce, glans, urethral meatus, penile shaft, scrotum, inguinal area, testes, epididymis, spermatic cord, vas deferens, perianal areas (including sacrococcygeal, anus, rectum, and sphincters), DRE, and prostate of the GU exam.",
      cards: [
        { title: "Penis: inspection, normal vs abnormal", highYield: true, html:
          "<table><tr><th>Part</th><th>Normal</th><th>Abnormal</th></tr>" +
          "<tr><td>Skin/hair</td><td>No hair on penis, scant on scrotum, full pubic; coarser/darker than scalp</td><td>Excoriations → <b>pediculosis pubis</b> (or scabies)</td></tr>" +
          "<tr><td>Prepuce</td><td>Retracts; <b>smegma</b> normal. Retracting is essential to find chancres and cancers</td><td><b>Phimosis</b>: can't retract. <b>Paraphimosis</b>: retracted, can't reduce, edema</td></tr>" +
          "<tr><td>Glans</td><td>No ulcers, scars, nodules, inflammation</td><td><b>Balanitis</b> (glans); <b>balanoposthitis</b> (glans + prepuce)</td></tr>" +
          "<tr><td>Meatus</td><td>At the tip, <b>no discharge</b>; open by compressing glans (index above, thumb below); milk the shaft if discharge reported</td><td><b>Hypospadias</b> = ventral; <b>epispadias</b> = dorsal. Purulent yellow = gonococcal; scant white/clear = nongonococcal urethritis</td></tr></table>" },
        { title: "Penis: palpation", html:
          "<ul><li>Shaft between thumb and first two fingers; note <b>induration or tenderness</b></li><li>Retract and palpate the foreskin, then <b>always reduce it</b></li></ul>" +
          "<table><tr><th>Finding</th><th>Think</th></tr><tr><td><b>Dorsal</b> plaque in corpora cavernosa</td><td><b>Peyronie disease</b></td></tr><tr><td><b>Ventral</b> induration (along urethra)</td><td><b>Urethral stricture</b> or carcinoma (strictures most often proximal)</td></tr><tr><td>Persistent erection without stimulation</td><td><b>Priapism</b></td></tr></table>" },
        { title: "Scrotum and inguinal area: inspection", html:
          "<ul><li>Lift the scrotum: anterior and posterior surfaces; lesions, scars, hair</li><li>Contours: swelling, lumps, veins, bulges, <b>asymmetry</b></li><li>Inguinal areas: erythema, excoriation, visible adenopathy</li></ul>" +
          "<table><tr><th>Abnormal</th><th>Think</th></tr><tr><td>Poorly developed scrotum</td><td><b>Cryptorchidism</b></td></tr><tr><td>Swelling</td><td>Indirect hernia, hydrocele, varicocele, orchitis, edema, rarely cancer</td></tr><tr><td>Erythema + mild excoriation</td><td><b>Fungal</b> infection</td></tr><tr><td>White/yellow dome papules (keratin)</td><td><b>Epidermoid cysts</b>, benign</td></tr></table>" },
        { title: "Testes, epididymis, cord and vas: palpation", highYield: true, html:
          "<table><tr><th>Structure</th><th>Normal</th></tr>" +
          "<tr><td>Testis</td><td><b>Firm but not hard</b>, descended, symmetric, nontender, no masses. Be gentle: pressure normally causes deep visceral pain.</td></tr>" +
          "<tr><td>Epididymis</td><td>Posterior; <b>nodular and cord-like</b>, nontender</td></tr>" +
          "<tr><td>Vas deferens</td><td><b>Slightly stiff and tubular</b>, distinct from cord vessels; feel from epididymis to external ring</td></tr></table>" +
          "<p>Technique: one hand (thumb + 2 fingers) or two hands cradling both poles and sliding contents between hands.</p>" +
          "<table><tr><th>Abnormal</th><th>Think</th></tr><tr><td><b>Tender</b> swelling</td><td>Epididymitis, orchitis, <b>torsion</b>, strangulated hernia</td></tr><tr><td><b>Painless nodule</b></td><td><b>Testicular cancer</b></td></tr><tr><td>Thick/beaded vas</td><td>Chronic infection</td></tr><tr><td>Cystic cord structure</td><td>Hydrocele of the cord</td></tr></table>" },
        { title: "Perianal, anus, rectum and sphincters", highYield: true, html:
          "<ul><li>Normal perianal skin: <b>more pigmented and coarser</b> than buttock skin</li><li>Inspect sacrococcygeal and perianal areas for lesions, ulcers, inflammation, rash, excoriation</li></ul>" +
          "<table><tr><th>Finding</th><th>Think</th></tr><tr><td>Linear crack/tear (± sentinel tag)</td><td><b>Anal fissure</b> (hard stools, IBD, STIs)</td></tr><tr><td>Tract to skin</td><td><b>Anal fistula</b></td></tr><tr><td>Tender fluctuant red indurated mass</td><td><b>Perirectal/perianal abscess</b></td></tr><tr><td>Swollen, thick, fissured, excoriated skin</td><td><b>Pruritus ani</b></td></tr><tr><td>Other lesions</td><td>Hemorrhoids, skin tags, anal condylomas</td></tr></table>" +
          "<table><tr><th>Sphincter tone</th><th>Meaning</th></tr><tr><td>Snug on squeeze</td><td>Normal; resting tone = <b>internal</b> sphincter</td></tr><tr><td>Tight</td><td>Anxiety, inflammation, scarring</td></tr><tr><td><b>Lax</b></td><td>Neurologic disease, <b>S2-S4</b>; possible urinary sphincter and detrusor changes</td></tr></table>" },
        { title: "DRE and the prostate", highYield: true, html:
          "<ol><li>Explain: <b>pressure, not pain</b>. Lubricate, rest finger on anus, enter as the sphincter relaxes, aim at the <b>umbilicus</b>.</li><li>Severe tenderness: <b>don't force</b>; spread the anus and have the patient bear down.</li><li>Squeeze to test tone.</li><li>Rectal wall: clockwise (right side), counterclockwise (back, left). <b>Irregular-bordered mass = rectal cancer</b>. Bear down to bring a high lesion down.</li><li>Prostate (further counterclockwise; turn your body away): lateral lobes + <b>median sulcus</b>; note size, shape, symmetry, mobility, consistency, nodules, tenderness.</li><li>Withdraw, wipe, note stool on glove → <b>guaiac</b>.</li></ol>" +
          "<table><tr><th>Normal prostate</th><td><b>Rubbery, nontender, mobile</b>, palpable median sulcus</td></tr><tr><th>Concerning</th><td>Firm/hard nodule, obscured sulcus (cancer pattern, standard teaching)</td></tr></table>" +
          "<p>Women: cervix, retroverted uterus or a tampon felt through the anterior rectal wall can mimic a mass.</p>" }
      ],
      test: [
        q("Why is retracting the prepuce essential?", "To detect chancres and carcinomas", ["To test the cremasteric reflex", "To check hernias", "To measure the meatus"], "The deck calls retraction essential for chancres and carcinomas.", 0),
        q("A tight prepuce that cannot be retracted is:", "Phimosis", ["Paraphimosis", "Balanitis", "Epispadias"], "Phimosis means the foreskin cannot be retracted.", 0),
        q("A retracted prepuce that cannot be reduced is:", "Paraphimosis", ["Phimosis", "Balanoposthitis", "Priapism"], "Paraphimosis is a retracted foreskin stuck behind the glans.", 0),
        q("Ventral displacement of the urethral meatus is:", "Hypospadias", ["Epispadias", "Phimosis", "Meatal stenosis"], "Hypospadias is ventral; epispadias is dorsal.", 0),
        q("A dorsal penile plaque in the corpora cavernosa suggests:", "Peyronie disease", ["Urethral stricture", "Priapism", "Balanitis"], "Peyronie plaques are dorsal in the corpora cavernosa.", 1),
        q("Ventral penile induration suggests:", "Urethral stricture or carcinoma", ["Peyronie disease", "Phimosis", "Normal finding"], "The urethra runs ventrally.", 1),
        q("A poorly developed hemiscrotum suggests:", "Cryptorchidism", ["Hydrocele", "Varicocele", "Fungal infection"], "An empty underdeveloped scrotum suggests an undescended testis.", 2),
        q("What is the normal consistency of the testis?", "Firm but not hard", ["Hard", "Soft and boggy", "Cystic"], "Normal testes are firm but not hard.", 3),
        q("What does a normal epididymis feel like?", "Nodular and cord-like", ["Smooth and flat", "Hard and fixed", "Not palpable"], "The epididymis is nodular and cord-like.", 3),
        q("A painless testicular nodule suggests:", "Testicular cancer", ["Epididymitis", "Torsion", "Hydrocele of the cord"], "Painless testicular nodules suggest cancer.", 3),
        q("A thickened or beaded vas deferens suggests:", "Chronic infection", ["Testicular cancer", "Varicocele", "Normal finding"], "A beaded vas means chronic infection.", 3),
        q("Normal perianal skin compared with buttock skin is:", "More pigmented and coarser", ["Paler and smoother", "The same", "Hairless and thin"], "Perianal skin is normally more pigmented and coarser.", 4),
        q("A linear tear at the anus suggests:", "Anal fissure", ["Anal fistula", "Hemorrhoid", "Abscess"], "A linear crack is a fissure.", 4),
        q("Resting anal tone reflects which sphincter?", "Internal anal sphincter", ["External anal sphincter", "Urethral sphincter", "Levator ani"], "Resting tone reflects the internal sphincter.", 4),
        q("Sphincter laxity suggests disease at which cord levels?", "S2-S4", ["T10-T12", "L1-L2", "C5-C7"], "Laxity may occur with S2-S4 lesions.", 4),
        q("How does a normal prostate feel?", "Rubbery, nontender and mobile", ["Hard and nodular", "Boggy and tender", "Fixed"], "Normal prostate is rubbery, nontender, not fixed.", 5),
        q("During DRE, you advance your finger toward the:", "Umbilicus", ["Sacrum", "Left hip", "Coccyx"], "Proceed in the direction of the umbilicus.", 5),
        q("A rectal mass with irregular borders on DRE suggests:", "Rectal cancer", ["Hemorrhoid", "Normal fold", "Fissure"], "Irregular-bordered masses are suspicious for rectal cancer.", 5),
        q("What is normal at the urethral meatus?", "No spontaneous discharge", ["Small yellow drops", "Ventral location", "Crusting"], "There should be no discharge.", 0),
        q("Cheesy white material under the foreskin is:", "Smegma, normal", ["Gonococcal pus", "Carcinoma", "Candida needing treatment"], "Smegma may accumulate normally under the foreskin.", 0)
      ],
      apply: [
        q("A 22-year-old has purulent yellow discharge from the meatus. What does it sometimes signal?", "Gonococcal urethritis", ["Nongonococcal urethritis", "Balanitis", "Hypospadias"], "Purulent yellow discharge sometimes signals gonococcal urethritis.", 0),
        q("After a catheter placement, an uncircumcised man has a swollen painful glans with the foreskin stuck behind it. What is it?", "Paraphimosis", ["Phimosis", "Balanitis", "Priapism"], "A retracted foreskin that can't be reduced and causes edema is paraphimosis.", 0),
        q("A 55-year-old notices his erect penis bends upward and you feel a firm dorsal plaque. What is it?", "Peyronie disease", ["Urethral stricture", "Penile carcinoma", "Priapism"], "A dorsal fibrous plaque fits Peyronie disease.", 1),
        q("A man with sickle cell disease has a painful erection lasting 5 hours without arousal. What is it?", "Priapism", ["Peyronie disease", "Paraphimosis", "Balanitis"], "A persistent erection without stimulation is priapism.", 1),
        q("A 28-year-old has a firm painless nodule on the testis that does not transilluminate. What is the main concern?", "Testicular cancer", ["Epididymitis", "Hydrocele", "Epidermoid cyst"], "A painless solid testicular nodule suggests cancer.", 3),
        q("A man has an acutely tender swollen testis and you think of torsion. Which other diagnoses are on the tender-swelling list?", "Epididymitis, orchitis and strangulated hernia", ["Hydrocele and epidermoid cysts", "Varicocele and phimosis", "Spermatocele and cryptorchidism"], "Tender scrotal swelling suggests epididymitis, orchitis, torsion or strangulated hernia.", 3),
        q("A man has a tender fluctuant red mass beside the anus with fever. What is likely?", "Perianal abscess", ["Anal fissure", "Pruritus ani", "Skin tag"], "Tender fluctuance with redness is an abscess.", 4),
        q("A patient with cauda equina symptoms has a very lax anal sphincter. Which other system may be affected?", "Urinary sphincter and detrusor (bladder)", ["Kidney filtration", "Testicular function", "Liver"], "S2-S4 laxity signals possible urinary sphincter and detrusor changes.", 4),
        q("On DRE of a 68-year-old you feel a hard nodule on the left lobe and cannot feel the median sulcus. What is the concern?", "Prostate cancer", ["Normal prostate", "Acute cystitis", "Hemorrhoids"], "A hard nodule with an obscured sulcus is the cancer pattern (standard teaching).", 5),
        q("On a woman's rectal exam you feel a smooth round mass through the anterior wall; she is wearing a tampon. What should you think?", "It may be the tampon or cervix, not a true mass", ["Rectal cancer", "Prostate", "Femoral hernia"], "The cervix, a retroverted uterus or a tampon can be mistaken for a mass.", 5),
        q("A man has red, mildly excoriated scrotal skin that itches in hot weather. What is likely?", "Fungal infection", ["Testicular cancer", "Hydrocele", "Epidermoid cysts"], "Erythema with mild excoriation suggests fungal infection.", 2)
      ]
    },
    /* ------------------------------------------------------------ 5 */
    {
      id: "05-special-techniques",
      title: "5. Special techniques",
      description: "Discuss transillumination of the scrotum, cremasteric reflex, groin hernia, and guaiac testing special techniques.",
      cards: [
        { title: "Transillumination", highYield: true, html:
          "<p>Darken the room, hold a strong light (<b>capped otoscope</b>) <b>behind</b> the enlarged scrotum.</p>" +
          "<table><tr><th>Result</th><th>Means</th><th>Example</th></tr><tr><td><b>Red glow</b></td><td>Cystic (fluid)</td><td><b>Hydrocele</b></td></tr><tr><td><b>Light blocked</b></td><td>Solid</td><td><b>Testicular tumor</b></td></tr><tr><td>No glow</td><td>Vessels, not clear fluid</td><td><b>Varicocele</b></td></tr></table>" +
          "<div class=\"callout\">Glow = fluid = usually benign. Dark = solid = worry.</div>" },
        { title: "Cremasteric reflex", highYield: true, html:
          "<ul><li>Stroke the <b>medial thigh</b> up or down</li><li>Normal: the testis on the <b>same side rises</b></li><li><b>Absent reflex → testicular torsion</b></li></ul>" },
        { title: "Groin hernia exam and guaiac", html:
          "<ul><li>Hernia exam: patient standing, you seated (or supine); inspect while the patient <b>strains</b>; palpate during a <b>cough</b> (details in section 6)</li>" +
          "<li><b>Guaiac</b>: detects <b>occult fecal blood</b>; smear the stool from the DRE glove on the card; <b>blue = blood</b></li></ul>" }
      ],
      test: [
        q("Which swelling glows red on transillumination?", "Hydrocele", ["Varicocele", "Testicular tumor", "Orchitis"], "Fluid lets light through as a red glow.", 0),
        q("Which do NOT transilluminate?", "Varicocele and testicular tumor", ["Hydrocele and spermatocele", "Hydrocele only", "Normal testis and hydrocele"], "Varicoceles and tumors do not transilluminate.", 0),
        q("What light does the deck suggest for transillumination?", "A capped otoscope", ["A Wood lamp", "Room lights", "A UV lamp"], "A strong light such as a capped otoscope is held behind the scrotum.", 0),
        q("How is the cremasteric reflex elicited?", "Stroking the medial thigh", ["Tapping the patellar tendon", "Squeezing the glans", "Stroking the lateral thigh"], "Stroke along the medial thigh.", 1),
        q("Absence of the cremasteric reflex suggests:", "Testicular torsion", ["Epididymitis", "Hydrocele", "Varicocele"], "A missing reflex suggests torsion.", 1),
        q("What color means blood on a guaiac card?", "Blue", ["Red", "Green", "Black"], "Blue indicates blood.", 2),
        q("Guaiac testing detects:", "Occult fecal blood", ["Fecal fat", "Bacteria", "Parasites"], "Guaiac detects occult blood in stool.", 2)
      ],
      apply: [
        q("A 15-year-old has sudden severe scrotal pain, and stroking his medial thigh does not raise that testis. What is most likely?", "Testicular torsion", ["Epididymitis", "Hydrocele", "Varicocele"], "An absent cremasteric reflex suggests torsion.", 1),
        q("A painless, smooth scrotal swelling lights up red when a penlight is held behind it. What is it?", "Hydrocele", ["Testicular tumor", "Varicocele", "Indirect hernia"], "A red glow means a fluid-filled hydrocele.", 0),
        q("A scrotal mass stays dark when you shine a light behind it. What should you think?", "A solid mass such as a tumor", ["Hydrocele", "Normal finding", "Spermatocele"], "Solid masses block light.", 0),
        q("After a DRE in a 60-year-old with fatigue, the stool on your glove turns the card blue. What does this mean?", "Occult blood in the stool", ["Normal stool", "Fat malabsorption", "Infection"], "Blue on guaiac means fecal blood.", 2)
      ]
    },
    /* ------------------------------------------------------------ 6 */
    {
      id: "06-groin-hernias",
      title: "6. Direct, indirect and femoral hernias",
      description: "Compare and contrast the anatomy, inspection, and palpation of direct inguinal, indirect inguinal, and femoral hernias.",
      cards: [
        { title: "Three groin hernias compared", highYield: true, html:
          "<table><tr><th></th><th>Direct inguinal</th><th>Indirect inguinal</th><th>Femoral</th></tr>" +
          "<tr><th>Course</th><td>Straight out through the floor near the <b>external ring</b> (Hesselbach's triangle, standard teaching)</td><td>In the <b>internal ring</b>, down the canal, out the external ring, can reach the <b>scrotum</b></td><td><b>Below</b> the inguinal ligament through the femoral canal</td></tr>" +
          "<tr><th>Location</th><td>Medial, low, near the pubis</td><td>Higher, lateral, at the internal ring</td><td>Upper thigh, <b>medial to the femoral artery</b></td></tr>" +
          "<tr><th>On cough</th><td>Bulge against the <b>side</b> of your finger</td><td>Bulge slides down and taps the <b>fingertip</b></td><td>Bulge medial to the femoral pulse</td></tr></table>" +
          "<div class=\"callout\">Side = direct, Tip = indirect, Below the ligament = femoral.</div>" },
        { title: "Inspection and palpation technique", html:
          "<ul><li><b>Inspect</b>: inguinal regions and genitalia, have the patient <b>bear down/strain</b>; look for bulges and asymmetry. <b>Women often have no visible bulge.</b></li>" +
          "<li><b>Inguinal</b>: dominant index finger at the anterior inferior scrotum, superficial to the testis, invaginate scrotal skin up to the <b>external ring</b> (just above and lateral to the pubic tubercle). Feel the ring and floor during a cough (direct). If the ring is large, follow the canal obliquely to the <b>internal ring</b> (indirect).</li>" +
          "<li><b>Femoral</b>: find the femoral pulse in the upper thigh, move medially toward the pubic tubercle, cough.</li>" +
          "<li><b>Scrotal mass vs hernia</b>: patient lies down. Goes back by itself = likely <b>indirect hernia</b>. Fingers can get <b>above</b> the mass = probably <b>not a hernia</b>.</li></ul>" }
      ],
      test: [
        q("A bulge near the external ring that pushes on the side of your finger is:", "Direct inguinal hernia", ["Indirect inguinal hernia", "Femoral hernia", "Hydrocele"], "Side-of-finger impulse near the external ring is direct.", 0),
        q("A bulge that slides down the canal and taps the fingertip is:", "Indirect inguinal hernia", ["Direct inguinal hernia", "Femoral hernia", "Varicocele"], "Fingertip impulse down the canal is indirect.", 0),
        q("Which hernia lies below the inguinal ligament?", "Femoral", ["Direct inguinal", "Indirect inguinal", "Umbilical"], "Femoral hernias present below the ligament.", 0),
        q("Which hernia can descend into the scrotum?", "Indirect inguinal", ["Direct inguinal", "Femoral", "Spigelian"], "The indirect hernia follows the canal into the scrotum.", 0),
        q("Femoral hernias present medial to which structure?", "The femoral artery", ["The ASIS", "The spermatic cord", "The internal ring"], "They are inferior to the ligament and medial to the femoral artery.", 0),
        q("Where is the external inguinal ring?", "Just above and lateral to the pubic tubercle", ["Below the ligament", "At the ASIS", "Medial to the femoral vein"], "The slit-like external ring sits just above and lateral to the pubic tubercle.", 1),
        q("What caution applies to groin hernias in women?", "They often have no visible bulge", ["They are always direct", "They cannot be palpated", "They never strangulate"], "Women's groin hernias often have no visible bulge.", 1),
        q("If you can get your fingers above a scrotal mass, it is probably:", "Not a hernia", ["An indirect hernia", "A direct hernia", "A femoral hernia"], "A hernia connects upward, so getting above it argues against one.", 1)
      ],
      apply: [
        q("A 25-year-old man has a scrotal bulge that disappears when he lies down. What is it likely?", "Indirect inguinal hernia", ["Hydrocele", "Testicular tumor", "Femoral hernia"], "A reducible scrotal mass is likely an indirect hernia.", 1),
        q("A 75-year-old man with chronic cough has a bulge medial and low, near the pubic tubercle, felt on the side of your finger. What is it?", "Direct inguinal hernia", ["Indirect inguinal hernia", "Femoral hernia", "Varicocele"], "A medial bulge felt on the side of the finger is direct.", 0),
        q("A 65-year-old woman has a tender groin lump below the inguinal ligament just medial to the femoral pulse. What is it?", "Femoral hernia", ["Direct inguinal hernia", "Indirect inguinal hernia", "Hydrocele"], "That location is the femoral canal.", 0),
        q("A woman has groin pain with straining but no visible bulge. What should you do?", "Still palpate for a hernia because women often have no visible bulge", ["Rule out a hernia", "Transilluminate", "Do a guaiac test"], "Groin hernias in women often lack a visible bulge.", 1),
        q("A scrotal mass does not reduce lying down and you can feel normal cord above it. What is most likely?", "Not a hernia, such as a hydrocele", ["Indirect hernia", "Direct hernia", "Femoral hernia"], "If you can get above the mass it is probably not a hernia.", 1)
      ]
    },
    /* ------------------------------------------------------------ 7 */
    {
      id: "07-documentation",
      title: "7. Documenting the GU exam",
      description: "Demonstrate appropriate recording of the GU exam in medical documentation.",
      cards: [
        { title: "Normal templates", highYield: true, html:
          "<p><b>Male genitalia:</b> Circumcised penis. No penile discharge or lesions. No scrotal swelling or discoloration. Testes descended bilaterally, smooth, without masses. Epididymis is nontender. No inguinal or femoral hernias.</p>" +
          "<p><b>Anus, rectum, prostate:</b> No perirectal lesions or fissures. External sphincter tone intact. Rectal vault without masses. Prostate smooth, symmetric, and nontender with palpable median sulcus. (Or, in a female, uterine cervix nontender.) Stool brown; no fecal blood.</p>" +
          "<div class=\"callout\">Write it in exam order and name each normal finding, so the reader knows you checked it.</div>" },
        { title: "Abnormal examples", html:
          "<ul><li><b>Testis nodule</b>: \"Testes descended bilaterally; right testicle smooth; <b>1 × 1 cm firm nodule on left lateral testicle. It is fixed and nontender.</b> Uncircumcised penis; prepuce easily retractable...\"</li>" +
          "<li><b>Exam not possible</b>: \"Perirectal area inflamed. <b>Unable to examine</b> external sphincter, rectal vault, or prostate <b>because of</b> spasm of external sphincter and marked inflammation and tenderness of anal canal. No ulcerations, warts, or discharge.\"</li>" +
          "<li><b>Prostate nodule</b>: \"Left lateral prostate lobe with <b>1 × 1 cm firm, hard nodule near the apex</b>; right lateral lobe smooth; <b>median sulcus obscured</b>...\"</li></ul>" +
          "<p>For any abnormal finding: <b>side, location, size (cm), consistency, mobility, tenderness</b>. Describe, don't diagnose.</p>" }
      ],
      test: [
        q("Which belongs in the normal male genitalia template?", "Testes descended bilaterally, smooth, without masses", ["Prostate smooth", "Rectal vault without masses", "Stool brown"], "That is the male genitalia line.", 0),
        q("How is a normal prostate documented?", "Smooth, symmetric, nontender with palpable median sulcus", ["Enlarged and boggy", "Median sulcus obscured", "Hard nodule at apex"], "That is the normal prostate line.", 0),
        q("In a female, what replaces the prostate line?", "Uterine cervix nontender", ["Ovaries normal", "Bladder nontender", "Vagina without discharge"], "The template says, in a female, uterine cervix nontender.", 0),
        q("What should an abnormal testicular nodule note include?", "Side, location, size, consistency, mobility and tenderness", ["Only that a lump exists", "The diagnosis of cancer", "Color and smell"], "The sample records each of those features.", 1),
        q("If you could not do the DRE, what should the note say?", "That it could not be done and why", ["Normal DRE", "Nothing", "DRE deferred, no reason"], "The sample gives the reason the exam was not possible.", 1)
      ],
      apply: [
        q("You examine a healthy circumcised man and find nothing abnormal. Which note is best?", "Circumcised penis. No penile discharge or lesions. No scrotal swelling or discoloration. Testes descended bilaterally, smooth, without masses. Epididymis nontender. No inguinal or femoral hernias.", ["GU: WNL.", "Normal male.", "Testes fine, no hernia."], "A good note names each normal finding in exam order.", 0),
        q("You feel a 2 cm hard, fixed, nontender nodule on the right testis. Which documentation is best?", "Right testicle with 2 × 2 cm hard nodule, fixed and nontender", ["Right testicular cancer", "Lump on testicle", "Abnormal right testis, refer"], "Describe side, size, consistency, mobility and tenderness, not a diagnosis.", 1),
        q("A patient's anal canal is so inflamed and tender that you cannot insert your finger. How do you document it?", "Unable to examine sphincter, vault or prostate because of spasm and marked inflammation and tenderness", ["Normal rectal exam", "DRE refused", "Rectal exam not indicated"], "Document that the exam was not possible and why.", 1)
      ]
    }
  ];
})();
