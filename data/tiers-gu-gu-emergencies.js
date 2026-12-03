/* GU Tiers: GU Emergencies (Marriott: torsion, appendix torsion, scrotal abscess, Fournier's, orchitis, epididymitis,
   prostatitis, urethritis, paraphimosis, phimosis, balanitis, hydrocele, varicocele, spermatocele, scrotal edema, hair
   tourniquet, zipper, penile fracture, urethral rupture, straddle, priapism, hematospermia, acute retention, foreign
   bodies, hernias; 187 slides), all three tiers, story format. Facts follow source-material/text/gu-emergencies.md;
   anything not on the slides is marked "(standard teaching)". No doses or statistics are tested (no LO asks).
   Chunk ids are progress keys and question order is too: never rename a chunk, only append pages and questions. */
(function () {
  "use strict";
  var T = window.GU_TIERS;
  if (!T) return;
  function Q(prompt, answer, wrong, why) { return { prompt: prompt, answer: answer, wrong: wrong, why: why }; }
  function hy(x) { return '<div class="box-hy"><span class="lbl">Key idea</span>' + x + "</div>"; }
  function mn(x) { return '<div class="box-mnemonic"><span class="lbl">Memory hook</span>' + x + "</div>"; }
  function std(x) { return '<div class="box-fix"><span class="lbl">Standard teaching</span>' + x + "</div>"; }
  var D = "emerg";

  /* =============================== TIER 1 · FOUNDATIONS =============================== */
  T.units["t1|gu-emergencies"] = { chunks: [
    { id: "torsion", title: "Testicular torsion: time is testis", goal: "The lower pole of the testis is poorly fixed to the tunica vaginalis, so the testis can twist on its spermatic cord, blocking veins and then arteries. A teen with sudden one-sided testicular pain, vomiting, a horizontal (bell clapper) testis and no cremasteric reflex needs an ultrasound and emergent urology now: the testis infarcts in about 6 hours.",
      pages: [
        { title: "Meet Jordan", fig: { type: "patient", icon: "🧑", name: "Jordan, 16", line: "Woke at 4 AM with sudden severe left testicular pain. Vomited twice.", chips: [["Onset", "sudden", "bad"], ["Side", "left only", "bad"], ["Cremasteric", "absent", "bad"]] },
          html: "<p>Sudden, one-sided pain in a teenager is <strong>torsion until proven otherwise</strong>. Half of torsions start during sleep.</p>" },
        { title: "Why it twists", fig: { type: "slide", deck: D, n: 5, alt: "Drawing of a normal testis and a testis twisted on its spermatic cord" },
          html: "<p>Normally the <strong>lower pole is anchored to the tunica vaginalis</strong>. When it isn't, the testis hangs like a clapper in a bell and can <strong>spin on its cord</strong>. That's why it ends up lying <strong>horizontally</strong>.</p>" },
        { title: "What the twist does", fig: { type: "flow", steps: ["Cord twists", "Veins blocked: swelling", "Arteries blocked", "Ischemia", "Infarct by ~6 h"], hi: 4 },
          html: "<p>Venous outflow stops first, so the testis swells; then arterial inflow drops and the testis dies. " + hy("<strong>Time is testis.</strong> Don't wait for anything but the ultrasound and the urologist.") + "</p>" },
        { title: "What you do", fig: { type: "ladder", steps: [["Ultrasound", "right away", "bad"], ["Emergent urology", "orchiopexy (save) or orchiectomy (dead)", "bad"], ["While waiting", "manual detorsion in the first hours", "mid"]] },
          html: "<p>Orchiopexy <strong>untwists and fixes</strong> the testis so it can't happen again. A dead testis is removed (orchiectomy).</p>" }
      ],
      remember: ["Poorly fixed lower pole lets the testis twist on its cord.", "Teen, sudden one-sided pain, vomiting, no cremasteric reflex, horizontal testis.", "Ultrasound + emergent urology; infarct in about 6 hours."],
      check: [
        Q("A 15-year-old has sudden severe right testicular pain and vomiting. What must you assume first?", "Testicular torsion", ["Epididymitis", "Varicocele", "Hydrocele"], "Sudden one-sided pain in a teen is torsion until proven otherwise."),
        Q("Which exam finding is the classic torsion pearl?", "Absent cremasteric reflex", ["Positive Prehn sign", "Blue dot", "Bag of worms"], "Loss of the cremasteric reflex points to torsion."),
        Q("About how long until a torsed testis infarcts?", "6 hours", ["30 minutes", "3 days", "2 weeks"], "The deck says infarction occurs within about 6 hours.")
      ],
      bank: [Q("What does the bell clapper deformity mean?", "The testis lies horizontally because it is poorly anchored", ["The testis is fixed too tightly", "The epididymis is swollen", "The scrotal veins are dilated"], "A free-hanging testis rotates and lies horizontally.")] },

    { id: "appendix", title: "The look-alike: torsion of the testicular appendix", goal: "A small vestigial appendage on the anterosuperior testis can twist and necrose. Boys 10-16, pain that builds more gradually, a firm tender upper-pole nodule and the pathognomonic blue dot sign. Ultrasound and urgent urology, but usually only analgesics and rest: it calcifies in 1-2 weeks.",
      pages: [
        { title: "Meet Sam", fig: { type: "patient", icon: "👦", name: "Sam, 11", line: "Right testicular ache that got worse over a day. A small tender bump at the top of the testis.", chips: [["Onset", "gradual", "ok"], ["Cremasteric", "present", "good"]] },
          html: "<p>Same organ, different story: the pain built up slowly, and only one small spot is tender.</p>" },
        { title: "A tiny remnant twists", fig: { type: "slide", deck: D, n: 12, alt: "Drawing of a twisted testicular appendage at the top of the testicle" },
          html: "<p>The <strong>appendix testis</strong> is an embryologic leftover with no job. Its stalk twists, it gets inflamed and <strong>necroses</strong>, but the testis itself keeps its blood supply.</p>" },
        { title: "The blue dot", fig: { type: "tiles", items: [["🔵", "Blue dot sign", "pathognomonic"], ["🫘", "Tender nodule", "upper pole, early"], ["💡", "Reactive hydrocele", "transilluminates"]] },
          html: "<p>Stretch the skin over the nodule or shine a light: the dead appendage shows as a <strong>blue dot</strong>.</p>" },
        { title: "Compare and treat", fig: { type: "vs", a: ["Testicular torsion", "bad", ["Teens and infants", "Sudden", "No cremasteric reflex", "Emergent surgery"]], b: ["Appendix torsion", "good", ["Boys 10-16", "More gradual", "Blue dot", "Rest + analgesics"]] },
          html: "<p>Ultrasound still comes first. If flow is normal, Sam goes home with pain medicine: the appendage <strong>calcifies in 1-2 weeks</strong>.</p>" }
      ],
      remember: ["Appendix testis = vestigial nub on the anterosuperior testis.", "Gradual pain, tender upper-pole nodule, blue dot sign.", "Usually analgesics and rest; calcifies in 1-2 weeks."],
      check: [
        Q("Which sign is pathognomonic for torsion of the testicular appendix?", "Blue dot sign", ["Prehn sign", "Bell clapper deformity", "Absent cremasteric reflex"], "The necrotic appendage shows through the skin as a blue dot."),
        Q("How does appendix torsion pain usually start compared with testicular torsion?", "More gradually", ["More suddenly", "Without any pain", "Only in both testes"], "Only a small appendage is ischemic."),
        Q("What is the usual treatment of torsion of the testicular appendix?", "Analgesics and rest", ["Emergent orchiectomy", "IV antibiotics", "Manual detorsion"], "Surgery is not always necessary.")
      ],
      bank: [Q("Why doesn't torsion of the testicular appendix threaten the testis?", "Only a functionless remnant twists; the testis keeps its blood supply", ["The appendix always untwists", "It only happens in adults", "The cord is fixed"], "The appendage, not the cord, twists.")] },

    { id: "age-rule", title: "Scrotal and urethral infections: the age rule", goal: "For orchitis, epididymitis and prostatitis, age picks the bug and the drug: 35 or younger = gonorrhea/chlamydia, treat like an STI (ceftriaxone IM + doxycycline); over 35 = E. coli/pseudomonas, treat like a UTI (levofloxacin or TMP-SMX). Urethritis is an STI at any age. UTIs are uncommon in healthy young men, so a young man with dysuria has urethritis and an older one has prostatitis.",
      pages: [
        { title: "Two men, one symptom", fig: { type: "vs", a: ["Marcus, 24", "mid", ["Dysuria", "Urethral discharge", "New partner"]], b: ["Mr. Hale, 62", "mid", ["Dysuria + fever", "Perineal pain", "Weak stream"]] },
          html: "<p>Healthy young men rarely get bladder infections. Marcus most likely has <strong>urethritis</strong>; Mr. Hale most likely has <strong>prostatitis</strong>.</p>" },
        { title: "Age picks the bug", fig: { type: "grid", cols: ["Age", "Think", "Treat like"], rows: [["35 or younger", "Gonorrhea, chlamydia", "An STI"], ["Over 35", "E. coli, pseudomonas", "A UTI"]] },
          html: "<p>Under 35 the bug usually came from a partner; over 35 it came up from the bladder." + mn("Young = partner. Older = bladder.") + "</p>" },
        { title: "Age picks the drug", fig: { type: "vs", a: ["35 or younger", "mid", ["Ceftriaxone (Rocephin) IM once", "+ doxycycline (Vibramycin)"]], b: ["Over 35", "mid", ["Levofloxacin (Levaquin)", "OR TMP-SMX (Bactrim DS)"]] },
          html: "<p>The same pairs treat <strong>orchitis, epididymitis and prostatitis</strong>; urethritis always gets ceftriaxone + doxycycline. Septic patients are admitted for IV antibiotics.</p>" }
      ],
      remember: ["35 or younger: gonorrhea/chlamydia, ceftriaxone + doxycycline.", "Over 35: E. coli/pseudomonas, levofloxacin or Bactrim.", "Young man with dysuria = urethritis; older man = prostatitis."],
      check: [
        Q("A 26-year-old has epididymitis. Which treatment fits?", "Ceftriaxone IM plus doxycycline", ["Levofloxacin alone", "Nitrofurantoin", "No antibiotics"], "Men 35 or younger are treated for STI organisms."),
        Q("A 58-year-old has epididymitis. Which treatment fits?", "Levofloxacin or TMP-SMX", ["Ceftriaxone plus doxycycline", "Clotrimazole", "Phenylephrine"], "Men over 35 are treated for urinary organisms."),
        Q("A healthy 22-year-old man has dysuria. What is most likely?", "Urethritis", ["Prostatitis", "Simple cystitis", "Kidney stone"], "UTIs are uncommon in healthy young men.")
      ],
      bank: [Q("Which organisms cause orchitis in a 60-year-old?", "E. coli or pseudomonas", ["Gonorrhea or chlamydia", "Candida", "Trichomonas"], "Over 35, urinary organisms dominate.")] },

    { id: "fournier", title: "Abscess or Fournier's?", goal: "A scrotal abscess (usually from epididymitis or hair follicles) is a fluctuant, red, painful lump in a well, afebrile man: I&D plus an oral antibiotic. Fournier's gangrene is necrotizing fasciitis of the perineum and scrotum (aerobes + anaerobes) in diabetics, chronic Foley users and the immunocompromised: septic, pain out of proportion, bullae and crepitus. It needs early IV broad antibiotics and surgical debridement.",
      pages: [
        { title: "Two scrotal infections", fig: { type: "vs", a: ["Scrotal abscess", "mid", ["Fluctuant red lump", "Usually no fever", "Well-appearing"]], b: ["Fournier's gangrene", "bad", ["Septic", "Pain out of proportion", "Bullae, crepitus"]] },
          html: "<p>One is drained in the ER. The other is a race to the operating room.</p>" },
        { title: "Meet Mr. Ortiz", fig: { type: "monitor", bp: "84/50", hr: 124, uo: "low", extra: [["Temp", "39.4", "°C"], ["Glucose", "412", "mg/dL"]] },
          html: "<p>Diabetic, chronic Foley, perineal pain spreading from the belly, and the skin barely looks red. " + hy("Acutely ill + <strong>pain out of proportion to the exam</strong> = suspect Fournier's.") + "</p>" },
        { title: "Why it's so dangerous", fig: { type: "flow", steps: ["Aerobes + anaerobes", "Fascia dies", "Gas: crepitus", "Sepsis"], hi: 2 },
          html: "<p>The infection runs along the fascia under skin that looks deceptively mild. Anaerobes make gas you can feel as <strong>crepitus</strong>.</p>" },
        { title: "Treatment side by side", fig: { type: "vs", a: ["Abscess", "good", ["I&D under local", "Bactrim, doxycycline or clindamycin PO", "Sitz baths"]], b: ["Fournier's", "bad", ["IV carbapenem OR Zosyn + vanc + clinda", "Early surgical debridement", "IV fluids, CT"]] },
          html: "<p>Treat an abscess early so it never becomes Fournier's.</p>" }
      ],
      remember: ["Abscess: fluctuant, afebrile, I&D + oral antibiotic.", "Fournier's: necrotizing fasciitis; septic; pain out of proportion; crepitus.", "Fournier's: IV broad antibiotics + early debridement."],
      check: [
        Q("What is Fournier's gangrene?", "Necrotizing fasciitis of the perineum and scrotum", ["A twisted spermatic cord", "Fluid around the testis", "Dilated scrotal veins"], "It is a necrotizing soft tissue infection."),
        Q("What is the main ER treatment of a simple scrotal abscess?", "Incision and drainage plus an oral antibiotic", ["Emergent debridement in the OR", "Orchiopexy", "Observation"], "A local abscess is drained."),
        Q("Which pearl should make you suspect Fournier's gangrene?", "Pain out of proportion to the exam in an ill patient", ["A painless fluctuant lump", "A blue dot", "Relief with scrotal elevation"], "The fascia dies before the skin shows it.")
      ],
      bank: [Q("Which patient is at highest risk for Fournier's gangrene?", "A diabetic with a long-term Foley", ["A healthy teen athlete", "A newborn with a hydrocele", "A man with a varicocele"], "Diabetes and chronic catheters are listed risks.")] },

    { id: "paraphimosis", title: "Paraphimosis: the foreskin emergency", goal: "Paraphimosis is a retracted foreskin trapped behind the glans; swelling and venous engorgement can progress to arterial occlusion, necrosis and autoamputation. Reduce it emergently (squeeze the glans to shrink the edema, then pull the foreskin forward); with arterial compromise and no urologist, the ER provider incises the band. Phimosis is the opposite (can't retract) and is usually not an emergency.",
      pages: [
        { title: "Meet Mr. Bell", fig: { type: "patient", icon: "👴", name: "Mr. Bell, 74", line: "Foley placed 2 days ago. Now his glans is swollen and painful with a tight ring behind it.", chips: [["Shaft", "soft", "ok"], ["Glans", "swollen", "bad"]] },
          html: "<p>The foreskin was pulled back for the catheter and never returned forward." + std("Forgetting to reduce the foreskin after catheterization or an exam is a classic cause.") + "</p>" },
        { title: "Back vs forward", fig: { type: "vs", a: ["Paraphimosis", "bad", ["Foreskin stuck BEHIND the glans", "Emergency"]], b: ["Phimosis", "mid", ["Foreskin won't go BACK", "Usually elective"]] },
          html: "<p>Para = past the glans and stuck there. Phimosis = can't retract at all." + mn("PARA-phimosis: the foreskin went PAST and PARKED.") + "</p>" },
        { title: "Why it's an emergency", fig: { type: "flow", steps: ["Tight band", "Venous engorgement", "Edema worsens", "Arterial occlusion", "Necrosis"], hi: 4 },
          html: "<p>The more it swells, the tighter the band gets. " + hy("Requires <strong>emergent reduction</strong> or the glans can necrose and autoamputate.") + "</p>" },
        { title: "How to reduce it", fig: { type: "ladder", steps: [["Analgesia + urology", "emergent", "mid"], ["Squeeze the glans", "5 minutes, then pull the foreskin forward", "good"], ["Still stuck + arterial compromise", "local anesthetic, vertical incision of the band", "bad"]] },
          html: "<p>Once reduced, refer for <strong>circumcision</strong>.</p>" }
      ],
      remember: ["Paraphimosis = retracted foreskin stuck behind the glans.", "Untreated: necrosis and autoamputation.", "Squeeze, reduce; incise the band if arterial compromise; circumcision later."],
      check: [
        Q("What is paraphimosis?", "A retracted foreskin trapped behind the glans", ["A foreskin that won't retract", "Inflammation of the glans", "A hair wrapped around the penis"], "The foreskin is stuck behind the glans."),
        Q("Why is paraphimosis an emergency?", "It can cause necrosis and autoamputation", ["It always causes sepsis", "It ruptures the urethra", "It twists the testis"], "The band leads to arterial occlusion."),
        Q("What is the first step to reduce paraphimosis?", "Squeeze the glans to reduce the swelling", ["Pull the foreskin further back", "Apply steroid cream for weeks", "Inject phenylephrine"], "Less edema lets the foreskin slide forward.")
      ],
      bank: [Q("Which of these foreskin conditions is a true emergency?", "Paraphimosis", ["Phimosis in a 3-year-old", "Mild balanitis", "Posthitis"], "Paraphimosis threatens the blood supply of the glans.")] },

    { id: "lumps", title: "Painless scrotal swellings", goal: "Hydrocele = fluid in the tunica vaginalis: soft, painless, transilluminates (newborns: wait until age 1). Varicocele = dilated pampiniform veins, usually left, bag of worms, worse standing, lowers fertility. Spermatocele = cyst over 2 cm at the epididymal head, separate from the testis, doesn't affect fertility. Scrotal edema = pitting skin from heart failure or nephrotic syndrome. A firm mass inside the testis that doesn't transilluminate is a tumor.",
      pages: [
        { title: "Four painless lumps", fig: { type: "tiles", items: [["💧", "Hydrocele", "fluid around the testis"], ["🪱", "Varicocele", "bag of veins above"], ["🫧", "Spermatocele", "cyst at the epididymal head"], ["🎈", "Scrotal edema", "the skin itself"]] },
          html: "<p>Ask two questions: <strong>where</strong> is it, and <strong>does light pass through</strong>?</p>" },
        { title: "Hydrocele: it glows", fig: { type: "slide", deck: D, n: 85, alt: "Drawings of communicating and noncommunicating hydroceles" },
          html: "<p>Fluid between the layers of the tunica vaginalis. A <strong>communicating</strong> one connects to the abdomen through an open processus vaginalis (common in newborns, which usually resolve by age 1).</p>" },
        { title: "Varicocele: a bag of worms", fig: { type: "slide", deck: D, n: 92, alt: "Drawing of a varicocele above the testis" },
          html: "<p>Faulty valves let the veins above the testis dilate, usually on the <strong>left</strong>. Fuller standing, better lying down. It <strong>lowers fertility</strong>.</p>" },
        { title: "Sort them", fig: { type: "grid", cols: ["", "Where", "Light", "Fertility"], rows: [["Hydrocele", "Around the testis", "Glows", "-"], ["Varicocele", "Above, along the cord", "-", "Lowered"], ["Spermatocele", "Epididymal head", "-", "Not affected"], ["Scrotal edema", "Skin (pitting)", "-", "-"], ["Tumor", "Inside the testis", "Doesn't glow", "-"]] },
          html: "<p>A firm mass <strong>inside</strong> the testis that doesn't transilluminate is a tumor until proven otherwise.</p>" }
      ],
      remember: ["Hydrocele: fluid in the tunica vaginalis, transilluminates.", "Varicocele: left bag of worms, worse standing, lowers fertility.", "Spermatocele: over 2 cm epididymal head cyst; fertility fine. Edema: heart failure or nephrotic."],
      check: [
        Q("A painless scrotal swelling glows with a penlight. What is it?", "Hydrocele", ["Varicocele", "Testicular tumor", "Fournier's gangrene"], "Clear fluid transmits light."),
        Q("Which painless swelling decreases fertility?", "Varicocele", ["Spermatocele", "Scrotal edema", "Epididymal cyst"], "Pooled venous blood harms sperm production."),
        Q("A soft mass sits above and separate from the testis at the epididymal head. What is it?", "A spermatocele or epididymal cyst", ["A seminoma", "A varicocele", "A hernia"], "It is a cyst of the epididymal head.")
      ],
      bank: [Q("Which conditions usually cause scrotal edema?", "Heart failure or nephrotic syndrome", ["Gonorrhea or chlamydia", "Torsion", "Mumps"], "Systemic fluid overload swells the scrotum.")] },

    { id: "meatus", title: "Blood at the meatus = no Foley", goal: "Urethral rupture comes from trauma: posterior injuries with pelvic fractures, anterior injuries from straddle injuries, blows or instrumentation. Blood at the meatus, inability to void and perineal bruising are the clues; a posterior injury gives a boggy, high-riding prostate. A Foley is contraindicated until a retrograde urethrogram is done; drain with a suprapubic catheter and consult urology and trauma.",
      pages: [
        { title: "A crash", fig: { type: "body", pins: [["bones", "pelvic fracture", "bad"], ["genitals", "blood at the meatus", "bad"], ["bladder", "full, can't void", "mid"]] },
          html: "<p>A motorcyclist with a broken pelvis has <strong>blood at the urethral meatus</strong> and can't urinate.</p>" },
        { title: "Two places to tear", fig: { type: "vs", a: ["Anterior urethra", "mid", ["Straddle injuries, blows, instrumentation", "Can swell the scrotum"]], b: ["Posterior urethra", "bad", ["Pelvic fractures", "High-riding boggy prostate", "Often intra-abdominal injury"]] },
          html: "<p>The mechanism tells you where to look.</p>" },
        { title: "The rule", fig: { type: "flow", steps: ["Blood at meatus", "NO Foley", "Retrograde urethrogram", "Suprapubic catheter"], hi: 1 },
          html: "<p>A blind Foley can turn a partial tear into a complete one. " + hy("Retrograde urethrogram <strong>first</strong>; drain with a <strong>suprapubic</strong> catheter.") + "</p>" }
      ],
      remember: ["Blood at the meatus after trauma = urethral injury.", "No Foley before a retrograde urethrogram.", "Suprapubic catheter; urology and trauma."],
      check: [
        Q("What is the classic sign of urethral rupture?", "Blood at the urethral meatus", ["A blue dot", "A bag of worms", "Crepitus"], "A torn urethra bleeds at its opening."),
        Q("A trauma patient has blood at the meatus. What test comes before any Foley?", "Retrograde urethrogram", ["Bladder scan", "Scrotal ultrasound", "Urine culture"], "A Foley is contraindicated until the urethra is imaged."),
        Q("How is the bladder drained if the urethra is ruptured?", "Suprapubic catheter", ["Foley catheter", "Condom catheter", "Coudé catheter"], "A suprapubic tube bypasses the tear.")
      ],
      bank: [Q("Which injury causes a posterior urethral rupture?", "A pelvic fracture", ["A straddle injury", "A zipper", "Masturbation"], "Posterior urethral injuries come with pelvic fractures.")] },

    { id: "retention", title: "Can't pee: acute urinary retention", goal: "Acute urinary retention is a sudden, painful inability to pass urine, most often in elderly men with BPH (in the elderly it may show up as confusion). Confirm with a bladder scan (300 mL or more), place a urinary catheter promptly, then find the cause and check a UA, culture and BMP. Chronic retention is typically painless.",
      pages: [
        { title: "Meet Mr. Lin", fig: { type: "patient", icon: "👴", name: "Mr. Lin, 81", line: "BPH. Took a cold medicine for 3 days. Now confused and restless with lower belly pain.", chips: [["Bladder scan", "950 mL", "bad"], ["Mental status", "changed", "bad"]] },
          html: "<p>In the elderly, acute retention can look like <strong>delirium</strong>.</p>" },
        { title: "The usual cause", fig: { type: "slide", deck: D, n: 162, alt: "Normal flow vs restricted flow through an enlarged prostate" },
          html: "<p>An enlarged prostate squeezes the urethra. A decongestant (an alpha agonist) tightened it the rest of the way.</p>" },
        { title: "Drain first", fig: { type: "flow", steps: ["Bladder scan 300 mL or more", "Catheter now", "Then history + exam", "UA, culture, BMP"], hi: 1 },
          html: "<p>" + hy("Relieve the pain with a catheter <strong>first</strong>, then look for the cause.") + " Acute retention hurts; chronic retention typically doesn't.</p>" }
      ],
      remember: ["Most common cause: BPH in elderly men.", "Acute = painful; elderly may be confused.", "Bladder scan 300 mL or more → catheter first → UA, culture, BMP."],
      check: [
        Q("What is the most common cause of acute urinary retention?", "BPH", ["Anxiety", "Multiple sclerosis", "Kidney stones"], "Prostatic enlargement leads the list."),
        Q("What comes first for acute urinary retention?", "Placing a urinary catheter", ["A full history", "A CT scan", "A urology appointment"], "Relieve the discomfort, then find the cause."),
        Q("How does acute retention differ from chronic retention?", "Acute is painful; chronic is typically painless", ["Acute is painless", "Chronic is more painful", "Both are painless"], "Sudden distention hurts.")
      ],
      bank: [Q("What bladder scan volume supports retention in the deck?", "300 mL or more", ["50 mL or more", "100 mL or more", "Any volume"], "The deck uses 300 mL.")] },

    { id: "hernia", title: "Hernias: reducible or an emergency?", goal: "A hernia is an organ pushing through the wall that should contain it; most groin hernias are inguinal. A reducible hernia is soft and goes back: reduce and send for observation or elective surgery. An incarcerated hernia is firm, painful and stuck; a strangulated one has lost its blood supply (obstruction, toxic). Both need emergent surgery. Ultrasound checks the contents and blood flow.",
      pages: [
        { title: "Where hernias come out", fig: { type: "hernia", hi: "indirect" },
          html: "<p>The <strong>inguinal ligament</strong> is the dividing line: inguinal hernias above it, femoral hernias below it.</p>" },
        { title: "Three statuses", fig: { type: "ladder", steps: [["Reducible", "soft, goes back: elective", "good"], ["Incarcerated", "firm, painful, stuck: emergency", "bad"], ["Strangulated", "no blood flow, obstruction, toxic: emergency", "bad"]] },
          html: "<p>Strangulation is incarceration plus <strong>impaired blood flow</strong>." + hy("Incarcerated or strangulated = <strong>emergent surgery</strong>.") + "</p>" },
        { title: "Meet Mr. Ames", fig: { type: "patient", icon: "👨", name: "Mr. Ames, 66", line: "His groin bulge won't go back since this morning. Vomiting, belly distended.", chips: [["Reducible", "no", "bad"], ["Vomiting", "yes", "bad"]] },
          html: "<p>Firm, painful, irreducible, with obstruction symptoms: likely strangulated. Ultrasound for blood supply, and the surgeon now.</p>" }
      ],
      remember: ["Reducible: reduce, observation or elective surgery.", "Incarcerated: firm, painful, stuck.", "Strangulated: lost blood flow, obstruction; both need emergent surgery."],
      check: [
        Q("What separates a strangulated hernia from an incarcerated one?", "Impaired blood flow", ["Size", "Location", "Age of the patient"], "Strangulation adds ischemia to incarceration."),
        Q("What is the plan for a soft, easily reducible groin hernia?", "Reduce and arrange observation or elective surgery", ["Emergent surgery tonight", "IV antibiotics", "Leave it out"], "Reducible hernias are elective."),
        Q("A groin hernia is firm, painful and won't reduce. What is the plan?", "Emergent surgery", ["Discharge with a truss", "Elective repair in 2 months", "Antibiotics only"], "Incarcerated hernias are surgical emergencies.")
      ],
      bank: [Q("Which landmark separates inguinal from femoral hernias?", "The inguinal ligament", ["The umbilicus", "The iliac crest", "The rectus muscle"], "Femoral hernias lie below the ligament.")] },

    { id: "priapism", title: "Priapism: an erection that won't stop", goal: "Priapism is an erection lasting 4 hours or more, unrelated to desire: engorged corpora cavernosa. Causes: ED therapies, sickle cell disease, leukemia, trauma and other medications. Consult urology; aspirate the corpus cavernosum and inject an alpha agonist (for example phenylephrine); shunt surgery if that fails. Impotence is a frequent complication.",
      pages: [
        { title: "Meet Andre", fig: { type: "patient", icon: "🧑🏾", name: "Andre, 23", line: "Sickle cell disease. Painful erection for 6 hours, not related to arousal.", chips: [["Duration", "6 h", "bad"], ["Sickle cell", "yes", "bad"]] },
          html: "<p>Four hours or more = <strong>priapism</strong>. Sickled cells sludge in the corpora and the blood can't leave.</p>" },
        { title: "Why alpha agonists", fig: { type: "flow", steps: ["Blood trapped in corpora", "Aspirate it", "Inject alpha agonist", "Vessels constrict", "Detumescence"], hi: 2 },
          html: "<p>Ice packs usually fail. Draining the blood and constricting the vessels ends the erection; a <strong>shunt</strong> is the backup.</p>" },
        { title: "Causes to ask about", fig: { type: "tiles", items: [["💊", "ED therapies", ""], ["🩸", "Sickle cell", ""], ["🧬", "Leukemia", ""], ["🦴", "Trauma / spinal cord injury", ""]] },
          html: "<p>" + hy("Even with fast treatment, <strong>impotence is a frequent complication</strong>.") + "</p>" }
      ],
      remember: ["Priapism = erection 4 h or more without desire.", "Causes: ED drugs, sickle cell, leukemia, trauma.", "Aspirate + alpha agonist (phenylephrine); shunt if that fails; impotence is common."],
      check: [
        Q("How long must an erection last to be called priapism?", "4 hours or more", ["1 hour", "24 hours", "1 week"], "The deck defines it at 4 hours."),
        Q("Which disease is a classic cause of priapism?", "Sickle cell disease", ["Hemophilia", "Asthma", "Hypothyroidism"], "Sickled cells block outflow from the corpora."),
        Q("What is the key ER treatment of priapism?", "Aspiration of the corpus cavernosum with an alpha agonist injection", ["Sildenafil", "Ice packs alone", "Circumcision"], "Draining and constricting the vessels ends the erection.")
      ],
      bank: [Q("What is a frequent long-term complication of priapism?", "Impotence", ["Kidney stones", "Hydrocele", "Varicocele"], "Prolonged engorgement damages erectile tissue.")] }
  ] };

  /* =============================== TIER 2 · STANDARD DETAILS =============================== */
  T.units["t2|gu-emergencies"] = { chunks: [
    { id: "torsion-mgmt", title: "Torsion: pearls and the detorsion maneuver", goal: "Torsion pearls: absent cremasteric reflex; earlier milder episodes that resolved; half occur during sleep; pain can be only abdominal or inguinal; bimodal ages (infancy and adolescence). Ultrasound and emergent urology; orchiopexy fixes, orchiectomy removes an infarcted testis. While waiting, within the first hours, try 'open book' detorsion: if pain decreases keep turning (up to 3 rotations); if it increases, turn the other way.",
      pages: [
        { title: "The history that helps", fig: { type: "tiles", items: [["🔁", "Prior short episodes", "twist, untwist"], ["🛏️", "During sleep", "half of cases"], ["🤢", "Belly pain only", "examine the scrotum"], ["👶🧑", "Bimodal", "infants and teens"]] },
          html: "<p>A boy who 'just has belly pain' still gets a scrotal exam.</p>" },
        { title: "Open book detorsion", fig: { type: "flow", steps: ["First hours, waiting for urology", "Rotate the testis outward", "Pain better: keep going (up to 3 turns)", "Pain worse: turn the other way"], vertical: true },
          html: "<p>Like opening a book: most testes twist inward, so you rotate them outward." + std("Most torsions twist medially, so detorsion turns the testis laterally.") + " Detorsion buys time; the patient still goes to surgery.</p>" },
        { title: "Save it or remove it", fig: { type: "vs", a: ["Orchiopexy", "good", ["Untwist", "Fix the cord so it can't twist again"]], b: ["Orchiectomy", "bad", ["Testis infarcted", "Remove it"]] },
          html: "<p>Which one depends on how long it has been twisted.</p>" }
      ],
      remember: ["Absent cremasteric reflex; prior self-resolving episodes; half during sleep.", "Open book detorsion: pain better = right way; worse = other way.", "Orchiopexy saves and fixes; orchiectomy removes a dead testis."],
      check: [
        Q("During manual detorsion the pain increases. What should you do?", "Turn the testis in the opposite direction", ["Keep turning the same way", "Stop and discharge", "Give antibiotics"], "Increasing pain means you're twisting it tighter."),
        Q("A 14-year-old with torsion had two brief episodes of testicular pain last month. What were they?", "Intermittent torsion that untwisted", ["Mumps", "Varicocele", "Kidney stones"], "Prior self-resolving episodes are a torsion pearl."),
        Q("What does an orchiopexy accomplish?", "Untwists the testis and fixes the cord to prevent another torsion", ["Removes the testis", "Drains a hydrocele", "Ties off dilated veins"], "Fixation prevents recurrence.")
      ],
      bank: [Q("Why must a boy with lower abdominal pain have his scrotum examined?", "Torsion can present with abdominal or inguinal pain alone", ["Abdominal pain is always testicular", "To check for a varicocele", "It is never needed"], "Torsion is missed when the scrotum isn't examined.")] },

    { id: "epi-orchitis", title: "Epididymitis and orchitis pearls", goal: "Epididymitis is the most common cause of scrotal pain in adults: pain over hours, referred to the groin and lower abdomen, after instrumentation or UTI; tender epididymis felt separately; pyuria (a normal UA doesn't exclude it); Prehn sign. Always ultrasound to exclude torsion; check older men for retention; testicular tumors are most often misdiagnosed as epididymitis. Orchitis: mumps 4-7 days after parotitis; a boggy tender epididymis means bacterial (epididymo-orchitis). Febrile or septic: admit for IV antibiotics.",
      pages: [
        { title: "Meet Mr. Grant", fig: { type: "patient", icon: "👨‍🦳", name: "Mr. Grant, 66", line: "Cystoscopy last week. Left scrotal pain building over 8 hours, groin ache, mild fever.", chips: [["UA", "pyuria", "bad"], ["Prehn", "positive", "ok"]] },
          html: "<p>Recent instrumentation, pain over hours and pyuria: <strong>epididymitis</strong>. He is over 35, so <strong>levofloxacin or Bactrim</strong>.</p>" },
        { title: "Still get the ultrasound", fig: { type: "ladder", steps: [["Ultrasound", "exclude torsion first", "bad"], ["Older man?", "check for urinary retention", "mid"], ["Not getting better?", "think testicular tumor", "mid"]] },
          html: "<p>A positive Prehn sign (pain eases when you lift the scrotum) supports epididymitis but never excludes torsion.</p>" },
        { title: "Orchitis: viral or bacterial?", fig: { type: "vs", a: ["Mumps orchitis", "mid", ["Parotid swelling 4-7 days before", "Outbreak"]], b: ["Bacterial (epididymo-orchitis)", "mid", ["Large, boggy, tender epididymis", "Age rule antibiotics"]] },
          html: "<p>Both: scrotal elevation, analgesics, cold packs and rest.</p>" }
      ],
      remember: ["Epididymitis: most common adult scrotal pain; Prehn sign; ultrasound first.", "Normal UA doesn't exclude it; tumors get misdiagnosed as it.", "Mumps orchitis 4-7 days after parotitis; boggy epididymis = bacterial."],
      check: [
        Q("What is the most common cause of scrotal pain in adults?", "Epididymitis", ["Testicular torsion", "Varicocele", "Hernia"], "The deck names epididymitis."),
        Q("A man's urinalysis is normal. Does that exclude epididymitis?", "No", ["Yes, always", "Only if he is young", "Only if he is febrile"], "Absence of pyuria does not exclude the diagnosis."),
        Q("Which diagnosis is most often mislabeled as epididymitis?", "Testicular tumor", ["Varicocele", "Hydrocele", "Hernia"], "The deck warns tumors are most frequently diagnosed as epididymitis.")
      ],
      bank: [Q("When does mumps orchitis appear?", "4-7 days after the parotid swelling", ["Before the parotid swelling", "Months later", "Only in infants"], "Testicular swelling follows parotitis.")] },

    { id: "prostate-urethra", title: "Prostatitis and urethritis", goal: "Prostatitis: E. coli most common; risks include obstruction, catheters, anal intercourse, epididymitis, urethritis, phimosis. Perineal/low back/suprapubic pain, obstructive voiding, painful ejaculation, fever, tender boggy prostate. A clinical diagnosis (UA and culture may be negative); no vigorous DRE; STI tests in high-risk men. Most are outpatients; septic patients get IV piperacillin-tazobactam. Urethritis: gonorrhea and chlamydia, often together; men have dysuria + discharge; women dysuria + vaginal discharge (pyuria without bacteria suggests chlamydia). Swab, then ceftriaxone + doxycycline; failure = reinfection or superinfection.",
      pages: [
        { title: "Acute prostatitis", fig: { type: "slide", deck: D, n: 47, alt: "Drawing of a normal prostate and an inflamed prostate" },
          html: "<p>A hot, swollen, <strong>tender and boggy</strong> gland. Don't massage it: it hurts and can spread infection.</p>" },
        { title: "A clean UA doesn't save you", fig: { type: "labs", title: "Mr. Price, 54: fever, perineal pain", rows: [["Urinalysis", "negative", "ok", "can happen"], ["Urine culture", "no growth", "ok", "can happen"], ["Prostate", "tender, boggy", "hi", "the diagnosis"]] },
          html: "<p>Prostatitis is a <strong>clinical diagnosis</strong>. Over 35: levofloxacin or Bactrim; septic: admit for IV Zosyn.</p>" },
        { title: "Urethritis in men and women", fig: { type: "vs", a: ["Men", "mid", ["Dysuria + urethral discharge"]], b: ["Women", "mid", ["Dysuria + vaginal discharge", "Cervicitis; partner with urethritis", "Pyuria with no bacteria"]] },
          html: "<p>Swab for gonorrhea and chlamydia and treat both: <strong>ceftriaxone + doxycycline</strong>. If it doesn't clear, think <strong>reinfection</strong>.</p>" }
      ],
      remember: ["Prostatitis: E. coli; tender boggy prostate; clinical diagnosis; no vigorous DRE.", "Septic prostatitis: admit, IV Zosyn.", "Urethritis: GC/chlamydia; ceftriaxone + doxycycline; failure = reinfection."],
      check: [
        Q("Why is vigorous DRE avoided in acute prostatitis?", "It is painful and may spread infection", ["It causes priapism", "It ruptures the urethra", "It is never useful"], "The deck lists it as contraindicated."),
        Q("A woman has dysuria and pyuria with no bacteria, and her partner has urethritis. What should you suspect?", "Chlamydia", ["E. coli cystitis", "Candida", "A kidney stone"], "Pyuria without bacteria suggests chlamydia."),
        Q("A man still has urethritis symptoms after ceftriaxone and doxycycline. What does this suggest?", "Reinfection or superinfection", ["Testicular torsion", "Prostate cancer", "Drug allergy"], "A new or different organism explains failure.")
      ],
      bank: [Q("What is the usual disposition for acute prostatitis without sepsis?", "Outpatient treatment with PCP and urology follow-up", ["ICU admission", "Emergent surgery", "No follow-up"], "Most patients can be treated as outpatients.")] },

    { id: "fournier-mgmt", title: "Fournier's work-up and the abscess antibiotics", goal: "Scrotal abscess: local anesthesia and I&D, then one oral antibiotic (TMP-SMX, doxycycline or clindamycin); immunocompromised patients get IV antibiotics and admission; sitz baths at home. Fournier's: early IV antibiotics for aerobes and anaerobes (IV carbapenem OR piperacillin-tazobactam + vancomycin + clindamycin), early surgical drainage and debridement, aggressive IV fluids, CBC, CMP, lactate, blood cultures, UA and culture, CT abdomen/pelvis with IV contrast; consider hyperbaric oxygen.",
      pages: [
        { title: "The abscess plan", fig: { type: "flow", steps: ["Local anesthesia", "Incision + drainage", "Bactrim, doxy or clinda", "Sitz baths"], hi: 1 },
          html: "<p>Immunocompromised? <strong>IV antibiotics and admit</strong> for close monitoring.</p>" },
        { title: "The Fournier's checklist", fig: { type: "grid", cols: ["Step", "What"], rows: [["Antibiotics", "IV carbapenem OR Zosyn + vancomycin + clindamycin"], ["Surgery", "Early drainage and debridement"], ["Fluids", "Aggressive IV resuscitation"], ["Labs", "CBC, CMP, lactate, blood cultures, UA + culture"], ["Imaging", "CT abdomen/pelvis with IV contrast"], ["Consider", "Hyperbaric oxygen"]] },
          html: "<p>Antibiotics and surgery happen <strong>early</strong>; the labs and CT happen while you wait for the surgeon.</p>" }
      ],
      remember: ["Abscess: I&D + Bactrim, doxycycline or clindamycin; immunocompromised → IV + admit.", "Fournier's: IV carbapenem or Zosyn + vanc + clinda; early debridement.", "IV fluids, lactate, cultures, CT with contrast; consider hyperbaric oxygen."],
      check: [
        Q("Which antibiotic is a deck choice after draining a scrotal abscess?", "Doxycycline", ["Nitrofurantoin", "Phenazopyridine", "Fosfomycin"], "Bactrim, doxycycline or clindamycin cover skin flora."),
        Q("Why does the Fournier's regimen include clindamycin or a carbapenem?", "It must cover anaerobes as well as aerobes", ["It treats viruses", "It treats candida", "It lowers blood sugar"], "Fournier's is a mixed infection."),
        Q("Which imaging is ordered in Fournier's gangrene?", "CT abdomen/pelvis with IV contrast", ["Plain chest X-ray only", "Retrograde urethrogram", "Bladder scan"], "CT shows the spread of gas and infection.")
      ],
      bank: [Q("An immunocompromised man has a scrotal abscess. How is he managed?", "IV antibiotics and hospitalization", ["Oral antibiotics only", "Observation", "Topical cream"], "Immunocompromise calls for IV therapy and monitoring.")] },

    { id: "foreskin-tx", title: "Phimosis and balanitis: treat by cause", goal: "Phimosis (can't retract; boys under 6; normal until 4-5): treat infection, stretching, topical betamethasone, circumcision; never force it back. Balanitis (glans), posthitis (foreskin), balanoposthitis (both): poor hygiene most common, also over-washing, contact dermatitis, candida (elderly or immunosuppressed) and STIs. Don't retract; ask about diabetes/HIV; KOH, UA, urethral swab. Warm soaks plus: candida → clotrimazole or miconazole; bacterial → bacitracin; contact → hydrocortisone and avoid the irritant; mini straight cath for retention.",
      pages: [
        { title: "Phimosis", fig: { type: "ladder", steps: [["Is he under 4-5?", "probably normal: leave it", "good"], ["Infection?", "treat it", "mid"], ["Stretching + betamethasone cream", "weeks", "mid"], ["Still tight", "urology: circumcision", "bad"]] },
          html: "<p>Forcing a tight foreskin back is how paraphimosis happens.</p>" },
        { title: "Balanitis by cause", fig: { type: "grid", cols: ["Cause", "Clue", "Treatment"], rows: [["Candida", "KOH hyphae; diabetic, elderly", "Clotrimazole or miconazole"], ["Bacterial", "Cellulitis", "Bacitracin (oral/IV if severe)"], ["Contact dermatitis", "New soap or detergent", "Hydrocortisone + avoid it"], ["Any", "", "Warm soaks; hygiene teaching"]] },
          html: "<p>" + hy("Candida balanitis can be the first sign of <strong>undiagnosed diabetes or HIV</strong>.") + "</p>" },
        { title: "A child who won't pee", fig: { type: "patient", icon: "👦", name: "Leo, 4", line: "Red, swollen foreskin; won't urinate because it stings.", chips: [["Obstruction", "none", "good"]] },
          html: "<p>A <strong>warm bath</strong> helps him void. True retention: a mini straight catheter.</p>" }
      ],
      remember: ["Phimosis: normal until 4-5; steroid + stretching; circumcision; never force.", "Balanitis: candida → azole; bacterial → bacitracin; contact → hydrocortisone.", "Candida balanitis → screen for diabetes/HIV."],
      check: [
        Q("Which topical drug is used for phimosis?", "Betamethasone cream", ["Clotrimazole cream", "Bacitracin ointment", "Hydrocortisone 1%"], "A topical steroid loosens the tight foreskin."),
        Q("A KOH prep from an inflamed glans shows hyphae. Treatment?", "Clotrimazole or miconazole cream", ["Bacitracin", "Betamethasone", "Ceftriaxone"], "Hyphae mean candida."),
        Q("Balanitis started after a new detergent and KOH is negative. Treatment?", "Hydrocortisone cream and avoiding the detergent", ["Clotrimazole", "IV clindamycin", "Circumcision now"], "Contact dermatitis needs a mild steroid and avoidance.")
      ],
      bank: [Q("What is the most common cause of balanitis?", "Poor hygiene", ["Sickle cell disease", "Trauma", "Varicocele"], "Poor hygiene leads the list.")] },

    { id: "lump-mgmt", title: "Hydrocele, varicocele, spermatocele: who needs what", goal: "Hydrocele: communicating (patent processus vaginalis, peritoneal fluid) vs non-communicating (fluid from the tunica lining). Find the cause (reactive hydroceles resolve; some testicular tumors cause one); ultrasound; supportive under age 1; repair communicating hydroceles past age 1 and symptomatic idiopathic ones. Varicocele: right-sided or bilateral → look for IVC obstruction; young men (especially a smaller testis) → ligation or embolization; older man done having children → scrotal support and NSAIDs. Spermatocele: urology, excise only for discomfort.",
      pages: [
        { title: "Hydrocele decisions", fig: { type: "ladder", steps: [["Under 1 year", "supportive: most resolve", "good"], ["Communicating past 1 year", "surgical repair", "bad"], ["Adult, new", "ultrasound: reactive to a tumor?", "mid"]] },
          html: "<p>A reactive hydrocele goes away when its cause is treated.</p>" },
        { title: "The right-sided varicocele", fig: { type: "body", pins: [["kidneyL", "left renal vein", "ok"], ["groinR", "right varicocele", "bad"], ["groinL", "left varicocele (usual)", "good"]] },
          html: "<p>The left gonadal vein drains into the left renal vein; the <strong>right drains straight into the IVC</strong>. A right-sided or bilateral varicocele means: look for <strong>IVC obstruction</strong>." + std("The left gonadal vein drains into the left renal vein, part of why left varicoceles are common.") + "</p>" },
        { title: "Who gets varicocele surgery", fig: { type: "vs", a: ["Teen or young man", "bad", ["Especially a smaller testis", "Ligation or embolization"]], b: ["Older man, family complete", "good", ["Mild ache only", "Scrotal support + NSAIDs"]] },
          html: "<p>The reason to treat is <strong>fertility</strong>.</p>" }
      ],
      remember: ["Hydrocele: wait under 1 year; repair communicating past 1; adults need ultrasound.", "Right or bilateral varicocele → IVC obstruction.", "Young man + smaller testis → ligate/embolize; older man → support + NSAIDs."],
      check: [
        Q("A 15-month-old still has a communicating hydrocele. What next?", "Urology for surgical repair", ["Wait until age 5", "Needle aspiration", "Antibiotics"], "Communicating hydroceles past one year need repair."),
        Q("A right-sided varicocele should prompt a search for what?", "IVC obstruction", ["Mumps", "Testicular torsion", "Urethral rupture"], "The right gonadal vein drains into the IVC."),
        Q("A 16-year-old's varicocele side has a smaller testis. What is indicated?", "Surgical ligation or venous embolization", ["Scrotal support only", "Antibiotics", "Orchiectomy"], "Treatment protects fertility in young men.")
      ],
      bank: [Q("When is a spermatocele removed?", "When it causes discomfort", ["Always", "Never", "Only in children"], "Excision is for symptom relief.")] },

    { id: "strangle", title: "Hair tourniquet and zipper injury", goal: "Hair tourniquet: a hair, thread or penile ring constricts the penis; venous constriction → edema → arterial compromise → autoamputation. Inconsolable infants: always undress them. Edema can bury the hair (pressure or cold packs help). Release the constriction immediately without injuring structures (Nair can dissolve hair); urology. Zipper injury: usually boys, foreskin caught while unzipping; cut the median bar (penile block if needed); make sure the urethra is patent and the child can void; consider abuse.",
      pages: [
        { title: "Meet baby Ava's brother", fig: { type: "patient", icon: "👶", name: "Eli, 3 months", line: "Crying for hours, can't be settled. Swollen, dusky penis beyond a thin groove.", chips: [["Consolable", "no", "bad"]] },
          html: "<p>" + hy("Always <strong>undress an inconsolable infant</strong> and look for a tourniquet.") + "</p>" },
        { title: "Why a hair is dangerous", fig: { type: "flow", steps: ["Hair wraps", "Veins blocked", "Edema buries the hair", "Arteries blocked", "Autoamputation"], hi: 2 },
          html: "<p>Release it <strong>now</strong>. Cold packs or pressure shrink the swelling so you can find it; a depilatory like Nair can dissolve it (it may burn).</p>" },
        { title: "Zipper caught", fig: { type: "slide", deck: D, n: 120, alt: "Photos of foreskin caught in a zipper and the zipper bar being cut" },
          html: "<p>Cut the <strong>median bar</strong> and the teeth fall apart. Afterwards, make sure he can <strong>void</strong>.</p>" }
      ],
      remember: ["Inconsolable infant: undress and look for a hair tourniquet.", "Release immediately; Nair can dissolve hair.", "Zipper: cut the median bar; confirm he can void; consider abuse."],
      check: [
        Q("How does a penile hair tourniquet usually present in an infant?", "Inconsolable crying", ["Fever and rash", "Painless swelling", "Urethral discharge"], "Preverbal infants can only cry."),
        Q("Why can a hair tourniquet be hard to see?", "Edema can bury the hair under the skin", ["Hairs are always clear", "It is inside the urethra", "It dissolves"], "Swelling obscures the hair."),
        Q("What must you check after freeing a zipper injury?", "That the urethra is patent and the child can void", ["Sperm count", "Serum PSA", "Testicular Doppler"], "Injury or swelling can block urine flow.")
      ],
      bank: [Q("Which product can dissolve a hair tourniquet?", "Nair (a depilatory)", ["Bacitracin", "Clotrimazole", "Betamethasone"], "Depilatories dissolve hair, though they may burn.")] },

    { id: "trauma", title: "Penile fracture and straddle injury", goal: "Penile fracture: a tear of the tunica albuginea of the corpora cavernosa (weakest ventrally) during sex or masturbation; snap, pain, swollen, bruised, angulated shaft; clinical diagnosis; retrograde urethrogram if he can't void; emergent surgical repair. Straddle injury: blunt fall onto a bike, playground equipment or toilet seat; perineal/scrotal bruising, hematoma, swelling that can cause retention; examine carefully for hidden lacerations; pelvic X-rays; cold packs, elevation, rest, analgesics, catheter if unable to void.",
      pages: [
        { title: "The snap", fig: { type: "slide", deck: D, n: 127, alt: "Cross-section of the penis and a photo of a bruised, swollen penis" },
          html: "<p>The erect penis stretches the <strong>tunica albuginea</strong>; a forceful bend tears it with a <strong>snap</strong>. Patients may tell a creative story.</p>" },
        { title: "Fracture plan", fig: { type: "flow", steps: ["Clinical diagnosis", "Can't void? Retrograde urethrogram", "Emergent repair"], hi: 2 },
          html: "<p>Penile implants can break the same way.</p>" },
        { title: "Straddle injury", fig: { type: "patient", icon: "🚲", name: "Mia, 9", line: "Slipped off her bike pedal onto the bar. Vulvar bruising and swelling.", chips: [["Voiding", "yes", "good"]] },
          html: "<p>Look carefully: swelling can <strong>hide a laceration</strong>. Get <strong>pelvic X-rays</strong>. Then ice, elevation, rest and analgesics; catheterize if she can't void.</p>" }
      ],
      remember: ["Penile fracture: torn tunica albuginea; snap; swollen bent penis; emergent repair.", "Can't void → retrograde urethrogram.", "Straddle: careful exam, pelvic X-ray, ice/rest/analgesics, catheter if unable to void."],
      check: [
        Q("What tears in a penile fracture?", "The tunica albuginea of the corpora cavernosa", ["The urethra alone", "The suspensory ligament", "The testis"], "Penile fracture is a tunica tear."),
        Q("Which imaging is ordered after a perineal straddle injury?", "Pelvic X-rays", ["Head CT", "Echocardiogram", "Mammogram"], "Look for a pelvic fracture."),
        Q("What is the treatment of a penile fracture?", "Emergent surgical repair", ["Ice and rest", "Alpha agonist injection", "Observation for a week"], "The torn tunica must be repaired.")
      ],
      bank: [Q("Why must a swollen perineum be examined carefully after a straddle injury?", "Swelling can hide lacerations", ["To find a blue dot", "To check for mumps", "To feel a bag of worms"], "Lacerations can be obscured by swelling.")] },

    { id: "retention-causes", title: "Retention: the broad categories and drug causes", goal: "Causes of acute urinary retention by category: obstructive (BPH most common, stricture, bladder stones, urethral foreign body, post-op clots, extra-urinary: fecal impaction, pelvic or rectal abscess, pelvic mass, AAA), operative (epidural), neurogenic (MS, cauda equina, spinal cancer, Parkinson's), traumatic (urethral rupture, spinal cord or bladder injury), psychogenic (anxiety), infection (cystitis, HSV, abscess), childhood (posterior urethral valves, urethral atresia), pharmacologic (alpha and beta agonists, anticholinergics, antihistamines, antidepressants, antipsychotics, others, ecstasy).",
      pages: [
        { title: "Eight categories", fig: { type: "tiles", items: [["🚧", "Obstructive", "BPH #1, stricture, stones, clots, fecal impaction"], ["💉", "Operative", "epidural"], ["🧠", "Neurogenic", "MS, cauda equina, Parkinson's"], ["💥", "Traumatic", "urethral rupture, cord injury"], ["😰", "Psychogenic", "anxiety"], ["🦠", "Infection", "cystitis, HSV, abscess"], ["👶", "Childhood", "posterior urethral valves"], ["💊", "Pharmacologic", "next page"]] },
          html: "<p>" + mn("Obstructive, Operative, Neurogenic, Traumatic, Psychogenic, Infection, Childhood, Pharmacologic.") + "</p>" },
        { title: "Drugs that do it", fig: { type: "vs", a: ["Tighten the outlet", "bad", ["Alpha agonists: pseudoephedrine, phenylephrine, ephedrine"]], b: ["Weaken the squeeze", "bad", ["Anticholinergics, antihistamines", "Antidepressants, antipsychotics", "Beta agonists"]] },
          html: "<p>A cold medicine in a man with BPH is the classic set-up." + std("Alpha stimulation contracts the bladder neck and prostate; anticholinergics weaken the detrusor.") + "</p>" },
        { title: "Red flag: cauda equina", fig: { type: "body", pins: [["bones", "back pain", "mid"], ["bladder", "retention", "bad"], ["legs", "weakness, saddle numbness", "bad"]] },
          html: "<p>Retention with back pain and saddle anesthesia is <strong>neurogenic</strong>: don't just place a catheter and send him home.</p>" }
      ],
      remember: ["BPH is #1 (obstructive).", "Categories: obstructive, operative, neurogenic, traumatic, psychogenic, infection, childhood, pharmacologic.", "Drugs: alpha agonists, anticholinergics, antihistamines and more."],
      check: [
        Q("Fecal impaction causes retention by which mechanism?", "Obstructive (extra-urinary)", ["Neurogenic", "Psychogenic", "Pharmacologic"], "Stool compresses the outlet from outside."),
        Q("Which decongestant can trigger acute retention in a man with BPH?", "Pseudoephedrine", ["Saline spray", "Guaifenesin", "Acetaminophen"], "Alpha agonists tighten the bladder neck."),
        Q("Which is a childhood cause of urinary retention?", "Posterior urethral valves", ["BPH", "Epidural anesthesia", "Prostatitis"], "Congenital valves block the urethra in boys.")
      ],
      bank: [Q("Retention after surgery with an epidural falls into which category?", "Operative", ["Psychogenic", "Childhood", "Traumatic"], "The deck lists epidural anesthesia as operative.")] },

    { id: "hernia-types", title: "Direct, indirect, femoral", goal: "Indirect inguinal hernia: most common, all ages, starts at the internal ring above the inguinal ligament, often into the scrotum, touches the fingertip. Direct: men over 40, near the external ring, bulges forward, rarely into the scrotum, felt on the side of the finger. Femoral: least common, women more than men, below the inguinal ligament, never into the scrotum, canal empty. Hernias are worse with raised intra-abdominal pressure; differential includes lymphoma, hydrocele, varicocele and femoral aneurysm.",
      pages: [
        { title: "Indirect: down the canal", fig: { type: "hernia", hi: "indirect" },
          html: "<p>Through the <strong>internal ring</strong>, down the canal, often <strong>into the scrotum</strong>. Your fingertip meets it. The most common, at all ages.</p>" },
        { title: "Direct: straight out", fig: { type: "hernia", hi: "direct" },
          html: "<p>A weak floor near the <strong>external ring</strong> in <strong>men over 40</strong>. It pushes forward against the <strong>side of your finger</strong> and rarely reaches the scrotum.</p>" },
        { title: "Femoral: below the line", fig: { type: "hernia", hi: "femoral" },
          html: "<p><strong>Below the inguinal ligament</strong>, more in <strong>women</strong>, never into the scrotum; the inguinal canal is empty." + mn("Direct = Dad, dead ahead. Indirect = Into the canal. Femoral = Female, below the line.") + "</p>" }
      ],
      remember: ["Indirect: most common, internal ring, fingertip, into the scrotum.", "Direct: men over 40, external ring, side of the finger.", "Femoral: women, below the ligament, canal empty."],
      check: [
        Q("Which inguinal hernia is most common?", "Indirect", ["Direct", "Femoral", "Umbilical"], "Indirect hernias are the most common."),
        Q("A groin bulge touches the examiner's fingertip and extends into the scrotum. Which hernia?", "Indirect inguinal", ["Direct inguinal", "Femoral", "Incisional"], "It follows the inguinal canal."),
        Q("A woman has a bulge below the inguinal ligament with an empty canal. Which hernia?", "Femoral", ["Direct", "Indirect", "Umbilical"], "Femoral hernias are below the ligament.")
      ],
      bank: [Q("Which hernia is felt against the side of the finger in an older man?", "Direct inguinal", ["Indirect inguinal", "Femoral", "Umbilical"], "Direct hernias bulge forward.")] },

    { id: "foreign", title: "GU foreign bodies", goal: "Three categories, often brought in late from embarrassment. Genital piercings: infections (UTI, cellulitis, abscess, hepatitis B, C, D, sepsis), urethral rupture, skin tear, contact dermatitis, paraphimosis; remove and treat infection. Constrictive devices: vascular compromise (ulceration, necrosis), decreased sensation, urinary retention, priapism; remove and consult urology. Urethral foreign bodies: UTIs, urethral rupture, retention; X-rays, UA and culture, antibiotics, endoscopic removal by urology, retrograde urethrogram, psychiatric referral.",
      pages: [
        { title: "Three kinds", fig: { type: "tiles", items: [["💍", "Piercings", "infection, hepatitis, paraphimosis"], ["⭕", "Constrictive devices", "necrosis, retention, priapism"], ["📎", "Urethral objects", "UTI, rupture, retention"]] },
          html: "<p>Embarrassment delays care, so complications are often already present.</p>" },
        { title: "What to do", fig: { type: "grid", cols: ["Kind", "Do this"], rows: [["Piercing", "Remove; treat infection"], ["Constrictive device", "Remove; urology"], ["Urethral object", "X-ray, UA/culture, antibiotics, endoscopic removal, RUG, psych referral"]] },
          html: "<p>After any urethral object, a <strong>retrograde urethrogram</strong> checks for rupture.</p>" }
      ],
      remember: ["Piercings: infection (incl. hepatitis), paraphimosis; remove + treat.", "Rings: vascular compromise and retention; remove + urology.", "Urethral objects: X-ray, antibiotics, endoscopic removal, RUG, psych."],
      check: [
        Q("Which bloodborne infections can genital piercings spread?", "Hepatitis B, C and D", ["Mumps", "Malaria", "Measles"], "Unsterile piercing transmits hepatitis."),
        Q("What is the main danger of a stuck penile ring?", "Vascular compromise with necrosis", ["Kidney stones", "Hydrocele", "Hepatitis"], "The ring cuts off blood flow."),
        Q("How is a urethral foreign body usually removed?", "Endoscopically by urology", ["Pulled out blindly", "By open surgery always", "It is left to pass"], "Endoscopy limits further injury.")
      ],
      bank: [Q("Why do patients with GU foreign bodies often present late?", "Embarrassment", ["They have no symptoms", "Clinics refuse them", "They are always asleep"], "Patients delay until symptoms force them in.")] }
  ] };

  /* =============================== TIER 3 · THE WEEDS =============================== */
  T.units["t3|gu-emergencies"] = { chunks: [
    { id: "scrotal-weeds", title: "Scrotal details that show up as distractors", goal: "Torsion: average age 16-18, swelling of the spermatic cord on the affected side, up to 3 rotations during detorsion, detorsion attempted in the first 3 hours. Appendix torsion: boys 10-16, reactive hydrocele, urgent (not emergent) urology, necrotic appendages excised if found. Epididymitis: pain refers to the ipsilateral inguinal canal and lower quadrant, mimics appendicitis or diverticulitis; kidney stone pain refers to the testicle; treatment may last 1-3 months. Orchitis is unilateral most of the time and can be traumatic or autoimmune.",
      pages: [
        { title: "Numbers worth knowing", fig: { type: "grid", cols: ["Fact", "Value"], rows: [["Torsion average age", "16-18"], ["Appendix torsion age", "10-16"], ["Detorsion window", "first 3 hours"], ["Rotations", "up to 3"], ["Infarct", "about 6 hours"], ["Appendix calcifies", "1-2 weeks"], ["Mumps orchitis", "4-7 days after parotitis"], ["Epididymitis treatment", "may last 1-3 months"]] },
          html: "<p>These are the details the LOs make fair game: timing and ages, not percentages.</p>" },
        { title: "Pain that travels", fig: { type: "body", pins: [["groinL", "epididymitis refers here", "mid"], ["flankL", "stone pain refers to the testis", "mid"], ["genitals", "the actual problem?", "bad"]] },
          html: "<p>Epididymitis can feel like <strong>appendicitis or diverticulitis</strong>; a kidney stone can feel like a <strong>testicle</strong> problem.</p>" }
      ],
      remember: ["Detorsion in the first 3 hours, up to 3 rotations.", "Appendix torsion: urgent urology; calcifies in 1-2 weeks.", "Epididymitis mimics appendicitis; stones refer to the testis; treatment may last 1-3 months."],
      check: [
        Q("Within what window does the deck advise attempting manual detorsion?", "The first 3 hours", ["The first 3 days", "Only after 6 hours", "Never"], "Early detorsion can save the testis."),
        Q("How long can antibiotic treatment of epididymitis last?", "1-3 months", ["One dose", "24 hours", "Lifelong"], "The deck says treatment may last months."),
        Q("A man has testicular pain but a normal scrotal exam and flank pain. What else should you consider?", "A kidney stone with referred pain", ["Varicocele", "Hydrocele", "Phimosis"], "Kidney stone pain can refer to the testicle.")
      ],
      bank: [Q("How urgent is urology for torsion of the testicular appendix?", "Urgent, not emergent", ["Emergent, same as torsion", "Not needed", "Only after a month"], "The testis itself is not at risk.")] },

    { id: "prostate-weeds", title: "Prostatitis and urethritis follow-up details", goal: "Prostatitis organisms besides E. coli: pseudomonas, klebsiella, Enterobacter, Serratia, staph. Risk factors include intraprostatic ductal reflux and phimosis. STI testing (urethral swab or first-void urine) for men 35 or under or older men with high-risk sexual activity. Follow-up: PCP at 2 weeks for possible continued therapy; urology to ensure eradication and manage relapse. Differential: cystitis, BPH, overactive bladder. Urethritis: rarer causes mycoplasma, HSV, trichomonas; differential includes chemical irritation and excessive masturbation.",
      pages: [
        { title: "Who gets STI tests", fig: { type: "vs", a: ["Test for GC/chlamydia", "mid", ["35 or younger", "Older with high-risk sex"]], b: ["How", "mid", ["Urethral swab", "or first-void urine"]] },
          html: "<p>Age isn't the only filter: a 50-year-old with new partners still gets tested.</p>" },
        { title: "Follow-up timeline", fig: { type: "flow", steps: ["ER: start antibiotics", "PCP at 2 weeks", "Urology: eradication, relapse"], hi: 1 },
          html: "<p>Prostatitis can <strong>relapse</strong>, which is why urology follows these men.</p>" }
      ],
      remember: ["STI tests if 35 or under or high-risk sex.", "PCP at 2 weeks; urology to ensure eradication.", "Rare urethritis causes: mycoplasma, HSV, trichomonas."],
      check: [
        Q("When should a man with prostatitis see his PCP again?", "About 2 weeks", ["1 year", "Never", "6 months"], "The 2-week visit decides on continued therapy."),
        Q("Which 50-year-old with prostatitis needs gonorrhea and chlamydia testing?", "One with high-risk sexual activity", ["None over 35", "Only if febrile", "Only if diabetic"], "High-risk sex prompts STI diagnostics at any age."),
        Q("Which is a rarer cause of urethritis?", "Trichomonas", ["E. coli", "Klebsiella", "Staph aureus"], "Mycoplasma, HSV and trichomonas are the rarer causes.")
      ],
      bank: [Q("Why does a discharged prostatitis patient need urology follow-up?", "To ensure the infection is eradicated and manage relapse", ["To place a stent", "For circumcision", "For a vasectomy"], "Prostatitis can relapse.")] },

    { id: "foreskin-weeds", title: "Foreskin and balanitis details", goal: "Paraphimosis happens in uncircumcised or partially circumcised men; its differential includes phimosis, balanitis, hair tourniquet, contact dermatitis and urticaria. Phimosis causes: congenital adhesions, infection from poor hygiene, inflammation; features include irritation or bleeding from the preputial orifice. Balanitis is most common among African American and Hispanic males, directly related to circumcision rates; candida accounts for a share of cases in the elderly or immunosuppressed; STIs in teens and young adults; evolves over 3-7 days; lesions may be ulcerated or scaly; differential includes psoriasis, eczema, carcinoma, reactive arthritis and fixed drug eruption; check inguinal lymph nodes.",
      pages: [
        { title: "Balanitis look-alikes", fig: { type: "tiles", items: [["🧴", "Psoriasis / eczema", ""], ["🎗️", "Carcinoma", ""], ["🦵", "Reactive arthritis", ""], ["💊", "Fixed drug eruption", ""]] },
          html: "<p>A glans rash that won't settle with treatment needs a second look.</p>" },
        { title: "Who gets it", fig: { type: "grid", cols: ["Cause", "Typical patient"], rows: [["Poor hygiene", "Uncircumcised, any age"], ["Over-washing / soaps", "Anyone"], ["Candida", "Elderly or immunosuppressed"], ["STIs", "Teens and young adults"]] },
          html: "<p>Rates track with circumcision rates.</p>" }
      ],
      remember: ["Balanitis evolves over 3-7 days; lesions ulcerated or scaly.", "Look-alikes: psoriasis, eczema, carcinoma, reactive arthritis, fixed drug eruption.", "Check inguinal nodes; candida in elderly or immunosuppressed; STIs in the young."],
      check: [
        Q("Over what time does balanitis usually evolve?", "3 to 7 days", ["Minutes", "Several months", "Exactly 24 hours"], "The deck says it evolves over 3-7 days."),
        Q("Which is on the differential for balanitis?", "Reactive arthritis", ["Testicular torsion", "Varicocele", "Inguinal hernia"], "Reactive arthritis can cause a glans rash."),
        Q("Which exam step is part of the balanitis work-up?", "Checking for inguinal lymphadenopathy", ["Cremasteric reflex", "Transillumination", "Prehn sign"], "The deck lists checking inguinal nodes.")
      ],
      bank: [Q("Which population is most affected by STI-related balanitis?", "Adolescents and young adults", ["Infants", "The elderly", "Only women"], "STIs drive balanitis in the young.")] },

    { id: "lump-weeds", title: "Scrotal swelling details", goal: "Hydrocele differential: epididymitis, orchitis, tumor, trauma, hernia, CHF, lymphedema; hydroceles usually develop gradually. Varicocele first appears at puberty and may enlarge. Spermatocele may contain nonviable sperm; 2 cm or less = epididymal cyst; a firm mass needs ultrasound for epididymal cystadenoma. Scrotal edema can feel tight; ultrasound to check the testes; differential includes lymphedema, allergic reaction and anasarca.",
      pages: [
        { title: "The 2 cm line", fig: { type: "meter", label: "Cyst at the epididymal head", value: 3, pin: "3 cm", unit: "cm", max: 5, bands: [[2, "Epididymal cyst", "ok"], [5, "Spermatocele", "mid", true]] },
          html: "<p>2 cm or less is an <strong>epididymal cyst</strong>; over 2 cm is a <strong>spermatocele</strong>. Neither affects fertility.</p>" },
        { title: "When to image", fig: { type: "ladder", steps: [["Firm epididymal mass", "ultrasound: cystadenoma?", "mid"], ["Scrotal edema", "ultrasound the testes", "mid"], ["New adult hydrocele", "ultrasound: tumor?", "bad"]] },
          html: "<p>Swelling can hide what's underneath.</p>" }
      ],
      remember: ["2 cm or less = epididymal cyst; over 2 cm = spermatocele.", "Firm epididymal mass → ultrasound for cystadenoma.", "Varicocele appears at puberty and may enlarge."],
      check: [
        Q("A 1.5 cm cyst at the epididymal head is called what?", "Epididymal cyst", ["Spermatocele", "Hydrocele", "Varicocele"], "2 cm or less is an epididymal cyst."),
        Q("A firm epididymal mass needs an ultrasound to rule out what?", "Epididymal cystadenoma", ["Varicocele", "Mumps", "Hernia"], "A firm mass may be a cystadenoma."),
        Q("When does a varicocele usually first appear?", "At puberty", ["At birth", "After age 60", "Only after vasectomy"], "The deck says varicoceles first appear at puberty.")
      ],
      bank: [Q("What may a spermatocele contain?", "Nonviable sperm", ["Peritoneal fluid", "Blood clots", "Pus"], "It is a cyst of the sperm-carrying epididymis.")] },

    { id: "trauma-weeds", title: "Trauma details", goal: "Penile fracture: the tunica is weakest ventrally; X-ray can show tunica disruption; patients may concoct or truncate stories; implants break similarly; differential includes penile trauma without fracture, urethral injury, Peyronie's, priapism, foreign bodies. Urethral rupture: anterior injuries can present late with local infection or sepsis; anterior tears can swell the scrotum; posterior injuries are often with intra-abdominal injury; consult urology AND trauma. Straddle: scrotum can be contused or crushed; differential bladder and kidney rupture.",
      pages: [
        { title: "Anterior vs posterior again", fig: { type: "tract", sex: "m", hi: ["urethra", "prostate"] },
          html: "<p>The <strong>posterior</strong> urethra runs through the prostate and pelvic floor, so pelvic fractures tear it; the <strong>anterior</strong> urethra runs through the penis and perineum, so falls and blows tear it." + std("Posterior = prostatic and membranous urethra; anterior = bulbar and penile urethra.") + "</p>" },
        { title: "The late anterior injury", fig: { type: "flow", steps: ["Missed anterior tear", "Urine leaks", "Local infection", "Sepsis"], hi: 3 },
          html: "<p>Anterior injuries can present <strong>late</strong> with infection or sepsis.</p>" }
      ],
      remember: ["Tunica weakest ventrally; stories may be made up; implants can break.", "Anterior tears: scrotal swelling, late infection; posterior: intra-abdominal injury.", "Consult urology and trauma for urethral rupture."],
      check: [
        Q("Where is the tunica albuginea weakest?", "Ventrally", ["Dorsally", "At the glans", "At the base only"], "The deck says the ventral portion is weakest."),
        Q("How can a missed anterior urethral injury present later?", "With local infection or sepsis", ["With a varicocele", "With priapism only", "With a hydrocele"], "Leaking urine gets infected."),
        Q("Which injuries often accompany posterior urethral rupture?", "Intra-abdominal injuries", ["Scrotal abscess", "Phimosis", "Spermatocele"], "The force that breaks the pelvis injures abdominal organs.")
      ],
      bank: [Q("Which condition causes penile curvature but is not an acute fracture?", "Peyronie's disease", ["Urethral rupture", "Straddle injury", "Priapism"], "Peyronie's is on the fracture differential.")] },

    { id: "priapism-weeds", title: "Priapism and hematospermia details", goal: "Priapism can also involve the glans and corpus spongiosum; patients often present hours to days after onset; the alpha agonist options are terbutaline, pseudoephedrine, phenylephrine or epinephrine; ice packs frequently fail; urinary retention often accompanies it; differential: penile fracture, urethral rupture, urinary retention. Hematospermia: anxiety-producing; most men come after the second episode; ask about procedures, cancer and anticoagulants; dysuria or discharge suggest infection; urology may do semen analysis, cystoscopy, contrast studies, transrectal ultrasound and biopsies.",
      pages: [
        { title: "The drug list", fig: { type: "tiles", items: [["💉", "Phenylephrine", "alpha agonist"], ["💉", "Epinephrine", ""], ["💊", "Pseudoephedrine (Sudafed)", ""], ["💊", "Terbutaline", ""]] },
          html: "<p>Given with <strong>aspiration of the corpus cavernosum</strong>; a <strong>shunt</strong> if they fail.</p>" },
        { title: "Hematospermia work-up", fig: { type: "ladder", steps: [["ER", "UA, culture, STI panel", "good"], ["Treat", "any infection", "good"], ["Urology", "semen analysis, cystoscopy, TRUS, biopsies", "mid"]] },
          html: "<p>Most men come in after the <strong>second</strong> episode. Persistent = cancer work-up.</p>" }
      ],
      remember: ["Alpha agonists: terbutaline, pseudoephedrine, phenylephrine, epinephrine.", "Priapism often presents hours to days late; retention common.", "Hematospermia: after the second episode; ask about anticoagulants; urology work-up."],
      check: [
        Q("Which is one of the deck's alpha agonist options for priapism?", "Epinephrine", ["Sildenafil", "Alprostadil", "Propranolol"], "Terbutaline, pseudoephedrine, phenylephrine or epinephrine."),
        Q("When do most men seek care for hematospermia?", "After the second episode", ["After the first drop", "Never", "After ten episodes"], "The deck says most come after the second episode."),
        Q("Which medication history matters most in hematospermia?", "Anticoagulant use", ["Statins", "Antacids", "Vitamins"], "Anticoagulants raise bleeding risk.")
      ],
      bank: [Q("Besides the corpora cavernosa, what else can priapism involve?", "The glans and corpus spongiosum", ["The testes", "The epididymis", "The bladder"], "The deck says it can also involve the glans and spongiosum.")] },

    { id: "retention-weeds", title: "Retention: disposition details", goal: "After catheterizing acute retention: discharge home with the catheter attached to a leg bag, teach catheter care, urology in 3-7 days for catheter removal; UA and culture plus a BMP for electrolytes or renal insufficiency. Differential: BPH, UTI, STI, testicular torsion, urethritis. Catheters: urethral Foley (balloon port marked with inflation volume), 3-way Foley (irrigation for clots after surgery), suprapubic catheter (bypasses the urethra).",
      pages: [
        { title: "Three catheters", fig: { type: "tiles", items: [["🧷", "Urethral Foley", "standard drainage"], ["🚿", "3-way Foley", "irrigates clots"], ["🕳️", "Suprapubic", "urethra injured"]] },
          html: "<p>Post-surgery clots causing retention: a <strong>3-way</strong> catheter lets you irrigate.</p>" },
        { title: "Going home", fig: { type: "flow", steps: ["Catheter placed", "UA, culture, BMP", "Leg bag + teaching", "Urology in 3-7 days"], hi: 3 },
          html: "<p>Urology removes the catheter and treats the cause (usually BPH).</p>" }
      ],
      remember: ["Home with a leg bag; urology in 3-7 days.", "UA, culture, BMP after placement.", "3-way for clots; suprapubic if the urethra is injured."],
      check: [
        Q("How is a patient usually sent home after catheterization for retention?", "With the catheter attached to a leg bag", ["With the catheter removed", "Admitted to the ICU", "With a suprapubic tube always"], "Most go home with the catheter."),
        Q("Which catheter is used to irrigate clots after prostate or bladder surgery?", "A 3-way Foley", ["A condom catheter", "A straight cath", "A nephrostomy"], "The third port carries irrigation."),
        Q("Why is a BMP sent after relieving acute retention?", "To check electrolytes and renal function", ["To measure PSA", "To find a hernia", "To test for mumps"], "Back pressure can injure the kidneys.")
      ],
      bank: [Q("Which is on the acute retention differential in the deck?", "Testicular torsion", ["Varicocele", "Spermatocele", "Hydrocele"], "Torsion can present with urinary symptoms and pain.")] },

    { id: "ddx", title: "Differentials: who's on whose list", goal: "Every condition comes with a differential. Torsion: epididymitis, appendix torsion, trauma, orchitis, hydrocele, spermatocele, varicocele, hernia, tumor. Abscess/Fournier's: each other, cellulitis, heart-failure edema, lymphatic obstruction, allergic reaction, epididymo-orchitis, torsion. Orchitis/epididymitis: torsion, appendix torsion, testicular cancer. Paraphimosis: phimosis, balanitis, hair tourniquet, contact dermatitis, urticaria. Hair tourniquet: trauma, insect bites, allergy, dermatitis, abscess, balanitis, paraphimosis. Hernia: lymphoma, hydrocele, varicocele, femoral aneurysm.",
      pages: [
        { title: "The scrotal pain list", fig: { type: "tiles", items: [["🌀", "Torsion", "never miss"], ["🔥", "Epididymitis / orchitis", ""], ["🫘", "Appendix torsion", ""], ["🎗️", "Tumor", ""], ["🕳️", "Hernia", ""], ["💧", "Hydrocele etc.", ""]] },
          html: "<p>Torsion sits on almost every scrotal list, which is why ultrasound comes first.</p>" },
        { title: "Band around the penis", fig: { type: "tiles", items: [["⭕", "Paraphimosis", ""], ["🪢", "Hair tourniquet", ""], ["💍", "Constrictive device", ""], ["🔴", "Balanitis", ""]] },
          html: "<p>Each causes swelling beyond a tight band; look closely for a hair.</p>" },
        { title: "Groin bulge", fig: { type: "tiles", items: [["🕳️", "Hernia", ""], ["🧬", "Lymphoma (nodes)", ""], ["💧", "Hydrocele", ""], ["🫀", "Femoral aneurysm", "pulsatile"]] },
          html: "<p>A <strong>pulsatile</strong> groin mass is an aneurysm until proven otherwise." + std("Never incise a pulsatile groin mass.") + "</p>" }
      ],
      remember: ["Torsion is on every scrotal pain list.", "Paraphimosis ↔ hair tourniquet ↔ balanitis.", "Hernia differential: lymphoma, hydrocele, varicocele, femoral aneurysm."],
      check: [
        Q("Which vascular problem is on the groin hernia differential?", "Femoral aneurysm", ["DVT", "Varicose veins of the leg", "Raynaud's"], "A pulsatile groin mass can be an aneurysm."),
        Q("Which is on the paraphimosis differential?", "Hair tourniquet", ["Varicocele", "Spermatocele", "Prostatitis"], "Both cause a constricting band."),
        Q("Which malignancy is on the orchitis and epididymitis differential?", "Testicular cancer", ["Bladder cancer", "Kidney cancer", "Melanoma"], "A tumor can mimic an inflamed testis.")
      ],
      bank: [Q("Which cardiac condition is on the scrotal abscess differential?", "Edema due to heart failure", ["Atrial fibrillation", "Aortic stenosis", "Pericarditis"], "Heart failure can swell the scrotum.")] }
  ] };
})();
