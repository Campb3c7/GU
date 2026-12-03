/* Brain maps: GU Emergencies (Marriott), 187 slides. Facts are from the deck; anything else is marked (standard teaching).
   No doses or statistics. Map ids and box positions are progress keys: add boxes at the END of a kids list. */
(function () {
  "use strict";
  var N = BrainMaps.N;

  BrainMaps.lecture("gu-nephrology", {
    id: "gu-emergencies",
    title: "GU Emergencies",
    short: "GU Emergencies",
    by: "Marriott",
    slides: 187,
    maps: [

      /* ------------------------------------------------------------ whole lecture */
      {
        id: "big", title: "The whole lecture on one page", icon: "🧠", lo: ["All LOs"], layout: "spine",
        ask: "Where is the problem (scrotum, foreskin, penis, urethra, bladder, groin), and which ones can't wait?",
        center: "GU emergencies", centerI: "🚑", centerS: "2",
        centerD: "Every condition is taught the same way: pathophysiology, clinical features, clinical pearls, differential, ER treatment. The big sort is: which ones cost tissue by the hour (torsion, Fournier's, paraphimosis, tourniquet, priapism, strangulated hernia)?",
        branches: [
          N("Painful scrotum: twist", { i: "🌀", col: "red", go: "torsion", l: ["testicular torsion", "appendix torsion"], s: "3-16" }),
          N("Scrotal infection", { i: "🔥", col: "orange", go: "infect", l: ["scrotal abscess", "Fournier's gangrene"], s: "17-30" }),
          N("The age rule infections", { i: "🎂", col: "violet", go: "age", l: ["orchitis", "epididymitis", "prostatitis", "urethritis"], s: "31-58" }),
          N("Sort the acute scrotum", { i: "🧭", col: "gold", go: "acute", s: "6-44" }),
          N("Foreskin", { i: "⭕", col: "pink", go: "foreskin", l: ["paraphimosis", "phimosis", "balanitis"], s: "59-81" }),
          N("Painless scrotal lumps", { i: "🫧", col: "teal", go: "lumps", l: ["hydrocele", "varicocele", "spermatocele", "scrotal edema"], s: "82-110" }),
          N("Things that strangle", { i: "🪢", col: "blue", go: "strangle", l: ["hair tourniquet", "zipper", "rings"], s: "111-124, 175" }),
          N("Trauma", { i: "💥", col: "red", go: "trauma", l: ["penile fracture", "urethral rupture", "straddle"], s: "125-145" }),
          N("Priapism + hematospermia", { i: "🍆", col: "violet", go: "priapism", s: "146-159" }),
          N("Can't pee", { i: "🚱", col: "blue", go: "retention", s: "160-171" }),
          N("Foreign bodies", { i: "📎", col: "gray", go: "foreign", s: "172-176" }),
          N("Hernias", { i: "🕳️", col: "green", go: "hernia", s: "177-187" })
        ]
      },

      /* ------------------------------------------------------------ LO 1 */
      {
        id: "torsion", title: "Testicular torsion vs torsion of the appendix", icon: "🌀", lo: ["LO 1"], layout: "tree",
        ask: "Both twist. Which one loses the testis, and how do you tell them apart at the bedside?",
        tree: N("Something twisted in the scrotum", { i: "🌀", s: "3, 10" }, [
          N("Testicular torsion", { a: "the whole testis", col: "red", s: "4-9" }, [
            N("Lower pole poorly fixed to the tunica vaginalis", { a: "because", d: "The testis hangs free (bell clapper) and can spin on its cord.", s: "4, 6" }, [
              N("Cord twists: veins blocked, then arteries", { a: "so", k: "bad", d: "Venous outflow obstruction plus reduced arterial inflow cause ischemia.", s: "4" }, [
                N("Infarct in about 6 hours", { a: "clock", k: "num", d: "Time is testis.", s: "9" })
              ])
            ]),
            N("Teen, sudden one-sided pain, vomiting", { a: "looks like", d: "Average age 16-18; bimodal (infancy and adolescence). Half during sleep. Pain may be only abdominal or inguinal.", s: "6-7" }, [
              N("No cremasteric reflex; horizontal testis", { a: "exam", k: "key", s: "6-7" })
            ]),
            N("Ultrasound + emergent urology", { a: "now", k: "good", d: "Orchiopexy (detorse + fix) or orchiectomy if infarcted. While waiting, in the first 3 hours: 'open book' detorsion; pain better = right way, pain worse = turn the other way.", s: "9" })
          ]),
          N("Torsion of the testicular appendix", { a: "just a remnant", col: "green", s: "11-16" }, [
            N("Vestigial nub on the anterosuperior testis", { a: "what", d: "No function; its stalk twists and it necroses.", s: "11-12" }),
            N("Boys 10-16, more gradual pain", { a: "looks like", d: "Early a firm, tender upper-pole nodule; later generalized edema; reactive hydrocele.", s: "13" }, [
              N("Blue dot sign", { a: "pathognomonic", k: "key", d: "The necrotic nodule shows through stretched skin or on transillumination.", s: "14" })
            ]),
            N("Rest + analgesics", { a: "treat", k: "good", d: "Ultrasound and urgent urology; surgery often unnecessary; calcifies in 1-2 weeks.", s: "16" })
          ])
        ])
      },

      /* ------------------------------------------------------------ LO 1-3 approach */
      {
        id: "acute", title: "Sorting the acute scrotum", icon: "🧭", lo: ["LO 1", "LO 2", "LO 3"], layout: "tree",
        ask: "A young man has a painful scrotum. Which clues push you toward torsion, appendix torsion, epididymitis, orchitis or Fournier's?",
        tree: N("Painful scrotum", { i: "😣", d: "Torsion is the one you can't miss: when in doubt, ultrasound and urology.", s: "8, 15, 43" }, [
          N("Sudden, vomiting, no cremasteric reflex", { a: "if", col: "red", k: "bad", s: "6-7" }, [
            N("Testicular torsion", { a: "think", go: "torsion", k: "key", s: "9" })
          ]),
          N("Gradual, upper-pole nodule, blue dot", { a: "if", col: "green", s: "13-14" }, [
            N("Appendix torsion", { a: "think", go: "torsion", s: "16" })
          ]),
          N("Over hours, tender epididymis, Prehn +, pyuria", { a: "if", col: "violet", s: "41-42" }, [
            N("Epididymitis (still ultrasound first)", { a: "think", go: "age", k: "key", d: "The most common cause of scrotal pain in adults; ultrasound to exclude torsion first.", s: "39, 42" })
          ]),
          N("Parotid swelling days before", { a: "if", col: "teal", s: "35" }, [
            N("Mumps orchitis", { a: "think", go: "age", s: "32-34" })
          ]),
          N("Toxic, crepitus, pain out of proportion", { a: "if", col: "orange", k: "bad", s: "27-28" }, [
            N("Fournier's gangrene", { a: "think", go: "infect", k: "key", s: "30" })
          ])
        ])
      },

      /* ------------------------------------------------------------ LO 2 */
      {
        id: "infect", title: "Scrotal abscess vs Fournier's gangrene", icon: "🔥", lo: ["LO 2"], layout: "tree",
        ask: "When is a scrotal infection a quick I&D, and when is it a race to the operating room?",
        tree: N("Infected scrotum", { i: "🔥" }, [
          N("Scrotal abscess", { a: "local", col: "orange", s: "18-23" }, [
            N("From epididymitis or hair follicles", { a: "source", d: "Also extravasated infected urine. Staph/strep from skin; gonorrhea, chlamydia, E. coli from the urethra.", s: "18" }),
            N("Fluctuant, red, painful, NO fever", { a: "looks", s: "20" }),
            N("I&D + oral antibiotic", { a: "treat", k: "good", l: ["TMP-SMX (Bactrim)", "doxycycline", "clindamycin"], d: "Immunocompromised: IV and admit. Home: sitz baths. Treat early so it doesn't become Fournier's.", s: "21, 23" }, [
              N("Untreated → Fournier's", { a: "or else", k: "bad", s: "21" })
            ])
          ]),
          N("Fournier's gangrene", { a: "necrotizing", col: "red", s: "25-30" }, [
            N("Necrotizing fasciitis, aerobes + anaerobes", { a: "what", s: "25" }),
            N("Diabetes, chronic Foley, urethral trauma, immunocompromise, IVDU", { a: "who", s: "25" }),
            N("Abdominal pain → perineum; sepsis; bullae; crepitus", { a: "looks", k: "bad", d: "Pain out of proportion to the exam in an ill patient = suspect it. Rarely painless.", s: "27-28" }),
            N("IV antibiotics + early debridement", { a: "treat", k: "good", d: "IV carbapenem OR Zosyn + vancomycin + clindamycin; aggressive fluids; CBC, CMP, lactate, cultures, UA; CT abdomen/pelvis with contrast; consider hyperbaric oxygen.", s: "30" })
          ])
        ])
      },

      /* ------------------------------------------------------------ LO 3 */
      {
        id: "age", title: "Orchitis, epididymitis, prostatitis, urethritis: the age rule", icon: "🎂", lo: ["LO 3"], layout: "tree",
        ask: "How does the patient's age pick both the bug and the antibiotic?",
        tree: N("GU infection in a man", { i: "🦠" }, [
          N("35 or younger", { a: "if", col: "violet", s: "32, 39, 56" }, [
            N("Gonorrhea + chlamydia", { a: "bugs", d: "Treat like an STI.", s: "32, 39, 53" }, [
              N("Ceftriaxone IM + doxycycline", { a: "drugs", k: "good", s: "37, 44, 51, 58" })
            ]),
            N("Dysuria in a young man = urethritis", { a: "pearl", k: "key", d: "UTIs are uncommon in healthy young men.", s: "56" })
          ]),
          N("Over 35", { a: "if", col: "blue", s: "32, 39, 56" }, [
            N("E. coli + pseudomonas", { a: "bugs", d: "Treat like a UTI.", s: "32, 39, 46" }, [
              N("Levofloxacin OR TMP-SMX (Bactrim DS)", { a: "drugs", k: "good", s: "37, 44, 51" })
            ]),
            N("Dysuria + fever in an older man = prostatitis", { a: "pearl", k: "key", s: "56" })
          ]),
          N("Each one's own pearls", { a: "plus", col: "gold", rail: true }, [
            N("Orchitis: mumps 4-7 days after parotitis; boggy epididymis = bacterial", { s: "34-35" }),
            N("Epididymitis: Prehn sign; ultrasound first; tumors get misdiagnosed as it; febrile → IV", { s: "42, 44" }),
            N("Prostatitis: tender boggy prostate; UA can be negative; no vigorous DRE; septic → IV Zosyn", { s: "48-51" }),
            N("Urethritis: discharge + dysuria; women: vaginal discharge, pyuria without bacteria; failure = reinfection", { s: "55, 58" })
          ])
        ])
      },

      /* ------------------------------------------------------------ LO 4 */
      {
        id: "foreskin", title: "Foreskin problems", icon: "⭕", lo: ["LO 4"], layout: "tree",
        ask: "Stuck back, stuck forward, or just inflamed: which one is the emergency?",
        tree: N("Uncircumcised foreskin", { i: "⭕" }, [
          N("Paraphimosis: stuck BACK", { a: "retracted", col: "red", k: "bad", s: "60-65" }, [
            N("Band behind the glans; shaft flaccid", { a: "looks", s: "62" }, [
              N("Edema → venous engorgement → arterial occlusion", { a: "then", k: "bad", d: "Necrosis and autoamputation without emergent reduction.", s: "61, 63" }, [
                N("Squeeze glans 5 min, reduce; else incise band", { a: "fix", k: "good", d: "Emergent urology; if arterial compromise and no urologist, the ER provider makes a vertical incision under local. Circumcision referral after.", s: "65" })
              ])
            ])
          ]),
          N("Phimosis: stuck FORWARD", { a: "won't retract", col: "blue", s: "66-71" }, [
            N("Normal until 4-5 years", { a: "but", k: "key", d: "Forcing it back can cause paraphimosis.", s: "69" }),
            N("Painful erection, dysuria, retention", { a: "if symptoms", s: "68" }),
            N("Steroid cream + stretching → circumcision", { a: "fix", k: "good", d: "Treat any infection; betamethasone cream; urology.", s: "71" })
          ]),
          N("Balanitis / balanoposthitis: inflamed", { a: "red", col: "orange", s: "72-81" }, [
            N("Poor hygiene #1; soaps; candida; STIs", { a: "causes", d: "Candida in the elderly or immunosuppressed: may reveal undiagnosed diabetes or HIV.", s: "74, 78" }),
            N("KOH, UA, urethral swab; don't retract", { a: "work-up", s: "80" }),
            N("Treat the cause", { a: "fix", rail: true, k: "good", s: "81" }, [
              N("Candida: clotrimazole or miconazole", { s: "81" }),
              N("Bacterial: bacitracin (oral/IV if severe)", { s: "81" }),
              N("Contact: hydrocortisone + avoid irritant", { s: "81" }),
              N("Warm soaks; mini straight cath for retention", { s: "81" })
            ])
          ])
        ])
      },

      /* ------------------------------------------------------------ LO 5 */
      {
        id: "lumps", title: "Painless scrotal swellings", icon: "🫧", lo: ["LO 5"], layout: "tree",
        ask: "Fluid, veins, a cyst or swollen skin: where is it, and does it matter for fertility?",
        tree: N("Painless scrotal swelling", { i: "🫧", d: "Ultrasound tells you what the mass is made of; a solid mass INSIDE the testis that doesn't transilluminate is a tumor.", s: "89, 101" }, [
          N("Hydrocele: fluid around the testis", { a: "glows", col: "teal", s: "83-89" }, [
            N("Communicating: patent processus vaginalis", { a: "type 1", d: "Peritoneal fluid; newborns; often asymptomatic.", s: "83, 85, 87" }),
            N("Non-communicating: from the tunica lining", { a: "type 2", s: "83" }),
            N("Under 1 year: wait; repair if communicating past 1", { a: "treat", k: "key", d: "Reactive hydroceles resolve when the cause is treated; some testicular tumors have a reactive hydrocele.", s: "87, 89" })
          ]),
          N("Varicocele: bag of worms", { a: "veins", col: "blue", s: "91-96" }, [
            N("Faulty valves, usually LEFT, from puberty", { a: "why", s: "91" }),
            N("Fuller standing/Valsalva, better lying", { a: "feels", s: "93" }),
            N("Right or bilateral → look for IVC obstruction", { a: "pearl", k: "key", d: "The right gonadal vein drains straight into the IVC.", s: "94" }),
            N("Lowers fertility → ligate/embolize young men", { a: "treat", k: "bad", d: "Especially with a smaller testis; an older man done having children: scrotal support + NSAIDs.", s: "91, 96" })
          ]),
          N("Spermatocele: epididymal head cyst", { a: "cyst", col: "green", s: "98-103" }, [
            N("Over 2 cm (2 cm or less = epididymal cyst)", { a: "size", k: "num", s: "98" }),
            N("Soft, round, separate from the testis", { a: "feels", d: "Firm → ultrasound for epididymal cystadenoma.", s: "100-101" }),
            N("Fertility NOT affected", { a: "pearl", k: "good", d: "Excise only for discomfort.", s: "101, 103" })
          ]),
          N("Scrotal edema: the skin", { a: "fluid overload", col: "gray", s: "105-110" }, [
            N("Heart failure or nephrotic syndrome", { a: "cause", d: "Taut, pitting, painless (tight). Ultrasound the testes; treat the cause and elevate.", s: "105-110" })
          ])
        ])
      },

      /* ------------------------------------------------------------ LO 6 */
      {
        id: "strangle", title: "Things that strangle the penis", icon: "🪢", lo: ["LO 6", "LO 10"], layout: "tree",
        ask: "Why does a thin hair become a surgical emergency, and how do you free skin from a zipper?",
        tree: N("Something constricting the penis", { i: "🪢" }, [
          N("Hair tourniquet", { a: "infant", col: "red", s: "112-117" }, [
            N("Veins blocked → edema → arteries blocked", { a: "so", k: "bad", d: "Ends in autoamputation if missed.", s: "112" }),
            N("Inconsolable infant", { a: "looks", k: "key", d: "Always undress and look. Edema can bury the hair: pressure or cold packs reveal it.", s: "114-115" }),
            N("Release now; urology", { a: "fix", k: "good", d: "Don't injure what's underneath; Nair can dissolve the hair but may burn.", s: "117" })
          ]),
          N("Zipper injury", { a: "child", col: "blue", s: "119-124" }, [
            N("Foreskin caught while unzipping downward", { a: "how", s: "119" }),
            N("Cut the median bar", { a: "fix", k: "good", d: "Penile block may be skipped in a calm child; urology referral.", s: "124" }),
            N("Check he can void", { a: "after", k: "key", s: "122" })
          ]),
          N("Constrictive device (ring)", { a: "adult", col: "orange", go: "foreign", s: "175" })
        ])
      },

      /* ------------------------------------------------------------ LO 7 */
      {
        id: "trauma", title: "Penile fracture, urethral rupture, straddle injury", icon: "💥", lo: ["LO 7"], layout: "tree",
        ask: "What broke, where, and why does blood at the meatus change everything?",
        tree: N("GU trauma", { i: "💥" }, [
          N("Penile fracture", { a: "sex", col: "violet", s: "126-131" }, [
            N("Tunica albuginea tears (ventral)", { a: "what", s: "126" }),
            N("Snap, swollen, bruised, bent", { a: "looks", d: "Stories may be made up; implants can break too.", s: "128-129" }),
            N("Emergent surgical repair", { a: "fix", k: "good", d: "Clinical diagnosis; can't void → retrograde urethrogram.", s: "131" })
          ]),
          N("Urethral rupture", { a: "blood at meatus", col: "red", k: "bad", s: "133-138" }, [
            N("Anterior: blows, straddle, instruments", { a: "type", d: "Can swell the scrotum.", s: "133, 136" }),
            N("Posterior: pelvic fracture", { a: "type", d: "Boggy, high-riding prostate; often intra-abdominal injury.", s: "133, 135-136" }),
            N("RUG first; suprapubic, NO Foley", { a: "fix", k: "key", d: "Consult urology and trauma.", s: "136, 138" })
          ]),
          N("Straddle injury", { a: "fall on a bar", col: "orange", s: "140-145" }, [
            N("Bike, playground, toilet seat", { a: "how", s: "140" }),
            N("Perineal bruising; swelling → retention", { a: "looks", d: "Lacerations hide under swelling; get pelvic X-rays.", s: "142-143" }),
            N("Ice, elevation, rest, analgesics", { a: "fix", k: "good", d: "Catheterize if unable to void.", s: "145" })
          ])
        ])
      },

      /* ------------------------------------------------------------ LO 8 */
      {
        id: "priapism", title: "Priapism and hematospermia", icon: "🍆", lo: ["LO 8"], layout: "tree",
        ask: "Which one needs a needle tonight, and which one usually needs only reassurance and a referral?",
        tree: N("Penis problems that aren't trauma", { i: "🍆" }, [
          N("Priapism", { a: "emergency", col: "red", s: "147-152" }, [
            N("Erection 4 h or more, no desire", { a: "what", k: "num", d: "Engorged corpora cavernosa.", s: "147" }),
            N("Causes", { a: "why", rail: true, s: "147" }, [
              N("ED therapies", { s: "147" }), N("Sickle cell disease", { s: "147" }), N("Leukemia", { s: "147" }), N("Trauma, spinal cord injury, procedures", { s: "147" })
            ]),
            N("Aspirate + alpha agonist", { a: "fix", k: "good", d: "Urology; ice usually fails; aspirate the corpus cavernosum and inject phenylephrine (or terbutaline, pseudoephedrine, epinephrine); shunt surgery if that fails.", s: "152" }, [
              N("Impotence common anyway", { a: "after", k: "bad", d: "Urinary retention often comes with it.", s: "150" })
            ])
          ]),
          N("Hematospermia", { a: "usually benign", col: "green", s: "154-159" }, [
            N("Urethral trauma during sex (most often)", { a: "why", d: "Also procedures, STIs, cancer; ask about anticoagulants.", s: "154, 156" }),
            N("UA, culture, STI panel; urology", { a: "work-up", k: "good", s: "159" }),
            N("Persistent → look for prostate cancer", { a: "pearl", k: "key", s: "157" })
          ])
        ])
      },

      /* ------------------------------------------------------------ LO 9 */
      {
        id: "retention", title: "Acute urinary retention", icon: "🚱", lo: ["LO 9"], layout: "tree",
        ask: "What is the #1 cause, what are the broad categories, and what comes first: the catheter or the history?",
        tree: N("Sudden inability to pass urine", { i: "🚱", d: "Painful (chronic retention is typically painless). Elderly: may show up as confusion.", s: "161, 165-166" }, [
          N("Causes", { a: "why", col: "orange", s: "163-164" }, [
            N("Obstructive", { a: "1", k: "key", d: "BPH is the most common cause; also stricture, bladder stones, urethral foreign body, clots, fecal impaction, pelvic mass, abscess, AAA.", s: "161, 163" }),
            N("Neurogenic", { a: "2", d: "MS, cauda equina, spinal cancer, Parkinson's.", s: "163" }),
            N("Operative / traumatic / psychogenic", { a: "3", d: "Epidural; urethral rupture, spinal cord or bladder injury; anxiety.", s: "163" }),
            N("Infection / childhood", { a: "4", d: "Cystitis, HSV, abscess; posterior urethral valves, urethral atresia.", s: "163" }),
            N("Pharmacologic", { a: "5", d: "Alpha agonists (pseudoephedrine), beta agonists, anticholinergics, antihistamines, antidepressants, antipsychotics, ecstasy and more.", s: "164" })
          ]),
          N("Bladder scan 300 mL or more", { a: "confirm", col: "gold", k: "num", s: "168" }, [
            N("Catheter FIRST, history after", { a: "then", k: "good", d: "Then UA + culture and a BMP; home with a leg bag; urology in 3-7 days.", s: "166, 168" })
          ]),
          N("Which catheter", { a: "tools", col: "blue", rail: true, s: "169-171" }, [
            N("Urethral Foley", { s: "169" }), N("3-way Foley (irrigate clots)", { s: "170" }), N("Suprapubic (urethra injured)", { s: "171" })
          ])
        ])
      },

      /* ------------------------------------------------------------ LO 10 */
      {
        id: "foreign", title: "GU foreign bodies", icon: "📎", lo: ["LO 10"], layout: "tree",
        ask: "For each kind of foreign body, what goes wrong and what do you do?",
        tree: N("GU foreign body", { i: "📎", d: "Embarrassment delays care until it hurts.", s: "173" }, [
          N("Genital piercing", { a: "1", col: "pink", s: "174" }, [
            N("Infection (incl. hepatitis B, C, D), urethral rupture, paraphimosis", { a: "risks", k: "bad", s: "174" }),
            N("Remove + treat infection", { a: "fix", k: "good", s: "174" })
          ]),
          N("Constrictive device", { a: "2", col: "orange", s: "175" }, [
            N("Vascular compromise → necrosis; retention; priapism", { a: "risks", k: "bad", s: "175" }),
            N("Remove + urology", { a: "fix", k: "good", s: "175" })
          ]),
          N("Urethral foreign body", { a: "3", col: "blue", s: "176" }, [
            N("UTI, urethral rupture, retention", { a: "risks", k: "bad", s: "176" }),
            N("X-ray, UA, antibiotics, endoscopic removal, RUG, psych", { a: "fix", k: "good", s: "176" })
          ])
        ])
      },

      /* ------------------------------------------------------------ LO 11 */
      {
        id: "hernia", title: "Inguinal hernias", icon: "🕳️", lo: ["LO 11"], layout: "tree",
        ask: "Direct, indirect or femoral: where does each come out, and when is it an emergency?",
        top: { type: "hernia", hi: "indirect" },
        tree: N("Groin hernia", { i: "🕳️", d: "An organ pushing through the wall that should hold it in; worse with raised abdominal pressure.", s: "178, 185" }, [
          N("Where?", { a: "location", col: "blue", s: "179-184" }, [
            N("Indirect: internal ring, down the canal", { a: "most common", d: "All ages; often into the scrotum; touches the fingertip.", fig: { type: "hernia", hi: "indirect" }, s: "182" }),
            N("Direct: near external ring, straight out", { a: "men over 40", d: "Rarely into the scrotum; felt on the side of the finger.", fig: { type: "hernia", hi: "direct" }, s: "181" }),
            N("Femoral: BELOW the ligament", { a: "women", d: "Least common; never into the scrotum; canal empty.", fig: { type: "hernia", hi: "femoral" }, s: "183" })
          ]),
          N("Status?", { a: "urgency", col: "red", s: "179, 187" }, [
            N("Reducible", { a: "soft", k: "good", d: "Reduce; discharge for observation or elective surgery.", s: "187" }),
            N("Incarcerated: firm, painful, stuck", { a: "stuck", k: "bad", s: "179" }, [
              N("Strangulated: no blood flow, obstruction, toxic", { a: "worse", k: "bad", s: "179, 185" }, [
                N("Emergent surgery", { a: "fix", k: "key", d: "Ultrasound checks contents and blood supply.", s: "187" })
              ])
            ])
          ])
        ])
      }
    ]
  });
})();
