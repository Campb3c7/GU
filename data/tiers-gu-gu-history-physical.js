/* GU Tiers: GU History & Physical (Marriott deck, 100 slides), all three tiers, story format.
   Facts follow source-material/text/gu-history-physical.md; anything not on the slides is marked "(standard teaching)".
   Chunk ids are progress keys and question order is too: never rename a chunk, only append pages and questions. */
(function () {
  "use strict";
  var T = window.GU_TIERS;
  if (!T) return;
  function Q(prompt, answer, wrong, why) { return { prompt: prompt, answer: answer, wrong: wrong, why: why }; }
  function hy(x) { return '<div class="box-hy"><span class="lbl">Key idea</span>' + x + "</div>"; }
  function mn(x) { return '<div class="box-mnemonic"><span class="lbl">Memory hook</span>' + x + "</div>"; }
  function std(x) { return '<div class="box-fix"><span class="lbl">Standard teaching</span>' + x + "</div>"; }
  var D = "hp";

  /* =============================== TIER 1 · FOUNDATIONS =============================== */
  T.units["t1|gu-history-physical"] = { chunks: [
    { id: "landmarks", title: "Where to put your hands", goal: "CVA = 12th rib × upper lumbar transverse processes (kidney); prostate felt through the anterior rectal wall; the inguinal ligament runs ASIS → pubic tubercle with the canal above and the femoral canal below.",
      pages: [
        { title: "The kidney's spot: the CVA", fig: { type: "slide", deck: D, n: 4 },
          html: "<p>The kidneys are <strong>retroperitoneal</strong>, and the ribs protect their upper poles. You reach them at the <strong>costovertebral angle (CVA)</strong>: the corner formed by the <strong>lower border of the 12th rib</strong> and the <strong>transverse processes of the upper lumbar vertebrae</strong>.</p>" + std("CVA tenderness points to pyelonephritis or obstruction.") },
        { title: "The prostate's spot: through the rectum", fig: { type: "slide", deck: D, n: 11 },
          html: "<p>The prostate surrounds the urethra next to the bladder outlet. Its <strong>posterior surface</strong> lies against the <strong>anterior rectal wall</strong>, so that's where your finger finds it: two <strong>lateral lobes</strong> with the <strong>median sulcus</strong> between them.</p>" },
        { title: "The groin's spot: the inguinal ligament", fig: { type: "hernia" },
          html: "<p>The <strong>inguinal ligament</strong> runs from the <strong>ASIS</strong> to the <strong>pubic tubercle</strong>. The <strong>inguinal canal</strong> runs above and parallel to it (a tunnel for the vas deferens). The <strong>femoral canal</strong> lies <strong>below</strong> it.</p>" + hy("Everything in the groin is named relative to the inguinal ligament.") }
      ],
      remember: ["CVA = lower 12th rib × upper lumbar transverse processes.", "Prostate: posterior surface on the anterior rectal wall; two lateral lobes + median sulcus.", "Inguinal ligament: ASIS → pubic tubercle; canal above, femoral canal below."],
      check: [
        Q("Which two landmarks form the costovertebral angle?", "The lower border of the 12th rib and the upper lumbar transverse processes", ["The iliac crest and the sacrum", "The 10th rib and the xiphoid", "The ASIS and the pubic tubercle"], "That corner is where you examine the kidney."),
        Q("Where does the inguinal ligament run?", "From the ASIS to the pubic tubercle", ["From the xiphoid to the umbilicus", "From the pubic symphysis to the coccyx", "From the 12th rib to the iliac crest"], "It anchors every groin landmark."),
        Q("Where is the femoral canal relative to the inguinal ligament?", "Below it", ["Above it", "Inside the inguinal canal", "Behind the kidney"], "The femoral canal sits under the ligament.")
      ],
      bank: [Q("Which part of the prostate can you feel on a rectal exam?", "Its posterior surface with the median sulcus", ["Its anterior muscular surface", "The bladder neck", "The seminal vesicle ducts"], "The posterior surface lies against the anterior rectal wall.")] },

    { id: "urinary-sx", title: "Urinary symptoms and what they point to", goal: "Irritative (dysuria, urgency, frequency, hematuria) → cystitis, urethritis, stones, tumors, prostatitis, vulvovaginitis; nocturia/polyuria → uncontrolled diabetes or low ADH; oliguria → dehydration or kidney failure; hesitancy/straining/weak stream → BPH or stricture.",
      pages: [
        { title: "Meet Mr. Diaz", fig: { type: "patient", icon: "👨‍🦳", name: "Mr. Diaz, 67", line: "Gets up 4 times a night, has to wait for the stream to start, and it's weak.", chips: [["Nocturia", "yes", "ok"], ["Hesitancy", "yes", "bad"], ["Weak stream", "yes", "bad"]] },
          html: "<p>Before you guess, <strong>define the word</strong>. Patients mean different things by \"frequency\" or \"trouble peeing\". Then let the symptom narrow the cause.</p>" },
        { title: "Symptom → suspects", fig: { type: "grid", cols: ["Symptom", "Suggests"], rows: [["Dysuria, urgency, frequency, hematuria", "Cystitis, urethritis, bladder/urethral stones, tumors, prostatitis, vulvovaginitis"], ["Suprapubic pain", "Bladder infection or urinary retention"], ["Nocturia, polyuria", "Uncontrolled diabetes or low ADH"], ["Oliguria", "Dehydration or kidney failure"], ["Hesitancy, straining, weak force", "BPH or urethral stricture"]], hiCol: 1 },
          html: "<p>Mr. Diaz's hesitancy and weak stream point to <strong>BPH</strong> or a <strong>urethral stricture</strong>.</p>" },
        { title: "The words", fig: { type: "tiles", items: [["🔥", "Dysuria", "painful, often burning urination"], ["⏰", "Urgency", "intense, immediate need to void"], ["🔁", "Frequency", "voiding abnormally often"], ["🩸", "Hematuria", "blood in urine, gross or microscopic"], ["🌙", "Nocturia", "waking at night to void"], ["💧", "Polyuria / oliguria", "big rise / drop in 24-h volume"]] },
          html: "<p><strong>Incontinence</strong> is an involuntary loss of urine; the deck lists five types: stress, urge, overflow, functional and mixed.</p>" }
      ],
      remember: ["Irritative symptoms → cystitis, urethritis, stones, tumors, prostatitis, vulvovaginitis.", "Nocturia/polyuria → uncontrolled diabetes or low ADH.", "Oliguria → dehydration or kidney failure.", "Hesitancy, straining, weak stream → BPH or urethral stricture."],
      check: [
        Q("A man has hesitancy and a weak urinary stream. What does it most suggest?", "BPH or urethral stricture", ["Cystitis", "Low ADH", "Kidney failure"], "Obstructive symptoms point to a narrowed outlet."),
        Q("Polyuria and nocturia most suggest which pair?", "Uncontrolled diabetes or low ADH", ["Gonorrhea or chlamydia", "BPH or stricture", "Dehydration or kidney failure"], "Glucose or missing ADH pours water into the urine."),
        Q("Oliguria may indicate what?", "Dehydration or kidney failure", ["Uncontrolled diabetes", "Urethritis", "Low ADH"], "Little urine means little filtrate or no water to spare.")
      ],
      bank: [Q("Suprapubic pain most likely comes from which organ?", "Bladder", ["Kidney", "Prostate", "Testis"], "The deck ties it to bladder infection or retention.")] },

    { id: "flank", title: "Flank pain: kidney or ureter?", goal: "Kidney pain (capsule stretch) is dull, aching, steady; ureteral colic (sudden distention) is severe, colicky and radiates around the trunk to the lower abdomen and groin.",
      pages: [
        { title: "Where flank pain lives", fig: { type: "body", pins: [["flankR", "flank: below the ribs, at the CVA", "bad"]] },
          html: "<p><strong>Flank pain</strong> sits at or below the posterior costal margin near the <strong>CVA</strong>.</p>" },
        { title: "Two kinds of pain", fig: { type: "vs", a: ["Kidney pain", "blue", ["Renal capsule stretched", "Dull, aching, STEADY", "Think pyelonephritis"]], b: ["Ureteral colic", "bad", ["Ureter + pelvis suddenly distended", "Severe, COLICKY waves", "Radiates around the trunk to lower abdomen/groin", "Think stones or clots"]] },
          html: "<p>Meet <strong>Sam, 31</strong>: he can't sit still, writhing with waves of pain from his back to his groin. That's <strong>colic</strong>: a stone in the ureter.</p>" + hy("Steady ache = kidney capsule. Waves to the groin = ureter.") },
        { title: "Follow the stone down", fig: { type: "tract", stone: ["right"], narrow: true, hi: ["ureter"] },
          html: "<p>The slide says \"urethral\" calculi and clots, but in the flank it means the <strong>ureter</strong>.</p>" }
      ],
      remember: ["Flank = at or below the posterior costal margin near the CVA.", "Kidney pain: dull, aching, steady (capsule stretch) → pyelonephritis.", "Ureteral colic: severe waves radiating to the groin → stone or clot."],
      check: [
        Q("Dull, aching, steady flank pain is produced by what?", "Stretch of the renal capsule", ["Sudden distention of the ureter", "Bladder spasm", "Prostatic inflammation"], "Kidney pain is visceral capsule pain."),
        Q("Severe colicky pain radiating from the flank to the groin suggests what?", "A stone or clot in the ureter", ["Pyelonephritis", "Cystitis", "Epididymitis"], "Sudden ureteral distention gives waves of pain."),
        Q("Where is flank pain located?", "At or below the posterior costal margin near the CVA", ["Just above the pubic symphysis", "In the perineum", "Around the umbilicus"], "That is the deck's definition.")
      ],
      bank: [Q("A febrile woman has a steady, dull ache in one flank. Which is most likely?", "Pyelonephritis", ["Ureteral stone", "Urethral stricture", "Testicular torsion"], "Steady capsule pain plus fever fits kidney infection.")] },

    { id: "discharge-lesions", title: "Penile discharge and lesions", goal: "Copious yellow-green discharge = gonorrhea; scant mucopurulent = chlamydia; single clean painless ulcer = syphilis chancre; grouped vesicles = HSV; warty growths = HPV; nonhealing lesion = penile carcinoma.",
      pages: [
        { title: "How much discharge, what color", fig: { type: "vs", a: ["Gonorrhea", "bad", ["COPIOUS", "Thick, purulent", "Yellow-green"]], b: ["Chlamydia", "mid", ["SCANT", "Mucopurulent", "(nongonococcal urethritis)"]] },
          html: "<p>Ask about dripping or staining of underwear, and clarify the amount and color.</p>" + std("Disseminated gonorrhea adds a rash, tenosynovitis and a monoarticular arthritis.") },
        { title: "Warts and blisters", fig: { type: "slide", deck: D, n: 25 },
          html: "<p><strong>HPV</strong>: condylomata acuminata, warty flesh-colored growths. <strong>HSV</strong>: grouped vesicles on a red base.</p>" },
        { title: "Ulcer or cancer", fig: { type: "slide", deck: D, n: 26 },
          html: "<p><strong>Syphilis chancre</strong>: a single, clean, painless ulcer. <strong>Penile carcinoma</strong>: a lesion that <strong>won't heal</strong>.</p>" + mn("Single and painless = syphilis. Grouped and blistering = herpes. Warty = HPV. Won't heal = cancer.") }
      ],
      remember: ["Copious thick yellow-green discharge → gonorrhea; scant mucopurulent → chlamydia.", "Chancre (syphilis) single painless ulcer; HSV grouped vesicles; HPV warts.", "Nonhealing lesion → penile carcinoma."],
      check: [
        Q("Copious, thick, yellow-green penile discharge suggests what?", "Gonorrhea", ["Chlamydia", "Syphilis", "HSV"], "Gonorrhea makes heavy purulent discharge."),
        Q("A single, clean, painless penile ulcer suggests what?", "Syphilis chancre", ["HSV", "Condylomata acuminata", "Balanitis"], "The painless chancre is primary syphilis."),
        Q("A penile lesion that won't heal suggests what?", "Penile carcinoma", ["HSV", "Chlamydia", "Pediculosis pubis"], "Nonhealing lesions are cancer until proven otherwise.")
      ],
      bank: [Q("Scant mucopurulent penile discharge suggests which infection?", "Chlamydia", ["Gonorrhea", "Syphilis", "HPV"], "Chlamydia causes less discharge than gonorrhea.")] },

    { id: "exam-setup", title: "Setting up the exam", goal: "Explain each step, have a chaperone, stay composed if an erection happens, respect a refusal; expose only what you examine; gloves and drape; penlight and lubricant.",
      pages: [
        { title: "Ease the anxiety", fig: { type: "tiles", items: [["🗣️", "Explain each step", "so the patient knows what's next"], ["👥", "Chaperone", "request an assistant"], ["😌", "Stay composed", "if an erection happens: reassure, finish"], ["✋", "Respect a refusal", ""]] },
          html: "<p>Many students feel uneasy examining genitals. Patients often do too. These four habits make it calmer for both.</p>" },
        { title: "Position and privacy", fig: { type: "vs", a: ["Most of the exam", "mid", ["Standing or lying", "Expose only the area you're examining", "Gloves, gown and sheet"]], b: ["Hernias + varicoceles", "blue", ["Patient STANDING", "You sitting on a stool in front"]] },
          html: "<p>For a pediatric patient, also note <strong>sexual maturity</strong>. Equipment: a <strong>penlight</strong> and <strong>lubricant</strong>.</p>" + std("Standing lets gravity and abdominal pressure show a hernia bulge or a varicocele's \"bag of worms\".") },
        { title: "The order", fig: { type: "flow", steps: ["Inspect penis + scrotum", "Palpate penis + scrotum", "Special techniques", "Inspect anorectal region", "Digital rectal exam"] },
          html: "<p>Special techniques: <strong>transillumination</strong>, the <strong>cremasteric reflex</strong>, and the <strong>hernia exam</strong>.</p>" }
      ],
      remember: ["Explain each step, chaperone, stay composed, respect refusal.", "Expose only the area examined; gloves and drape.", "Hernia/varicocele exam: patient standing, examiner seated.", "Order: inspect → palpate → special techniques → anorectal inspection → DRE."],
      check: [
        Q("A patient develops an erection during the genital exam. What should you do?", "Stay composed, reassure him it's normal, and finish", ["Stop and leave the room", "Document it as an abnormal finding", "Ask him to come back another day"], "The deck says to remain composed and professional."),
        Q("What position is best for checking for hernias and varicoceles?", "Patient standing, examiner sitting", ["Patient left lateral", "Patient in lithotomy", "Patient prone"], "Standing brings out the bulge."),
        Q("What comes right after palpating the penis and scrotum?", "Special techniques", ["Digital rectal exam", "Anorectal inspection", "Guaiac testing"], "Transillumination, cremasteric reflex and hernia checks come next.")
      ],
      bank: [Q("A patient declines the genital exam. What should you do?", "Respect the refusal", ["Do it anyway with a chaperone", "Sedate the patient", "Tell them it's required by law"], "Patients may refuse; respect their wishes.")] },

    { id: "scrotal-swelling", title: "Sorting a scrotal swelling", goal: "Tender swelling → epididymitis, orchitis, torsion, strangulated hernia; painless nodule → testicular cancer; transillumination: hydrocele glows, tumor and varicocele don't; absent cremasteric reflex → torsion.",
      pages: [
        { title: "Meet Jake", fig: { type: "patient", icon: "🧑", name: "Jake, 16", line: "Woke up with sudden, severe left testicular pain and a swollen scrotum.", chips: [["Pain", "severe", "bad"], ["Swelling", "left", "bad"], ["Cremasteric reflex", "absent", "bad"]] },
          html: "<p>A painful scrotum is <strong>urgent</strong>. Tender scrotal swelling suggests <strong>acute epididymitis, acute orchitis, testicular torsion</strong> or a <strong>strangulated inguinal hernia</strong>.</p>" },
        { title: "The cremasteric reflex", fig: { type: "flow", steps: ["Stroke the medial thigh", "Testis on that side rises", "No rise = think torsion"], hi: 2 },
          html: "<p>Jake's left testis doesn't rise when you stroke his left inner thigh. The absent reflex points to <strong>testicular torsion</strong>.</p>" },
        { title: "Shine a light", fig: { type: "slide", deck: D, n: 65 },
          html: "<p>Darken the room and hold a strong light (a capped otoscope) behind an <strong>enlarged</strong> scrotum. <strong>Cystic</strong> masses glow red; <strong>solid</strong> ones block the light.</p>" + hy("Hydrocele glows. Varicocele and tumor stay dark.") },
        { title: "The painless lump", fig: { type: "vs", a: ["Tender swelling", "bad", ["Epididymitis", "Orchitis", "Torsion", "Strangulated hernia"]], b: ["Painless nodule", "mid", ["Testicular cancer until proven otherwise"]] },
          html: "<p>Pain doesn't make it safer, and no pain doesn't make it benign: a <strong>painless testicular nodule</strong> suggests <strong>testicular cancer</strong>.</p>" }
      ],
      remember: ["Tender scrotal swelling: epididymitis, orchitis, torsion, strangulated hernia.", "Painless testicular nodule → testicular cancer.", "Transillumination: hydrocele glows red; varicocele and tumor don't.", "Absent cremasteric reflex → testicular torsion."],
      check: [
        Q("An enlarged scrotum glows red when you shine a light behind it. What is it most likely?", "Hydrocele", ["Testicular tumor", "Varicocele", "Strangulated hernia"], "Fluid lets light through; solid tissue doesn't."),
        Q("Stroking the medial thigh fails to raise the testis on that side. What does it suggest?", "Testicular torsion", ["Hydrocele", "Varicocele", "Normal finding"], "A lost cremasteric reflex suggests torsion."),
        Q("A painless testicular nodule suggests what?", "Testicular cancer", ["Epididymitis", "Orchitis", "Hydrocele of the cord"], "Painless solid nodules are cancer until proven otherwise.")
      ],
      bank: [Q("Which scrotal mass does NOT transilluminate?", "Varicocele", ["Hydrocele", "Hydrocele of the cord", "Spermatocele"], "Blood-filled veins block the light.")] },

    { id: "hernias", title: "Three groin hernias", goal: "Direct: bulge near the external ring pushing the side of the finger; indirect: bulge sliding down the canal tapping the fingertip near the internal ring; femoral: below the inguinal ligament, medial to the femoral vessels.",
      pages: [
        { title: "Indirect: down the canal", fig: { type: "hernia", hi: "indirect" },
          html: "<p>An <strong>indirect</strong> hernia enters at the <strong>internal ring</strong> and slides <strong>down the inguinal canal</strong>. On cough it <strong>taps your fingertip</strong>. It can reach the scrotum.</p>" },
        { title: "Direct: through the floor", fig: { type: "hernia", hi: "direct" },
          html: "<p>A <strong>direct</strong> hernia pushes straight through the weak floor, <strong>near the external ring</strong>. On cough it bulges against the <strong>side</strong> of your finger.</p>" + mn("Indirect taps the TIP; direct pushes the SIDE.") },
        { title: "Femoral: below the ligament", fig: { type: "hernia", hi: "femoral" },
          html: "<p>Find the <strong>femoral pulse</strong> high on the thigh and move <strong>medially</strong> toward the pubic tubercle. A <strong>femoral</strong> hernia bulges <strong>below the inguinal ligament</strong>, medial to the femoral vessels.</p>" }
      ],
      remember: ["Indirect: internal ring, down the canal, taps the fingertip, can reach the scrotum.", "Direct: near the external ring, pushes against the side of the finger.", "Femoral: below the inguinal ligament, medial to the femoral vessels."],
      check: [
        Q("On cough, a bulge slides down the canal and taps your fingertip. Which hernia?", "Indirect inguinal", ["Direct inguinal", "Femoral", "Umbilical"], "Indirect hernias follow the canal from the internal ring."),
        Q("A bulge near the external ring pushes against the side of your finger. Which hernia?", "Direct inguinal", ["Indirect inguinal", "Femoral", "Hydrocele"], "Direct hernias come through the floor near the external ring."),
        Q("A hernia bulges below the inguinal ligament. Which type?", "Femoral", ["Direct inguinal", "Indirect inguinal", "Spigelian"], "The femoral canal lies below the ligament.")
      ],
      bank: [Q("Which groin hernia can travel into the scrotum?", "Indirect inguinal", ["Direct inguinal", "Femoral", "Epigastric"], "It follows the cord's path down the canal.")] },

    { id: "dre", title: "The rectal exam and the prostate", goal: "Left lateral position; finger toward the umbilicus; check sphincter tone, sweep the rectal wall, feel the prostate (normal: rubbery, nontender, mobile, palpable median sulcus); hard nodule with obscured sulcus is abnormal.",
      pages: [
        { title: "Position", fig: { type: "slide", deck: D, n: 86 },
          html: "<p>Patient <strong>left lateral</strong>, hips and knees flexed. Explain that it'll feel like <strong>pressure, not pain</strong>. Lubricate, let the sphincter relax, then aim <strong>toward the umbilicus</strong>.</p>" },
        { title: "What normal feels like", fig: { type: "vs", a: ["Normal prostate", "good", ["Rubbery", "Nontender", "Not fixed", "Median sulcus palpable"]], b: ["Abnormal", "bad", ["Hard nodule", "Median sulcus obscured", "(suspicious for cancer)"]] },
          html: "<p>Note <strong>size, shape, symmetry, mobility, consistency</strong>, and any nodules or tenderness.</p>" + std("A hard nodule obscuring the sulcus is suspicious for prostate cancer.") },
        { title: "Finish with a guaiac", fig: { type: "tiles", items: [["🧪", "Smear the stool", "from the glove onto the card"], ["🔵", "Blue = blood", "occult fecal blood"]] },
          html: "<p>The guaiac test detects <strong>occult fecal blood</strong>: blue means positive.</p>" }
      ],
      remember: ["Left lateral; pressure not pain; aim toward the umbilicus.", "Normal prostate: rubbery, nontender, mobile, median sulcus palpable.", "Hard nodule + obscured sulcus = abnormal.", "Guaiac: blue = occult blood."],
      check: [
        Q("What does a normal prostate feel like?", "Rubbery and nontender with a palpable median sulcus", ["Hard and fixed", "Boggy and very tender", "Absent sulcus with nodules"], "That is the deck's normal finding."),
        Q("In which direction do you advance your finger during the DRE?", "Toward the umbilicus", ["Toward the sacrum", "Toward the left hip", "Straight down"], "That follows the anal canal."),
        Q("A guaiac card turns blue. What does it mean?", "Occult blood in the stool", ["Normal stool", "Infection", "Prostate cancer confirmed"], "Blue means blood is present.")
      ],
      bank: [Q("A hard prostate nodule with an obscured median sulcus is suspicious for what?", "Prostate cancer", ["Normal aging", "Acute prostatitis only", "Hemorrhoids"], "That is the abnormal note in the deck (standard teaching).")] }
  ] };

  /* =============================== TIER 2 · STANDARD DETAILS =============================== */
  T.units["t2|gu-history-physical"] = { chunks: [
    { id: "history-approach", title: "Taking the GU history", goal: "Use words the patient understands; ask about urinary, flank, penile, groin, scrotal and STI symptoms; ask which kinds of sex (anal, vaginal, oral) because STIs can involve any opening used.",
      pages: [
        { title: "The six symptom families", fig: { type: "tiles", items: [["💧", "Urinary", ""], ["🔙", "Flank pain", ""], ["🍆", "Penile discharge or lesions", ""], ["🪳", "Groin pruritus", ""], ["🥚", "Scrotal pain, swelling, lesions", ""], ["🦠", "STIs", ""]] },
          html: "<p>Use language the patient understands, and stay composed. Go through each family.</p>" },
        { title: "Ask which kinds of sex", fig: { type: "body", pins: [["mouth", "oral: sore throat", "bad"], ["eyes", "conjunctivitis", "bad"], ["genitals", "discharge, ulcers", "bad"], ["legs", "joints, rash", "blue"]] },
          html: "<p>STIs can involve <strong>any body opening used for sex</strong>, so ask about <strong>anal, vaginal and oral</strong> sex. That decides where you examine and test.</p>" },
        { title: "PMH, surgery, social, family", fig: { type: "tiles", items: [["🏳️‍🌈", "Sexual history", "orientation, practices, satisfaction"], ["🔪", "Surgeries", "hysterectomy, oophorectomy, TURP, prostatectomy, vasectomy"], ["🫘", "Kidney/bladder procedures", ""], ["🧬", "Prostate cancer", "personal or family"]] },
          html: "<p>Review past genital symptoms and past STIs: herpes, gonorrhea, chlamydia, trichomoniasis, syphilis.</p>" }
      ],
      remember: ["Six families: urinary, flank, penile, groin itch, scrotal, STIs.", "Ask about anal, vaginal and oral sex: STIs involve any opening used.", "PMH: sexual history, GU surgeries, kidney/bladder procedures, prostate cancer."],
      check: [
        Q("Why do you ask which kinds of sex a patient has?", "STIs can involve any body opening used for sex", ["To decide on vaccines only", "It is required for billing", "To estimate kidney function"], "The answer tells you where to examine and test."),
        Q("Which surgery is part of the GU surgical history?", "Vasectomy", ["Appendectomy", "Cholecystectomy", "Tonsillectomy"], "The deck lists vasectomy with TURP, prostatectomy and hysterectomy."),
        Q("A patient reports intense groin itching. What should you also ask?", "Whether the itching has caused sores", ["Whether they have hearing loss", "Their blood type", "Their shoe size"], "The deck asks if the itch has formed sores.")
      ],
      bank: [Q("Intense groin pruritus suggests what?", "Scabies or pubic lice", ["Gonorrhea", "Testicular cancer", "Hydrocele"], "Intense itch points to infestation.")] },

    { id: "screening", title: "Who gets screened", goal: "No routine screening for renal, bladder, penile or testicular cancer; PSA is individualized for men 50-69; one-time HIV, HBV and HCV for all; MSM or high-risk yearly STI testing; symptoms always override screening.",
      pages: [
        { title: "Cancer screening", fig: { type: "vs", a: ["No routine screening", "mid", ["Renal", "Bladder", "Penile", "Testicular"]], b: ["Prostate", "blue", ["USPSTF: individualized PSA", "Men 50-69 (varies with risk)", "Shared decision"]] },
          html: "<p>Most GU cancers have <strong>no routine screening</strong>. Prostate cancer is the exception: a <strong>shared decision</strong> about PSA for men <strong>50-69</strong>.</p>" },
        { title: "STI screening", fig: { type: "ladder", steps: [["No risk factors", "One-time HIV, hepatitis B and hepatitis C", "good"], ["MSM or high-risk sex", "STI testing at least yearly", "ok"], ["Symptoms or exposure", "Full workup now", "bad"]] },
          html: "<p>No routine screening for chlamydia, gonorrhea, trich, HSV or syphilis in the general population.</p>" + hy("Symptoms override screening: hematuria, a testicular mass, a penile lesion, urethral discharge, dysuria or genital ulcers all get a workup.") },
        { title: "Counsel everyone", fig: { type: "tiles", items: [["🛡️", "Condoms", ""], ["🧪", "Testing", "with new or multiple partners"], ["💉", "Vaccines", "HPV and hepatitis B"], ["🤝", "Consent + boundaries", "and safety"]] },
          html: "<p>Discuss safe sex with <strong>every sexually active patient</strong>.</p>" }
      ],
      remember: ["No routine renal, bladder, penile or testicular cancer screening.", "PSA: individualized for men 50-69.", "One-time HIV/HBV/HCV; MSM/high-risk yearly STI tests.", "Symptoms always prompt a workup."],
      check: [
        Q("Which GU cancer has an individualized screening recommendation?", "Prostate cancer", ["Testicular cancer", "Bladder cancer", "Renal cancer"], "USPSTF recommends individualized PSA screening for men 50-69."),
        Q("A 30-year-old with no risk factors asks about STI screening. What is recommended?", "One-time HIV, hepatitis B and hepatitis C testing", ["Yearly gonorrhea and chlamydia", "No testing ever", "Monthly syphilis tests"], "That is the deck's baseline for everyone."),
        Q("How often should MSM or high-risk patients get STI testing?", "At least yearly", ["Once in a lifetime", "Every 10 years", "Only with symptoms"], "High-risk patients test at least annually.")
      ],
      bank: [Q("A 25-year-old finds a painless testicular mass. Testicular cancer screening isn't routine. What now?", "Do a full workup: symptoms override screening", ["Reassure: screening isn't recommended", "Wait until age 50", "Check PSA only"], "A mass is a symptom, not a screening question.")] },

    { id: "penis-inspect", title: "Inspecting the penis", goal: "Look at skin and hair, retract (and always reduce) the foreskin, open the meatus; phimosis can't retract, paraphimosis can't reduce; hypospadias is ventral, epispadias dorsal; purulent discharge = gonococcal, scant white = nongonococcal.",
      pages: [
        { title: "Retract, then reduce", fig: { type: "slide", deck: D, n: 47 },
          html: "<p>Retracting the foreskin is <strong>essential</strong> to find <strong>chancres and carcinomas</strong> hiding under it. Smegma under the foreskin can be normal.</p><p><strong>Phimosis</strong>: too tight to retract. <strong>Paraphimosis</strong>: retracted and can't be reduced, so edema follows.</p>" + hy("Always put the foreskin back: leaving it retracted causes paraphimosis.") },
        { title: "Where the meatus opens", fig: { type: "slide", deck: D, n: 49 },
          html: "<p><strong>Hypospadias</strong>: congenital meatus on the <strong>ventral</strong> (under) side. <strong>Epispadias</strong>: on the <strong>dorsal</strong> (top) side.</p>" + mn("Hypo = under. Epi = on top.") },
        { title: "Open the meatus", fig: { type: "vs", a: ["Purulent, cloudy, yellow", "bad", ["Gonococcal urethritis"]], b: ["Scant white or clear", "mid", ["Nongonococcal urethritis"]] },
          html: "<p>Gently squeeze the glans between index finger (above) and thumb (below). There should be <strong>no discharge</strong>. If the patient reports discharge you can't see, <strong>milk the shaft</strong> from base to glans.</p><p>Inflammation of the glans is <strong>balanitis</strong>; glans plus prepuce is <strong>balanoposthitis</strong>.</p>" }
      ],
      remember: ["Retract the foreskin to find chancres and cancers, then reduce it.", "Phimosis: can't retract. Paraphimosis: can't reduce → edema.", "Hypospadias ventral; epispadias dorsal.", "Purulent yellow = gonococcal; scant white/clear = nongonococcal."],
      check: [
        Q("A retracted foreskin can't be returned and the glans is swelling. What is it?", "Paraphimosis", ["Phimosis", "Balanitis", "Peyronie disease"], "Paraphimosis is a retracted prepuce that won't reduce."),
        Q("The urethral meatus opens on the underside of the penis. What is it?", "Hypospadias", ["Epispadias", "Phimosis", "Balanoposthitis"], "Hypospadias is ventral displacement."),
        Q("Why must you retract the foreskin during the exam?", "To find chancres and carcinomas under it", ["To check sphincter tone", "To test the cremasteric reflex", "To transilluminate the glans"], "Lesions can hide under the prepuce.")
      ],
      bank: [Q("A patient reports discharge, but none is visible. What should you do?", "Milk the shaft from base to glans", ["Do a DRE first", "Transilluminate the scrotum", "Skip it"], "Stripping the shaft brings discharge to the meatus.")] },

    { id: "penis-palpate", title: "Palpating the penis", goal: "Dorsal plaques in the corpora = Peyronie disease; ventral induration = urethral stricture or carcinoma; erection without stimulation = priapism.",
      pages: [
        { title: "Feel the shaft", fig: { type: "slide", deck: D, n: 57 },
          html: "<p>Palpate the shaft between thumb and first two fingers for tenderness or induration.</p><p><strong>Peyronie disease</strong>: plaques on the <strong>dorsal</strong> shaft in the corpora cavernosa.</p>" },
        { title: "Three abnormal feels", fig: { type: "tiles", items: [["🔝", "Dorsal plaque", "Peyronie disease"], ["🔽", "Ventral induration", "urethral stricture or carcinoma"], ["⏳", "Erection without stimulation", "priapism"]] },
          html: "<p>Urethral strictures are most common in the proximal urethra.</p>" + mn("Peyronie on top; stricture underneath, along the urethra.") }
      ],
      remember: ["Dorsal plaque = Peyronie.", "Ventral induration = stricture or carcinoma.", "Erection without stimulation = priapism."],
      check: [
        Q("A plaque is felt on the dorsal shaft of the penis. What is it?", "Peyronie disease", ["Urethral stricture", "Priapism", "Hypospadias"], "Peyronie plaques sit dorsally in the corpora cavernosa."),
        Q("Firmness along the ventral surface of the penis suggests what?", "Urethral stricture or carcinoma", ["Peyronie disease", "Phimosis", "Varicocele"], "The urethra runs ventrally."),
        Q("A persistent erection without sexual stimulation is called what?", "Priapism", ["Paraphimosis", "Peyronie disease", "Balanitis"], "That is the definition of priapism.")
      ],
      bank: [Q("Where do urethral strictures most commonly occur?", "The proximal urethra", ["The glans", "The bladder dome", "The renal pelvis"], "The deck says proximal is most common.")] },

    { id: "scrotum-inspect", title: "Inspecting the scrotum", goal: "Lift and compare both sides; an underdeveloped side = cryptorchidism; red swollen hemiscrotum = orchitis; red with mild excoriation = fungal; white/yellow dome papules = epidermoid cysts.",
      pages: [
        { title: "Lift and compare", fig: { type: "tiles", items: [["⬆️", "Lift it", "see front and back"], ["⚖️", "Compare sides", "swelling, lumps, veins, asymmetry"], ["🔍", "Inguinal areas", "redness, excoriation, nodes"]] },
          html: "<p>Note lesions, scars and pubic hair pattern.</p>" },
        { title: "What you might see", fig: { type: "grid", cols: ["Finding", "Suggests"], rows: [["Poorly developed side", "Cryptorchidism (undescended testis)"], ["Red, swollen hemiscrotum", "Orchitis"], ["Redness + mild excoriation", "Fungal infection"], ["White/yellow dome papules", "Epidermoid cysts (benign)"]], hiCol: 1 },
          html: "<p>Common scrotal swellings: indirect inguinal hernia, hydrocele, varicocele, orchitis, scrotal edema, and rarely testicular cancer.</p>" },
        { title: "An empty side", fig: { type: "slide", deck: D, n: 52 },
          html: "<p>A scrotum that is poorly developed on one or both sides suggests <strong>cryptorchidism</strong>: the testis never descended.</p>" }
      ],
      remember: ["Underdeveloped side → cryptorchidism.", "Red swollen hemiscrotum → orchitis.", "Red + mild excoriation → fungal.", "White/yellow dome papules → epidermoid cysts."],
      check: [
        Q("One side of the scrotum is poorly developed. What does it suggest?", "Cryptorchidism", ["Hydrocele", "Varicocele", "Orchitis"], "An empty, small hemiscrotum means an undescended testis."),
        Q("Dome-shaped white or yellow scrotal papules are what?", "Epidermoid cysts", ["Condylomata", "Chancres", "Scabies burrows"], "Occluded follicles filled with keratin make them."),
        Q("Scrotal redness with mild excoriation suggests what?", "Fungal infection", ["Testicular cancer", "Torsion", "Hydrocele"], "That is the deck's fungal pattern.")
      ],
      bank: [Q("A red, swollen hemiscrotum in a man with mumps suggests what?", "Orchitis", ["Epidermoid cyst", "Cryptorchidism", "Direct hernia"], "Mumps orchitis inflames the testis.")] },

    { id: "scrotum-palpate", title: "Feeling the testis, epididymis and cord", goal: "Testis firm not hard, descended, symmetric, nontender; epididymis posterior, nodular, cord-like; vas stiff and tubular; beaded vas = chronic infection; cystic mass in cord = hydrocele of the cord.",
      pages: [
        { title: "What normal feels like", fig: { type: "tiles", items: [["🥚", "Testis", "firm not hard, descended, symmetric, nontender, no masses"], ["🐛", "Epididymis", "posterior surface; nodular, cord-like"], ["🧵", "Vas deferens", "slightly stiff, tubular, distinct from the vessels"]] },
          html: "<p>Be gentle: pressure on the testis normally produces a <strong>deep visceral pain</strong>.</p>" },
        { title: "Abnormal in the cord", fig: { type: "vs", a: ["Thick or beaded vas", "bad", ["Chronic infection"]], b: ["Cystic structure in the cord", "blue", ["Hydrocele of the cord"]] },
          html: "<p>Palpate from the epididymis up to the <strong>external inguinal ring</strong> for tenderness, bogginess and nodules.</p>" }
      ],
      remember: ["Testis: firm not hard, symmetric, nontender.", "Epididymis: posterior, nodular, cord-like.", "Vas: stiff, tubular; beaded = chronic infection.", "Cyst in the cord = hydrocele of the cord."],
      check: [
        Q("Where is the epididymis felt?", "On the posterior surface of the testis", ["On the anterior surface of the testis", "In the inguinal canal only", "Inside the prostate"], "It runs along the back of the testis."),
        Q("A thickened, beaded vas deferens suggests what?", "Chronic infection", ["Testicular torsion", "Varicocele", "Normal finding"], "Beading reflects chronic inflammation."),
        Q("How should a normal testis feel?", "Firm but not hard, smooth and nontender", ["Rock-hard with nodules", "Soft and boggy", "Absent on one side"], "That is the deck's normal description.")
      ],
      bank: [Q("A cystic structure is felt in the spermatic cord. What is it?", "Hydrocele of the cord", ["Indirect hernia", "Varicocele", "Epididymitis"], "Fluid collects along the cord.")] },

    { id: "hernia-technique", title: "Finding a hernia with your finger", goal: "Patient standing, bears down; invaginate scrotal skin with the index finger up to the external ring; cough; femoral: find the pulse and move medially; a scrotal mass that reduces lying down is likely indirect; if you can get above it, it's not a hernia.",
      pages: [
        { title: "Look first", fig: { type: "tiles", items: [["🧍", "Patient standing", "you on a stool"], ["😤", "Bear down", "look for a bulge or asymmetry"], ["⚠️", "Women", "often no visible bulge"]] },
          html: "<p>A <strong>visible bulge</strong> suggests a groin hernia.</p>" },
        { title: "Then feel", fig: { type: "slide", deck: D, n: 72 },
          html: "<p>Put the tip of your index finger at the lower scrotum, <strong>superficial to the testis</strong>, and push the loose scrotal skin up to the <strong>external inguinal ring</strong>. Ask the patient to <strong>cough</strong>.</p>" },
        { title: "Hernia or scrotal mass?", fig: { type: "vs", a: ["Likely hernia", "bad", ["Mass disappears lying down (reducible)", "Likely INDIRECT inguinal"]], b: ["Probably NOT a hernia", "good", ["You can get your fingers ABOVE the mass"]] },
          html: "<p>A true hernia runs up into the canal, so it has no \"top\" you can feel.</p>" }
      ],
      remember: ["Standing patient bears down; look for a bulge.", "Invaginate scrotal skin to the external ring, patient coughs.", "Femoral: find the pulse, move medially, cough.", "Reduces lying down → indirect hernia; fingers above it → not a hernia."],
      check: [
        Q("A scrotal mass disappears when the patient lies down. What is it likely?", "An indirect inguinal hernia", ["A hydrocele", "Testicular cancer", "A varicocele"], "A reducible scrotal mass is likely indirect."),
        Q("You can place your fingers above a scrotal mass. What does that suggest?", "It is probably not a hernia", ["It is a direct hernia", "It is a femoral hernia", "It is an indirect hernia"], "A hernia extends up into the canal."),
        Q("How do you start the femoral hernia exam?", "Find the femoral pulse and move medially", ["Invaginate the scrotum to the internal ring", "Do a DRE", "Transilluminate the groin"], "The femoral canal is medial to the vessels.")
      ],
      bank: [Q("During the inguinal hernia exam, where does your finger end up?", "At the external inguinal ring", ["At the pubic symphysis", "Inside the rectum", "At the ASIS"], "You invaginate scrotal skin up to the external ring.")] },

    { id: "anorectal", title: "Inspecting the anus", goal: "Left lateral with hips and knees flexed; perianal skin is normally darker and coarser; hemorrhoids, tags, condylomas; linear tear = fissure; tender fluctuant mass = abscess; tract = fistula; thick excoriated skin = pruritus ani.",
      pages: [
        { title: "Spread and look", fig: { type: "slide", deck: D, n: 81 },
          html: "<p>Left lateral, good light, drape, gloves. Adult perianal skin is normally <strong>more pigmented and coarser</strong> than the buttocks.</p>" },
        { title: "What you might see", fig: { type: "grid", cols: ["Finding", "Means"], rows: [["Linear tear", "Fissure (hard stool, IBD, STI)"], ["Tender, fluctuant, red mass", "Perianal abscess"], ["Tract to the skin", "Anal fistula"], ["Thick, fissured, excoriated skin", "Pruritus ani"], ["Bumps", "Hemorrhoids, skin tags, condylomas"]], hiCol: 1 },
          html: "<p>Inspect the sacrococcygeal and perianal areas for lesions, ulcers, inflammation, rashes and excoriation.</p>" }
      ],
      remember: ["Left lateral; perianal skin normally darker and coarser.", "Linear tear = fissure; fluctuant tender mass = abscess; tract = fistula; thick excoriated skin = pruritus ani."],
      check: [
        Q("A tender, fluctuant, red mass beside the anus suggests what?", "Perianal abscess", ["Anal fissure", "Hemorrhoid", "Pruritus ani"], "Fluctuance means pus."),
        Q("A linear tear in the anal skin is what?", "Anal fissure", ["Anal fistula", "Skin tag", "Condyloma"], "A fissure is a linear tear."),
        Q("What position is used for the male anorectal exam?", "Left lateral with hips and knees flexed", ["Prone", "Standing", "Right lateral with legs straight"], "That is the deck's position.")
      ],
      bank: [Q("A tract running from the anal canal to the skin is what?", "Anal fistula", ["Fissure", "Abscess", "Hemorrhoid"], "A fistula is an abnormal tract.")] },

    { id: "note", title: "Writing the GU note", goal: "Normal notes name every structure in order; abnormal findings give size, side/location, consistency, mobility and tenderness; if you couldn't finish, say why.",
      pages: [
        { title: "A normal male note", fig: { type: "flow", vertical: true, steps: ["Circumcised (or prepuce retracts), no discharge or lesions", "No scrotal swelling or discoloration", "Testes descended bilaterally, smooth, no masses; epididymis nontender", "No inguinal or femoral hernias", "No perirectal lesions or fissures; sphincter tone intact; vault without masses", "Prostate smooth, symmetric, nontender, median sulcus palpable; stool brown, no blood"] },
          html: "<p>Short, specific, every structure mentioned.</p>" },
        { title: "An abnormal finding", fig: { type: "labs", title: "Abnormal findings, written well", rows: [["Testis", "1 × 1 cm nodule", "hi", "firm, fixed, nontender, left lateral testicle"], ["Prostate", "1 × 1 cm nodule", "hi", "hard, left lateral lobe near apex; median sulcus obscured"]] },
          html: "<p>Give <strong>size × size</strong>, side and location, firmness, fixed vs mobile, and tender vs not.</p>" },
        { title: "Couldn't finish? Say why", fig: { type: "patient", icon: "📝", name: "Exam not possible", line: "\"Sphincter spasm with marked inflammation and tenderness prevented examination of the rectal vault and prostate.\"" },
          html: "<p>Record what you could see and why the rest wasn't done.</p>" }
      ],
      remember: ["Normal note: every structure in order.", "Abnormal: size, location, consistency, mobility, tenderness.", "If incomplete, document why."],
      check: [
        Q("Which detail belongs in the note for a testicular nodule?", "Size, location, consistency, mobility and tenderness", ["Only that it is abnormal", "The patient's insurance", "The PSA result"], "Abnormal findings are described fully."),
        Q("A DRE couldn't be done because of severe tenderness. What do you document?", "That it wasn't possible and why", ["Nothing", "A normal prostate", "That the patient refused"], "Say what prevented the exam."),
        Q("In a normal prostate note, which phrase belongs?", "Smooth, symmetric, nontender, median sulcus palpable", ["Hard nodule near the apex", "Sulcus obscured", "Fixed to the rectal wall"], "Those describe a normal gland.")
      ],
      bank: [Q("Which belongs in a normal male genital note?", "Testes descended bilaterally, no masses", ["1 cm firm nodule left testis", "Purulent discharge", "Reducible right inguinal bulge"], "Normal notes list each structure as normal.")] }
  ] };

  /* =============================== TIER 3 · THE WEEDS =============================== */
  T.units["t3|gu-history-physical"] = { chunks: [
    { id: "sphincter", title: "Sphincter tone and the rectal sweep", goal: "Resting tone = internal sphincter; squeeze = external; tight = anxiety, inflammation, scarring; lax = S2-S4 lesion (bladder may be affected too); sweep clockwise then counterclockwise; bear down to bring a lesion down; don't force a tender anus.",
      pages: [
        { title: "Two sphincters, two tests", fig: { type: "vs", a: ["Resting tone", "mid", ["Internal anal sphincter"]], b: ["Squeeze", "blue", ["External anal sphincter"]] },
          html: "<p>Normally the sphincter closes <strong>snugly</strong> around your finger.</p>" },
        { title: "Too tight or too loose", fig: { type: "vs", a: ["Tight", "ok", ["Anxiety", "Inflammation", "Scarring"]], b: ["Lax", "bad", ["Neurologic disease: S2-S4 cord lesion", "Urinary sphincter and detrusor may be affected too"]] },
          html: hy("A lax anal sphincter is a clue to a neurogenic bladder.") },
        { title: "Sweep and bear down", fig: { type: "flow", steps: ["Clockwise: patient's right side", "Counterclockwise: back and left", "Bear down to bring a high lesion into reach"] },
          html: "<p>An <strong>irregular-bordered mass</strong> is suspicious for <strong>rectal cancer</strong>. If tenderness prevents entry, <strong>don't force</strong> it: spread the anus gently and have the patient bear down.</p>" }
      ],
      remember: ["Resting tone = internal; squeeze = external sphincter.", "Tight: anxiety, inflammation, scarring. Lax: S2-S4 lesion.", "Sweep clockwise then counterclockwise; irregular mass = suspicious for rectal cancer.", "Too tender: don't force."],
      check: [
        Q("Resting anal tone reflects which sphincter?", "Internal anal sphincter", ["External anal sphincter", "Internal urethral sphincter", "Puborectalis"], "Resting tone is the involuntary internal sphincter."),
        Q("A lax anal sphincter suggests what?", "An S2-S4 neurologic lesion", ["Anxiety", "Anal fissure", "Normal aging only"], "Sacral cord lesions loosen the sphincter."),
        Q("Severe anal tenderness prevents entering. What should you do?", "Don't force; spread the anus and have the patient bear down", ["Push through with more lubricant", "Use two fingers", "Sedate and continue"], "The deck says not to apply force.")
      ],
      bank: [Q("A rectal mass with irregular borders is suspicious for what?", "Rectal cancer", ["Hemorrhoid", "Normal stool", "Prostate"], "Irregular borders are worrisome.")] },

    { id: "female-rectal", title: "The female anorectal exam", goal: "Usually done after the pelvic exam in lithotomy (allows bimanual and rectovaginal checks); lateral if only a rectal is needed; cervix, retroverted uterus or tampon can mimic a mass.",
      pages: [
        { title: "Lithotomy or lateral", fig: { type: "vs", a: ["Lithotomy", "mid", ["After the pelvic exam", "Bimanual, adnexal/pelvic mass", "Rectovaginal wall integrity", "High rectal cancer"]], b: ["Left lateral", "blue", ["Rectal exam only", "Better view of perianal + sacrococcygeal areas"]] },
          html: "<p>The female rectal exam is usually part of the pelvic exam.</p>" },
        { title: "Not every bump is a mass", fig: { type: "tiles", items: [["⭕", "Cervix", ""], ["↩️", "Retroverted uterus", ""], ["🧻", "Tampon", ""]] },
          html: "<p>All three can be felt through the <strong>anterior rectal wall</strong> and mistaken for a suspicious mass.</p>" }
      ],
      remember: ["Female rectal exam: lithotomy after pelvic exam; lateral if rectal only.", "Cervix, retroverted uterus or tampon can mimic a mass through the anterior rectal wall."],
      check: [
        Q("What can be mistaken for a mass on a female rectal exam?", "The cervix", ["The prostate", "The seminal vesicles", "The vas deferens"], "The cervix is felt through the anterior rectal wall."),
        Q("When is the left lateral position preferred for a woman's rectal exam?", "When only a rectal exam is needed", ["When a bimanual exam is planned", "Always", "Never"], "Lateral gives a better perianal view."),
        Q("Why is lithotomy useful for the female rectal exam?", "It allows a bimanual and rectovaginal exam", ["It relaxes the external sphincter", "It shows the prostate", "It prevents guaiac false positives"], "The deck lists those advantages.")
      ],
      bank: [Q("Which can be felt through the anterior rectal wall in a woman?", "A tampon", ["The kidney", "The ovary's blood supply", "The femoral canal"], "A tampon can mimic a mass.")] },

    { id: "normal-skin", title: "Normal skin, hair and smegma", goal: "Hair: none on the penis, scant on the scrotum, full pubic; smegma can be normal; excoriations = lice (or scabies); no spontaneous meatal discharge.",
      pages: [
        { title: "Where hair should be", fig: { type: "ladder", steps: [["Penis", "none", "good"], ["Scrotum", "scant", "ok"], ["Pubic region", "full; coarser and darker than scalp", "mid"]] },
          html: "<p>Lift the penis to see ventral, dorsal and base.</p>" },
        { title: "Normal or not", fig: { type: "vs", a: ["Normal", "good", ["Smegma under the foreskin", "No discharge at the meatus"]], b: ["Abnormal", "bad", ["Pubic or genital excoriations = lice (or scabies)", "Ulcers, scars, nodules on the glans"]] },
          html: "<p>Smegma is a cheesy, whitish material that can collect normally under the foreskin.</p>" }
      ],
      remember: ["Hair: none on penis, scant on scrotum, full pubic.", "Smegma can be normal.", "Excoriations → pubic lice or scabies."],
      check: [
        Q("Cheesy white material under the foreskin is most likely what?", "Smegma, which can be normal", ["Gonorrhea", "Penile carcinoma", "Candida always"], "Smegma collects normally under the prepuce."),
        Q("Pubic excoriations suggest what?", "Pubic lice (or sometimes scabies)", ["Peyronie disease", "Hypospadias", "Torsion"], "Scratching from infestation leaves excoriations."),
        Q("How much hair is normally on the penis itself?", "None", ["Full", "Scant", "Same as the scrotum"], "Hair is absent on the penis.")
      ],
      bank: [Q("What should you see at a normal urethral meatus?", "No discharge", ["A small amount of yellow discharge", "Blood", "Scant white discharge"], "Any discharge is abnormal.")] },

    { id: "scrotal-technique", title: "One hand or two", goal: "One hand: testis between thumb and first two fingers; two hands: cradle both poles and slide the contents gently between hands; feel the vas from the epididymis to the external ring.",
      pages: [
        { title: "Two techniques", fig: { type: "slide", deck: D, n: 59 },
          html: "<p><strong>One hand</strong>: each testis and epididymis between your <strong>thumb and first two fingers</strong>. <strong>Two hands</strong>: cradle the testis at both poles, and slide the contents back and forth between your fingertips without moving your hands.</p>" },
        { title: "Why two hands", fig: { type: "tiles", items: [["😌", "Comfortable", "for the patient"], ["🎯", "Accurate", "subtle, controlled exam"]] },
          html: "<p>Assess size, shape, consistency, tenderness and nodules.</p>" }
      ],
      remember: ["One hand: thumb + first two fingers.", "Two hands: cradle both poles, slide contents between hands.", "Vas: from the epididymis to the external ring."],
      check: [
        Q("In the one-handed technique, how do you hold the testis?", "Between the thumb and first two fingers", ["Between two palms", "With the fingertips of one hand only", "Through the inguinal canal"], "That is the deck's one-hand method."),
        Q("Why does the deck favor the two-handed technique?", "It is comfortable and allows a subtle, controlled exam", ["It's faster", "It tests the cremasteric reflex", "It replaces transillumination"], "Sliding between hands is gentle and accurate."),
        Q("Where do you feel along the vas deferens?", "From the epididymis to the external inguinal ring", ["From the kidney to the bladder", "From the prostate to the urethra", "Only at the testis"], "That traces the cord.")
      ],
      bank: [Q("Why must you be gentle when palpating the testis?", "Pressure normally causes deep visceral pain", ["It may rupture", "It triggers priapism", "It causes hydrocele"], "Testicular pressure hurts even when normal.")] },

    { id: "associated", title: "Associated symptoms and incontinence types", goal: "Ask about fever, chills, rash, joint pain, sore throat, conjunctivitis, dysuria and anal symptoms; incontinence types are stress, urge, overflow, functional and mixed; prostatic pain is felt in the perineum and rectum.",
      pages: [
        { title: "Beyond the genitals", fig: { type: "body", pins: [["brain", "fever, chills", "bad"], ["eyes", "conjunctivitis", "bad"], ["mouth", "sore throat", "bad"], ["skin", "rash", "blue"], ["legs", "joint pain", "blue"], ["genitals", "dysuria, anal itch/bleed", "bad"]] },
          html: "<p>STIs and disseminated infections reach beyond the genitals, so ask about each of these.</p>" },
        { title: "Five types of incontinence", fig: { type: "tiles", items: [["🤧", "Stress", ""], ["🏃", "Urge", ""], ["🫗", "Overflow", ""], ["🦽", "Functional", ""], ["🔀", "Mixed", ""]] },
          html: "<p>Incontinence is an <strong>involuntary loss of urine</strong>; the deck names these five etiologies.</p>" },
        { title: "Where pain is felt", fig: { type: "vs", a: ["Bladder pain", "mid", ["Suprapubic: lower abdomen or low back"]], b: ["Prostatic pain", "blue", ["Perineum and rectum"]] },
          html: "<p>Location helps you tell which organ is talking.</p>" }
      ],
      remember: ["Associated symptoms: fever, chills, rash, joint pain, sore throat, conjunctivitis, dysuria, anal symptoms.", "Incontinence: stress, urge, overflow, functional, mixed.", "Bladder pain suprapubic; prostatic pain perineal/rectal."],
      check: [
        Q("Which is one of the deck's five incontinence types?", "Overflow", ["Reflex-only", "Nocturnal-only", "Hematuric"], "Stress, urge, overflow, functional and mixed."),
        Q("Where is prostatic pain felt?", "Perineum and rectum", ["Flank", "Shoulder", "Umbilicus"], "Prostatic pain refers to the perineum."),
        Q("Why ask about conjunctivitis and joint pain in a GU history?", "STIs can cause symptoms beyond the genitals", ["They indicate BPH", "They rule out kidney stones", "They are required for PSA"], "Infections can spread or cause systemic signs.")
      ],
      bank: [Q("Which associated symptom fits disseminated gonorrhea?", "Monoarticular arthritis", ["Hearing loss", "Gynecomastia", "Polyuria"], "Disseminated gonorrhea adds rash, tenosynovitis and arthritis.")] }
  ] };
}());
